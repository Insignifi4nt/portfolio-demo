export default function About() {
  return (
    <div className="container mx-auto px-4">
      <h2 className="text-3xl font-bold mb-8">About</h2>
      <div className="max-w-3xl">
        <p className="text-lg text-muted mb-6">
          I specialize in building RAG systems that make debugging less painful. My focus is on creating intelligent tools that can understand complex technical logs and provide actionable insights.
        </p>
        <p className="text-lg text-muted">
          Currently working on automating FOTA log analysis using vector databases and language models to identify patterns and suggest solutions faster than traditional debugging methods.
        </p>
      </div>
    </div>
  );
}