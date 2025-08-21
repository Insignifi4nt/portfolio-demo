import os
import asyncio
from typing import List, Dict, Optional
import logging
from pathlib import Path

from langchain_community.document_loaders import (
    TextLoader,
    PyPDFLoader,
    DirectoryLoader
)
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain.schema import Document

from .vector_db import vector_db

logger = logging.getLogger(__name__)

class DocumentIngestionService:
    """Service for loading and processing documents into the vector database"""
    
    def __init__(self):
        self.text_splitter = RecursiveCharacterTextSplitter(
            chunk_size=1000,  # Reasonable chunk size for RAG
            chunk_overlap=200,  # Overlap to preserve context
            length_function=len,
            separators=["\n\n", "\n", " ", ""]
        )
    
    async def load_text_file(self, file_path: str) -> List[Document]:
        """Load a single text file"""
        try:
            loader = TextLoader(file_path, encoding='utf-8')
            documents = loader.load()
            logger.info(f"Loaded text file: {file_path}")
            return documents
        except Exception as e:
            logger.error(f"Failed to load text file {file_path}: {e}")
            return []
    
    async def load_pdf_file(self, file_path: str) -> List[Document]:
        """Load a single PDF file"""
        try:
            loader = PyPDFLoader(file_path)
            documents = loader.load()
            logger.info(f"Loaded PDF file: {file_path} ({len(documents)} pages)")
            return documents
        except Exception as e:
            logger.error(f"Failed to load PDF file {file_path}: {e}")
            return []
    
    async def load_directory(self, directory_path: str) -> List[Document]:
        """Load all supported documents from a directory"""
        try:
            # Load text files
            txt_loader = DirectoryLoader(
                directory_path, 
                glob="*.txt",
                loader_cls=TextLoader,
                loader_kwargs={'encoding': 'utf-8'}
            )
            txt_documents = txt_loader.load()
            
            # Load PDF files
            pdf_loader = DirectoryLoader(
                directory_path,
                glob="*.pdf", 
                loader_cls=PyPDFLoader
            )
            pdf_documents = pdf_loader.load()
            
            # Load markdown files  
            md_loader = DirectoryLoader(
                directory_path,
                glob="*.md",
                loader_cls=TextLoader,
                loader_kwargs={'encoding': 'utf-8'}
            )
            md_documents = md_loader.load()
            
            all_documents = txt_documents + pdf_documents + md_documents
            logger.info(f"Loaded {len(all_documents)} documents from directory: {directory_path}")
            
            return all_documents
            
        except Exception as e:
            logger.error(f"Failed to load directory {directory_path}: {e}")
            return []
    
    def split_documents(self, documents: List[Document]) -> List[Document]:
        """Split documents into smaller chunks for better retrieval"""
        try:
            split_docs = self.text_splitter.split_documents(documents)
            logger.info(f"Split {len(documents)} documents into {len(split_docs)} chunks")
            return split_docs
        except Exception as e:
            logger.error(f"Failed to split documents: {e}")
            return documents
    
    async def ingest_documents(
        self, 
        documents: List[Document],
        source_type: str = "unknown"
    ) -> int:
        """Process and store documents in the vector database"""
        if not documents:
            logger.warning("No documents to ingest")
            return 0
        
        try:
            # Split documents into chunks
            split_docs = self.split_documents(documents)
            
            # Prepare documents for vector database
            texts = []
            metadatas = []
            ids = []
            
            for i, doc in enumerate(split_docs):
                texts.append(doc.page_content)
                
                # Create metadata with source information
                metadata = {
                    "source": doc.metadata.get("source", "unknown"),
                    "source_type": source_type,
                    "chunk_index": i,
                    "total_chunks": len(split_docs)
                }
                
                # Add page number for PDFs
                if "page" in doc.metadata:
                    metadata["page"] = doc.metadata["page"]
                
                metadatas.append(metadata)
                ids.append(f"{source_type}_{i}")
            
            # Add to vector database
            await vector_db.add_documents(
                documents=texts,
                metadatas=metadatas,
                ids=ids
            )
            
            logger.info(f"Successfully ingested {len(split_docs)} document chunks")
            return len(split_docs)
            
        except Exception as e:
            logger.error(f"Failed to ingest documents: {e}")
            return 0
    
    async def ingest_file(self, file_path: str) -> int:
        """Ingest a single file"""
        file_path = Path(file_path)
        
        if not file_path.exists():
            logger.error(f"File does not exist: {file_path}")
            return 0
        
        # Determine file type and load accordingly
        if file_path.suffix.lower() == '.pdf':
            documents = await self.load_pdf_file(str(file_path))
            source_type = "pdf"
        elif file_path.suffix.lower() in ['.txt', '.md']:
            documents = await self.load_text_file(str(file_path))
            source_type = "text"
        else:
            logger.warning(f"Unsupported file type: {file_path.suffix}")
            return 0
        
        return await self.ingest_documents(documents, source_type)
    
    async def ingest_directory(self, directory_path: str) -> int:
        """Ingest all supported files from a directory"""
        directory_path = Path(directory_path)
        
        if not directory_path.exists():
            logger.error(f"Directory does not exist: {directory_path}")
            return 0
        
        documents = await self.load_directory(str(directory_path))
        return await self.ingest_documents(documents, "directory")
    
    async def get_ingestion_stats(self) -> Dict:
        """Get statistics about ingested documents"""
        try:
            collection_info = await vector_db.get_collection_info()
            return {
                "status": "ready",
                "total_chunks": collection_info.get("document_count", 0),
                "collection_status": collection_info.get("status", "unknown")
            }
        except Exception as e:
            logger.error(f"Failed to get ingestion stats: {e}")
            return {
                "status": "error",
                "error": str(e)
            }

# Global instance
document_ingestion = DocumentIngestionService()