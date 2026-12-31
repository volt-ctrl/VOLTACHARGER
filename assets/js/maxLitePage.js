/* ============================================================
   VOLTA — Volta MAX Lite product page
   Dark editorial hero followed by the VoltaGo-style information
   structure, filled entirely with Volta MAX Lite product data.
   Reuses the .vg-* editorial design system and shared PDP
   gallery, variants, cart, FAQ and sticky-purchase bindings.
   ============================================================ */
const MaxLitePage = (() => {
  const arrow = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const playSVG = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>';
  const icons = {
    devices:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="4" width="12" height="15" rx="2"/><rect x="13.5" y="8.5" width="8" height="11.5" rx="2"/><path d="M6.5 15.5h4M16.5 17h2"/></svg>',
    bolt:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2.6 5.7 13h5.1l-1 8.4L18.3 10h-5.4z"/></svg>',
    snap:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4.5v6.2a7 7 0 0 0 14 0V4.5h-4v6.2a3 3 0 0 1-6 0V4.5z"/><path d="M5 8.5h4M15 8.5h4"/></svg>'
  };
  const eyebrow = text => `<span class="vg-eyebrow"><i></i> ${text}</span>`;
  /* Locally stored assets from the official Volta MAX Lite (2-in-1) page. */
  const A = {
    dual:'assets/img/cable-lite/maxlite-page-dual.webp',
    straight:'assets/img/cable-lite/maxlite-page-straight.webp',
    elbow:'assets/img/cable-lite/maxlite-page-elbow.webp',
    cable:'assets/img/cable-lite/maxlite-page-cable.webp',
    desk:'assets/img/cable-lite/maxlite-page-desk.webp',
    tipL:'assets/img/cable-lite/maxlite-page-tipL.webp',
    tipR:'assets/img/cable-lite/maxlite-page-tipR.webp',
    tipUsbc:'assets/img/cable-lite/maxlite-page-tipon-usbc.webp',
    tipLight:'assets/img/cable-lite/maxlite-page-tipon-light.webp',
    tipMicro:'assets/img/cable-lite/maxlite-page-tipon-micro.webp',
    heroDual:'assets/img/cable-lite/site-Hero_1.webp',
    heroStraight:'assets/img/cable-lite/site-Hero_2.webp',
    heroElbow:'assets/img/cable-lite/site-Hero_3.webp',
    dataTransfer:'assets/img/cable-lite/site-Data_Transfer.webp',
    replace1:'assets/img/cable-lite/site-Replace_8_with_2i.webp',
    replaceAll:'assets/img/cable-lite/site-Replace_8_with_2.webp',
    compat:'assets/img/cable-lite/site-worldwide_Compatibility.webp',
    adapter:'assets/img/cable-lite/mag-adapter.webp'
  };
  const V = 'assets/video/cable-lite/';
  const T = 'assets/img/cable-lite/site-thumb-';

  function init(ctx){
    const p = ctx.product;
    const heroImage = (typeof HERO_IMAGES !== 'undefined' && HERO_IMAGES[p.id]) || p.image;
    ctx.gallery = [heroImage, ...(p.gallery || []).slice(1)];
    document.documentElement.classList.add('ml-scroll');
    /* Reuse the .vg-* editorial design system without touching other products. */
    document.body.classList.add('pdp-pdf');

    /* Dark editorial navigation for the MAX Lite page while keeping the
       shared cart, search and mobile menu controls wired up. */
    const header = document.getElementById('site-header');
    if(header){
      const nav = header.querySelector('.nav');
      if(nav){
        nav.innerHTML = `
          <a class="nav-link" href="#ml-how">How it works</a>
          <a class="nav-link" href="#ml-versions">Versions</a>
          <a class="nav-link" href="#ml-in-use">In use</a>
          <a class="nav-link" href="#ml-reviews">Reviews</a>
          <a class="nav-link" href="#ml-questions">Questions</a>`;
      }
    }

    /* ---------- Hero stays the same ---------- */
    const hero = document.getElementById('pdp-hero');
    hero.innerHTML = `<section class="ml-hero" aria-labelledby="ml-title">
      <div class="ml-hero__glow" aria-hidden="true"></div>
      <div class="ml-wrap ml-hero__grid">
        <div class="ml-hero__copy">
          <p class="ml-eyebrow ml-eyebrow--light"><span></span> VOLTA MAX LITE</p>
          <h1 id="ml-title">One cable,<br>two devices,<br><em>Both charging.</em></h1>
          <p class="ml-hero__lead">Snap your laptop and phone onto one magnetic cable and both charge at once. Your ports never take another plug, and the cable lets go if it’s pulled.</p>
          <ul class="ml-hero__benefits">
            <li><span aria-hidden="true">${icons.devices}</span>Two devices, one cable</li>
            <li><span aria-hidden="true">${icons.bolt}</span>Up to 100W combined on dual head</li>
            <li><span aria-hidden="true">${icons.snap}</span>Magnetic snap-on and quick release</li>
          </ul>
          <a class="ml-hero__cta" href="#ml-purchase">Buy 2, Get 3 <span aria-hidden="true">→</span></a>
        </div>
        <div class="ml-hero__visual">
          <div class="ml-hero__orbit" aria-hidden="true">
            <span class="ml-orbit ml-orbit--outer"></span>
            <span class="ml-orbit ml-orbit--mid"></span>
            <span class="ml-orbit ml-orbit--inner"></span>
          </div>
          ${PDPComponents.ProductGallery(ctx)}
        </div>
      </div>
    </section>`;
    PDPComponents.bindGallery(hero, ctx);

    const g = ctx.gallery;
    const photo = A.desk;
    const reviews = (typeof REVIEWS !== 'undefined' ? REVIEWS : []);
    const liteFaqs = [
      { q:'Can one cable charge two devices at once?', a:'Yes. Choose the Dual head version for two devices at once, with up to 100W combined output. The single-head versions connect to one device.', source:'Volta MAX Lite product specifications' },
      { q:'Which connector tips come with a set?', a:'USB-C, Lightning and Micro USB magnetic tips are included in every set.', source:'Volta MAX Lite product specifications' },
      { q:'What is the difference between the three versions?', a:'Choose Dual head for two devices, Single straight for one device, or Single 90° elbow for one device with an angled connector.', source:'Volta MAX Lite product options' },
      { q:'How much power can it deliver?', a:'The Dual head version delivers up to 100W combined. The Single straight version supports up to 240W Power Delivery.', source:'Volta MAX Lite product specifications' },
      { q:'What comes in the box?', a:'Each set includes a magnetic cable, USB-C, Lightning and Micro USB tips, a USB-A adapter and a tip tool.', source:'Volta MAX Lite product details' },
      { q:'How does the magnetic connection help protect my device?', a:'The magnetic tip stays fitted in the port. The cable disconnects with a firm pull, helping reduce repeated plugging and unplugging.', source:'Volta Design System 2.0' }
    ];
    const setupMedia = [
      { type:'image', src:A.heroDual, thumb:A.heroDual, label:'Dual head cable', caption:'Dual head · Up to 100W combined, two devices', version:'Dual head' },
      { type:'image', src:A.dataTransfer, thumb:A.dataTransfer, label:'Charging and data transfer', caption:'480 Mbps data on the single straight version' },
      { type:'image', src:A.replace1, thumb:A.replace1, label:'Replace eight cables with one', caption:'USB-C, Lightning and Micro USB tips in every set' },
      { type:'image', src:A.compat, thumb:A.compat, label:'Worldwide device compatibility', caption:'One cable for laptops, phones, tablets and controllers' },
      { type:'image', src:A.replaceAll, thumb:A.replaceAll, label:'One cable for all your devices', caption:'Leave the right tip in each device and snap on' },
      { type:'image', src:A.heroStraight, thumb:A.heroStraight, label:'Single straight cable', caption:'Single straight · Up to 240W, 480 Mbps data', version:'Single straight' },
      { type:'video', src:V+'f7ba89cac3f0471593c80f69e93e0223.mp4', poster:T+'f7ba89cac3f0471593c80f69e93e0223.jpg', thumb:T+'f7ba89cac3f0471593c80f69e93e0223.jpg', label:'Single straight in use', caption:'Single straight, in use' },
      { type:'image', src:A.heroElbow, thumb:A.heroElbow, label:'Single 90° elbow cable', caption:'Single 90° elbow · Angled connector', version:'Single 90° elbow' },
      { type:'video', src:V+'20271a1c9125413a84418cb6bfd25520.mp4', poster:T+'20271a1c9125413a84418cb6bfd25520.jpg', thumb:T+'20271a1c9125413a84418cb6bfd25520.jpg', label:'Single 90° elbow in use', caption:'Single 90° elbow, in use' }
    ];
    const setupGalleryHTML = `<div class="ml-setup-gallery" data-ml-setup-gallery>
      <div class="ml-setup-stage" data-ml-stage>
        <img data-ml-stage-img src="${setupMedia[0].src}" alt="Volta MAX Lite ${setupMedia[0].label}" decoding="async">
        <video data-ml-stage-video playsinline muted loop preload="none" hidden></video>
      </div>
      <div class="ml-setup-stage__bar">
        <button type="button" data-ml-gallery-prev aria-label="Previous gallery item">${arrow}</button>
        <span data-ml-gallery-count aria-live="polite">01 / ${String(setupMedia.length).padStart(2,'0')}</span>
        <button type="button" data-ml-gallery-next aria-label="Next gallery item">${arrow}</button>
        <p data-ml-gallery-caption>${setupMedia[0].caption}</p>
      </div>
      <div class="ml-setup-thumbs" role="group" aria-label="Volta MAX Lite product gallery">
        ${setupMedia.map((m,i) => `<button type="button" class="ml-setup-thumb${i === 0 ? ' is-active' : ''}" data-ml-gallery-item="${i}"
          aria-pressed="${i === 0}" aria-label="Show ${m.label}">
          <img src="${m.thumb}" alt="" decoding="async">
        </button>`).join('')}
      </div>
    </div>`;
    /* Four everyday scenes with the exact media and copy from the official page. */
    const placeCards = [
      {
        title:'Game night', stat:'2 devices', note:'nobody waits their turn',
        text:'Console on one head, laptop on the other, and you never have to choose which one gets to charge.',
        type:'video', id:'38c7b8cc498e41f88ca743d6bc9f279b',
        alt:'Snapping the cable onto a laptop beside a Nintendo Switch'
      },
      {
        title:'At the desk', stat:'100W', note:'shared by both heads',
        text:'The elbow lies flat against the laptop. The straight head takes the phone. One socket feeds both.',
        type:'image', src:A.desk,
        alt:'Volta MAX Lite charging a phone and a laptop from one wall charger'
      },
      {
        title:'Out the door', stat:'Snag-free', note:'the magnet lets go first',
        text:'Pick up the laptop and walk. A tug, a trip or a curious cat releases the cable, not your port.',
        type:'video', id:'d22be1476b7947b4a6ec7cf88fcb4ce6',
        alt:'A laptop lifted off a table while the cable lets go'
      },
      {
        title:'In the bag', stat:'80 g', note:'dual head, 1 m',
        text:'Nylon braided, tangle-free, and soft enough to coil in one hand.',
        type:'video', id:'0f22cf18415e462897f8d82c5a13d1e5',
        alt:'Volta MAX Lite coiled in one hand'
      }
    ];

    const sections = document.getElementById('pdp-sections');
    sections.innerHTML = `
      <!-- 1. Problem / intro: photo left, stacked cards right -->
      <section class="vg-section vg-problem" id="ml-how" aria-labelledby="ml-how-title">
        <div class="vg-section-inner">
          <div class="vg-problem-heading">
            ${eyebrow('The everyday charging scramble')}
            <h2 id="ml-how-title">Your ports wear out at the <em>worst moment.</em></h2>
            <p>Repeated plugging and unplugging puts wear on the ports you use every day. Keep the magnetic tip in your device and let the cable snap on when it’s time to charge.</p>
          </div>
          <div class="vg-problem-layout">
            <figure class="vg-problem-photo">
              <img src="${photo}" alt="Volta MAX Lite cable charging a laptop, power bank and phone" loading="lazy" decoding="async">
            </figure>
            <div class="vg-problem-cards">
              <article class="vg-problem-card"><span aria-hidden="true">01</span><div><h3>One port, one plug too many.</h3><p>A laptop, phone and everyday accessories can mean a different cable for every device.</p></div></article>
              <article class="vg-problem-card"><span aria-hidden="true">02</span><div><h3>Your ports take the wear.</h3><p>Frequent plugging and unplugging puts strain on the connectors you rely on most.</p></div></article>
              <article class="vg-problem-card"><span aria-hidden="true">03</span><div><h3>A sudden pull drags the port.</h3><p>Volta MAX Lite lets go with a firm pull, helping keep your devices on the desk.</p></div></article>
            </div>
          </div>
        </div>
      </section>

      <!-- 2. Dark feature split: product left, numbered features right -->
      <section class="vg-section vg-power" aria-labelledby="ml-power-title">
        <div class="vg-section-inner vg-power-grid">
          <figure class="vg-power-visual">
            <img src="${A.heroDual}" alt="Volta MAX Lite dual-head magnetic cable with floating magnetic tips" loading="lazy" decoding="async">
          </figure>
          <div class="vg-power-copy">
            ${eyebrow('One cable does the lot')}
            <h2 id="ml-power-title">Snap on for work.<br><em>Let go for the rest.</em></h2>
            <p>Keep a magnetic tip in each device. One cable charges your laptop and phone together, and lets go if it’s pulled.</p>
            <div class="vg-power-features">
              <article class="vg-power-feature"><span aria-hidden="true">01</span><div><h3>Two devices, one cable</h3><p>The dual head charges two devices at once with up to 100W combined output.</p></div></article>
              <article class="vg-power-feature"><span aria-hidden="true">02</span><div><h3>Magnetic snap-on</h3><p>Leave the magnetic tip in the port and snap the cable on in a moment.</p></div></article>
              <article class="vg-power-feature"><span aria-hidden="true">03</span><div><h3>Quick release</h3><p>The cable lets go with a firm pull, helping reduce strain on your ports.</p></div></article>
            </div>
          </div>
        </div>
      </section>

      <!-- 3. Power stats: copy left, dark detail visual right -->
      <section class="vg-section vg-usage" aria-labelledby="ml-usage-title">
        <div class="vg-section-inner vg-usage-grid">
          <div class="vg-usage-copy">
            ${eyebrow('Power & speed')}
            <h2 id="ml-usage-title">100W combined.<br><em>240W on one device.</em></h2>
            <p>Choose a dual head for two devices at once, or a single-head version for one device at full speed.</p>
            <div class="vg-estimates">
              <div class="vg-estimate"><b>100W</b><span>dual-head combined output</span></div>
              <div class="vg-estimate"><b>240W</b><span>single-head power delivery</span></div>
              <div class="vg-estimate"><b>480Mbps</b><span>single straight data transfer</span></div>
            </div>
          </div>
          <figure class="vg-usage-photo">
            <img src="${A.replace1}" alt="Replace eight cables with one Volta MAX Lite magnetic cable" loading="lazy" decoding="async">
            <span>USB-C, Lightning &amp; Micro USB tips in every set</span>
          </figure>
        </div>
      </section>

      <!-- 4. Everyday moments: two airy image + copy cards -->
      <section class="vg-section vg-moments" aria-labelledby="ml-moments-title">
        <div class="vg-section-inner">
          <div class="vg-moments-heading">
            ${eyebrow('A simpler charging habit')}
            <h2 id="ml-moments-title">Keep the tip.<br><em>Give your port a rest.</em></h2>
            <p>Leave a magnetic tip fitted in each device and carry one cable for the essentials.</p>
          </div>
          <div class="vg-moments-grid">
            <article class="vg-moment-card">
              <img src="${photo}" alt="Volta MAX Lite charging a laptop, power bank and phone" loading="lazy" decoding="async">
              <div><span>AT THE DESK</span><h3>Charge two devices together</h3><p>Keep the dual head close for up to 100W combined output on your laptop and phone.</p></div>
            </article>
            <article class="vg-moment-card">
              <img src="${A.dataTransfer}" alt="Laptop and tablet charging with a Volta MAX Lite magnetic cable" loading="lazy" decoding="async">
              <div><span>IN YOUR BAG</span><h3>Carry one cable for the essentials</h3><p>Leave magnetic tips in your devices, then snap the cable on when it’s time to charge.</p></div>
            </article>
          </div>
        </div>
      </section>

      <!-- 5. Choose your setup: version cards + Q&A left, purchase card right -->
      <section class="vg-section vg-product-choice" id="ml-purchase" aria-labelledby="ml-purchase-title">
        <div class="vg-section-inner">
          <div class="vg-product-choice__head">
            ${eyebrow('Your MAX Lite setup')}
            <h2 id="ml-purchase-title">Choose your <em>setup.</em></h2>
            <p>Pick a version and a pack — one for the desk, one for the bag, one for the bedside.</p>
            <div class="ml-trust-row" aria-label="Why buy Volta MAX Lite">
              <span><b>★★★★★ 4.6</b> on Trustpilot</span>
              <span><b>350,000+</b> Volta customers</span>
              <span><b>Buy 2, Get 3</b> · 33% off</span>
            </div>
          </div>
          <div class="vg-hero">
            <div class="ml-setup-left">
              <div id="ml-versions" aria-label="Volta MAX Lite product gallery">
                ${setupGalleryHTML}
              </div>
              <div class="ml-setup-faq" id="ml-questions" aria-labelledby="ml-questions-title">
                <div class="vg-purchase-faq">
                  <div class="vg-purchase-faq__head">
                    ${eyebrow('Good to know')}
                    <h2 id="ml-questions-title">Questions about your MAX Lite?</h2>
                  </div>
                  <div class="vg-faq-list">
                    ${liteFaqs.map(f => `<details><summary>${f.q}<span aria-hidden="true">+</span></summary><div><p>${f.a}</p></div></details>`).join('')}
                  </div>
                </div>
              </div>
            </div>
            <div class="vg-product-hero__purchase-col">
              <div class="vg-purchase">
                ${eyebrow('VOLTA MAX LITE')}
                <h2 class="vg-purchase-title">One MAX Lite setup.<br><em>Your entire setup.</em></h2>
                <p class="vg-summary">Snap your laptop and phone onto one magnetic cable and both charge at once. Your ports never take another plug.</p>
                <div class="vg-hero-specs" aria-label="Key specifications">
                  <div><b>100W</b><span>dual-head combined</span></div>
                  <div><b>240W</b><span>single-head output</span></div>
                  <div><b>3 tips</b><span>in every set</span></div>
                </div>
                <div class="vg-package-heading">
                  <div><span class="vg-eyebrow">Choose your version &amp; pack</span><span class="ml-discount" data-pdp-discount ${ctx.discountText() ? '' : 'hidden'}>${ctx.discountText()}</span></div>
                  <span class="vg-pricing"><b data-pdp-price>${VoltaComponents.priceHTML(p, ctx.priceOverride())}</b></span>
                </div>
                ${PDPComponents.ProductVariantSelector(ctx)}
                ${PDPComponents.ProductPurchasePanel(ctx)}
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 6. The details, at a glance -->
      <section class="vg-section vg-specs" id="ml-specs" aria-labelledby="ml-specs-title">
        <div class="vg-section-inner vg-spec-grid">
          <div class="vg-spec-intro">
            ${eyebrow('Technical details')}
            <h2 id="ml-specs-title">The details,<br><em>at a glance.</em></h2>
            <p>Key specifications and in-box items for Volta MAX Lite.</p>
          </div>
          <div class="vg-spec-content">
            <dl class="vg-spec-list">
              ${(p.specs || []).map(([label, value]) => `<div class="vg-spec-row"><dt>${label}</dt><dd>${value}</dd></div>`).join('')}
              <div class="vg-spec-row"><dt>In the box</dt><dd>${(p.inBox || []).join(', ')}</dd></div>
              <div class="vg-spec-row"><dt>Compatibility</dt><dd>${(p.compat || []).join(', ')}</dd></div>
              <div class="vg-spec-row"><dt>Connection</dt><dd>Magnetic snap-on with quick release</dd></div>
            </dl>
            <p class="vg-note">Every set includes USB-C, Lightning and Micro USB tips, a USB-A adapter and a tip tool.</p>
          </div>
        </div>
      </section>

      <!-- 7. Customer reviews -->
      <section class="vg-section vg-customer" id="ml-reviews" aria-labelledby="ml-reviews-title">
        <div class="vg-section-inner">
          <div class="vg-customer-intro">
            ${eyebrow('From our community')}
            <h2 id="ml-reviews-title">Customer reviews.</h2>
            <p>Verified feedback from people who use Volta MAX cables every day.</p>
          </div>
          <div class="ml-review-stats" aria-label="Volta customer trust">
            <div><b>4.6</b><span>on Trustpilot ★★★★★</span></div>
            <div><b>350,000+</b><span>Volta customers worldwide</span></div>
            <div><b>1,006</b><span>Kickstarter backers for MAX Lite</span></div>
          </div>
          <div class="ml-review-grid">
            ${reviews.map(r => `<figure class="ml-review-card">
              <div class="ml-review-stars" aria-label="${r.rating} out of 5 stars">${'★'.repeat(r.rating)}</div>
              <blockquote>“${r.text}”</blockquote>
              <figcaption><b>${r.name}</b><span>${r.date} · Verified review</span></figcaption>
            </figure>`).join('')}
          </div>
          <a class="vg-review-source" href="${STORE}/pages/reviews" target="_blank" rel="noopener noreferrer">Read more Volta reviews ↗</a>
        </div>
      </section>

      <!-- 8. Four everyday scenes: why MAX Lite stands out -->
      <section class="vg-section ml-places" id="ml-in-use" aria-labelledby="ml-places-title">
        <div class="vg-section-inner">
          <div class="ml-places__head">
            <div>
              ${eyebrow('Why Volta MAX Lite')}
              <h2 id="ml-places-title">For the work day, game night <em>and everything between.</em></h2>
              <p>One straight head and one 90° elbow, shaped for the places a straight cable was never practical.</p>
            </div>
            <a class="ml-places__cta" href="#ml-purchase">Choose your setup <span aria-hidden="true">→</span></a>
          </div>
          <div class="ml-places__grid">
            ${placeCards.map((c, i) => `<article class="ml-place-card">
              <div class="ml-place-card__media">
                ${c.type === 'video'
                  ? `<video src="${V}${c.id}.mp4" poster="${T}${c.id}.jpg" muted loop playsinline preload="metadata" aria-label="${c.alt}"></video>
                     <button type="button" class="ml-place-card__play" data-ml-place-video="${c.id}" aria-label="Play ${c.title} video">${playSVG}</button>`
                  : `<img src="${c.src}" alt="${c.alt}" loading="lazy" decoding="async">`}
                <span class="ml-place-card__tag"><b>${c.stat}</b>${c.note}</span>
              </div>
              <div class="ml-place-card__copy">
                <h3>${c.title}</h3>
                <p>${c.text}</p>
              </div>
            </article>`).join('')}
          </div>
        </div>
      </section>

      <!-- 9. In the box / delivered -->
      <section class="vg-section vg-road" aria-labelledby="ml-road-title">
        <div class="vg-section-inner">
          <div class="vg-road-heading">
            <div>${eyebrow('What you get')}<h2 id="ml-road-title">In the box.<br><em>Ready to snap on.</em></h2>
              <p>Everything that comes in every Volta MAX Lite set.</p>
            </div>
          </div>
          <div class="vg-road-grid">
            <figure class="vg-road-photo"><img src="${A.cable}" alt="Volta MAX Lite magnetic cable" loading="lazy" decoding="async"><figcaption><b>Magnetic cable</b><span>Dual head or single head</span></figcaption></figure>
            <figure class="vg-road-photo"><img src="${A.tipUsbc}" alt="USB-C magnetic tip for Volta MAX Lite" loading="lazy" decoding="async"><figcaption><b>Three magnetic tips</b><span>USB-C, Lightning and Micro USB</span></figcaption></figure>
            <figure class="vg-road-photo"><img src="${A.adapter}" alt="USB-A adapter included with Volta MAX Lite" loading="lazy" decoding="async"><figcaption><b>USB-A adapter &amp; tip tool</b><span>Included in every set</span></figcaption></figure>
          </div>
        </div>
      </section>

      <!-- 10. Designed around real life -->
      <section class="vg-section vg-engineering" aria-labelledby="ml-engineering-title">
        <div class="vg-section-inner">
          <div class="vg-engineering-heading">
            <div>
              ${eyebrow('Considered design')}
              <h2 id="ml-engineering-title">Designed around real life.<br><em>Not a spec sheet.</em></h2>
              <p>A magnetic connection built for the ports you plug in every day — snap on when you need power, let go when the cable is pulled.</p>
            </div>
          </div>
          <div class="vg-engineering-grid">
            <figure class="vg-exploded"><img src="${A.cable}" alt="Volta MAX Lite dual-head magnetic cable with floating tips" loading="lazy" decoding="async"><figcaption>Volta MAX Lite</figcaption></figure>
            <div class="vg-tech-list">
              <article class="vg-tech-item"><span>01</span><div><h3>Magnetic snap-on</h3><p>Keep the tip in your device and snap the cable on in a moment.</p></div></article>
              <article class="vg-tech-item"><span>02</span><div><h3>Pulls free safely</h3><p>The cable lets go if it’s pulled, helping reduce strain on your ports.</p></div></article>
              <article class="vg-tech-item"><span>03</span><div><h3>Two ways to charge</h3><p>Dual head for two devices at once, or single head for one device at full speed.</p></div></article>
              <article class="vg-tech-item"><span>04</span><div><h3>Every tip included</h3><p>USB-C, Lightning and Micro USB tips, a USB-A adapter and a tip tool in every set.</p></div></article>
            </div>
          </div>
          <div class="vg-certifications">
            <div class="vg-certifications__visual"><img src="${A.tipL}" alt="Magnetic connector tip for Volta MAX Lite" loading="lazy" decoding="async"></div>
            <div class="vg-certifications__copy">
              <span class="vg-certifications__eyebrow">Every tip in the box</span>
              <h3>USB-C, Lightning and Micro USB.</h3>
              <p>Every MAX Lite set includes all three magnetic tips, plus a USB-A adapter and a tip tool.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- 11. Versions / connections -->
      <section class="vg-section vg-ports" aria-labelledby="ml-connections-title">
        <div class="vg-section-inner vg-ports-grid">
          <div class="vg-ports-art"><img src="${A.elbow}" alt="Volta MAX Lite single 90-degree elbow cable with magnetic tips" loading="lazy" decoding="async"></div>
          <div class="vg-ports-copy">
            ${eyebrow('Your version')}
            <h2 id="ml-connections-title">Three versions.<br><em>One easy connection.</em></h2>
            <p>Pick the cable style that fits your devices. You can change your selection in the <a href="#ml-purchase">setup panel above</a>.</p>
            <ul class="vg-port-list" aria-label="Volta MAX Lite versions">
              <li><div class="vg-port"><span class="vg-port__name">Dual head</span><b>100W</b><span class="vg-port__desc">Two devices at once · 80 g</span></div></li>
              <li><div class="vg-port"><span class="vg-port__name">Single straight</span><b>240W</b><span class="vg-port__desc">One device · 480 Mbps data · 46 g</span></div></li>
              <li><div class="vg-port"><span class="vg-port__name">Single 90° elbow</span><b>Angled</b><span class="vg-port__desc">A single-device cable with a 90° elbow connector</span></div></li>
            </ul>
            <p class="vg-combined"><b>3 tips</b><span>USB-C, Lightning and Micro USB included in every set</span></p>
          </div>
        </div>
      </section>`;

    sections.querySelectorAll('[data-pdp-add]').forEach(btn => {
      if(btn.querySelector('[data-add-label]')) return;
      const svg = btn.querySelector('svg');
      const label = btn.textContent.trim();
      btn.innerHTML = (svg ? svg.outerHTML : '') + '<span data-add-label>' + label + '</span>';
    });
    PDPComponents.bindVariants(sections, ctx);
    PDPComponents.bindPurchase(sections, ctx);

    /* Interactive product gallery in the setup section, linked to version choice. */
    const setupGallery = sections.querySelector('[data-ml-setup-gallery]');
    if(setupGallery){
      const stageImg = setupGallery.querySelector('[data-ml-stage-img]');
      const stageVideo = setupGallery.querySelector('[data-ml-stage-video]');
      const caption = setupGallery.querySelector('[data-ml-gallery-caption]');
      const count = setupGallery.querySelector('[data-ml-gallery-count]');
      const thumbs = [...setupGallery.querySelectorAll('[data-ml-gallery-item]')];
      let current = 0;
      const showSetupMedia = index => {
        current = (index + setupMedia.length) % setupMedia.length;
        const media = setupMedia[current];
        if(media.type === 'video'){
          stageImg.hidden = true;
          stageVideo.hidden = false;
          stageVideo.poster = media.poster;
          stageVideo.src = media.src;
          stageVideo.play().catch(() => {});
        }else{
          stageVideo.pause();
          stageVideo.hidden = true;
          stageVideo.removeAttribute('src');
          stageImg.hidden = false;
          stageImg.src = media.src;
          stageImg.alt = 'Volta MAX Lite ' + media.label;
        }
        caption.textContent = media.caption;
        count.textContent = String(current + 1).padStart(2,'0') + ' / ' + String(setupMedia.length).padStart(2,'0');
        thumbs.forEach((btn, i) => {
          const active = i === current;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-pressed', String(active));
        });
      };
      setupGallery.querySelector('[data-ml-gallery-prev]').addEventListener('click', () => showSetupMedia(current - 1));
      setupGallery.querySelector('[data-ml-gallery-next]').addEventListener('click', () => showSetupMedia(current + 1));
      thumbs.forEach((btn, i) => btn.addEventListener('click', () => showSetupMedia(i)));
      sections.querySelectorAll('[data-opt="version"]').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = setupMedia.findIndex(m => m.version === btn.dataset.value);
          if(idx >= 0) showSetupMedia(idx);
        });
      });
    }

    const overlays = document.getElementById('pdp-overlays');
    overlays.innerHTML = PDPComponents.GalleryOverlays() + PDPComponents.MobileStickyPurchaseBar(ctx);
    PDPComponents.bindLightbox(overlays, ctx);
    PDPComponents.bindSticky(overlays, ctx);

    sections.querySelectorAll('[data-ml-place-video]').forEach(btn => {
      const card = placeCards.find(item => item.id === btn.dataset.mlPlaceVideo);
      if(!card) return;
      btn.addEventListener('click', () => ctx.openMedia && ctx.openMedia({
        src:V + card.id + '.mp4',
        poster:T + card.id + '.jpg',
        title:card.title,
        kicker:'VOLTA MAX LITE IN USE'
      }, btn));
    });

    /* Q&A lives in the setup section; hide the shared page-level widgets. */
    document.getElementById('p-reviews-summary').innerHTML = '';
    document.querySelector('.tm-section')?.remove();
    const faqBand = document.querySelector('.faq-band');
    if(faqBand){ faqBand.hidden = true; faqBand.removeAttribute('id'); }
    document.getElementById('accordion').innerHTML = '';
    document.getElementById('pdp-detailed-reviews').innerHTML = '';
    document.getElementById('related').replaceChildren();
    document.querySelector('.pdp-related-section')?.setAttribute('hidden', '');

    document.getElementById('pdp-closing').innerHTML = `<section class="vg-close" aria-labelledby="ml-close-title">
      <div class="vg-close-inner">
        <div class="vg-close-copy">
          ${eyebrow('Your desk, bag and bedside')}
          <h2 id="ml-close-title">For work, study and <em>everyday charging.</em></h2>
          <p>Choose a single set or the 3-set offer — one for the desk, one for the bag, one for the bedside.</p>
          <a class="vg-campaign-cta" href="#ml-purchase">Choose your setup <span aria-hidden="true">→</span></a>
        </div>
        <figure class="vg-close-visual">
          <img src="${photo}" alt="Volta MAX Lite charging a laptop, power bank and phone" loading="lazy" decoding="async">
          <figcaption>Laptop, power bank and phone. One cable.</figcaption>
        </figure>
      </div>
    </section>`;

    ctx.refreshPrice();
  }

  return { init };
})();
