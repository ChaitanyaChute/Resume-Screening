
import os

from app.vectorstore.faiss_db import FaissDB

class Retriever:
    def __init__(self):
        self.faiss_db = FaissDB()
        self.faiss_db.ensure_index()

    def retrieve(self, query, top_k=5):
        """
        Retrieve top_k resume chunks matching the query.
        Returns a list of dictionaries with text and scores.
        """
        results = self.faiss_db.similarity_search_with_score(query, top_k=top_k)

        formatted = []
        for rank, (doc, distance) in enumerate(results, start=1):
            source = doc.metadata.get("source", "")
            filename = doc.metadata.get("filename") or os.path.basename(source)
            formatted.append(
                {
                    "rank": rank,
                    "filename": filename,
                    "score": float(distance),
                    "text": doc.page_content,
                    "metadata": doc.metadata,
                }
            )

        return formatted



if __name__ == "__main__":
    retriever = Retriever()
    query = "Python developer with AI and NLP experience"
    top_resumes = retriever.retrieve(query, top_k=5)
    print("Top resumes for query:")
    for item in top_resumes:
        print(f"{item['filename']}  --> distance: {item['score']:.4f}")