from fastapi import APIRouter
from pydantic import BaseModel
from services.mimo_client import call_mimo, extract_json

router = APIRouter()

class CompanionRequest(BaseModel):
    plant_name: str

@router.post("/find")
async def find_companions(req: CompanionRequest):
    prompt = f"""You are a companion planting expert (like in permaculture).

Main plant: {req.plant_name}

Return a JSON object with:
- plant: the main plant name
- good_companions: list of 5 companion plants with reason
- bad_companions: list of 3 plants to avoid with reason
- benefits: list of companion planting benefits for this plant
- planting_tips: list of 3 spacing/arrangement tips

Return ONLY the JSON."""

    result = await call_mimo(prompt)
    data = extract_json(result)
    return data
