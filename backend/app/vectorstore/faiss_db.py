import faiss
import numpy as np
import os
from app.config import EMBEDDINGS_DIR, FAISS_INDEX_DIR

class FaissDB:
    def __init__(self):
        
        self.embeddings = np.load(os.path.join(EMBEDDINGS_DIR, "resume_embeddings.npy")).astype("float32")
        self.index = None
        self.index_file = os.path.join(FAISS_INDEX_DIR, "index.bin")

    def build_index(self):
        dim = self.embeddings.shape[1]
        self.index = faiss.IndexFlatL2(dim)
        self.index.add(self.embeddings)

        os.makedirs(FAISS_INDEX_DIR, exist_ok=True)
        faiss.write_index(self.index, self.index_file)
        print(" FAISS index built and saved!")

    def load_index(self):
        self.index = faiss.read_index(self.index_file)
        print(" FAISS index loaded!")

    def search(self, query_vector, top_k=5):
        """
        Search the FAISS index for top_k most similar embeddings
        """
        query_vector = np.array([query_vector], dtype="float32")  
        distances, indices = self.index.search(query_vector, top_k)

       
        results = [(int(idx), float(distances[0][i])) for i, idx in enumerate(indices[0])]
        return results