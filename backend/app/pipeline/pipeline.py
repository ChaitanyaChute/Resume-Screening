from app.config import RRF_K, TOP_K
from app.llm.generator import generate_report
from app.pipeline.pipeline_retrieval import RetrievalPipeline
from app.reranking.rrf import RRF
from app.retrieval.subquery import decompose_job_description


def run_pipeline(job_description, top_k=TOP_K):
    """
    End-to-end RAG pipeline:
    JD -> subqueries -> similarity retrieval -> RRF rerank -> final LLM response.
    """
    cleaned_jd = (job_description or "").strip()
    if not cleaned_jd:
        return {
            "error": "job_description is required",
            "subqueries": [],
            "ranked_documents": [],
            "response": "",
        }

    subqueries = decompose_job_description(cleaned_jd)
    if not subqueries:
        subqueries = [cleaned_jd]

    retrieval = RetrievalPipeline()
    retrieved_by_subquery = retrieval.run_multiple(subqueries, top_k=top_k)

    rrf = RRF(k=RRF_K)
    ranked_documents = rrf.rerank(retrieved_by_subquery)

    final_output = generate_report(cleaned_jd, ranked_documents, top_k=top_k)

    retrieved_summary = {
        query: [
            {
                "filename": item["filename"],
                "score": item["score"],
                "rank": item["rank"],
            }
            for item in items
        ]
        for query, items in retrieved_by_subquery.items()
    }

    ranked_summary = [
        {
            "filename": item["filename"],
            "rrf_score": item["rrf_score"],
            "best_similarity_score": item["best_similarity_score"],
            "query_hits": item["query_hits"],
        }
        for item in ranked_documents[:top_k]
    ]

    return {
        "subqueries": subqueries,
        "retrieved_by_subquery": retrieved_summary,
        "ranked_documents": ranked_summary,
        "response": final_output["response"],
        "used_documents": final_output["used_documents"],
    }