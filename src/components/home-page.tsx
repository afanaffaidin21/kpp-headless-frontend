import { Button } from "@/components/button";
import { Container } from "@/components/container";
import { Hero } from "@/components/hero";
import { ImageBlock } from "@/components/image-block";
import { MediaCollection } from "@/components/media-collection";
import { Quote } from "@/components/quote";
import { SectionHeading } from "@/components/section-heading";
import { Stat } from "@/components/stat";
import type { SemanticBlock, SemanticPage } from "@/lib/content/types";
import styles from "./home-page.module.css";

const NUMERIC_HEADING = /^[\d.,+%\s-]+$/;

type Family = "hero" | "stats" | "rows" | "imageBand" | "grid" | "logos" | "cta" | "quotes";

interface ComposedSection {
  heading?: string;
  eyebrow?: string;
  lead?: string;
  blocks: SemanticBlock[];
  family: Family;
}

function isExternal(href: string): boolean {
  return /^https?:\/\//i.test(href);
}

function classify(blocks: SemanticBlock[], index: number, seenRows: boolean): [Family, boolean] {
  if (index === 0) return ["hero", seenRows];
  if (blocks.some((b) => b.type === "quote")) return ["quotes", seenRows];
  if (blocks.some((b) => b.type === "mediaCollection")) return ["logos", seenRows];
  if (blocks.some((b) => b.type === "image")) return ["imageBand", seenRows];
  if (blocks.some((b) => b.type === "stat")) return ["stats", seenRows];
  const subheadings = blocks.filter((b) => b.type === "heading" && b.level === 3).length;
  if (subheadings > 0) {
    return seenRows ? ["grid", seenRows] : ["rows", true];
  }
  return ["cta", seenRows];
}

function composeSections(blocks: SemanticBlock[]): ComposedSection[] {
  const sections: ComposedSection[] = [];
  let current: ComposedSection = { blocks: [], family: "hero" };
  let pendingEyebrow: string | undefined;

  for (const block of blocks) {
    if (block.type === "heading" && block.level === 2 && !NUMERIC_HEADING.test(block.text)) {
      if (current.blocks.length > 0) sections.push(current);
      current = { heading: block.text, eyebrow: pendingEyebrow, blocks: [], family: "hero" };
      pendingEyebrow = undefined;
      continue;
    }
    if (block.type === "heading" && block.level === 6) {
      pendingEyebrow = block.text;
      continue;
    }
    if (current.heading && current.blocks.length === 0 && block.type === "paragraph") {
      current.lead = block.text;
      continue;
    }
    current.blocks.push(block);
  }
  if (current.blocks.length > 0) sections.push(current);

  let seenRows = false;
  return sections.map((section, index) => {
    const [family, nextSeenRows] = classify(section.blocks, index, seenRows);
    seenRows = nextSeenRows;
    return { ...section, family };
  });
}

function ctaVariant(href: string): "primary" | "ghost" {
  return isExternal(href) ? "primary" : "ghost";
}

function renderCta(block: Extract<SemanticBlock, { type: "cta" }>) {
  return (
    <Button href={block.href} variant={ctaVariant(block.href)} external={isExternal(block.href)}>
      {block.label}
    </Button>
  );
}

function renderBody(block: Extract<SemanticBlock, { type: "paragraph" }>, className = styles.bodyText) {
  return (
    <p className={`type-body ${className}`} key={block.text}>
      {block.text}
    </p>
  );
}

function groupBySubheading(blocks: SemanticBlock[]): SemanticBlock[][] {
  const groups: SemanticBlock[][] = [];
  let group: SemanticBlock[] = [];
  for (const block of blocks) {
    if (block.type === "heading" && block.level === 3 && group.length > 0) {
      groups.push(group);
      group = [];
    }
    group.push(block);
  }
  if (group.length > 0) groups.push(group);
  return groups;
}

function renderStats(blocks: SemanticBlock[]) {
  return (
    <div className={styles.statsGrid}>
      {blocks
        .filter((b) => b.type === "stat")
        .map((b) => (
          <Stat value={b.value} suffix={b.suffix} label={b.label} key={b.value} />
        ))}
    </div>
  );
}

function renderRows(blocks: SemanticBlock[]) {
  const groups = groupBySubheading(blocks);
  return (
    <div className={styles.rows}>
      {groups.map((group, index) => {
        const title = group.find((b) => b.type === "heading");
        if (!title) return null;
        const body = group.filter((b) => b.type === "paragraph");
        const cta = group.find((b) => b.type === "cta");
        return (
          <div className={styles.row} key={index}>
            <h3 className={`type-h3 ${styles.rowTitle}`}>{title.text}</h3>
            <div className={styles.rowContent}>
              {body.map((b) => renderBody(b as Extract<SemanticBlock, { type: "paragraph" }>))}
              {cta ? <div className={styles.rowCta}>{renderCta(cta)}</div> : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function renderGrid(blocks: SemanticBlock[]) {
  const groups = groupBySubheading(blocks);
  return (
    <div className={styles.grid}>
      {groups.map((group, index) => {
        const title = group.find((b) => b.type === "heading");
        if (!title) return null;
        const body = group.find((b) => b.type === "paragraph");
        const cta = group.find((b) => b.type === "cta");
        return (
          <div className={styles.gridCell} key={index}>
            <h3 className={`type-h3 ${styles.gridTitle}`}>{title.text}</h3>
            {body ? renderBody(body as Extract<SemanticBlock, { type: "paragraph" }>) : null}
            {cta ? <div className={styles.gridCta}>{renderCta(cta)}</div> : null}
          </div>
        );
      })}
    </div>
  );
}

function renderImageBand(blocks: SemanticBlock[]) {
  const images = blocks.filter((b) => b.type === "image").slice(0, 2);
  const numericStat = blocks.find(
    (b): b is Extract<SemanticBlock, { type: "heading" }> =>
      b.type === "heading" && b.level === 2 && NUMERIC_HEADING.test(b.text),
  );
  const statLabel = blocks.find(
    (b): b is Extract<SemanticBlock, { type: "heading" }> => b.type === "heading" && b.level === 3,
  );
  const paragraphs = blocks.filter((b) => b.type === "paragraph");

  return (
    <div className={styles.imageBand}>
      {images.length > 0 ? (
        <div className={styles.imagePair}>
          {images.map((b, index) => (
            <ImageBlock
              src={b.src}
              alt={b.alt}
              ratio={index % 2 === 0 ? "4 / 5" : "1 / 1"}
              key={b.src}
            />
          ))}
        </div>
      ) : null}
      {numericStat ? (
        <div className={styles.statBand}>
          <p className={styles.statBandValue}>{numericStat.text}</p>
          {statLabel ? <p className={`type-h3 ${styles.statBandLabel}`}>{statLabel.text}</p> : null}
          {paragraphs.map((b) => renderBody(b as Extract<SemanticBlock, { type: "paragraph" }>))}
        </div>
      ) : (
        paragraphs.map((b) => renderBody(b as Extract<SemanticBlock, { type: "paragraph" }>))
      )}
    </div>
  );
}

function renderQuotes(blocks: SemanticBlock[]) {
  return (
    <div className={styles.quoteList}>
      {blocks
        .filter((b) => b.type === "quote")
        .map((b) => (
          <Quote text={b.text} author={b.author} key={b.text} />
        ))}
    </div>
  );
}

function renderSectionBody(section: ComposedSection) {
  switch (section.family) {
    case "stats":
      return renderStats(section.blocks);
    case "rows":
      return renderRows(section.blocks);
    case "grid":
      return renderGrid(section.blocks);
    case "imageBand":
      return renderImageBand(section.blocks);
    case "logos": {
      const media = section.blocks.find((b) => b.type === "mediaCollection");
      if (media && media.items.length > 0) {
        const hasVerified = media.items.some((item) => !/skip|placeholder|logo-?sample/i.test(item.src));
        if (hasVerified) {
          return <MediaCollection items={media.items} />;
        }
      }
      return (
        <div className={styles.logoPlaceholder} aria-hidden="true">
          <span className={styles.logoPlaceholderTick} />
          <span className={styles.logoPlaceholderLine} />
          <span className={styles.logoPlaceholderLine} />
          <span className={styles.logoPlaceholderLine} />
        </div>
      );
    }
    case "quotes":
      return renderQuotes(section.blocks);
    case "cta":
      return (
        <div className={styles.ctaBand}>
          {section.blocks
            .filter((b) => b.type === "paragraph")
            .map((b) => renderBody(b as Extract<SemanticBlock, { type: "paragraph" }>, styles.ctaLead))}
          {section.blocks
            .filter((b) => b.type === "cta")
            .map((b, index) => (
              <span key={index}>{renderCta(b as Extract<SemanticBlock, { type: "cta" }>)}</span>
            ))}
        </div>
      );
    default:
      return null;
  }
}

export function HomePage({ page }: { page: SemanticPage }) {
  const sections = composeSections(page.blocks);
  const heroSection = sections[0];
  const heroHeadlineBlock = heroSection?.blocks.find(
    (b): b is Extract<SemanticBlock, { type: "heading" }> => b.type === "heading" && b.level === 1,
  );
  const heroSubtextBlock = heroSection?.blocks.find(
    (b): b is Extract<SemanticBlock, { type: "paragraph" }> => b.type === "paragraph",
  );
  const heroCtaBlock = heroSection?.blocks.find(
    (b): b is Extract<SemanticBlock, { type: "cta" }> => b.type === "cta",
  );

  return (
    <>
      <Hero
        headline={heroHeadlineBlock?.text ?? page.title}
        subtext={heroSubtextBlock?.text ?? ""}
        cta={heroCtaBlock ? { label: heroCtaBlock.label, href: heroCtaBlock.href } : undefined}
      />

      {sections.slice(1).map((section, index) => (
        <section
          key={index}
          className={`${styles.section} ${styles[`family_${section.family}`]}`}
        >
          <Container>
            {section.heading ? (
              <SectionHeading
                title={section.heading}
                eyebrow={section.eyebrow}
                lead={section.lead}
                level={2}
              />
            ) : null}
            {renderSectionBody(section)}
          </Container>
        </section>
      ))}
    </>
  );
}
