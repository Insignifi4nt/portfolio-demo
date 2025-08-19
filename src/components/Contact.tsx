"use client";

import { useState } from "react";
import { Copy, ExternalLink, Check } from "lucide-react";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const email = "cristian@example.com";

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy email:", err);
    }
  };

  return (
    <div className="container mx-auto px-4">
      <h2 className="text-3xl font-bold mb-8">Contact</h2>
      <div className="max-w-md">
        <div className="bg-card p-6 rounded-lg space-y-4">
          <div>
            <button
              onClick={handleCopyEmail}
              className="flex items-center gap-3 w-full p-3 rounded-lg hover:bg-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-card group"
            >
              <span className="flex-1 text-left">{email}</span>
              {copied ? (
                <Check size={16} className="text-green-500" />
              ) : (
                <Copy size={16} className="text-muted group-hover:text-foreground" />
              )}
            </button>
          </div>
          
          <a
            href="https://linkedin.com/in/cristian"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-card"
          >
            <span>LinkedIn</span>
            <ExternalLink size={16} className="text-muted" />
          </a>
          
          <a
            href="https://github.com/cristian"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-card"
          >
            <span>GitHub</span>
            <ExternalLink size={16} className="text-muted" />
          </a>
        </div>
      </div>
    </div>
  );
}