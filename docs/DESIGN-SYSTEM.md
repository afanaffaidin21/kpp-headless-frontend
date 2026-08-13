# DESIGN SYSTEM — Karya Pratama Packaging

**Project:** Headless WordPress → Next.js redesign  
**Status:** FOUNDATION DIRECTION LOCKED — SPECIFICATION FINALIZED  
**Relationship:** This document translates `DESIGN-DIRECTION.md` into implementation-facing principles. Sections marked **FINALIZED** are binding implementation specifications. Items marked **DECISION REQUIRED** must be confirmed by the project owner before implementation.

---

## 1. Purpose

This document defines the design-system direction for the new Karya Pratama Packaging frontend.

It exists to prevent implementation drift toward:

- the legacy WordPress UI
- Astra styling
- Elementor patterns
- generic SaaS interfaces
- generic corporate templates

The system should support a **Modern Manufacturing + Premium B2B** experience.

---

## 2. Design Principles

### 2.1 Photography is a first-class design element

Images should carry meaningful visual weight.

Prefer large, editorial image compositions over decorative thumbnails.

### 2.2 Typography establishes hierarchy

Typography should communicate confidence, precision, and scale.

Headlines should be visually strong enough to structure the page.

### 2.3 Structure before decoration

Use:

- grid
- spacing
- typography
- imagery
- alignment
- contrast

before relying on decorative effects.

### 2.4 Premium through restraint

Premium should come from:

- composition
- spacing
- typography
- photography
- material-like neutrals
- precise interaction

not from:

- gradients
- glass effects
- excessive animation
- excessive shadows
- ornamental UI

### 2.5 Industrial, but human

The system should feel technically capable without becoming cold, sterile, or futuristic.

---

## 3. Color System — FINALIZED

### Base palette

The system is built around:

- **Near Black / Deep Charcoal** — primary dark foundation
- **Warm Off-White / Soft Ivory** — primary light foundation
- **Neutral Gray** — secondary text and structural support
- **Muted Stone / Concrete Gray** — industrial secondary surface
- **Industrial Orange** — restrained accent

### FINALIZED: accent family decision

**Industrial orange is the chosen accent family.**

Rationale:

- "Industrial orange" matches the Modern Manufacturing + Premium B2B positioning more directly than "warm amber".
- Amber reads toward luxury-craft and warm-beige cliché territory (see AI-SLOP checklist); a burnt industrial orange reads toward machinery, safety, precision, and heat treatment.
- The accent must remain restrained and never dominate. The 80/15/5 balance is binding.

### FINALIZED: exact hex values

| Token role | Hex | Notes |
|---|---|---|
| `background` | `#F5F4F0` | Warm off-white, neutral-stone undertone. NOT in the generic "warm paper" cliché family (`#f5f1ea` etc.). Do not substitute cream/beige values. |
| `background-muted` | `#EBE9E2` | Stone warm gray for muted sections and hover fills. |
| `background-inverse` | `#1C1E20` | Deep charcoal. Never pure `#000000`. |
| `foreground` | `#26282A` | Near-charcoal text on light surfaces. Never pure `#000000`. |
| `foreground-muted` | `#5D6062` | Secondary text. AA contrast on `background` verified (approx. 5.9:1). |
| `foreground-inverse` | `#F5F4F0` | Text on `background-inverse`. |
| `border` | `#D9D7D0` | Standard 1px hairline. |
| `border-subtle` | `#E5E3DC` | Very light divider. |
| `accent` | `#B03A12` | Burnt industrial orange. AA contrast on `background` verified (approx. 5.5:1). Never neon, never amber. |
| `accent-hover` | `#942E0C` | Darker state for hover/active on accent surfaces. |
| `accent-foreground` | `#FFF8F1` | Text on accent surfaces. AA contrast vs `accent` verified. |
| `focus` | `#B03A12` | Focus ring color; 2px outline + 2px offset, applied to all interactive elements. |

### Semantic roles (from foundation)

The implementation must use the semantic tokens above for:

- background
- background-muted
- background-inverse
- foreground
- foreground-muted
- foreground-inverse
- border
- border-subtle
- accent
- accent-hover
- accent-foreground
- focus

Do not hard-code visual colors throughout components.

### Accent usage (binding)

The accent is intentionally scarce. Use it for:

- primary actions
- important interactive states
- selected/highlighted states
- small emphasis
- key metrics (small highlights only; never the default for entire metric panels)

Do not use the accent as the default background for large portions of every page. Do not tint full sections with accent gradients.

---

## 4. Typography System — FINALIZED

### FINALIZED: font family decision

**Primary family: Space Grotesk** (Google Fonts, variable 300-700).

Rationale:

- A modern grotesk/neo-grotesk with a distinct technical, engineered character in its glyph forms; fits PRECISION × INDUSTRIAL.
- Available via `next/font/google` (`Space_Grotesk`) with `subsets: ["latin", "latin-ext"]`; realistic for Next.js self-hosting; no runtime Google Fonts link.
- Supports latin-ext, required for Indonesian text edge cases.
- Not Inter, not a decorative serif, not a generic SaaS default.
- Single family for display and body. No second typeface unless explicitly approved.

Fallback stack: `system-ui, -apple-system, sans-serif`.

Emphasis rule: use weight and color of the SAME family for emphasis. The font has no italic; never fake italic, never mix in a serif or second family for "flourish".

### FINALIZED: type scale (desktop / mobile)

| Role | Size (desktop) | Size (mobile) | Line-height | Weight | Letter-spacing | Notes |
|---|---|---|---|---|---|---|
| Display | `clamp(3.25rem, 6vw, 5rem)` | same clamp | `1.0-1.05` | 700 | `-0.02em` | Hero headline; max 2 lines desktop |
| H1 | `clamp(2.5rem, 4vw, 3.5rem)` | same clamp | `1.05-1.1` | 700 | `-0.015em` | Page title |
| H2 | `clamp(1.875rem, 2.6vw, 2.5rem)` | same clamp | `1.1-1.15` | 600 | `-0.01em` | Section heading |
| H3 | `1.375rem` | `1.25rem` | `1.25` | 600 | `0` | Sub-section heading |
| Body Large | `1.25rem` | `1.125rem` | `1.6` | 400 | `0` | Lead/intro paragraph |
| Body | `1rem` | `1rem` | `1.65` | 400 | `0` | Default paragraph; max-width 65ch |
| Body Small | `0.875rem` | `0.875rem` | `1.6` | 400 | `0` | Secondary text |
| Label/Eyebrow | `0.75rem` | `0.75rem` | `1.4` | 500 | `0.12em` uppercase | See eyebrow restraint rule below |
| Caption | `0.75rem` | `0.75rem` | `1.5` | 400 | `0` | Image captions, footnotes; use `foreground-muted` |
| Numeric/Stat | `clamp(2.5rem, 4vw, 4rem)` | same clamp | `1` | 700 | `-0.02em` | Statistics; enable `font-variant-numeric: tabular-nums` |

### Typography behavior (binding)

- Display typography is large, confident, compact, readable, visually dominant. Never shrink it into SaaS-style card text.
- Body typography prioritizes readability: comfortable line length (65ch max), clear contrast, restrained density.
- Numerical typography uses tabular numerals for statistics and metrics.
- Do not introduce multiple unrelated typefaces.
- Eyebrow restraint (binding): maximum **1 eyebrow per 3 sections**. Hero counts as 1. A page with 9 sections may use at most 3 eyebrows total. If section A has an eyebrow, the next 2 sections cannot have one. Eyebrows are small uppercase labels; never use them as section numbering (`01 / INDEX`), and never pair with micro-meta sentences.
- Split-header pattern (binding): "left big headline + right small explainer paragraph" is banned as default. Stack headline above body (max 65ch) unless the right column carries a real visual element.

---

## 5. Spacing System — FINALIZED

### FINALIZED: spacing scale

4px base scale, single source of truth:

`4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128`

Usage rules:

- Tight internal component spacing: 4-12
- Standard content spacing: 16-24
- Section-level gaps between blocks: 24-48
- Generous section spacing / editorial whitespace: 96-128 (section vertical padding)

### FINALIZED: section vertical rhythm

- Desktop: `py-96` to `py-128` per major section (`96px` min, `128px` for hero-to-content transitions)
- Mobile: `py-64` to `py-96`
- The first section below a full-bleed hero may start with less padding (`py-64` desktop) only when the hero already carries large whitespace.

### FINALIZED: container and layout

- **Content container max-width: `1280px`** with horizontal padding `20px` (mobile), `32px` (tablet), `40px` (desktop).
- **Editorial grid: 12 columns** with gutters `24px` (mobile), `32px` (desktop). Grid is a discipline tool, not a card factory.
- **Breakpoints:** `sm 640`, `md 768`, `lg 1024`, `xl 1280`. Mobile-first.
- **Full-bleed media:** sections containing photography may break out of the container to viewport width. Constrained content (text, headings) stays inside the container. Full-bleed is a deliberate section-level choice, never applied to every section.
- **Intentional asymmetry (binding):** use asymmetric column splits such as `7/5`, `5/7`, `8/4`, `2/10`. Never default every section to a centered or `6/6` split. Do not build a separate ad-hoc grid per page.
- **No boxed-card defaults (binding):** the grid must not turn into a wall of rounded boxes. Use borders, hairlines, whitespace, and full-bleed imagery to separate content instead of boxes.

### FINALIZED: responsive gutters

- Mobile: `20px` page gutter, `24px` grid gutter
- Tablet: `32px` page gutter, `24px` grid gutter
- Desktop: `40px` page gutter, `32px` grid gutter

---

## 6. Layout / Grid System — FINALIZED

The responsive editorial grid supports:

- full-width imagery
- asymmetric columns
- text/image splits
- large display typography
- structured content blocks
- controlled whitespace

### Grid principles (binding)

- Establish a consistent container (1280px max).
- Maintain predictable horizontal gutters (see scale above).
- Allow selected sections to break out of the standard content width (full-bleed media).
- Use asymmetry intentionally; do not zigzag for its own sake.
- Preserve visual alignment across sections (grid baseline discipline).
- A section layout family (e.g. 3-column image cards, full-width quote, split text-image) may appear **at most once per page**. A page with 8 sections must use at least 4 distinct layout families.
- Maximum 2 consecutive sections may use the image+text split pattern; the 3rd must break with a different family.
- Bento-style grids are not part of this system. If a tile layout is needed, it must have exactly as many cells as content items and must include real visual variation (imagery or tinted surface) in at least 2-3 cells; no empty cells.

---

## 7. Surface & Shape Language — FINALIZED

### FINALIZED: radius policy

**Sharp surfaces by default. Single radius scale.**

- Default radius for all surfaces, cards, images: `0` (sharp).
- Form controls and small interactive chips: `2px` max.
- Pill/full-radius (`999px`): **not used** in this system. No pill badges, no pill buttons by default.
- Rationale: sharp corners communicate precision and industrial fabrication; rounded containers are an AI-slop signature (see checklist).

### FINALIZED: shadow policy

- No default shadows on surfaces or cards.
- No drop shadows on photographic images.
- The only permitted elevation mechanism: `background-inverse` surfaces or borders. If a contextual overlay (e.g. mobile navigation) needs elevation, use a single token `shadow-1: 0 1px 3px rgba(28,30,32,0.08)` tinted to the charcoal hue; never pure black shadows.
- Cards are not the default container. Prefer flat sections, hairline dividers, and whitespace separation.

### FINALIZED: border/divider policy

- Hairline `1px` borders, `border` color token.
- One divider style per grouping: use either `border-b` on rows OR a single `border-t` above a group; never both on every row of a long list.
- Dividers are structural, not decorative; do not draw crosshair/hairline grids purely for visual texture.

### Surface hierarchy

- `background` — default page surface.
- `background-muted` — alternating sections, hover fills, secondary emphasis.
- `background-inverse` — dark editorial sections (e.g. final CTA, footer, quote band). Used deliberately, not flipped per-section randomly.
- No more than one theme inversion per page unless explicitly approved (see Theme policy).

---

## 8. Component Direction

The component system prioritizes reusable primitives. Finalized design contracts are in Section 20. These are **directional component categories**; components must be composable, accessible, responsive, content-driven, and visually consistent.

---

## 9. Button & CTA Language — FINALIZED

### CTA copy register

Primary CTA should feel decisive and professional:

- "Request a Quote"
- "Contact Us"
- "Discuss Your Project"

Avoid overly promotional CTA language. **No duplicate CTA intent (binding):** one label per intent per page. If the header CTA is "Request a Quote", the hero must not also say "Get a Quote" and the footer must not say "Let's Talk". Pick one label per intent and use it consistently.

### FINALIZED: CTA "Request a Quote"

- Label: **"Request a Quote"** (from DESIGN-DIRECTION §8.1). Documented hierarchy: header primary action, hero primary action, final CTA.
- Destination: **CONTENT/PRODUCT DECISION REQUIRED**. The destination is not determined in this document. Do not fabricate a URL; do not unilaterally choose a WhatsApp link or a `/contact/` route. The existing WordPress content uses "Kontak Kami" CTAs pointing to `https://api.whatsapp.com/...` (evidence C.2), but the mapping of the new "Request a Quote" CTA must be confirmed by the project owner.

### FINALIZED: button hierarchy and states

| Variant | Default | Hover | Active | Focus-visible | Disabled |
|---|---|---|---|---|---|
| **Primary** | `accent` bg, `accent-foreground` text, radius 0, min-height 48px, padding 16-24px, weight 600 | `accent-hover` bg | `translateY(1px)` or `scale(0.98)` | 2px outline `focus` + 2px offset | opacity 40%, no pointer events |
| **Secondary** | 1px `border` stroke, `foreground` text, transparent bg, radius 0, min-height 48px | `background-muted` fill | `translateY(1px)` | same focus rule | opacity 40% |
| **Ghost/Text** | `foreground` text, no border, underline on hover | `foreground-muted` + underline | same | same focus rule | opacity 40% |
| **Loading** | (applies when submit exists) 16px spinner + label kept; label remains readable; never hide the label | | | | |

- Hierarchy: maximum **1 primary CTA per major section**. Secondary CTAs never compete with primary (neutral color, border-only).
- Icon treatment: an arrow glyph may accompany primary CTAs if the glyph comes from the allowed icon family (see Icon policy below). Icon must not wrap to a second line.
- CTA labels must fit on one line at desktop. If a label wraps, shorten the label, never shrink the button.

### Icon policy (binding)

- Allowed icon families (priority order): `@phosphor-icons/react`, `hugeicons-react`, `@tabler/icons-react`. One family per project; do not mix.
- Never hand-roll SVG icon paths for UI glyphs.
- Standardize stroke weight (1.5 or 2) across the project.
- Icons are functional, not decorative: they accompany actions, contact rows, and navigation feedback only. No decorative icon walls, no icons on every stat.

---

## 10. Photography Components

Photography components support:

- hero image
- full-width image
- editorial image/text split
- image detail
- product imagery
- media collection
- client logo collection

Image presentation must not force every asset into identical aspect ratios. Use the image's role and content to determine composition.

---

## 11. Motion System — FINALIZED

### FINALIZED: motion policy

Motion is subtle, purposeful, fast, and accessible. Reference intensity (Taste Skill dial scale 1-10): **MOTION_INTENSITY 3**, **DESIGN_VARIANCE 7**, **VISUAL_DENSITY 3** (spacious editorial).

### Duration scale

- `120ms` — micro states (hover, active, focus)
- `200ms` — standard state transitions
- `300ms` — reveals and section transitions (once)

### Easing

- Reveals/entrances: `cubic-bezier(0.16, 1, 0.3, 1)` (fast-out, restrained ease)
- State transitions: same easing family; no bounces, no springs as default

### Allowed motion types

- Hover/active/focus state feedback (transform, opacity only)
- One-time scroll reveal (e.g. `whileInView` with `once: true`) for meaningful sections
- Image crossfade/transition where it carries narrative
- Navigation underline/fade feedback

### Prohibited motion patterns

- Parallax, scroll-hijack, horizontal pan, pinned GSAP scenes without an explicit approved reason
- Marquee/continuous loops, decorative float/pulse/shimmer
- Animated text typing, scramble, gradient strokes
- `window.addEventListener("scroll")` handlers; custom scroll-progress state
- Motion that delays access to content

### Reduced motion (binding)

- Respect `prefers-reduced-motion`: disable all non-essential animation; reveals become instant; durations collapse to 0; never animate layout properties.
- Motion must never be added "to make the page feel more alive". Every animation must answer "what does this communicate?" (hierarchy, storytelling, feedback, state transition).

---

## 12. Interaction States — FINALIZED

Interactive components must define clear:

- default
- hover
- focus-visible
- active
- disabled
- loading/error where applicable

Keyboard focus must remain visually obvious (2px `focus` outline + 2px offset on all interactive elements). Do not use color alone to communicate interaction state (paired with non-color cues: underline, weight, icon).

---

## 13. Responsive Rules — FINALIZED

The system intentionally supports desktop, tablet, mobile.

### Desktop

Full editorial grid, large typography, strong image compositions, 1280px container, 40px page gutters.

### Tablet

Reduce grid complexity while preserving hierarchy; 32px page gutters; asymmetric splits collapse toward 6/6 or single column as needed.

### Mobile

Prioritize: content hierarchy, readable typography (see scale), photography, CTA visibility, comfortable spacing. Mobile collapse must be explicit per section; never assume a desktop layout "will just stack". Asymmetric layouts collapse to strict single column (`w-full`, page gutter, section padding) below `md`.

---

## 14. Accessibility Baseline

The design system must support:

- semantic HTML
- keyboard navigation
- visible focus states
- sufficient color contrast (AA minimum; body 4.5:1, large text 3:1)
- reduced-motion preferences
- meaningful image alt text
- accessible interactive labels
- appropriate heading hierarchy

Accessibility is a system constraint, not a later visual polish step.

---

## 15. Content-Driven Architecture

The design system consumes the semantic content model established in C.2.

It works with semantic blocks:

- heading
- paragraph
- image
- CTA
- stat
- quote
- FAQ
- embed
- media collection

The design system must **not** require Elementor HTML or Elementor runtime. Do not introduce UI assumptions that require data not currently available.

---

## 16. WordPress / Next.js Boundary

The design system belongs entirely to the Next.js frontend. It must not:

- modify WordPress
- depend on Astra CSS
- depend on Elementor CSS
- require Elementor runtime
- reproduce Elementor widget styling
- import legacy WordPress presentation assets as UI rules

WordPress supplies content. Next.js decides presentation. SSG + ISR remains the rendering strategy; the design system must not assume client-side content fetching.

---

## 17. Page 596 Constraint

Page 596 (`/industries/`) has an unresolved WordPress content extraction blocker. Therefore:

- Do not fabricate its content.
- Do not create page-specific fake data merely for visual completeness.
- Do not create a special design system solely for page 596.
- The same semantic system must be capable of rendering it when its content becomes available.
- The blocked page renders with an honest state (identity + excerpt + no invented sections); empty/error states are part of the component contracts.

---

## 18. Design System Anti-Patterns

Reject implementation choices that produce:

- generic SaaS cards
- excessive card grids
- template-like section repetition
- gradient-heavy UI
- glassmorphism
- excessive rounded containers
- excessive shadows
- decorative UI without purpose
- legacy Elementor visual patterns
- Astra-derived styling
- arbitrary one-off tokens
- component-specific colors that bypass semantic tokens
- inaccessible interactions
- invented content used to justify UI

---

## 19. Implementation Guardrails

When implementing the design system:

1. Prefer existing project architecture.
2. Use semantic design tokens.
3. Keep visual decisions centralized.
4. Avoid premature page-specific hacks.
5. Keep components content-driven.
6. Do not introduce dependencies without a concrete need.
7. Do not redesign WordPress.
8. Do not migrate legacy UI.
9. Do not fabricate missing content.
10. Do not expand scope into unrelated application features.

If a requirement conflicts with this document or `DESIGN-DIRECTION.md`, stop and request confirmation.

---

## 20. Component Design Contracts (Design Specification)

These contracts are design-level, not TypeScript APIs. Each contract defines: purpose, visual role, hierarchy, spacing behavior, responsive behavior, allowed variants, prohibited patterns, semantic content dependency.

### 20.1 Header / Navigation

- **Purpose:** Minimal premium header carrying identity and primary navigation; single-line desktop.
- **Visual role:** Neutral top band; background `background` (or `background-inverse` only if the hero is dark and approved). Height max 72px.
- **Hierarchy:** Brand identity left, navigation center/right, primary CTA right.
- **Spacing:** 16-24px vertical; container gutters per Section 5.
- **Responsive:** Single line at `lg`; below `lg` a menu with explicit focus/flyout states. Mobile collapse explicit.
- **Variants:** Solid header over light hero. Transparent-over-image only when text contrast is verifiable (never default).
- **Prohibited:** Two-line nav at desktop, oversized nav bars, version labels, decorative dots before links, locale/time strips, glassmorphism sticky bars.
- **Dependency:** `wp_navigation` semantic nav items (C.2 `SemanticNavItem`); identity asset (logo usage: see Section 23 DECISION REQUIRED).

### 20.2 Hero

- **Purpose:** Establish credibility immediately with a dominant manufacturing/packaging visual and a large editorial headline.
- **Visual role:** Strongest typography moment + largest photography. Asymmetric split preferred (text left, image right), not centered by default.
- **Hierarchy:** Eyebrow (optional, 0 or 1) + Headline (max 2 lines) + subtext (max 20 words) + primary CTA + optional secondary action/metric. Max 4 text elements total.
- **Spacing:** Top padding max 96px at desktop; headline display scale; image full-bleed or asymmetric 7/5.
- **Responsive:** Stack vertically on mobile with image below or above per composition; CTA always visible without scroll.
- **Variants:** Editorial split, full-bleed photographic hero. No carousel heroes, no video-mask, no kinetic type.
- **Prohibited:** Version labels, scroll cues, logo walls inside the hero, "trusted by" strips, centered hero as default, text over unreadable image without scrim.
- **Dependency:** heading (level 1), paragraph, cta; image when available.

### 20.3 Section Heading

- **Purpose:** Structure a page section with a strong editorial heading.
- **Visual role:** H2 at scale, optional eyebrow (restraint rule), optional lead paragraph below (stacked, not split-header).
- **Hierarchy:** Headline first; body lead below, max 65ch.
- **Spacing:** Section top padding 96-128; heading-to-body 16-24px; heading-to-content 32-48px.
- **Responsive:** Scale down per type scale; alignment may shift from left (default) to left-with-asymmetry; never center by default.
- **Variants:** Standard, muted-on-`background-inverse`.
- **Prohibited:** Split-header, section numbering eyebrows, micro-meta sentences, centered default, every section using the same heading treatment.
- **Dependency:** heading, paragraph.

### 20.4 Content Block

- **Purpose:** Render body content and editorial text/image compositions.
- **Visual role:** Typography-led; images full-bleed or asymmetric, not boxed.
- **Hierarchy:** Heading + paragraphs + optional inline image/CTA in editorial order.
- **Spacing:** Block gap 24-48px; paragraph line-height 1.65; max 65ch.
- **Responsive:** Single column on mobile; text/image splits collapse explicitly.
- **Variants:** Text-only, text+full-bleed image, text+asymmetric image (5/7 or 7/5).
- **Prohibited:** Wrapping every content piece in a rounded container; converting content into cards; Elementor-like boxed rows.
- **Dependency:** heading, paragraph, image.

### 20.5 Stat

- **Purpose:** Communicate credibility metrics (manufacturing stats).
- **Visual role:** Large numeric display (Numeric role, tabular-nums), small label; generous spacing.
- **Hierarchy:** Number dominates; label secondary; optional suffix.
- **Spacing:** 24-48px between stats; not a dense dashboard grid.
- **Responsive:** 3-up collapses to 1-up or 2-up intentionally; numbers keep scale.
- **Variants:** Single feature stat, row of 3-4 stats. No progress bars, no background tracks.
- **Prohibited:** Fake-precise numbers not present in content; accent-filled metric panels as default; generic dashboard cards.
- **Dependency:** stat.

### 20.6 Quote / Testimonial

- **Purpose:** Editorial proof statement.
- **Visual role:** Typography-led; large quote, small attribution.
- **Hierarchy:** Quote text (max 3 lines), attribution name + role/company.
- **Spacing:** 64-96px vertical; quote max 65ch.
- **Responsive:** Full width; scales with type scale.
- **Variants:** On `background`, or on `background-inverse` band (max 1 inversion per page).
- **Prohibited:** Em-dashes in quote copy (hyphen allowed), ASCII straight quotes, stacked quote cards, more than 3 lines, attribution-only-first-name.
- **Dependency:** quote.

### 20.7 FAQ

- **Purpose:** Answer common questions; evidence exists only on Contact (n-accordion with 4 items).
- **Visual role:** Native `<details>/<summary>` accordion, restrained, hairline dividers.
- **Hierarchy:** Question strong (H4 scale), answer body; one item open by default where content exists.
- **Spacing:** Items separated by `border-subtle` hairlines; 16-24px padding per item.
- **Responsive:** Single column; accordion works on touch.
- **Variants:** Single list. No tabs.
- **Prohibited:** Custom accordion chrome, decorative plus/minus animations, pill tabs, carded items.
- **Dependency:** faq (question/answer pairs).

### 20.8 Media Collection (incl. client logos)

- **Purpose:** Present repeated imagery: client logo wall, product imagery.
- **Visual role:** Logos = logo-only wall (no industry labels below logos); imagery = editorial grid with varied aspect ratios.
- **Hierarchy:** Collection as a band below hero or in trust section; not decorative.
- **Spacing:** 16-32px gaps; generous section padding.
- **Responsive:** Logos wrap 2-up mobile to 5-6-up desktop; imagery grid collapses to 1-2 columns.
- **Variants:** Static logo wall (preferred), static editorial grid. Carousel only if content volume genuinely requires it and it is approved.
- **Prohibited:** Logos with category labels, text-only wordmarks when an SVG asset exists, carousels as default, identical forced aspect ratios for all imagery.
- **Dependency:** mediaCollection (src/alt items), alt normalized (fallback to title).

### 20.9 CTA Block

- **Purpose:** Final conversion section (B2B action).
- **Visual role:** Strong statement + primary CTA; may sit on `background-inverse`.
- **Hierarchy:** Display/H2 statement + one primary CTA + optional secondary.
- **Spacing:** 96-128px vertical; centered or asymmetric per page composition.
- **Responsive:** Stacks; CTA remains prominent.
- **Variants:** Inverse band, light band.
- **Prohibited:** Gradient backgrounds, glass panels, multiple competing CTAs, stock-photo wallpaper behind text without scrim.
- **Dependency:** heading, paragraph, cta.

### 20.10 Button

Contract as specified in Section 9 (variants, states, hierarchy).

### 20.11 Footer

- **Purpose:** Minimal structured footer: identity, navigation, contact details, WhatsApp/social presence.
- **Visual role:** `background-inverse` band; hairline top divider; quiet hierarchy.
- **Hierarchy:** Identity + short line; navigation; contact details; legal line.
- **Spacing:** 64-96px top padding; 32-48px between columns.
- **Responsive:** Columns stack on mobile with explicit order.
- **Variants:** Single. No mega-footer, no newsletter capture (no evidence in content), no locale strips.
- **Prohibited:** Version footers, decorative dots, oversized logo lockups, glass panels.
- **Dependency:** navigation items, contact info (address/phone/Instagram from Contact page content), media logo asset.

### 20.12 Contact / Info Block

- **Purpose:** Structured contact facts (address, phone, Instagram) found on the Contact page.
- **Visual role:** Editorial list, not heading-only; label + value rows separated by hairlines.
- **Hierarchy:** Label (Label role, muted) + value (Body Large).
- **Spacing:** 16-24px between rows.
- **Responsive:** Single column.
- **Variants:** Standalone block, two-column with map.
- **Prohibited:** Icon-heavy cards, glass panels, decorative badges.
- **Dependency:** contact info extracted from semantic content (heading values currently; may become a dedicated semantic block in a later phase - OPEN).

### 20.13 Embed / Map

- **Purpose:** Present the Google Maps embed found on Contact.
- **Visual role:** Full-width map with restrained frame; aspect-ratio box to prevent CLS.
- **Hierarchy:** Secondary to surrounding content; caption optional.
- **Spacing:** 24-48px around.
- **Responsive:** Full width, explicit aspect ratio (e.g. 16:9), lazy-loaded.
- **Variants:** Single. No decorative map treatments.
- **Prohibited:** Glass frames, rounded map containers, autoplay embeds.
- **Dependency:** embed (src, title).

---

## 21. Theme Policy — FINALIZED

**Light-first.**

Rationale:

- DESIGN-DIRECTION §6 locks a warm off-white/soft ivory foundation: the light theme IS the brand foundation.
- Positioning (Modern Manufacturing + Premium B2B) and photography direction favor bright, editorial, authentic-lit surfaces.
- Taste Skill's dark-mode default is a generic consumer-web default; it is not a design requirement here.

Consequences:

- The site ships light-first; `background` is the default page surface.
- Dark sections exist as deliberate `background-inverse` bands (final CTA, footer, optional quote band), max 1 inversion per page.
- A full dark mode or dark-first variant: **DECISION REQUIRED** if ever requested. Tokens are defined so a future dark palette could extend without restructuring, but no dark palette is invented in this document.

---

## 22. Media / Photography Policy — FINALIZED

- Photography-driven remains a binding principle (DESIGN-DIRECTION §4).
- The WordPress media library being stock-heavy (evidence C.2: 43 jpeg/27 png/8 svg; many generic stock subjects) is NOT evidence that stock photography is the visual direction. The direction is authentic manufacturing photography.
- Treatments:
  - **Authentic manufacturing photography** (preferred): real production environments, machinery, materials, finished packaging, QC processes. Sourcing/production of such assets is outside this phase; documented as **ASSET DECISION REQUIRED** (sourcing: real shoots vs. curated licensed vs. client-supplied).
  - **Current WP media that is usable**: used with curation and only where subject matches the section (e.g. client logo SVGs for the logo wall, product-relevant imagery). Never force a mismatched stock image into a section.
  - **Placeholder media**: clearly labeled placeholder slots with the required role/aspect (e.g. `TODO: hero manufacturing photography, 1600x1200`). Placeholders must not be fake div-screenshots or hand-rolled SVG illustrations.
  - **Missing imagery**: sections without assets render as typography-led editorial compositions; they are not padded with decorative elements.
- Do not create or claim assets that are not available.
- Alt text: normalize with fallback to title (evidence: 69/78 media items have empty alt). Informative alt where content exists; decorative images get empty alt.
- Aspect ratios: determined by role and subject, never a single forced ratio for all imagery.

---

## 23. Logo / Brand Mark — POLICY + DECISION REQUIRED

- Assets exist in WordPress (logo SVG, favicon; evidence C.2), but there is **no approved usage rule** (clearance, variants, color lockups, minimum size).
- Usage of the brand mark in header/footer must follow rules to be provided by the project owner.
- **DECISION REQUIRED:** brand mark usage rules. Do not create a new logo or brand mark.

---

## 24. Bilingual Content Rules — FINALIZED

Evidence (C.2): page titles and labels are English ("Services", "Contact Us"), body copy is Indonesian.

Rules (no translation, no rewrite):

- Layout must tolerate length differences between languages: headings wrap naturally with balanced wrapping; no truncation, no hyphenation, no forced single-line labels.
- Body text max-width 65ch applies in both languages.
- Type scale provides enough headroom for the longest known heading (e.g. "Bagaimana Kami Memberikan Dampak Melalui Kemasan Berkualitas" = 62 chars) at display scale without breaking composition (max 2 lines at desktop).
- Font subsets include `latin-ext` for Indonesian edge-case characters.
- Labels/eyebrows: shortest-language-safe; an English short label must not break when content is Indonesian.
- Do not invent English translations of body content.

---

## 25. AI-SLOP PRE-FLIGHT CHECKLIST — FINALIZED

Every rule below is a mechanical PASS/FAIL. The implementation or review agent must answer each item before declaring UI work done. Rules reference Taste Skill (`design-taste-frontend`) where the pattern originates; project design direction always wins over the skill.

### A. Copy & typography

| # | Rule | FAIL if |
|---|---|---|
| 1 | Zero em-dashes and en-dashes in visible copy (headlines, body, CTAs, captions, alt) | Any `—` or `–` rendered on the page (hyphen `-` allowed) |
| 2 | No pure black `#000000` or pure white `#FFFFFF` in UI | Any element uses pure black/white as color |
| 3 | No Inter font | `Inter` is loaded or used |
| 4 | No serif display fonts, no second typeface | Any serif or second family present without approval |
| 5 | Single font family used consistently | Two unrelated typefaces in one page |
| 6 | No filler marketing verbs in copy ("elevate", "seamless", "unleash", "next-gen", "revolutionize") | Any such verb in visible copy |
| 7 | No fake-precise numbers | Numbers not sourced from real WordPress content |
| 8 | No AI-hallucinated phrasing (forced metaphors, mock-poetic micro-labels, "quietly in use at") | Any such string |

### B. Color & tokens

| # | Rule | FAIL if |
|---|---|---|
| 9 | All colors from semantic tokens | Any hard-coded hex in components/CSS outside token definitions |
| 10 | Accent = `#B03A12` family, used consistently | Any other accent hue on the page; accent used on more than ~5% of page surface |
| 11 | No gradients | Any `linear-gradient`/`radial-gradient` background |
| 12 | No glassmorphism | Any `backdrop-filter` blur surface |
| 13 | No warm-paper beige cliché family (`#f5f1ea`, `#efeae0`, `#ece6db`, `#e8dfcb`, ...) | Background/substance within these hex families |
| 14 | No neon/outer glow | Any glow/shadow spread on interactive elements |

### C. Shape & surface

| # | Rule | FAIL if |
|---|---|---|
| 15 | Radius scale = 0 or 2px only | Any radius > 2px; any pill (`999px`) |
| 16 | No default shadows on surfaces | Any `box-shadow` on cards/sections/images without the single elevation token |
| 17 | Cards are not the default container | More than ~20% of content blocks wrapped in boxed containers; 3 identical cards used for feature rows |
| 18 | Hairline divider discipline | Both `border-b` AND `border-t` on every row of one list group |

### D. Layout & composition

| # | Rule | FAIL if |
|---|---|---|
| 19 | At least 4 distinct section layout families per 8 sections | Page uses fewer than 4 layout families |
| 20 | No section repeats the same layout family | Two sections use the same layout family |
| 21 | Max 2 consecutive text+image splits | 3rd consecutive split section |
| 22 | Not every section centered | 2+ centered sections in a row; hero centered by default |
| 23 | Eyebrow restraint: count `uppercase` micro-labels above headings <= ceil(sections/3) | Count exceeds the cap |
| 24 | No split-header ("headline left + explainer right") | Pattern present without a real visual in the right column |
| 25 | No section-numbering eyebrows (`01 / INDEX`, `06 · how it works`) | Any such eyebrow |
| 26 | No decorative scroll cues, version labels, locale/time strips, status dots | Any such decorative element |
| 27 | No boxed repetition; grid is not a card wall | Every section rendered as a row of boxes |

### E. Hero & navigation

| # | Rule | FAIL if |
|---|---|---|
| 28 | Hero headline <= 2 lines, subtext <= 20 words, CTA visible without scroll, top padding <= 96px | Any of these violated |
| 29 | Max 4 text elements in hero | 5+ text elements |
| 30 | No logo wall / trust strip inside hero | Logos inside hero |
| 31 | Navigation single line at desktop, height <= 72px | Two-line nav or taller bar |
| 32 | One CTA label per intent | Two different labels for the same intent ("Request a Quote" + "Get a Quote" + "Let's Talk") |
| 33 | CTA labels fit on one line at desktop | Any wrapped CTA label |

### F. Media & imagery

| # | Rule | FAIL if |
|---|---|---|
| 34 | Every image placement has a real image or an explicit labeled placeholder slot | Fake div-screenshots, hand-rolled SVG illustrations, or empty image frames |
| 35 | Logo wall = logos only, below hero | Category labels under logos; logos inside hero |
| 36 | No identical forced aspect ratio across all imagery | All images locked to one ratio without role-based reasoning |
| 37 | No images overlaid with decorative labels/captions | Pill/label overlays on photos |

### G. Motion & interaction

| # | Rule | FAIL if |
|---|---|---|
| 38 | All animations use transform/opacity only | Any animation of layout properties |
| 39 | No parallax, marquee, scroll-hijack, infinite loops | Any of these present |
| 40 | `prefers-reduced-motion` fully honored | Any animation remains under reduced-motion |
| 41 | Focus-visible states on all interactive elements | Any interactive element without visible focus |
| 42 | No `window.addEventListener("scroll")` | Any raw scroll listener |
| 43 | Interaction states complete (default/hover/active/focus/disabled) | Missing state on buttons/links |

### H. Content & data

| # | Rule | FAIL if |
|---|---|---|
| 44 | No fabricated content for page 596 or any missing content | Invented copy/images/sections |
| 45 | All rendered content from semantic model (C.2) or approved design copy | Elementor HTML or invented content rendered |
| 46 | Empty/error states defined for data-driven components | Component renders blank on missing data |
| 47 | Alt text informative or title-fallback | Empty alt on meaningful images |
| 48 | Bilingual length-tolerance verified | Any truncated/clipped Indonesian text |

### I. Architecture

| # | Rule | FAIL if |
|---|---|---|
| 49 | SSG + ISR preserved; no client-side content fetching | `fetch` from client components |
| 50 | No new dependencies without concrete need | Unapproved dependency added |

---

## 26. Current Status

### Locked (binding)

- Modern Manufacturing + Premium B2B
- Photography-driven visual direction
- Strong typography (Space Grotesk, single family)
- Restrained industrial color personality (exact hex values in Section 3)
- Editorial grid (12-col, 1280px container, asymmetric splits)
- Generous whitespace (96-128px section rhythm)
- Intentional asymmetry
- Minimal decorative UI (sharp radius, no default shadows)
- No legacy Astra/Elementor visual carry-over
- Next.js owns presentation
- WordPress owns content
- Light-first theme
- Motion: restrained, reduced-motion compliant
- AI-SLOP pre-flight checklist is the implementation gate (Section 25)

### DECISION REQUIRED (blockers for implementation, owner confirmation)

1. **CTA "Request a Quote" destination** (Section 9) - do not fabricate.
2. **Logo/brand mark usage rules** (Section 23).
3. **Dark mode palette** if ever needed (Section 21) - not required now.
4. **Authentic manufacturing photography sourcing** (Section 22).
5. **Contact form scope** (no form evidence in WordPress content; contract 20.12 covers info block only).
6. **Page 596 content extraction** (P1 migration blocker, separate from design).
7. **Contact info semantic type** (currently extracted as headings; may become a dedicated block in a later phase).

### Open (non-blocking)

- Exact component API contracts (TypeScript) - defined at implementation phase, not now.
- Footer final contact details content - from WordPress content at implementation.

---

## 27. Relationship to Other Project Documents

### `DESIGN-DIRECTION.md`

Defines **what the website should feel and look like**. Locked; this document does not alter it.

### `DESIGN-SYSTEM.md`

Defines **the implementation principles and system boundaries** plus the finalized specification (hex, type scale, spacing, radius, shadow, motion, theme, components, pre-flight checklist).

### C.1 Foundation

Defines the technical project foundation.

### C.2 Content Architecture

Defines the semantic content model and WordPress transformation boundary.

These documents remain consistent.
