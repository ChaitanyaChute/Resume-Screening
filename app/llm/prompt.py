
def create_prompt(job_description, resume_text, resume_filename):
    """
    Generates a prompt for the LLM to assess a candidate
    """
    prompt = f"""
Job Description: {job_description}

Candidate Resume ({resume_filename}):
{resume_text}

Task:
- Evaluate how well this candidate matches the job description.
- Give a score out of 10 for suitability.
- Highlight key skills that match the JD.
- Give a short summary recommendation (1-2 sentences).

Provide output in a clear format.
"""
    return prompt