# AloRSangsar Website Makeover — Design Spec

**Date:** 2026-06-27
**Status:** Approved (brainstorming complete)

## Context

AloRSangsar (আলোর সংসার — "a world of light") is a live handmade-craft business run by
the user's wife: hand-painted glass bottle art and devotional/spiritual wall pieces
(Ganesha, Krishna, Jagannath, Parvati-Shiv, Lotus), priced in ₹. Stack: Astro 5 +
React 19 + Tailwind v4.

The current site reads like a generic e-commerce template (lime-green navbar, plain
text hero, lorem-ipsum "Latest Posts", fake hardcoded 5-star ratings, a quirky display
font applied to all body text). The makeover gives it the warmth and soul of the craft
it sells.

## Goals

- Re-skin the site into a warm, soothing, editorial "Studio & Story" aesthetic.
- Make ordering effortless via WhatsApp (Phase 1) without a cart/payment system.
- Fix foundational issues: fonts, fake data, dead lorem content, arbitrary colors.
- Keep it **evolutionary, not jarring** — this is a live shop with active customers.
  Navigation and buy-flow stay familiar and intuitive.

## Non-Goals (Phase 2, deferred)

- Real shopping cart, checkout, UPI/Razorpay payment, shipping logic.
- About and Contact pages (nav links exist but pages are out of scope this phase).
- Real content authoring (artist photo, story copy, real review text) — use tasteful
  placeholders, swappable later.

## Scope

Redesign the **two existing pages**: homepage (`src/pages/index.astro`) and product
detail page (`src/pages/products/[id].astro`), plus their components and shared
foundations.

---

## Layer 1 — Design Language ("Studio & Story", warmed)

Airy artisan-magazine feel: warm oat paper canvas, jewel tones used sparingly as ink,
led by terracotta + marigold. Generous whitespace; the art breathes.

### Palette (Tailwind v4 theme tokens in `global.css`)

| Token | Color | Use |
|---|---|---|
| `--color-canvas` | Oat `#F2E8D5` | Page background (subtle paper grain) |
| `--color-ink` | Espresso `#2C2622` | Body & headings (warm near-black, never pure black) |
| `--color-terracotta` | `#B5462E` | Primary accent: primary buttons, heading flourishes |
| `--color-marigold` | `#E0A436` | Warm highlight, glows, "Save" chip |
| `--color-emerald` | `#1F5C44` | Supporting jewel accent (devotional/quiet UI) |
| `--color-ruby` | `#8E2D3F` | Price, emphatic moments |
| `--color-gold` | `#C99A3C` | Hairline rules, dividers, handcrafted sparkle |

Retire the lime green `#D8E696` entirely.

### Typography (three voices)

- **Display (headings):** Fraunces (elegant high-contrast serif) → "art book" feel.
- **Text (body/UI):** a humanist sans that also renders Bengali well (Mukta / Inter).
- **Accent (wordmark + Bengali flourishes):** Bengali display face (Baloo Da 2 /
  Hind Siliguri).
- Retire Tagesschrift from the global body (kills the readability problem).

### Craft details & motion

- Subtle paper grain on canvas; **gold hairline rules** instead of grey borders.
- Soft warm shadows (never hard black); gentle rounded corners.
- A small hand-drawn **diya/lotus motif** as section divider and bullet.
- Quiet motion: fade-and-rise on scroll, slow 1.05× image zoom on hover.
- Respect `prefers-reduced-motion`.

---

## Layer 2 — Homepage

Same familiar top-to-bottom structure, re-skinned and enriched.

1. **Navbar** (evolves in place): warm cream bar with gold hairline underneath
   (no lime block). Logo = আলোর সংসার Bengali wordmark + "AloRSangsar" in serif.
   Search retained. Links: Home · Shop · About · Contact + a small WhatsApp
   icon-button. Sticky, gentle. Mobile menu behavior preserved.
2. **Hero** (major upgrade): editorial split. Left — serif headline + Bengali line +
   one soothing story sentence + two CTAs (**Explore the Collection** terracotta,
   **Order on WhatsApp** outline) + trust line (*handmade · one of a kind · made to
   order*). Right — signature piece (placeholder) in a soft arched frame with marigold
   glow.
3. **The Collection** (existing carousels, re-skinned): same swipe/carousel behavior
   and breakpoints (desktop 5 / tablet 3 / mobile 1). Cards become warm cream tiles
   with gold hairlines, serif titles, ruby price, marigold "Save" chip, honest review
   counts (no fake stars), and a **Order on WhatsApp** button. Opens with a diya/lotus
   motif divider. **The "🎉 Congratulations!" sale modal is removed.**
4. **Browse by type** (new, small): three warm tiles — Bottle Art · Wall Art ·
   Devotional — for quick navigation.
5. **The Story** (replaces lorem `Posts.astro`): warm band with artist-at-work photo
   placeholder + 2–3 placeholder sentences about the maker and her craft.
6. **Trust row** (new, small): Hand-painted · One of a kind · Made to order · Ships
   across India, with tiny motifs.
7. **Footer** (replaces bare one-liner): wordmark, quick links, WhatsApp + Instagram
   buttons, a closing Bengali blessing line, copyright.

---

## Layer 3 — Product Detail Page

Same trusted layout (image left, details right, related below), re-skinned and made
more personal.

- **Breadcrumbs:** soft espresso/gold on oat canvas.
- **Gallery (left):** main image in a soft arched cream frame with marigold glow;
  thumbnail strip; slow 1.05× hover zoom.
- **Details (right):**
  - Serif title + small Bengali subtitle line.
  - Honest social proof: replace fake 5 stars with real review *count* ("Loved by N
    customers") using existing `reviewsCount`.
  - Price in ruby, original struck through, warm marigold "Save ₹X" chip.
  - Description in the readable text font.
  - Craft trust chips: Hand-painted · One of a kind · Made to order.
  - Size selector with warm terracotta "selected" state; quantity stepper retained.
  - **Primary CTA → "Order on WhatsApp"** (terracotta), opening WhatsApp with a
    **pre-filled warm-mix message** (English + Bengali), e.g.
    `Hi! আমি অর্ডার করতে চাই — Mother's Love Bottle (Medium) ✨`, including piece name +
    selected size. Secondary ♡ Save heart beside it.
- **Repurposed sections:**
  - `PaymentRewards` → **"How ordering works"** strip: Message us → we confirm &
    hand-pack → ships across India.
  - `ProductStatus` → warm **"Made to order, lovingly — ready in ~5–7 days"** note.
- **Bottom:** "You may also love…" related carousel (`ManualRecommendations`),
  re-skinned to match.

---

## Layer 4 — Foundations & Cleanups

- **Design tokens:** define palette + fonts as Tailwind v4 `@theme` tokens in
  `global.css`; all components consume tokens (single source of truth).
- **Fonts:** load Fraunces + Bengali-capable text sans + Bengali display; retire
  Tagesschrift from global body.
- **Config:** new `src/data/site.ts` with WhatsApp number (placeholder
  `91XXXXXXXXXX`), Instagram handle, city/tagline — swappable in one file. A helper
  builds the WhatsApp deep link + pre-filled message.
- **Honest data:** drop hardcoded fake 5-star arrays; use real `reviewsCount`.
- **Remove dead content:** delete lorem `Posts.astro` and its live jsonplaceholder
  fetch; replace with the static Story band.
- **Care:** sufficient color contrast for readability/accessibility; gentle motion
  honoring `prefers-reduced-motion`; preserve existing responsive carousel breakpoints
  (mobile-first, since most customers are on phones).

---

## Components Touched (anticipated)

- New: `src/data/site.ts`, `src/components/Story.astro` (replaces `Posts.astro`),
  `src/components/BrowseByType.astro`, `src/components/TrustRow.astro`, a small
  WhatsApp-link helper, optional shared motif/divider snippet.
- Reworked: `global.css`, `Layout.astro`, `Navbar.astro`, `Hero.astro`,
  `Footer.astro`, `ImageGrid.astro` (cards + remove modal), `index.astro`, and PDP
  components (`ProductGallery`, `ProductHeader`, `ProductSelection`, `PaymentRewards`,
  `ProductStatus`, `ManualRecommendations`, `Breadcrumbs`, `[id].astro`).
- Removed: `Posts.astro`.

## Success Criteria

- Homepage and PDP render in the warm "Studio & Story" look across mobile/tablet/desktop.
- No lime green, no Tagesschrift body text, no lorem ipsum, no fake star ratings, no
  sale modal anywhere.
- "Order on WhatsApp" buttons open WhatsApp with a correct pre-filled warm-mix message
  including the piece (and size on PDP), using the placeholder number from `site.ts`.
- Existing carousel/navigation/mobile-menu behaviors still work.
- Colors and fonts are driven by tokens; swapping the WhatsApp number is a one-file edit.
