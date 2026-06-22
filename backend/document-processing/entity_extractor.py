import re
from typing import Dict, Any

class SpacyEntityExtractor:
    def __init__(self):
        # Compiled telemetry capture regex sequences configured for manufacturing plants
        self.asset_pattern = re.compile(r'\b[A-Z]{3,5}-\d{2,4}[A-Z]?\b')
        self.date_pattern = re.compile(r'\b\d{4}-\d{2}-\d{2}\b')

    async def extract_entities(self, text: str) -> Dict[str, Any]:
        assets = self.asset_pattern.findall(text)
        dates = self.date_pattern.findall(text)
        
        failure_keywords = ["bearing wear", "cavitation", "seal leak", "overheating", "voltage spike", "rupture"]
        detected_failures = [kw for kw in failure_keywords if kw in text.lower()]
        
        return {
            "equipment": assets[0] if assets else "UNKNOWN-ASSET",
            "failure": detected_failures[0] if detected_failures else "Unspecified Technical Deviation",
            "date": dates[0] if dates else "2026-01-01",
            "raw_entities_found": len(assets) + len(dates)
        }