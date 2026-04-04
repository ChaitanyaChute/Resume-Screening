# app/pipeline/pipeline_retrieval.py

from app.retrieval.retriever import Retriever

class RetrievalPipeline:
    def __init__(self):
        # Initialize retriever class
        self.retriever = Retriever()

    def run(self, query, top_k=5):
        """
        Run retrieval for a single query
        Returns: list of (filename, distance)
        """
        results = self.retriever.retrieve(query, top_k=top_k)
        
        # Convert to dict format
        output = []
        for fname, dist in results:
            output.append({"filename": fname, "distance": dist})
        
        return output

    def run_multiple(self, queries, top_k=5):
        """
        Run retrieval for multiple subqueries.
        Returns: {filename: [distances]}
        """
        retrieved_dict = {}

        for q in queries:
            results = self.run(q, top_k=top_k)

            for r in results:
                fname = r["filename"]
                dist = r["distance"]

                if fname not in retrieved_dict:
                    retrieved_dict[fname] = []

                retrieved_dict[fname].append(dist)

        return retrieved_dict