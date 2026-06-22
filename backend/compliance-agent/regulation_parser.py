class IndustrialRegulationParser:
    @staticmethod
    def parse_framework(framework_name: str) -> dict:
        frameworks = {
            "Factory Act": ["Section 21: Guarding of Machinery", "Section 38: Precautions in Case of Fire"],
            "OISD": ["OISD-STD-116: Fire Protection Standard for Petroleum Plants"],
            "PESO": ["Static and Mobile Pressure Vessels Rules"],
            "ISO 9001": ["Clause 8.5: Production and Service Provision"],
            "ISO 45001": ["Clause 8.1.2: Eliminating Hazards and Reducing OH&S Risks"]
        }
        return {"framework": framework_name, "monitored_clauses": frameworks.get(framework_name, ["General Operational Safety Clause"])}