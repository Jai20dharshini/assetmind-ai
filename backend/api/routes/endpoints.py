from fastapi import APIRouter, Depends, UploadFile, File, status, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List, Dict, Any
import shutil

from backend.database.db import get_async_db
from backend.api.schemas.dto import *
from backend.api.dependencies.security import get_current_user_clearance, RoleRequirementChecker
from backend.api.dependencies.dashboard_service import DashboardAggregationService

from backend.document-processing.ingestion_pipeline import DocumentIngestionPipeline
from backend.rag-engine.vector_store import ChromaDBClient
from backend.rag-engine.rag_pipeline import AssetMindRAGPipeline
from backend.maintenance-agent.recommendation_engine import ComprehensiveMaintenanceAgent
from backend.compliance-agent.compliance_engine import AutomatedComplianceAgent
from backend.lessons-agent.lessons_generator import LessonsLearnedAgentOrchestrator

core_router = APIRouter(prefix="/v1", tags=["AssetMind Autonomous AI Endpoints"])

# Initialize vector layers shared throughout deployment scopes
vector_client = ChromaDBClient()
rag_pipeline = AssetMindRAGPipeline(vector_client)
ingestion_pipeline = DocumentIngestionPipeline()

@core_router.post("/upload-document", status_code=status.HTTP_202_ACCEPTED)
async def upload_document(
    file: UploadFile = File(...), 
    clearance: dict = Depends(RoleRequirementChecker(["Admin", "Plant Manager"]))
):
    temp_path = f"/tmp/{file.filename}"
    with open(temp_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    
    parsed_data = await ingestion_pipeline.process_pipeline(temp_path)
    await vector_client.add_documents(parsed_data["chunks"], parsed_data["extracted_metadata"])
    return {"status": "SUCCESS", "document_parsed_payload": parsed_data["extracted_metadata"]}

@core_router.post("/query", response_model=QueryResponse)
async def query_knowledge_vault(request: QueryRequest, clearance: dict = Depends(get_current_user_clearance)):
    return await rag_pipeline.execute_query(request.query)

@core_router.post("/equipment/{id}/health", response_model=EquipmentHealthResponse)
async def get_equipment_health_matrix(
    id: str, 
    telemetry: Dict[str, Any], 
    clearance: dict = Depends(get_current_user_clearance)
):
    evaluation = await ComprehensiveMaintenanceAgent.evaluate_asset_risk(id, telemetry)
    return {
        "asset_id": id,
        "computed_health_score": evaluation["metrics"]["computed_health_score"],
        "predicted_remaining_useful_life_hours": evaluation["metrics"]["predicted_remaining_useful_life_hours"]
    }

@core_router.post("/maintenance/predict")
async def request_predictive_maintenance_blueprint(
    request: MaintenancePredictionRequest, 
    clearance: dict = Depends(RoleRequirementChecker(["Admin", "Plant Manager", "Maintenance Engineer"]))
):
    return await ComprehensiveMaintenanceAgent.evaluate_asset_risk(request.asset_id, request.telemetry_payload)

@core_router.post("/compliance/check")
async def initiate_compliance_gap_scan(
    request: ComplianceCheckRequest, 
    clearance: dict = Depends(RoleRequirementChecker(["Admin", "Compliance Officer"]))
):
    return await AutomatedComplianceAgent.run_compliance_audit(request.framework_name, request.inspection_logs)

@core_router.post("/rca/analyze", response_model=RCAResponse)
async def execute_historical_root_cause_analysis(
    log_input: RCALogInput, 
    clearance: dict = Depends(RoleRequirementChecker(["Admin", "Plant Manager", "Maintenance Engineer"]))
):
    historical_mock_incidents = [{"id": 99, "description": "High vibration on drive line standard axis."}]
    analysis = await LessonsLearnedAgentOrchestrator.process_historical_learnings(log_input.model_dump(), historical_mock_incidents)
    return analysis

@core_router.get("/dashboard/overview", response_model=DashboardOverviewResponse)
async def get_dashboard_metrics_aggregation(db: AsyncSession = Depends(get_async_db)):
    return await DashboardAggregationService.gather_overview_metrics(db)