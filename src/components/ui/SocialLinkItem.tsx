import { FaGithub, FaLinkedin } from "react-icons/fa6";
import type { SocialLink } from "../../types/types-portfolio";
import CopyEmailButton from "./CopyEmailButton";

interface SocialLinkItemProps {
  link: SocialLink;
}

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

function SocialLinkItem({ link }: SocialLinkItemProps) {
  if (link.href.startsWith("mailto:")) {
    return (
      <CopyEmailButton
        email={link.href.slice("mailto:".length)}
        className="social-link"
        icon={<SocialIcon name={link.icon} />}
      />
    );
  }

  if (!link.href) {
    return (
      <span
        className="social-link social-link-placeholder"
        aria-label={`${link.label} link placeholder`}
      >
        <SocialIcon name={link.icon} />
        <span>{link.label}</span>
      </span>
    );
  }

  return (
    <a
      className="social-link"
      href={link.href}
      target="_blank"
      rel="noreferrer"
      aria-label={link.label}
    >
      <SocialIcon name={link.icon} />
      <span>{link.label}</span>
    </a>
  );
}

export default SocialLinkItem;
