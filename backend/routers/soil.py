from fastapi import APIRouter
from pydantic import BaseModel
from services.mimo_client import call_mimo, extract_json

router = APIRouter()

class SoilRequest(BaseModel):
    soil_description: str
    target_plants: str = ""

@router.post("/analyze")
async def analyze_soil(req: SoilRequest):
    prompt = f"""You are a soil scientist and gardening expert.

Soil description: {req.soil_description}
Target plants: {req.target_plants or "general gardening"}

Return a JSON object with:
- soil_type: identified soil type (clay, sandy, loam, etc.)
- ph_estimate: estimated pH range
- drainage: "poor", "moderate", or "excellent"
- fertility: "low", "moderate", or "high"
- amendments: list of recommended amendments with amounts
- suitable_plants: list of 5 plants that thrive in this soil
- unsuitable_plants: list of 3 plants to avoid
- improvement_plan: list of steps to improve soil quality

Return ONLY the JSON."""

    result = await call_mimo(prompt)
    data = extract_json(result)
    return data
