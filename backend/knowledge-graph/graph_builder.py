from backend.knowledge-graph.neo4j_client import Neo4jClient
from backend.knowledge-graph.graph_models import GraphNode, GraphRelationship

class IndustrialGraphBuilder:
    def __init__(self, client: Neo4jClient):
        self.client = client

    async def create_node(self, node: GraphNode):
        cypher = "MERGE (n : " + node.label + " {id: $id}) SET n += $props RETURN n"
        await self.client.execute_cypher(cypher, {"id": node.id, "props": node.properties})

    async def create_relationship(self, rel: GraphRelationship):
        cypher = f"MATCH (a), (b) WHERE a.id = $src AND b.id = $dst MERGE (a)-[r:{rel.type}]->(b) RETURN r"
        await self.client.execute_cypher(cypher, {"src": rel.source_id, "dst": rel.target_id})