# VOLTA e-commerce redesign — front-end prototype

A responsive, working front-end prototype of the Volta shopping experience. Brand colours, typography, radii and motion come from the **Volta Design System 2.0**; the visual direction is a dark liquid-glass premium technology experience with editorial clarity.

## Run it

```
node serve.js
```

Open `http://localhost:8080`. No build step, no dependencies.

**Team link (Vercel, production):** https://volta-charger.vercel.app — public, no Vercel login required, connected to `main` so every push auto-deploys.

**Local preview:** `http://localhost:8082` (the server is running with `PORT=8082` because `8080` and `8081` are occupied locally). Restart with `PORT=8082 node serve.js` if needed.

## What is included

| Page | File | Covers |
|---|---|---|
| Homepage | `index.html` | Announcement, floating glass navigation, hero carousel, Special Holiday Offer, before/after story, three-step how-it-works, real-life scenes, written testimonials, Customer Stories (Electric Glass video placeholders), numbers, complementary products, brand story, FAQs, newsletter/footer |
| Collection | `collection.html` | Headings, category pills, filters, sort, product cards, ratings, availability, quick add |
| Product | `product.html?id=max-lite` | CRO-focused light PDP: large gallery with thumbnails, benefit-led purchase panel, variants, quantity, Add to bag + Buy now, reassurance, overview, features, specifications, box contents, demonstration, verified reviews, FAQs, related products, sticky mobile buy bar |
| Cart | `cart.html` | Line items, quantities, variant text, subtotal, cross-sell, secure handoff |

Cart state persists in `localStorage`. **No payment is collected.** Every checkout action links to the real Shopify store (`voltacharger.com/cart`).

## Design foundation

`assets/css/tokens.css` is a copy of the verified Volta Design System 2.0 token block (colour, type, radius, elevation, layout, motion). Logo files are the real supplied SVGs, placed as files rather than retyped text. Icons are inline Hugeicons-style Stroke Rounded paths, used only where a control needs one. Trustpilot green appears only in the proof line.

## Visual direction: brand fusion — minimalist architecture + liquid glass

The foundation is Volta's palette: `#FFFFFF`, `#171717` (`--brand-black`) and `#EB5017` (`--or`), together with the verified DS 2.0 type, radius and motion tokens. A fixed ambient radial atmosphere plus subtle liquid gradients on the hero, dark sections and footer provide depth without new hues, type sizes, radii or shadow tokens.

**Alternating light and dark rhythm:** `.light` sections restore the DS 2.0 light-surface tokens locally (white background, ink typography, dark primary buttons, orange compare-at price highlights), while dark sections use inverse tokens with soft neutral lighting. The homepage alternates dark hero → light Special Holiday Offer → dark cable comparison → light how-it-works → dark real life → light needs gallery → dark written testimonials → warm off-white Electric Glass Customer Stories → dark numbers → light complementary products → dark brand story → light FAQs → dark footer. The product and cart pages alternate in the same way.

Glass is applied selectively — hero pagination and arrows, frosted testimonial cards on the light testimonials band, dark glass captions over step imagery, product media and cards, floating add control, comparison labels and handle, buy box, cart summary, drawers, sticky buy bar and toast. **The primary category navigation and its mega menu are solid and opaque (`--brand-black`), with no backdrop blur**, so navigation text never overlaps hero content. Opaque fallbacks are provided via `@supports not (backdrop-filter: blur(...))`, and reduced motion disables all ambient and entrance motion while preserving every working interaction (hero carousel, before/after drag, menu, drawers, cart).

Bright orange is rationed to small highlights and interactive states (discount badges, the Christmas sparkle, hover/focus states, the mobile sticky CTA, selected price/badge accents on white sections); primary buttons and large editorial bands use neutral white and black.

## Product detail page (CRO redesign)

`product.html` + `assets/css/pdp.css` + `assets/js/product.js` + `assets/js/pdpComponents.js` + `assets/js/pdpConfig.js` implement a shared, archetype-driven PDP system for all 12 `product.html?id=` routes using the redesigned homepage as the single design-system source of truth: warm cream `#F8F3F1` header/surfaces, off-white `#F8F6F3` and white product sections, deep charcoal contrast bands, `#111111` typography, DS 2.0 radii, Montserrat + Georgia italic serif heading accents, and selective `#eb5017` CTAs matching the homepage's filled/outline button language. Nine reusable `PDPComponents` — ProductGallery (thumbnails, image zoom lightbox, verified demo video lightbox), ProductInformation, ProductVariantSelector (selected/disabled states, priced packs), ProductPurchasePanel (quantity, Add to bag with duplicate-add lock and success state, Buy now), ProductFeatureSection, ProductReviews, ProductFAQ, RelatedProducts and MobileStickyPurchaseBar — are composed by archetype (`power-banks`, `magnetic-cables`, `chargers`, `accessories`) so each product role gets appropriate sections without forced identical templates. Prices, discounts, options, videos, reviews and FAQs remain source-backed from `data.js`; see `PRODUCT_ARCHITECTURE.md` for the audit and decision log.

The VoltaGo MAX — 27,000 mAh route (`product.html?id=voltago`) is composed by `assets/js/voltagoPage.js` + `assets/css/voltago.css` following the supplied VoltaGo MAX master layout (48/52 hero with vertical thumbnail rail, holiday campaign thumbnail, three-column spec strip, tick feature list, structured Solo/Travel/Power bundle selector and full-width CTAs; four-item trust strip; editorial campaign split; four-benefit grid; horizontal charging estimates; asymmetrical key-technology grid with Magnetic Snap-in Design; annotated power distribution; highlighted comparison table; dark glassmorphism customer stories with genuine customer Loox photos/video thumbnails; three-part rating/distribution/review summary; two-column product details + safety; split two-column FAQ; the Christmas campaign banner using the same artwork as the homepage top banner (`campaignBanner` in `components.js`, `campaign.css`), placed before the footer; existing dark footer). The "Stay in the Loop" newsletter and the live-feedback placeholder disclaimer were removed from this page only; the homepage newsletter is unchanged. The demo preview strip matches the bundle selector height on desktop, and the demo modal uses native video controls with custom play, mute, volume, seek, time, fullscreen and Escape handling.. Pricing/bundles/ratings/estimates follow `VOLTAGO_COMP` in `pdpConfig.js` (sourced from the supplied VoltaGo MAX master); conflicts with earlier `VOLTAGO_PACKAGES` / `PRODUCTS.voltago.price` / live-page estimates are documented in `PRODUCT_DATA_ISSUES` for review. Refinement pass: the hero product demonstration is a muted/loop/playsinline autoplay preview (IntersectionObserver-gated, reduced-motion-safe) that opens the full video in a controlled modal (native seek/pause/volume) and resumes the loop on close; **Get to Know Your VoltaGo MAX** and **What the Experts Are Saying** are dedicated guide and expert-review video libraries using genuine official Volta PDP videos (intro "VOLTAGO MAX — Charge Everything Everywhere" and Joshua Vergara's "The Most Future Rich Powerbank", posters in `assets/video/`); **Customer Live Feedback** shows a genuine Loox customer video review thumbnail plus clearly labelled Unsplash portrait placeholders (no fabricated testimonials); and **Customer Reviews** uses the homepage's deep charcoal glassmorphism treatment (translucent glass cards, thin illuminated borders, orange rating accents, 4.9 / 3,421 summary, distribution bars, featured verified review and review rail). Refinement pass: full 17-row structured Product Specifications now sits immediately after the comparison table (the separate "View Specifications" CTA was removed); customer live feedback uses four uniform 3:4 Unsplash portrait placeholder cards with consistent play overlays and honest "coming soon" notices; Solo/Travel/Power bundle cards use a neutral, aligned, restrained selected state; the customer review carousel reuses the homepage's `testimonials.js` + `.tm-card` implementation inside the deep charcoal glassmorphism band (drag, arrows, dots and keyboard); decorative images were removed from benefit and technology panels; Volta orange is restricted to the primary Add to Cart, selected indicator, small rating accents and editorial heading/eyebrow highlights. It follows the supplied six-page product-page PDF's information hierarchy and section sequence (hero with benefit callouts + structured bundle selection → Why / inline FAQ → dark promotional band → lifestyle+statistics split → statistical capability band → functional highlight tabs + official video card → comparison → dark editorial banner → community quote/stat → light two-column FAQ → detailed verified reviews → related products → closing newsletter/footer), translated entirely into Volta's redesigned homepage design system (`VOLTAGO_DATA.pdfSequence` in `pdpConfig.js`). All other product routes keep their category archetype sequence. It is also the first fully realised product page: verified Best Seller badge, 6-image official gallery + demo video lightbox, key specification strip (27,000mAh/99Wh, 140W USB-C, 223W combined, 15W Qi2, 5 devices, 1.5h recharge, TSA-approved), interactive Solo / Travel Pack / Power Bundle selector wired to `VOLTAGO_PACKAGES`, 9-part official product storytelling, published charging estimates (labelled as estimates), comparison with standard power banks from Volta's comparison graphic, verified trust items (18-month limited warranty, 30-day returns, shipping, flight-ready/Qi2-certified, built-in safety features), product-specific FAQs, and complementary related products (Volta MAX Cable, 140W Giga GaN Charger, Volta Carry Case, Volta Max Tips Only). Official VoltaGo imagery is optimised locally in `assets/img/voltago/`; `VOLTAGO_DATA` in `pdpConfig.js` records sources and deliberately omits claims not found in supplied/live Volta materials (Panasonic 21700 cells, a separate money-back guarantee, UL/CE/FCC/RoHS marks). The hero keeps four headline benefits (27,000mAh/99Wh, 140W USB-C PD 3.1, 223W combined, 1.5h recharge), the Power Bundle carries the verified "Best Value" recommendation, storytelling covers nine verified topics plus a full 9-item specification strip, charging estimates include verified device compatibility groups, the comparison pairs Volta's 4 official direct-contrast rows with 5 additional verified VoltaGo capabilities, and 10 product-specific FAQs draw from `VOLTAGO_FAQS` (7 supplied + 3 verified live PDP answers).

**CTA interaction design:** Add to bag uses a solid `#171717` black button with white text and a bare plus icon that lifts 3px on hover; Buy now is an outlined transparent button with a bare arrow that advances 6px on hover. Neither icon has a frame or circular background. Both actions are functional (local cart + real Shopify product handoff).

**VoltaGo MAX package selection** (`VOLTAGO_PACKAGES` in `data.js`) presents three selectable cards with verified live-store prices, compare-at prices, savings, shipping and inclusions: The Solo (₦193,505 / was ₦297,700, Save ₦104,195, free shipping + free carry-on case), The Travel Pack (₦223,823 / was ₦378,000, Save ₦154,177, expedited free shipping + Volta MAX Cable), and The Power Bundle (₦287,849 / was ₦539,600, Save ₦251,751, Best Value, expedited free shipping + 140W Giga GaN Charger + Volta MAX Cable). Selecting a package updates the hero price, savings, box contents and cart configuration.

A five-step "Getting Started With Your VoltaGo MAX" guide, a compact payment-methods strip (the eight providers listed in the live store footer), the homepage's dark frosted testimonial carousel (`testimonials.js`) and the homepage's dark glass FAQ accordion (`VOLTAGO_FAQS` for VoltaGo MAX, `FAQS` otherwise) complete the page. The mobile sticky purchase bar is preserved. Scoped to `.pdp-page`/`.light` so other pages are untouched.

Verified content only: `voltago` specs, benefits, packages and FAQs come from the supplied VoltaGo MAX reference; `max-lite` box contents come from its verified pack note. Where box contents or a demonstration video are not verified, a clearly marked placeholder is shown rather than invented data.

## Layout grid and information architecture

Every page shares one container: `.c` (`width: min(100% - var(--g) * 2, var(--w))`) is applied once per section, never nested. `.sheet-wrap` is full-bleed with a subtle tinted band and `.c` inside, so headings, descriptions, imagery, product grids and the footer all align to the same left and right edges — verified at 375px (`16–344`), 820px (`30–775`) and 1280px (`46–1219`) on all five pages, with no horizontal overflow.

Redundant content was removed rather than repeated: the "Chosen most often." bestsellers grid (which duplicated hero and product data) and the duplicate social-proof line under the holiday products were removed. On the product page, customer reviews and real-life photography are grouped into one "Trusted in the real world." split band so decision-making proof sits together and the page avoids two identical consecutive section layouts.

"Cables should not clutter your day." is built around the prominent interactive before/after comparison of the real `Before_desktop.jpg` and `After_desktop` assets, with pointer drag, touch swipe and keyboard control plus Before/After labels.

The "What our customers are saying" section (`assets/js/testimonials.js`) is a dark horizontal liquid-glass carousel adapted from the supplied testimonials reference: centred eyebrow, heading and subtitle; rounded charcoal glass cards with a circular quote icon, monogram avatar, name, verified date and "Volta MAX Cable" designation; partial neighbouring cards at both edges via leading/trailing clones for seamless wrap-around. It supports mouse drag, touch swipe, arrow buttons, pagination dots and keyboard arrows, with generous bottom spacing before the distinct dark customer-statistics band. All four reviews are genuine Loox reviews from `data.js` — no invented identities or profile photographs. "Our story" is structured as five concise chapters (beginning, problem, vision, experience, journey forward) using only authentic existing copy and brand imagery, alternating dark and light stages. The FAQ section keeps a dark glassmorphic accordion with fluid height/content reveal.

Holiday cards support inline product demonstration video on hover (desktop) or tap (touch), wired to a `video` field on each product. No verified product demonstration MP4 URLs exist in the supplied assets or live Volta HTML, so no fabricated videos are introduced — cards retain their original product images until real URLs are added to `data.js`.

## Homepage hero: product discovery carousel

`index.html` (`#hero-discovery`), `assets/css/hero-discovery.css` and `assets/js/heroDiscovery.js` implement the warm cream (`#F8F3F1`) three-column product-discovery hero adapted from the supplied reference, with the header/navigation sharing the same cream ground and dark typography. Reusable component builders cover `CarouselIndicators`, `HeroProductSlide`, `ProductSpecifications`, `ProductPreview` (the silent on-slide video preview), `ProductDemoCTA` (outlined demo trigger), `ProductDemo` (the full-video modal) and `FeaturedCategoryCards`. Five verified Volta products rotate automatically every 7 seconds: VoltaGo MAX, Volta MAX Cable, 140W Giga GaN Charger, Volta MAX Lite and Volta Zero 240W. Vertical indicators, keyboard, touch swipe and hover/focus pause with 3s resume are supported; all copy, specs, imagery and Shop Now URLs come from `HERO_PRODUCTS` in `data.js`.

**Strict orange rule:** `#EB5017` appears only on the Shop Now CTA, the active carousel indicator, each slide's headline specification value, and the outlined Watch Product Demo CTA on hover. Other icons, category labels, secondary spec cards and decorative shapes use charcoal/neutral tones.

Hero product imagery uses genuine transparent WebP cutouts in `assets/img/hero/` (`HERO_IMAGES` in `data.js`), processed from the exact live Volta product images: white/light grounds removed to true alpha and embedded promotional text removed (the "Money Back 30 Days Guarantee" badge on the 140W charger and the headline/Thunderbolt copy on the Volta Zero), while preserving all real product markings including the VoltaGo MAX battery percentage display. The same transparent assets are used in the Wall Charger and Charging Cable category cards; the Carry Case card keeps its original lifestyle photograph, which has no white rectangular background or embedded text.

Every hero slide has a silent product showcase with outlined feature highlights. Slides with a verified official video (`DEMO_VIDEOS` in `data.js`, sourced from Volta's Storista "Homepage New" widget and hosted locally at full quality) render a silent preview panel with no player controls: `muted`, `playsInline`, `loop`, `preload="none"` and loaded only when that slide becomes active, so only the active slide ever plays and switching products pauses the previous preview. The product cutout sits underneath as the automatic fallback whenever autoplay is blocked or the video fails. An outlined text CTA — "Watch Product Demo →" (transparent ground, thin dark outline, Volta orange border/text/arrow on hover with the arrow nudging right) — opens the full-video modal (centred, correct aspect ratio, playback controls, visible close, click-outside and Escape close, muted start with an explicit sound toggle, preview paused while the modal plays and restored on close). The CTA is omitted for products without a verified video: Volta MAX Lite and Volta Zero keep their verified product image and feature list rather than borrowing an unrelated clip; Volta Zero uses its official in-use photograph (`assets/img/hero/zero-presentation.*`). Feature cards are transparent with hairline borders and pick their icon from each specification's own label (capacity, wattage, data, display, tips, length), with the headline spec value in Volta orange, so no two slides repeat generic features. Bottom category cards show real catalogue items only (Wall Charger, Charging Cable, Carry Case — replacing the reference's unavailable Wireless Earbuds). All other homepage sections remain intact.

### Customer Stories / Video Testimonials

`assets/css/stories.css` and `assets/js/customerStories.js` render an "Electric Glass Stories" placeholder band between the dark written-testimonial carousel and the dark numbers band, using a warm off-white ground for contrast: frosted translucent cards, hairline illuminated borders, restrained orange/cyan accents, a larger featured card (2×2 on desktop), and a closing "Find your perfect charging companion" outlined link to `#hero-discovery`. Cards feature real, high-resolution Unsplash lifestyle portraits of diverse adults (no AI-generated faces, no invented names, quotes, ratings or verified-purchase badges, and no implied product endorsement). Face-aware 4:3 crops are optimised locally as 1200px/640px WebP in `assets/img/stories/` with `srcset`/`sizes` and explicit dimensions; photographer names and source links are retained on every `CUSTOMER_STORIES` entry, displayed in `#stories-credits` and linked to Unsplash. The glass play control sits just below the face so portraits remain unobstructed. Clicking any placeholder opens a shared glass modal displaying "Customer video coming soon." without loading a video, and clarifies that the portraits are illustrative.

`CUSTOMER_STORIES` in `data.js` is the single source of truth. Each entry supports `name`, `product`, `thumbnail`, `thumbnailSmall`, `alt`, `credit`, `video`, `summary`, `verifiedPurchase` and `featured`. Adding a verified `video` source switches that card and the shared modal to full muted autoplay playback with a sound toggle, standard controls, close/replay and Escape/click-outside close automatically; `verifiedPurchase:true` adds a verified indicator only when confirmed.

### Complete the setup — complementary product discovery

`assets/css/setup.css` and `assets/js/setup.js` replace the three static `.pcard` items in `#bundles` with a catalogue-wide, dynamically rendered product grid. `SETUP_RELEVANCE` in `setup.js` orders the full `PRODUCTS` array by verified complementary role (setup completers and accessories, then compatible cables/tips, then chargers/power — never by price), appending any unlisted catalogue item so no product is omitted or duplicated. Six cards render initially; **View More** appears only when `PRODUCTS.length > 6` and reveals the remaining cards with a reduced-motion-safe stagger. Cards show the verified product image in a consistent 1:1 frame, name, concise option/spec line, rating and review count where available, current price, previous price and computed savings only when a genuine discount exists, and an Add to Cart button with plus icon, brief duplicate-add lock, "Added" feedback and shared toast. Products with price-changing pack options (Volta MAX Lite) present compact selected-variant chips that update the price and the cart item's options/unit. Grid: 3 columns desktop, 2 tablet/mobile, 1 below 340px. PDP "You may also like" and all other sections remain unchanged.

### Section order and Special Holiday Offer

`index.html` now follows: announcement bar, header/navigation, hero, **Special Holiday Offer**, then the remaining homepage sections. The offer section is not inside the hero and does not replace it.

The announcement bar carries both preserved messages: "Buy 2, Get 3 on the Volta MAX Cable." and "Over 350,000 customers worldwide. Trustpilot 4.6 stars".

The Special Holiday Offer section (`assets/css/holiday.css`, `assets/js/holiday.js`, `HOLIDAY_BUNDLES` in `data.js`) mirrors the **two** live holiday bundles on voltacharger.com: (1) VoltaGo MAX + Max Cable — 40% Off, ₦222,800.00, You save ₦148,500, `/pages/powerbank-max-cable-offer`; and (2) Volta MAX Cable, 3 sets — 3rd set free / BUY 2, GET 3, ₦143,800.00, You save ₦71,800, `/pages/volta-max-cable-2-get-3`. All 30 real variant options per bundle (with live variant-level prices, savings and sold-out availability) are included; changing a variant updates the displayed price, original price, savings and cart unit in real time. Both cards use the exact live bundle photography (`assets/img/holiday/`), keep all imagery, badge, options, pricing and CTAs inside their own card, and sit above a unified monochrome trust strip (Fast Delivery, Secure Payment, Trusted by 350,000+ Customers). Buy now hands off to the real Volta offer pages.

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
