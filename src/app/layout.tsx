import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cristian — AI Engineering (Python, RAG)",
  description: "Python developer specializing in RAG systems for debugging automation. Building intelligent tools for FOTA log analysis and system optimization.",
  openGraph: {
    title: "Cristian — AI Engineering (Python, RAG)",
    description: "Python developer specializing in RAG systems for debugging automation.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
