import { useEffect, useRef, useState } from "react";
import type { CVConfig } from "../../types/types-portfolio";
import CVButtons from "../ui/CVButtons";
import { useLanguage } from "../../context/LanguageContext";

interface CVSectionProps {
  config: CVConfig;
}

function CVSection({ config }: CVSectionProps) {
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
      { threshold: 0.12 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`cv-section ${isVisible ? "is-visible" : ""}`}
      id="cv"
      aria-labelledby="cv-title"
    >
      <div className="cv-preview" aria-label="CV preview placeholder">
        {config.previewImage ? (
          <img
            src={config.previewImage}
            alt={`${config.title} first page preview`}
          />
        ) : (
          <div className="cv-preview-placeholder">
            <span className="cv-preview-icon" aria-hidden="true">
              PDF
            </span>
            <strong>{t("CV preview")}</strong>
            <span>
              {t("Replace this placeholder when the PDF preview is available.")}
            </span>
          </div>
        )}
      </div>
      <div className="cv-copy">
        <p className="eyebrow">07 / Curriculum vitae</p>
        <h2 id="cv-title">{t("A closer look at my development journey.")}</h2>
        <p>
          {t(
            "View the current CV in your browser or download it for later. The file path and download name are configured in one place so the document can be replaced without changing the interface.",
          )}
        </p>
        {config.lastUpdated ? (
          <p className="cv-updated">Last updated: {config.lastUpdated}</p>
        ) : null}
        <CVButtons config={config} />
      </div>
    </section>
  );
}

export default CVSection;
