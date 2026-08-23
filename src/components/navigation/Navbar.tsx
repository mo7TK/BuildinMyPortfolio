import { useEffect, useState } from "react";
import CVButtons from "../ui/CVButtons";
import IconButton from "../ui/IconButton";
import { useLanguage } from "../../context/LanguageContext";
import type { CVConfig } from "../../types/portfolio";
import type { NavigationItem } from "../../types/portfolio";

interface NavbarProps {
  items: NavigationItem[];
  cvConfig: CVConfig;
}

function Navbar({ items, cvConfig }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("top");
  const [isLightTheme, setIsLightTheme] = useState(() => {
    return window.localStorage.getItem("portfolio-theme") === "light";
  });
  const { language, setLanguage } = useLanguage();

  useEffect(() => {
    document.documentElement.dataset.theme = isLightTheme ? "light" : "dark";
    window.localStorage.setItem(
      "portfolio-theme",
      isLightTheme ? "light" : "dark",
    );
  }, [isLightTheme]);

  useEffect(() => {
    let frame = 0;

    const updateScrollState = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setIsScrolled(window.scrollY > 16));
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateScrollState);
    };
  }, []);

  useEffect(() => {
    const sections = items
      .filter((item) => item.href !== "#top")
      .map((item) => document.querySelector(item.href))
      .filter(
        (section): section is HTMLElement => section instanceof HTMLElement,
      );

    if (sections.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (first, second) =>
              second.intersectionRatio - first.intersectionRatio,
          )[0];

        if (visibleSection) setActiveSection(visibleSection.target.id);
      },
      { rootMargin: "-25% 0px -60%", threshold: [0, 0.25, 0.5, 1] },
    );

    sections.forEach((section) => observer.observe(section));

    const updateHomeState = () => {
      if (window.scrollY < 80) setActiveSection("top");
    };

    window.addEventListener("scroll", updateHomeState, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateHomeState);
    };
  }, [items]);

  useEffect(() => {
    const closeMenuOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };

    const closeMenuOnDesktop = () => {
      if (window.innerWidth > 760) setIsMenuOpen(false);
    };

    document.addEventListener("keydown", closeMenuOnEscape);
    window.addEventListener("resize", closeMenuOnDesktop);

    return () => {
      document.removeEventListener("keydown", closeMenuOnEscape);
      window.removeEventListener("resize", closeMenuOnDesktop);
    };
  }, []);

  const handleNavigation = () => setIsMenuOpen(false);
  const translatedLabels: Record<string, string> = {
    Home: language === "fr" ? "Accueil" : "Home",
    About: language === "fr" ? "À propos" : "About",
    Skills: language === "fr" ? "Compétences" : "Skills",
    Projects: language === "fr" ? "Projets" : "Projects",
    Experience: language === "fr" ? "Expérience" : "Experience",
    GitHub: "GitHub",
    CV: "CV",
    Contact: "Contact",
  };

  return (
    <header className={`site-header ${isScrolled ? "is-scrolled" : ""}`}>
      <a className="brand" href="#top" aria-label="Back to the top">
        <span className="brand-mark" aria-hidden="true">
          &lt;FD /&gt;
        </span>
        <span>Mohammed El Mimoune</span>
      </a>

      <button
        className="menu-toggle"
        type="button"
        aria-expanded={isMenuOpen}
        aria-controls="primary-navigation"
        aria-label={
          isMenuOpen ? "Close navigation menu" : "Open navigation menu"
        }
        onClick={() => setIsMenuOpen((open) => !open)}
      >
        <span aria-hidden="true" />
        <span aria-hidden="true" />
        <span aria-hidden="true" />
      </button>

      <nav
        id="primary-navigation"
        className={`primary-navigation ${isMenuOpen ? "is-open" : ""}`}
        aria-label="Main navigation"
      >
        <ul className="nav-list">
          {items.map((item) => {
            const sectionId = item.href.slice(1);

            return (
              <li key={item.href}>
                <a
                  className={activeSection === sectionId ? "is-active" : ""}
                  href={item.href}
                  aria-current={
                    activeSection === sectionId ? "location" : undefined
                  }
                  onClick={handleNavigation}
                >
                  {translatedLabels[item.label] ?? item.label}
                </a>
              </li>
            );
          })}
          <li className="nav-cv-item">
            <CVButtons
              config={cvConfig}
              showDownload={false}
              className="nav-cv"
            />
          </li>
          <li className="theme-toggle-item">
            <IconButton
              className="theme-toggle"
              label={
                isLightTheme ? "Switch to dark theme" : "Switch to light theme"
              }
              type="button"
              onClick={() => setIsLightTheme((lightTheme) => !lightTheme)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                {isLightTheme ? (
                  <path d="M20 15.2A8 8 0 0 1 8.8 4 8.5 8.5 0 1 0 20 15.2Z" />
                ) : (
                  <>
                    <circle cx="12" cy="12" r="3.5" />
                    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                  </>
                )}
              </svg>
            </IconButton>
          </li>
          <li className="language-toggle-item">
            <button
              className="language-toggle"
              type="button"
              aria-label={
                language === "en" ? "Passer au français" : "Switch to English"
              }
              onClick={() => setLanguage(language === "en" ? "fr" : "en")}
            >
              <span className={language === "en" ? "is-current" : ""}>EN</span>
              <span aria-hidden="true">/</span>
              <span className={language === "fr" ? "is-current" : ""}>FR</span>
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
