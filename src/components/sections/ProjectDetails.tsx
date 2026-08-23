import { useEffect, useRef } from "react";
import type { Project } from "../../types/portfolio";
import { useLanguage } from "../../context/LanguageContext";

interface ProjectDetailsProps {
  project: Project;
  onClose: () => void;
}

function ProjectDetails({ project, onClose }: ProjectDetailsProps) {
  const { t } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return undefined;

    previouslyFocusedRef.current = document.activeElement as HTMLElement | null;
    dialog.showModal();
    closeButtonRef.current?.focus();

    const handleTabKey = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;

      const focusableElements = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );

      if (focusableElements.length === 0) return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    dialog.addEventListener("keydown", handleTabKey);

    const restoreFocus = () => previouslyFocusedRef.current?.focus();

    return () => {
      dialog.removeEventListener("keydown", handleTabKey);
      dialog.close();
      restoreFocus();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="project-dialog"
      aria-labelledby={`${project.id}-details-title`}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
    >
      <div className="project-dialog-content">
        <button
          ref={closeButtonRef}
          className="dialog-close"
          type="button"
          onClick={onClose}
          aria-label={`Close ${project.title} details`}
        >
          ×
        </button>
        <p className="eyebrow">{project.category}</p>
        <h2 id={`${project.id}-details-title`}>{project.title}</h2>
        <p className="project-dialog-description">
          {t(project.detailedDescription ?? project.description)}
        </p>
        <div className="project-detail-grid">
          {[
            ["Problem", project.problem],
            ["Solution", project.solution],
            ["How it works", project.howItWorks],
            ["Results", project.results],
          ].map(([label, value]) =>
            value ? (
              <div key={label}>
                <h3>{t(label ?? "")}</h3>
                <p>{t(value)}</p>
              </div>
            ) : null,
          )}
        </div>
        {project.challenges?.length ? (
          <div className="project-detail-block">
            <h3>{t("Main challenges")}</h3>
            <ul>
              {project.challenges.map((challenge) => (
                <li key={challenge}>{challenge}</li>
              ))}
            </ul>
          </div>
        ) : null}
        <div className="project-dialog-actions">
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
              Live Demo
            </a>
          ) : null}
          {project.caseStudyUrl ? (
            <a
              className="text-link"
              href={project.caseStudyUrl}
              target="_blank"
              rel="noreferrer"
            >
              Read case study ↗
            </a>
          ) : null}
        </div>
      </div>
    </dialog>
  );
}

export default ProjectDetails;
