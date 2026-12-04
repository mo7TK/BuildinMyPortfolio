import type { CVConfig } from "../../types/types-portfolio";

interface CVButtonsProps {
  config: CVConfig;
  showDownload?: boolean;
  className?: string;
}

function CVButtons({
  config,
  showDownload = true,
  className = "",
}: CVButtonsProps) {
  return (
    <div className={`cv-buttons ${className}`}>
      <a
        className="button button-secondary"
        href={config.filePath}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${config.title} - opens in a new tab`}
      >
        View CV <span aria-hidden="true">↗</span>
      </a>
      {showDownload ? (
        <a
          className="button button-ghost"
          href={config.filePath}
          download={config.downloadFileName}
          aria-label={`Download ${config.title}`}
        >
          Download CV <span aria-hidden="true">↓</span>
        </a>
      ) : null}
    </div>
  );
}

export default CVButtons;
