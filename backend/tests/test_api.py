import pytest
from httpx import AsyncClient
from backend.api.main import app

@pytest.mark.asyncio
async def test_infrastructure_liveness_probe():
    async with AsyncClient(app=app, base_url="http://test") as ac:
        response = await ac.get("/healthz")
    assert response.status_code == 200
    assert response.json()["status"] == "ONLINE"

@pytest.mark.asyncio
async def test_unauthenticated_query_rejection():
    async with AsyncClient(app=app, base_url="http://test") as ac:
        response = await ac.post("/api/v1/query", json={"query": "Why did Pump P-101 fail?"})
    assert response.status_code == 401