import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { education } from "../../data/data-portfolio";
import SectionHeading from "../ui/SectionHeading";
import { useLanguage } from "../../context/LanguageContext";

function Education() {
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
      { threshold: 0.1 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`experience-section ${isVisible ? "is-visible" : ""}`}
      id="education"
      aria-labelledby="education-title"
    >
      <div className="experience-heading">
        <SectionHeading
          eyebrow="04 / Education"
          title={t("Academic foundations behind my work.")}
          titleId="education-title"
          description={t(
            "A summary of the academic training that shaped my approach to computer science and software development.",
          )}
        />
      </div>

      {education.length ? (
        <ol className="timeline">
          {education.map((item, index) => (
            <li
              className="timeline-item"
              key={`${item.category}-${item.title}`}
              style={{ "--timeline-index": index } as CSSProperties}
            >
              <span className="timeline-node" aria-hidden="true" />
              <article className="timeline-card">
                <div className="timeline-card-topline">
                  {item.status ? (
                    <span className="education-status-label">
                      {t(
                        item.status === "in-progress"
                          ? "In progress"
                          : "Degree obtained",
                      )}
                    </span>
                  ) : item.startDate || item.endDate ? (
                    <time>
                      {`${item.startDate ?? t("Date to be added")} - ${item.endDate ?? t("Present")}`}
                    </time>
                  ) : null}
                  <span>{t(item.category)}</span>
                </div>
                <div className="education-card-heading">
                  {item.logo ? (
                    <img
                      className="education-logo"
                      src={item.logo}
                      alt=""
                      loading="lazy"
                    />
                  ) : null}
                  <div>
                    <h3>{t(item.title)}</h3>
                    {item.organization ? (
                      <p className="timeline-organization">
                        {t(item.organization)}
                        {item.location ? ` / ${item.location}` : ""}
                      </p>
                    ) : null}
                  </div>
                </div>
                {item.description ? (
                  <p className="timeline-description">{t(item.description)}</p>
                ) : null}
                {item.highlights?.length ? (
                  <ul className="education-highlights">
                    {item.highlights.map((highlight) => (
                      <li key={highlight}>{t(highlight)}</li>
                    ))}
                  </ul>
                ) : null}
                {item.domains?.length ? (
                  <p className="education-taxonomy">
                    <strong>{t("Domains")}:</strong>{" "}
                    {item.domains.map((domain, domainIndex) => (
                      <span key={domain}>
                        {domainIndex > 0 ? " · " : ""}
                        {t(domain)}
                      </span>
                    ))}
                  </p>
                ) : null}
                {item.technologies?.length ? (
                  <p className="education-taxonomy">
                    <strong>{t("Tools")}:</strong>{" "}
                    {item.technologies.map((technology, toolIndex) => (
                      <span key={technology}>
                        {toolIndex > 0 ? " · " : ""}
                        {t(technology)}
                      </span>
                    ))}
                  </p>
                ) : null}
              </article>
            </li>
          ))}
        </ol>
      ) : (
        <p className="timeline-empty">
          {t("Education milestones will appear here as they are added.")}
        </p>
      )}
    </section>
  );
}

export default Education;
