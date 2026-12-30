/* ============================================================
   VOLTA — verified data layer
   Every value here is taken from one of two referenced sources:
     [DS]  Volta Design System 2.0 — DESIGN.md / design system site
     [LIVE] voltacharger.com (homepage, collection, PDP, cart)
   Nothing is invented. Prices are shown in the currency of their
   verified source. README.md explains this decision.
   ============================================================ */

const STORE = 'https://www.voltacharger.com';
const CDN = STORE + '/cdn/shop/files/';
const SHOP = 'https://cdn.shopify.com/s/files/1/1812/3983/files/';

/* --- verified imagery -------------------------------------------------- */
const IMG = {
  liteCable:   CDN + 'maxlite-page-cable.webp?width=1400',
  liteDual:    CDN + 'maxlite-page-dual.webp?width=1080',
  liteElbow:   CDN + 'maxlite-page-elbow.webp?width=1080',
  liteUsbc:    CDN + 'maxlite-page-tipon-usbc.webp?width=1080',
  liteLight:   CDN + 'maxlite-page-tipon-light.webp?width=1080',
  liteMicro:   CDN + 'maxlite-page-tipon-micro.webp?width=1080',

  max:         CDN + 'Volta_MAX_Cable_-_With_3_tips.webp?v=1775595378&width=1080',
  maxOnly:     CDN + 'braided_blck_xtra.webp?v=1771420482&width=1080',
  zero:        CDN + 'Volta_Zero-240W.webp?v=1774883390&width=1070',
  magAdapter:  CDN + 'Straight-mag_Alone.webp?v=1797454599&width=725',
  extension:   CDN + 'MaxExCGI.webp?v=1732722702&width=1200',
  carryCase:   CDN + 'case.jpg?v=1747042981&width=1320',
  magRing:     CDN + 'MagRingProductImage_1.png?v=1725614716&width=1200',
  tipCase:     CDN + 'TipContainerProductImage.webp?v=1756973219&width=1080',
  voltago:     CDN + 'voltago_max_image.webp?v=1774350880&width=1080',
  gan:         CDN + '140w_Product_Image_1.webp?v=1768873636&width=1019',
  tipsOnly:    CDN + 'silver_tips.webp?v=1769615388&width=1080',

  before:      CDN + 'Before_desktop.jpg?v=1678185088&width=1980',
  after:       CDN + 'After_desktop_5611aeea-2801-45e8-b19c-5282c6997785.jpg?v=1678185551&width=1980',
  how1:        SHOP + 'how-tos_4.webp?v=1761555980',
  how2:        SHOP + 'how-tos_2.webp?v=1761555980',
  how3:        SHOP + 'how-tos_1.webp?v=1761555980',
  how4:        SHOP + 'how-tos_3.webp?v=1761555980',
  heroCard:    CDN + 'listing_video4.webp?v=1782124524&width=592',
  reviewShot:  CDN + 'reviewa.webp?v=1770144676&width=1032',
  brand:       CDN + 'make_charging_faster.webp?v=1766575082&width=900',

  lifeParent:  CDN + 'parent_with_toddler.webp?v=1767108771&width=1000',
  lifePet:     CDN + 'Pet-owners_image.webp?v=1762938322&width=1000',
  lifeGamer:   CDN + 'volta-gamers_image.webp?v=1762938051&width=1000',
  lifeVision:  CDN + 'visually-impaired_image.webp?v=1771861780&width=1000',
  lifeElder:   CDN + 'the-elderly_image.webp?v=1762214910&width=1000',

  gallery: [
    CDN + 'Volta_MAX_Cable_-_With_3_tips.webp?v=1775595378&width=1080',
    CDN + 'listing_video4.webp?v=1782124524&width=592',
    CDN + 'magnetic_connection_image.webp?v=1780337029&width=1920',
    CDN + '240_watts_charging.webp?v=1775595378&width=1750',
    CDN + 'replace_5_with_one_cable.webp?v=1780337139&width=1920',
    CDN + 'volta_max_variations.webp?v=1775595378&width=1080'
  ],
  wild: [
    CDN + 'Volta_Max_Cable_Review_Card_1.webp?v=1775627201&width=800',
    CDN + 'Volta_Max_Cable_Review_Card_2.webp?v=1775627202&width=800',
    CDN + 'Volta_Max_Cable_Review_Card_3.webp?v=1775627202&width=800'
  ]
};

/* --- products -----------------------------------------------------------
   price: { amount, currency, source, from?, was? }
   demoVideoId?: key into DEMO_VIDEOS below (not a URL); only set where a
   verified official demonstration exists for that exact product.
   --------------------------------------------------------------------- */
const PRODUCTS = [
  {
    id:'max-lite', title:'Volta MAX Lite', handle:'volta-max-240w-cable',
    category:'magnetic-cables', image:IMG.liteCable, gallery:[IMG.liteCable,IMG.liteDual,IMG.liteElbow,IMG.liteUsbc,IMG.liteLight,IMG.liteMicro],
    price:{ amount:33.99, currency:'GBP', source:'DS 2.0 approved price' },
    tag:'New', availability:'In stock', compat:['USB-C','Lightning','Micro USB'],
    summary:'One cable, two devices, both charging.',
    description:'Leave the right tip in each device and one cable charges the lot. Choose a dual head for two devices at once, or a single head for one device at full speed.',
    benefits:['One cable charges two devices at once','240W single-head fast charging','USB-C, Lightning and Micro USB tips in every set','Dual head delivers 100W combined'],
    inBox:['Magnetic cable','USB-C, Lightning and Micro USB tips','USB-A adapter','Tip tool'],
    specs:[
      ['Dual head','100W combined, two devices, 80 g'],
      ['Single head','240W one device, 480 Mbps data, 46 g (straight)'],
      ['Tips','USB-C, Lightning, Micro USB — all three in every set']
    ],
    options:{
      version:['Dual head','Single straight','Single 90° elbow'],
      pack:[
        { label:'3 sets', note:'Buy 2, get 3. Desk, bedside, bag.', price:67.98, was:101.97 },
        { label:'1 set',  note:'Cable, tips, USB-A adapter and tip tool.', price:33.99 }
      ]
    }
  },
  {
    id:'max-cable', title:'Volta MAX Cable', handle:'volta-max-240w-cable',
    category:'magnetic-cables', image:IMG.max, gallery:IMG.gallery,
    demoVideoId:'max-cable',
    price:{ amount:72700, currency:'NGN', source:'Live store', from:true },
    rating:4.6, reviews:102, tag:'Best seller', availability:'In stock', compat:['USB-C','Lightning','Micro USB'],
    summary:'Stop wearing out your charging port.',
    description:'Volta MAX brings the same effortless magnetic connection you get on a MacBook to every other device you own. Up to 240W fast charging, 20Gbps data and 4K display on the live store specification.',
    specs:[['Power','Up to 240W with Power Delivery'],['Data','Up to 20Gbps'],['Display','4K'],['Tips','USB-C, Lightning, Micro USB']],
    options:{
      tip:['USB-C','Lightning','Micro USB'],
      length:['0.5 m','1.5 m'],
      material:['Nylon braided','TPE']
    }
  },
  {
    id:'max-cable-only', title:'Volta Max Cable Only', cardName:'Volta MAX Cable', handle:'volta-max-cable-only',
    category:'magnetic-cables', image:IMG.maxOnly,
    price:{ amount:31800, currency:'NGN', source:'Live store', from:true, was:45400 },
    rating:4.6, reviews:47, availability:'In stock', compat:['USB-C','Lightning','Micro USB'],
    summary:'The cable on its own, ready for the tips you already own.',
    options:{ length:['0.5 m','1.5 m'], material:['Nylon braided','TPE'] }
  },
  {
    id:'zero', title:'Volta Zero 240W', handle:'volta-max-zero-cable-only',
    category:'magnetic-cables', image:IMG.zero,
    price:{ amount:17100, currency:'NGN', source:'Live store', was:24400 },
    rating:4.7, reviews:7, availability:'In stock', compat:['USB-C'],
    summary:'A straight 240W USB-C cable for the devices that never leave your desk.',
    options:{ length:['0.5 m','1.5 m'] }
  },
  {
    id:'mag-adapter', title:'Mag Adapter', handle:'volta-mag-adapters',
    category:'magnetic-cables', image:IMG.magAdapter,
    price:{ amount:21900, currency:'NGN', source:'Live store' },
    rating:4.8, reviews:13, availability:'In stock',
    summary:'Add a magnetic connection to a cable you already use.'
  },
  {
    id:'extension', title:'Volta USB-C & A Extension Cable', handle:'2m-extension-cable',
    category:'magnetic-cables', image:IMG.extension,
    price:{ amount:18300, currency:'NGN', source:'Live store', was:26100 },
    rating:4.8, reviews:10, availability:'In stock',
    summary:'Two extra metres of reach when the socket is further away.'
  },
  {
    id:'magring', title:'Volta MagRing', handle:'volta-mag-ring',
    category:'magnetic-cables', image:IMG.magRing,
    price:{ amount:11000, currency:'NGN', source:'Live store', was:15800 },
    rating:4.3, availability:'In stock',
    summary:'Keep the tip close to the cable when it is not in use.'
  },
  {
    id:'tip-case', title:'Tip Container', handle:'tip-container',
    category:'magnetic-cables', image:IMG.tipCase,
    price:{ amount:14000, currency:'NGN', source:'Live store', was:20000 },
    rating:4.7, availability:'In stock',
    summary:'A durable, lightweight place for the tips you swap.'
  },
  {
    id:'tips-only', title:'Volta Max Tips Only', handle:'volta-max-tips-only',
    category:'magnetic-cables', image:IMG.tipsOnly,
    price:{ amount:33500, currency:'NGN', source:'Live store', from:true },
    rating:4.7, reviews:94, availability:'In stock',
    summary:'Replacement tips for the devices you use most.'
  },
  {
    id:'gan-140', title:'140W Giga GaN Charger', handle:'140w-giga-gan-charger',
    category:'chargers', image:IMG.gan,
    demoVideoId:'gan-140',
    price:{ amount:164300, currency:'NGN', source:'Live store' },
    rating:4.7, availability:'In stock',
    summary:'A compact wall charger for laptops, tablets and phones.'
  },
  {
    id:'voltago', title:'VoltaGo MAX — 27,000 mAh', handle:'voltago-max-powerbank',
    category:'power-banks', image:IMG.voltago,
    demoVideoId:'voltago',
    price:{ amount:99, was:152, currency:'GBP', source:'UK offer page' },
    rating:4.7, reviews:58, tag:'Best seller', availability:'In stock',
    summary:'27,000 mAh airline-safe power with a clear LCD display and MagSafe compatibility.',
    description:'A high-capacity power bank with a clear LCD power display, 140W USB-C laptop speed and the ability to charge five devices at once. TSA-approved for air travel, with MagSafe compatibility and a 1.5-hour quick recharge.',
    benefits:['TSA-approved and airline-safe','140W USB-C laptop speed','Charge 5 devices at once','LCD power display','1.5 hours quick recharge','Emergency power station','MagSafe compatibility'],
    specs:[
      ['Capacity','27,000 mAh'],
      ['Laptop charging','140W USB-C'],
      ['Multi-device','Charge 5 devices at once'],
      ['Quick recharge','1.5 hours'],
      ['Display','LCD power display'],
      ['Air travel','TSA-approved / airline-safe'],
      ['Compatibility','MagSafe compatible']
    ]
  },
  {
    id:'carry-case', title:'Volta Carry Case', handle:'volta-carry-case',
    category:'accessories', image:IMG.carryCase,
    price:{ amount:12700, currency:'NGN', source:'Live store', was:18000 },
    rating:4.8, availability:'In stock',
    summary:'Keep the cable, tips and adapters together in one place.'
  }
];

/* --- Christmas deals: verified promotional products only ---------------
   Every price, compare-at price, discount, image, name and link is derived
   from PRODUCTS above. Copy is drawn from verified summaries and specs.
   No verified product demonstration MP4 URLs exist in the supplied assets
   or live store HTML, so no `video` URL is invented; holiday cards fall
   back to their original product images until real URLs are supplied.
   --------------------------------------------------------------------- */
const CHRISTMAS_DEALS = [
  {
    id:'max-lite',
    headline:'Three sets. One thoughtful gift.',
    label:'Buy 2, get 3 · 3 sets',
    story:'Leave the right tip in each device and one cable charges the lot. Every set includes USB-C, Lightning and Micro USB tips, with a dual head charging two devices at once. Desk, bedside, bag — a gift they will use long after the holidays.'
  },
  {
    id:'zero',
    headline:'Pure 240W. Nothing extra.',
    label:'Straight USB-C · 240W',
    story:'A straight 240W USB-C cable made for the devices that never leave your desk. Less clutter, full-speed charging for a laptop or phone, and two lengths to choose from. A considered gift for anyone who works from one place.'
  },
  {
    id:'max-cable-only',
    headline:'Ready for the tips you already own.',
    label:'Cable only · magnetic',
    story:'The magnetic Volta cable on its own, compatible with USB-C, Lightning and Micro USB tips. Choose your length and finish, snap onto the tips already in your devices, and protect those ports from daily wear.'
  },
  {
    id:'extension',
    headline:'Two more metres of freedom.',
    label:'2 m extension',
    story:'Adds two extra metres of reach when the socket sits further away. Keeps your existing Volta cable exactly where you need it — a practical gift for desks, bedside tables and living rooms.'
  },
  {
    id:'carry-case',
    headline:'Everything in its place.',
    label:'Compact travel case',
    story:'Keeps the cable, tips and adapters together in one compact case. No loose tips at the bottom of a bag — an easy, useful gift for travellers and commuters who like their setup tidy.'
  },
  {
    id:'magring',
    headline:'Keep every tip within reach.',
    label:'Magnetic tip holder',
    story:'Keeps the tip close to the cable when it is not in use, so the right connector is always ready to snap on. A small, considered gift for anyone who swaps between devices.'
  },
  {
    id:'tip-case',
    headline:'A home for every tip.',
    label:'Durable tip container',
    story:'A durable, lightweight place for the tips you swap. Keeps your magnetic connectors together at your desk or in your bag instead of loose in a drawer.'
  }
];

/* --- Verified official product demonstration videos ---------------------
   Source: Volta's official Storista "Homepage New" widget
   (widget KQMYNjqqsGorpb0, https://www.voltacharger.com/?openPlayer=true&widget=KQMYNjqqsGorpb0&video=...).
   Original vertical MP4s and posters are hosted locally at full source
   quality; the video is only requested when a visitor opens that demo.
   Each video is tied to the exact product published with that video ID.
   --------------------------------------------------------------------- */
const DEMO_VIDEOS = {
  'voltago': {
    videoId: 1304418,
    productHandle: 'voltago-max-powerbank',
    src: 'assets/video/voltago-1304418.mp4',
    poster: 'assets/video/voltago-1304418.jpg',
    source: 'https://www.voltacharger.com/?openPlayer=true&widget=KQMYNjqqsGorpb0&video=1304418'
  },
  'max-cable': {
    videoId: 1352479,
    productHandle: 'volta-max-240w-cable',
    src: 'assets/video/max-cable-1352479.mp4',
    poster: 'assets/video/max-cable-1352479.jpg',
    source: 'https://www.voltacharger.com/?openPlayer=true&widget=KQMYNjqqsGorpb0&video=1352479'
  },
  'gan-140': {
    videoId: 1352376,
    productHandle: '140w-giga-gan-charger',
    src: 'assets/video/giga-140-1352376.mp4',
    poster: 'assets/video/giga-140-1352376.jpg',
    source: 'https://www.voltacharger.com/?openPlayer=true&widget=KQMYNjqqsGorpb0&video=1352376'
  }
  /* The same official widget also publishes video 1304442 for Volta Mag
     Adapter (assets/video/mag-adapter-1304442.mp4). It is not assigned here
     because Volta Mag Adapter is not currently a hero carousel slide.
     Volta MAX Lite and Volta Zero have no verified demo video in this widget
     and are intentionally left without one. */
};

/* --- Transparent hero product assets -----------------------------------
   Processed from the exact live Volta product images: white/light grounds
   removed to true alpha, embedded promotional badges/text removed while
   preserving every product marking and display. Used in the hero only.
   --------------------------------------------------------------------- */
const HERO_IMAGES = {
  'voltago':'assets/img/hero/voltago-transparent.webp',
  'max-cable':'assets/img/hero/max-cable-transparent.webp',
  'gan-140':'assets/img/hero/gan-140-transparent.webp',
  'max-lite':'assets/img/hero/max-lite-transparent.webp',
  'zero':'assets/img/hero/zero-transparent.webp'
};

/* --- Special Holiday Offer bundles (verified from live Volta homepage) ---
   Prices, savings, availability and bundle photography are taken directly
   from the live /collections/best-seller-2022 holiday bundle cards.
   Variants: [label, currentPrice, savings, soldOut]
   --------------------------------------------------------------------- */
const HOLIDAY_BUNDLES = {
  powerBank:{
    id:'voltago-max-cable-bundle', title:'VoltaGo MAX + Max Cable', badge:'40% Off',
    categoryLabel:'Power bank bundle', image:'assets/img/holiday/powerbank-bundle.webp',
    now:222800, was:371300,
    detailsUrl:STORE + '/pages/powerbank-max-cable-offer',
    buyUrl:STORE + '/pages/powerbank-max-cable-offer',
    variants:[["TPE (BLACK) / 0.5M (1.5ft) / 3 Mixed Tips",224600,149600,1],["TPE (BLACK) / 0.5M (1.5ft) / x2 USB-C",222800,148500,0],["TPE (BLACK) / 0.5M (1.5ft) / x2 Lightning",222800,148500,1],["TPE (BLACK) / 1.5M (4.9ft) / 3 Mixed Tips",228100,152000,0],["TPE (BLACK) / 1.5M (4.9ft) / x2 USB-C",226900,151300,0],["TPE (BLACK) / 1.5M (4.9ft) / x2 Lightning",226900,151300,0],["TPE (PURPLE) / 0.5M (1.5ft) / 3 Mixed Tips",224600,149600,1],["TPE (PURPLE) / 0.5M (1.5ft) / x2 USB-C",222800,148500,0],["TPE (PURPLE) / 0.5M (1.5ft) / x2 Lightning",222800,148500,1],["TPE (PURPLE) / 1.5M (4.9ft) / 3 Mixed Tips",228100,152000,0],["TPE (PURPLE) / 1.5M (4.9ft) / x2 USB-C",226900,151300,0],["TPE (PURPLE) / 1.5M (4.9ft) / x2 Lightning",226900,151300,0],["TPE (Teal Blue) / 0.5M (1.5ft) / 3 Mixed Tips",224600,149600,0],["TPE (Teal Blue) / 0.5M (1.5ft) / x2 USB-C",222800,148500,0],["TPE (Teal Blue) / 0.5M (1.5ft) / x2 Lightning",222800,148500,0],["TPE (Teal Blue) / 1.5M (4.9ft) / 3 Mixed Tips",228100,152000,0],["TPE (Teal Blue) / 1.5M (4.9ft) / x2 USB-C",226900,151300,0],["TPE (Teal Blue) / 1.5M (4.9ft) / x2 Lightning",226900,151300,0],["Nylon Braided (Black) / 0.5M (1.5ft) / 3 Mixed Tips",224600,149600,1],["Nylon Braided (Black) / 0.5M (1.5ft) / x2 USB-C",222800,148500,1],["Nylon Braided (Black) / 0.5M (1.5ft) / x2 Lightning",222800,148500,1],["Nylon Braided (Black) / 1.5M (4.9ft) / 3 Mixed Tips",228100,152000,1],["Nylon Braided (Black) / 1.5M (4.9ft) / x2 USB-C",226900,151300,1],["Nylon Braided (Black) / 1.5M (4.9ft) / x2 Lightning",226900,151300,1],["Nylon Braided (Red) / 0.5M (1.5ft) / 3 Mixed Tips",224600,149600,1],["Nylon Braided (Red) / 0.5M (1.5ft) / x2 USB-C",222800,148500,1],["Nylon Braided (Red) / 0.5M (1.5ft) / x2 Lightning",222800,148500,1],["Nylon Braided (Red) / 1.5M (4.9ft) / 3 Mixed Tips",228100,152000,0],["Nylon Braided (Red) / 1.5M (4.9ft) / x2 USB-C",226900,151300,0],["Nylon Braided (Red) / 1.5M (4.9ft) / x2 Lightning",226900,151300,0]]
  },
  tripleSet:{
    id:'volta-max-cable-3-sets', title:'Volta MAX Cable, 3 sets', badge:'3rd set free',
    categoryLabel:'BUY 2, GET 3', image:'assets/img/holiday/cable-bundle.webp',
    now:143800, was:215600,
    detailsUrl:STORE + '/pages/volta-max-cable-2-get-3',
    buyUrl:STORE + '/pages/volta-max-cable-2-get-3',
    variants:[["TPE (BLACK) / 0.5M (1.5ft) / 3 Mixed Tips",149700,74800,1],["TPE (BLACK) / 0.5M (1.5ft) / x2 USB-C",143800,71800,0],["TPE (BLACK) / 0.5M (1.5ft) / x2 Lightning",143800,71800,1],["TPE (BLACK) / 1.5M (4.9ft) / 3 Mixed Tips",161500,80700,0],["TPE (BLACK) / 1.5M (4.9ft) / x2 USB-C",157600,78700,0],["TPE (BLACK) / 1.5M (4.9ft) / x2 Lightning",157600,78700,0],["TPE (PURPLE) / 0.5M (1.5ft) / 3 Mixed Tips",149700,74800,1],["TPE (PURPLE) / 0.5M (1.5ft) / x2 USB-C",143800,71800,0],["TPE (PURPLE) / 0.5M (1.5ft) / x2 Lightning",143800,71800,1],["TPE (PURPLE) / 1.5M (4.9ft) / 3 Mixed Tips",161500,80700,0],["TPE (PURPLE) / 1.5M (4.9ft) / x2 USB-C",157600,78700,0],["TPE (PURPLE) / 1.5M (4.9ft) / x2 Lightning",157600,78700,0],["TPE (Teal Blue) / 0.5M (1.5ft) / 3 Mixed Tips",149700,74800,0],["TPE (Teal Blue) / 0.5M (1.5ft) / x2 USB-C",143800,71800,0],["TPE (Teal Blue) / 0.5M (1.5ft) / x2 Lightning",143800,71800,0],["TPE (Teal Blue) / 1.5M (4.9ft) / 3 Mixed Tips",161500,80700,0],["TPE (Teal Blue) / 1.5M (4.9ft) / x2 USB-C",157600,78700,0],["TPE (Teal Blue) / 1.5M (4.9ft) / x2 Lightning",157600,78700,0],["Nylon Braided (Black) / 0.5M (1.5ft) / 3 Mixed Tips",149700,74800,1],["Nylon Braided (Black) / 0.5M (1.5ft) / x2 USB-C",143800,71800,1],["Nylon Braided (Black) / 0.5M (1.5ft) / x2 Lightning",143800,71800,1],["Nylon Braided (Black) / 1.5M (4.9ft) / 3 Mixed Tips",161500,80700,1],["Nylon Braided (Black) / 1.5M (4.9ft) / x2 USB-C",157600,78700,1],["Nylon Braided (Black) / 1.5M (4.9ft) / x2 Lightning",157600,78700,1],["Nylon Braided (Red) / 0.5M (1.5ft) / 3 Mixed Tips",149700,74800,1],["Nylon Braided (Red) / 0.5M (1.5ft) / x2 USB-C",143800,71800,1],["Nylon Braided (Red) / 0.5M (1.5ft) / x2 Lightning",143800,71800,1],["Nylon Braided (Red) / 1.5M (4.9ft) / 3 Mixed Tips",161500,80700,0],["Nylon Braided (Red) / 1.5M (4.9ft) / x2 USB-C",157600,78700,0],["Nylon Braided (Red) / 1.5M (4.9ft) / x2 Lightning",157600,78700,0]]
  },
  buy2get3:{
    id:'volta-max-buy-2-get-3', title:'Volta MAX Cable · Buy 2, Get 3',
    badge:'3rd set free', image:'assets/img/holiday/cable-bundle.webp',
    detailsUrl:STORE + '/pages/volta-max-cable-2-get-3'
  }
};

/* --- Homepage hero: product discovery slides ---------------------------
   Every category, name, description, specification, image and link is
   derived from verified PRODUCTS data. No unverified claims are added.
   --------------------------------------------------------------------- */
const HERO_PRODUCTS = [
  {
    id:'voltago', category:'Power Bank',
    url:'product.html?id=voltago',
    headline:'VoltaGo MAX — 27,000 mAh',
    description:'High-capacity, airline-safe power with a clear LCD display, 140W USB-C laptop speed and Qi2 magnetic wireless charging.',
    specs:[['27,000mAh','Capacity'],['140W','USB-C laptop speed'],['5 devices','Charge at once']],
    poster:DEMO_VIDEOS['voltago'].poster, video:DEMO_VIDEOS['voltago']
  },
  {
    id:'max-cable', category:'Charging Cable',
    headline:'Volta MAX Cable',
    description:'One magnetic cable for every device. Snap on instantly with up to 240W power, 20Gbps data and 4K display support.',
    specs:[['240W','Fast charging'],['20Gbps','Data transfer'],['4K','Display output']],
    poster:DEMO_VIDEOS['max-cable'].poster, video:DEMO_VIDEOS['max-cable']
  },
  {
    id:'gan-140', category:'Wall Charger',
    headline:'140W Giga GaN Charger',
    description:'A compact wall charger for laptops, tablets and phones, built around 140W of Giga GaN power.',
    specs:[['140W','Giga GaN output'],['3','Laptops, tablets & phones'],['Compact','Wall design']],
    poster:DEMO_VIDEOS['gan-140'].poster, video:DEMO_VIDEOS['gan-140']
  },
  {
    id:'max-lite', category:'Dual Magnetic Cable',
    headline:'Volta MAX Lite',
    description:'One cable, two devices, both charging. Leave the right tip in each device and snap on when you need power.',
    specs:[['240W','Single head'],['100W','Dual head combined'],['3 tips','USB-C, Lightning, Micro USB']],
    poster:IMG.liteDual
  },
  {
    id:'zero', category:'USB-C Cable',
    headline:'Volta Zero 240W',
    description:'A straight 240W USB-C cable for the devices that never leave your desk.',
    specs:[['240W','Power delivery'],['USB-C','Straight connector'],['0.5 / 1.5 m','Length options']],
    poster:'assets/img/hero/zero-presentation.webp'
  }
];

/* --- VoltaGo MAX GBP pricing -------------------------------------------
   Solo follows the UK offer price (£99, was £152). Travel and Power bundle
   values are converted from the existing NGN package sheet at the dated
   mid-market reference rate below; refresh these static values when the
   UK offer or exchange rate changes.
   --------------------------------------------------------------------- */
const VOLTAGO_NGN_PER_GBP = 1777.72; /* Mid-market, 30 Dec 2026: £1 = ₦1,777.72; centreforenergy.org/exchange-rates/gbp-to-ngn */
const nairaToGBP = amount => Number((amount / VOLTAGO_NGN_PER_GBP).toFixed(2));
const VOLTAGO_PACKAGES = [
  {
    id:'solo', name:'The Solo', price:99, was:152, save:53,
    shipping:'Free shipping', badge:'', freeCase:true,
    items:[
      { id:'voltago', name:'VoltaGo MAX — 27,000 mAh', image:IMG.voltago }
    ]
  },
  {
    id:'travel', name:'The Travel Pack', price:nairaToGBP(223823), was:nairaToGBP(378000), save:nairaToGBP(154177),
    shipping:'Expedited free shipping', badge:'', freeCase:true,
    items:[
      { id:'voltago', name:'VoltaGo MAX — 27,000 mAh', image:IMG.voltago },
      { id:'max-cable', name:'Volta MAX Cable', image:IMG.max }
    ]
  },
  {
    id:'power', name:'The Power Bundle', price:nairaToGBP(287849), was:nairaToGBP(539600), save:nairaToGBP(251751),
    shipping:'Expedited free shipping', badge:'Best Value', freeCase:true,
    items:[
      { id:'voltago', name:'VoltaGo MAX — 27,000 mAh', image:IMG.voltago },
      { id:'gan-140', name:'140W Giga GaN Charger', image:IMG.gan },
      { id:'max-cable', name:'Volta MAX Cable', image:IMG.max }
    ]
  }
];

/* --- VoltaGo MAX pre-purchase FAQs (verified sources only) -------------- */
const VOLTAGO_FAQS = [
  {
    q:'What devices can the VoltaGo MAX charge?',
    a:'Charge up to 5 devices at once across 140W USB-C1, 45W USB-C2, 20W USB-C3 and 18W USB-A, plus Qi2 magnetic wireless charging. Single-port output reaches up to 140W; multi-port output reaches up to 223W.',
    source:'Live PDP'
  },
  {
    q:'How do I charge the VoltaGo MAX?',
    a:'Connect the power bank to a USB-C charger. A quick recharge takes 1.5 hours.',
    source:'Live PDP'
  },
  {
    q:'How does wireless charging work?',
    a:'Align a Qi2-compatible device with the magnetic circle on the front of the VoltaGo MAX to activate wireless charging.',
    source:'Live PDP'
  },
  {
    q:'What comes with each package?',
    a:'Volta’s current offer states that every order includes a free protective carry case. The bundle contents shown above are listed on this product page.',
    source:'Official VoltaGo MAX offer page'
  },
  {
    q:'How long does charging take?',
    a:'The VoltaGo MAX recharges in 1.5 hours. It delivers up to 140W from a single USB-C port and up to 223W across multiple ports.',
    source:'Live PDP'
  },
  {
    q:'What are the available delivery options?',
    a:'The current offer includes free tracked shipping. Volta lists local shipping with no customs for the US, UK, EU, Australia and Canada. For other destinations, check shipping and customs terms at checkout.',
    source:'Official VoltaGo MAX offer page'
  },
  {
    q:'What is the return or warranty policy?',
    a:'The current offer states a 30-day money-back guarantee and a 12-month limited warranty. Volta lists an 18-month warranty specifically for the Complete Travel Kit; check the current offer terms for eligibility.',
    source:'Official VoltaGo MAX offer page'
  },
  {
    q:'Does it support pass-through charging?',
    a:'Yes. Pass-through charging is supported, allowing the power bank and connected devices to charge at the same time.',
    source:'Live PDP'
  },
  {
    q:'Is wireless charging supported?',
    a:'Yes. It features a Qi2-certified 15W magnetic wireless pad, compatible with MagSafe-enabled devices and Qi-supported phones and accessories.',
    source:'Live PDP'
  },
  {
    q:'Does the VoltaGo Max come with a warranty?',
    a:'The current offer lists a 12-month limited warranty. Volta lists 18 months specifically for the Complete Travel Kit; the product-page bundles should not be assumed to be that kit.',
    source:'Official VoltaGo MAX offer page'
  }
];

/* --- verified review text (live store, Loox) --------------------------- */
const REVIEWS = [
  { name:'Benjamin L.', rating:5, date:'March 4, 2026', text:'A very versatile charging cable. Like the Swiss army knife of gadget charging.' },
  { name:'Keith A.',    rating:5, date:'April 24, 2026', text:'High quality magnetic cable system — saves a lot of messing around!' },
  { name:'Marco D.',    rating:5, date:'October 2, 2026', text:'The Volta Max cables are great! I use it for my laptop and smartphone. The connection to my car (Android Carplay) works flawless also.' },
  { name:'Jim D.',      rating:5, date:'December 17, 2026', text:'Love it.' }
];

/* --- FAQs: answers only where a verified source exists ------------------ */
const FAQS = [
  {
    q:'Does the magnet pop off while I use my phone?',
    a:'No. The tip sits flush in the port and the magnet holds through normal use. A firm pull lets it go, which is what protects the port.',
    source:'DS 2.0'
  },
  {
    q:'Does Volta MAX support fast charging?',
    a:'The Volta MAX Cable delivers up to 240W with Power Delivery, adjusting output automatically for the fastest safe charge.',
    source:'Live PDP'
  },
  {
    q:'Can I use it for CarPlay or Android Auto?',
    a:'Verified customers report using Volta MAX for Android Auto and CarPlay in their cars.',
    source:'Live review'
  },
  {
    q:'How will my order be shipped?',
    a:'Volta ships to 150 countries. Shipping is calculated at checkout, and Volta MAX orders include free shipping.',
    source:'DS 2.0 + live cart'
  },
  {
    q:'Will the tips fit with my case?',
    a:'The full answer is on Volta’s support pages.',
    link:STORE + '/pages/faqs', source:'Live store'
  }
];

/* --- Customer Stories / Video Testimonials -------------------------------
   Placeholder compositions until genuine customer video testimonials are
   published. Covers are real, high-resolution Unsplash lifestyle portraits
   of adults, optimised locally at 1200px and 640px WebP with face-aware
   4:3 crops. Photographer/source credit is retained on every entry and
   displayed in the section footer. The people pictured are NOT Volta
   customers and do NOT endorse any product: `name`, `product`, `summary`,
   rating and `verifiedPurchase` stay empty/false until verified from an
   actual customer video. To publish a story, fill in `name`, `video`
   (URL or local MP4), `product`, optionally `summary` and
   `verifiedPurchase:true` only when confirmed; the card and modal switch
   to full video playback automatically.
   --------------------------------------------------------------------- */
const CUSTOMER_STORIES = [
  {
    id:'story-curly',
    name:'', product:'',
    thumbnail:'assets/img/stories/story-curly-1200.webp',
    thumbnailSmall:'assets/img/stories/story-curly-640.webp',
    alt:'A smiling woman with curly hair seated at a wooden table',
    credit:{ name:'Nolan Manning', url:'https://unsplash.com/photos/smiling-woman-at-wooden-table-Ll9YOG20UFI' },
    video:'', summary:'', verifiedPurchase:false, featured:true
  },
  {
    id:'story-cafe',
    name:'', product:'',
    thumbnail:'assets/img/stories/story-cafe-1200.webp',
    thumbnailSmall:'assets/img/stories/story-cafe-640.webp',
    alt:'A man smiling while working on a laptop in a bright cafe',
    credit:{ name:'İlker Kurtel', url:'https://unsplash.com/photos/man-smiling-while-working-on-laptop-in-cafe-RPCgAsRHh34' },
    video:'', summary:'', verifiedPurchase:false
  },
  {
    id:'story-outdoor',
    name:'', product:'',
    thumbnail:'assets/img/stories/story-outdoor-1200.webp',
    thumbnailSmall:'assets/img/stories/story-outdoor-640.webp',
    alt:'A woman laughing outdoors in a denim jacket in warm daylight',
    credit:{ name:'Slav Romanov', url:'https://unsplash.com/photos/smiling-woman-sitting-on-grass-during-daytime-BrEAp01_m5w' },
    video:'', summary:'', verifiedPurchase:false
  },
  {
    id:'story-golden',
    name:'', product:'',
    thumbnail:'assets/img/stories/story-golden-1200.webp',
    thumbnailSmall:'assets/img/stories/story-golden-640.webp',
    alt:'A man in warm golden-hour light with a relaxed, natural expression',
    credit:{ name:'Arjunsyah', url:'https://unsplash.com/photos/shallow-focus-photography-of-man-in-yellow-crew-neck-shirt-TBUA5KHJn6k' },
    video:'', summary:'', verifiedPurchase:false
  },
  {
    id:'story-laptop',
    name:'', product:'',
    thumbnail:'assets/img/stories/story-laptop-1200.webp',
    thumbnailSmall:'assets/img/stories/story-laptop-640.webp',
    alt:'A woman with glasses laughing while using a laptop in a cosy cafe',
    credit:{ name:'Brooke Cagle', url:'https://unsplash.com/photos/silver-laptop-on-womans-lap-n1m25jvupEU' },
    video:'', summary:'', verifiedPurchase:false
  },
  {
    id:'story-laugh',
    name:'', product:'',
    thumbnail:'assets/img/stories/story-laugh-1200.webp',
    thumbnailSmall:'assets/img/stories/story-laugh-640.webp',
    alt:'A person with short brown hair laughing against a neutral wall',
    credit:{ name:'nrd', url:'https://unsplash.com/photos/person-laughing-in-blue-shirt-y3kC_7Qhmjk' },
    video:'', summary:'', verifiedPurchase:false
  }
];

/* --- helpers ------------------------------------------------------------ */
function money(price){
  if(!price) return '';
  const n = price.amount;
  if(price.currency === 'GBP') return '£' + n.toFixed(2).replace(/\.00$/, '');
  if(price.currency === 'NGN') return '₦' + n.toLocaleString('en-NG');
  return n + ' ' + price.currency;
}
function priceHTML(price){
  if(!price) return '';
  const was = price.was ? '<span class="was">' + money({amount:price.was,currency:price.currency}) + '</span>' : '';
  return (price.from ? 'From ' : '') + money(price) + was;
}
function stars(n){
  let out = '<span class="stars" aria-hidden="true">';
  for(let i=0;i<5;i++){
    out += '<svg viewBox="0 0 24 24"><path d="M12 2.3l2.7 6.1 6.6.6-5 4.4 1.5 6.5L12 16.6 6.2 19.9l1.5-6.5-5-4.4 6.6-.6z"/></svg>';
  }
  return out + '</span>';
}
function ratingHTML(p){
  if(!p.rating) return '';
  return '<span class="rating">' + stars(p.rating) + '<span>' + p.rating.toFixed(1) +
    (p.reviews ? ' (' + p.reviews + ')' : '') + '</span></span>';
}
function productBy(id){ return PRODUCTS.find(p => p.id === id); }
function productURL(p){ return STORE + '/products/' + p.handle; }
