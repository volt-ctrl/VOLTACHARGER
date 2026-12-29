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
    sections:['packages','story','estimates','overview','features','specs','inBox','guide','comparison','trust','demo','payment','reviews','faq','related'],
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
  image: 'assets/img/needs/voltago-in-use-optimized.webp',
  alt: 'VoltaGo MAX powering a laptop, phone, earbuds and smartwatch',
  heading: '27,000 mAh. Up to 140W to your laptop.',
  paragraphs:[
    'Charge five devices at once, or give a single USB-C port up to 140W for your laptop. Qi2 magnetic wireless charging sits on the front of the power bank, with a clear LCD display for power in and out.',
    'TSA-approved for air travel · 1.5 hours quick recharge · Emergency power station'
  ]
};
const VOLTAGO_GUIDE = [
  ['Know your ports','140W USB-C1, 45W USB-C2, 20W USB-C3 and 18W USB-A let you charge up to 5 devices at once.',IMG.voltago],
  ['Recharge the power bank','Connect to USB-C for a 1.5-hour quick recharge. The LCD display shows charging information.','assets/img/voltago/dark-lcd.webp'],
  ['Connect your devices','Plug into a USB-C or USB-A port for up to 140W single-port or 223W multi-port output.','assets/img/needs/voltago-in-use-optimized.webp'],
  ['Use wireless charging','Align a Qi2-compatible device with the magnetic circle on the front to activate wireless charging.','assets/img/voltago/qi2-indicator.webp'],
  ['Read the display','The LCD shows input and output wattage and temperature while you charge.','assets/img/voltago/dark-lcd.webp']
];
const PDP_PAYMENT_METHODS = ['American Express','Apple Pay','Google Pay','Klarna','Mastercard','PayPal','Shop Pay','Visa'];

/* ------------------------------------------------------------------
   VoltaGo MAX — 27,000 mAh verified product content
   Sources: supplied VOLTAGO_FAQS / PRODUCTS in data.js and the official
   live Volta PDP (https://www.voltacharger.com/products/voltago-max-powerbank),
   including its published comparison graphic. All imagery below is
   genuine Volta product media (local optimised copies under
   assets/img/voltago/). Claims NOT published in those sources —
   Panasonic cells, a separate money-back guarantee, and UL/CE/FCC/RoHS
   certification marks — are deliberately omitted rather than guessed.
   ------------------------------------------------------------------ */
const VOLTAGO_DATA = {
  sourceUrl:'https://www.voltacharger.com/products/voltago-max-powerbank',
  gallery:[
    IMG.voltago,
    'assets/img/voltago/dark-lcd.webp',
    'assets/img/voltago/qi2-indicator.webp',
    'assets/img/voltago/223w-output.webp',
    'assets/img/needs/voltago-in-use-optimized.webp',
    'assets/img/voltago/travel-pocket.webp'
  ],
  recommendedBundleId:'power', /* "Best Value" badge verified in VOLTAGO_PACKAGES */
  /* Hero stays focused on the four most persuasive verified benefits; the
     full specification set lives in the storytelling sections below. */
  heroBenefits:[
    ['Airline-safe capacity','27,000mAh (99Wh)'],
    ['Laptop fast charging','140W USB-C PD 3.1'],
    ['Combined output','Up to 223W'],
    ['Quick recharge','1.5 hours']
  ],
  keySpecs:[
    ['Capacity','27,000mAh (99Wh)'],
    ['Laptop charging','140W USB-C PD 3.1'],
    ['Combined output','Up to 223W'],
    ['Wireless','15W Qi2 magnetic'],
    ['Devices','Charge up to 5 at once'],
    ['Quick recharge','1.5 hours'],
    ['Air travel','TSA-approved carry-on'],
    ['Pass-through','Supported'],
    ['Battery lifecycle','Over 850 charge cycles']
  ],
  story:[
    { title:'140W USB-C laptop charging',
      text:'USB-C1 delivers up to 140W using USB PD 3.1 — enough for laptop fast charging from a single port.',
      image:'assets/img/needs/voltago-in-use-optimized.webp', alt:'VoltaGo MAX powering a laptop and other devices' },
    { title:'Up to 223W combined output',
      text:'Across all ports the VoltaGo MAX delivers up to 223W combined, adapting to each connected device.',
      image:'assets/img/voltago/223w-output.webp', alt:'VoltaGo MAX showing 140W single-port and 223W multi-port output' },
    { title:'15W Qi2 magnetic wireless charging',
      text:'A Qi2-certified 15W magnetic pad, compatible with MagSafe-enabled devices, charges without a cable.',
      image:'assets/img/voltago/qi2-indicator.webp', alt:'VoltaGo MAX with Qi2 magnetic charging indicator' },
    { title:'Charge up to five devices at once',
      text:'Three USB-C ports (140W, 45W, 20W), one USB-A port (18W) and the 15W wireless pad power up to five devices simultaneously.',
      image:'assets/img/needs/voltago-in-use-optimized.webp', alt:'VoltaGo MAX powering a laptop, phone, earbuds and smartwatch together' },
    { title:'Live power display',
      text:'The integrated LCD shows real-time power and port status while you charge.',
      image:'assets/img/voltago/dark-lcd.webp', alt:'VoltaGo MAX LCD power display' },
    { title:'1.5-hour quick recharge',
      text:'Recharge the power bank in under 1.5 hours using a 60W USB-C PD charger.',
      image:IMG.voltago, alt:'VoltaGo MAX power bank' },
    { title:'Pass-through charging',
      text:'Pass-through charging is supported, allowing the power bank and connected devices to charge at the same time.',
      image:'assets/img/voltago/qi-wireless.webp', alt:'VoltaGo MAX charging indicator with wireless charging' },
    { title:'Airline-safe 99Wh capacity',
      text:'27,000mAh (99Wh) is TSA-approved for carry-on luggage, rated at the maximum capacity airlines allow in carry-on.',
      image:'assets/img/voltago/travel-pocket.webp', alt:'VoltaGo MAX carried in a travel backpack pocket' },
    { title:'High-efficiency battery cells & long lifecycle',
      text:'High-efficiency lithium-ion cells deliver over 850 charge cycles in a military-grade build — a 2+ year lifespan compared with around 6 months for standard power banks.',
      image:'assets/img/voltago/comparison.webp', alt:'VoltaGo MAX performance and lifespan comparison with standard power banks' }
  ],
  compatibleGroups:[
    ['Laptops','MacBook Pro / Air (M1–M4), Dell XPS, HP Spectre, ThinkPad X1, Surface Laptop, ZenBook, Razer Blade, Galaxy Book'],
    ['Tablets','iPad Pro & Air (USB-C), Galaxy Tab S8/S9/S10, Surface Pro, Lenovo Tab P11 Pro'],
    ['Phones','iPhone 12–16 series (MagSafe), Galaxy S21–S25, Pixel 6–9, OnePlus 9–12, Xiaomi 14/15'],
    ['Wearables & audio','Galaxy Watch, Pixel Watch, Fitbit, Sony WH-1000XM, Bose QuietComfort, Jabra, AirPods']
  ],
  estimatesNote:'Charging estimates published by Volta; actual results vary by device, battery condition and usage.',
  estimates:[
    ['iPhone','Up to 8 full charges'],
    ['Android phones','Up to 5 full charges'],
    ['USB-C laptops','Up to 2.2 full charges'],
    ['Cameras','Up to 12 full charges'],
    ['Game controllers','Up to 5 full charges'],
    ['AirPods','Up to 50 full charges']
  ],
  trust:[
    { title:'18-month limited warranty', text:'Covers manufacturing defects, as stated on the official Volta product page.' },
    { title:'30-day returns', text:'Returns within 30 days of purchase, no questions asked.' },
    { title:'Shipping benefits', text:'Free shipping on Volta MAX; Travel Pack and Power Bundle include expedited free shipping. Volta ships to 150 countries.' },
    { title:'Flight-ready & Qi2-certified', text:'TSA-approved / FAA flight-ready for carry-on luggage, with a Qi2-certified 15W magnetic pad.' },
    { title:'Built-in safety features', text:'Overcharge protection, temperature regulation, short-circuit protection and smart power distribution.' }
  ],
  comparison:{
    columns:['VoltaGo MAX','Standard Power Banks'],
    rows:[
      ['2+ Year Lifespan','6 Months Lifespan'],
      ['Military Grade Build','Cheap Build'],
      ['27,000mAh','< 25,000mAh'],
      ['1.5 Hours Recharge Time','3+ Hours Recharge Time']
    ],
    sourceNote:'Direct comparison rows come from Volta’s published VoltaGo MAX comparison graphic; over 850 charge cycles from the published specifications. Standard power bank values are not stated where Volta does not publish them.',
    capabilities:[
      ['Laptop charging','140W USB-C PD 3.1'],
      ['Simultaneous devices','Up to 5 devices · 223W combined'],
      ['Magnetic wireless','15W Qi2-certified pad'],
      ['Airline suitability','27,000mAh / 99Wh · TSA carry-on'],
      ['Live power display','Integrated LCD with real-time power and port status']
    ]
  },
  relatedIds:['max-cable','gan-140','carry-case','tips-only'],

  /* Six-page PDF structural mapping -> VoltaGo MAX experience.
     Layout/hierarchy follows the supplied reference; every string below
     is verified VoltaGo content and every control is functional. */
  pdfSequence:[
    'hero','why','promo','statSplit','statBand','tabsVideo','comparison',
    'editorial','backers','faq','detailedReviews','related','footer'
  ],
  whyPoints:[
    ['Five devices at once','140W USB-C1, 45W USB-C2, 20W USB-C3, 18W USB-A and a 15W Qi2 wireless pad.'],
    ['140W laptop fast charging','USB PD 3.1 delivers up to 140W from a single USB-C port.'],
    ['Travel-ready 99Wh','27,000mAh is TSA-approved for carry-on luggage.'],
    ['Built to last','Over 850 charge cycles in a military-grade build.']
  ],
  promo:{
    eyebrow:'Bundle & save',
    heading:'Power your whole <em>setup.</em>',
    text:'Save up to ₦251,751 with the Power Bundle — VoltaGo MAX, 140W Giga GaN Charger and Volta MAX Cable, plus a free carry-on case.',
    cta:'Choose your bundle', target:'#choose-package'
  },
  statSplit:{
    eyebrow:'Made to move',
    heading:'Power that lasts.',
    text:'27,000mAh (99Wh) is rated at the maximum capacity airlines allow in carry-on luggage, with enough power to take a phone from empty to full more than five times over.',
    stats:[['27,000mAh','Battery capacity'],['99Wh','Airline-safe carry-on']],
    image:'assets/img/needs/voltago-in-use-optimized.webp',
    alt:'VoltaGo MAX powering a laptop, phone, earbuds and smartwatch',
    cta:'Explore specifications', target:'#specs-title'
  },
  statBand:{
    eyebrow:'Charging performance',
    heading:'Built for <em>every device.</em>',
    stats:[
      ['140W','USB-C PD 3.1 laptop charging'],
      ['223W','Combined output'],
      ['15W','Qi2 magnetic wireless'],
      ['5','Devices at once']
    ],
    checks:[
      'TSA-approved / FAA flight-ready carry-on',
      'Qi2-certified 15W magnetic pad',
      'Over 850 charge cycles',
      'Overcharge, temperature and short-circuit protection'
    ]
  },
  tabsVideo:{
    eyebrow:'In detail',
    heading:'Power, <em>up close.</em>',
    tabs:[
      ['140W Laptop',0],['223W Output',1],['15W Qi2',2],['Five Devices',3],
      ['Live Display',4],['1.5h Recharge',5],['Pass-Through',6],['Airline-Safe',7]
    ]
  },
  editorial:{
    eyebrow:'Travel ready',
    heading:'Productivity, <em>wherever you go.</em>',
    text:'Slim, flight-approved design with a durable aluminum casing, integrated LCD display and smart power distribution.',
    image:'assets/img/voltago/travel-pocket.webp',
    alt:'VoltaGo MAX carried in a travel backpack pocket',
    cta:'Choose your bundle', target:'#choose-package'
  },
  backers:{
    eyebrow:'Community',
    stat:'1,560+',
    statLabel:'Kickstarter backers',
    quote:'27,000 mAh / 99 Wh capacity. Enough charge to take a phone from empty to full more than five times over, or keep a laptop running through a full day away from a wall outlet.',
    attribution:'Volta product page',
    image:'assets/img/voltago/dark-lcd.webp',
    alt:'VoltaGo MAX LCD power display'
  }
};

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
