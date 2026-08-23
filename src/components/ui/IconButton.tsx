import type { ButtonHTMLAttributes } from "react";

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
}

function IconButton({ label, className = "", ...props }: IconButtonProps) {
  return (
    <button
      className={`icon-button ${className}`}
      aria-label={label}
      {...props}
    />
  );
}

export default IconButton;
