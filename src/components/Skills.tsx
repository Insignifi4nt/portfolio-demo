export default function Skills() {
  const skills = [
    { name: "Python", level: "Confident" },
    { name: "FastAPI", level: "Confident" },
    { name: "RAG Systems", level: "Working" },
    { name: "FAISS", level: "Working" },
    { name: "LangChain", level: "Working" },
    { name: "Vector Databases", level: "Working" },
    { name: "GCP", level: "Beginner" },
    { name: "Docker", level: "Working" },
  ];

  return (
    <div className="container mx-auto px-4">
      <h2 className="text-3xl font-bold mb-8">Skills</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {skills.map((skill) => (
          <div key={skill.name} className="bg-card p-4 rounded-lg">
            <h3 className="font-medium mb-2">{skill.name}</h3>
            <span className="text-sm text-muted">{skill.level}</span>
          </div>
        ))}
      </div>
    </div>
  );
}