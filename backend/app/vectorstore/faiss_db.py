import os
from typing import List

from langchain_community.document_loaders import TextLoader
from langchain_community.vectorstores import FAISS
from langchain_core.documents import Document
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_text_splitters import RecursiveCharacterTextSplitter

from app.config import (
    CHUNK_OVERLAP,
    CHUNK_SIZE,
    EMBEDDING_MODEL,
    LANGCHAIN_FAISS_INDEX_DIR,
    PROCESSED_DIR,
)

class FaissDB:
    def __init__(self, index_dir: str | None = None):
        self.index_dir = index_dir or LANGCHAIN_FAISS_INDEX_DIR
        self.embedding_model = HuggingFaceEmbeddings(model_name=EMBEDDING_MODEL)
        self.vectorstore: FAISS | None = None

    def _load_documents(self) -> List[Document]:
        if not os.path.isdir(PROCESSED_DIR):
            raise FileNotFoundError(
                f"Processed directory not found: {PROCESSED_DIR}. "
                "Run preprocessing before building the index."
            )

        documents: List[Document] = []
        for name in sorted(os.listdir(PROCESSED_DIR)):
            if not name.endswith(".txt"):
                continue

            path = os.path.join(PROCESSED_DIR, name)
            loaded = TextLoader(path, encoding="utf-8").load()
            for doc in loaded:
                doc.metadata["filename"] = name
            documents.extend(loaded)

        if not documents:
            raise ValueError(
                f"No .txt files found in {PROCESSED_DIR}. "
                "Expected cleaned resumes in text format."
            )

        return documents

    def build_index(self):
        documents = self._load_documents()
        splitter = RecursiveCharacterTextSplitter(
            chunk_size=CHUNK_SIZE,
            chunk_overlap=CHUNK_OVERLAP,
        )
        chunks = splitter.split_documents(documents)

        self.vectorstore = FAISS.from_documents(chunks, self.embedding_model)

        os.makedirs(self.index_dir, exist_ok=True)
        self.vectorstore.save_local(self.index_dir)
        print(f"LangChain FAISS index built and saved at: {self.index_dir}")

    def load_index(self):
        if not os.path.isdir(self.index_dir):
            raise FileNotFoundError(
                f"Index directory not found: {self.index_dir}. "
                "Build the index before loading it."
            )

        self.vectorstore = FAISS.load_local(
            self.index_dir,
            self.embedding_model,
            allow_dangerous_deserialization=True,
        )
        print(f"LangChain FAISS index loaded from: {self.index_dir}")

    def ensure_index(self):
        if self.vectorstore is not None:
            return

        if os.path.isdir(self.index_dir):
            self.load_index()
        else:
            self.build_index()

    def as_retriever(self, top_k=5):
        self.ensure_index()
        return self.vectorstore.as_retriever(
            search_type="similarity",
            search_kwargs={"k": top_k},
        )

    def similarity_search_with_score(self, query: str, top_k=5):
        self.ensure_index()
        return self.vectorstore.similarity_search_with_score(query, k=top_k)

    def search(self, query: str, top_k=5):
        """
        Backward-compatible wrapper expected by older scripts.
        Returns: list[(Document, distance)]
        """
        return self.similarity_search_with_score(query, top_k=top_k)