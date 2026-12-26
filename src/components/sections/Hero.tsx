import { useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import profilePhoto from "../../assets/profile/profile-photo.jpg";
import pixelGlasses from "../../assets/icons/pixel-glasses.png";
import { contactConfig, socialLinks } from "../../data/data-portfolio";
import CopyEmailButton from "../ui/CopyEmailButton";
import { useLanguage } from "../../context/LanguageContext";

function SocialIcon({ name }: { name?: string }) {
  if (name === "email") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 5.5h18v13H3z" />
        <path d="m3 6 9 7 9-7" />
      </svg>
    );
  }

  if (name === "linkedin") {
    return (
      <FaLinkedin
        aria-hidden="true"
        focusable="false"
        style={{ fill: "currentColor", stroke: "none" }}
      />
    );
  }

  if (name === "github") {
    return (
      <FaGithub
        aria-hidden="true"
        focusable="false"
        style={{ fill: "currentColor", stroke: "none" }}
      />
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M9 19c-4 1.2-4-2-5-2m10 4v-3.5c0-1 .1-1.4-.5-2 1.7-.2 3.5-.8 3.5-4a3.1 3.1 0 0 0-.8-2.2A2.9 2.9 0 0 0 16.1 7S15.5 6.2 13 7c-1.3-.4-2.7-.4-4 0-2.5-.8-3.1 0-3.1 0A2.9 2.9 0 0 0 5 9.5a3.1 3.1 0 0 0-.8 2.2c0 3.2 1.8 3.8 3.5 4-.6.6-.6 1.2-.5 2V21" />
    </svg>
  );
}

function DeveloperVisual() {
  return (
    <div
      className="developer-visual"
      aria-label="Interactive developer workspace visual"
    >
      <div className="visual-orbit visual-orbit-one" />
      <div className="visual-orbit visual-orbit-two" />
      <div className="terminal-window">
        <div className="terminal-bar">
          <span className="terminal-dot" />
          <span className="terminal-dot" />
          <span className="terminal-dot" />
          <span className="terminal-title">portfolio / system</span>
        </div>
        <div className="terminal-body" aria-hidden="true">
          <p>
            <span className="terminal-prompt">$</span> build meaningful products
          </p>
          <p className="terminal-muted">connecting ideas...</p>
          <p>
            <span className="terminal-prompt">&gt;</span>{" "}
            <span className="terminal-highlight">interface</span> +{" "}
            <span className="terminal-highlight">systems</span>
          </p>
          <p className="terminal-muted">
            status: <span className="terminal-success">ready</span>
          </p>
        </div>
        <div className="architecture-nodes" aria-hidden="true">
          <span className="architecture-node node-one">UI</span>
          <span className="architecture-node node-two">API</span>
          <span className="architecture-node node-three">DB</span>
          <span className="architecture-line line-one" />
          <span className="architecture-line line-two" />
        </div>
      </div>
    </div>
  );
}

function Hero() {
  const { t } = useLanguage();
  const [showGlasses, setShowGlasses] = useState(false);

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow hero-eyebrow">
          {t("Available to build what's next")}
        </p>
        <h1 id="hero-title">Mohammed Trad Khodja</h1>
        <p className="hero-role">{t("Full-Stack Developer")}</p>
        <p className="hero-description">
          {t(
            "I build modern web applications and software solutions with thoughtful interfaces and dependable foundations.",
          )}
        </p>

        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            {t("View Projects")}
          </a>
          <a className="button button-secondary" href="#cv">
            {t("View CV")}
          </a>
        </div>

        <div className="hero-socials" aria-label="Social links">
          <span className="social-label">{t("Find me on")}</span>
          {socialLinks.map((link) =>
            link.label === "Email" ? (
              <CopyEmailButton
                key={link.label}
                email={contactConfig.email}
                className="social-link"
                icon={<SocialIcon name={link.icon} />}
              />
            ) : link.href ? (
              <a
                className="social-link"
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                aria-label={link.label}
              >
                <SocialIcon name={link.icon} />
                <span>{link.label}</span>
              </a>
            ) : (
              <span
                className="social-link social-link-placeholder"
                key={link.label}
                aria-label={`${link.label} link placeholder`}
              >
                <SocialIcon name={link.icon} />
                <span>{link.label}</span>
              </span>
            ),
          )}
        </div>
      </div>

      <div className="hero-visual-column">
        <div className="profile-frame">
          <button
            type="button"
            className="profile-image-toggle"
            onClick={() => setShowGlasses((current) => !current)}
            aria-label={showGlasses ? "Remove glasses" : "Add glasses"}
            aria-pressed={showGlasses}
          >
            <img
              src={profilePhoto}
              alt="Portrait of Mohammed Trad Khodja"
            />
            {showGlasses ? (
              <img
                className="glasses-overlay"
                src={pixelGlasses}
                alt=""
                aria-hidden="true"
              />
            ) : null}
          </button>
          <span className="profile-status">
            <span /> Open to possibilities
          </span>
        </div>
        <p className="profile-hint">{t("Tap me for a style upgrade")}</p>
        <DeveloperVisual />
      </div>
    </section>
  );
}

export default Hero;
