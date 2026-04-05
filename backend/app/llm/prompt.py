def create_prompt(job_description, ranked_documents, top_k=5):
    """
    Build the final RAG prompt using job description + top reranked documents.
    """
    selected = ranked_documents[:top_k]
    if not selected:
        context_block = "No resume context was retrieved."
    else:
        parts = []
        for idx, item in enumerate(selected, start=1):
            parts.append(
                f"Document {idx}: {item['filename']}\n"
                f"RRF Score: {item['rrf_score']:.4f}\n"
                f"Similarity Score: {item['best_similarity_score']}\n"
                f"Matched Subqueries: {', '.join(item['query_hits'])}\n"
                f"Content:\n{item['text']}"
            )
        context_block = "\n\n".join(parts)

    return (
        "You are an AI recruitment assistant.\n"
        "Use only the supplied resume context to answer.\n"
        "If evidence is missing, state that explicitly.\n\n"
        f"Job Description:\n{job_description}\n\n"
        f"Resume Context:\n{context_block}\n\n"
        "Task:\n"
        "1) Summarize the best-matching candidates.\n"
        "2) Explain why they match the job description.\n"
        "3) Mention notable skill gaps.\n"
        "4) Provide a short recommendation."
    )