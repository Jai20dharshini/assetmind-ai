from typing import List, Dict, Any
from backend.rag-engine.vector_store import ChromaDBClient

class ContextRetriever:
    def __init__(self, vector_client: ChromaDBClient):
        self.client = vector_client

    async def retrieve_relevant_context(self, query: str) -> List[Dict[str, Any]]:
        return await self.client.similarity_search(query, limit=2)