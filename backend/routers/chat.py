from fastapi import APIRouter, HTTPException, Depends
from fastapi.responses import JSONResponse
import time
import logging
from typing import List

from models.requests import ChatRequest
from models.responses import ChatResponse, ErrorResponse
from services.vector_db import vector_db
from services.llm_service import llm_service

router = APIRouter(prefix="/api", tags=["chat"])
logger = logging.getLogger(__name__)

# Simple in-memory rate limiting (for demo purposes)
request_timestamps = {}
RATE_LIMIT_WINDOW = 60  # seconds
RATE_LIMIT_REQUESTS = 10  # requests per window

def check_rate_limit(client_ip: str):
    """Simple rate limiting check"""
    current_time = time.time()
    
    # Clean old timestamps
    if client_ip in request_timestamps:
        request_timestamps[client_ip] = [
            ts for ts in request_timestamps[client_ip] 
            if current_time - ts < RATE_LIMIT_WINDOW
        ]
    else:
        request_timestamps[client_ip] = []
    
    # Check if rate limit exceeded
    if len(request_timestamps[client_ip]) >= RATE_LIMIT_REQUESTS:
        return False
    
    # Add current request
    request_timestamps[client_ip].append(current_time)
    return True

@router.post("/chat", response_model=ChatResponse)
async def chat_endpoint(
    request: ChatRequest,
    client_ip: str = "127.0.0.1"  # In real deployment, extract from request
):
    """
    Chat endpoint for RAG-powered FOTA debugging assistance
    
    This endpoint processes user questions about FOTA debugging and returns
    relevant answers based on the loaded knowledge base.
    """
    start_time = time.time()
    
    try:
        # Rate limiting check
        if not check_rate_limit(client_ip):
            raise HTTPException(
                status_code=429,
                detail="Rate limit exceeded. Please wait before making another request."
            )
        
        logger.info(f"Processing chat request: {request.message[:100]}...")
        
        # Search for relevant documents
        search_results = await vector_db.similarity_search(
            query=request.message,
            n_results=5  # Get top 5 most relevant documents
        )
        
        # Prepare context documents for LLM
        context_documents = []
        if search_results["count"] > 0:
            for i, (doc, metadata) in enumerate(zip(
                search_results["documents"], 
                search_results.get("metadatas", [{}] * len(search_results["documents"]))
            )):
                context_documents.append({
                    "content": doc,
                    "source": metadata.get("source", f"doc_{i}"),
                    "chunk_index": metadata.get("chunk_index", i)
                })
        
        # Generate response using LLM service
        llm_result = await llm_service.generate_response(
            question=request.message,
            context_documents=context_documents,
            max_tokens=request.max_tokens
        )
        
        response_text = llm_result["response"]
        sources = extract_sources(search_results) if search_results["count"] > 0 else []
        confidence = calculate_confidence(search_results) if search_results["count"] > 0 else 0.3
        
        processing_time = int((time.time() - start_time) * 1000)
        
        return ChatResponse(
            response=response_text,
            sources=sources,
            confidence=confidence,
            processing_time_ms=processing_time
        )
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error processing chat request: {e}")
        processing_time = int((time.time() - start_time) * 1000)
        
        raise HTTPException(
            status_code=500,
            detail="Internal server error while processing your request"
        )

def create_simple_response(query: str, search_results: dict) -> str:
    """
    Create a simple response based on search results
    In a full implementation, this would use an LLM like GPT-4
    """
    documents = search_results["documents"]
    
    if not documents:
        return "No relevant information found."
    
    # Extract key information from the most relevant document
    top_document = documents[0][:800]  # First 800 chars of most relevant doc
    
    # Simple pattern matching for common queries
    query_lower = query.lower()
    
    if "network" in query_lower or "connection" in query_lower or "timeout" in query_lower:
        return (
            "For network-related FOTA issues:\n\n"
            "1. Check network connectivity with 'ping update-server.domain.com'\n"
            "2. Verify DNS resolution with 'nslookup update-server.domain.com'\n"
            "3. Check firewall rules and proxy settings\n"
            "4. Monitor network traffic with tcpdump\n"
            "5. Configure static IP if DHCP is unreliable\n\n"
            "Common fixes include updating CA certificates, adjusting timeout values, "
            "and implementing retry logic with exponential backoff."
        )
    
    elif "storage" in query_lower or "space" in query_lower or "disk" in query_lower:
        return (
            "For storage-related FOTA issues:\n\n"
            "1. Check available disk space with 'df -h'\n"
            "2. Identify large files with 'du -sh /*'\n"
            "3. Clean up log files and temporary data\n"
            "4. Review update partition layout with 'lsblk'\n"
            "5. Consider implementing A/B partition scheme\n\n"
            "Common fixes include cleaning temporary files, implementing delta updates "
            "to reduce download size, and adding storage space monitoring."
        )
    
    elif "signature" in query_lower or "verification" in query_lower or "certificate" in query_lower:
        return (
            "For signature verification issues:\n\n"
            "1. Verify update package integrity with 'sha256sum update.bin'\n"
            "2. Check certificate validity with 'openssl x509 -text -in cert.pem'\n"
            "3. Test signature manually with openssl dgst\n"
            "4. Review system clock accuracy with 'timedatectl status'\n\n"
            "Common fixes include synchronizing system time (NTP), updating root certificates, "
            "and verifying the signing process on the server side."
        )
    
    elif "boot" in query_lower or "bootloader" in query_lower:
        return (
            "For bootloader-related FOTA issues:\n\n"
            "1. Access bootloader console via serial port\n"
            "2. Check bootloader environment variables with 'printenv'\n"
            "3. Verify partition table with 'fdisk -l'\n"
            "4. Test firmware image manually with 'bootm <address>'\n\n"
            "Common fixes include implementing fallback mechanisms, verifying firmware "
            "image format and load address, and using redundant boot partitions."
        )
    
    elif "log" in query_lower or "debug" in query_lower or "error" in query_lower:
        return (
            "For debugging FOTA issues using logs:\n\n"
            "Key log locations:\n"
            "• Update client logs: /var/log/fota-update.log\n"
            "• System logs: /var/log/syslog or journalctl\n"
            "• Network logs: /var/log/networking.log\n\n"
            "Key error patterns to look for:\n"
            "• Connection timeouts and SSL handshake failures\n"
            "• 'No space left on device' errors\n"
            "• Signature verification failures\n"
            "• Certificate validation errors\n\n"
            "Use 'grep -i error /var/log/fota-update.log' to find error messages quickly."
        )
    
    else:
        # Generic response based on top search result
        return (
            "Based on the FOTA debugging documentation, here's relevant information:\n\n"
            + top_document[:400] + "...\n\n"
            "For more specific guidance, please check the complete troubleshooting documentation "
            "or provide more details about your specific issue."
        )

def extract_sources(search_results: dict) -> List[str]:
    """Extract source references from search results"""
    sources = []
    metadatas = search_results.get("metadatas", [])
    
    for metadata in metadatas[:3]:  # Top 3 sources
        source = metadata.get("source", "unknown")
        chunk_index = metadata.get("chunk_index", 0)
        
        # Clean up the source path
        source_name = source.split("/")[-1] if "/" in source else source
        sources.append(f"{source_name}:chunk{chunk_index}")
    
    return sources

def calculate_confidence(search_results: dict) -> float:
    """Calculate confidence score based on search results"""
    distances = search_results.get("distances", [])
    
    if not distances:
        return 0.5
    
    # Convert distance to similarity (lower distance = higher similarity)
    # ChromaDB typically uses cosine distance, so we invert it
    avg_distance = sum(distances) / len(distances)
    
    # Convert to confidence score (0.0 to 1.0)
    # This is a simple heuristic - in practice you'd tune this based on your data
    confidence = max(0.0, min(1.0, 1.0 - avg_distance))
    
    return round(confidence, 2)