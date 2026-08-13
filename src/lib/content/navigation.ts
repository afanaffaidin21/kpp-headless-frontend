import { parse } from "node-html-parser";

import type { SemanticNavItem } from "./types";

export function parseNavigation(renderedHtml: string): SemanticNavItem[] {
  const root = parse(renderedHtml);
  const items: SemanticNavItem[] = [];
  let order = 0;

  for (const anchor of root.querySelectorAll("li a")) {
    const href = anchor.getAttribute("href");
    const label = (anchor.text ?? "").replace(/\s+/g, " ").trim();
    if (!href || !label) continue;
    items.push({ label, href, order });
    order += 1;
  }

  return items;
}

export function homeFirst(items: SemanticNavItem[]): SemanticNavItem[] {
  const home = items.find((item) => {
    try {
      return new URL(item.href).pathname === "/";
    } catch {
      return item.href === "/";
    }
  });
  if (!home) return items;
  return [home, ...items.filter((item) => item !== home)];
}

export function withoutPaths(items: SemanticNavItem[], excludedPaths: string[]): SemanticNavItem[] {
  return items.filter((item) => {
    let path: string;
    try {
      path = new URL(item.href).pathname;
    } catch {
      path = item.href;
    }
    return !excludedPaths.includes(path);
  });
}
