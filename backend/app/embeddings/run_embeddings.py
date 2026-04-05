import os
import numpy as np
from app.embeddings.embedder import embed

# Paths
PROJECT_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "../.."))

PROCESSED_DIR = os.path.join(PROJECT_ROOT, "data", "processed")
EMBEDDINGS_DIR = os.path.join(PROJECT_ROOT, "data", "embeddings")

os.makedirs(EMBEDDINGS_DIR, exist_ok=True)

print("Reading processed resumes...")

texts = []
file_names = []

for file in os.listdir(PROCESSED_DIR):
    if file.endswith(".txt"):
        path = os.path.join(PROCESSED_DIR, file)

        with open(path, "r", encoding="utf-8") as f:
            texts.append(f.read())

        file_names.append(file)

print(f"Total resumes: {len(texts)}")

print("Generating embeddings...")
embeddings = embed(texts)

# Save embeddings
np.save(os.path.join(EMBEDDINGS_DIR, "resume_embeddings.npy"), embeddings)

# Save mapping
with open(os.path.join(EMBEDDINGS_DIR, "file_names.txt"), "w") as f:
    for name in file_names:
        f.write(name + "\n")

print(" Embeddings saved successfully!")