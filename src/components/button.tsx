import type { ReactNode } from "react";

import styles from "./button.module.css";

export type ButtonVariant = "primary" | "secondary" | "ghost";

interface ButtonProps {
  children: ReactNode;
  href?: string | null;
  variant?: ButtonVariant;
  className?: string;
  external?: boolean;
}

export function Button({ children, href, variant = "primary", className = "", external }: ButtonProps) {
  const classNames = [styles.button, styles[variant], className].filter(Boolean).join(" ");

  if (!href) {
    return (
      <button type="button" className={classNames}>
        {children}
      </button>
    );
  }

  const externalProps = external
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <a href={href} className={classNames} {...externalProps}>
      {children}
    </a>
  );
}
