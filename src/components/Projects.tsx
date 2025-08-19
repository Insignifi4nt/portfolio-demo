export default function Projects() {
  return (
    <div className="container mx-auto px-4">
      <h2 className="text-3xl font-bold mb-8">Projects</h2>
      <div className="max-w-2xl">
        <div className="bg-card p-6 rounded-lg">
          <h3 className="text-xl font-bold mb-4">RAG for FOTA Debugging</h3>
          <p className="text-muted mb-4">
            An intelligent system that analyzes firmware over-the-air update logs to identify failure patterns and suggest debugging steps.
          </p>
          
          <ul className="list-disc list-inside text-muted mb-6 space-y-1">
            <li>Processes complex log files using vector embeddings</li>
            <li>Identifies similar failure patterns from historical data</li>
            <li>Provides contextual debugging suggestions</li>
          </ul>
          
          <div className="flex flex-wrap gap-2 mb-6">
            {["Python", "FastAPI", "FAISS", "LangChain"].map((tech) => (
              <span key={tech} className="px-2 py-1 bg-background text-foreground rounded text-sm">
                {tech}
              </span>
            ))}
          </div>
          
          <div className="flex gap-4">
            <button disabled className="bg-muted text-muted-foreground px-4 py-2 rounded-lg text-sm cursor-not-allowed">
              Demo (coming soon)
            </button>
            <button disabled className="border border-muted text-muted px-4 py-2 rounded-lg text-sm cursor-not-allowed">
              Repo (coming soon)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}