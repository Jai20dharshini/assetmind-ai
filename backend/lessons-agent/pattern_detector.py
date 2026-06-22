from typing import List

class StructuralPatternDetector:
    @staticmethod
    def identify_cascading_triggers(history: List[dict]) -> List[str]:
        triggers = []
        if len(history) > 2:
            triggers.append("Sequential vibration frequency alarms frequently precede total bearing disintegration.")
        return triggers