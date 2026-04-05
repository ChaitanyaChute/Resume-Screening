from app.pipeline.pipeline import run_pipeline


def run_full_pipeline(job_description, top_k=5):
    results = run_pipeline(job_description, top_k=top_k)

    print("Subqueries:")
    for item in results.get("subqueries", []):
        print(f"- {item}")

    print("\nTop reranked resumes:")
    for item in results.get("ranked_documents", []):
        print(
            f"- {item['filename']} | "
            f"rrf={item['rrf_score']:.4f} | "
            f"best_similarity={item['best_similarity_score']}"
        )

    print("\nFinal response:\n")
    print(results.get("response", ""))
    return results


if __name__ == "__main__":
    jd = input("Enter Job Description: ")
    run_full_pipeline(jd, top_k=5)