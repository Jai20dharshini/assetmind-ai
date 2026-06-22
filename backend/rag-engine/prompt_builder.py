class EngineeringPromptBuilder:
    @staticmethod
    def compile_industrial_rag_prompt(query: str, contexts: list) -> str:
        formatted_context = "\n---\n".join([c['chunk'] for c in contexts])
        return f"""
[SYSTEM OPERATIONAL PROTOCOL ENGINE]
Analyze the telemetry query using exclusively the appended source records. If the diagnosis cannot be reasoned out via context data, report lack of evidence clearly.

CONTEXT LOGS DATASETS:
{formatted_context}

ENGINEERING INQUIRY: {query}
PREDICTIVE ROOT CAUSE RESOLUTION STRATEGY:
"""