# DESIGN DIRECTION — Karya Pratama Packaging

**Project:** Headless WordPress → Next.js redesign  
**Status:** LOCKED  
**Purpose:** Visual direction and guardrails for design/implementation agents

---

## 1. Project Design Objective

Karya Pratama Packaging is being redesigned **from scratch** as a new Next.js frontend.

The existing WordPress presentation layer is **not** the design reference.

### Architectural boundary

- **WordPress** = CMS / content source of truth.
- **Next.js** = presentation and application layer.
- Existing **Astra** layout, CSS, templates, and visual patterns are legacy concerns.
- Existing **Elementor** markup is a legacy content source and must not become the frontend UI architecture.
- The new frontend must be visually and structurally independent from the existing website.

### Critical rule

Do not reproduce the current website merely with different CSS.

The redesign should establish a genuinely new visual language and composition.

---

## 2. Core Brand / Visual Direction

### Primary direction

**Modern Manufacturing + Premium B2B**

The website should communicate:

- Manufacturing capability
- Precision
- Quality
- Reliability
- Scale
- Professionalism
- Technical competence
- Business credibility
- Human/tangible manufacturing expertise

### Desired first impression

When a visitor opens the homepage, the immediate impression should be:

> **“A serious, capable, modern manufacturing partner with premium standards.”**

The website should feel established and credible without becoming old-fashioned or generic.

---

## 3. Visual Personality

The visual personality is:

**PRECISION × INDUSTRIAL × PREMIUM × TRUSTWORTHY × HUMAN**

### Characteristics

- Photography-driven
- Typography-led
- Editorial
- Structured
- Precise
- Confident
- Contemporary
- Spacious
- Tactile
- Professional
- Restrained rather than flashy

The design should feel intentionally art-directed rather than assembled from a generic component template.

---

## 4. Photography Direction

Photography is a **primary visual asset**, not decoration.

### Preferred subjects

- Real manufacturing environments
- Production machinery
- Packaging production
- Packaging materials
- Finished packaging products
- Quality-control processes
- Manufacturing details
- Factory/environmental shots
- Operators/workers where appropriate
- Close-up material and production textures

### Desired photographic character

- Authentic
- High quality
- Editorial
- Tactile
- Professional
- Cinematic but believable
- Strong lighting
- Real industrial environments

### Avoid

- Generic business meeting stock photos
- Handshake imagery
- Artificial corporate team portraits
- Generic office photography
- Overly staged stock photography

### Image composition

Prefer:

- Large/hero imagery
- Full-bleed photography
- Large asymmetric image blocks
- Cropped industrial details
- Editorial image grids
- Image + typography compositions

Do not place every image inside a rounded card.

---

## 5. Typography Direction

Typography is one of the strongest visual elements.

### Direction

Use a modern:

- Grotesk
- Neo-grotesk
- Contemporary sans-serif

### Characteristics

- Large confident display headlines
- Strong section headings
- Tight but readable headline tracking
- Clean body text
- Clear hierarchy
- Strong numerical/statistical treatment
- Typography can function as a visual composition

Typography should communicate precision and confidence.

### Avoid

- Decorative typefaces
- Fashion/editorial luxury typography
- Overly playful typography
- Generic startup/SaaS typography treatment

---

## 6. Color Personality

Use a restrained industrial palette.

### Foundation

- Deep charcoal / near-black
- Warm off-white / soft ivory

### Supporting neutrals

- Neutral gray
- Muted stone / concrete gray

### Accent

- Restrained industrial orange / warm amber

The accent should be used selectively for:

- Primary CTA
- Important interactive states
- Small visual highlights
- Key numerical emphasis
- Micro accents

### Color balance

Target approximately:

- **80%** neutral foundation
- **15%** secondary neutral tones
- **5%** accent

The orange/amber accent must **not** become the dominant brand color.

---

## 7. Layout & Composition

Use a sophisticated editorial grid.

### Preferred characteristics

- Strong grid structure
- Full-width sections
- Large typography
- Generous whitespace
- Asymmetric compositions
- Strong horizontal rhythm
- Large image compositions
- Intentional visual hierarchy
- Precise alignment

Asymmetry should be intentional and supported by a consistent underlying grid.

### Avoid

- Repetitive boxed sections
- Excessive card grids
- Every section following the same layout
- Generic corporate section templates
- Elementor-like boxed compositions

---

## 8. Homepage Experience

The homepage should establish credibility immediately.

Recommended visual sequence:

1. **Minimal premium header**
   - Karya Pratama Packaging identity
   - Clear navigation
   - Primary CTA such as Request a Quote

2. **Dominant hero**
   - Strong manufacturing/packaging photography
   - Large headline
   - Concise supporting statement
   - Primary CTA
   - Optional secondary action or supporting metric

3. **Company/value proposition**
   - Strong statement
   - Concise supporting content
   - Large visual
   - Credibility metrics where appropriate

4. **Capabilities/services**
   - Editorial presentation
   - Large imagery and typography
   - Avoid repetitive service cards

5. **Production/quality**
   - Manufacturing capability
   - Precision
   - Quality control
   - Reliability
   - Supporting statistics and photography

6. **Products/packaging**
   - Large visual compositions
   - Product/category hierarchy
   - Avoid ecommerce-style grids

7. **Client/trust**
   - Restrained client logo presentation
   - Credibility rather than decorative logo-wall treatment

8. **Testimonial/proof**
   - Strong typography
   - Customer statement

9. **Final CTA**
   - Clear B2B conversion action
   - Request a quote/contact

10. **Footer**
   - Minimal
   - Structured
   - Company identity
   - Navigation
   - Contact details
   - WhatsApp/social presence

This is a **visual direction**, not a requirement to copy these sections literally or invent content that does not exist in WordPress.

---

## 9. Responsive Direction

Mobile is not merely a stacked desktop layout.

Preserve:

- Typography hierarchy
- Photography impact
- Editorial rhythm
- Clear CTA
- Comfortable spacing
- Strong visual hierarchy

Responsive composition should intentionally adapt the grid, typography, imagery, and content order.

---

## 10. Explicitly Avoid

The redesign must not drift toward:

- Generic corporate websites
- SaaS aesthetics
- Startup aesthetics
- Glassmorphism
- Large gradient backgrounds
- Excessive rounded cards
- Excessive shadows
- Cartoon illustrations
- Overly futuristic UI
- Excessive decorative animation
- Generic stock photography
- Elementor-style layouts
- Astra-style presentation
- Existing website visual hierarchy
- Copying legacy CSS/layout patterns

---

## 11. Content & Architecture Guardrails

The visual redesign must respect the existing headless architecture.

### Preserve

- WordPress as content source of truth
- Important existing routes:
  - `/`
  - `/about-us/`
  - `/contact/`
  - `/services/`
  - `/industries/`
- WordPress media as the current media source
- WordPress navigation as the navigation source

### Do not assume

- Missing page 596 content
- Unknown Elementor private data
- Unknown global templates
- Unknown SEO plugin metadata
- Unknown redirect rules

### Page 596

`/industries/` / WordPress page **596** remains a documented migration exception.

Do not fabricate its content to make the design appear complete.

---

## 12. Agent Guardrail

Before making design or implementation decisions, verify that the decision is consistent with this document.

If an implementation conflicts with this direction, **stop and ask for confirmation rather than silently changing the visual direction**.

This document is the visual direction contract for the redesign.
