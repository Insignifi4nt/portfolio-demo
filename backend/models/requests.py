from pydantic import BaseModel, Field
from typing import Optional

class ChatRequest(BaseModel):
    """Request model for chat endpoint"""
    message: str = Field(
        ..., 
        min_length=1, 
        max_length=1000,
        description="The user's message/question about FOTA debugging"
    )
    max_tokens: Optional[int] = Field(
        default=500,
        ge=50,
        le=2000,
        description="Maximum tokens for the response"
    )
    
    class Config:
        json_schema_extra = {
            "example": {
                "message": "How do I debug FOTA update failures?",
                "max_tokens": 500
            }
        }