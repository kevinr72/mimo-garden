from fastapi import APIRouter
from pydantic import BaseModel
from services.mimo_client import call_mimo, extract_json
from database.db import get_db

router = APIRouter()

class PestRequest(BaseModel):
    plant_name: str
    symptoms: str

@router.post("/diagnose")
async def diagnose_pest(req: PestRequest):
    prompt = f"""You are a plant pathologist. Diagnose the problem based on symptoms.

Plant: {req.plant_name}
Symptoms: {req.symptoms}

Return a JSON object with:
- diagnosis: name of the disease/pest
- severity: "low", "moderate", or "high"
- cause: what causes this
- organic_treatment: list of organic/natural remedies
- chemical_treatment: list of chemical options (if needed)
- prevention: list of prevention steps
- recovery_time: estimated recovery period
- is_fatal: boolean

Return ONLY the JSON."""

    result = await call_mimo(prompt)
    data = extract_json(result)

    # Save to DB
    db = get_db()
    db.execute(
        "INSERT INTO diagnoses (plant_name, symptoms, diagnosis) VALUES (?, ?, ?)",
        (req.plant_name, req.symptoms, data.get("diagnosis", "Unknown"))
    )
    db.commit()
    db.close()

    return data

@router.get("/history")
async def diagnosis_history():
    db = get_db()
    rows = db.execute("SELECT * FROM diagnoses ORDER BY created_at DESC LIMIT 20").fetchall()
    db.close()
    return [dict(r) for r in rows]
