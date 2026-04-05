from collections import defaultdict

class RRF:
    def __init__(self, k=60):
        self.k = k

    def rerank(self, retrieved_dict):
        """
        retrieved_dict: {subquery: [
            {
                "filename": str,
                "score": float,
                "text": str,
                ...
            }
        ]}

        Returns ranked list of dictionaries with RRF score and metadata.
        """
        aggregated = defaultdict(
            lambda: {
                "filename": "",
                "text": "",
                "rrf_score": 0.0,
                "query_hits": [],
                "best_similarity_score": None,
            }
        )

        for query, subquery_results in retrieved_dict.items():
            for rank, item in enumerate(subquery_results, start=1):
                filename = item["filename"]
                entry = aggregated[filename]
                entry["filename"] = filename
                entry["rrf_score"] += 1.0 / (self.k + rank)
                entry["query_hits"].append(query)

                if not entry["text"]:
                    entry["text"] = item.get("text", "")

                item_score = float(item.get("score", 0.0))
                best = entry["best_similarity_score"]
                if best is None or item_score < best:
                    entry["best_similarity_score"] = item_score

        ranked_resumes = sorted(
            aggregated.values(),
            key=lambda x: (x["rrf_score"], -len(x["query_hits"])),
            reverse=True,
        )

        for item in ranked_resumes:
            item["query_hits"] = sorted(set(item["query_hits"]))

        return ranked_resumes



if __name__ == "__main__":
    retrieved = {
        "python and nlp": [
            {"filename": "resume_12.txt", "score": 0.22, "text": "Python NLP work"},
            {"filename": "resume_7.txt", "score": 0.35, "text": "Backend work"},
        ],
        "react and sql": [
            {"filename": "resume_7.txt", "score": 0.20, "text": "React SQL work"},
            {"filename": "resume_23.txt", "score": 0.55, "text": "Frontend work"},
        ],
    }

    rrf = RRF()
    ranked = rrf.rerank(retrieved)
    print("Final ranked resumes:")
    for item in ranked:
        print(f"{item['filename']} --> RRF score: {item['rrf_score']:.4f}")