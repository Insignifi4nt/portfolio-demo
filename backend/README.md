# RAG Backend for FOTA Debugging

A FastAPI-powered RAG (Retrieval Augmented Generation) system that provides intelligent debugging assistance for Firmware Over-The-Air (FOTA) updates.

## Quick Start

```bash
# Start the backend server
uv run uvicorn main:app --host 0.0.0.0 --port 8002 --reload

# Load documents (first time only)
uv run python load_documents.py

# Test the API
curl -X POST "http://localhost:8002/api/chat" \
  -H "Content-Type: application/json" \
  -d '{"message": "How do I debug network timeout errors?"}'
```

## Architecture

- **FastAPI** - High-performance async API framework
- **ChromaDB** - Vector database for similarity search  
- **LangChain + Groq** - LLM integration for intelligent response generation
- **UV** - Fast Python package manager
- **Pydantic** - Data validation and serialization

## API Endpoints

### POST /api/chat
Send a FOTA debugging question and get an intelligent response.

**Request:**
```json
{
  "message": "How do I debug FOTA signature verification failures?",
  "max_tokens": 500
}
```

**Response:**
```json
{
  "response": "For signature verification issues:\n\n1. Verify update package integrity...",
  "sources": ["fota_troubleshooting_guide.md:chunk24"],
  "confidence": 0.85,
  "processing_time_ms": 750,
  "timestamp": "2024-08-20T12:34:56.789Z"
}
```

### GET /api/health
Check backend status and metrics.

**Response:**
```json
{
  "status": "healthy",
  "uptime_seconds": 1234,
  "documents_loaded": 31,
  "vector_db_status": "initialized",
  "version": "0.1.0"
}
```

## Knowledge Base

The system contains 31 document chunks covering:

- **Network Troubleshooting** - Connection issues, timeouts, SSL problems
- **Storage Management** - Disk space, partition strategies, cleanup procedures  
- **Security & Signatures** - Certificate validation, signature verification
- **Implementation Best Practices** - A/B partitions, rollback mechanisms
- **Log Analysis** - Error patterns, debugging techniques

### Adding Documents

1. Add `.md`, `.txt`, or `.pdf` files to `data/documents/`
2. Run `uv run python load_documents.py`
3. Documents are automatically chunked and embedded

## Configuration

Create a `.env` file for configuration:

```bash
# Required: Groq API key for LLM responses
# Get your key from: https://console.groq.com/keys
GROQ_API_KEY=your_groq_api_key_here

# Optional: OpenAI API key for enhanced embeddings
# OPENAI_API_KEY=your_openai_key_here

# CORS origins (default: localhost:3000, localhost:3001)
CORS_ORIGINS=http://localhost:3000

# Logging level
LOG_LEVEL=info
```

## Rate Limiting

- 10 requests per minute per IP address
- Graceful error messages when limit exceeded
- Automatic reset after time window

## Development

```bash
# Install dependencies
uv sync

# Run with auto-reload
uv run uvicorn main:app --reload

# Load sample documents
uv run python load_documents.py

# Test integration
curl "http://localhost:8002/api/health"
```

## File Structure

```
backend/
├── main.py                 # FastAPI application entry
├── load_documents.py       # Document loading script  
├── models/
│   ├── requests.py         # API request models
│   └── responses.py        # API response models
├── routers/
│   └── chat.py             # Chat endpoints
├── services/
│   ├── vector_db.py        # ChromaDB integration
│   ├── embeddings.py       # Embedding generation
│   ├── llm_service.py      # Groq LLM integration
│   └── document_ingestion.py # Document processing
├── data/
│   └── documents/          # Knowledge base files
└── vector_db/              # ChromaDB storage
```