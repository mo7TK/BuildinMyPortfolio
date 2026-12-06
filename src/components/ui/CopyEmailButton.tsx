import { useEffect, useRef, useState, type ReactNode } from "react";
import { useLanguage } from "../../context/LanguageContext";

interface CopyEmailButtonProps {
  email: string;
  className?: string;
  icon?: ReactNode;
}

function CopyEmailButton({
  email,
  className = "",
  icon,
}: CopyEmailButtonProps) {
  const { t } = useLanguage();
  const [isCopied, setIsCopied] = useState(false);
  const copyTimeoutRef = useRef<number | undefined>(undefined);

  useEffect(
    () => () => window.clearTimeout(copyTimeoutRef.current),
    [],
  );

  const copyEmail = async () => {
    if (!navigator.clipboard?.writeText) {
      console.error("Clipboard API is unavailable; the email was not copied.");
      return;
    }

    try {
      await navigator.clipboard.writeText(email);
    } catch (error) {
      console.error("Failed to copy the contact email.", error);
      return;
    }

    setIsCopied(true);
    window.clearTimeout(copyTimeoutRef.current);
    copyTimeoutRef.current = window.setTimeout(() => {
      setIsCopied(false);
      copyTimeoutRef.current = undefined;
    }, 2000);
  };

  return (
    <button
      className={`copy-email-button ${className}${isCopied ? " is-copied" : ""}`.trim()}
      type="button"
      onClick={copyEmail}
      aria-label={
        isCopied
          ? t("Copied")
          : `${t("Copy email address")}: ${email}`
      }
    >
      {icon}
      <span className="copy-email-value" aria-hidden="true">
        <span className="copy-email-label">{email}</span>
        <span className="copy-email-check">✓ {t("Copied")}</span>
      </span>
    </button>
  );
}

export default CopyEmailButton;
