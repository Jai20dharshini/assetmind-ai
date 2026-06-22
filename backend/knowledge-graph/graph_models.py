from pydantic import BaseModel
from typing import Dict, Any

class GraphNode(BaseModel):
    id: str
    label: str # Equipment, Failure, Regulation
    properties: Dict[str, Any]

class GraphRelationship(BaseModel):
    source_id: str
    target_id: str
    type: str # CAUSES, MENTIONED_IN