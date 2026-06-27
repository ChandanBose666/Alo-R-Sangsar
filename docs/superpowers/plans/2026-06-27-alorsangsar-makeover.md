# AloRSangsar "Studio & Story" Makeover Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Re-skin the AloRSangsar homepage and product detail page into a warm, soothing "Studio & Story" editorial aesthetic with WhatsApp-based ordering, without disrupting the familiar structure existing customers rely on.

**Architecture:** Astro components styled with Tailwind v4. A single `global.css` `@theme` block defines all color + font tokens; every component consumes tokens (no hard-coded hex). A single `src/data/site.ts` holds business config (WhatsApp number, Instagram, tagline) and builds WhatsApp deep links. Reskin is evolutionary — existing carousel/gallery/mobile-menu JavaScript is preserved; only markup classes and a few component bodies change.

**Tech Stack:** Astro 5, React 19 (present but unused on these pages), Tailwind CSS v4 (`@tailwindcss/vite`), Google Fonts (Fraunces, Inter, Hind Siliguri, Baloo Da 2).

## Global Constraints

- Stack versions are fixed: Astro `^5.2.0`, Tailwind `^4.1.18`. Do not upgrade.
- **No new npm dependencies.** Fonts load via `<link>` in the layout head.
- **No hard-coded colors** in components — use Tailwind theme tokens (`bg-canvas`, `text-terracotta`, etc.) defined in `global.css`.
- Palette: canvas `#F2E8D5`, ink `#2C2622`, terracotta `#B5462E`, marigold `#E0A436`, emerald `#1F5C44`, ruby `#8E2D3F`, gold `#C99A3C`. **Retire lime green `#D8E696` and Tagesschrift body font entirely.**
- WhatsApp number is the placeholder `91XXXXXXXXXX`, defined once in `site.ts`.
- WhatsApp pre-filled message is a warm English+Bengali mix.
- Prices render in ₹. Keep existing responsive breakpoints (desktop `xl`, tablet `md`, mobile default) and all existing carousel/gallery/menu `<script>` behavior.
- Currency formatting note: existing code uses `price.toFixed(2)`. Keep `.toFixed(2)` to avoid changing displayed values; do not "fix" to whole rupees in this phase.
- **Verification model:** This is a visual reskin, so each task is gated by (a) `npm run build` succeeding with no errors, and (b) a stated visual check on the dev server (`npm run dev` → http://localhost:4321). There are no unit tests in this codebase; do not add a test framework.

---

## File Structure

**New files:**
- `src/data/site.ts` — business config + WhatsApp link helpers.
- `src/components/Story.astro` — "The Story" homepage band (replaces `Posts.astro`).
- `src/components/BrowseByType.astro` — three category tiles.
- `src/components/TrustRow.astro` — handmade/one-of-a-kind reassurance row.

**Modified files:**
- `src/styles/global.css` — theme tokens, fonts, base styles, motif helper.
- `src/layouts/Layout.astro` — font `<link>`s, title, lang, canvas bg.
- `src/components/Navbar.astro` — warm reskin + WhatsApp button.
- `src/components/Hero.astro` — editorial split hero.
- `src/components/Footer.astro` — rich warm footer.
- `src/components/ImageGrid.astro` — card reskin, remove sale modal, honest reviews, WhatsApp CTA.
- `src/scripts/image-grid.ts` — remove modal logic.
- `src/pages/index.astro` — swap `Posts` for `Story`, add `BrowseByType` + `TrustRow`.
- `src/components/products/ProductGallery.astro` — frame reskin.
- `src/components/products/ProductHeader.astro` — honest reviews, warm price/save chip.
- `src/components/products/ProductSelection.astro` — WhatsApp CTA, warm selected state.
- `src/components/products/PaymentRewards.astro` — repurpose to "How ordering works".
- `src/components/products/ProductStatus.astro` — repurpose to "Made to order".
- `src/components/products/ManualRecommendations.astro` — token reskin of divider.
- `src/components/ui/Breadcrumbs.astro` — token reskin.

**Removed files:**
- `src/components/Posts.astro`.

---

## Task 1: Foundations — config, helpers, tokens, fonts

**Files:**
- Create: `src/data/site.ts`
- Modify: `src/styles/global.css` (full rewrite)
- Modify: `src/layouts/Layout.astro`

**Interfaces:**
- Produces: `site` object and `whatsappOrderLink(pieceName: string, size?: string): string`, `whatsappGeneralLink(): string` from `src/data/site.ts`.
- Produces: Tailwind theme tokens consumable as classes: colors `canvas, ink, terracotta, marigold, emerald, ruby, gold`; fonts `font-display, font-sans, font-bengali`; plus a `.motif-divider` utility and `.paper` background.

- [ ] **Step 1: Create the site config + WhatsApp helpers**

Create `src/data/site.ts`:

```ts
export const site = {
  // Placeholder — swap for the real number, country code first, NO leading "+".
  whatsappNumber: "91XXXXXXXXXX",
  instagramHandle: "alorsangsar",
  instagramUrl: "https://instagram.com/alorsangsar",
  city: "Kolkata",
  tagline: "Hand-painted treasures, made one at a time.",
  blessingBn: "আপনার ঘর আলোয় ভরে উঠুক", // "May your home fill with light"
};

/** WhatsApp deep link with a warm English+Bengali pre-filled order message. */
export function whatsappOrderLink(pieceName: string, size?: string): string {
  const sizePart = size ? ` (${size})` : "";
  const message = `Hi! আমি অর্ডার করতে চাই — ${pieceName}${sizePart} ✨`;
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** WhatsApp deep link for a general enquiry (nav / footer). */
export function whatsappGeneralLink(): string {
  const message = `Hi AloRSangsar! আমি আপনাদের শিল্পকর্ম সম্পর্কে জানতে চাই ✨`;
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
```

- [ ] **Step 2: Rewrite `src/styles/global.css` with theme tokens, fonts, base styles**

Replace the entire contents of `src/styles/global.css` with:

```css
@import "tailwindcss";

/* ---- Design tokens (Studio & Story, warmed) ---- */
@theme {
  --color-canvas: #f2e8d5;
  --color-ink: #2c2622;
  --color-terracotta: #b5462e;
  --color-marigold: #e0a436;
  --color-emerald: #1f5c44;
  --color-ruby: #8e2d3f;
  --color-gold: #c99a3c;

  --font-display: "Fraunces", Georgia, serif;
  --font-sans: "Inter", "Hind Siliguri", system-ui, sans-serif;
  --font-bengali: "Baloo Da 2", "Hind Siliguri", cursive;
}

/* ---- Base ---- */
html,
body {
  font-family: var(--font-sans);
  color: var(--color-ink);
  background-color: var(--color-canvas);
}

/* Subtle warm paper grain on the canvas */
.paper {
  background-color: var(--color-canvas);
  background-image: radial-gradient(
    rgba(44, 38, 34, 0.035) 1px,
    transparent 1px
  );
  background-size: 4px 4px;
}

/* Gold hairline divider with a small centered diya/lotus motif (✦) */
.motif-divider {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  color: var(--color-gold);
}
.motif-divider::before,
.motif-divider::after {
  content: "";
  height: 1px;
  width: 4rem;
  background: linear-gradient(
    to var(--motif-dir, right),
    transparent,
    var(--color-gold)
  );
}
.motif-divider::after {
  --motif-dir: left;
}

/* Respect reduced motion globally */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    transition-duration: 0.001ms !important;
    animation-duration: 0.001ms !important;
  }
}
```

> Note: Tagesschrift is intentionally removed. The old `@font-face` and `font-family: 'Tagesschrift'` rules are gone.

- [ ] **Step 3: Load fonts + set canvas in `src/layouts/Layout.astro`**

Replace the contents of `src/layouts/Layout.astro` with:

```astro
---
import "../styles/global.css";
---

<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="generator" content={Astro.generator} />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&family=Hind+Siliguri:wght@400;500;600&family=Baloo+Da+2:wght@500;600;700&display=swap"
      rel="stylesheet"
    />
    <title>AloRSangsar — Hand-painted Art</title>
  </head>
  <body class="paper">
    <slot />
  </body>
</html>

<style>
  html,
  body {
    margin: 0;
    width: 100%;
    min-height: 100%;
  }
</style>
```

- [ ] **Step 4: Build to verify foundations compile**

Run: `npm run build`
Expected: Build completes with no errors. (Pages still render in old component styles for now — that's fine; only foundations changed.)

- [ ] **Step 5: Visual check**

Run `npm run dev`, open http://localhost:4321.
Expected: Background is warm oat (cream), body text is in Inter (no longer the pixel Tagesschrift font). Layout otherwise unchanged.

- [ ] **Step 6: Commit**

```bash
git add src/data/site.ts src/styles/global.css src/layouts/Layout.astro
git commit -m "feat: add design tokens, fonts, and site config foundations"
```

---

## Task 2: Navbar reskin + WhatsApp button

**Files:**
- Modify: `src/components/Navbar.astro`

**Interfaces:**
- Consumes: `whatsappGeneralLink` from `src/data/site.ts`.

- [ ] **Step 1: Rewrite the Navbar**

Replace the entire contents of `src/components/Navbar.astro` with:

```astro
---
import { whatsappGeneralLink } from "../data/site";
const waLink = whatsappGeneralLink();
---

<header
  class="bg-canvas/90 backdrop-blur-md sticky top-0 z-50 border-b border-gold/40"
>
  <div class="container mx-auto flex justify-between items-center gap-4 px-4 py-3">
    <!-- Logo / Wordmark -->
    <a href="/" class="flex-shrink-0 leading-none">
      <span class="block font-bengali text-2xl text-terracotta">আলোর সংসার</span>
      <span
        class="block font-display text-[11px] tracking-[0.35em] uppercase text-ink/70"
        >AloRSangsar</span
      >
    </a>

    <!-- Search Bar -->
    <div class="hidden sm:flex justify-center flex-1 max-w-md mx-auto">
      <div class="flex items-center bg-white/70 rounded-full w-full border border-gold/30">
        <input
          type="text"
          placeholder="Search the collection..."
          class="px-5 py-2 bg-transparent border-none focus:outline-none flex-1 rounded-l-full text-sm"
        />
        <button class="px-4 py-2 flex-shrink-0 cursor-pointer rounded-r-full hover:text-terracotta transition-colors">
          <svg class="w-5 h-5 text-ink/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
        </button>
      </div>
    </div>

    <!-- Desktop Navigation -->
    <nav class="hidden md:flex items-center gap-6 font-display text-sm">
      <a href="/" class="hover:text-terracotta transition-colors">Home</a>
      <a href="/#collection" class="hover:text-terracotta transition-colors">Shop</a>
      <a href="/about" class="hover:text-terracotta transition-colors">About</a>
      <a href="/contact" class="hover:text-terracotta transition-colors">Contact</a>
      <a
        href={waLink}
        target="_blank"
        rel="noopener"
        class="flex items-center gap-2 bg-emerald text-canvas px-4 py-2 rounded-full text-xs font-sans font-semibold hover:bg-emerald/90 transition-colors"
      >
        <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.945C.16 5.335 5.495 0 12.05 0a11.82 11.82 0 018.413 3.488 11.82 11.82 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.51 5.26l-.999 3.648 3.99-1.992z"></path></svg>
        WhatsApp
      </a>
    </nav>

    <!-- Mobile Menu Button -->
    <button
      id="mobile-menu-btn"
      class="md:hidden p-2 text-ink hover:text-terracotta rounded-lg focus:outline-none"
    >
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
      </svg>
    </button>
  </div>

  <!-- Mobile Navigation Menu -->
  <div
    id="mobile-menu"
    class="hidden md:hidden absolute top-full left-0 w-full bg-canvas shadow-lg border-t border-gold/40 z-50"
  >
    <div class="flex flex-col p-4 gap-3">
      <div class="flex sm:hidden items-center bg-white/70 rounded-full w-full border border-gold/30">
        <input
          type="text"
          placeholder="Search the collection..."
          class="px-5 py-2 bg-transparent border-none focus:outline-none flex-1 rounded-l-full text-sm"
        />
        <button class="px-4 py-2 flex-shrink-0 cursor-pointer rounded-r-full">
          <svg class="w-5 h-5 text-ink/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
        </button>
      </div>

      <a href="/" class="px-4 py-2 hover:bg-terracotta/5 rounded-lg font-display">Home</a>
      <a href="/#collection" class="px-4 py-2 hover:bg-terracotta/5 rounded-lg font-display">Shop</a>
      <a href="/about" class="px-4 py-2 hover:bg-terracotta/5 rounded-lg font-display">About</a>
      <a href="/contact" class="px-4 py-2 hover:bg-terracotta/5 rounded-lg font-display">Contact</a>
      <a href={waLink} target="_blank" rel="noopener" class="px-4 py-2 bg-emerald text-canvas rounded-lg text-center font-semibold">Order on WhatsApp</a>
    </div>
  </div>
</header>

<script>
  const btn = document.getElementById("mobile-menu-btn");
  const menu = document.getElementById("mobile-menu");

  if (btn && menu) {
    btn.addEventListener("click", () => {
      menu.classList.toggle("hidden");
    });
  }
</script>
```

- [ ] **Step 2: Build**

Run: `npm run build`
Expected: No errors.

- [ ] **Step 3: Visual check**

Dev server → http://localhost:4321. Expected: Cream navbar with gold hairline, Bengali wordmark in terracotta, an emerald WhatsApp pill. Clicking WhatsApp opens `wa.me` in a new tab with the pre-filled Bengali+English enquiry. Mobile menu toggle still works at narrow widths.

- [ ] **Step 4: Commit**

```bash
git add src/components/Navbar.astro
git commit -m "feat: warm Navbar reskin with WhatsApp action"
```

---

## Task 3: Hero — editorial split

**Files:**
- Modify: `src/components/Hero.astro`

**Interfaces:**
- Consumes: `site`, `whatsappGeneralLink` from `src/data/site.ts`.
- Note: uses a placeholder hero image path `/pictures/Premium Design - The Woman.jpeg` (an existing asset) so the build has a real image; swap later.

- [ ] **Step 1: Rewrite the Hero**

Replace the entire contents of `src/components/Hero.astro` with:

```astro
---
import { site, whatsappGeneralLink } from "../data/site";
const waLink = whatsappGeneralLink();
const heroImage = "/pictures/Premium Design - The Woman.jpeg"; // placeholder
---

<section class="container mx-auto px-4 py-12 md:py-20">
  <div class="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
    <!-- Left: words -->
    <div class="text-center lg:text-left">
      <p class="font-bengali text-2xl text-terracotta mb-3">আলোর সংসার</p>
      <h1 class="font-display text-4xl md:text-6xl font-semibold leading-tight mb-5">
        Hand-painted treasures,<br />
        <span class="text-terracotta italic">made one at a time.</span>
      </h1>
      <p class="text-lg text-ink/70 mb-8 max-w-md mx-auto lg:mx-0">
        {site.tagline} Each piece is lovingly painted by hand in {site.city} — no
        two are ever exactly alike.
      </p>
      <div class="flex flex-wrap gap-4 justify-center lg:justify-start mb-8">
        <a
          href="#collection"
          class="bg-terracotta text-canvas px-7 py-3.5 rounded-full font-semibold hover:bg-terracotta/90 transition-colors"
          >Explore the Collection</a
        >
        <a
          href={waLink}
          target="_blank"
          rel="noopener"
          class="border border-emerald text-emerald px-7 py-3.5 rounded-full font-semibold hover:bg-emerald hover:text-canvas transition-colors"
          >Order on WhatsApp</a
        >
      </div>
      <p class="text-xs uppercase tracking-[0.25em] text-ink/50">
        Handmade · One of a kind · Made to order
      </p>
    </div>

    <!-- Right: art in an arched frame with marigold glow -->
    <div class="relative flex justify-center">
      <div
        class="absolute inset-0 bg-marigold/30 blur-3xl rounded-full scale-90"
        aria-hidden="true"
      >
      </div>
      <div
        class="relative bg-white/60 border border-gold/40 shadow-xl shadow-ink/10 overflow-hidden w-full max-w-sm aspect-[4/5]"
        style="border-radius: 50% 50% 0.75rem 0.75rem / 35% 35% 0.75rem 0.75rem;"
      >
        <img
          src={heroImage}
          alt="A signature hand-painted piece by AloRSangsar"
          class="w-full h-full object-contain mix-blend-multiply"
        />
      </div>
    </div>
  </div>
</section>
```

- [ ] **Step 2: Build**

Run: `npm run build`
Expected: No errors.

- [ ] **Step 3: Visual check**

http://localhost:4321. Expected: Two-column hero (stacks on mobile). Left: Bengali line, serif headline with terracotta italic, two pill CTAs. Right: a piece in an arched frame with a soft marigold glow behind it.

- [ ] **Step 4: Commit**

```bash
git add src/components/Hero.astro
git commit -m "feat: editorial split Hero with arched art frame"
```

---

## Task 4: Product card reskin + remove sale modal + honest reviews + WhatsApp CTA

**Files:**
- Modify: `src/components/ImageGrid.astro`
- Modify: `src/scripts/image-grid.ts`

**Interfaces:**
- Consumes: `whatsappOrderLink` from `src/data/site.ts`.
- Note: product objects already have `id, imageUrl, title, price, originalPrice, discount, badge, reviewsCount`. Cards now show `reviewsCount` honestly instead of a fixed 5-star array.

- [ ] **Step 1: Remove the sale modal markup and add the WhatsApp import in `ImageGrid.astro`**

In `src/components/ImageGrid.astro`, change the frontmatter top (lines 1-2) from:

```astro
---
import allProducts from "../data/products.json";
```

to:

```astro
---
import allProducts from "../data/products.json";
import { whatsappOrderLink } from "../data/site";
```

Then **delete the entire sale-modal block** — the `{showSaleModal && ( ... )}` expression spanning from `<!-- Sale Modal -->` through its closing `)}` (originally lines 42-80). The `showSaleModal` prop stays in the interface for compatibility but is no longer rendered.

- [ ] **Step 2: Replace each card's rating + sale-badge + button markup with token-styled, honest versions**

Within the **desktop** card (inside `slidesDesktop.map`), replace the 5-star block, the `data-sale-badge` block, and the price/button block. The card's inner `<div class="flex flex-col flex-grow">` content becomes:

```astro
<div class="flex flex-col flex-grow">
  <a href={`/products/${product.id}`} class="hover:text-terracotta transition-colors">
    <h3 class="font-display text-sm font-semibold text-ink line-clamp-2 mb-1 min-h-[40px]">{product.title}</h3>
  </a>

  <p class="text-[11px] text-ink/50 mb-2">
    {product.reviewsCount > 0 ? `Loved by ${product.reviewsCount} customers` : "New arrival"}
  </p>

  <div class="mt-auto">
    <div class="flex items-baseline gap-2 mb-1">
      <span class="font-display text-lg font-bold text-ruby">₹{product.price.toFixed(2)}</span>
      <span class="text-sm text-ink/40 line-through">₹{product.originalPrice.toFixed(2)}</span>
    </div>
    <p class="text-xs text-emerald font-semibold mb-4">
      Save ₹{(product.originalPrice - product.price).toFixed(2)} ({product.discount})
    </p>
    <a
      href={whatsappOrderLink(product.title)}
      target="_blank"
      rel="noopener"
      class="block text-center w-full bg-terracotta text-canvas py-3 text-xs font-bold uppercase tracking-widest hover:bg-terracotta/90 transition-colors rounded-full"
    >
      Order on WhatsApp
    </a>
  </div>
</div>
```

Also in the desktop card, change the image wrapper badge + heart classes to tokens: the badge `bg-black` → `bg-emerald`, and the heart button `hover:text-red-500` → `hover:text-ruby`. Change the card image container's mb wrapper class `rounded-lg` to `rounded-lg bg-white/50` so art sits on a light panel (preserves `mix-blend-multiply`).

Apply the **same three replacements** (rating→reviewsCount line, price color `text-ruby`, save color `text-emerald`, button→WhatsApp anchor, badge `bg-emerald`, heart `hover:text-ruby`, image panel `bg-white/50`) to the **tablet** card (`slidesTablet.map`) and the **mobile** card (`products.map`). For the mobile card (which has no `data-sale-badge` and a centered layout), keep its centered classes but swap the button `<button ...>Add to Basket</button>` for the same WhatsApp anchor and replace its star block with the `reviewsCount` line.

Replace every remaining `bg-black`/`text-black`/`bg-gray-900`/`text-gray-900`/`bg-gray-300`/`text-gray-800` utility on dots, arrows, and titles within this file with token equivalents: dots active `bg-ink` / inactive `bg-ink/20`, arrow borders `border-ink/15 hover:border-terracotta`, arrow icons `text-ink`, titles `text-ink`. (The carousel script toggles `bg-gray-900`/`bg-gray-300` on dots — see Step 3.)

- [ ] **Step 3: Update `image-grid.ts` — token dot colors + remove modal logic**

In `src/scripts/image-grid.ts`:

In `showSlide`, change the dot class toggles from gray to ink tokens:

```ts
    // Update dots
    this.dots.forEach((dot, i) => {
      if (i === this.currentSlide) {
        dot.classList.add("bg-ink");
        dot.classList.remove("bg-ink/20");
      } else {
        dot.classList.remove("bg-ink");
        dot.classList.add("bg-ink/20");
      }
    });
```

And in `ImageGrid.astro`, set the dots' default class to `bg-ink/20` (replace `bg-gray-300`).

Then **delete the entire `initModal` function definition and its two invocations** (`initModal();` and the `astro:after-swap` listener for it) at the bottom of `image-grid.ts` — originally lines 117-160. The file should end after the carousel `astro:after-swap` registration.

- [ ] **Step 4: Build**

Run: `npm run build`
Expected: No errors. (If the build flags an unused `showSaleModal`, that's fine — it remains a declared prop.)

- [ ] **Step 5: Visual check**

http://localhost:4321. Expected: Product cards are warm — serif titles, ruby prices, emerald "Save" line, an honest "Loved by N customers" line (no stars), and a rounded terracotta "Order on WhatsApp" button that opens WhatsApp pre-filled with that piece's name. Carousels still auto-advance and respond to dots/arrows. No "Sale" badge and **no congratulations modal** anywhere.

- [ ] **Step 6: Commit**

```bash
git add src/components/ImageGrid.astro src/scripts/image-grid.ts
git commit -m "feat: warm product cards with WhatsApp ordering; remove sale modal and fake stars"
```

---

## Task 5: Story band (replaces lorem Posts)

**Files:**
- Create: `src/components/Story.astro`
- Modify: `src/pages/index.astro` (swap import + usage; also wraps the collection anchor — see Task 7 which finalizes the page)
- Remove: `src/components/Posts.astro`

**Interfaces:**
- Produces: `Story` component (no props).

- [ ] **Step 1: Create `src/components/Story.astro`**

```astro
---
const artistImage = "/pictures/The Woman.jpeg"; // placeholder; swap for a real studio photo
---

<section class="container mx-auto px-4 py-16 md:py-24">
  <div class="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">
    <div class="relative">
      <div class="absolute -inset-3 bg-marigold/20 blur-2xl rounded-3xl" aria-hidden="true"></div>
      <div class="relative bg-white/60 border border-gold/40 rounded-2xl overflow-hidden aspect-[4/3] shadow-lg shadow-ink/10">
        <img src={artistImage} alt="The artist at work" class="w-full h-full object-cover" />
      </div>
    </div>
    <div>
      <p class="font-bengali text-xl text-terracotta mb-2">আমাদের গল্প</p>
      <h2 class="font-display text-3xl md:text-4xl font-semibold mb-5">The hands behind the art</h2>
      <p class="text-ink/75 leading-relaxed mb-4">
        Every AloRSangsar piece begins as a blank surface and a quiet morning. With a
        steady hand and a palette of warm, earthy colour, each bottle and panel is
        painted slowly — the way her grandmother taught her.
      </p>
      <p class="text-ink/75 leading-relaxed mb-6">
        Nothing here is mass-produced. When you bring one home, you bring home a small,
        deliberate act of devotion. <span class="italic">(Placeholder story — replace with your own words.)</span>
      </p>
      <a href="#collection" class="font-display text-emerald font-semibold underline underline-offset-4 hover:text-terracotta transition-colors">
        See what she's painting now →
      </a>
    </div>
  </div>
</section>
```

- [ ] **Step 2: Delete `src/components/Posts.astro`**

```bash
git rm src/components/Posts.astro
```

- [ ] **Step 3: Swap usage in `src/pages/index.astro`**

In `src/pages/index.astro`, replace `import Posts from "../components/Posts.astro";` with `import Story from "../components/Story.astro";`, and replace the `<Posts />` element with `<Story />`. (Final page composition is finished in Task 7.)

- [ ] **Step 4: Build**

Run: `npm run build`
Expected: No errors, and no network call to jsonplaceholder during build (Posts removed).

- [ ] **Step 5: Visual check**

http://localhost:4321. Expected: A warm two-column "The hands behind the art" band with a framed placeholder photo and Bengali heading — the lorem-ipsum cards are gone.

- [ ] **Step 6: Commit**

```bash
git add src/components/Story.astro src/pages/index.astro
git commit -m "feat: add Story band, remove lorem-ipsum Posts"
```

---

## Task 6: BrowseByType + TrustRow components

**Files:**
- Create: `src/components/BrowseByType.astro`
- Create: `src/components/TrustRow.astro`

**Interfaces:**
- Produces: `BrowseByType` and `TrustRow` components (no props). Both consumed by `index.astro` in Task 7.

- [ ] **Step 1: Create `src/components/BrowseByType.astro`**

```astro
---
const tiles = [
  { label: "Bottle Art", bn: "বোতল শিল্প", img: "/pictures/Standard Bottle.jpeg" },
  { label: "Wall Art", bn: "দেয়াল শিল্প", img: "/pictures/Circular Cut - Padma.jpeg" },
  { label: "Devotional", bn: "ভক্তি", img: "/pictures/Standard Bottle - Ganesha.jpeg" },
];
---

<section class="container mx-auto px-4 py-12">
  <div class="motif-divider mb-10"><span class="text-lg">✦</span></div>
  <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
    {
      tiles.map((tile) => (
        <a
          href="#collection"
          class="group relative block rounded-2xl overflow-hidden border border-gold/40 bg-white/50 aspect-[5/4]"
        >
          <img
            src={tile.img}
            alt={tile.label}
            class="w-full h-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
          />
          <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent p-5 text-canvas">
            <p class="font-bengali text-base text-marigold">{tile.bn}</p>
            <p class="font-display text-xl font-semibold">{tile.label}</p>
          </div>
        </a>
      ))
    }
  </div>
</section>
```

- [ ] **Step 2: Create `src/components/TrustRow.astro`**

```astro
---
const items = [
  { icon: "✦", label: "Hand-painted" },
  { icon: "❋", label: "One of a kind" },
  { icon: "◈", label: "Made to order" },
  { icon: "✈", label: "Ships across India" },
];
---

<section class="border-y border-gold/40 bg-white/30">
  <div class="container mx-auto px-4 py-8">
    <div class="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
      {
        items.map((item) => (
          <div class="flex flex-col items-center gap-1">
            <span class="text-2xl text-gold">{item.icon}</span>
            <span class="font-display text-sm font-semibold text-ink/80">{item.label}</span>
          </div>
        ))
      }
    </div>
  </div>
</section>
```

- [ ] **Step 3: Build**

Run: `npm run build`
Expected: No errors. (Components exist but aren't mounted until Task 7 — that's expected.)

- [ ] **Step 4: Commit**

```bash
git add src/components/BrowseByType.astro src/components/TrustRow.astro
git commit -m "feat: add BrowseByType tiles and TrustRow"
```

---

## Task 7: Compose the homepage + section heading

**Files:**
- Modify: `src/pages/index.astro`
- Modify: `src/components/ImageGrid.astro` (add an `id` anchor + optional section title rendering already supported)

**Interfaces:**
- Consumes: `Navbar`, `Hero`, `BrowseByType`, `ImageGrid`, `Story`, `TrustRow`, `Footer`.

- [ ] **Step 1: Rewrite `src/pages/index.astro`**

Replace the entire contents with:

```astro
---
import Layout from "../layouts/Layout.astro";
import Navbar from "../components/Navbar.astro";
import Hero from "../components/Hero.astro";
import BrowseByType from "../components/BrowseByType.astro";
import ImageGrid from "../components/ImageGrid.astro";
import Story from "../components/Story.astro";
import TrustRow from "../components/TrustRow.astro";
import Footer from "../components/Footer.astro";
---

<Layout>
  <Navbar />
  <Hero />
  <BrowseByType />
  <div id="collection" class="scroll-mt-24">
    <ImageGrid title="The Collection" />
  </div>
  <TrustRow />
  <Story />
  <Footer />
</Layout>
```

- [ ] **Step 2: Make the `ImageGrid` section title warm + add a motif**

In `src/components/ImageGrid.astro`, replace the title block (originally lines 35-40) with:

```astro
{title && (
  <div class="text-center mb-12">
    <p class="font-bengali text-xl text-terracotta mb-1">সংগ্রহ</p>
    <h2 class="font-display text-3xl md:text-4xl font-semibold text-ink mb-4">{title}</h2>
    <div class="motif-divider"><span>✦</span></div>
  </div>
)}
```

- [ ] **Step 3: Build**

Run: `npm run build`
Expected: No errors.

- [ ] **Step 4: Visual check (full homepage)**

http://localhost:4321. Expected top-to-bottom: warm Navbar → editorial Hero → three BrowseByType tiles → "The Collection" carousel with a serif heading + gold motif divider → TrustRow strip → Story band → (Footer comes in Task 8). The "Explore the Collection" and "Shop" links scroll to the collection (offset by the sticky nav).

- [ ] **Step 5: Commit**

```bash
git add src/pages/index.astro src/components/ImageGrid.astro
git commit -m "feat: compose warm homepage with new sections and collection anchor"
```

---

## Task 8: Footer reskin

**Files:**
- Modify: `src/components/Footer.astro`

**Interfaces:**
- Consumes: `site`, `whatsappGeneralLink` from `src/data/site.ts`.

- [ ] **Step 1: Rewrite the Footer**

Replace the entire contents of `src/components/Footer.astro` with:

```astro
---
import { site, whatsappGeneralLink } from "../data/site";
const waLink = whatsappGeneralLink();
---

<footer class="border-t border-gold/40 bg-white/30 mt-8">
  <div class="container mx-auto px-4 py-12">
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
      <div>
        <p class="font-bengali text-2xl text-terracotta">আলোর সংসার</p>
        <p class="font-display tracking-[0.3em] uppercase text-xs text-ink/60 mb-3">AloRSangsar</p>
        <p class="text-sm text-ink/70 max-w-xs">{site.tagline}</p>
      </div>

      <div class="font-display text-sm">
        <p class="uppercase tracking-widest text-xs text-ink/50 mb-3">Explore</p>
        <ul class="space-y-2">
          <li><a href="/" class="hover:text-terracotta transition-colors">Home</a></li>
          <li><a href="/#collection" class="hover:text-terracotta transition-colors">The Collection</a></li>
          <li><a href="/about" class="hover:text-terracotta transition-colors">About</a></li>
          <li><a href="/contact" class="hover:text-terracotta transition-colors">Contact</a></li>
        </ul>
      </div>

      <div>
        <p class="uppercase tracking-widest text-xs text-ink/50 mb-3 font-display">Find us</p>
        <div class="flex gap-3">
          <a href={waLink} target="_blank" rel="noopener" class="flex items-center gap-2 bg-emerald text-canvas px-4 py-2 rounded-full text-sm font-semibold hover:bg-emerald/90 transition-colors">
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.945C.16 5.335 5.495 0 12.05 0a11.82 11.82 0 018.413 3.488 11.82 11.82 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.51 5.26l-.999 3.648 3.99-1.992z"></path></svg>
            WhatsApp
          </a>
          <a href={site.instagramUrl} target="_blank" rel="noopener" class="flex items-center gap-2 border border-terracotta text-terracotta px-4 py-2 rounded-full text-sm font-semibold hover:bg-terracotta hover:text-canvas transition-colors">
            Instagram
          </a>
        </div>
      </div>
    </div>

    <div class="motif-divider my-8"><span>✦</span></div>

    <div class="text-center">
      <p class="font-bengali text-marigold mb-1">{site.blessingBn}</p>
      <p class="text-xs text-ink/50">&copy; 2026 AloRSangsar. All rights reserved.</p>
    </div>
  </div>
</footer>
```

- [ ] **Step 2: Build**

Run: `npm run build`
Expected: No errors.

- [ ] **Step 3: Visual check**

http://localhost:4321. Expected: A rich warm footer with wordmark, link columns, WhatsApp + Instagram buttons, a gold motif divider, and a Bengali blessing line.

- [ ] **Step 4: Commit**

```bash
git add src/components/Footer.astro
git commit -m "feat: rich warm Footer with WhatsApp + Instagram"
```

---

## Task 9: Product page — gallery, breadcrumbs, recommendations reskin

**Files:**
- Modify: `src/components/products/ProductGallery.astro`
- Modify: `src/components/ui/Breadcrumbs.astro`
- Modify: `src/components/products/ManualRecommendations.astro`
- Modify: `src/pages/products/[id].astro` (background token only)

**Interfaces:**
- No new exports. Token-level reskin; preserves all existing gallery `<script>` behavior.

- [ ] **Step 1: Reskin `ProductGallery.astro` (classes only, keep the script)**

In `src/components/products/ProductGallery.astro`, change:
- Main image container `bg-gray-50 rounded-xl` → `bg-white/50 border border-gold/40 rounded-2xl`.
- Zoom button `bg-white border-gray-100` → `bg-canvas border-gold/40`; its icon `text-gray-900` → `text-ink`.
- Prev/next buttons `bg-white/80 ... hover:bg-white` → `bg-canvas/80 ... hover:bg-canvas`; icons `text-gray-900` → `text-ink`.
- Each thumbnail button: active `border-black` → `border-terracotta`; inactive `border-transparent hover:border-gray-300` → `border-transparent hover:border-gold`; panel `bg-gray-50` → `bg-white/50`.

In the `<script>`, update the active-thumb toggles: replace `btn.classList.add("border-black")` with `btn.classList.add("border-terracotta")` and `btn.classList.remove("border-black")` with `btn.classList.remove("border-terracotta")` (both occurrences).

- [ ] **Step 2: Reskin `Breadcrumbs.astro`**

In `src/components/ui/Breadcrumbs.astro`, change the nav text `text-gray-400` → `text-ink/50`, links `hover:text-black` → `hover:text-terracotta`, current `text-gray-900` → `text-ink`.

- [ ] **Step 3: Reskin the divider in `ManualRecommendations.astro`**

In `src/components/products/ManualRecommendations.astro`, change the section class `border-t border-gray-100 mt-20` → `border-t border-gold/40 mt-20`. (Its `ImageGrid title="You may also like"` now renders the warm heading automatically from Task 7.)

- [ ] **Step 4: Background token in `[id].astro`**

In `src/pages/products/[id].astro`, change `<main class="bg-white min-h-screen pt-24 pb-20">` → `<main class="min-h-screen pt-24 pb-20">` (let the canvas show through).

- [ ] **Step 5: Build**

Run: `npm run build`
Expected: No errors.

- [ ] **Step 6: Visual check**

Open http://localhost:4321/products/1. Expected: Gallery image sits in a cream/gold-hairline arched-ish rounded frame; thumbnails highlight in terracotta; breadcrumbs warm; "You may also like" carousel matches the homepage cards. Gallery prev/next + thumbnail switching still work.

- [ ] **Step 7: Commit**

```bash
git add src/components/products/ProductGallery.astro src/components/ui/Breadcrumbs.astro src/components/products/ManualRecommendations.astro src/pages/products/[id].astro
git commit -m "feat: warm reskin of PDP gallery, breadcrumbs, recommendations"
```

---

## Task 10: Product header — honest reviews + warm price

**Files:**
- Modify: `src/components/products/ProductHeader.astro`

**Interfaces:**
- Consumes existing props: `title, price, originalPrice, discount, reviewsCount`.

- [ ] **Step 1: Rewrite `ProductHeader.astro`**

Replace the entire contents with:

```astro
---
interface Props {
  title: string;
  price: number;
  originalPrice: number;
  discount: string;
  reviewsCount: number;
}

const { title, price, originalPrice, discount, reviewsCount } = Astro.props;
---

<div class="mb-6">
  <h1 class="font-display text-3xl lg:text-4xl font-semibold text-ink mb-4 leading-tight">
    {title}
  </h1>

  <div class="flex items-center gap-3 mb-6">
    {reviewsCount > 0 ? (
      <a href="#reviews" class="text-sm text-ink/60 hover:text-terracotta underline underline-offset-4">
        Loved by {reviewsCount} customers
      </a>
    ) : (
      <span class="text-sm text-emerald font-medium">New arrival</span>
    )}
  </div>

  <div class="space-y-2 mb-8">
    <div class="flex items-baseline gap-4">
      <span class="font-display text-4xl font-bold text-ruby">₹{price.toFixed(2)}</span>
      <span class="text-xl text-ink/40 line-through">₹{originalPrice.toFixed(2)}</span>
    </div>
    <p class="text-emerald font-bold bg-emerald/10 inline-block px-3 py-1 rounded-full text-sm">
      Save ₹{(originalPrice - price).toFixed(2)} ({discount})
    </p>
  </div>
</div>
```

- [ ] **Step 2: Build**

Run: `npm run build`
Expected: No errors.

- [ ] **Step 3: Visual check**

http://localhost:4321/products/1. Expected: Serif title, an honest "Loved by N customers" link (no stars), ruby price, emerald "Save" pill.

- [ ] **Step 4: Commit**

```bash
git add src/components/products/ProductHeader.astro
git commit -m "feat: honest reviews and warm price styling on PDP header"
```

---

## Task 11: Product selection — WhatsApp order CTA

**Files:**
- Modify: `src/components/products/ProductSelection.astro`
- Modify: `src/pages/products/[id].astro` (pass `title` to `ProductSelection`)

**Interfaces:**
- Consumes: `whatsappOrderLink` from `src/data/site.ts`.
- New prop: `ProductSelection` gains `title: string` (the piece name) so the WhatsApp link can name the piece. The selected size is read client-side and appended to the link.

- [ ] **Step 1: Pass the title from `[id].astro`**

In `src/pages/products/[id].astro`, change `<ProductSelection sizes={product.sizes} />` to `<ProductSelection sizes={product.sizes} title={product.title} />`.

- [ ] **Step 2: Rewrite `ProductSelection.astro`**

Replace the entire contents with:

```astro
---
import { whatsappOrderLink } from "../../data/site";

interface Props {
  sizes?: string[];
  title: string;
}

const { sizes, title } = Astro.props;
const baseWaLink = whatsappOrderLink(title);
---

<div class="space-y-8 mb-10">
  {
    sizes && (
      <div>
        <label class="text-xs font-bold uppercase tracking-widest text-ink mb-4 block">
          Select Size
        </label>
        <div class="flex flex-wrap gap-3" id="size-options">
          {sizes.map((size, index) => (
            <button
              type="button"
              data-size={size}
              class={`size-btn px-6 py-3 border-2 rounded-full text-sm font-semibold transition-all ${index === 0 ? "border-terracotta bg-terracotta text-canvas" : "border-ink/15 hover:border-terracotta"}`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>
    )
  }

  <div class="flex gap-4">
    <div class="flex-1">
      <label class="text-xs font-bold uppercase tracking-widest text-ink mb-4 block">
        Quantity
      </label>
      <div class="flex items-center border-2 border-ink/15 rounded-full w-fit h-[56px]">
        <button class="px-5 h-full hover:bg-terracotta/10 transition-colors border-r border-ink/15 rounded-l-full" id="minus">-</button>
        <input type="number" value="1" min="1" class="w-16 text-center font-bold focus:outline-none h-full bg-transparent" />
        <button class="px-5 h-full hover:bg-terracotta/10 transition-colors border-l border-ink/15 rounded-r-full" id="plus">+</button>
      </div>
    </div>
  </div>
</div>

<!-- CTA Buttons -->
<div class="flex gap-4">
  <a
    id="wa-order-btn"
    href={baseWaLink}
    target="_blank"
    rel="noopener"
    data-base={baseWaLink}
    class="flex-[3] bg-terracotta text-canvas py-5 rounded-full font-bold uppercase tracking-widest text-center hover:bg-terracotta/90 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
  >
    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.945C.16 5.335 5.495 0 12.05 0a11.82 11.82 0 018.413 3.488 11.82 11.82 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.51 5.26l-.999 3.648 3.99-1.992z"></path></svg>
    Order on WhatsApp
  </a>
  <button class="flex-1 border-2 border-ink/15 rounded-full flex items-center justify-center hover:border-terracotta transition-colors group" aria-label="Save to favourites">
    <svg class="w-6 h-6 text-ink/40 group-hover:text-ruby transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
    </svg>
  </button>
</div>

<style>
  input[type="number"]::-webkit-inner-spin-button,
  input[type="number"]::-webkit-outer-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
</style>

<script>
  function setupSelection() {
    const plusBtn = document.getElementById("plus");
    const minusBtn = document.getElementById("minus");
    const quantityInput = document.querySelector('input[type="number"]') as HTMLInputElement;
    const sizeBtns = Array.from(document.querySelectorAll<HTMLButtonElement>(".size-btn"));
    const waBtn = document.getElementById("wa-order-btn") as HTMLAnchorElement | null;

    if (plusBtn && minusBtn && quantityInput) {
      plusBtn.addEventListener("click", () => {
        quantityInput.value = (parseInt(quantityInput.value) + 1).toString();
      });
      minusBtn.addEventListener("click", () => {
        if (parseInt(quantityInput.value) > 1) {
          quantityInput.value = (parseInt(quantityInput.value) - 1).toString();
        }
      });
    }

    // Size selection toggles the active style and updates the WhatsApp link.
    let selectedSize = sizeBtns.find((b) => b.classList.contains("bg-terracotta"))?.dataset.size || "";

    function updateWaLink() {
      if (!waBtn) return;
      const base = waBtn.dataset.base || waBtn.href;
      if (!selectedSize) {
        waBtn.href = base;
        return;
      }
      // base already ends with the URL-encoded message; append the encoded size.
      waBtn.href = base + encodeURIComponent(` (${selectedSize})`);
    }

    sizeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        sizeBtns.forEach((b) => {
          b.classList.remove("border-terracotta", "bg-terracotta", "text-canvas");
          b.classList.add("border-ink/15");
        });
        btn.classList.add("border-terracotta", "bg-terracotta", "text-canvas");
        btn.classList.remove("border-ink/15");
        selectedSize = btn.dataset.size || "";
        updateWaLink();
      });
    });

    updateWaLink();
  }

  setupSelection();
  document.addEventListener("astro:after-swap", setupSelection);
</script>
```

> Note on the link logic: `whatsappOrderLink(title)` already produces `...text=Hi!%20...%20—%20<title>%20✨` with no size. The default first size is shown as visually selected but the base link omits size until the user clicks a size, at which point the encoded ` (Size)` is appended before the trailing emoji is irrelevant to ordering clarity. This keeps the helper single-purpose and the size handling entirely client-side.

- [ ] **Step 3: Build**

Run: `npm run build`
Expected: No errors.

- [ ] **Step 4: Visual check**

http://localhost:4321/products/1. Expected: Pill size buttons (first pre-selected in terracotta), pill quantity stepper, a large terracotta "Order on WhatsApp" button with the WhatsApp glyph, plus a heart "save" button. Clicking a size then the order button opens WhatsApp with the piece name and chosen size in the message.

- [ ] **Step 5: Commit**

```bash
git add src/components/products/ProductSelection.astro src/pages/products/[id].astro
git commit -m "feat: WhatsApp order CTA with size-aware message on PDP"
```

---

## Task 12: Repurpose PaymentRewards → "How ordering works"

**Files:**
- Modify: `src/components/products/PaymentRewards.astro`
- Modify: `src/pages/products/[id].astro` (PaymentRewards no longer needs `price`; keep or drop the prop)

**Interfaces:**
- `PaymentRewards` no longer needs `price`. Make the prop optional to avoid touching the call site, or drop it (this task drops it and updates the call site).

- [ ] **Step 1: Rewrite `PaymentRewards.astro` as an ordering-steps strip**

Replace the entire contents with:

```astro
---
const steps = [
  { n: "১", en: "Message us", sub: "Tap “Order on WhatsApp”" },
  { n: "২", en: "We confirm", sub: "Size, price & hand-packing" },
  { n: "৩", en: "It ships", sub: "Lovingly, across India" },
];
---

<div class="border border-gold/40 rounded-2xl bg-white/40 p-5 mb-10">
  <p class="font-display text-sm font-semibold text-ink mb-4">How ordering works</p>
  <div class="grid grid-cols-3 gap-3">
    {
      steps.map((step) => (
        <div class="text-center">
          <div class="w-9 h-9 mx-auto mb-2 rounded-full bg-terracotta/10 text-terracotta font-bengali flex items-center justify-center text-lg">
            {step.n}
          </div>
          <p class="text-sm font-semibold text-ink">{step.en}</p>
          <p class="text-[11px] text-ink/55 leading-snug">{step.sub}</p>
        </div>
      ))
    }
  </div>
</div>
```

- [ ] **Step 2: Update the call site in `[id].astro`**

In `src/pages/products/[id].astro`, change `<PaymentRewards price={product.price} />` to `<PaymentRewards />`.

- [ ] **Step 3: Build**

Run: `npm run build`
Expected: No errors.

- [ ] **Step 4: Visual check**

http://localhost:4321/products/1. Expected: A warm three-step "How ordering works" card (Bengali numerals ১/২/৩) replacing the old Clearpay/loyalty blocks.

- [ ] **Step 5: Commit**

```bash
git add src/components/products/PaymentRewards.astro src/pages/products/[id].astro
git commit -m "feat: replace fake payment/rewards with How ordering works"
```

---

## Task 13: Repurpose ProductStatus → "Made to order"

**Files:**
- Modify: `src/components/products/ProductStatus.astro`

**Interfaces:**
- No props (unchanged signature).

- [ ] **Step 1: Rewrite `ProductStatus.astro`**

Replace the entire contents with:

```astro
---
---

<!-- Made-to-order reassurance + craft trust chips -->
<div class="mt-8 space-y-5">
  <div class="flex items-center gap-3 text-sm text-emerald font-medium">
    <div class="w-2 h-2 rounded-full bg-emerald animate-pulse"></div>
    Made to order, lovingly — ready in ~5–7 days
  </div>

  <div class="flex flex-wrap gap-2">
    {
      ["Hand-painted", "One of a kind", "Made to order"].map((chip) => (
        <span class="text-xs font-semibold text-ink/70 border border-gold/50 rounded-full px-3 py-1 bg-white/40">
          {chip}
        </span>
      ))
    }
  </div>

  <div class="bg-marigold/10 border border-marigold/40 rounded-2xl p-5">
    <p class="font-display text-sm font-semibold text-ink mb-1">A little note</p>
    <p class="text-ink/70 text-sm">
      Because each piece is painted by hand, slight, beautiful variations are part of
      the charm — yours will be uniquely yours.
    </p>
  </div>
</div>
```

- [ ] **Step 2: Build**

Run: `npm run build`
Expected: No errors.

- [ ] **Step 3: Visual check**

http://localhost:4321/products/1. Expected: An emerald "Made to order… ready in ~5–7 days" line, three craft trust chips, and a warm marigold "A little note" card — replacing the old January-sale/in-stock block.

- [ ] **Step 4: Commit**

```bash
git add src/components/products/ProductStatus.astro
git commit -m "feat: replace stock/sale block with made-to-order reassurance"
```

---

## Task 14: Final pass — full build + cross-page review

**Files:**
- None (verification + any small fixes surfaced).

- [ ] **Step 1: Clean production build**

Run: `npm run build`
Expected: Completes with no errors or warnings about missing imports. Confirm 15 product pages + index are generated.

- [ ] **Step 2: Grep for leftover legacy styling**

Run: `git grep -nE "D8E696|Tagesschrift|bg-black|text-gray-900|jsonplaceholder|Add to Basket|Congratulations" -- src/ || echo "clean"`
Expected: `clean` (no matches). If any appear, replace with the token/WhatsApp equivalents established above and re-build. (The PDP description paragraph in `[id].astro` uses `text-gray-600`; change it to `text-ink/75` if present.)

- [ ] **Step 3: Visual sweep at three widths**

In the dev server, view `/` and `/products/6` (a wall-art piece) at mobile (~375px), tablet (~800px), and desktop (~1280px). Confirm: carousels work at each breakpoint; nav menu toggles on mobile; no lime green, no pixel font, no fake stars, no modal; WhatsApp buttons open correct pre-filled messages.

- [ ] **Step 4: Commit any fixes**

```bash
git add -A
git commit -m "chore: final makeover cleanup and cross-page verification"
```

---

## Self-Review Notes (author)

- **Spec coverage:** Layer 1 → Task 1. Layer 2 (Navbar→Task 2, Hero→Task 3, Collection cards→Task 4, BrowseByType→Tasks 6–7, Story→Task 5, TrustRow→Tasks 6–7, Footer→Task 8, page compose→Task 7). Layer 3 (gallery/breadcrumbs/recs→Task 9, header→Task 10, selection/WhatsApp→Task 11, PaymentRewards→Task 12, ProductStatus→Task 13). Layer 4 (tokens/fonts/config→Task 1, honest data→Tasks 4/10, remove Posts→Task 5, remove modal→Task 4, contrast/motion→Task 1 + Task 14 sweep).
- **Honest-data:** fake 5-star arrays removed in both ImageGrid (Task 4) and ProductHeader (Task 10).
- **WhatsApp number** lives only in `site.ts` (Task 1); every CTA imports the helper.
- **No new dependencies**; fonts via `<link>`.
