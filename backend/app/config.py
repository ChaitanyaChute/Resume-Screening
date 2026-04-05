import os

EMBEDDING_MODEL = "all-MiniLM-L6-v2"
PROCESSED_DIR = "data/processed"
EMBEDDINGS_DIR = "data/embeddings"
FAISS_INDEX_DIR = "data/faiss_index"
LANGCHAIN_FAISS_INDEX_DIR = os.path.join(FAISS_INDEX_DIR, "langchain_index")

OPENAI_API_KEY = os.getenv("OPENAI_API_KEY", "")
OPENAI_MODEL = os.getenv("OPENAI_MODEL", "gpt-4o-mini")

CHUNK_SIZE = 1000
CHUNK_OVERLAP = 200
TOP_K = 5
RRF_K = 60
MAX_SUBQUERIES = 5