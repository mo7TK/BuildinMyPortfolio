import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { githubConfig, repositories } from "../../data/data-portfolio";
import type { Repository } from "../../types/types-portfolio";
import SectionHeading from "../ui/SectionHeading";
import { useLanguage } from "../../context/LanguageContext";

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M9 19c-4 1.2-4-2-5-2m10 4v-3.5c0-1 .1-1.4-.5-2 1.7-.2 3.5-.8 3.5-4a3.1 3.1 0 0 0-.8-2.2A2.9 2.9 0 0 0 16.1 7S15.5 6.2 13 7c-1.3-.4-2.7-.4-4 0-2.5-.8-3.1 0-3.1 0A2.9 2.9 0 0 0 5 9.5a3.1 3.1 0 0 0-.8 2.2c0 3.2 1.8 3.8 3.5 4-.6.6-.6 1.2-.5 2V21" />
    </svg>
  );
}

function RepositoryCard({
  repository,
  index,
}: {
  repository: Repository;
  index: number;
}) {
  return (
    <article
      className="repository-card"
      style={{ "--repository-index": index } as CSSProperties}
    >
      <div className="repository-card-topline">
        <GitHubIcon />
        {repository.primaryLanguage ? (
          <span>{repository.primaryLanguage}</span>
        ) : null}
      </div>
      <h3>{repository.name}</h3>
      <p>{repository.description}</p>
      {repository.technologies?.length ? (
        <ul
          className="repository-tags"
          aria-label={`${repository.name} technologies`}
        >
          {repository.technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
      ) : null}
      {repository.stars !== undefined || repository.forks !== undefined ? (
        <div className="repository-stats">
          {repository.stars !== undefined ? (
            <span>Stars {repository.stars}</span>
          ) : null}
          {repository.forks !== undefined ? (
            <span>Forks {repository.forks}</span>
          ) : null}
        </div>
      ) : null}
      {repository.githubUrl ? (
        <a
          className="text-link"
          href={repository.githubUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${repository.name} on GitHub`}
        >
          View repository ↗
        </a>
      ) : null}
    </article>
  );
}

function GitHub() {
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
      className={`github-section ${isVisible ? "is-visible" : ""}`}
      id="activity"
      aria-labelledby="github-title"
    >
      <div className="github-copy">
        <div className="github-heading-row">
          <span className="github-icon-large">
            <GitHubIcon />
          </span>
          <p className="eyebrow">05 / Developer activity</p>
        </div>
        <SectionHeading
          eyebrow="05 / Developer activity"
          title={t("Explore the code behind the work.")}
          titleId="github-title"
          description={t(
            "GitHub is where my experiments, projects and continued learning can take shape. Add the profile details below when they are ready to share.",
          )}
        />
        {githubConfig.profileUrl ? (
          <a
            className="button button-primary"
            href={githubConfig.profileUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${githubConfig.displayName ?? githubConfig.username} GitHub profile`}
          >
            Visit GitHub profile ↗
          </a>
        ) : (
          <span className="github-placeholder-note">
            {t("GitHub profile link placeholder")}
          </span>
        )}
      </div>

      <div
        className="github-activity-panel"
        aria-label="GitHub activity visualization placeholder"
      >
        <div className="activity-panel-header">
          <span className="activity-prompt">$</span>
          <span>github_activity</span>
          <span className="activity-status">{t("not connected")}</span>
        </div>
        <div className="activity-grid" aria-hidden="true">
          {Array.from({ length: 48 }, (_, index) => (
            <span className="activity-cell" key={index} />
          ))}
        </div>
        <p className="activity-placeholder">
          {t(
            "Contribution activity will appear after a GitHub profile is configured.",
          )}
        </p>
      </div>

      {repositories.length ? (
        <div className="repository-grid" aria-label="GitHub repositories">
          {repositories.map((repository, index) => (
            <RepositoryCard
              repository={repository}
              index={index}
              key={repository.name}
            />
          ))}
        </div>
      ) : null}
    </section>
  );
}

export default GitHub;
