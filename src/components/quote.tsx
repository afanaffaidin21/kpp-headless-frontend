import styles from "./quote.module.css";

interface QuoteProps {
  text: string;
  author?: string;
}

export function Quote({ text, author }: QuoteProps) {
  return (
    <figure className={styles.quote}>
      <blockquote className={`type-h3 ${styles.text}`}>{text}</blockquote>
      {author ? (
        <figcaption className={styles.author}>
          <span className={styles.authorName}>{author}</span>
        </figcaption>
      ) : null}
    </figure>
  );
}
