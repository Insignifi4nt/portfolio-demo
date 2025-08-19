export default function Hero() {
  return (
    <div className="container mx-auto px-4 pt-24 pb-16 flex items-center min-h-screen">
      <div className="w-full">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
          Cristian — Python + RAG for Debugging
        </h1>
        <p className="text-lg text-muted mb-8 max-w-2xl">
          Building intelligent systems that understand and debug FOTA logs automatically.
        </p>
        
        {/* Skill chips placeholder */}
        <div className="flex flex-wrap gap-2 mb-8">
          {["Python", "FastAPI", "RAG", "FAISS", "LangChain", "GCP"].map((skill) => (
            <span key={skill} className="px-3 py-1 bg-card text-foreground rounded-full text-sm">
              {skill}
            </span>
          ))}
        </div>
        
        {/* CTAs placeholder */}
        <div className="flex flex-col sm:flex-row gap-4">
          <a href="#projects" className="bg-accent text-background px-6 py-3 rounded-lg font-medium hover:bg-accent/90 transition-colors text-center">
            View Project
          </a>
          <a href="/CV.pdf" download className="border border-border px-6 py-3 rounded-lg font-medium hover:bg-card transition-colors text-center">
            Download CV
          </a>
        </div>
      </div>
    </div>
  );
}