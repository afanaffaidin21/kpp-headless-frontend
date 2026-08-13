import Image from "next/image";

import styles from "./image-block.module.css";

interface ImageBlockProps {
  src: string;
  alt: string;
  ratio?: string;
  priority?: boolean;
}

export function ImageBlock({ src, alt, ratio = "4 / 5", priority = false }: ImageBlockProps) {
  const isSvg = src.toLowerCase().endsWith(".svg");

  if (isSvg) {
    return (
      <div className={styles.frame} style={{ aspectRatio: ratio }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} loading={priority ? "eager" : "lazy"} className={styles.img} />
      </div>
    );
  }

  return (
    <div className={styles.frame} style={{ aspectRatio: ratio }}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 45vw, 100vw"
        priority={priority}
        className={styles.img}
      />
    </div>
  );
}
