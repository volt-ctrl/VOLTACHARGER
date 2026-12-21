# VOLTA e-commerce redesign — front-end prototype

A responsive, working front-end prototype of the Volta shopping experience, built from the **Volta Design System 2.0** as the single source of truth.

## Run it

```
node serve.js
```

Open `http://localhost:8080`. No build step, no dependencies.

## What is included

| Page | File | Covers |
|---|---|---|
| Homepage | `index.html` | Announcement, navigation, hero, categories, bestsellers, problem/before-after, how-it-works, benefits, lifestyle, review + numbers, bundles, brand story, FAQs, newsletter/footer |
| Collection | `collection.html` | Headings, category pills, filters, sort, product cards, ratings, availability, quick add |
| Product | `product.html?id=max-lite` | Gallery, variants, pack choices, quantity, add to bag, specs, compatibility, shipping, FAQs, real reviews, related products |
| Cart | `cart.html` | Line items, quantities, variant text, subtotal, cross-sell, secure handoff |

Cart state persists in `localStorage`. **No payment is collected.** Every checkout action links to the real Shopify store (`voltacharger.com/cart`).

## Design foundation

`assets/css/tokens.css` is a copy of the verified Volta Design System 2.0 token block (colour, type, radius, elevation, layout, motion). All component styles in `assets/css/style.css` use only those tokens. Logo files are the real supplied SVGs, placed as files rather than retyped text. Icons are inline Hugeicons-style Stroke Rounded paths, used only where a control needs one. Trustpilot green appears only in the proof line.

## Data integrity — read this

Nothing was invented. Every product name, image, rating, review, spec and price comes from one of two referenced sources:

- **DS** — Volta Design System 2.0 (`DESIGN.md` and the design system site)
- **LIVE** — the live store at `voltacharger.com`

**Currency decision.** You selected £ / UK English as the target, and the design system specifies £ prices. Verified GBP prices exist only for **MAX Lite** (`£33.99` for one set, `£67.98` for three sets, `£101.97` was). Those are used on the featured product. No other product has a verified GBP price in the references, so their **real live-store prices are shown in NGN with the correct symbol** rather than converted or guessed. A merchant GBP price list is needed to make the whole catalogue single-currency. This is stated in the footer and on the collection and cart pages.

**Claims.** Only design-system-approved claims and live-store verified facts are used. Conflicting live figures (for example different backer counts) were not repeated; the design-system value was used where applicable. Review text is quoted from the live Loox reviews with the reviewer's name and date. FAQ answers appear only where a verified source exists; otherwise the row links to Volta's own support page.

**First-visit sample cart.** `cart.html` places one real MAX Lite 3-set in the bag on the very first visit so the designed cart can be reviewed. Clearing the bag prevents it from reappearing.

## CRO improvements — hypotheses, not results

These are design hypotheses to validate with analytics and testing. No uplift is claimed.

1. **One primary action per screen** with the offer stated on the button, replacing competing CTAs.
2. **Proof beside the promise** — Trustpilot, customer count and backers once, under the hero CTA.
3. **Visual rhythm** — alternating grey, white, black and one orange quote section, instead of repeated identical cards.
4. **Before/after comparison** to explain the problem before describing the product.
5. **Compatibility guidance** in pickers, specs and FAQs to reduce purchase uncertainty.
6. **Quick add and visible availability** on collection cards to reduce steps.
7. **Relevant cross-sell** in bundles, on the PDP and in the cart, without popups or fake urgency.
8. **Sticky buy bar on phones** so the primary action stays reachable.
9. **Transparent delivery and returns** beside the buy box and in the cart summary.

## Extensions beyond the design system (need design-lead review)

The design system documents landing, product and campaign sections only. It has no collection, cart or checkout patterns. The following were derived by reusing verified tokens, and should be reviewed before production:

- Collection filter panel and sort control
- Multi-image product gallery with thumbnails
- Cart line rows and order summary
- Announcement bar (added to satisfy the brief; the DS header has none)
- Hamburger navigation and cart icon (the DS landing header has neither)
- Availability dot, pack-card text layout, mobile header compression

Per design-system rule 1, no new colour, radius, shadow or type size was introduced.

## QA performed

- All JS files pass `node --check`
- Pages load with zero console errors
- Collection filters change results; cross-currency price sorting is grouped by currency and labelled
- Variant selection updates the price; quantity and add-to-bag update the persistent cart count
- Cart quantity changes recalculate the subtotal; remove works
- Cart drawer and mobile menu open, close with Escape, and return focus
- Newsletter validates e-mail input and confirms in place
- Reduced-motion rules disable transitions and animation
- Semantic heading order, real labels on controls, 3 px orange focus ring, ≥44 px tap targets

Not yet verifiable without the live theme or analytics: real Shopify checkout integration, server-side inventory, predictive search, actual conversion effect.

## File map

```
index.html  collection.html  product.html  cart.html  404.html
serve.js
assets/css/tokens.css   verified design tokens
assets/css/style.css    components, sections, responsive
assets/js/data.js       verified catalog, reviews, FAQs, helpers
assets/js/store.js      localStorage cart
assets/js/main.js       header, footer, drawers, shared UI
assets/js/home.js       homepage behaviour
assets/js/collection.js filtering and sorting
assets/js/product.js    gallery, variants, buy box
assets/js/cart.js       cart rendering
assets/img/             real Volta logo SVGs
```
