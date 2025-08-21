import chromadb
from chromadb.config import Settings
import os
from typing import List, Dict, Optional
import logging

logger = logging.getLogger(__name__)

class VectorDatabase:
    """ChromaDB vector database wrapper for RAG functionality"""
    
    def __init__(self, persist_directory: str = "./vector_db"):
        """Initialize ChromaDB client with persistence"""
        self.persist_directory = persist_directory
        self.client = None
        self.collection = None
        self.collection_name = "fota_debugging_docs"
        
    async def initialize(self):
        """Initialize ChromaDB client and collection"""
        try:
            # Ensure the persist directory exists
            os.makedirs(self.persist_directory, exist_ok=True)
            
            # Initialize ChromaDB client with persistence
            self.client = chromadb.PersistentClient(
                path=self.persist_directory,
                settings=Settings(
                    anonymized_telemetry=False,  # Disable telemetry for privacy
                    allow_reset=True
                )
            )
            
            # Get or create collection for FOTA debugging documents
            self.collection = self.client.get_or_create_collection(
                name=self.collection_name,
                metadata={"description": "FOTA debugging documents and logs"}
            )
            
            logger.info(f"ChromaDB initialized with collection: {self.collection_name}")
            logger.info(f"Collection contains {self.collection.count()} documents")
            
        except Exception as e:
            logger.error(f"Failed to initialize ChromaDB: {e}")
            raise
    
    async def add_documents(
        self, 
        documents: List[str], 
        metadatas: List[Dict], 
        embeddings: Optional[List[List[float]]] = None,
        ids: Optional[List[str]] = None
    ):
        """Add documents to the vector database"""
        if not self.collection:
            raise RuntimeError("Database not initialized. Call initialize() first.")
        
        try:
            # Generate IDs if not provided
            if not ids:
                ids = [f"doc_{i}" for i in range(len(documents))]
            
            if embeddings:
                # Add with pre-computed embeddings
                self.collection.add(
                    documents=documents,
                    metadatas=metadatas,
                    embeddings=embeddings,
                    ids=ids
                )
            else:
                # Let ChromaDB compute embeddings (uses default embedding function)
                self.collection.add(
                    documents=documents,
                    metadatas=metadatas,
                    ids=ids
                )
            
            logger.info(f"Added {len(documents)} documents to collection")
            
        except Exception as e:
            logger.error(f"Failed to add documents: {e}")
            raise
    
    async def similarity_search(
        self, 
        query: str, 
        n_results: int = 5,
        where: Optional[Dict] = None
    ) -> Dict:
        """Search for similar documents using vector similarity"""
        if not self.collection:
            raise RuntimeError("Database not initialized. Call initialize() first.")
        
        try:
            results = self.collection.query(
                query_texts=[query],
                n_results=n_results,
                where=where,
                include=["documents", "metadatas", "distances"]
            )
            
            # Format results for easier consumption
            formatted_results = {
                "documents": results["documents"][0] if results["documents"] else [],
                "metadatas": results["metadatas"][0] if results["metadatas"] else [],
                "distances": results["distances"][0] if results["distances"] else [],
                "count": len(results["documents"][0]) if results["documents"] else 0
            }
            
            logger.info(f"Found {formatted_results['count']} similar documents for query")
            return formatted_results
            
        except Exception as e:
            logger.error(f"Failed to search documents: {e}")
            raise
    
    async def get_collection_info(self) -> Dict:
        """Get information about the current collection"""
        if not self.collection:
            return {"status": "not_initialized", "count": 0}
        
        try:
            count = self.collection.count()
            return {
                "status": "initialized",
                "collection_name": self.collection_name,
                "document_count": count,
                "persist_directory": self.persist_directory
            }
        except Exception as e:
            logger.error(f"Failed to get collection info: {e}")
            return {"status": "error", "error": str(e)}
    
    async def reset_collection(self):
        """Reset the collection (useful for development)"""
        if not self.client:
            raise RuntimeError("Database not initialized.")
        
        try:
            self.client.delete_collection(name=self.collection_name)
            self.collection = self.client.create_collection(
                name=self.collection_name,
                metadata={"description": "FOTA debugging documents and logs"}
            )
            logger.info(f"Reset collection: {self.collection_name}")
        except Exception as e:
            logger.error(f"Failed to reset collection: {e}")
            raise

# Global instance to be used across the application
vector_db = VectorDatabase()