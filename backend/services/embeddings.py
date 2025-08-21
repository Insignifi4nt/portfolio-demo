import os
import asyncio
from typing import List, Optional, Dict
import logging
from openai import AsyncOpenAI
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

logger = logging.getLogger(__name__)

class EmbeddingService:
    """Service for generating embeddings using OpenAI API"""
    
    def __init__(self):
        self.client = None
        self.model = "text-embedding-3-small"  # Cost-effective embedding model
        self.max_tokens = 8191  # Max tokens for text-embedding-3-small
        self.batch_size = 100   # Process embeddings in batches
        
    async def initialize(self):
        """Initialize the OpenAI client"""
        api_key = os.getenv("OPENAI_API_KEY")
        
        if not api_key:
            logger.warning("OpenAI API key not found. Embeddings will use ChromaDB default.")
            return False
        
        try:
            self.client = AsyncOpenAI(api_key=api_key)
            logger.info("OpenAI embedding service initialized")
            return True
        except Exception as e:
            logger.error(f"Failed to initialize OpenAI client: {e}")
            return False
    
    def _truncate_text(self, text: str) -> str:
        """Truncate text to fit within token limits"""
        # Rough estimation: 4 characters per token
        max_chars = self.max_tokens * 4
        if len(text) <= max_chars:
            return text
        
        logger.warning(f"Truncating text from {len(text)} to {max_chars} characters")
        return text[:max_chars]
    
    async def generate_embedding(self, text: str) -> Optional[List[float]]:
        """Generate embedding for a single text"""
        if not self.client:
            logger.warning("OpenAI client not initialized")
            return None
        
        try:
            # Truncate text if necessary
            truncated_text = self._truncate_text(text)
            
            response = await self.client.embeddings.create(
                model=self.model,
                input=truncated_text,
                encoding_format="float"
            )
            
            embedding = response.data[0].embedding
            logger.debug(f"Generated embedding with dimension: {len(embedding)}")
            return embedding
            
        except Exception as e:
            logger.error(f"Failed to generate embedding: {e}")
            return None
    
    async def generate_embeddings_batch(self, texts: List[str]) -> List[Optional[List[float]]]:
        """Generate embeddings for multiple texts in batches"""
        if not self.client:
            logger.warning("OpenAI client not initialized")
            return [None] * len(texts)
        
        embeddings = []
        
        # Process in batches to avoid rate limits
        for i in range(0, len(texts), self.batch_size):
            batch = texts[i:i + self.batch_size]
            batch_embeddings = await self._process_batch(batch)
            embeddings.extend(batch_embeddings)
            
            # Add small delay between batches to respect rate limits
            if i + self.batch_size < len(texts):
                await asyncio.sleep(0.1)
        
        return embeddings
    
    async def _process_batch(self, texts: List[str]) -> List[Optional[List[float]]]:
        """Process a batch of texts"""
        try:
            # Truncate all texts in batch
            truncated_texts = [self._truncate_text(text) for text in texts]
            
            response = await self.client.embeddings.create(
                model=self.model,
                input=truncated_texts,
                encoding_format="float"
            )
            
            embeddings = [data.embedding for data in response.data]
            logger.info(f"Generated {len(embeddings)} embeddings in batch")
            return embeddings
            
        except Exception as e:
            logger.error(f"Failed to generate batch embeddings: {e}")
            return [None] * len(texts)
    
    async def get_embedding_info(self) -> Dict:
        """Get information about the embedding service"""
        return {
            "status": "initialized" if self.client else "not_initialized",
            "model": self.model,
            "max_tokens": self.max_tokens,
            "batch_size": self.batch_size,
            "api_key_configured": bool(os.getenv("OPENAI_API_KEY"))
        }
    
    def is_available(self) -> bool:
        """Check if the embedding service is available"""
        return self.client is not None

# Global instance
embedding_service = EmbeddingService()