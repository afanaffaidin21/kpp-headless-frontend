"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Button } from "@/components/button";
import styles from "./site-header.module.css";
import { homeFirst, parseNavigation, withoutPaths } from "@/lib/content/navigation";
import type { SemanticNavItem } from "@/lib/content/types";
import { requestQuoteHref, siteConfig } from "@/lib/site-config";
import type { WordPressNavigation } from "@/lib/wordpress/types";

function toPath(href: string): string {
  try {
    return new URL(href).pathname;
  } catch {
    return href;
  }
}

export function SiteHeader({ navigation }: { navigation: WordPressNavigation | null }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const items: SemanticNavItem[] = navigation
    ? homeFirst(withoutPaths(parseNavigation(navigation.content.rendered), ["/sample-page/"]))
    : [];

  const quoteHref = requestQuoteHref();

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand} onClick={() => setOpen(false)}>
          <span className={styles.brandTick} aria-hidden="true" />
          {siteConfig.brandName}
        </Link>

        <nav className={`${styles.nav} ${open ? styles.navOpen : ""}`} aria-label="Main navigation">
          <ul className={styles.navList}>
            {items.map((item) => {
              const path = toPath(item.href);
              const isActive = pathname === path || (path !== "/" && pathname.startsWith(path));
              return (
                <li key={item.href}>
                  <Link
                    href={path}
                    className={isActive ? `${styles.navLink} ${styles.navLinkActive}` : styles.navLink}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className={styles.navCta}>
            <Button href={quoteHref} variant="primary">
              {siteConfig.requestQuote.label}
            </Button>
          </div>
        </nav>

        <button
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="site-navigation"
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={styles.toggleBar} />
          <span className={styles.toggleBar} />
          <span className={styles.toggleBar} />
        </button>
      </div>
    </header>
  );
}
