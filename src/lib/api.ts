// API types matching backend models
export interface ChatRequest {
  message: string;
  max_tokens?: number;
}

export interface ChatResponse {
  response: string;
  sources: string[];
  confidence?: number;
  processing_time_ms: number;
  timestamp: string;
}

export interface ErrorResponse {
  error: string;
  error_code: string;
  timestamp: string;
}

// API client configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://pi5.tail6dadaa.ts.net/rag-demo';

class APIError extends Error {
  constructor(
    message: string,
    public status: number,
    public errorCode?: string
  ) {
    super(message);
    this.name = 'APIError';
  }
}

// Rate limiting helper
class RateLimitError extends APIError {
  constructor(message: string = 'Too many requests. Please wait before trying again.') {
    super(message, 429, 'RATE_LIMIT_EXCEEDED');
    this.name = 'RateLimitError';
  }
}

/**
 * Send a chat message to the RAG backend
 */
export async function sendChatMessage(
  message: string,
  maxTokens: number = 500
): Promise<ChatResponse> {
  if (!message.trim()) {
    throw new APIError('Message cannot be empty', 400, 'EMPTY_MESSAGE');
  }

  if (message.length > 1000) {
    throw new APIError('Message too long (max 1000 characters)', 400, 'MESSAGE_TOO_LONG');
  }

  const requestBody: ChatRequest = {
    message: message.trim(),
    max_tokens: maxTokens
  };

  try {
    const response = await fetch(`${API_BASE_URL}/api/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      if (response.status === 429) {
        throw new RateLimitError();
      }

      let errorMessage = 'An error occurred while processing your request';
      let errorCode = 'UNKNOWN_ERROR';

      try {
        const errorData: ErrorResponse = await response.json();
        errorMessage = errorData.error;
        errorCode = errorData.error_code;
      } catch {
        // Fallback if error response isn't JSON
        errorMessage = `HTTP ${response.status}: ${response.statusText}`;
      }

      throw new APIError(errorMessage, response.status, errorCode);
    }

    const data: ChatResponse = await response.json();
    return data;

  } catch (error) {
    // Re-throw API errors as-is
    if (error instanceof APIError) {
      throw error;
    }

    // Handle network errors
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new APIError(
        'Unable to connect to the server. Please check your internet connection.',
        0,
        'NETWORK_ERROR'
      );
    }

    // Handle JSON parsing errors
    if (error instanceof SyntaxError) {
      throw new APIError(
        'Invalid response from server',
        500,
        'INVALID_RESPONSE'
      );
    }

    // Unknown error
    throw new APIError(
      'An unexpected error occurred',
      500,
      'UNKNOWN_ERROR'
    );
  }
}

/**
 * Check backend health status
 */
export async function checkHealth(): Promise<{
  status: string;
  uptime_seconds: number;
  documents_loaded: number;
}> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/health`, {
      method: 'GET',
    });

    if (!response.ok) {
      throw new APIError('Health check failed', response.status);
    }

    return await response.json();
  } catch (error) {
    if (error instanceof APIError) {
      throw error;
    }
    throw new APIError('Unable to check backend health', 0, 'HEALTH_CHECK_FAILED');
  }
}

// Export error classes for use in components
export { APIError, RateLimitError };