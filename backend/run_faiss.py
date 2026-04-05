from app.vectorstore.faiss_db import FaissDB

if __name__ == "__main__":
    faiss_db = FaissDB()
    faiss_db.build_index()
    faiss_db.load_index()

    query = "Python developer with NLP and machine learning experience"
    results = faiss_db.search(query, top_k=5)
    print("Top matches:")
    for doc, score in results:
        filename = doc.metadata.get("filename", "unknown")
        print(f"- {filename}: distance={score}")