/* ============================================================
   VOLTA — product page architecture configuration (Phase 1 foundation)
   Separates product data from page structure. Declarative only:
   no DOM rendering, no UI redesign, no new product claims.
   Page templates consume this in Phase 3+.
   ============================================================ */

/* Different product roles get different section structures rather than
   forcing every product into one identical template. Section names match
   existing IDs in product.html so the migration is incremental. */
const PRODUCT_PAGE_ARCHETYPES = {
  'power-banks': {
    label: 'Power bank',
    sections:['packages','gallery','overview','features','specs','inBox','guide','demo','payment','reviews','faq','related'],
    allowPackages:true,
    allowGuide:true,
    faqSource:'VOLTAGO_FAQS'
  },
  'magnetic-cables': {
    label: 'Magnetic cable / accessory',
    sections:['gallery','overview','features','specs','inBox','demo','payment','reviews','faq','related'],
    allowPackages:false,
    allowGuide:false,
    faqSource:'FAQS'
  },
  'chargers': {
    label: 'Wall charger',
    sections:['gallery','overview','features','specs','demo','payment','reviews','faq','related'],
    allowPackages:false,
    allowGuide:false,
    faqSource:'FAQS'
  },
  'accessories': {
    label: 'Carry / small accessory',
    sections:['gallery','overview','specs','demo','payment','reviews','faq','related'],
    allowPackages:false,
    allowGuide:false,
    faqSource:'FAQS'
  }
};

/* Single source of truth for verified product media links. Derived from
   existing PRODUCTS, HERO_IMAGES and DEMO_VIDEOS — no new media invented. */
const PRODUCT_MEDIA_MAP = PRODUCTS.reduce((map, p) => {
  map[p.id] = {
    primaryImage: p.image,
    gallery: (p.gallery && p.gallery.length) ? p.gallery.slice() : [p.image],
    transparentHero: (typeof HERO_IMAGES !== 'undefined' && HERO_IMAGES[p.id]) || null,
    demoVideo: (typeof DEMO_VIDEOS !== 'undefined' && DEMO_VIDEOS[p.id]) || null
  };
  return map;
}, {});

const PRODUCT_DEMO_IDS = (typeof DEMO_VIDEOS !== 'undefined') ? Object.keys(DEMO_VIDEOS) : [];
const PRODUCT_CURRENCIES = [...new Set(PRODUCTS.map(p => p.price.currency))];

/* Verified VoltaGo MAX education content, preserved verbatim from the
   existing PDP implementation (no new claims). Consumed by the
   ProductFeatureSection component in the power-banks archetype. */
const VOLTAGO_SHOWCASE = {
  image: IMG.gallery[3],
  alt: 'VoltaGo MAX 240W charging',
  heading: '27,000 mAh. Up to 140W to your laptop.',
  paragraphs:[
    'Charge five devices at once, or give a single USB-C port up to 140W for your laptop. Qi2 magnetic wireless charging sits on the front of the power bank, with a clear LCD display for power in and out.',
    'TSA-approved for air travel · 1.5 hours quick recharge · Emergency power station'
  ]
};
const VOLTAGO_GUIDE = [
  ['Know your ports','140W USB-C1, 45W USB-C2, 20W USB-C3 and 18W USB-A let you charge up to 5 devices at once.',IMG.voltago],
  ['Recharge the power bank','Connect to USB-C for a 1.5-hour quick recharge. The LCD display shows charging information.',IMG.gallery[0]],
  ['Connect your devices','Plug into a USB-C or USB-A port for up to 140W single-port or 223W multi-port output.',IMG.gallery[3]],
  ['Use wireless charging','Align a Qi2-compatible device with the magnetic circle on the front to activate wireless charging.',IMG.gallery[2]],
  ['Read the display','The LCD shows input and output wattage and temperature while you charge.',IMG.gallery[4]]
];
const PDP_PAYMENT_METHODS = ['American Express','Apple Pay','Google Pay','Klarna','Mastercard','PayPal','Shop Pay','Visa'];

/* Conflicts and gaps that need explicit review decisions. Documented,
   not silently resolved — no prices, handles or specs are invented here. */
const PRODUCT_DATA_ISSUES = [
  {
    id:'shared-handle',
    severity:'high',
    products:['max-lite','max-cable'],
    detail:'Both PRODUCTS entries share handle "volta-max-240w-cable", so productURL() sends two distinct products to the same Shopify URL.',
    decision:'Confirm the correct live store handle for Volta MAX Lite.'
  },
  {
    id:'voltago-price-basis',
    severity:'high',
    products:['voltago'],
    detail:'PRODUCTS["voltago"].price.amount is ₦302,700 while VOLTAGO_PACKAGES are ₦193,505 / ₦223,823 / ₦287,849. Current PDP shows the package price; other surfaces use ₦302,700.',
    decision:'Confirm which price is the headline price and how packages relate to it.'
  },
  {
    id:'max-lite-price-basis',
    severity:'medium',
    products:['max-lite'],
    detail:'Base price is £33.99 (GBP, DS 2.0) while options.pack[0] is "3 sets" at £67.98 (was £101.97). price.from is not set on the base entry.',
    decision:'Confirm display convention for the 1-set vs 3-set headline price.'
  },
  {
    id:'mixed-currencies',
    severity:'info',
    products:['max-lite'],
    detail:'Catalogue uses GBP for max-lite and NGN for the other 11 products. Currencies must never be assumed, converted or summed across.',
    decision:'Preserve source currencies; confirm no currency conversion is wanted.'
  },
  {
    id:'video-mapping',
    severity:'medium',
    products:['voltago','max-cable','gan-140'],
    detail:'DEMO_VIDEOS provides verified official MP4s for these three products, but PRODUCTS[*].video is empty on all 12 entries, so PDP demos always show a placeholder. Phase 1 adds demoVideoId keys (not URLs) without changing UI.',
    decision:'Approve wiring demoVideoId -> DEMO_VIDEOS into PDP video modal in Phase 3.'
  },
  {
    id:'sparse-product-data',
    severity:'medium',
    products:PRODUCTS.map(p => p.id),
    detail:'Field coverage: gallery 2/12, specs 3/12, benefits 2/12, inBox 1/12, options 4/12, rating 11/12, reviews 6/12, compat 4/12, tag 2/12, video 0/12.',
    decision:'Provide verified PDP copy/media for sparse products or approve honest omission; do not fabricate.'
  },
  {
    id:'generic-faq-scope',
    severity:'medium',
    products:PRODUCTS.filter(p => p.id !== 'voltago').map(p => p.id),
    detail:'FAQS contains magnetic-cable questions and is currently shown on all non-VoltaGo PDPs including charger and carry-case pages.',
    decision:'Approve product-specific verified FAQs or omit FAQ section where none exist.'
  },
  {
    id:'related-products-heuristic',
    severity:'low',
    products:PRODUCTS.map(p => p.id),
    detail:'product.js selects same-category products first and pads with arbitrary others; no recommendation dataset exists.',
    decision:'Approve complementary relevance ranking for Phase 3.'
  },
  {
    id:'cart-option-key-contract',
    severity:'medium',
    products:['voltago','max-lite','max-cable','max-cable-only','zero'],
    detail:'seedSampleCart uses {pack,version}; PDP VoltaGo uses {package:name}; quick-add from generic cards uses {} and base price, bypassing selected variants.',
    decision:'Approve one canonical cart option contract for all entry points.'
  },
  {
    id:'bundle-product-relationship',
    severity:'low',
    products:['voltago','max-cable'],
    detail:'HOLIDAY_BUNDLES maps two bundles to productId voltago / max-cable with 30 variant-level prices and sold-out flags; relationship to VOLTAGO_PACKAGES and PRODUCTS prices is undocumented.',
    decision:'Confirm bundle-to-product relationships before any consolidation.'
  }
];
