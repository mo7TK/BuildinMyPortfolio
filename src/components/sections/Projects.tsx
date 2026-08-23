import { useEffect, useRef, useState } from "react";
import { projects } from "../../data/portfolio";
import SectionHeading from "../ui/SectionHeading";
import ProjectCard from "./ProjectCard";
import { useLanguage } from "../../context/LanguageContext";

function Projects() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`projects-section ${isVisible ? "is-visible" : ""}`}
      id="projects"
      aria-labelledby="projects-title"
    >
      <div className="projects-heading">
        <SectionHeading
          eyebrow="03 / Selected work"
          title={t("Projects built to solve real problems.")}
          titleId="projects-title"
          description={t(
            "A closer look at the systems and products I have worked on. More detail will be added as each project evolves.",
          )}
        />
      </div>
      <div className="project-list">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}

export default Projects;
