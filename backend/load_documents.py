#!/usr/bin/env python3
"""
Script to load sample FOTA debugging documents into the vector database
"""

import asyncio
import logging
import sys
from pathlib import Path

from services.vector_db import vector_db
from services.embeddings import embedding_service  
from services.document_ingestion import document_ingestion

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

async def main():
    """Load sample documents into the vector database"""
    logger.info("Starting document loading process...")
    
    try:
        # Initialize services
        logger.info("Initializing services...")
        
        # Initialize embedding service (optional, will use ChromaDB default if not available)
        await embedding_service.initialize()
        embedding_info = await embedding_service.get_embedding_info()
        logger.info(f"Embedding service status: {embedding_info}")
        
        # Initialize vector database
        await vector_db.initialize()
        
        # Check current state
        collection_info = await vector_db.get_collection_info()
        logger.info(f"Vector database status: {collection_info}")
        
        if collection_info.get("document_count", 0) > 0:
            logger.info(f"Database already contains {collection_info['document_count']} documents")
            response = input("Do you want to reset and reload all documents? (y/N): ")
            if response.lower() in ['y', 'yes']:
                logger.info("Resetting collection...")
                await vector_db.reset_collection()
            else:
                logger.info("Keeping existing documents, adding new ones...")
        
        # Load documents from the data directory
        documents_dir = Path("data/documents")
        if not documents_dir.exists():
            logger.error(f"Documents directory not found: {documents_dir}")
            return 1
        
        logger.info(f"Loading documents from: {documents_dir}")
        chunks_loaded = await document_ingestion.ingest_directory(str(documents_dir))
        
        if chunks_loaded > 0:
            logger.info(f"Successfully loaded {chunks_loaded} document chunks")
            
            # Get final stats
            final_stats = await document_ingestion.get_ingestion_stats()
            logger.info(f"Final ingestion stats: {final_stats}")
            
            # Test a sample query
            logger.info("Testing vector search with sample query...")
            test_results = await vector_db.similarity_search(
                "How do I debug FOTA update failures?",
                n_results=3
            )
            
            logger.info(f"Sample search returned {test_results['count']} results")
            if test_results['count'] > 0:
                logger.info(f"Top result preview: {test_results['documents'][0][:200]}...")
            
        else:
            logger.error("No documents were loaded")
            return 1
        
        logger.info("Document loading completed successfully!")
        return 0
        
    except Exception as e:
        logger.error(f"Failed to load documents: {e}")
        return 1

if __name__ == "__main__":
    exit_code = asyncio.run(main())
    sys.exit(exit_code)