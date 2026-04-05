
from collections import defaultdict

class RRF:
    def __init__(self, k=60):
        self.k = k

    def rerank(self, retrieved_dict):
        """
        retrieved_dict: {resume_filename: [list of distances from each sub-query]}
        Returns: list of (resume_filename, RRF_score) sorted by highest score
        """
        
        resume_ranks = defaultdict(list)

        
        for subquery_results in retrieved_dict.values():
           
            pass  
        rrf_scores = {}
        for resume, distances in retrieved_dict.items():
            
            ranks = [i+1 for i in range(len(distances))]
            score = sum([1 / (self.k + r) for r in ranks])
            rrf_scores[resume] = score

        
        ranked_resumes = sorted(rrf_scores.items(), key=lambda x: x[1], reverse=True)
        return ranked_resumes



if __name__ == "__main__":
    
    retrieved = {
        "resume_12.pdf": [120.4, 122.0, 121.5],
        "resume_7.pdf": [123.1, 124.2],
        "resume_23.pdf": [125.0]
    }

    rrf = RRF()
    ranked = rrf.rerank(retrieved)
    print("Final ranked resumes:")
    for r, score in ranked:
        print(f"{r} --> RRF score: {score:.4f}")