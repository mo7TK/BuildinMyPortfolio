import type { AnchorHTMLAttributes } from "react";

interface TextLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  arrow?: boolean;
}

function TextLink({
  children,
  className = "",
  arrow = false,
  ...props
}: TextLinkProps) {
  return (
    <a className={`text-link ${className}`} {...props}>
      {children}
      {arrow ? <span aria-hidden="true">&nbsp;↗</span> : null}
    </a>
  );
}

export default TextLink;
