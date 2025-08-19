import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      
      <main>
        <section id="home" className="min-h-screen">
          <Hero />
        </section>
        
        <section id="about" className="py-16 sm:py-24">
          <About />
        </section>
        
        <section id="skills" className="py-16 sm:py-24">
          <Skills />
        </section>
        
        <section id="projects" className="py-16 sm:py-24">
          <Projects />
        </section>
        
        <section id="contact" className="py-16 sm:py-24">
          <Contact />
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
