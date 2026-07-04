# Footer contact redesign: QR modal on desktop, direct links on mobile

**Date:** 2026-07-04
**Status:** Approved

## Problem

The footer currently shows two always-visible QR code figures (WhatsApp + Instagram) on
`sm:` and larger screens. This clutters the footer and duplicates the buttons above them.

## Behavior

- Remove both inline QR figures from `Footer.astro`. Remove the now-unused `instagramQr`
  entry from `src/data/site.ts` (keep `whatsappQr` — the modal uses it).
- **Instagram button**: plain link to the profile on all devices. No modal, no QR.
- **WhatsApp button**: keeps its `href` to the `wa.me` general-enquiry link so it works
  without JavaScript and on mobile. A small inline script intercepts the click only on
  desktop-like devices, detected via `matchMedia('(hover: hover) and (pointer: fine)')`
  — a more reliable "can't just tap into WhatsApp" signal than screen width. On
  touch/mobile devices the click passes through and redirects directly, no popup.

## The modal (desktop only)

- Native `<dialog>` element rendered in `Footer.astro`. No React island — the site's
  only hydration is the image grid, and `<dialog>` gives backdrop, Esc-to-close, and
  focus containment for free.
- Content, styled to the site's warm editorial look (canvas background, gold border,
  terracotta accents):
  - Heading: "Chat with us on WhatsApp"
  - The existing WhatsApp QR image (`site.whatsappQr`) at ~220px
  - Instruction: "Scan with your phone camera to start chatting"
  - Fallback link underneath: "Or open WhatsApp Web →" pointing at the same `wa.me`
    link (for users with WhatsApp Web / desktop app)
  - A ✕ close button
- Closes on ✕, Esc, or clicking the backdrop.

## Out of scope

- Navbar and product-page WhatsApp CTAs keep their current direct `wa.me` behavior
  (decided: footer only).
- No new QR assets; reuse `/pictures/Whatsapp_QR_CODE_PRERANA.png`.

## Verification

- Desktop (fine pointer): clicking footer WhatsApp opens the modal; Esc/backdrop/✕
  close it; fallback link opens `wa.me` in a new tab; Instagram navigates directly.
- Mobile (coarse pointer / touch emulation): both buttons navigate directly, no modal.
- No inline QR figures remain in the footer.
