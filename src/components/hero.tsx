import { Container } from "@/components/container";
import { Button } from "@/components/button";
import styles from "./hero.module.css";
import { siteConfig } from "@/lib/site-config";

interface HeroProps {
  headline: string;
  subtext: string;
  cta?: { label: string; href: string };
}

export function Hero({ headline, subtext, cta }: HeroProps) {
  return (
    <section className={styles.hero}>
      <Container>
        <div className={styles.split}>
          <div className={styles.copy}>
            <h1 className={`type-display ${styles.headline}`}>{headline}</h1>
            <p className={`type-body-large ${styles.subtext}`}>{subtext}</p>
            {cta ? (
              <div className={styles.actions}>
                <Button href={cta.href} external>
                  {cta.label}
                </Button>
              </div>
            ) : null}
          </div>
          <div className={styles.visual} aria-hidden="true">
            <span className={styles.visualTick} />
            <span className={styles.visualFrame} />
            <span className={styles.visualWordmark}>{siteConfig.brandName}</span>
          </div>
        </div>
      </Container>
    </section>
  );
}
