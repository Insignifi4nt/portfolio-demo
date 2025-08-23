"use client";

import { useState, useId, useEffect } from "react";
import { ChevronDown, ChevronUp, MessageSquare, Send, AlertCircle, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { sendChatMessage, APIError, RateLimitError } from "@/lib/api";

interface ChatMessage {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  sources?: string[];
  confidence?: number;
  timestamp?: string;
}

export default function ExpandableChatCard() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState<string | null>(null);
  const [currentResponse, setCurrentResponse] = useState<ChatMessage | null>(null);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const contentId = useId();

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  // Listen for a global request to expand from elsewhere in the page
  useEffect(() => {
    const handleExpandRequest = () => setIsExpanded(true);
    window.addEventListener("expand-chat-card", handleExpandRequest);
    return () => window.removeEventListener("expand-chat-card", handleExpandRequest);
  }, []);

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    const question = inputMessage.trim();

    // Reset previous Q&A and start new question
    setCurrentQuestion(question);
    setCurrentResponse(null);
    setInputMessage("");
    setIsLoading(true);
    setError(null);

    try {
      const response = await sendChatMessage(question);
      
      const assistantMessage: ChatMessage = {
        id: Date.now().toString(),
        type: 'assistant',
        content: response.response,
        sources: response.sources,
        confidence: response.confidence,
        timestamp: response.timestamp
      };

      setCurrentResponse(assistantMessage);
    } catch (err) {
      console.error('Chat error:', err);
      let errorMessage = 'Failed to send message. Please try again.';
      
      if (err instanceof RateLimitError) {
        errorMessage = 'Too many requests. Please wait a moment before trying again.';
      } else if (err instanceof APIError) {
        errorMessage = err.message;
      }
      
      setError(errorMessage);
      // Clear the question on error so user can try again
      setCurrentQuestion(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // Simple markdown parser for basic formatting
  const parseMarkdown = (text: string) => {
    if (!text) return text;
    
    return text
      // Bold text: **text** -> <strong>text</strong>
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      // Italic text: *text* -> <em>text</em>
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      // Bullet points: • item -> proper list formatting with margin
      .replace(/^• (.+)$/gm, '<div style="margin-left: 1rem; margin-bottom: 0.25rem;">• $1</div>')
      // Numbered lists: 1. item -> proper formatting
      .replace(/^(\d+)\. (.+)$/gm, '<div style="margin-left: 1rem; margin-bottom: 0.25rem;">$1. $2</div>')
      // Line breaks
      .replace(/\n/g, '<br />');
  };


  return (
    <div className="w-full max-w-[560px] mx-auto min-w-0">
      <div 
        className={cn(
          "bg-card border border-border rounded-[20px] overflow-hidden transition-all duration-[225ms] ease-out min-w-0",
          isExpanded ? "min-h-[360px]" : "h-auto"
        )}
        style={{
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
        }}
      >
        {/* Chat Window Header */}
        <div className="bg-background/50 border-b border-border px-3 sm:px-4 py-3 flex items-center gap-3 min-w-0">
          <div className="flex gap-2 flex-shrink-0">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted min-w-0">
            <MessageSquare size={16} className="flex-shrink-0" />
            <span className="truncate">RAG Debug Assistant</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6">
          {!isExpanded ? (
            // Collapsed Content
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold mb-2">Intelligent Debug Assistant</h3>
                <p className="text-sm text-muted leading-relaxed">
                  A prototype RAG system that processes technical logs and documentation to provide 
                  contextual troubleshooting insights through natural language queries.
                </p>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {["Python", "FastAPI", "Vector DB", "LangChain"].map((tech) => (
                  <span 
                    key={tech} 
                    className="px-2 py-1 bg-background/80 text-foreground rounded text-xs border border-border"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              
              <button
                onClick={toggleExpanded}
                aria-expanded={isExpanded}
                aria-controls={contentId}
                className="flex items-center gap-2 text-sm font-medium text-accent hover:text-accent/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-card rounded px-2 py-1"
              >
                <span>Expand Preview</span>
                <ChevronDown 
                  size={16} 
                  className={cn(
                    "transition-transform duration-[225ms]",
                    isExpanded && "rotate-180"
                  )} 
                />
              </button>
            </div>
          ) : (
            // Expanded Content
            <div 
              id={contentId}
              className="space-y-6 animate-in slide-in-from-top-2 duration-[225ms]"
            >
              <div>
                <h3 className="text-lg font-semibold mb-3">Live RAG System</h3>
                <p className="text-sm text-muted leading-relaxed mb-4">
                  A working demonstration of how retrieval-augmented generation can accelerate 
                  technical troubleshooting by combining document search with contextual AI responses.
                </p>
              </div>

              <div>
                <h4 className="font-medium mb-3 text-foreground">System capabilities:</h4>
                <ul className="space-y-2 text-sm text-muted">
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                    <span>Process technical documentation and troubleshooting guides</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                    <span>Search knowledge base using semantic vector similarity</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                    <span>Generate contextual debugging steps and recommendations</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                    <span>Provide interactive chat interface for follow-up questions</span>
                  </li>
                </ul>
              </div>

              {/* Chat Interface */}
              <div className="space-y-4">
                {/* Error Display */}
                {error && (
                  <div className="flex items-start gap-2 p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
                    <AlertCircle size={16} className="text-red-500 flex-shrink-0 mt-0.5" />
                    <div className="text-sm text-red-400">
                      {error}
                    </div>
                  </div>
                )}

                {/* Q&A Display */}
                {(currentQuestion || currentResponse || isLoading) && (
                  <div className="space-y-4">
                    {/* Question Card */}
                    {currentQuestion && (
                      <div className="bg-accent/5 border border-accent/20 rounded-lg p-4">
                        <div className="flex items-start gap-3">
                          <div className="text-sm font-medium text-accent bg-accent/10 px-2 py-1 rounded-full flex-shrink-0">
                            Q
                          </div>
                          <div className="text-sm text-foreground leading-relaxed">
                            {currentQuestion}
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {/* Loading State */}
                    {isLoading && (
                      <div className="bg-background/50 border border-border rounded-lg p-4">
                        <div className="flex items-start gap-3">
                          <div className="text-sm font-medium text-muted bg-background/80 px-2 py-1 rounded-full flex-shrink-0">
                            A
                          </div>
                          <div className="flex items-center gap-2 text-muted text-sm">
                            <div className="flex gap-1">
                              <div className="w-1.5 h-1.5 bg-current rounded-full animate-pulse"></div>
                              <div className="w-1.5 h-1.5 bg-current rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
                              <div className="w-1.5 h-1.5 bg-current rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
                            </div>
                            <span>Thinking...</span>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {/* Answer Card */}
                    {currentResponse && !isLoading && (
                      <div className="bg-background/80 border border-border rounded-lg p-4">
                        <div className="flex items-start gap-3">
                          <div className="text-sm font-medium text-foreground bg-accent/10 px-2 py-1 rounded-full flex-shrink-0">
                            A
                          </div>
                          <div className="flex-1 min-w-0">
                            <div 
                              className="text-sm text-foreground leading-relaxed mb-3"
                              dangerouslySetInnerHTML={{ __html: parseMarkdown(currentResponse.content) }}
                            />
                            
                            {/* Sources */}
                            {currentResponse.sources && currentResponse.sources.length > 0 ? (
                              <div className="mt-3 pt-3 border-t border-border/50">
                                <div className="text-xs text-muted mb-2">Sources:</div>
                                <div className="flex flex-wrap gap-2">
                                  {currentResponse.sources.map((source, index) => (
                                    <div 
                                      key={index}
                                      className="flex items-center gap-1.5 px-3 py-1.5 bg-accent/10 text-accent text-xs rounded-lg border border-accent/20"
                                    >
                                      <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
                                      <span className="font-medium">{source}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            ) : null}
                            
                            {/* Confidence */}
                            {currentResponse.confidence && currentResponse.confidence >= 0.4 ? (
                              <div className="text-xs text-muted flex items-center gap-1">
                                <CheckCircle2 size={12} />
                                {currentResponse.confidence >= 0.8 ? "High confidence" :
                                 currentResponse.confidence >= 0.6 ? "Good confidence" : 
                                 "Moderate confidence"}
                              </div>
                            ) : null}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Chat Input */}
                <div className="space-y-2">
                  <div className="relative">
                    <textarea
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      onKeyDown={handleKeyDown}
                      placeholder="Ask a question about FOTA debugging, network issues, or technical troubleshooting..."
                      className="w-full p-3 pr-12 text-sm bg-background/80 border border-border rounded-lg resize-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-card min-h-[80px]"
                      maxLength={1000}
                      disabled={isLoading}
                    />
                    <button
                      onClick={handleSendMessage}
                      disabled={!inputMessage.trim() || isLoading}
                      className="absolute bottom-3 right-3 p-1.5 bg-accent text-background rounded-md hover:bg-accent/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      <Send size={14} />
                    </button>
                  </div>
                  
                  <div className="text-xs text-muted text-right">
                    <span>{inputMessage.length}/1000 characters</span>
                  </div>
                </div>
              </div>

              <button
                onClick={toggleExpanded}
                aria-expanded={isExpanded}
                aria-controls={contentId}
                className="flex items-center gap-2 text-sm font-medium text-muted hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-card rounded px-2 py-1"
              >
                <span>Collapse</span>
                <ChevronUp size={16} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
