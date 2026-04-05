from fastapi import FastAPI
from app.pipeline.pipeline import run_pipeline

app = FastAPI()

@app.get("/")
def home():
    return {"message": "AI Resume Screening API is running"}

@app.post("/match")
def match_resume(job_description: str):
    results = run_pipeline(job_description)
    return {"top_matches": results}