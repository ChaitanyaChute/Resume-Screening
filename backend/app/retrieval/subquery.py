import re
from typing import List

from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_openai import ChatOpenAI

from app.config import MAX_SUBQUERIES, OPENAI_API_KEY, OPENAI_MODEL

SUBQUERY_PROMPT = """
You are a recruiting assistant.
Break the job description into focused retrieval sub-queries.

Rules:
- Produce at most {max_subqueries} sub-queries.
- Each sub-query should contain one major skill or requirement cluster.
- Keep each line concise and searchable.
- Return plain lines only, no numbering and no explanations.

Job Description:
{job_description}
""".strip()


def _fallback_subqueries(job_description: str, max_subqueries: int) -> List[str]:
    text = job_description.lower()
    text = re.sub(r"[^\w\s,;]", " ", text)
    candidates = []
    for piece in re.split(r",|;|\n", text):
        normalized = piece.strip()
        if not normalized:
            continue
        if " and " in normalized:
            candidates.extend([chunk.strip() for chunk in normalized.split(" and ") if chunk.strip()])
        elif " or " in normalized:
            candidates.extend([chunk.strip() for chunk in normalized.split(" or ") if chunk.strip()])
        else:
            candidates.append(normalized)

    deduped = []
    seen = set()
    for c in candidates:
        key = c.lower()
        if key in seen:
            continue
        seen.add(key)
        deduped.append(c)

    return deduped[:max_subqueries]

def decompose_job_description(job_description):
    """
    Decompose a job description into smaller sub-queries.
    Returns a list of strings.
    """
    max_subqueries = MAX_SUBQUERIES
    cleaned = (job_description or "").strip()
    if not cleaned:
        return []

    if not OPENAI_API_KEY:
        return _fallback_subqueries(cleaned, max_subqueries)

    llm = ChatOpenAI(
        api_key=OPENAI_API_KEY,
        model=OPENAI_MODEL,
        temperature=0,
    )
    prompt = ChatPromptTemplate.from_template(SUBQUERY_PROMPT)
    chain = prompt | llm | StrOutputParser()

    raw_output = chain.invoke(
        {
            "job_description": cleaned,
            "max_subqueries": max_subqueries,
        }
    )

    parsed = []
    for line in raw_output.splitlines():
        line = re.sub(r"^\s*[-*\d\.)]+\s*", "", line).strip()
        if line:
            parsed.append(line)

    if not parsed:
        return _fallback_subqueries(cleaned, max_subqueries)

    deduped = []
    seen = set()
    for item in parsed:
        key = item.lower()
        if key in seen:
            continue
        seen.add(key)
        deduped.append(item)

    return deduped[:max_subqueries]


if __name__ == "__main__":
    jd = "Looking for a Python developer with AI, NLP, and React. Must know SQL and cloud technologies."
    subs = decompose_job_description(jd)
    print("Sub-queries:")
    for s in subs:
        print("-", s)