from fastapi import APIRouter
from pydantic import BaseModel
from services.mimo_client import call_mimo, extract_json

router = APIRouter()

class PlannerRequest(BaseModel):
    space: str
    climate: str
    experience: str = "beginner"
    preferences: str = ""

@router.post("/layout")
async def garden_layout(req: PlannerRequest):
    prompt = f"""You are a landscape garden designer. Plan a garden layout.

Available space: {req.space}
Climate: {req.climate}
Gardener experience: {req.experience}
Preferences: {req.preferences or "none specified"}

Return a JSON object with:
- garden_type: recommended garden type
- zones: list of zones, each with name, plants (list), area_percentage
- layout_tips: list of 5 layout tips
- estimated_budget: budget range in USD
- difficulty: "easy", "moderate", or "advanced"
- time_to_full_bloom: estimated time
- tools_needed: list of essential tools

Return ONLY the JSON."""

    result = await call_mimo(prompt)
    data = extract_json(result)
    return data
