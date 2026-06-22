class KnowledgeBaseLessonsGenerator:
    @staticmethod
    def compile_preventive_action(cause_analysis: dict, triggers: list) -> dict:
        return {
            "lesson_learned_id": "LL-2026-09",
            "preventive_protocol": f"Enforce automated dynamic vibration damping whenever telemetry correlates with {cause_analysis['inferred_root_cause']}",
            "system_warning_flag": triggers[0] if triggers else "Standard risk profile maintained."
        }