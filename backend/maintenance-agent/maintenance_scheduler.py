from datetime import datetime, timedelta

class AutonomousMaintenanceScheduler:
    @staticmethod
    def balance_schedules(asset_id: str, rul_hours: int) -> dict:
        severity = "Low"
        if rul_hours < 72: severity = "Critical"
        elif rul_hours < 300: severity = "High"
        elif rul_hours < 720: severity = "Medium"
        
        target_date = datetime.utcnow() + timedelta(hours=max(12, rul_hours * 0.8))
        return {
            "asset_id": asset_id,
            "urgency": severity,
            "recommended_execution_window": target_date.isoformat(),
            "action_type": "Preemptive Comprehensive Refurbishment" if severity == "Critical" else "Standard Inspection Cycle"
        }