import ExpandableChatCard from "./ExpandableChatCard";

export default function Hero() {
  return (
    <div className="container mx-auto px-4 pt-24 pb-16 flex items-center min-h-screen">
      <div className="w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Text Content */}
          <div className="order-2 lg:order-1">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Cristian — Systems Engineer & AI Student
            </h1>
            <p className="text-lg text-muted mb-8 leading-relaxed">
              Engineering student who adapts quickly across technical domains. Currently building RAG systems 
              for intelligent debugging workflows, bridging AI with practical troubleshooting.
            </p>
            
            {/* Skill chips */}
            <div className="flex flex-wrap gap-2 mb-8">
              {["Python", "FastAPI", "RAG Systems", "Vector DBs", "LangChain", "Cloud AI"].map((skill) => (
                <span 
                  key={skill} 
                  className="px-3 py-1.5 bg-card text-foreground rounded-full text-sm font-medium border border-border hover:border-accent/50 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
            
            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#projects" 
                className="bg-accent text-background px-6 py-3 rounded-lg font-medium hover:bg-accent/90 transition-colors text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                View Project
              </a>
              <a 
                href="/CV.pdf" 
                download 
                className="border border-border px-6 py-3 rounded-lg font-medium hover:bg-card hover:border-accent/50 transition-colors text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Download CV
              </a>
            </div>
          </div>
          
          {/* Right Column - Expandable Chat Card */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <ExpandableChatCard />
          </div>
        </div>
      </div>
    </div>
  );
}