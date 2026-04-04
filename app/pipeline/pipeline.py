from app.retrieval.retriever import retrieve

def run_pipeline(job_description):
    results = retrieve(job_description)
    return results