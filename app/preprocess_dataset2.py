import os
import re
from datasets import load_dataset

# Correct project path
PROJECT_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
DATA_DIR = os.path.join(PROJECT_ROOT, "data", "processed_dataset2")

os.makedirs(DATA_DIR, exist_ok=True)

print("Saving files to:", DATA_DIR)

print("Loading dataset 2...")
ds = load_dataset("cnamuangtoun/resume-job-description-fit")

# 🔍 Print structure (VERY IMPORTANT)
print("\nColumn Names:", ds['train'].column_names)
print("\nSample Data:", ds['train'][0])

def clean_text(text):
    text = text.lower()
    text = re.sub(r'\S+@\S+', '', text)
    text = re.sub(r'http\S+', '', text)
    text = re.sub(r'[^a-zA-Z\s]', '', text)
    text = re.sub(r'\s+', ' ', text).strip()
    return text

print("\nProcessing dataset 2...")

# 🔥 Detect correct column names dynamically
columns = ds['train'].column_names

resume_col = None
job_col = None

for col in columns:
    if "resume" in col.lower():
        resume_col = col
    if "job" in col.lower():
        job_col = col

print(f"\nDetected Resume Column: {resume_col}")
print(f"Detected Job Column: {job_col}")

# ❌ If not found → stop
if not resume_col or not job_col:
    print("❌ Could not detect correct columns. Check dataset structure.")
    exit()

# 🚀 Processing
for i, item in enumerate(ds['train']):
    try:
        resume = item[resume_col]
        job_desc = item[job_col]

        if not resume or not job_desc:
            continue

        cleaned_resume = clean_text(resume)
        cleaned_jd = clean_text(job_desc)

        resume_path = os.path.join(DATA_DIR, f"resume_{i}.txt")
        job_path = os.path.join(DATA_DIR, f"job_{i}.txt")

        with open(resume_path, "w", encoding="utf-8") as f:
            f.write(cleaned_resume)

        with open(job_path, "w", encoding="utf-8") as f:
            f.write(cleaned_jd)

        if i % 100 == 0:
            print(f"Processed {i} entries")

    except Exception as e:
        print(f"Error at {i}: {e}")

print("✅ Dataset 2 processed!")