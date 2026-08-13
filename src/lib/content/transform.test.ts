import { readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import assert from "node:assert/strict";

import { buildSemanticPage, transformPageHtml } from "./transform.ts";
import type { SemanticBlock } from "./types.ts";
import { homeFirst, parseNavigation, withoutPaths } from "./navigation.ts";

function fixture(name: string): string {
  return readFileSync(join(import.meta.dirname, "__fixtures__", name), "utf8");
}

test("home hero: heading, paragraph and CTA blocks", () => {
  const blocks = transformPageHtml(fixture("home-hero.html"));
  assert.equal(blocks.length, 3);
  assert.deepEqual(blocks[0], { type: "heading", level: 1, text: "Kemasan Plastik Berkualitas untuk Kosmetik & Farmasi" });
  assert.equal(blocks[1].type, "paragraph");
  assert.equal((blocks[1] as { text: string }).text.length > 40, true);
  assert.equal(blocks[2].type, "cta");
  const cta = blocks[2] as Extract<typeof blocks[2], { type: "cta" }>;
  assert.equal(cta.label.length > 0, true);
  assert.match(cta.href, /^https:\/\//);
});

test("home impact: counter widgets become stat blocks with value/suffix/label", () => {
  const blocks = transformPageHtml(fixture("home-impact.html"));
  assert.equal(blocks.length, 2);
  assert.deepEqual(blocks[0], {
    type: "stat",
    value: "100",
    suffix: "%",
    label: "Kualitas Terbaik",
  });
});

test("services: image-box becomes heading + paragraph, image widget becomes image block", () => {
  const blocks = transformPageHtml(fixture("services.html"));
  assert.equal(blocks.length, 4);
  assert.equal(blocks[0].type, "heading");
  assert.equal((blocks[0] as { level: number }).level, 1);
  assert.equal((blocks[0] as { text: string }).text, "Services");
  assert.equal(blocks[1].type, "paragraph");
  assert.match((blocks[1] as { text: string }).text, /KARYA PRATAMA PACKAGING memastikan/);
  assert.equal(blocks[2].type, "image");
  const image = blocks[2] as Extract<typeof blocks[2], { type: "image" }>;
  assert.match(image.src, /^https:\/\/karyapratamapackaging\.com\/wp-content\/uploads\//);
  assert.equal(blocks[3].type, "cta");
});

test("contact: n-accordion becomes faq block with questions and answers", () => {
  const blocks = transformPageHtml(fixture("contact-faq.html"));
  const faq = blocks.find((block) => block.type === "faq") as Extract<SemanticBlock, { type: "faq" }> | undefined;
  assert.ok(faq, "expected a faq block");
  assert.equal(faq.items.length, 4);
  assert.match(faq.items[0].question, /Apa saja jenis kemasan yang disediakan/);
  assert.equal(faq.items[0].answer.length > 10, true);
});

test("contact: google maps widget becomes embed block", () => {
  const blocks = transformPageHtml(fixture("contact-map.html"));
  assert.equal(blocks.length, 1);
  assert.equal(blocks[0].type, "embed");
  const embed = blocks[0] as Extract<SemanticBlock, { type: "embed" }>;
  assert.match(embed.src, /^https:\/\/maps\.google\.com/);
  assert.match(embed.title ?? "", /Sidoarjo/);
});

test("home logos: image carousel becomes mediaCollection", () => {
  const blocks = transformPageHtml(fixture("home-logos.html"));
  const collection = blocks.find((block) => block.type === "mediaCollection") as
    | Extract<SemanticBlock, { type: "mediaCollection" }>
    | undefined;
  assert.ok(collection, "expected a mediaCollection block");
  assert.equal(collection.items.length > 2, true);
  assert.match(collection.items[0].src, /client-logo-skip/);
});

test("home testimonial: becomes quote block with author", () => {
  const blocks = transformPageHtml(fixture("home-testimonial.html"));
  assert.equal(blocks[0].type, "quote");
  const quote = blocks[0] as Extract<SemanticBlock, { type: "quote" }>;
  assert.equal(quote.text.length > 20, true);
});

test("whitespace and HTML entities are normalized", () => {
  const blocks = transformPageHtml(
    '<div class="elementor-widget" data-widget_type="heading.default"><div class="elementor-widget-container"><h2 class="elementor-heading-title">  Produk &amp;   Layanan\n\n\nBaru </h2></div></div>',
  );
  assert.deepEqual(blocks[0], { type: "heading", level: 2, text: "Produk & Layanan Baru" });
});

test("unknown widget falls back to generic semantic extraction", () => {
  const blocks = transformPageHtml(
    '<div class="elementor-widget" data-widget_type="future-widget.default"><div class="elementor-widget-container"><h3>Judul Baru</h3><p>Deskripsi baru.</p></div></div>',
  );
  assert.deepEqual(blocks, [
    { type: "heading", level: 3, text: "Judul Baru" },
    { type: "paragraph", text: "Deskripsi baru." },
  ]);
});

test("empty widget container produces no blocks", () => {
  const blocks = transformPageHtml(
    '<div class="elementor-widget" data-widget_type="heading.default"><div class="elementor-widget-container"><div class="elementor-heading-title">   </div></div></div>',
  );
  assert.deepEqual(blocks, []);
});

test("blocked page (596) is represented without fabricated content", () => {
  const page = buildSemanticPage({
    id: 596,
    slug: "industries",
    title: "Proyek",
    excerpt: "Daftar Proyek Klien Kami",
    contentHtml: null,
  });
  assert.equal(page.status, "blocked");
  assert.deepEqual(page.blocks, []);
  assert.equal(page.title, "Proyek");
  assert.equal(page.excerpt, "Daftar Proyek Klien Kami");
});

test("complete page keeps semantic blocks", () => {
  const page = buildSemanticPage({
    id: 600,
    slug: "home",
    title: "Home",
    excerpt: null,
    contentHtml: fixture("home-hero.html"),
  });
  assert.equal(page.status, "complete");
  assert.equal(page.blocks.length, 3);
});

test("wp_navigation content parses to ordered nav items", () => {
  const items = parseNavigation(
    '<ul class="wp-block-page-list"><li><a href="https://karyapratamapackaging.com/about-us/">About Us</a></li><li><a href="https://karyapratamapackaging.com/contact/">Contact</a></li><li class="menu-item-home"><a href="https://karyapratamapackaging.com/">Home</a></li></ul>',
  );
  assert.deepEqual(items, [
    { label: "About Us", href: "https://karyapratamapackaging.com/about-us/", order: 0 },
    { label: "Contact", href: "https://karyapratamapackaging.com/contact/", order: 1 },
    { label: "Home", href: "https://karyapratamapackaging.com/", order: 2 },
  ]);
});

test("empty navigation renders no items", () => {
  assert.deepEqual(parseNavigation(""), []);
});

test("homeFirst moves the home item to the front, preserving the rest", () => {
  const items = parseNavigation(
    '<ul class="wp-block-page-list"><li><a href="https://karyapratamapackaging.com/about-us/">About Us</a></li><li><a href="https://karyapratamapackaging.com/">Home</a></li><li><a href="https://karyapratamapackaging.com/services/">Services</a></li></ul>',
  );
  const ordered = homeFirst(items);
  assert.deepEqual(
    ordered.map((item) => item.label),
    ["Home", "About Us", "Services"],
  );
  assert.deepEqual(
    ordered.map((item) => item.href),
    [
      "https://karyapratamapackaging.com/",
      "https://karyapratamapackaging.com/about-us/",
      "https://karyapratamapackaging.com/services/",
    ],
  );
});

test("homeFirst returns items unchanged when no home item exists", () => {
  const items = parseNavigation(
    '<ul class="wp-block-page-list"><li><a href="https://karyapratamapackaging.com/about-us/">About Us</a></li><li><a href="https://karyapratamapackaging.com/services/">Services</a></li></ul>',
  );
  assert.deepEqual(homeFirst(items), items);
});

test("withoutPaths removes excluded legacy items", () => {
  const items = parseNavigation(
    '<ul class="wp-block-page-list"><li><a href="https://karyapratamapackaging.com/about-us/">About Us</a></li><li><a href="https://karyapratamapackaging.com/sample-page/">Sample Page</a></li><li><a href="https://karyapratamapackaging.com/services/">Services</a></li></ul>',
  );
  const filtered = withoutPaths(items, ["/sample-page/"]);
  assert.deepEqual(
    filtered.map((item) => item.label),
    ["About Us", "Services"],
  );
});

test("withoutPaths keeps items unchanged when nothing is excluded", () => {
  const items = parseNavigation(
    '<ul class="wp-block-page-list"><li><a href="https://karyapratamapackaging.com/about-us/">About Us</a></li></ul>',
  );
  assert.deepEqual(withoutPaths(items, ["/sample-page/"]), items);
});
