import styles from "./section-heading.module.css";

interface SectionHeadingProps {
  title: string;
  eyebrow?: string;
  lead?: string;
  level?: 2 | 3;
  align?: "left" | "left-asymmetric";
}

export function SectionHeading({
  title,
  eyebrow,
  lead,
  level = 2,
  align = "left-asymmetric",
}: SectionHeadingProps) {
  const Tag = `h${level}` as "h2" | "h3";

  return (
    <header className={`${styles.heading} ${styles[align]}`}>
      {eyebrow ? <p className={`type-label ${styles.eyebrow}`}>{eyebrow}</p> : null}
      <Tag className={level === 2 ? "type-h2" : "type-h3"}>{title}</Tag>
      {lead ? <p className={`type-body-large ${styles.lead}`}>{lead}</p> : null}
    </header>
  );
}
