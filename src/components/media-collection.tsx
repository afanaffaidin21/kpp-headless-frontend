import styles from "./media-collection.module.css";

interface MediaItem {
  src: string;
  alt: string;
}

interface MediaCollectionProps {
  items: MediaItem[];
}

export function MediaCollection({ items }: MediaCollectionProps) {
  return (
    <ul className={styles.list}>
      {items.map((item, index) => (
        <li key={`${item.src}-${index}`} className={styles.item}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.src}
            alt={item.alt}
            loading="lazy"
            className={styles.image}
          />
        </li>
      ))}
    </ul>
  );
}
