from typing import List, Dict, Any

class ComplianceGapDetector:
    @staticmethod
    def evaluate_compliance_gaps(inspections: List[dict], criteria: dict) -> List[dict]:
        gaps = []
        for check in inspections:
            if not check.get("compliance_passed", True):
                gaps.append({
                    "framework_clause_violation": criteria["monitored_clauses"][0],
                    "inspection_checkpoint_id": check.get("id"),
                    "risk_assessment": "Immediate structural correction required."
                })
        return gaps