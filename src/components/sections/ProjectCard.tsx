import type { CSSProperties } from "react";
import type { Project } from "../../types/types-portfolio";
import { projectStatusLabels } from "./projectStatus";
import { useLanguage } from "../../context/LanguageContext";

interface ProjectCardProps {
  project: Project;
  index: number;
  onOpen: () => void;
}

function ProjectCard({ project, index, onOpen }: ProjectCardProps) {
  const { t } = useLanguage();
  const stackPreview = project.technologies.slice(0, 3).join(" · ");

  return (
    <article
      className="project-card"
      style={{ "--project-index": index } as CSSProperties}
    >
      <span className="project-rank" aria-hidden="true">
        {index + 1}
      </span>
      <div className="project-card-surface">
        <div className="project-media">
          <img src={project.image} alt="" loading="lazy" decoding="async" />
          <span className="project-open" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
            {t("Open")}
          </span>
        </div>
        <div className="project-card-body">
          <div className="project-card-title-row">
            <h3>
              <button
                className="project-card-trigger"
                type="button"
                onClick={onOpen}
                aria-haspopup="dialog"
              >
                {t(project.title)}
              </button>
            </h3>
            {project.year ? (
              <span className="project-year">{project.year}</span>
            ) : null}
          </div>
          <p className="project-card-description">{t(project.description)}</p>
          <div className="project-card-footer">
            <span className="project-stack">{stackPreview}</span>
            {project.status ? (
              <span className="project-status">
                {t(projectStatusLabels[project.status])}
              </span>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
