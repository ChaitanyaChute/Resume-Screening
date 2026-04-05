
from app.retrieval.subquery import decompose_job_description
from app.pipeline.pipeline_retrieval import RetrievalPipeline
from app.reranking.rrf import RRF
from app.llm.generator import generate_report
from app.config import PROCESSED_DIR as PROCESSED_RESUMES_DIR 
import os

def load_resume_text(filename):
    """
    Load cleaned text of a resume from processed folder.
    """
    path = os.path.join(PROCESSED_RESUMES_DIR, filename)
    with open(path, "r", encoding="utf-8") as f:
        return f.read()

def run_full_pipeline(job_description, top_k=5):
    
    print("🔹 Generating subqueries...")
    subqueries = decompose_job_description(job_description)
    print("Generated subqueries:", subqueries)

   
    print("\n🔹 Running retrieval per subquery...")
    retriever = RetrievalPipeline()
    retrieved_dict = retriever.run_multiple(subqueries, top_k=top_k)  # Returns {filename: [distances per subquery]}
    
    
    print("\n🔹 Reranking resumes using RRF...")
    rrf = RRF()
    top_resumes_scores = rrf.rerank(retrieved_dict)
    
    
    top_resumes = []
    for filename, score in top_resumes_scores[:top_k]:
        text = load_resume_text(filename)
        top_resumes.append({"filename": filename, "text": text})
    
    
    print("\n🔹 Generating LLM assessment reports...")
    reports = generate_report(job_description, top_resumes)
    
    
    print("\n Final Top Resumes with Reports:\n")
    for r in reports:
        print(f"Resume: {r['filename']}")
        print(r["report"])
        print("-" * 80)

    return reports

if __name__ == "__main__":
    jd = input("Enter Job Description: ")
    run_full_pipeline(jd)