import "server-only";

import type {
  WordPressMedia,
  WordPressNavigation,
  WordPressPage,
} from "@/lib/wordpress/types";

const WP_API_BASE_URL = (process.env.WP_API_BASE_URL ?? "https://karyapratamapackaging.com").replace(/\/+$/, "");

const REVALIDATE_SECONDS = 300;

export class WordPressApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = "WordPressApiError";
  }
}

async function wpFetch<T>(path: string, params: Record<string, string | number> = {}): Promise<T> {
  const url = new URL(`${WP_API_BASE_URL}/wp-json/wp/v2/${path}`);
  url.searchParams.set("per_page", "100");
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, String(value));
  }

  const response = await fetch(url, {
    headers: { Accept: "application/json" },
    next: { revalidate: REVALIDATE_SECONDS },
  });

  if (!response.ok) {
    throw new WordPressApiError(
      response.status,
      `WordPress REST API ${response.status}: ${url.pathname}${url.search}`,
    );
  }

  return (await response.json()) as T;
}

export async function fetchPages(): Promise<WordPressPage[]> {
  return wpFetch<WordPressPage[]>("pages");
}

export async function fetchPageBySlug(slug: string): Promise<WordPressPage | null> {
  const pages = await wpFetch<WordPressPage[]>("pages", { slug, per_page: "1" });
  return pages[0] ?? null;
}

export async function fetchMedia(): Promise<WordPressMedia[]> {
  return wpFetch<WordPressMedia[]>("media");
}

export async function fetchNavigation(): Promise<WordPressNavigation[]> {
  return wpFetch<WordPressNavigation[]>("navigation");
}
