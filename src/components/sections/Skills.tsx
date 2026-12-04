import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { skills } from "../../data/data-portfolio";
import type { Skill } from "../../types/types-portfolio";
import SectionHeading from "../ui/SectionHeading";
import { useLanguage } from "../../context/LanguageContext";

function groupSkillsByCategory(skillList: Skill[]) {
  return skillList.reduce<Record<string, Skill[]>>((groups, skill) => {
    const categorySkills = groups[skill.category] ?? [];
    groups[skill.category] = [...categorySkills, skill];
    return groups;
  }, {});
}

function Skills() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const skillGroups = groupSkillsByCategory(skills);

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
      className={`skills-section ${isVisible ? "is-visible" : ""}`}
      id="skills"
      aria-labelledby="skills-title"
    >
      <div className="skills-heading">
        <SectionHeading
          eyebrow="02 / Tech stack"
          title={t("Tools I use to turn ideas into software.")}
          titleId="skills-title"
          description={t(
            "A focused set of technologies I have worked with so far, organized by where they fit in the development workflow.",
          )}
        />
      </div>

      <div className="skills-groups">
        {Object.entries(skillGroups).map(([category, categorySkills]) => (
          <div className="skill-group" key={category}>
            <div className="skill-group-heading">
              <span className="skill-group-marker" aria-hidden="true" />
              <h3>{t(category)}</h3>
            </div>
            <div className="skill-card-grid">
              {categorySkills.map((skill, index) => (
                <article
                  className="skill-card"
                  key={skill.name}
                  style={{ "--skill-index": index } as CSSProperties}
                >
                  <span className="skill-icon" aria-hidden="true">
                    {skill.icon}
                  </span>
                  <div>
                    <h4>{skill.name}</h4>
                    {skill.description ? <p>{t(skill.description)}</p> : null}
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
