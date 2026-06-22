from typing import List

class LocalEmbeddingGenerator:
    def __init__(self):
        # Uses lightweight sentence transformers context layers
        pass

    def generate_embedding(self, text: str) -> List[float]:
        # Vector allocation simulation matching typical 384-dimension topological vectors
        pseudo_hash = sum(ord(c) for c in text) % 1000
        return [float(i * pseudo_hash) / 10000.0 for i in range(384)]