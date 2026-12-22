import { useEffect, useRef, useState } from "react";
import type { Project } from "../../types/types-portfolio";
import { projectStatusLabels } from "./projectStatus";
import { useLanguage } from "../../context/LanguageContext";

interface ProjectDetailsProps {
  project: Project;
  onClose: () => void;
}

interface DetailListProps {
  title: string;
  items?: string[];
}

function DetailList({ title, items }: DetailListProps) {
  const { t } = useLanguage();

  if (!items?.length) return null;

  return (
    <section className="project-detail-block">
      <h3>{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item}>{t(item)}</li>
        ))}
      </ul>
    </section>
  );
}

function ProjectDetails({ project, onClose }: ProjectDetailsProps) {
  const { t } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);
  const copyTimeoutRef = useRef<number | undefined>(undefined);
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return undefined;

    const root = document.documentElement;
    const body = document.body;
    const previousRootOverflow = root.style.overflow;
    const previousBodyOverflow = body.style.overflow;

    root.style.overflow = "hidden";
    body.style.overflow = "hidden";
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
      root.style.overflow = previousRootOverflow;
      body.style.overflow = previousBodyOverflow;
      restoreFocus();
      window.clearTimeout(copyTimeoutRef.current);
    };
  }, []);

  const handleShare = async () => {
    const url = `${window.location.origin}${window.location.pathname}#project-${project.id}`;

    try {
      await navigator.clipboard.writeText(url);
    } catch {
      return;
    }

    setIsCopied(true);
    window.clearTimeout(copyTimeoutRef.current);
    copyTimeoutRef.current = window.setTimeout(() => setIsCopied(false), 2000);
  };

  const metaParts = [
    project.year ? String(project.year) : null,
    t(project.category),
    project.status ? t(projectStatusLabels[project.status]) : null,
  ].filter((part): part is string => Boolean(part));

  const paragraphs = project.longDescription?.length
    ? project.longDescription
    : [project.detailedDescription ?? project.description];

  const detailSections: Array<[string, string | undefined]> = [
    ["Problem", project.problem],
    ["Solution", project.solution],
    ["How it works", project.howItWorks],
    ["Results", project.results],
  ];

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
        <header className="project-dialog-header">
          <p className="project-dialog-meta">
            {metaParts.map((part, index) => (
              <span key={part}>
                {index > 0 ? (
                  <span
                    className="project-dialog-meta-separator"
                    aria-hidden="true"
                  >
                    ·
                  </span>
                ) : null}
                <span
                  className={
                    index === 0 && project.year
                      ? "project-dialog-meta-year"
                      : undefined
                  }
                >
                  {part}
                </span>
              </span>
            ))}
          </p>
          <div className="project-dialog-header-actions">
            <button
              className="project-share-button"
              type="button"
              onClick={handleShare}
            >
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M10 13a5 5 0 0 0 7.07 0l2.83-2.83a5 5 0 0 0-7.07-7.07l-1.14 1.14" />
                <path d="M14 11a5 5 0 0 0-7.07 0L4.1 13.83a5 5 0 0 0 7.07 7.07l1.14-1.14" />
              </svg>
              <span aria-live="polite">
                {isCopied ? t("Link copied") : t("Share")}
              </span>
            </button>
            <button
              ref={closeButtonRef}
              className="dialog-close"
              type="button"
              onClick={onClose}
              aria-label={`Close ${project.title} details`}
            >
              ×
            </button>
          </div>
        </header>
        <div className="project-dialog-scroll">
          {project.image ? (
            <div className="project-dialog-media">
              <img src={project.image} alt={`${project.title} preview`} />
            </div>
          ) : null}
          <div className="project-dialog-body">
            <div className="project-dialog-title-row">
              <h2 id={`${project.id}-details-title`}>{t(project.title)}</h2>
              {project.websiteUrl ? (
                <a
                  className="button button-primary"
                  href={project.websiteUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t("Discover more about Parkora")}
                </a>
              ) : null}
            </div>
            {project.subtitle ? (
              <p className="project-dialog-subtitle">{t(project.subtitle)}</p>
            ) : null}
            <div className="project-dialog-columns">
              <div className="project-dialog-main">
                {paragraphs.map((paragraph) => (
                  <p className="project-dialog-description" key={paragraph}>
                    {t(paragraph)}
                  </p>
                ))}
                {detailSections.some(([, value]) => value) ? (
                  <div className="project-detail-grid">
                    {detailSections.map(([label, value]) =>
                      value ? (
                        <div key={label}>
                          <h3>{t(label)}</h3>
                          <p>{t(value)}</p>
                        </div>
                      ) : null,
                    )}
                  </div>
                ) : null}
              </div>
              <aside className="project-dialog-aside">
                <h3>{t("Technical stack")}</h3>
                <div className="project-dialog-tags">
                  {project.technologies.map((technology) => (
                    <span className="badge" key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>
              </aside>
            </div>
            <DetailList title={t("Key features")} items={project.keyFeatures} />
            <DetailList title={t("Highlights")} items={project.highlights} />
            <DetailList
              title={t("Technical challenges")}
              items={project.challenges}
            />
            {project.githubUrl ||
            project.liveDemoUrl ||
            project.caseStudyUrl ? (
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
                    {t("Live Demo")}
                  </a>
                ) : null}
                {project.caseStudyUrl ? (
                  <a
                    className="text-link"
                    href={project.caseStudyUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {t("Read case study")} ↗
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </dialog>
  );
}

export default ProjectDetails;
