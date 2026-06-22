import fitz  # PyMuPDF
from typing import Dict, Any

class AsyncPDFParser:
    @staticmethod
    async def extract_text(file_path: str) -> str:
        text_content = []
        with fitz.open(file_path) as doc:
            for page in doc:
                text_content.append(page.get_text())
        return "\n".join(text_content)