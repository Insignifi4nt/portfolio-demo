from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime

class ChatResponse(BaseModel):
    """Response model for chat endpoint"""
    response: str = Field(
        ...,
        description="The generated response to the user's question"
    )
    sources: List[str] = Field(
        default_factory=list,
        description="List of source documents used for the response"
    )
    confidence: Optional[float] = Field(
        default=None,
        ge=0.0,
        le=1.0,
        description="Confidence score of the response (0.0 to 1.0)"
    )
    processing_time_ms: int = Field(
        ...,
        description="Time taken to process the request in milliseconds"
    )
    timestamp: str = Field(
        default_factory=lambda: datetime.utcnow().isoformat() + "Z",
        description="Timestamp of the response"
    )
    
    class Config:
        json_schema_extra = {
            "example": {
                "response": "FOTA update failures can be debugged by checking network connectivity, verifying storage space, and examining log files for specific error patterns.",
                "sources": ["fota_troubleshooting_guide.md:page1", "fota_log_examples.txt:line45"],
                "confidence": 0.92,
                "processing_time_ms": 850,
                "timestamp": "2024-08-20T12:34:56.789Z"
            }
        }

class ErrorResponse(BaseModel):
    """Error response model"""
    error: str = Field(
        ...,
        description="Error message"
    )
    error_code: str = Field(
        ...,
        description="Error code for programmatic handling"
    )
    timestamp: str = Field(
        default_factory=lambda: datetime.utcnow().isoformat() + "Z",
        description="Timestamp of the error"
    )
    
    class Config:
        json_schema_extra = {
            "example": {
                "error": "Invalid request format",
                "error_code": "INVALID_REQUEST",
                "timestamp": "2024-08-20T12:34:56.789Z"
            }
        }