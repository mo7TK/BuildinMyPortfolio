import { useCallback, useEffect, useRef, useState } from "react";
import { projects } from "../../data/data-portfolio";
import SectionHeading from "../ui/SectionHeading";
import ProjectCard from "./ProjectCard";
import ProjectDetails from "./ProjectDetails";
import { useLanguage } from "../../context/LanguageContext";

const PROJECT_HASH_PREFIX = "#project-";

function ChevronIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={direction === "left" ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6"} />
    </svg>
  );
}

function Projects() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [scrollState, setScrollState] = useState({
    canPrev: false,
    canNext: false,
  });
  const [selectedId, setSelectedId] = useState<string | null>(
    () =>
      projects.find(
        (project) =>
          window.location.hash === `${PROJECT_HASH_PREFIX}${project.id}`,
      )?.id ?? null,
  );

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

  const updateScrollState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const canPrev = track.scrollLeft > 4;
    const canNext =
      track.scrollLeft + track.clientWidth < track.scrollWidth - 4;
    setScrollState((previous) =>
      previous.canPrev === canPrev && previous.canNext === canNext
        ? previous
        : { canPrev, canNext },
    );
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    const observer = new ResizeObserver(updateScrollState);
    observer.observe(track);
    updateScrollState();
    return () => observer.disconnect();
  }, [updateScrollState]);

  const scrollTrack = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({
      left: direction * track.clientWidth * 0.8,
      behavior: "smooth",
    });
  };

  const openProject = (id: string) => {
    setSelectedId(id);
    window.history.replaceState(null, "", `${PROJECT_HASH_PREFIX}${id}`);
  };

  const closeProject = () => {
    setSelectedId(null);
    window.history.replaceState(null, "", "#projects");
  };

  const selectedProject = projects.find((project) => project.id === selectedId);

  return (
    <section
      ref={sectionRef}
      className={`projects-section ${isVisible ? "is-visible" : ""}`}
      id="projects"
      aria-labelledby="projects-title"
    >
      <div className="projects-header">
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
      </div>
      <div className="project-carousel">
        <ul
          ref={trackRef}
          className="project-track"
          data-fade-start={scrollState.canPrev}
          data-fade-end={scrollState.canNext}
          onScroll={updateScrollState}
          aria-label={t("Projects")}
        >
          {projects.map((project, index) => (
            <li className="project-slide" key={project.id}>
              <ProjectCard
                project={project}
                index={index}
                onOpen={() => openProject(project.id)}
              />
            </li>
          ))}
        </ul>
        <div className="carousel-controls">
          <button
            className="carousel-arrow"
            type="button"
            onClick={() => scrollTrack(-1)}
            disabled={!scrollState.canPrev}
            aria-label={t("Previous projects")}
          >
            <ChevronIcon direction="left" />
          </button>
          <button
            className="carousel-arrow"
            type="button"
            onClick={() => scrollTrack(1)}
            disabled={!scrollState.canNext}
            aria-label={t("Next projects")}
          >
            <ChevronIcon direction="right" />
          </button>
        </div>
      </div>
      {selectedProject ? (
        <ProjectDetails project={selectedProject} onClose={closeProject} />
      ) : null}
    </section>
  );
}

export default Projects;
