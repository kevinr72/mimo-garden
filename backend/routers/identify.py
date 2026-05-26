from fastapi import APIRouter
from pydantic import BaseModel
from services.mimo_client import call_mimo, extract_json

router = APIRouter()

class IdentifyRequest(BaseModel):
    description: str

@router.post("/")
async def identify_plant(req: IdentifyRequest):
    prompt = f"""You are a botanist expert. A user describes a plant and you identify it.

User description: {req.description}

Return a JSON object with these fields:
- name: common name of the plant
- scientific_name: scientific/binomial name
- family: plant family
- origin: where this plant is native
- characteristics: list of 3-5 key characteristics
- care_level: "easy", "moderate", or "difficult"
- indoor_suitable: boolean
- summary: 2-3 sentence description

Return ONLY the JSON, no extra text."""

    result = await call_mimo(prompt)
    data = extract_json(result)
    return data
