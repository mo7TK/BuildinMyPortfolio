import { useEffect, useRef, useState } from "react";
import { githubConfig } from "../../data/data-portfolio";
import SectionHeading from "../ui/SectionHeading";
import { useLanguage } from "../../context/LanguageContext";

interface Contribution {
  date: string;
  count: number;
  level: number;
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M9 19c-4 1.2-4-2-5-2m10 4v-3.5c0-1 .1-1.4-.5-2 1.7-.2 3.5-.8 3.5-4a3.1 3.1 0 0 0-.8-2.2A2.9 2.9 0 0 0 16.1 7S15.5 6.2 13 7c-1.3-.4-2.7-.4-4 0-2.5-.8-3.1 0-3.1 0A2.9 2.9 0 0 0 5 9.5a3.1 3.1 0 0 0-.8 2.2c0 3.2 1.8 3.8 3.5 4-.6.6-.6 1.2-.5 2V21" />
    </svg>
  );
}

function GitHub() {
  const { t, language } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [contributions, setContributions] = useState<Contribution[]>([]);
  const [loadError, setLoadError] = useState(false);
  const year = new Date().getFullYear();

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

  useEffect(() => {
    const controller = new AbortController();

    const loadContributions = async () => {
      try {
        const response = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${githubConfig.username}?y=${year}`,
          { signal: controller.signal, cache: "no-store" },
        );
        if (!response.ok) {
          throw new Error(`Contribution API returned ${response.status}`);
        }

        const data = (await response.json()) as {
          contributions: Contribution[];
        };
        setContributions(data.contributions);
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
        console.error("Unable to load GitHub contributions", error);
        setLoadError(true);
      }
    };

    void loadContributions();
    return () => controller.abort();
  }, [year]);

  const firstDayOffset = contributions.length
    ? new Date(`${contributions[0].date}T12:00:00`).getDay()
    : new Date(year, 0, 1).getDay();
  const gridCellCount =
    Math.ceil((firstDayOffset + contributions.length) / 7) * 7;
  const calendarDays: Array<Contribution | null> = [
    ...Array.from({ length: firstDayOffset }, () => null),
    ...contributions,
    ...Array.from(
      { length: Math.max(0, gridCellCount - firstDayOffset - contributions.length) },
      () => null,
    ),
  ];
  const monthLabels: Array<{ label: string; week: number; month: number }> = [];
  contributions.forEach((contribution, index) => {
    const date = new Date(`${contribution.date}T12:00:00`);
    const month = date.getMonth();
    if (monthLabels[monthLabels.length - 1]?.month === month) return;

    monthLabels.push({
      label: date.toLocaleDateString(language, { month: "short" }),
      week: Math.floor((firstDayOffset + index) / 7) + 1,
      month,
    });
  });

  return (
    <section
      ref={sectionRef}
      className={`github-section ${isVisible ? "is-visible" : ""}`}
      id="activity"
      aria-labelledby="github-title"
    >
      <div className="github-copy">
        <SectionHeading
          eyebrow="06 / Developer activity"
          title={t("GitHub contribution activity")}
          titleId="github-title"
          description={t(
            "My GitHub contribution activity for this year.",
          )}
        />
        {githubConfig.profileUrl ? (
          <a
            className="button button-primary github-profile-button"
            href={githubConfig.profileUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${githubConfig.displayName ?? githubConfig.username} GitHub profile`}
          >
            {t("Visit GitHub profile")}
            <GitHubIcon />
          </a>
        ) : (
          <span className="github-placeholder-note">
            {t("GitHub profile link placeholder")}
          </span>
        )}
      </div>

      <div
        className="github-activity-panel"
        aria-label={t("GitHub contribution activity")}
      >
        <div className="activity-panel-header">
          <span className="activity-status">
            {loadError
              ? t("Unavailable")
              : contributions.length
                ? t("connected")
                : t("Loading")}
          </span>
        </div>
        {loadError ? (
          <p className="activity-placeholder">
            {t("GitHub contributions could not be loaded.")}
          </p>
        ) : contributions.length ? (
          <div className="contribution-calendar">
            <div className="activity-chart-body">
              <div className="activity-weekday-labels" aria-hidden="true">
                <span />
                <span>{t("Mon")}</span>
                <span />
                <span>{t("Wed")}</span>
                <span />
                <span>{t("Fri")}</span>
                <span />
              </div>
              <div
                className="activity-calendar-scroll"
                role="region"
                aria-label={t("Scrollable contribution calendar")}
                tabIndex={0}
              >
                <div className="activity-calendar-content">
                  <div className="activity-month-labels" aria-hidden="true">
                    {monthLabels.map(({ label, week }) => (
                      <span key={label} style={{ gridColumnStart: week }}>
                        {label}
                      </span>
                    ))}
                  </div>
                  <div
                    className="activity-grid"
                    role="img"
                    aria-label={t("GitHub contributions for this year")}
                  >
                    {calendarDays.map((contribution, index) =>
                      contribution ? (
                        <span
                          className={`activity-cell activity-level-${contribution.level}`}
                          key={contribution.date}
                          title={`${contribution.date}: ${contribution.count}`}
                        />
                      ) : (
                        <span
                          className="activity-cell activity-cell-empty"
                          key={`empty-${index}`}
                        />
                      ),
                    )}
                  </div>
                </div>
              </div>
            </div>
            <div className="activity-calendar-footer">
              <div className="activity-legend" aria-label={t("Less to more")}>
                <span>{t("Less")}</span>
                {Array.from({ length: 5 }, (_, level) => (
                  <span
                    className={`activity-cell activity-level-${level}`}
                    key={level}
                  />
                ))}
                <span>{t("More")}</span>
              </div>
            </div>
          </div>
        ) : (
          <p className="activity-placeholder">{t("Loading contributions...")}</p>
        )}
      </div>
    </section>
  );
}

export default GitHub;
