import os
import re
from datasets import load_dataset


BASE_DIR = os.path.dirname(os.path.abspath(__file__))


DATA_DIR = os.path.join(BASE_DIR, "../data/processed")


os.makedirs(DATA_DIR, exist_ok=True)

print("Saving files to:", DATA_DIR)

print("Loading dataset...")
ds = load_dataset("brackozi/Resume")

def clean_text(text):
    text = text.lower()
    text = re.sub(r'\S+@\S+', '', text)  
    text = re.sub(r'http\S+', '', text)  
    text = re.sub(r'[^a-zA-Z\s]', '', text)  
    text = re.sub(r'\s+', ' ', text).strip()
    return text

print("Processing resumes...")

for i, item in enumerate(ds['train']):
    resume = item.get("Resume", "")

    cleaned = clean_text(resume)

    
    file_path = os.path.join(DATA_DIR, f"resume_{i}.txt")

    with open(file_path, "w", encoding="utf-8") as f:
        f.write(cleaned)

    if i % 100 == 0:
        print(f"Processed {i} resumes")

print(" All resumes processed and saved!")