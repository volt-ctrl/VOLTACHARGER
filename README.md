# VOLTA e-commerce redesign — front-end prototype

A responsive, working front-end prototype of the Volta shopping experience. Brand colours, typography, radii and motion come from the **Volta Design System 2.0**; the visual direction is premium editorial minimalism with strategic, subtle glassmorphism.

## Run it

```
node serve.js
```

Open `http://localhost:8080`. No build step, no dependencies.

## What is included

| Page | File | Covers |
|---|---|---|
| Homepage | `index.html` | Announcement, floating glass navigation, hero carousel, Special Holiday Offer, before/after story, three-step how-it-works, real-life scenes, quote + numbers, complementary products, brand story, FAQs, newsletter/footer |
| Collection | `collection.html` | Headings, category pills, filters, sort, product cards, ratings, availability, quick add |
| Product | `product.html?id=max-lite` | Gallery, variants, pack choices, quantity, add to bag, specs, compatibility, shipping, FAQs, real reviews, related products |
| Cart | `cart.html` | Line items, quantities, variant text, subtotal, cross-sell, secure handoff |

Cart state persists in `localStorage`. **No payment is collected.** Every checkout action links to the real Shopify store (`voltacharger.com/cart`).

## Design foundation

`assets/css/tokens.css` is a copy of the verified Volta Design System 2.0 token block (colour, type, radius, elevation, layout, motion). Logo files are the real supplied SVGs, placed as files rather than retyped text. Icons are inline Hugeicons-style Stroke Rounded paths, used only where a control needs one. Trustpilot green appears only in the proof line.

## Visual direction and glassmorphism

The redesign uses a calmer editorial composition: a floating pill header with minimal navigation, a two-column immersive hero, restrained product grids, alternating full-bleed editorial bands and generous section spacing.

## Layout grid and information architecture

Every page shares one container: `.c` (`width: min(100% - var(--g) * 2, var(--w))`) is applied once per section, never nested. `.sheet-wrap` is full-bleed with a subtle tinted band and `.c` inside, so headings, descriptions, imagery, product grids and the footer all align to the same left and right edges — verified at 375px (`16–344`), 820px (`30–775`) and 1280px (`46–1219`) on all five pages, with no horizontal overflow.

Redundant content was removed rather than repeated: the "Chosen most often." bestsellers grid (which duplicated hero and product data) and the duplicate social-proof line under the holiday products were removed, leaving the announcement bar and hero proof as the single sources. On the product page, customer reviews and real-life photography are grouped into one "Trusted in the real world." split band so decision-making proof sits together and the page avoids two identical consecutive section layouts.

Glass is applied deliberately, not everywhere: header, search bar, floating add control, editorial captions, before/after handle and labels, editorial bands, buy box, cart summary, cart and menu drawers, sticky buy bar and toast. Opaque fallbacks are supplied through `@supports not (backdrop-filter: blur(...))`, and reduced-motion rules disable transitions.

No new hue was introduced. The glass variables are alpha versions of the existing white, ink and page-grey values, with blur values taken from the two frosted treatments already specified in DS 2.0 (the blurred header and the frosted video caption). This extends the system's existing glass language; it is a deliberate departure from its "almost flat" default and should be signed off by the design lead.

**Cannondale reference:** the reference image is visible in the conversation. Its composition informed the hero: a dark studio frame, the product large and central, oversized ghosted typography behind it, a compact left text block, minimal left pagination and right arrows. No Cannondale branding, colours or content were copied.

## Hero carousel

The homepage hero is a two-slide carousel (`assets/js/hero.js`, styles in the hero block of `style.css`):

- **Slide 01** — VoltaGo MAX power bank campaign, using the real `voltago_max_image.webp` asset, with the Christmas gift badge positioned lower on the right and shown on this slide only.
- **Slide 02** — Volta MAX Lite Christmas campaign with BUY 2, GET 3 as the primary focus, using the real `maxlite-page-cable.webp` asset, presented on a warm spotlight stage with a restrained satin ribbon.

The arrows sit in their own right-hand rail; the gift badge is positioned lower on the right of the power-bank slide, keeping its size and right-hand inset while clearing both the product and the navigation controls. It is present on slide 01 only (inactive on the Christmas slide), and on tablet/mobile it sits above the horizontal arrow bar so the two never compete. The badge opens on click/tap to reveal the Max Lite offer and a working CTA, and closes via its close button, the Escape key or slide change. Its `giftShake` keyframe rests for most of its eight-second cycle, gives a short gentle wobble to draw attention, then rests again; reduced motion disables it. No gift-box photograph exists in the supplied references, so the badge uses a simple gift glyph and DS 2.0 glass tokens; the product inside is the real Max Lite asset.

Autoplay runs every six seconds and pauses on hover, focus or touch, resuming after interaction ends. Pagination dots, previous/next arrows, touch swipe, keyboard arrows and `prefers-reduced-motion` are supported. Inactive slides are `inert` and `aria-hidden`.

### Section order and Special Holiday Offer

`index.html` now follows: announcement bar, header/navigation, hero, **Special Holiday Offer**, then the remaining homepage sections. The offer section is not inside the hero and does not replace it.

The announcement bar carries both preserved messages: "Buy 2, Get 3 on the Volta MAX Cable." and "Over 350,000 customers worldwide. Trustpilot 4.6 stars".

The holiday section keeps the verified heading, supporting copy and a **View All** link to the real `/collections/holiday-offer`. Its four cards are rendered from `data.js` (Volta Zero 240W, Volta MAX Cable campaign label for the real `max-cable-only` product, Volta USB-C & A Extension Cable and Volta Carry Case), so current prices, compare-at prices, images, variants and purchase links are never hardcoded. Both prices are always shown: current in Volta deep orange, original muted with strikethrough, plus a dynamically calculated "30% Off" badge. Cards use restrained glass surfaces, fine borders and a stroked **BUY NOW** CTA. The CTA is an outlined pill with a thin `--stroke-2` border, generous horizontal padding and a bare arrow icon (no circular background). On hover/focus the text stays still, the arrow advances 6px on `--t-base`/`--ease`, and the stroke and text shift to `--or-deep`; `:active` gives a shorter 3px advance for touch. It uses only DS 2.0 radius, colour and motion tokens.

### Christmas gift badge and luxury deal reveal

The 3D satin box was replaced with a minimal glass badge (`🎁`) on the power-bank slide. It uses existing DS 2.0 tokens (`--glass-bg-strong`, `--glass-line`, `--sh-float`, `--glass-blur-sm`) with an `@supports` opaque fallback; no new radii, shadow tokens or type sizes were introduced. A gentle `giftShake` keyframe (8-second cycle with rests, ±2.5° wobble) draws attention and is disabled under `prefers-reduced-motion`.

Opening reveals a premium holiday card art-directed as a gift: deep green-to-ink frosted surface, a thin champagne hairline, a diagonal satin ribbon (muted red with a warm sheen), a warm radial spotlight behind the real MAX Lite cable imagery with layered shadows, a gold sparkle ornament and wide-tracked kicker, fine champagne rules, and **BUY 2, GET 3** set largest in champagne. Three restrained festive accent variables (`--xmas-green`, `--xmas-gold`, `--xmas-red`) are scoped to the Christmas components only; they are decorative and add no new commercial claim. The card uses the same stroked **BUY NOW** CTA in a light variant. No new discount, price or condition was added — the verified BUY 2, GET 3 offer is preserved.

The card opens to the left of the rail on desktop and is right-anchored inside the hero frame on tablet/mobile, verified to stay within the frame at 375/820/1280px.

### Homepage cleanup and navigation

The former "Find your charge." category section was removed from `index.html`, along with its render in `home.js`, the `CATEGORIES` data and its CSS — not hidden. Verified nothing else depended on it.

Main navigation now uses a desktop mega menu built from real collections and products: Power Banks, Chargers, Cables & Accessories, and Christmas Offers. Mobile uses expandable groups in the existing menu drawer. No products or categories were invented; every link resolves to a real Shopify collection/product or the local Volta MAX Lite product page.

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
- Glass surface layer: alpha backgrounds/borders derived from the existing palette, blur values extending the DS's existing 14 px / 16 px frosted treatments, and opaque fallbacks

No new hue, radius token, shadow token or type size was introduced. The additions are compositional uses of the verified brand colours.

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
