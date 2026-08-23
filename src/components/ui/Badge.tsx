import type { PropsWithChildren } from "react";

interface BadgeProps extends PropsWithChildren {
  tone?: "accent" | "neutral";
}

function Badge({ children, tone = "neutral" }: BadgeProps) {
  return <span className={`badge badge-${tone}`}>{children}</span>;
}

export default Badge;
