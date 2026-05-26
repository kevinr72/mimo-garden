from fastapi import APIRouter
from pydantic import BaseModel
from services.mimo_client import call_mimo, extract_json

router = APIRouter()

class SeasonalRequest(BaseModel):
    month: str
    climate_zone: str
    garden_type: str = "vegetable"

@router.post("/guide")
async def seasonal_guide(req: SeasonalRequest):
    prompt = f"""You are a seasonal gardening advisor.

Month/Season: {req.month}
Climate zone: {req.climate_zone}
Garden type: {req.garden_type}

Return a JSON object with:
- season: current season
- plants_to_sow: list of 5 plants to sow now with variety tips
- plants_to_harvest: list of 5 plants ready for harvest
- tasks: list of 5 maintenance tasks for this month
- watering_adjustment: how to adjust watering
- pest_alert: common pests this season
- weather_tips: list of 3 weather-related tips

Return ONLY the JSON."""

    result = await call_mimo(prompt)
    data = extract_json(result)
    return data
