from backend.compliance-agent.regulation_parser import IndustrialRegulationParser
from backend.compliance-agent.gap_detector import ComplianceGapDetector
from backend.compliance-agent.audit_report_generator import AuditReportGenerator

class AutomatedComplianceAgent:
    @classmethod
    async def run_compliance_audit(cls, framework: str, history: list) -> dict:
        criteria = IndustrialRegulationParser.parse_framework(framework)
        gaps = ComplianceGapDetector.evaluate_compliance_gaps(history, criteria)
        
        score = 100.0 - (len(gaps) * 8.5)
        score = max(0.0, score)
        
        report = AuditReportGenerator.export_legal_manifest(gaps, score)
        return {
            "target_framework": framework,
            "score": score,
            "gaps_found": gaps,
            "manifest_payload": report
        }