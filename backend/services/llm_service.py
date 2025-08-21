"""LLM service using Groq for fast inference"""

import os
import logging
from typing import Optional, List, Dict, Any
from langchain_groq import ChatGroq
from langchain_core.messages import HumanMessage, SystemMessage
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser

logger = logging.getLogger(__name__)

class LLMService:
    """Service for LLM operations using Groq"""
    
    def __init__(self):
        self.llm: Optional[ChatGroq] = None
        self.chain = None
        self.is_initialized = False
    
    async def initialize(self):
        """Initialize the Groq LLM service"""
        try:
            groq_api_key = os.getenv("GROQ_API_KEY")
            if not groq_api_key:
                logger.warning("GROQ_API_KEY not found. LLM features will be disabled.")
                return
            
            # Initialize ChatGroq with fast model for RAG
            self.llm = ChatGroq(
                groq_api_key=groq_api_key,
                model_name="openai/gpt-oss-120b",  # Fast reasoning model
                temperature=0.1,  # Low temperature for factual responses
                max_tokens=1024,
                timeout=30,
                max_retries=2,
            )
            
            # Create RAG prompt template
            system_prompt = """You are an expert FOTA (Firmware Over-The-Air) debugging assistant. 
You help developers troubleshoot FOTA update issues using the provided context documents.

Guidelines:
- Use ONLY the provided context to answer questions
- Be specific and actionable in your debugging advice
- If the context doesn't contain relevant information, say so
- Reference specific log patterns, error codes, or procedures from the context
- Structure answers with clear steps when applicable
- Focus on root cause analysis and practical solutions

Context Documents:
{context}

Question: {question}"""

            self.prompt = ChatPromptTemplate.from_messages([
                ("system", system_prompt),
                ("human", "{question}")
            ])
            
            # Create the chain
            self.chain = self.prompt | self.llm | StrOutputParser()
            
            self.is_initialized = True
            logger.info("LLM service initialized successfully with Groq")
            
        except Exception as e:
            logger.error(f"Failed to initialize LLM service: {e}")
            self.is_initialized = False
    
    async def generate_response(
        self, 
        question: str, 
        context_documents: List[Dict[str, Any]], 
        max_tokens: Optional[int] = None
    ) -> Dict[str, Any]:
        """Generate a response using the LLM with retrieved context"""
        
        if not self.is_initialized or not self.chain:
            logger.warning("LLM service not initialized, falling back to context summary")
            return await self._fallback_response(question, context_documents)
        
        try:
            # Format context documents
            context_text = self._format_context(context_documents)
            
            # Update token limit if provided
            if max_tokens and self.llm:
                self.llm.max_tokens = min(max_tokens, 2048)
            
            # Generate response using the chain
            response = await self.chain.ainvoke({
                "context": context_text,
                "question": question
            })
            
            return {
                "response": response.strip(),
                "method": "llm_generation",
                "model": "openai/gpt-oss-120b"
            }
            
        except Exception as e:
            logger.error(f"LLM generation failed: {e}")
            return await self._fallback_response(question, context_documents)
    
    def _format_context(self, documents: List[Dict[str, Any]]) -> str:
        """Format retrieved documents for LLM context"""
        if not documents:
            return "No relevant context found."
        
        formatted_docs = []
        for i, doc in enumerate(documents, 1):
            content = doc.get('content', doc.get('document', ''))
            source = doc.get('source', doc.get('metadata', {}).get('source', f'doc_{i}'))
            
            formatted_docs.append(f"Document {i} (Source: {source}):\n{content}\n")
        
        return "\n".join(formatted_docs)
    
    async def _fallback_response(self, question: str, context_documents: List[Dict[str, Any]]) -> Dict[str, Any]:
        """Fallback response when LLM is unavailable"""
        if not context_documents:
            return {
                "response": "I couldn't find relevant information in the knowledge base for your question. Please try rephrasing or asking about FOTA network issues, storage problems, signature verification, or bootloader errors.",
                "method": "fallback_no_context",
                "model": "none"
            }
        
        # Simple context concatenation as fallback
        context_summary = []
        for doc in context_documents[:3]:  # Limit to top 3 documents
            content = doc.get('content', doc.get('document', ''))[:200]  # First 200 chars
            context_summary.append(content)
        
        response = f"Based on the available FOTA documentation:\n\n" + "\n\n".join(context_summary)
        
        return {
            "response": response,
            "method": "fallback_context_summary", 
            "model": "none"
        }
    
    def get_status(self) -> Dict[str, Any]:
        """Get LLM service status"""
        return {
            "initialized": self.is_initialized,
            "model": "openai/gpt-oss-120b" if self.is_initialized else None,
            "provider": "groq" if self.is_initialized else None,
            "api_key_configured": bool(os.getenv("GROQ_API_KEY"))
        }

# Global LLM service instance
llm_service = LLMService()