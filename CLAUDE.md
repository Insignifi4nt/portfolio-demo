# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

### Frontend (Next.js)
```bash
# Start frontend development server with Turbopack for fast hot reload
npm run dev

# Build for production (includes TypeScript checking)
npm run build

# Start production server
npm start

# Run ESLint for code linting
npm run lint
```

Frontend development server runs at: http://localhost:3000

### Backend (FastAPI + RAG)
```bash
# Navigate to backend directory
cd backend

# Start backend development server with auto-reload
uv run uvicorn main:app --host 0.0.0.0 --port 8002 --reload

# Load FOTA debugging documents into vector database
uv run python load_documents.py

# Check backend health
curl http://localhost:8002/rag-demo/api/health
```

Backend development server runs at: http://localhost:8002

### Full-Stack Development
```bash
# Terminal 1: Start backend
cd backend && uv run uvicorn main:app --host 0.0.0.0 --port 8002 --reload

# Terminal 2: Start frontend
npm run dev

# Test integration
curl -X POST "http://localhost:8002/rag-demo/api/chat" \
  -H "Content-Type: application/json" \
  -d '{"message": "How do I debug FOTA network errors?"}'

# With Caddy reverse proxy (after setup):
curl -X POST "https://pi5.tail6dadaa.ts.net/rag-demo/api/chat" \
  -H "Content-Type: application/json" \
  -d '{"message": "How do I debug FOTA network errors?"}'
```

### Production Deployment (Caddy + Tailscale)
```bash
# Start Caddy reverse proxy (configured in /etc/caddy/Caddyfile)
sudo systemctl start caddy

# Start Tailscale Funnel to expose Caddy publicly
tailscale funnel --bg 8080

# Check funnel status
tailscale funnel status

# Production URLs:
# - Main app: https://pi5.tail6dadaa.ts.net/
# - RAG API: https://pi5.tail6dadaa.ts.net/rag-demo/api/*
```

**Architecture Overview:**
- **Frontend**: Deployed on GitHub Pages (static hosting)
- **Backend**: Runs on Raspberry Pi (localhost:8002)  
- **Reverse Proxy**: Caddy routes paths (/rag-demo/* → backend, /* → main app)
- **Public Access**: Tailscale Funnel exposes Caddy (localhost:8080) via HTTPS
- **API Integration**: Frontend calls Pi backend through secure Tailscale tunnel
```

## Project Architecture

This is a **full-stack RAG-powered personal portfolio** with a **Next.js 15 frontend** and **FastAPI backend**:

### Frontend Stack
- **Next.js 15** with App Router and TypeScript
- **Tailwind CSS v4** with custom design tokens via CSS variables
- **shadcn/ui** component library patterns (New York style)
- **Lucide React** for consistent iconography
- **System fonts** for performance optimization

### Backend Stack
- **FastAPI** with Python 3.12+ for high-performance API
- **UV package manager** for fast dependency management
- **ChromaDB** for vector storage and similarity search
- **LangChain** for RAG pipeline orchestration
- **OpenAI API** (optional) for enhanced embeddings
- **Pydantic** for data validation and serialization

### Design System
The project uses a **dark-first theme** with these design tokens defined in `src/app/globals.css`:

```css
--background: #0B0C0E    /* Deep dark background */
--foreground: #EDEFF2    /* Light text */
--accent: #5B8CFF        /* Blue accent for interactions */
--muted: #A3ADBA         /* Secondary text */
--card: #13151A          /* Card backgrounds */
--border: #2A2D35        /* Border color */
```

**Spacing scale**: 8/12/16/24/32/48px  
**Border radius**: 20px for chat card, 16px elsewhere  
**Typography**: System font stack, 700-800 for headings, 400-500 for body

### Architecture Patterns

**Single-page application** with smooth-scroll navigation to sections:
- `#home` - Hero with expandable RAG demo card
- `#about` - About section
- `#skills` - Skills grid with proficiency levels  
- `#projects` - Project showcase
- `#contact` - Contact cards with copy-to-clipboard

**Component structure** (`src/components/`):
- All components are **React Server Components** by default
- **Client Components** marked with `"use client"` (only `ExpandableChatCard.tsx` currently)
- Components use the `cn()` utility for conditional Tailwind classes
- Consistent props patterns and TypeScript throughout

**Key Component**: `ExpandableChatCard.tsx` is the centerpiece - a sophisticated **interactive RAG chat interface** that:
- **Live backend integration** with real-time API communication
- **Collapsed by default**, expands to show full chat interface
- **Interactive input** with character limits and validation
- **Loading states** with spinner and "Thinking..." feedback
- **Error handling** for network issues, rate limits, and validation
- **Response display** with formatted answers, source references, and confidence scores
- **Full accessibility** with ARIA attributes and keyboard navigation
- **Smooth animations** with 225ms duration
- **Responsive design** working down to 320px width
- **Type-safe API client** with comprehensive error handling

### File Structure
```
# Frontend
src/
├── app/
│   ├── globals.css          # Tailwind CSS + custom design tokens
│   ├── layout.tsx           # Root layout with SEO metadata
│   └── page.tsx             # Main page importing all sections
├── components/              # All page sections as separate components
│   ├── ExpandableChatCard.tsx  # Interactive RAG chat interface (client component)
│   ├── Header.tsx           # Sticky nav with scroll-based active states
│   └── [Other].tsx          # Hero, About, Skills, Projects, Contact, Footer
└── lib/
    ├── utils.ts             # Tailwind merge utility function
    └── api.ts               # Type-safe API client for backend communication

# Backend
backend/
├── main.py                  # FastAPI application entry point
├── load_documents.py        # Script to populate vector database
├── pyproject.toml           # UV dependencies and project config
├── models/
│   ├── requests.py          # Pydantic request models
│   └── responses.py         # Pydantic response models
├── routers/
│   └── chat.py              # Chat API endpoints with RAG logic
├── services/
│   ├── vector_db.py         # ChromaDB integration and vector operations
│   ├── embeddings.py        # OpenAI embeddings service
│   └── document_ingestion.py # Document loading and processing
├── data/
│   └── documents/           # FOTA debugging knowledge base
└── vector_db/               # ChromaDB persistent storage

# Configuration
.env.local                   # Frontend API configuration
backend/.env.example         # Backend environment template
```

**Static assets** in `public/` including `CV.pdf` placeholder.

## Content Management

### Frontend Content
**Contact Information**: Update email and social links in `src/components/Contact.tsx`

**Skills/Technologies**: Modify the skills array in `src/components/Skills.tsx`

**RAG Chat Interface**: Interactive chat functionality in `src/components/ExpandableChatCard.tsx`

**SEO Metadata**: Update title and description in `src/app/layout.tsx`

### Backend Knowledge Base
**FOTA Documentation**: Add new documents to `backend/data/documents/`
- Supports `.md`, `.txt`, and `.pdf` files
- Run `uv run python load_documents.py` to update vector database
- Currently contains 31 document chunks covering:
  - Network troubleshooting guides
  - Log analysis patterns
  - Implementation best practices
  - Error recovery procedures

**API Configuration**: Update environment variables in `backend/.env.example`

## Performance & Accessibility

**Built for performance**:
- System fonts (no web font loading)
- Turbopack for fast development builds
- Minimal bundle size target: <150KB gzipped
- Optimized for Lighthouse Mobile scores: Perf ≥90, A11y ≥95

**Full accessibility**:
- Keyboard navigation throughout
- ARIA attributes on interactive elements
- Screen reader friendly semantic HTML
- Respects `prefers-reduced-motion`
- Mobile-first responsive design (320px minimum width)

## Development Notes

**Tailwind CSS v4** uses CSS variables and `@theme inline` syntax - avoid trying to create a separate `tailwind.config.js`

**No additional dependencies needed** - the tech stack is intentionally minimal and optimized

**TypeScript strict mode** enabled with path aliases (`@/*` maps to `./src/*`)

**ESLint** configured with Next.js recommended rules

## RAG System Features

### Frontend Features
- **Single-Turn Q&A Interface**: Clean Q&A format that resets with each question (no false conversation history)
- **Markdown Response Rendering**: Supports **bold**, *italic*, bullet points, and numbered lists
- **Loading States**: Visual feedback during API calls (~500-1000ms response time)
- **Error Handling**: User-friendly messages for network issues, rate limits, validation errors
- **Smart Source Display**: User-friendly document references ("FOTA Troubleshooting Guide" vs "file:chunk0")
- **Intelligent Confidence**: Only shows confidence when meaningful (≥40%), with qualitative labels
- **Character Limits**: Input validation with 1000 character maximum
- **Responsive Design**: Mobile-optimized chat interface

### Backend Features
- **Vector Search**: ChromaDB-powered similarity search across 31 document chunks
- **Enhanced LLM Prompting**: Enforces concise responses (2-3 paragraphs max) with simple markdown output
- **Technical Source References**: Provides precise document chunk references (filename:chunkX format)
- **Rate Limiting**: 10 requests/minute per IP address
- **CORS Support**: Configured for cross-origin frontend requests
- **Health Monitoring**: Real-time status endpoints for deployment
- **Document Pipeline**: Automatic text splitting and embedding generation
- **Error Recovery**: Graceful handling of API failures and timeouts

### Knowledge Base
- **FOTA Troubleshooting Guide**: Comprehensive debugging procedures
- **Log Examples**: Real-world error patterns and solutions
- **Implementation Guide**: Best practices and common pitfalls
- **Network Diagnostics**: Connection and SSL troubleshooting
- **Storage Management**: Disk space and partition strategies
- **Security Patterns**: Signature verification and certificate handling

## API Reference

### POST /api/chat
```typescript
interface ChatRequest {
  message: string;        // Max 1000 characters
  max_tokens?: number;    // Default 500, max 2000
}

interface ChatResponse {
  response: string;       // Generated answer
  sources: string[];      // Document references
  confidence?: number;    // 0.0 to 1.0
  processing_time_ms: number;
  timestamp: string;
}
```

### GET /api/health
```typescript
interface HealthResponse {
  status: "healthy" | "error";
  uptime_seconds: number;
  documents_loaded: number;
  vector_db_status: string;
  version: string;
}
```

This is a **complete, production-ready full-stack RAG system** focused on showcasing AI engineering expertise through an intelligent, accessible interface.