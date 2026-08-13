import { parse, type HTMLElement } from "node-html-parser";

import type { SemanticBlock, SemanticPage } from "./types";

const WIDGET_SELECTOR = "[data-widget_type]";

function normalizeText(value: string | null | undefined): string {
  return (value ?? "").replace(/\s+/g, " ").trim();
}

function absoluteUrl(href: string, baseUrl: string | undefined): string {
  if (!baseUrl || /^[a-z][a-z0-9+.-]*:/i.test(href)) {
    return href;
  }
  try {
    return new URL(href, baseUrl).toString();
  } catch {
    return href;
  }
}

function headingBlocks(element: HTMLElement): SemanticBlock[] {
  const title = element.querySelector(".elementor-heading-title");
  if (!title) return [];
  const level = Number(/^h([1-6])$/i.exec(title.tagName)?.[1] ?? 0);
  const text = normalizeText(title.text);
  if (!text) return [];
  if (level >= 1 && level <= 6) return [{ type: "heading", level, text }];
  return [{ type: "paragraph", text }];
}

function textEditorBlocks(element: HTMLElement): SemanticBlock[] {
  const editor = element.querySelector(".elementor-text-editor");
  const text = normalizeText(editor?.text);
  return text ? [{ type: "paragraph", text }] : [];
}

function buttonBlocks(element: HTMLElement): SemanticBlock[] {
  const anchor = element.querySelector("a.elementor-button");
  const href = anchor?.getAttribute("href");
  const label = normalizeText(anchor?.text);
  if (!href || !label) return [];
  return [{ type: "cta", label, href }];
}

function imageBlocks(element: HTMLElement): SemanticBlock[] {
  const img = element.querySelector("img");
  if (!img) return [];
  const src = absoluteUrl(img.getAttribute("src") ?? "", undefined);
  const figure = img.closest("figure");
  const caption = normalizeText(figure?.querySelector("figcaption")?.text);
  const block: SemanticBlock = {
    type: "image",
    src,
    alt: img.getAttribute("alt") ?? "",
  };
  if (caption) {
    (block as Extract<SemanticBlock, { type: "image" }>).caption = caption;
  }
  return [block];
}

function imageBoxBlocks(element: HTMLElement): SemanticBlock[] {
  const title = element.querySelector(".elementor-image-box-title");
  const description = element.querySelector(".elementor-image-box-description");
  const blocks: SemanticBlock[] = [];
  const titleText = normalizeText(title?.text);
  if (title && titleText) {
    const level = Number(/^h([1-6])$/i.exec(title.tagName)?.[1] ?? 0);
    if (level >= 1 && level <= 6) {
      blocks.push({ type: "heading", level, text: titleText });
    }
  }
  const descriptionText = normalizeText(description?.text);
  if (descriptionText) {
    blocks.push({ type: "paragraph", text: descriptionText });
  }
  return blocks;
}

function counterBlocks(element: HTMLElement): SemanticBlock[] {
  const number = element.querySelector(".elementor-counter-number");
  const suffix = element.querySelector(".elementor-counter-number-suffix");
  const title = element.querySelector(".elementor-counter-title");
  const value = normalizeText(number?.getAttribute("data-to-value") ?? number?.text);
  if (!value) return [];
  return [
    {
      type: "stat",
      value,
      ...(suffix ? { suffix: normalizeText(suffix.text) } : {}),
      ...(title ? { label: normalizeText(title.text) } : {}),
    },
  ];
}

function testimonialBlocks(element: HTMLElement): SemanticBlock[] {
  const content = element.querySelector(".elementor-testimonial-content");
  const name = element.querySelector(".elementor-testimonial-name");
  const text = normalizeText(content?.text);
  if (!text) return [];
  return [
    {
      type: "quote",
      text,
      ...(name ? { author: normalizeText(name.text) } : {}),
    },
  ];
}

function accordionBlocks(element: HTMLElement): SemanticBlock[] {
  const items = element.querySelectorAll("details.e-n-accordion-item");
  if (items.length === 0) return [];
  const parsed = items
    .map((item) => {
      const questionEl = item.querySelector(".e-n-accordion-item-title-text");
      const question = normalizeText(questionEl?.text);
      const answer = normalizeText(item.text.replace(questionEl?.text ?? "", ""));
      return { question, answer };
    })
    .filter((item) => item.question && item.answer);
  return parsed.length > 0 ? [{ type: "faq", items: parsed }] : [];
}

function carouselBlocks(element: HTMLElement): SemanticBlock[] {
  const images = element.querySelectorAll(".swiper-slide img");
  const items = images
    .map((img) => ({
      src: absoluteUrl(img.getAttribute("src") ?? "", undefined),
      alt: img.getAttribute("alt") ?? "",
    }))
    .filter((item) => item.src);
  return items.length > 0 ? [{ type: "mediaCollection", items }] : [];
}

function mapsBlocks(element: HTMLElement): SemanticBlock[] {
  const frame = element.querySelector("iframe");
  const src = frame?.getAttribute("src");
  if (!src) return [];
  return [
    {
      type: "embed",
      src,
      ...(frame?.getAttribute("title") ? { title: frame.getAttribute("title")! } : {}),
    },
  ];
}

function fallbackBlocks(element: HTMLElement): SemanticBlock[] {
  const blocks: SemanticBlock[] = [];
  for (const node of element.querySelectorAll("h1,h2,h3,h4,h5,h6,p,img")) {
    const tag = node.tagName.toLowerCase();
    if (tag === "img") {
      const src = node.getAttribute("src");
      if (src) {
        blocks.push({ type: "image", src: absoluteUrl(src, undefined), alt: node.getAttribute("alt") ?? "" });
      }
    } else if (tag.startsWith("h")) {
      const text = normalizeText(node.text);
      if (text) blocks.push({ type: "heading", level: Number(tag[1]), text });
    } else {
      const text = normalizeText(node.text);
      if (text) blocks.push({ type: "paragraph", text });
    }
  }
  return blocks;
}

const WIDGET_HANDLERS: Record<string, (element: HTMLElement) => SemanticBlock[]> = {
  heading: headingBlocks,
  "text-editor": textEditorBlocks,
  button: buttonBlocks,
  image: imageBlocks,
  "image-box": imageBoxBlocks,
  counter: counterBlocks,
  testimonial: testimonialBlocks,
  "nested-accordion": accordionBlocks,
  accordion: accordionBlocks,
  "image-carousel": carouselBlocks,
  google_maps: mapsBlocks,
};

export function transformPageHtml(html: string): SemanticBlock[] {
  const root = parse(html);
  const blocks: SemanticBlock[] = [];
  const handledContainers = new Set<HTMLElement>();

  for (const widget of root.querySelectorAll(WIDGET_SELECTOR)) {
    const widgetType = widget.getAttribute("data-widget_type") ?? "";
    const detailsAncestor = widget.closest("details");
    if (detailsAncestor && handledContainers.has(detailsAncestor)) continue;

    const handler = WIDGET_HANDLERS[widgetType.split(".")[0]];
    const next = handler ? handler(widget) : fallbackBlocks(widget);
    if (next.length > 0) {
      blocks.push(...next);
      if (widgetType.includes("accordion")) {
        for (const item of widget.querySelectorAll("details")) {
          handledContainers.add(item);
        }
      }
    }
  }

  return blocks;
}

export interface SemanticPageInput {
  id: number;
  slug: string;
  title: string;
  excerpt: string | null;
  contentHtml: string | null;
}

export function buildSemanticPage(input: SemanticPageInput): SemanticPage {
  const blocks = input.contentHtml ? transformPageHtml(input.contentHtml) : [];
  return {
    id: input.id,
    slug: input.slug,
    title: input.title,
    excerpt: input.excerpt,
    status: input.contentHtml ? "complete" : "blocked",
    blocks,
  };
}
