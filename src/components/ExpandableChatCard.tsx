"use client";

import { useState, useId } from "react";
import { ChevronDown, ChevronUp, MessageSquare, Play, Github } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ExpandableChatCard() {
  const [isExpanded, setIsExpanded] = useState(false);
  const cardId = useId();
  const contentId = useId();

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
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
                <h3 className="text-lg font-semibold mb-2">RAG for FOTA logs</h3>
                <p className="text-sm text-muted leading-relaxed">
                  An intelligent chat interface that analyzes firmware update logs and provides 
                  contextual debugging assistance using retrieval-augmented generation.
                </p>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {["Python", "FastAPI", "FAISS", "LangChain"].map((tech) => (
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
                <h3 className="text-lg font-semibold mb-3">Interactive RAG Demo</h3>
                <p className="text-sm text-muted leading-relaxed mb-4">
                  This demo will showcase how the RAG system processes FOTA debugging logs, 
                  extracts relevant context, and provides intelligent troubleshooting suggestions 
                  through a conversational interface.
                </p>
              </div>

              <div>
                <h4 className="font-medium mb-3 text-foreground">What it will do:</h4>
                <ul className="space-y-2 text-sm text-muted">
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                    <span>Parse and analyze uploaded FOTA log files</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                    <span>Search through historical failure patterns using vector similarity</span>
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

              <div className="flex flex-col gap-3 pt-4">
                <button 
                  disabled
                  className="flex items-center justify-center gap-2 bg-accent/20 text-accent/60 px-3 py-2 rounded-lg text-sm font-medium cursor-not-allowed min-w-0"
                >
                  <Play size={16} className="flex-shrink-0" />
                  <span className="truncate">Run Demo</span>
                  <span className="text-xs opacity-75 hidden sm:inline">(coming soon)</span>
                </button>
                <button 
                  disabled
                  className="flex items-center justify-center gap-2 border border-border/50 text-muted px-3 py-2 rounded-lg text-sm font-medium cursor-not-allowed min-w-0"
                >
                  <Github size={16} className="flex-shrink-0" />
                  <span className="truncate">View Repository</span>
                  <span className="text-xs opacity-75 hidden sm:inline">(placeholder)</span>
                </button>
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