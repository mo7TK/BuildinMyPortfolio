import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { education, experience } from "../../data/data-portfolio";
import type {
  Education,
  Experience as ExperienceItem,
} from "../../types/types-portfolio";
import SectionHeading from "../ui/SectionHeading";
import { useLanguage } from "../../context/LanguageContext";

type TimelineItem = Education | ExperienceItem;

function formatDateRange(item: TimelineItem) {
  if (!item.startDate && !item.endDate) return "Date to be added";
  return `${item.startDate ?? "Date to be added"} - ${item.endDate ?? "Present"}`;
}

function Experience() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const timelineItems: TimelineItem[] = [...education, ...experience];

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
          title={t("Learning, building, moving forward.")}
          titleId="experience-title"
          description={t(
            "An evolving timeline of the academic foundations behind my work. Professional experience can be added here as it becomes part of the story.",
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
                  <time>{formatDateRange(item)}</time>
                  <span>{t(item.category)}</span>
                </div>
                <h3>{item.title}</h3>
                {item.organization ? (
                  <p className="timeline-organization">
                    {item.organization}
                    {item.location ? ` / ${item.location}` : ""}
                  </p>
                ) : null}
                {item.description ? (
                  <p className="timeline-description">{item.description}</p>
                ) : null}
                {item.technologies?.length ? (
                  <ul
                    className="timeline-tags"
                    aria-label={`${item.title} technologies`}
                  >
                    {item.technologies.map((technology) => (
                      <li key={technology}>{technology}</li>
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
                    Learn more ↗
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
