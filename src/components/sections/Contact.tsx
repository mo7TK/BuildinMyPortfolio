import { useEffect, useRef, useState } from "react";
import { contactConfig } from "../../data/data-portfolio";
import type { SocialLink } from "../../types/types-portfolio";
import SocialLinkItem from "../ui/SocialLinkItem";
import SectionHeading from "../ui/SectionHeading";
import { useLanguage } from "../../context/LanguageContext";

function Contact() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const contactLinks: SocialLink[] = [
    {
      label: "Email",
      href: contactConfig.email ? `mailto:${contactConfig.email}` : "",
      icon: "email",
    },
    { label: "LinkedIn", href: contactConfig.linkedinUrl, icon: "linkedin" },
    { label: "GitHub", href: contactConfig.githubUrl, icon: "github" },
  ];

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
      className={`contact-section ${isVisible ? "is-visible" : ""}`}
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="contact-copy">
        <SectionHeading
          eyebrow="07 / Contact"
          title={t("Have an idea worth building?")}
          titleId="contact-title"
          description={t(
            "I am open to thoughtful conversations about software, digital products and the problems they can solve. Reach out through the channel that works best for you.",
          )}
        />
        <div className="contact-email-cta">
          <span className="contact-prompt">$</span>
          {contactConfig.email ? (
            <a href={`mailto:${contactConfig.email}`}>{contactConfig.email}</a>
          ) : (
            <span>{t("Email address placeholder")}</span>
          )}
        </div>
      </div>
      <div className="contact-panel" aria-label="Contact options">
        <div className="contact-panel-header">
          <span className="contact-pulse" /> contact_channels
        </div>
        <p className="contact-panel-copy">
          {t("Choose a channel to start the conversation.")}
        </p>
        <div className="contact-links">
          {contactLinks.map((link) => (
            <SocialLinkItem key={link.label} link={link} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Contact;
