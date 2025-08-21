from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import time
from datetime import datetime
from contextlib import asynccontextmanager
import logging
from services.vector_db import vector_db
from services.embeddings import embedding_service
from services.llm_service import llm_service
from routers.chat import router as chat_router

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Global variable to track app startup time
startup_time = None

@asynccontextmanager
async def lifespan(app: FastAPI):
    """Handle app startup and shutdown events"""
    global startup_time
    startup_time = time.time()
    
    # Initialize embedding service
    try:
        logger.info("Initializing embedding service...")
        await embedding_service.initialize()
        logger.info("Embedding service initialized successfully")
    except Exception as e:
        logger.error(f"Failed to initialize embedding service: {e}")
        # Continue startup even if embedding service fails (for development)
    
    # Initialize vector database
    try:
        logger.info("Initializing vector database...")
        await vector_db.initialize()
        logger.info("Vector database initialized successfully")
    except Exception as e:
        logger.error(f"Failed to initialize vector database: {e}")
        # Continue startup even if vector db fails (for development)
    
    # Initialize LLM service
    try:
        logger.info("Initializing LLM service...")
        await llm_service.initialize()
        logger.info("LLM service initialized successfully")
    except Exception as e:
        logger.error(f"Failed to initialize LLM service: {e}")
        # Continue startup even if LLM service fails (for development)
    
    yield

# Create FastAPI app with lifespan handler
app = FastAPI(
    title="RAG Backend",
    description="RAG-powered FastAPI backend for FOTA debugging demo",
    version="0.1.0",
    lifespan=lifespan
)

# Configure CORS for local development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],  # Frontend development server
    allow_credentials=True,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)

# Include routers
app.include_router(chat_router)

@app.get("/api/health")
async def health_check():
    """Health check endpoint"""
    current_time = time.time()
    uptime_seconds = int(current_time - startup_time) if startup_time else 0
    
    # Get vector database status
    vector_db_info = await vector_db.get_collection_info()
    
    # Get LLM service status
    llm_status = llm_service.get_status()
    
    return JSONResponse(
        status_code=200,
        content={
            "status": "healthy",
            "timestamp": datetime.utcnow().isoformat() + "Z",
            "uptime_seconds": uptime_seconds,
            "version": "0.1.0",
            "vector_db_status": vector_db_info["status"],
            "documents_loaded": vector_db_info.get("document_count", 0),
            "llm_status": llm_status
        }
    )

@app.get("/")
async def root():
    """Root endpoint"""
    return {"message": "RAG Backend API", "version": "0.1.0"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000, reload=True)