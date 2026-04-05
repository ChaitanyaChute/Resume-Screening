from fastapi import FastAPI
from pydantic import BaseModel, Field

from app.pipeline.pipeline import run_pipeline

app = FastAPI()


class MatchRequest(BaseModel):
    job_description: str = Field(..., min_length=1)
    top_k: int = Field(default=5, ge=1, le=20)

@app.get("/")
def home():
    return {"message": "AI Resume Screening API is running"}

@app.post("/match")
def match_resume(payload: MatchRequest):
    return run_pipeline(payload.job_description, top_k=payload.top_k)