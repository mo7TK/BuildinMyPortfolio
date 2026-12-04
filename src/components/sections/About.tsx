import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { aboutHighlights } from "../../data/data-portfolio";
import SectionHeading from "../ui/SectionHeading";
import { useLanguage } from "../../context/LanguageContext";

function About() {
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
      { threshold: 0.15 },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`about-section ${isVisible ? "is-visible" : ""}`}
      id="about"
      aria-labelledby="about-title"
    >
      <div className="about-intro">
        <SectionHeading
          eyebrow="01 / About me"
          title={t("Building with curiosity and intent.")}
          titleId="about-title"
          description={t(
            "I am Mohammed El Mimoune Trad Khodja, a Full-Stack Developer with a background in software development and computer science.",
          )}
        />
        <p className="about-copy">
          {t(
            "I am interested in building modern applications, solving technical problems and creating useful digital products. I enjoy understanding how the pieces fit together, from the first idea to the software foundations that make it real.",
          )}
        </p>
      </div>

      <div
        className="about-system"
        aria-label="A visual overview of a full-stack development process"
      >
        <div className="about-system-header">
          <span className="system-dot" />
          <span className="system-dot" />
          <span className="system-dot" />
          <span className="system-label">developer_system</span>
        </div>
        <div className="system-flow">
          <span className="system-node">idea</span>
          <span className="system-connector" aria-hidden="true">
            →
          </span>
          <span className="system-node system-node-active">build</span>
          <span className="system-connector" aria-hidden="true">
            →
          </span>
          <span className="system-node">impact</span>
        </div>
        <p className="system-caption">useful products / thoughtful systems</p>
      </div>

      <div className="about-highlights" aria-label="Developer focus areas">
        {aboutHighlights.map((highlight, index) => (
          <article
            className="about-highlight"
            key={highlight.title}
            style={{ "--highlight-index": index } as CSSProperties}
          >
            <span className="highlight-marker">{highlight.marker}</span>
            <h3>{t(highlight.title)}</h3>
            <p className="body-sm">{t(highlight.description)}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default About;
