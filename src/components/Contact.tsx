"use client";

import { useState } from "react";
import { Copy, ExternalLink, Check, Mail, Github, Linkedin } from "lucide-react";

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
      <h2 className="text-3xl font-bold mb-12 text-center">Get In Touch</h2>
      <div className="max-w-2xl mx-auto text-center">
        <p className="text-lg text-muted mb-12">
          Open to discussing technical challenges, prototyping opportunities, or just connecting with fellow builders. 
          I adapt quickly to new contexts and enjoy collaborative problem-solving.
        </p>
        
        <div className="grid sm:grid-cols-3 gap-6">
          <div className="bg-card p-8 rounded-lg border border-border hover:border-accent/50 transition-all group">
            <div className="mb-6">
              <Mail size={32} className="mx-auto text-accent" />
            </div>
            <h3 className="font-semibold mb-4">Email</h3>
            <button
              onClick={handleCopyEmail}
              className="text-sm text-muted hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-card rounded px-2 py-1 flex items-center gap-2 mx-auto"
            >
              <span>{email}</span>
              {copied ? (
                <Check size={14} className="text-green-500" />
              ) : (
                <Copy size={14} className="group-hover:text-foreground" />
              )}
            </button>
            {copied && (
              <p className="text-xs text-green-500 mt-2">Copied to clipboard!</p>
            )}
          </div>
          
          <div className="bg-card p-8 rounded-lg border border-border hover:border-accent/50 transition-all group">
            <div className="mb-6">
              <Linkedin size={32} className="mx-auto text-accent" />
            </div>
            <h3 className="font-semibold mb-4">LinkedIn</h3>
            <a
              href="https://linkedin.com/in/cristian"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-card rounded px-2 py-1 flex items-center gap-2 mx-auto"
            >
              <span>Connect</span>
              <ExternalLink size={14} />
            </a>
          </div>
          
          <div className="bg-card p-8 rounded-lg border border-border hover:border-accent/50 transition-all group">
            <div className="mb-6">
              <Github size={32} className="mx-auto text-accent" />
            </div>
            <h3 className="font-semibold mb-4">GitHub</h3>
            <a
              href="https://github.com/cristian"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-card rounded px-2 py-1 flex items-center gap-2 mx-auto"
            >
              <span>Follow</span>
              <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}