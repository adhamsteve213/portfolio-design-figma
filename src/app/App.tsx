import { useState, useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Skills } from "./components/Skills";
import { Work, PROJECTS } from "./components/Work";
import type { Project } from "./components/Work";
import { ProjectDetail } from "./components/ProjectDetail";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

type Page = "home" | "project";

export default function App() {
  const [page, setPage] = useState<Page>("home");
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);

  const openProject = (p: Project) => {
    setActiveProject(p);
    setPage("project");
  };

  const goHome = () => {
    setPage("home");
    setActiveProject(null);
  };

  const scrollToContact = () => {
    setPage("home");
    setTimeout(() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }), 80);
  };

  const scrollToWork = () => {
    setPage("home");
    setTimeout(() => document.getElementById("work")?.scrollIntoView({ behavior: "smooth" }), 80);
  };

  return (
    <div style={{ background: "#080a0f", minHeight: "100vh", fontFamily: "'Inter',sans-serif" }}>
      <Navbar page={page} onNav={(p) => { if (p === "home") goHome(); }} />

      {page === "home" && (
        <>
          <Hero onViewWork={scrollToWork} onContact={scrollToContact} />
          <Skills />
          <Work onProjectClick={openProject} />
          <Contact />
          <Footer onNav={(p) => { if (p === "home") goHome(); }} />
        </>
      )}

      {page === "project" && activeProject && (
        <>
          <ProjectDetail project={activeProject} onBack={goHome} />
          <Footer onNav={(p) => { if (p === "home") goHome(); }} />
        </>
      )}
    </div>
  );
}
