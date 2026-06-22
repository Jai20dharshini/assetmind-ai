from typing import Dict, Any
from backend.document-processing.pdf_parser import AsyncPDFParser
from backend.document-processing.entity_extractor import SpacyEntityExtractor
from backend.document-processing.document_classifier import IndustrialDocumentClassifier
from backend.document-processing.chunking import DocumentChunker

class DocumentIngestionPipeline:
    def __init__(self):
        self.parser = AsyncPDFParser()
        self.extractor = SpacyEntityExtractor()
        self.classifier = IndustrialDocumentClassifier()

    async def process_pipeline(self, file_path: str) -> Dict[str, Any]:
        raw_text = await self.parser.extract_text(file_path)
        if not raw_text.strip():
            from backend.document-processing.image_ocr import IndustrialOCRProcessor
            raw_text = await IndustrialOCRProcessor.run_ocr(file_path)
            
        entities = await self.extractor.extract_entities(raw_text)
        doc_type = await self.classifier.classify(raw_text)
        chunks = DocumentChunker.chunk_text(raw_text)
        
        return {
            "document_classification": doc_type,
            "extracted_metadata": entities,
            "payload_chunks_count": len(chunks),
            "chunks": chunks
        }