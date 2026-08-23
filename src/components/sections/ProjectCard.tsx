import { useState } from "react";
import type { CSSProperties } from "react";
import type { Project } from "../../types/portfolio";
import ProjectDetails from "./ProjectDetails";
import { useLanguage } from "../../context/LanguageContext";

interface ProjectCardProps {
  project: Project;
  index: number;
}

function ProjectCard({ project, index }: ProjectCardProps) {
  const { t } = useLanguage();
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  return (
    <article
      className={`project-card ${project.featured ? "project-card-featured" : ""}`}
      style={{ "--project-index": index } as CSSProperties}
    >
      <button
        className="project-image-button"
        type="button"
        onClick={() => setIsDetailsOpen(true)}
        aria-label={`Open ${project.title} details`}
      >
        <img src={project.image} alt={`${project.title} project placeholder`} />
        <span className="project-image-overlay">
          {t("View details")} <span aria-hidden="true">↗</span>
        </span>
      </button>
      <div className="project-card-content">
        <div className="project-card-meta">
          <span className="project-category">{project.category}</span>
          {project.featured ? (
            <span className="project-featured-label">{t("Featured")}</span>
          ) : null}
        </div>
        <h3>{project.title}</h3>
        <p>{t(project.description)}</p>
        <div
          className="project-technologies"
          aria-label={`${project.title} technologies`}
        >
          {project.technologies.map((technology) => (
            <span className="badge" key={technology}>
              {technology}
            </span>
          ))}
        </div>
        <div className="project-card-actions">
          <button
            className="text-link project-details-link"
            type="button"
            onClick={() => setIsDetailsOpen(true)}
          >
            {t("Explore project")} <span aria-hidden="true">↗</span>
          </button>
          {project.githubUrl ? (
            <a
              className="button button-secondary"
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          ) : null}
          {project.liveDemoUrl ? (
            <a
              className="button button-primary"
              href={project.liveDemoUrl}
              target="_blank"
              rel="noreferrer"
            >
              {t("Live Demo")}
            </a>
          ) : null}
        </div>
      </div>
      {isDetailsOpen ? (
        <ProjectDetails
          project={project}
          onClose={() => setIsDetailsOpen(false)}
        />
      ) : null}
    </article>
  );
}

export default ProjectCard;
