import type { CVConfig } from "../../types/types-portfolio";
import { useLanguage } from "../../context/LanguageContext";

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
  const { t } = useLanguage();

  return (
    <div className={`cv-buttons ${className}`}>
      <a
        className="button button-secondary"
        href={config.filePath}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${config.title} - ${t("opens in a new tab")}`}
      >
        {t("View CV")}
      </a>
      {showDownload ? (
        <a
          className="button button-ghost"
          href={config.filePath}
          download={config.downloadFileName}
          aria-label={`${t("Download CV")}: ${config.title}`}
        >
          {t("Download CV")}
        </a>
      ) : null}
    </div>
  );
}

export default CVButtons;
