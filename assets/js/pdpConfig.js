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
   VoltaGo MAX Offer page (https://www.voltacharger.com/pages/voltago-max-offer).
   Offer-page claims are identified as Volta-published information. Images
   used in the technical sections are official Volta media saved locally in
   assets/img/voltago/.
   ------------------------------------------------------------------ */
const VOLTAGO_DATA = {
  sourceUrl:'https://www.voltacharger.com/pages/voltago-max-offer',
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
    ['Battery lifecycle','Over 80% capacity after 850 full cycles; 2.5× generic Li-Po cycle life, per Volta']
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
      text:'Volta states the power bank recharges to full in about 1.5 hours.',
      image:IMG.voltago, alt:'VoltaGo MAX power bank' },
    { title:'Pass-through charging',
      text:'Pass-through charging is supported, allowing the power bank and connected devices to charge at the same time.',
      image:'assets/img/voltago/qi-wireless.webp', alt:'VoltaGo MAX charging indicator with wireless charging' },
    { title:'Airline-safe 99Wh capacity',
      text:'27,000mAh (99Wh) is TSA-approved for carry-on luggage, rated at the maximum capacity airlines allow in carry-on.',
      image:'assets/img/voltago/travel-pocket.webp', alt:'VoltaGo MAX carried in a travel backpack pocket' },
    { title:'Panasonic 21700 cells & long lifecycle',
      text:'Panasonic 21700 cells retain over 80% capacity after 850 full cycles; Volta states that is 2.5× the cycle life of generic Li-Po packs.',
      image:'assets/img/voltago/comparison.webp', alt:'VoltaGo MAX performance and lifespan comparison with standard power banks' }
  ],
  compatibleGroups:[
    ['Laptops','MacBook Pro / Air (M1–M4), Dell XPS, HP Spectre, ThinkPad X1, Surface Laptop, ZenBook, Razer Blade, Galaxy Book'],
    ['Tablets','iPad Pro & Air (USB-C), Galaxy Tab S8/S9/S10, Surface Pro, Lenovo Tab P11 Pro'],
    ['Phones','iPhone 12–16 series (MagSafe), Galaxy S21–S25, Pixel 6–9, OnePlus 9–12, Xiaomi 14/15'],
    ['Wearables & audio','Galaxy Watch, Pixel Watch, Fitbit, Sony WH-1000XM, Bose QuietComfort, Jabra, AirPods']
  ],
  estimatesNote:'Volta-published charging estimates, not guaranteed results; actual performance varies by device, battery condition and usage.',
  estimates:[
    ['MacBook Pro 16-inch','2.2 full charges'],
    ['iPhone 16 / Pro','5–8 full charges'],
    ['iPad Pro M4','2–4 full charges'],
    ['Nintendo Switch / Steam Deck','4 full charges'],
    ['AirPods / earbuds','50 full charges'],
    ['Apple Watch','60 full charges']
  ],
  trust:[
    { title:'12-month limited warranty', text:'The Complete Travel Kit is listed separately with an 18-month warranty.' },
    { title:'30-day money-back guarantee', text:'As stated on the official VoltaGo MAX offer page.' },
    { title:'Free tracked shipping', text:'Local shipping/no-customs terms are listed for the US, UK, EU, Australia and Canada; check other destinations at checkout.' },
    { title:'Flight-ready & Qi2-certified', text:'TSA-approved / FAA flight-ready for carry-on luggage, with a Qi2-certified 15W magnetic pad.' },
    { title:'Built-in safety features', text:'Overcharge protection, temperature regulation, short-circuit protection and smart power distribution.' }
  ],
  comparison:{
    columns:['VoltaGo MAX','Regular power bank'],
    rows:[
      ['27,000mAh (99Wh)','10,000–20,000mAh'],
      ['140W USB-C PD 3.1 laptop output','20–30W; typically phone-focused'],
      ['Up to 5 devices · 223W combined','1–2 devices; output may slow'],
      ['About 1.5-hour recharge','6–8 hours'],
      ['15W Qi2 magnetic charging','No'],
      ['99Wh TSA/FAA carry-on suitability','Limits vary; capacity may be unmarked'],
      ['Live LCD wattage display','Typically 4 LED indicators']
    ],
    sourceNote:'Regular power-bank figures are the comparison values published on Volta’s offer page; products vary.',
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
     ['Built to last','Over 80% capacity after 850 full cycles, per Volta.']
  ],
  promo:{
    eyebrow:'Bundle & save',
    heading:'Power your whole <em>setup.</em>',
    text:'Save £141.61 with the Power Bundle — VoltaGo MAX, 140W Giga GaN Charger and Volta MAX Cable, plus a free carry-on case.',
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
      'Over 80% capacity after 850 full cycles, per Volta',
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
    stat:'1,591',
    statLabel:'Kickstarter backers · $262,100 raised',
    quote:'27,000 mAh / 99 Wh capacity. Enough charge to take a phone from empty to full more than five times over, or keep a laptop running through a full day away from a wall outlet.',
    attribution:'Volta product page',
    image:'assets/img/voltago/dark-lcd.webp',
    alt:'VoltaGo MAX LCD power display'
  }
};

/* ------------------------------------------------------------------
   VOLTAGO_COMP — VoltaGo MAX page content and presentation data.
   Product education, technical artwork, trust proof and current offer
   terms are audited against the official VoltaGo MAX Offer page.
    GBP bundle pricing and its dated conversion basis are maintained in
    data.js; Solo uses the UK offer price while Travel/Power derive from NGN.
   ------------------------------------------------------------------ */
const VOLTAGO_COMP = {
  source:'Official VoltaGo MAX offer page',
  sourceUrl:'https://www.voltacharger.com/pages/voltago-max-offer',
  badge:'Best seller',
  customerCount:'350,000+',
  title:'VoltaGo MAX – 27,000 mAh',
  summary:'One 99Wh, 223W power bank for your laptop, phone, tablet and everyday carry — bringing laptop power, magnetic phone charging and flight-ready backup together.',
  heroSpecs:[['27,000mAh','Battery Capacity'],['140W','140W Laptop Charging'],['223W','Total Output']],
  heroFeatures:[
    '15W Qi2 magnetic charging',
    'Charge up to 5 devices simultaneously',
    '99Wh airline-safe capacity',
    'Live power display',
    'Panasonic 21700 battery cells'
  ],
  proof:{
    crowdfunding:'$262,100',
    backers:'1,591',
    customers:'350,000+',
    trustpilot:'4.6/5',
    notebookcheck:'“A Swiss Army knife of portable power.”'
  },
  offer:{
    carryCase:'Free protective carry case with every order',
    shipping:'Free tracked shipping',
    guarantee:'30-day money-back guarantee',
    warranty:'12-month limited warranty',
    completeKitWarranty:'Volta lists an 18-month warranty specifically for the Complete Travel Kit.',
    shippingNote:'Volta lists local shipping with no customs for the US, UK, EU, Australia and Canada. Shipping and customs terms for other destinations should be checked at checkout.'
  },
  campaign:{
    eyebrow:'VOLTAGO MAX',
    heading:'One power bank. <em>Your entire setup.</em>',
    text:'Bring one 99Wh power bank instead of separate laptop, magnetic-phone and flight-backup chargers. Power a laptop and up to four more devices at a café, airport or hotel desk — including while the bank recharges.',
    caption:'A versatile power solution that does more — from charging a laptop to wirelessly powering your phone.',
    cta:'Watch the Full Story', duration:'1:24',
    image:'assets/img/needs/voltago-in-use-optimized.webp',
    alt:'VoltaGo MAX powering a laptop and everyday devices'
  },
  benefits:[
    { value:'140W', title:'Laptop power, from one port', text:'USB-C PD 3.1 can take a MacBook Pro 16-inch from 0 to 50% in under 30 minutes, according to Volta.', layout:'lead' },
    { value:'5 devices', title:'Your everyday setup, together', text:'Charge a laptop, tablet, phone, earbuds and watch across the USB ports and Qi2 pad.', layout:'devices' },
    { value:'15W', title:'Qi2 magnetic charging', text:'Snap a compatible iPhone onto the magnetic pad; keep the ports free for other devices.', layout:'compact' },
    { value:'Live', title:'Power at a glance', text:'See remaining capacity, input/output power, temperature and estimated time to full.', layout:'compact' },
    { value:'1.5h', title:'Recharge with pass-through', text:'Refill in about 1.5 hours while it continues powering connected devices.', layout:'compact' },
    { value:'99Wh', title:'Ready for carry-on travel', text:'Below the 100Wh threshold; TSA/FAA carry-on suitability is stated by Volta.', layout:'travel' },
    { value:'850+', title:'Panasonic 21700 cells', text:'Volta states the cells retain over 80% capacity after 850 full cycles — 2.5× the cycle life of generic Li-Po packs.', layout:'cells' }
  ],
  estimatesNote:'Volta-published charging estimates, not guaranteed results. Actual performance varies by device, battery condition and usage.',
  estimates:[
    ['MacBook Pro 16-inch','2.2 full charges','laptop'],
    ['iPhone 16 / Pro','5–8 full charges','phone'],
    ['iPad Pro M4','2–4 full charges','tablet'],
    ['Nintendo Switch / Steam Deck','4 full charges','console'],
    ['AirPods / earbuds','50 full charges','earbuds'],
    ['Apple Watch','60 full charges','watch']
  ],
  technology:{
    lead:{ title:'Engineered from the inside out', text:'An exploded view of the display, Qi2 coil, aluminium shell, smart control board and Panasonic 21700 cells.', image:'assets/img/voltago/exploded-view.png', alt:'Official VoltaGo MAX exploded-view product illustration with internal components labelled' },
    panels:[
      ['Panasonic 21700 cells','Over 80% capacity after 850 full cycles; Volta states 2.5× the cycle life of generic Li-Po packs.'],
      ['Smart control board','Balances power across five outputs and manages charging protections.'],
      ['Live display','Shows remaining capacity, per-port input/output power, temperature and recharge time.'],
      ['15W Qi2 coil','The magnetic pad charges a compatible phone without using a cable.'],
      ['Pass-through charging','Power connected devices while the bank itself is recharging.'],
      ['Protection & compliance','Thermal, overcharge and short-circuit protection. Volta lists Qi2/WPC, CE, FCC and RoHS; ISO 9001/14001 manufacturing standards are also shown.']
    ],
    certificationsImage:'assets/img/voltago/certified-desk.png',
    certificationsAlt:'Official VoltaGo MAX compliance graphic showing CE, FCC, Qi2 and ISO marks'
  },
  ports:{
    image:'assets/img/voltago/ports-labelled.png',
    alt:'Official annotated VoltaGo MAX image identifying the Qi2 pad, USB-C1, USB-C2, USB-C3 and USB-A outputs',
    rows:[
      ['USB-C1','Up to 140W','MacBook Pro 16-inch and other USB-C PD 3.1 laptops; also recharges the bank'],
      ['USB-C2','Up to 45W','iPad, Nintendo Switch and Steam Deck'],
      ['USB-C3','Up to 20W','iPhone and Android phones'],
      ['USB-A','Up to 18W','Earbuds, watches and older USB cables'],
      ['Qi2 pad','Up to 15W','Qi2-compatible / MagSafe iPhones, cable-free']
    ]
  },
  comparison:{
    columns:['Feature','VoltaGo MAX','Regular Power Bank'],
    rows:[
      ['Battery capacity','27,000mAh (99Wh)','10,000–20,000mAh'],
      ['One-port laptop output','140W USB-C PD 3.1','20–30W; typically phone-focused'],
      ['Simultaneous charging','Up to 5 devices · 223W combined','1–2 devices; output may slow'],
      ['Self-recharge','About 1.5 hours','6–8 hours'],
      ['Magnetic wireless','15W Qi2','No'],
      ['Airline carry-on','99Wh; TSA/FAA carry-on suitable','Limits vary; capacity may be unmarked'],
      ['Live wattage display','LCD with live input/output power','Typically 4 LED indicators']
    ],
    sourceNote:'Regular power-bank figures are the comparison values published on Volta’s offer page; products vary.',
    accessories:[
      'Apple 96W USB-C adapter',
      'MagSafe charger',
      'Apple Watch magnetic charger',
      '20W USB-C adapter + cable',
      'OnePlus 65W adapter + cable',
      'Huawei SuperCharge 66W adapter'
    ]
  },
  stories:{
    heading:'Customer words. <em>Product-specific proof.</em>',
    text:'Volta’s offer page features these buyer comments for VoltaGo MAX.',
    reviews:[
      { quote:'Too much power. Best battery charger that I have ever used. Solid built, fast, and easy to use.', author:'Chuck C. and Christopher C.', role:'Verified buyers' },
      { quote:'I keep a charge for everything everywhere I go... love it.', author:'Alfred J.', role:'Verified buyer' }
    ],
    backerDeliveries:[
      { src:'assets/img/voltago/backers/M1NTYB3AN.webp', alt:'VoltaGo MAX box, power bank and open travel case photographed by a backer', name:'M1NTYB3AN', date:'22 May 2025', dateTime:'2025-05-22' },
      { src:'assets/img/voltago/backers/LILJOE17.webp', alt:'VoltaGo MAX box and travel case photographed on a marble worktop by a backer', name:'LILJOE17', date:'21 May 2025', dateTime:'2025-05-21' },
      { src:'assets/img/voltago/backers/haloweenhamster.webp', alt:'VoltaGo MAX in its packaging beside two travel cases, photographed by a backer', name:'haloweenhamster', date:'27 May 2025', dateTime:'2025-05-27' }
    ],
    photos:[
      { src:'assets/img/voltago/reviews/customer-4.webp', alt:'Customer photo of VoltaGo MAX in its carry case', video:false },
      { src:'assets/img/voltago/reviews/customer-1.webp', alt:'Customer photo of VoltaGo MAX charging with a red cable', video:false },
      { src:'assets/img/voltago/reviews/customer-3.webp', alt:'Customer video review thumbnail of VoltaGo MAX on a laptop', video:true },
      { src:'assets/img/voltago/reviews/customer-2.webp', alt:'Customer photo of VoltaGo MAX charging devices at a desk', video:false }
    ]
  },
  reviews:{
    trustpilotRating:'4.6/5',
    trustpilotUrl:'https://www.trustpilot.com/review/voltacharger.com'
  },
  details:{
    intro:'Why VoltaGo MAX?',
    materials:'Durable aluminum casing with a high-efficiency lithium-ion battery and an integrated LCD power display.',
    safety:[
      ['Overcharge Protection','Built-in overcharge protection'],
      ['Thermal Protection','Temperature monitoring and regulation'],
      ['Short-Circuit Protection','Short-circuit protection across charging'],
      ['Smart Power Control','The control board manages output across connected devices']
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
      quote:'The most feature-rich power bank.',
      poster:'assets/video/voltago-expert-joshua.webp',
      src:'https://www.voltacharger.com/cdn/shop/videos/c/vp/88467413c8214190b9e28852a8e60715/88467413c8214190b9e28852a8e60715.HD-720p-1.6Mbps-48118914.mp4?v=0',
      source:'Volta product page'
    }
  },
  journeyVideos:[
    {
      title:'Charging a laptop at the airport',
      poster:'assets/img/stories/story-curly-640.webp',
      alt:'Illustrative portrait of a smiling woman with curly hair',
      status:'Video coming soon',
      context:'Illustrative portrait'
    },
    {
      title:'Packing it in a carry-on',
      poster:'assets/img/stories/story-outdoor-640.webp',
      alt:'Illustrative photo of a woman smiling outdoors',
      status:'Video coming soon',
      context:'Illustrative portrait'
    },
    {
      title:'Working from a café',
      poster:'assets/img/stories/story-cafe-640.webp',
      alt:'Illustrative photo of a man working on a laptop in a café',
      status:'Video coming soon',
      context:'Illustrative portrait'
    },
    {
      title:'Five devices at once',
      poster:'assets/img/stories/story-golden-640.webp',
      alt:'Illustrative portrait of a man in warm golden-hour light',
      status:'Video coming soon',
      context:'Illustrative portrait'
    }
  ],
  /* Genuine customer photograph/video review thumbnails plus clearly
     labelled Unsplash portrait placeholders for forthcoming video stories. */
  feedbackVideos:[
    { src:'assets/img/stories/story-curly-640.webp', label:'Video testimonial coming soon', credit:'Nolan Manning / Unsplash' },
    { src:'assets/img/stories/story-cafe-640.webp', label:'Video testimonial coming soon', credit:'İlker Kurtel / Unsplash' },
    { src:'assets/img/stories/story-outdoor-640.webp', label:'Video testimonial coming soon', credit:'Slav Romanov / Unsplash' },
    { src:'assets/img/stories/story-golden-640.webp', label:'Video testimonial coming soon', credit:'Arjunsyah / Unsplash' }
  ],
  realCustomerVideoUrl:STORE + '/products/voltago-max-powerbank',
  /* Full structured specifications audited against the official VoltaGo MAX
     offer page and used in the existing comparison-to-specifications flow. */
  specifications:[
    ['Battery Capacity','27,000mAh (99Wh)'],
    ['Battery Technology','Panasonic 21700 lithium-ion cells'],
    ['Battery Lifecycle','Volta states >80% capacity after 850 full cycles; 2.5× generic Li-Po cycle life'],
    ['Total Output','Up to 223W combined'],
    ['USB-C1 Output','140W (USB PD 3.1)'],
    ['USB-C2 Output','45W'],
    ['USB-C3 Output','20W'],
    ['USB-A Output','18W (Quick Charge 3.0)'],
    ['Wireless Charging','15W Qi2 magnetic pad (MagSafe-compatible)'],
    ['Simultaneous Devices','Up to 5 devices'],
    ['Pass-Through Charging','Supported — charge the power bank and connected devices simultaneously'],
    ['Recharge Time','About 1.5 hours to full, per Volta offer page'],
    ['Power Display','Integrated LCD showing real-time power and port status'],
    ['Dimensions & Weight','21 × 9.5 × 2.7 cm · 625 g'],
    ['Travel Compliance','TSA-approved for carry-on luggage (99Wh)'],
    ['Safety Features','Thermal, overcharge and short-circuit protection; smart power distribution'],
    ['Certifications & compliance','Offer page lists Qi2/WPC, CE, FCC and RoHS; ISO 9001/14001 manufacturing standards are also shown'],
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
    detail:'UK display price uses the £99 Solo offer (was £152); Travel Pack and Power Bundle display values are converted from the NGN package sheet.',
    decision:'Recheck converted bundle prices against current UK offers before changing package contents.'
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
    products:['max-lite','voltago'],
    detail:'Catalogue uses GBP for max-lite and VoltaGo MAX, and NGN for the remaining 10 products. Currencies must never be assumed or summed across.',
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
    detail:'Solo uses the published UK offer price; Travel Pack and Power Bundle values are converted at the dated GBP/NGN reference rate documented in data.js.',
    decision:'Keep the currency mapping explicit and verify converted bundle prices if official UK bundle prices become available.'
  },
  {
    id:'bundle-product-relationship',
    severity:'low',
    products:['voltago','max-cable'],
    detail:'HOLIDAY_BUNDLES maps two bundles to productId voltago / max-cable with 30 variant-level prices and sold-out flags; relationship to VOLTAGO_PACKAGES and PRODUCTS prices is undocumented.',
    decision:'Confirm bundle-to-product relationships before any consolidation.'
  }
];
