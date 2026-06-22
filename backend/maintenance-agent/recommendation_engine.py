from backend.maintenance-agent.health_scoring import AssetHealthScorer
from backend.maintenance-agent.failure_prediction import XGBoostPlaceholderModel
from backend.maintenance-agent.maintenance_scheduler import AutonomousMaintenanceScheduler

class ComprehensiveMaintenanceAgent:
    @classmethod
    async def evaluate_asset_risk(cls, asset_id: str, telemetry: dict) -> dict:
        health = AssetHealthScorer.calculate_health(telemetry)
        rul = XGBoostPlaceholderModel.predict_rul_hours({"health_score": health})
        schedule = AutonomousMaintenanceScheduler.balance_schedules(asset_id, rul)
        
        return {
            "asset_id": asset_id,
            "metrics": {"computed_health_score": health, "predicted_remaining_useful_life_hours": rul},
            "orchestrated_strategy": schedule
        }