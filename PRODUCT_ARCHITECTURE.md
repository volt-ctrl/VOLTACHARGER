# VOLTA — Phase 1: Product Data & Architecture Foundation

Status: **Foundation implemented; no product page UI redesigned.** All values below come from `assets/js/data.js` (verified DS 2.0 / live-store sources). Nothing is invented, converted between currencies, or silently replaced.

---

## 1. Product data audit

`PRODUCTS` contains **12 products** across 4 categories: `magnetic-cables` (9), `chargers` (1), `power-banks` (1), `accessories` (1). Field coverage: `rating` 11/12, `reviews` 7/12, `compat` 4/12, `tag` 2/12, `options` 4/12, `gallery` 2/12, `specs` 3/12, `benefits` 2/12, `inBox` 1/12, `video` 0/12. Discounts (`price.was`): 6/12. "From" prices: 3/12. Currencies: **GBP** (`max-lite`) and **NGN** (11 products) — never assume a single currency.

| ID | Name | Category | Price (source) | Was / From | Options | Rating (reviews) | Media & content present | Demo key | Shopify handle |
|---|---|---|---|---|---|---|---|---|---|
| `max-lite` | Volta MAX Lite | magnetic-cables | £33.99 (DS 2.0) | — | `version` (3), `pack` (3 sets £67.98 was £101.97 / 1 set £33.99) | — | 6-image gallery, 3 specs, 4 benefits, inBox, `compat`, tag "New" | — | `volta-max-240w-cable` |
| `max-cable` | Volta MAX Cable | magnetic-cables | ₦72,700 (Live store) | `from` | `tip` (3), `length` (2), `material` (2) | 4.6 (102) | 6-image gallery, 4 specs, `compat`, tag "Best seller" | `max-cable` | `volta-max-240w-cable` |
| `max-cable-only` | Volta Max Cable Only (`cardName`: Volta MAX Cable) | magnetic-cables | ₦31,800 (Live store) | was ₦45,400, `from` | `length` (2), `material` (2) | 4.6 (47) | `compat` | — | `volta-max-cable-only` |
| `zero` | Volta Zero 240W | magnetic-cables | ₦17,100 (Live store) | was ₦24,400 | `length` (2) | 4.7 (7) | `compat` | — | `volta-max-zero-cable-only` |
| `mag-adapter` | Mag Adapter | magnetic-cables | ₦21,900 (Live store) | — | — | 4.8 (13) | summary only | — | `volta-mag-adapters` |
| `extension` | Volta USB-C & A Extension Cable | magnetic-cables | ₦18,300 (Live store) | was ₦26,100 | — | 4.8 (10) | summary only | — | `2m-extension-cable` |
| `magring` | Volta MagRing | magnetic-cables | ₦11,000 (Live store) | was ₦15,800 | — | 4.3 (—) | summary only | — | `volta-mag-ring` |
| `tip-case` | Tip Container | magnetic-cables | ₦14,000 (Live store) | was ₦20,000 | — | 4.7 (—) | summary only | — | `tip-container` |
| `tips-only` | Volta Max Tips Only | magnetic-cables | ₦33,500 (Live store) | `from` | — | 4.7 (94) | summary only | — | `volta-max-tips-only` |
| `gan-140` | 140W Giga GaN Charger | chargers | ₦164,300 (Live store) | — | — | 4.7 (—) | summary only | `gan-140` | `140w-giga-gan-charger` |
| `voltago` | VoltaGo MAX — 27,000 mAh | power-banks | ₦302,700 (Live store) | — | 3 `VOLTAGO_PACKAGES` (₦193,505 / ₦223,823 / ₦287,849) | 4.7 (58) | description, 7 benefits, 7 specs | `voltago` | `voltago-max-powerbank` |
| `carry-case` | Volta Carry Case | accessories | ₦12,700 (Live store) | was ₦18,000 | — | 4.8 (—) | summary only | — | `volta-carry-case` |

**Other source-backed configurations (preserved):**
- `DEMO_VIDEOS`: official Storista MP4s + posters for `voltago` (1304418), `max-cable` (1352479), `gan-140` (1352376); `mag-adapter-1304442.mp4` exists locally but is not assigned.
- `VOLTAGO_PACKAGES`: 3 packages with `price`, `was`, `save`, `shipping`, `badge`, `freeCase`, `items[]` (verified NGN).
- `HOLIDAY_BUNDLES`: 2 bundles with 30 live variant rows `[label, price, save, soldOut]`, mapped to `voltago` and `max-cable`.
- `CHRISTMAS_DEALS`, `HERO_PRODUCTS`, `HERO_IMAGES`, `DEMO_VIDEOS`, `REVIEWS`, `FAQS`, `VOLTAGO_FAQS`, `CUSTOMER_STORIES`: retained untouched.

---

## 2. Proposed product data structure

Keep `PRODUCTS` as the single catalogue array and extend it **additively**, preserving every existing key and source value:

```js
{
  id, title, cardName?, handle, category, image,      // existing
  price: { amount, currency, source, from?, was? },   // existing — currency is authoritative
  demoVideoId?,                                        // NEW: key into DEMO_VIDEOS, not a URL
  tag?, availability, rating?, reviews?, compat?,
  summary, description?, benefits?, specs?, inBox?, options?, gallery?
}
```

- **Currency discipline:** `price.currency` is authoritative. Package/pack overrides carry their own verified `currency` (or inherit `p.price.currency`). No literal `'NGN'` or `'£'` in rendering code; use `money({ amount, currency })`.
- **Video linkage:** `demoVideoId` points to `DEMO_VIDEOS` (added in Phase 1 to `voltago`, `max-cable`, `gan-140`); no invented `video` URLs on other products.
- **Page configuration:** `assets/js/pdpConfig.js` holds `PRODUCT_PAGE_ARCHETYPES` (layout/section structure per category), `PRODUCT_MEDIA_MAP` (derived from existing arrays), `PRODUCT_CURRENCIES`, `PRODUCT_DEMO_IDS`, and `PRODUCT_DATA_ISSUES` (review log). No duplicate copy of product prices or specs.
- **Component helpers:** `assets/js/components.js` exposes `VoltaComponents` with pure helpers (`price`, `priceHTML`, `discountPercent`, `ratingHTML`, `tagHTML`, `gallery`, `optionsSummary`, `specsRows`, `boxContents`, `faqItems`, `relatedProducts`, `purchaseOptions`, `mediaFor`). Nothing renders yet.
- **Archetypes (different structures per product role):**
  - `power-banks`: packages + guide + full education.
  - `magnetic-cables`: gallery + overview/features/specs/inBox + demo + reviews/FAQ/related.
  - `chargers`: gallery + overview/features/specs + demo + reviews/FAQ/related (no packages/guide).
  - `accessories`: compact gallery + overview/specs + demo + reviews/FAQ/related.
  Missing verified sections are omitted honestly, never filled with generic copy.

---

## 3. Product data inconsistencies requiring decisions

Documented in `PRODUCT_DATA_ISSUES` (10 entries). None were silently resolved:

| # | Severity | Issue | Decision needed |
|---|---|---|---|
| 1 | High | `max-lite` and `max-cable` share handle `volta-max-240w-cable` → same Shopify destination | Correct live handle for Volta MAX Lite |
| 2 | High | `voltago` base ₦302,700 vs `VOLTAGO_PACKAGES` ₦193,505 / ₦223,823 / ₦287,849 | Which is headline price; relationship to packages |
| 3 | Medium | `max-lite` base £33.99 vs first pack £67.98 (was £101.97); `price.from` unset | 1-set vs 3-set display convention |
| 4 | Info | Mixed GBP/NGN catalogue | Preserve; no conversion |
| 5 | Medium | `PRODUCTS[*].video` 0/12 despite 3 verified `DEMO_VIDEOS`; PDP always shows video placeholder | Approve wiring `demoVideoId` → modal in Phase 3 |
| 6 | Medium | Sparse verified data: gallery 2/12, specs 3/12, benefits 2/12, inBox 1/12, options 4/12, reviews 6/12 | Supply verified data or approve honest omission |
| 7 | Medium | Magnetic-cable `FAQS` shown on all non-VoltaGo PDPs including charger/accessory | Product-specific FAQs or omit section |
| 8 | Low | Related products = same-category + arbitrary padding; no recommendation data | Approve complementary relevance ranking |
| 9 | Medium | Cart option keys inconsistent: `{pack,version}` (seed) vs `{package:name}` (VoltaGo PDP) vs `{}` (quick-add) | One canonical cart option contract |
| 10 | Low | `HOLIDAY_BUNDLES` → `voltago` / `max-cable` relationship to packages/base prices undocumented | Confirm before any consolidation |

Also noted for Phase 3: unknown `?id=` currently falls back to VoltaGo MAX silently (`product.js:4-5`) instead of `404.html`.

---

## 4. Existing functionality that must be preserved

- `addToCart(id, opts, qty, unit)`, `itemKey`, cart drawer, `cart.html` quantities/removal, `volta:cart` event, toast, `seedSampleCart()`, per-currency subtotals, external Shopify checkout handoff.
- PDP variant selection (`version`, `tip`, `length`, `material`, `pack` radio cards) and live price/discount updates; VoltaGo package selection with keyboard arrow navigation and box-contents update.
- Quantity stepper (1–99), Add to bag, Buy now external link, mobile sticky purchase bar (`IntersectionObserver` on `#p-buy-now`).
- Shared header/footer/mega menu/drawers, breadcrumbs, navigation, collection filters/sort, holiday bundle variant selector, hero carousel + demo modal, Customer Stories modal, Complete the setup cards/View More, testimonial carousel, FAQ accordions.
- Verified reviews and Trustpilot social proof; no fabricated testimonials, ratings, or badges.

---

## 5. Design system assessment (DS 2.0 preserved)

- **Tokens:** `tokens.css` remains authoritative (`--or:#eb5017`, `--or-deep:#d2430f`, `--ink:#0d0d0f`, `--brand-black:#171717`, `--ds-bg:#ececee`, Montserrat 500/600/700, radii `--r-pill:99px` … `--r-sheet:32px`, motion `--ease`, `--t-fast/base/slow`). No new visual direction introduced.
- **Standardisation opportunities (Phase 3+):** consolidate ~16 ad-hoc breakpoints (339/379/420/520/599/620/640/700/759/900/1023/1100/1180) into a documented 4–5 step scale; unify button/card/border/radius usage via shared `.btn`, `.card`, `.pill` primitives; link or retire unused `global.css`; keep all new PDP CSS scoped under `.pdp-page`.

---

## 6. Files created / modified in Phase 1

| File | Change |
|---|---|
| `assets/js/data.js` | Added source-backed `demoVideoId` to `voltago`, `max-cable`, `gan-140` + header comment. No prices, handles, or copy changed. |
| `assets/js/components.js` | **New** — namespaced pure `VoltaComponents` helpers; not yet wired to render. |
| `assets/js/pdpConfig.js` | **New** — archetype layouts, derived media map, currency/demo lists, 10 documented data issues; declarative only. |
| `assets/js/product.js` | Removed hardcoded `'NGN'` / `'£'` literals from package, pack, and discount rendering; now derived from verified `price.currency`. Output identical. |
| `product.html` | Added `<script>` tags for `components.js` and `pdpConfig.js` before `product.js`. No markup/UI changes. |
| `PRODUCT_ARCHITECTURE.md` | **New** — this report. |

No unrelated homepage sections were modified.

---

## 7. Implementation sequence

1. **Phase 1 (done):** Data audit, additive `demoVideoId`, shared `components.js` + `pdpConfig.js`, currency-hardcoding fix, decision log.
2. **Phase 2:** Wire `main.js` / `setup.js` / `cart.js` to shared `VoltaComponents`, standardise cart option contract and add duplicate-add guard.
3. **Phase 3:** Strip VoltaGo-specific static copy from `product.html`; rebuild `product.js` around `PRODUCT_PAGE_ARCHETYPES` + `VoltaComponents`; wire verified `demoVideoId` → shared video modal; 404 on unknown `?id=`.
4. **Phase 4:** Implement per-archetype education sections (overview, features, specs, in-box, guide, FAQ, complementary related products) using only verified data; honest omission where sparse.
5. **Phase 5:** Responsive/accessibility pass on all 12 routes (375 / 820 / 1280), reduced motion, focus traps, per-product meta/canonical.
6. **Phase 6:** Performance/cleanup (unused `hero.js`, `.tmp` assets, `srcset`, `defer`), README update, production deploy and smoke test.

---

## 8. Checks run after Phase 1

- `node --check` on **all 15 JS files**: pass (0 syntax errors).
- Browser load of `product.html?id=voltago`, `max-lite`, `gan-140`, `carry-case`, `not-a-product`: **0 console errors**, 0 horizontal overflow at 808px; prices/discounts unchanged (`₦193,505 / Save ₦104,195`, `£67.98 / 33% Off`, `₦164,300`, `₦12,700 / 30% Off`); `VoltaComponents`, `PRODUCT_PAGE_ARCHETYPES`, `PRODUCT_MEDIA_MAP`, `PRODUCT_DEMO_IDS`, `PRODUCT_CURRENCIES`, `PRODUCT_DATA_ISSUES` all load; `demoVideoId` resolves to verified `DEMO_VIDEOS` for the 3 products only.
- Browser load of `index.html`: 0 console errors; hero preview, CTA, 6 setup cards, 6 story cards intact.
- `git status`: only the 6 files listed in §6 changed; no product UI redesigned.
