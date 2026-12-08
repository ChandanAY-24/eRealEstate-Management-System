import math
import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.schemas import (
    AvmRequest,
    AvmResponse,
    GeoDistanceRequest,
    GeoDistanceResponse,
    HealthResponse,
    MatchRequest,
    MatchResponse,
    MatchResult,
    RagQueryRequest,
    RagQueryResponse,
    VisionAnalyzeRequest,
    VisionAnalyzeResponse,
)

app = FastAPI(
    title="eRealEstateMS AI Intelligence Services",
    version="1.0.0",
    description="Isolated ADLC FastAPI services (M06, M16, M17, M18, M19). Read-only scoring & explanations; never mutates transactional tables.",
)

_default_origins = "http://localhost:5173,http://127.0.0.1:5173,http://localhost:3000"
_cors_origins = [
    origin.strip()
    for origin in os.getenv("AI_CORS_ORIGINS", _default_origins).split(",")
    if origin.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=_cors_origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
)


def compute_haversine_km(lat1: float, lng1: float, lat2: float, lng2: float) -> float:
    """Compute great-circle distance in kilometers between two WGS84 coordinates."""
    r_km = 6371.0
    d_lat = math.radians(lat2 - lat1)
    d_lng = math.radians(lng2 - lng1)
    a = (
        math.sin(d_lat / 2) ** 2
        + math.cos(math.radians(lat1))
        * math.cos(math.radians(lat2))
        * math.sin(d_lng / 2) ** 2
    )
    return round(2 * r_km * math.asin(math.sqrt(a)), 3)


def score_match_candidates(req: MatchRequest) -> MatchResponse:
    """Score only Active inventory within max_budget_inr using 0.30B+0.25L+0.15A+0.15M+0.15P."""
    results: list[MatchResult] = []
    for c in req.candidates:
        if c.status != "Active" or c.price_inr > req.max_budget_inr:
            continue
        b_score = 100.0 if c.price_inr <= req.max_budget_inr else 0.0
        l_score = (
            100.0
            if not req.preferred_city
            or c.city.lower() == req.preferred_city.lower()
            else 40.0
        )
        a_score = (
            100.0
            if req.preferred_bhk is None or c.bhk == req.preferred_bhk
            else 50.0
        )
        m_score = 100.0 if (c.furnished or c.parking) else 50.0
        p_score = 100.0 if c.near_metro else 60.0
        total = round(
            0.30 * b_score
            + 0.25 * l_score
            + 0.15 * a_score
            + 0.15 * m_score
            + 0.15 * p_score
        )
        results.append(
            MatchResult(
                property_id=c.id,
                score=max(0, min(100, total)),
                price_inr=c.price_inr,
                breakdown={
                    "budget": b_score,
                    "location": l_score,
                    "area_bhk": a_score,
                    "amenities": m_score,
                    "proximity": p_score,
                },
            )
        )
    results.sort(key=lambda item: item.score, reverse=True)
    return MatchResponse(matches=results)


def evaluate_avm(req: AvmRequest) -> AvmResponse:
    """Compute indicative INR valuation bounds with mandatory non-appraisal disclaimer."""
    base = (
        round(sum(req.comparable_prices_inr) / len(req.comparable_prices_inr))
        if req.comparable_prices_inr
        else req.asking_price_inr
    )
    return AvmResponse(
        property_id=req.property_id,
        low_inr=round(base * 0.94),
        mid_inr=base,
        high_inr=round(base * 1.06),
        yield_pct=3.4,
    )


@app.get("/health", response_model=HealthResponse)
def health() -> HealthResponse:
    return HealthResponse()


@app.post("/v1/ai/match", response_model=MatchResponse)
def match_properties(req: MatchRequest) -> MatchResponse:
    return score_match_candidates(req)


@app.post("/v1/ai/rag", response_model=RagQueryResponse)
def rag_query(req: RagQueryRequest) -> RagQueryResponse:
    citations = ["RERA-2016", "DPDP-2023"]
    if not req.active_property_ids:
        return RagQueryResponse(
            answer="No matching active verified listings found; no unverified listings will be fabricated.",
            cited_property_ids=[],
            policy_citations=citations,
        )
    return RagQueryResponse(
        answer=f"Grounded response referencing {len(req.active_property_ids)} active listing(s).",
        cited_property_ids=req.active_property_ids,
        policy_citations=citations,
    )


@app.post("/v1/ai/avm", response_model=AvmResponse)
def avm_valuation(req: AvmRequest) -> AvmResponse:
    return evaluate_avm(req)


@app.post("/v1/ai/vision/analyze", response_model=VisionAnalyzeResponse)
def vision_analyze(req: VisionAnalyzeRequest) -> VisionAnalyzeResponse:
    lower = req.filename.lower()
    room_tag = "Living Room"
    if "kitchen" in lower:
        room_tag = "Kitchen"
    elif "bed" in lower:
        room_tag = "Bedroom"
    elif "plan" in lower:
        room_tag = "Floor Plan"
    return VisionAnalyzeResponse(
        room_tag=room_tag,
        quality_score=86,
        is_duplicate=req.perceptual_hash in req.existing_hashes,
    )


@app.post("/v1/ai/geo/distance", response_model=GeoDistanceResponse)
def geo_distance(req: GeoDistanceRequest) -> GeoDistanceResponse:
    return GeoDistanceResponse(
        distance_km=compute_haversine_km(req.lat1, req.lng1, req.lat2, req.lng2)
    )
