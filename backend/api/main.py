from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.api.routes.endpoints import core_router
from backend.auth.auth_routes import auth_router
from backend.logging_config import configure_logging

configure_logging()

app = FastAPI(
    title="AssetMind AI - Enterprise Core Backend",
    version="2026.1.0",
    description="Multi-Agent Governance and Deep Knowledge Retrieval System across Distributed Industrial Assets.",
    docs_url="/docs",
    redoc_url="/redocs"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Route registration matching requested layout patterns
app.include_router(auth_router, prefix="/api")
app.include_router(core_router, prefix="/api")

@app.get("/healthz", tags=["Infrastructure Health Check System"])
async def infrastructure_liveness_probe():
    return {"status": "ONLINE", "subsystems_connected": True}