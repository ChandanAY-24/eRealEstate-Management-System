from typing import Literal
from pydantic import BaseModel, Field


class HealthResponse(BaseModel):
    status: Literal["ok"] = "ok"
    service: str = "erealestatems-ai"
    modules: list[str] = ["M06", "M16", "M17", "M18", "M19"]


# M06: AI Property Recommendation Engine
class PropertyCandidate(BaseModel):
    id: str
    title: str
    city: str
    bhk: int
    price_inr: int
    status: str
    near_metro: bool = False
    furnished: bool = False
    parking: bool = False


class MatchRequest(BaseModel):
    organization_id: str
    query: str
    max_budget_inr: int = Field(gt=0)
    preferred_city: str | None = None
    preferred_bhk: int | None = None
    candidates: list[PropertyCandidate] = []


class MatchResult(BaseModel):
    property_id: str
    score: int = Field(ge=0, le=100)
    price_inr: int
    breakdown: dict[str, float]


class MatchResponse(BaseModel):
    model_version: str = "m06-hybrid-v1"
    matches: list[MatchResult]


# M16: Conversational AI & RAG Assistant
class RagQueryRequest(BaseModel):
    organization_id: str
    question: str
    active_property_ids: list[str] = []


class RagQueryResponse(BaseModel):
    model_version: str = "m16-grounded-rag-v1"
    answer: str
    cited_property_ids: list[str]
    policy_citations: list[str]


# M17: AI Property Valuation (AVM)
class AvmRequest(BaseModel):
    organization_id: str
    property_id: str
    asking_price_inr: int = Field(gt=0)
    carpet_area_sqft: int = Field(gt=0)
    comparable_prices_inr: list[int] = []


class AvmResponse(BaseModel):
    model_version: str = "m17-avm-v1"
    property_id: str
    low_inr: int
    mid_inr: int
    high_inr: int
    yield_pct: float
    disclaimer: str = (
        "Indicative AI market estimate only — not a certified RERA/bank appraisal."
    )


# M18: Computer Vision & Floor Plan AI
class VisionAnalyzeRequest(BaseModel):
    organization_id: str
    filename: str
    perceptual_hash: str
    existing_hashes: list[str] = []


class VisionAnalyzeResponse(BaseModel):
    model_version: str = "m18-cv-v1"
    room_tag: str
    quality_score: int = Field(ge=0, le=100)
    is_duplicate: bool


# M19: Geospatial Intelligence & Analytics
class GeoDistanceRequest(BaseModel):
    lat1: float
    lng1: float
    lat2: float
    lng2: float


class GeoDistanceResponse(BaseModel):
    model_version: str = "m19-geo-v1"
    distance_km: float
