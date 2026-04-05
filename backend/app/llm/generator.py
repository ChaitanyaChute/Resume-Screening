from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_openai import ChatOpenAI

from app.config import OPENAI_API_KEY, OPENAI_MODEL
from app.llm.prompt import create_prompt


def _fallback_report(job_description, ranked_documents):
    if not ranked_documents:
        return "No relevant resumes were found for the provided job description."

    top = ranked_documents[:5]
    lines = [
        "OpenAI key not configured, so this is a deterministic fallback summary.",
        "Top matching resumes:",
    ]
    for item in top:
        lines.append(
            f"- {item['filename']} (rrf={item['rrf_score']:.4f}, "
            f"best_similarity={item['best_similarity_score']})"
        )
    lines.append(f"Job Description: {job_description}")
    return "\n".join(lines)


def generate_report(job_description, ranked_documents, top_k=5):
    """
    Generate the final RAG response from reranked resume chunks.
    """
    selected = ranked_documents[:top_k]

    if not OPENAI_API_KEY:
        response = _fallback_report(job_description, selected)
    else:
        llm = ChatOpenAI(
            api_key=OPENAI_API_KEY,
            model=OPENAI_MODEL,
            temperature=0.1,
        )
        prompt = ChatPromptTemplate.from_template("{rag_prompt}")
        chain = prompt | llm | StrOutputParser()
        response = chain.invoke(
            {
                "rag_prompt": create_prompt(job_description, selected, top_k=top_k),
            }
        )

    used_documents = [
        {
            "filename": item["filename"],
            "rrf_score": item["rrf_score"],
            "best_similarity_score": item["best_similarity_score"],
            "query_hits": item["query_hits"],
        }
        for item in selected
    ]

    return {
        "response": response,
        "used_documents": used_documents,
    }