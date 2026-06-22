class IndustrialDocumentClassifier:
    @staticmethod
    async def classify(text: str) -> str:
        lowered = text.lower()
        if "maintenance" in lowered or "repair" in lowered:
            return "Standard Operating Maintenance Log"
        if "regulation" in lowered or "factory act" in lowered or "peso" in lowered:
            return "Regulatory Compliance Framework Directive"
        return "Generic Plant Incident Summary Document"