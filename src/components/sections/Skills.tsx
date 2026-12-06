import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { skills } from "../../data/data-portfolio";
import type { Skill } from "../../types/types-portfolio";
import SectionHeading from "../ui/SectionHeading";
import { useLanguage } from "../../context/LanguageContext";

const skillCategories = [
  { title: "Languages", symbol: "</>" },
  { title: "Frontend", symbol: "◧" },
  { title: "Backend", symbol: "{ }" },
  { title: "Mobile", symbol: "▯" },
  { title: "Databases", symbol: "▤" },
  { title: "DevOps & Tools", symbol: "⚙" },
  { title: "Operating Systems", symbol: "⌘" },
];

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
        {skillCategories.map(({ title, symbol }, categoryIndex) => (
          <article
            className="skill-group"
            key={title}
            style={{ "--category-index": categoryIndex } as CSSProperties}
          >
            <div className="skill-group-heading">
              <span className="skill-group-number" aria-hidden="true">
                {String(categoryIndex + 1).padStart(2, "0")}
              </span>
              <span className="skill-group-symbol" aria-hidden="true">
                {symbol}
              </span>
              <h3>{t(title)}</h3>
            </div>
            <ul className="skill-badges">
              {(skillGroups[title] ?? []).map((skill) => {
                const SkillIcon = skill.icon;

                return (
                  <li className="skill-badge" key={skill.name}>
                    <SkillIcon
                      className="skill-icon"
                      aria-hidden="true"
                      focusable="false"
                      style={{ color: skill.brandColor }}
                    />
                    <span>{skill.name}</span>
                  </li>
                );
              })}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Skills;
