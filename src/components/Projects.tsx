export default function Projects() {
  return (
    <div className="container mx-auto px-4">
      <h2 className="text-3xl font-bold mb-12 text-center">Featured Project</h2>
      <div className="max-w-4xl mx-auto">
        <div className="bg-card p-8 lg:p-12 rounded-lg border border-border">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold mb-4">RAG for FOTA Debugging</h3>
            <p className="text-lg text-muted max-w-2xl mx-auto">
              An intelligent system that analyzes firmware over-the-air update logs to identify failure patterns and suggest debugging steps automatically.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <h4 className="font-semibold mb-4 text-accent">Key Features</h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-muted">Processes complex log files using vector embeddings</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-muted">Identifies similar failure patterns from historical data</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-muted">Provides contextual debugging suggestions</span>
                </li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-accent">Technology Stack</h4>
              <div className="flex flex-wrap gap-2">
                {["Python", "FastAPI", "FAISS", "LangChain", "PostgreSQL", "Redis"].map((tech) => (
                  <span key={tech} className="px-3 py-1 bg-background text-foreground rounded-full text-sm border border-border">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button disabled className="bg-muted text-muted-foreground px-6 py-3 rounded-lg font-medium cursor-not-allowed">
              Live Demo (Coming Soon)
            </button>
            <button disabled className="border border-muted text-muted px-6 py-3 rounded-lg font-medium cursor-not-allowed">
              View Repository (Coming Soon)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}