import pathlib
import sys
import unittest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))

from app.main import (  # noqa: E402
    avm_valuation,
    compute_haversine_km,
    geo_distance,
    health,
    match_properties,
    rag_query,
    vision_analyze,
)
from app.schemas import (  # noqa: E402
    AvmRequest,
    GeoDistanceRequest,
    MatchRequest,
    PropertyCandidate,
    RagQueryRequest,
    VisionAnalyzeRequest,
)


class AiServiceContractTests(unittest.TestCase):
    def test_health_endpoint(self) -> None:
        res = health()
        self.assertEqual(res.status, "ok")
        self.assertEqual(res.modules, ["M06", "M16", "M17", "M18", "M19"])

    def test_haversine_distance_positive(self) -> None:
        dist = compute_haversine_km(12.9784, 77.6408, 12.9716, 77.5946)
        self.assertTrue(4.5 < dist < 5.5)

    def test_haversine_same_point_zero(self) -> None:
        self.assertEqual(compute_haversine_km(19.0607, 72.8265, 19.0607, 72.8265), 0.0)

    def test_match_filters_inactive_and_over_budget(self) -> None:
        req = MatchRequest(
            organization_id="org-1",
            query="3 BHK Bengaluru",
            max_budget_inr=25000000,
            preferred_city="Bengaluru",
            preferred_bhk=3,
            candidates=[
                PropertyCandidate(
                    id="PROP-1",
                    title="Active In-Budget",
                    city="Bengaluru",
                    bhk=3,
                    price_inr=22000000,
                    status="Active",
                    near_metro=True,
                    furnished=True,
                    parking=True,
                ),
                PropertyCandidate(
                    id="PROP-2",
                    title="Sold Listing",
                    city="Bengaluru",
                    bhk=3,
                    price_inr=20000000,
                    status="Sold",
                ),
                PropertyCandidate(
                    id="PROP-3",
                    title="Over Budget",
                    city="Bengaluru",
                    bhk=3,
                    price_inr=40000000,
                    status="Active",
                ),
            ],
        )
        res = match_properties(req)
        self.assertEqual(len(res.matches), 1)
        self.assertEqual(res.matches[0].property_id, "PROP-1")
        self.assertEqual(res.matches[0].score, 100)

    def test_rag_never_fabricates_when_no_active_listings(self) -> None:
        req = RagQueryRequest(
            organization_id="org-1",
            question="Any hidden off-market deals?",
            active_property_ids=[],
        )
        res = rag_query(req)
        self.assertEqual(res.cited_property_ids, [])
        self.assertIn("no unverified listings", res.answer.lower())

    def test_avm_returns_bounds_and_disclaimer(self) -> None:
        req = AvmRequest(
            organization_id="org-1",
            property_id="PROP-1",
            asking_price_inr=10000000,
            carpet_area_sqft=1400,
            comparable_prices_inr=[9800000, 10200000],
        )
        res = avm_valuation(req)
        self.assertEqual(res.mid_inr, 10000000)
        self.assertLess(res.low_inr, res.mid_inr)
        self.assertGreater(res.high_inr, res.mid_inr)
        self.assertIn("not a certified", res.disclaimer.lower())

    def test_vision_analyze_detects_room_and_duplicate(self) -> None:
        req = VisionAnalyzeRequest(
            organization_id="org-1",
            filename="master_kitchen_view.jpg",
            perceptual_hash="hash-abc",
            existing_hashes=["hash-abc"],
        )
        res = vision_analyze(req)
        self.assertEqual(res.room_tag, "Kitchen")
        self.assertTrue(res.is_duplicate)

    def test_geo_distance_endpoint(self) -> None:
        req = GeoDistanceRequest(
            lat1=12.9784,
            lng1=77.6408,
            lat2=12.9716,
            lng2=77.5946,
        )
        res = geo_distance(req)
        self.assertTrue(4.5 < res.distance_km < 5.5)


if __name__ == "__main__":
    unittest.main()
