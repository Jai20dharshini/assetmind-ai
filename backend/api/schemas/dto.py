from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
from datetime import datetime

class QueryRequest(BaseModel):
    query: str = Field(..., example="Why did Pump P-101 fail repeatedly?")

class QueryResponse(BaseModel):
    answer: str
    confidence_score: float
    sources: List[Dict[str, Any]]

class EquipmentHealthResponse(BaseModel):
    asset_id: str
    computed_health_score: float
    predicted_remaining_useful_life_hours: int

class MaintenancePredictionRequest(BaseModel):
    asset_id: str
    telemetry_payload: Dict[str, Any]

class ComplianceCheckRequest(BaseModel):
    framework_name: str
    inspection_logs: List[Dict[str, Any]]

class RCALogInput(BaseModel):
    id: int
    description: str

class RCAResponse(BaseModel):
    root_cause_analysis: Dict[str, Any]
    corporate_preventive_directive: Dict[str, Any]

class DashboardOverviewResponse(BaseModel):
    totalAssets: int
    criticalAlerts: int
    complianceScore: int
    documentsProcessed: int
    knowledgeCoverage: int