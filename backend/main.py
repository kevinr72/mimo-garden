from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from database.db import init_db
from routers import identify, care, pest, planner, companion, seasonal, soil

@asynccontextmanager
async def lifespan(app: FastAPI):
    init_db()
    yield

app = FastAPI(title="MiMo Garden API", version="1.0.0", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(identify.router, prefix="/api/identify", tags=["Plant Identification"])
app.include_router(care.router, prefix="/api/care", tags=["Care Schedule"])
app.include_router(pest.router, prefix="/api/pest", tags=["Pest Diagnosis"])
app.include_router(planner.router, prefix="/api/planner", tags=["Garden Planner"])
app.include_router(companion.router, prefix="/api/companion", tags=["Companion Planting"])
app.include_router(seasonal.router, prefix="/api/seasonal", tags=["Seasonal Guide"])
app.include_router(soil.router, prefix="/api/soil", tags=["Soil Analysis"])

@app.get("/")
async def root():
    return {"message": "MiMo Garden API", "version": "1.0.0", "endpoints": 7}

@app.get("/health")
async def health():
    return {"status": "ok"}
