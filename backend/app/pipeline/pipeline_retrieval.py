# app/pipeline/pipeline_retrieval.py

from app.retrieval.retriever import Retriever

class RetrievalPipeline:
    def __init__(self):
        self.retriever = Retriever()

    def run(self, query, top_k=5):
        """
        Run retrieval for a single query.
        Returns: list of retrieval dictionaries.
        """
        return self.retriever.retrieve(query, top_k=top_k)

    def run_multiple(self, queries, top_k=5):
        """
        Run retrieval for multiple subqueries.
        Returns: {subquery: [retrieval_items]}
        """
        retrieved_dict = {}

        for q in queries:
            retrieved_dict[q] = self.run(q, top_k=top_k)

        return retrieved_dict