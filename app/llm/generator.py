
import os
USE_MOCK_LLM = True  

if not USE_MOCK_LLM:
    import openai
    from app.config import OPENAI_API_KEY
    openai.api_key = OPENAI_API_KEY

def generate_report(job_description, top_resumes):
    """
    Generate candidate assessment reports.
    If USE_MOCK_LLM is True, returns sample text for testing.
    """
    reports = []
    for r in top_resumes:
        if USE_MOCK_LLM:
           
            report_text = f"Mock report for {r['filename']} based on JD."
        else:
            
            response = openai.ChatCompletion.create(
                model="gpt-4",
                messages=[
                    {"role": "system", "content": "You are a recruitment assistant."},
                    {"role": "user", "content": f"Assess candidate for JD: {job_description}.\nResume:\n{r['text']}"}
                ]
            )
            report_text = response['choices'][0]['message']['content']

        reports.append({"filename": r["filename"], "report": report_text})

    return reports