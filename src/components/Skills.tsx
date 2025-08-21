export default function Skills() {
  const skills = [
    "Python",
    "FastAPI", 
    "RAG Systems",
    "Vector Databases",
    "LangChain",
    "GCP",
    "JavaScript/ TypeScript",
    "REST APIs",
    "Data Processing",
    "Systems Integration",
    "Raspberry Pi",
    "Linux/WSL2"
  ];

  return (
    <div className="container mx-auto px-4">
      <h2 className="text-3xl font-bold mb-12 text-center">Skills</h2>
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {skills.map((skill) => (
            <div key={skill} className="bg-card p-4 rounded-lg text-center hover:bg-card/80 transition-colors">
              <span className="font-medium text-foreground">{skill}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}