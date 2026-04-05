
import re
USE_MOCK_LLM = True


if not USE_MOCK_LLM:
    import openai
    from app.config import OPENAI_API_KEY
    openai.api_key = OPENAI_API_KEY

def decompose_job_description(job_description):
    """
    Decompose a job description into smaller sub-queries.
    Returns a list of strings.
    """
    if USE_MOCK_LLM:
        
        text = job_description.lower()
        text = re.sub(r"[^\w\s]", " ", text)
        parts = re.split(r",|;|\n", text)
        subqueries = []
        for p in parts:
            p = p.strip()
            if not p:
                continue
            if " and " in p:
                subqueries.extend([s.strip() for s in p.split(" and ")])
            elif " or " in p:
                subqueries.extend([s.strip() for s in p.split(" or ")])
            else:
                subqueries.append(p)
        return subqueries
    else:
        
        response = openai.ChatCompletion.create(
            model="gpt-4",
            messages=[
                {"role": "system", "content": "You are a talent acquisition expert."},
                {"role": "user", "content": f"Decompose this job description into focused sub-queries:\n{job_description}"}
            ]
        )
        text = response['choices'][0]['message']['content']
        
        subqueries = [line.strip() for line in text.split("\n") if line.strip()]
        return subqueries


if __name__ == "__main__":
    jd = "Looking for a Python developer with AI, NLP, and React. Must know SQL and cloud technologies."
    subs = decompose_job_description(jd)
    print("Sub-queries:")
    for s in subs:
        print("-", s)