import type { PropsWithChildren } from "react";

interface CardProps extends PropsWithChildren {
  className?: string;
}

function Card({ children, className = "" }: CardProps) {
  return <article className={`card ${className}`}>{children}</article>;
}

export default Card;
