import Link from "next/link";

import { Container } from "@/components/container";
import styles from "./site-footer.module.css";
import { homeFirst, parseNavigation, withoutPaths } from "@/lib/content/navigation";
import { siteConfig } from "@/lib/site-config";
import type { WordPressNavigation } from "@/lib/wordpress/types";

export function SiteFooter({ navigation }: { navigation: WordPressNavigation | null }) {
  const items = navigation
    ? homeFirst(withoutPaths(parseNavigation(navigation.content.rendered), ["/sample-page/"]))
    : [];

  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.grid}>
          <div className={styles.identity}>
            <p className={`${styles.brand} type-h3`}>{siteConfig.brandName}</p>
          </div>
          <nav aria-label="Footer navigation">
            <ul className={styles.navList}>
              {items.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={styles.navLink}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className={`type-caption ${styles.legal}`}>
          © {new Date().getFullYear()} {siteConfig.brandName}
        </p>
      </Container>
    </footer>
  );
}
