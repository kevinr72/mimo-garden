from fastapi import APIRouter
from pydantic import BaseModel
from services.mimo_client import call_mimo, extract_json

router = APIRouter()

class CareRequest(BaseModel):
    plant_name: str
    environment: str = "indoor"

@router.post("/schedule")
async def care_schedule(req: CareRequest):
    prompt = f"""You are a gardening expert. Create a care schedule for this plant.

Plant: {req.plant_name}
Environment: {req.environment}

Return a JSON object with:
- plant_name: the plant name
- watering: object with frequency, amount, best_time
- sunlight: object with type (full/partial/shade), hours_per_day, notes
- fertilizer: object with type, frequency, npk_ratio
- soil: object with type, ph_range, drainage
- temperature: object with min, max, ideal (in Celsius)
- humidity: ideal percentage
- common_issues: list of 3 common problems with solutions
- tips: list of 3 pro tips

Return ONLY the JSON."""

    result = await call_mimo(prompt)
    data = extract_json(result)
    return data
