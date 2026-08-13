export type SemanticBlock =
  | { type: "heading"; level: number; text: string }
  | { type: "paragraph"; text: string }
  | { type: "image"; src: string; alt: string; caption?: string }
  | { type: "cta"; label: string; href: string }
  | { type: "stat"; value: string; suffix?: string; label?: string }
  | { type: "quote"; text: string; author?: string }
  | { type: "faq"; items: { question: string; answer: string }[] }
  | { type: "embed"; src: string; title?: string }
  | { type: "mediaCollection"; items: { src: string; alt: string }[] };

export interface SemanticPage {
  id: number;
  slug: string;
  title: string;
  excerpt: string | null;
  status: "complete" | "blocked";
  blocks: SemanticBlock[];
}

export interface SemanticNavItem {
  label: string;
  href: string;
  order: number;
}
