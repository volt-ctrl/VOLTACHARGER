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

/* ------------------------------------------------------------------
   VOLTAGO_COMP — supplied VoltaGo MAX master product-page design
   (six-page PDF + full-page VoltaGo composition master).
   Source of truth for the complete VoltaGo MAX page composition:
   hero pricing/bundles, trust strip, campaign, benefits, performance,
   technology, ports, comparison, customer stories, reviews, details,
   safety, FAQ, holiday banner and newsletter. All values come from
   the supplied Volta master; where they differ from earlier data.js
   entries (VOLTAGO_PACKAGES / PRODUCTS.voltago.price / older estimates),
   the conflict is recorded in PRODUCT_DATA_ISSUES for review and the
   newer supplied master is used on this page.
   ------------------------------------------------------------------ */
const VOLTAGO_COMP = {
  source:'Supplied VoltaGo MAX product page master',
  badge:'Best seller',
  rating:4.9, reviewCount:3421, customerCount:'350,000+',
  title:'VoltaGo MAX – 27,000 mAh',
  summary:'A high-capacity, laptop-ready power bank built for work, travel and everyday charging. Charge apps, phones, earbuds and more — all at once — with magnetic ease.',
  heroSpecs:[['27,000mAh','Battery Capacity'],['140W','140W Laptop Charging'],['223W','Total Output']],
  heroFeatures:[
    '15W Qi2 magnetic charging',
    'Charge up to 5 devices simultaneously',
    '99Wh airline-safe capacity',
    'Live power display',
    'Panasonic 21700 battery cells'
  ],
  pricing:{ amount:349000, was:399000, save:50000, percent:13, currency:'NGN' },
  bundles:[
    { id:'solo', name:'Solo', contents:'VoltaGo MAX only', price:349000, was:null, save:null, shipping:'Free shipping' },
    { id:'travel', name:'Travel Pack', contents:'VoltaGo MAX + Carry Case', price:398000, was:466000, save:68000, shipping:'Free shipping' },
    { id:'power', name:'Power Bundle', contents:'VoltaGo MAX + Max Cable + Carry Case', price:518000, was:653000, save:135000, shipping:'Free shipping', badge:'Best Value', recommended:true }
  ],
  trust:[
    ['delivery','Fast Delivery','Nationwide'],
    ['shield','Secure Payment','100% Protected'],
    ['warranty','12-Month Warranty','Covered for your peace of mind'],
    ['people','Trusted by','350,000+ Customers']
  ],
  campaign:{
    eyebrow:'VOLTAGO MAX',
    heading:'Power that keeps up with <em>your life.</em>',
    text:'Laptop-ready. Travel-safe. Built to power more of what you do, for longer. Wherever you are.',
    caption:'A versatile power solution that does more — from charging a laptop to wirelessly powering your phone.',
    cta:'Watch the Full Story', duration:'1:24',
    image:'assets/img/needs/voltago-in-use-optimized.webp',
    alt:'VoltaGo MAX powering a laptop and everyday devices'
  },
  benefits:[
    ['140W Laptop Charging','Power your laptop at full speed with USB-C PD 3.1.','assets/img/voltago/223w-output.webp'],
    ['223W Combined Output','Power multiple devices simultaneously without slowing down.','assets/img/voltago/dark-lcd.webp'],
    ['15W Qi2 Magnetic Charging','A fast, secure magnetic charge that just works.','assets/img/voltago/qi2-indicator.webp'],
    ['Live Power Display','See your remaining battery at a glance.','assets/img/voltago/dark-lcd.webp']
  ],
  estimates:[
    ['MacBook Pro 16"','1.2 charges','laptop'],
    ['iPhone 15 Pro','5.4 charges','phone'],
    ['iPhone 13','3.5 charges','phone'],
    ['Nintendo Switch','4.8 charges','console'],
    ['AirPods Pro','23+ charges','earbuds']
  ],
  technology:{
    lead:{ title:'Magnetic Snap-in Design', text:'A seamless, secure magnetic charge that just works.', image:'assets/img/features/magnetic-snap.webp' },
    panels:[
      ['Panasonic 21700 Cells','6,000mAh high-performance battery cells deliver longer life & faster recharge.'],
      ['Airline-Safe (99Wh)','TSA-approved for carry-on travel without compromise.'],
      ['Charge Up to 5 Devices','Power a laptop, phone, earbuds and more simultaneously.']
    ]
  },
  ports:{
    image:'assets/img/voltago/223w-output.webp',
    alt:'VoltaGo MAX output specifications',
    rows:[
      ['USB-C1','140W','USB PD 3.1 — laptop fast charging'],
      ['USB-C2','45W','Tablets and phones'],
      ['USB-C3','20W','Phones and accessories'],
      ['USB-A','18W','Quick Charge 3.0 compatible devices'],
      ['Qi2 Wireless','15W','MagSafe-compatible magnetic pad']
    ]
  },
  comparison:{
    columns:['Feature','VoltaGo MAX','Regular Power Bank'],
    rows:[
      ['Battery Capacity','27,000mAh','10,000–20,000mAh'],
      ['Laptop Charging','140W (USB-C PD 3.1)','10W–60W'],
      ['Total Output','223W','10W–60W'],
      ['Simultaneous Charging','Up to 5 devices','1–2 devices'],
      ['Magnetic Wireless Charging','15W Qi2','Not supported'],
      ['Recharge Time','1.5 Hours','3–6 hours'],
      ['Airline-Safe','99Wh (TSA Approved)','No'],
      ['Live Power Display','Yes (LCD)','No']
    ]
  },
  stories:{
    heading:'Loved by <em>350,000+ users</em>',
    text:'Real people. Real experiences. Here’s what our customers are saying.',
    featured:{ quote:'The best power bank I’ve used. It charges my MacBook, phone and AirPods at the same time, and the battery lasts for days.', author:'Osuol O.', role:'Verified buyer' },
    photos:[
      { src:'assets/img/voltago/reviews/customer-4.webp', alt:'Customer photo of VoltaGo MAX in its carry case', video:false },
      { src:'assets/img/voltago/reviews/customer-1.webp', alt:'Customer photo of VoltaGo MAX charging with a red cable', video:false },
      { src:'assets/img/voltago/reviews/customer-3.webp', alt:'Customer video review thumbnail of VoltaGo MAX on a laptop', video:true },
      { src:'assets/img/voltago/reviews/customer-2.webp', alt:'Customer photo of VoltaGo MAX charging devices at a desk', video:false }
    ]
  },
  reviews:{
    rating:4.9, count:3421,
    distribution:[['5',92],['4',6],['3',2],['2','<1%'],['1','<1%']],
    featured:'The best power bank I’ve used. It charges my MacBook, phone and AirPods at the same time, and the battery lasts for days.'
  },
  details:{
    intro:'Why VoltaGo MAX?',
    materials:'Durable aluminum casing with a high-efficiency lithium-ion battery and an integrated LCD power display.',
    safety:[
      ['Overcharge Protection','Built-in overcharge protection'],
      ['Overheat Protection','Temperature regulation while charging'],
      ['Short-Circuit Protection','Short-circuit protection'],
      ['Panasonic Battery Cells','6,000mAh high-performance 21700 cells']
    ]
  },
  holiday:{
    eyebrow:'Holiday Offer',
    heading:'Save up to 20% on VoltaGo MAX bundles + free gifts.',
    cta:'Shop the Offer',
    url:'https://www.voltacharger.com/pages/powerbank-max-cable-offer',
    image:'assets/img/holiday/powerbank-bundle.webp',
    alt:'VoltaGo MAX + Volta MAX Cable holiday bundle'
  },
  newsletter:{ heading:'Stay in the Loop', text:'Be the first to know about new products, offers and updates from Volta.' },
  /* Three distinct verified video experiences from official Volta sources */
  demoVideo:{
    src:'assets/video/voltago-1304418.mp4',
    poster:'assets/video/voltago-1304418.jpg',
    duration:'1:24'
  },
  guideVideos:{
    heading:'Get to Know Your <em>VoltaGo MAX</em>',
    sub:'Everything you need to understand, set up and get the most from your power bank.',
    featured:{
      title:'VOLTAGO MAX — Charge Everything Everywhere',
      desc:'An introduction to 27,000mAh capacity, 223W total output, multiple ports and Qi2 wireless charging.',
      poster:'assets/video/voltago-guide-intro.webp',
      src:'https://www.voltacharger.com/cdn/shop/videos/c/vp/1373233b1f3e464bbb5936f1577d3f22/1373233b1f3e464bbb5936f1577d3f22.HD-1080p-7.2Mbps-48262150.mp4?v=0',
      source:'Volta product page'
    },
    supporting:[{
      title:'VoltaGo MAX Product Demonstration',
      desc:'See the power bank, magnetic pad and LCD display in action.',
      poster:'assets/video/voltago-1304418.jpg',
      src:'assets/video/voltago-1304418.mp4',
      duration:'1:24',
      source:'Official Volta demo'
    }]
  },
  expertVideos:{
    heading:'What the <em>Experts</em> Are Saying',
    sub:'Independent perspectives from creators who have tested VoltaGo MAX.',
    featured:{
      title:'The Most Future Rich Powerbank',
      reviewer:'Joshua Vergara',
      poster:'assets/video/voltago-expert-joshua.webp',
      src:'https://www.voltacharger.com/cdn/shop/videos/c/vp/88467413c8214190b9e28852a8e60715/88467413c8214190b9e28852a8e60715.HD-720p-1.6Mbps-48118914.mp4?v=0',
      source:'Volta product page'
    }
  },
  /* Genuine customer photograph/video review thumbnails plus clearly
     labelled Unsplash portrait placeholders for forthcoming video stories. */
  feedbackVideos:[
    { src:'assets/img/stories/story-curly-640.webp', label:'Video testimonial coming soon', credit:'Nolan Manning / Unsplash' },
    { src:'assets/img/stories/story-cafe-640.webp', label:'Video testimonial coming soon', credit:'İlker Kurtel / Unsplash' },
    { src:'assets/img/stories/story-outdoor-640.webp', label:'Video testimonial coming soon', credit:'Slav Romanov / Unsplash' },
    { src:'assets/img/stories/story-golden-640.webp', label:'Video testimonial coming soon', credit:'Arjunsyah / Unsplash' }
  ],
  realCustomerVideoUrl:STORE + '/products/voltago-max-powerbank',
  /* Full structured specifications from the supplied VoltaGo MAX master and
     the official Volta product page specifications table. */
  specifications:[
    ['Battery Capacity','27,000mAh (99Wh)'],
    ['Battery Technology','Panasonic 21700 high-performance cells · 6,000mAh cells'],
    ['Battery Lifecycle','Over 850 charge cycles'],
    ['Total Output','Up to 223W combined'],
    ['USB-C1 Output','140W (USB PD 3.1)'],
    ['USB-C2 Output','45W'],
    ['USB-C3 Output','20W'],
    ['USB-A Output','18W (Quick Charge 3.0)'],
    ['Wireless Charging','15W Qi2 magnetic pad (MagSafe-compatible)'],
    ['Simultaneous Devices','Up to 5 devices'],
    ['Pass-Through Charging','Supported — charge the power bank and connected devices simultaneously'],
    ['Recharge Time','Under 1.5 hours with a 60W USB-C PD charger'],
    ['Power Display','Integrated LCD showing real-time power and port status'],
    ['Dimensions & Weight','21 × 9.5 × 2.7 cm · 625 g'],
    ['Travel Compliance','TSA-approved for carry-on luggage (99Wh)'],
    ['Safety Features','Overcharge protection, temperature regulation, short-circuit protection, smart power distribution'],
    ['Compatible Devices','MacBook Pro / Air (M1–M4), Dell XPS, ThinkPad X1, Surface Laptop, iPad Pro / Air (USB-C), iPhone 12–16, Galaxy S21–S25, Pixel 6–9, AirPods, Galaxy Watch, Nintendo Switch, Steam Deck']
  ]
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
    id:'voltago-master-conflict',
    severity:'high',
    products:['voltago'],
    detail:'The supplied VoltaGo MAX master page specifies ₦349,000 Solo / ₦398,000 Travel Pack / ₦518,000 Power Bundle, 4.9 (3,421 reviews), device estimates (1.2 / 5.4 / 3.5 / 4.8 / 23+ charges), a full regular-power-bank comparison and Panasonic 21700 cells. Earlier VOLTAGO_PACKAGES (₦193,505 / ₦223,823 / ₦287,849), PRODUCTS["voltago"].price (₦302,700) and live-page estimates differ. COMP uses the newer supplied master on the VoltaGo MAX page; other surfaces were not altered.',
    decision:'Confirm which dataset is canonical before updating VOLTAGO_PACKAGES / PRODUCTS globally.'
  },
  {
    id:'bundle-product-relationship',
    severity:'low',
    products:['voltago','max-cable'],
    detail:'HOLIDAY_BUNDLES maps two bundles to productId voltago / max-cable with 30 variant-level prices and sold-out flags; relationship to VOLTAGO_PACKAGES and PRODUCTS prices is undocumented.',
    decision:'Confirm bundle-to-product relationships before any consolidation.'
  }
];
