
from app.vectorstore.faiss_db import FaissDB
import numpy as np

if __name__ == "__main__":
   
    faiss_db = FaissDB()

    
    faiss_db.build_index()

    
    faiss_db.load_index()

    
    query_embedding = np.random.rand(faiss_db.embeddings.shape[1])  
    results = faiss_db.search(query_embedding, top_k=5)
    print("Top matches:", results)