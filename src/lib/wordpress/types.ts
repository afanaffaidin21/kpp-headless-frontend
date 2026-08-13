export interface WordPressPage {
  id: number;
  slug: string;
  title: { rendered: string };
  content: { rendered: string };
  excerpt: { rendered: string };
  featured_media: number;
  meta: Record<string, unknown>;
}

export interface WordPressMedia {
  id: number;
  slug: string;
  mime_type: string;
  media_type: string;
  source_url: string;
  alt_text: string;
  media_details: { width?: number; height?: number } | null;
}

export interface WordPressNavigation {
  id: number;
  slug: string;
  content: { rendered: string };
}
