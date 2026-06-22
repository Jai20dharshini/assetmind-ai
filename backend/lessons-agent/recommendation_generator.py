from backend.lessons-agent.incident_analyzer import IncidentRootCauseAnalyzer
from backend.lessons-agent.pattern_detector import StructuralPatternDetector
from backend.lessons-agent.lessons_generator import KnowledgeBaseLessonsGenerator

class LessonsLearnedAgentOrchestrator:
    @classmethod
    async def process_historical_learnings(cls, current_incident: dict, historical_set: list) -> dict:
        analysis = await IncidentRootCauseAnalyzer.dissect_historical_incident(current_incident)
        patterns = StructuralPatternDetector.identify_cascading_triggers(historical_set)
        lesson = KnowledgeBaseLessonsGenerator.compile_preventive_action(analysis, patterns)
        return {
            "root_cause_analysis": analysis,
            "identified_cascading_patterns": patterns,
            "corporate_preventive_directive": lesson
        }