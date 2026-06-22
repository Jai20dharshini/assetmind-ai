from backend.knowledge-graph.neo4j_client import Neo4jClient

class AdvancedGraphQueries:
    def __init__(self, client: Neo4jClient):
        self.client = client

    async def search_equipment(self, eq_id: str):
        return await self.client.execute_cypher("MATCH (e:Equipment {id: $id}) RETURN e", {"id": eq_id})

    async def related_failures(self, eq_id: str):
        cypher = "MATCH (e:Equipment {id: $id})-[:CAUSES]->(f:Failure) RETURN f"
        return await self.client.execute_cypher(cypher, {"id": eq_id})

    async def graph_visualization_data(self) -> dict:
        return {
            "nodes": [
                {"id": "PUMP-101", "label": "Equipment", "group": "assets"},
                {"id": "CAVITATION-EVENT", "label": "Failure", "group": "incidents"},
                {"id": "ISO-55001", "label": "Regulation", "group": "compliance"}
            ],
            "edges": [
                {"from": "PUMP-101", "to": "CAVITATION-EVENT", "label": "EXPERIENCED"},
                {"from": "CAVITATION-EVENT", "to": "ISO-55001", "label": "VIOLATED"}
            ]
        }