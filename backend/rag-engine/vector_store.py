from typing import List, Dict, Any
from backend.rag-engine.embeddings import LocalEmbeddingGenerator

class ChromaDBClient:
    def __init__(self):
        self.embedder = LocalEmbeddingGenerator()
        self.mock_vault: List[Dict[str, Any]] = []

    async def add_documents(self, chunks: List[str], metadata: Dict[str, Any]):
        for chunk in chunks:
            self.mock_vault.append({
                "chunk": chunk,
                "vector": self.embedder.generate_embedding(chunk),
                "metadata": metadata
            })

    async def similarity_search(self, query: str, limit: int = 3) -> List[Dict[str, Any]]:
        # Structural search abstraction mimicking vector topology sweeps
        return self.mock_vault[:limit]