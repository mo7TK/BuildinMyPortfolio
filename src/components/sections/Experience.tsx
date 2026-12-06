import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { experience } from "../../data/data-portfolio";
import type { Experience as ExperienceItem } from "../../types/types-portfolio";
import SectionHeading from "../ui/SectionHeading";
import { useLanguage } from "../../context/LanguageContext";

type TimelineItem = ExperienceItem;

function formatDateRange(item: TimelineItem, t: (text: string) => string) {
  const dateRange =
    item.startDate || item.endDate
      ? `${t(item.startDate ?? "Date to be added")} - ${t(item.endDate ?? "Present")}`
      : t("Date to be added");

  return item.duration ? `${dateRange} · ${t(item.duration)}` : dateRange;
}

function Experience() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const timelineItems: TimelineItem[] = [...experience];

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
      id="experience"
      aria-labelledby="experience-title"
    >
      <div className="experience-heading">
        <SectionHeading
          eyebrow="04 / Development path"
          title={t("Professional experience and internships.")}
          titleId="experience-title"
          description={t(
            "Internship experience in software development, computer vision, networking and IT systems.",
          )}
        />
      </div>

      {timelineItems.length ? (
        <ol className="timeline">
          {timelineItems.map((item, index) => (
            <li
              className="timeline-item"
              key={`${item.category}-${item.title}`}
              style={{ "--timeline-index": index } as CSSProperties}
            >
              <span className="timeline-node" aria-hidden="true" />
              <article className="timeline-card">
                <div className="timeline-card-topline">
                  <time>{formatDateRange(item, t)}</time>
                  <span>{t(item.category)}</span>
                </div>
                <div className="timeline-card-heading">
                  {item.logo ? (
                    <img
                      className="timeline-logo"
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
                        {item.location ? ` / ${t(item.location)}` : ""}
                      </p>
                    ) : null}
                  </div>
                </div>
                {item.description ? (
                  <p className="timeline-description">
                    {t(item.description)}
                  </p>
                ) : null}
                {item.highlights?.length ? (
                  <ul className="timeline-highlights">
                    {item.highlights.map((highlight) => (
                      <li key={highlight}>{t(highlight)}</li>
                    ))}
                  </ul>
                ) : null}
                {item.technologies?.length ? (
                  <ul
                    className="timeline-tags"
                    aria-label={`${t(item.title)}: ${t("Associated skills")}`}
                  >
                    {item.technologies.map((technology) => (
                      <li key={technology}>{t(technology)}</li>
                    ))}
                  </ul>
                ) : null}
                {item.link ? (
                  <a
                    className="text-link"
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {t("Learn more")} ↗
                  </a>
                ) : null}
              </article>
            </li>
          ))}
        </ol>
      ) : (
        <p className="timeline-empty">
          {t("Development milestones will appear here as they are added.")}
        </p>
      )}
    </section>
  );
}

export default Experience;
