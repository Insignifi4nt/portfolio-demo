"use client";

import { useState } from "react";
import { Copy, Check, Mail, Github, Linkedin } from "lucide-react";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const email = "cristianpauna10@gmail.com";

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
          <button 
            onClick={handleCopyEmail}
            className="bg-card p-8 rounded-lg border border-border hover:border-accent/50 transition-all group w-full text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            <div className="mb-6">
              <Mail size={32} className="mx-auto text-accent" />
            </div>
            <h3 className="font-semibold mb-4">Email</h3>
            <div className="flex items-center gap-2 justify-center text-sm text-muted group-hover:text-foreground transition-colors">
              <span>{email}</span>
              {copied ? (
                <Check size={14} className="text-green-500" />
              ) : (
                <Copy size={14} className="group-hover:text-foreground" />
              )}
            </div>
            {copied && (
              <p className="text-xs text-green-500 mt-2">Copied to clipboard!</p>
            )}
          </button>
          
          <a
            href="https://www.linkedin.com/in/cristian-pauna-073487235/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-card p-8 rounded-lg border border-border hover:border-accent/50 transition-all group w-full text-center block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            <div className="mb-6">
              <Linkedin size={32} className="mx-auto text-accent" />
            </div>
            <h3 className="font-semibold mb-4">LinkedIn</h3>
            <div className="text-sm text-muted group-hover:text-foreground transition-colors">
              Connect on LinkedIn
            </div>
          </a>
          
          <a
            href="https://github.com/Insignifi4nt/portfolio-demo"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-card p-8 rounded-lg border border-border hover:border-accent/50 transition-all group w-full text-center block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            <div className="mb-6">
              <Github size={32} className="mx-auto text-accent" />
            </div>
            <h3 className="font-semibold mb-4">GitHub</h3>
            <div className="text-sm text-muted group-hover:text-foreground transition-colors">
              View on GitHub
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}