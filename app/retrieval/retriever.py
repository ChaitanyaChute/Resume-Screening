

import os
import numpy as np
from app.embeddings.embedder import embed
from app.vectorstore.faiss_db import FaissDB
from app.config import EMBEDDINGS_DIR

class Retriever:
    def __init__(self):
        
        self.faiss_db = FaissDB()
        self.faiss_db.load_index()

        
        file_names_path = os.path.join(EMBEDDINGS_DIR, "file_names.txt")
        if os.path.exists(file_names_path):
            with open(file_names_path, "r", encoding="utf-8") as f:
                self.files = f.read().splitlines()
        else:
            raise FileNotFoundError(f"{file_names_path} not found. Make sure file names were saved during embedding.")

    def retrieve(self, query, top_k=5):
        """
        Retrieve top_k resumes matching the query.
        Returns a list of tuples: (filename, distance)
        """
        
        query_vec = embed([query])[0]  

        
        results = self.faiss_db.search(query_vec, top_k=top_k)

       
        results_with_files = [(self.files[idx], dist) for idx, dist in results]

        return results_with_files



if __name__ == "__main__":
    retriever = Retriever()
    query = "Python developer with AI and NLP experience"
    top_resumes = retriever.retrieve(query, top_k=5)
    print("Top resumes for query:")
    for fname, score in top_resumes:
        print(f"{fname}  --> distance: {score:.4f}")