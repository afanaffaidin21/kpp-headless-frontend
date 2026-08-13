import type { ReactNode } from "react";

import styles from "./container.module.css";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "header" | "footer";
  ariaLabel?: string;
}

export function Container({ children, className = "", as = "div", ariaLabel }: ContainerProps) {
  const Tag = as;
  return (
    <Tag className={`${styles.container} ${className}`} aria-label={ariaLabel}>
      {children}
    </Tag>
  );
}
