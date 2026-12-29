/* ============================================================
   VOLTA — VoltaGo MAX complete page composition
   Art-directed to the supplied VoltaGo MAX master layout while
   reusing the shared PDP controller (ctx, cart, lightbox, sticky
   bar) and Volta's homepage design system. All content comes from
   VOLTAGO_COMP (supplied master) and verified data.js.
   ============================================================ */
const VoltaGoPage = (() => {

  const icon = (name) => {
    const paths = {
      delivery:'<path d="M3 7h11v10H3zM14 10h4l3 3v4h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
      shield:'<path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6l7-3z"/><path d="M9 12l2 2 4-4"/>',
      warranty:'<circle cx="12" cy="12" r="9"/><path d="M9 12l2 2 4-4"/>',
      people:'<circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-3.5 3-5.5 7-5.5s7 2 7 5.5"/>',
      mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
      laptop:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/>',
      phone:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
      tablet:'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M11 18h2"/>',
      console:'<rect x="2" y="7" width="20" height="10" rx="4"/><path d="M7 12h4M9 10v4M16 11h.01M18 13h.01"/>',
      earbuds:'<circle cx="8" cy="10" r="3"/><circle cx="16" cy="10" r="3"/><path d="M8 13v7M16 13v7"/>',
      watch:'<rect x="7" y="6" width="10" height="12" rx="3"/><path d="M9 2h6l1 4M9 22h6l1-4"/>'
    };
    return `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${paths[name] || paths.shield}</svg>`;
  };

  function init(ctx){
    const p = ctx.product, C = VOLTAGO_COMP, host = document.getElementById('pdp-sections');
    const state = ctx.state;
    state.selectedBundle = C.bundles[0];
    state.selectedBundleId = C.bundles[0].id;

    /* Route the shared cart contract through the supplied master bundles */
    ctx.priceOverride = () => ({
      amount:state.selectedBundle.price, currency:C.pricing.currency,
      was:state.selectedBundle.was, source:C.source
    });
    ctx.currentPrice = () => VoltaComponents.price(p, ctx.priceOverride());
    ctx.discountText = () => state.selectedBundle.save
      ? `Save ${money({ amount:state.selectedBundle.save, currency:C.pricing.currency })}` : '';
    ctx.getPurchaseOpts = () => ({ package:state.selectedBundle.name });
    ctx.gallery = [
      IMG.voltago,
      C.campaign.image,
      'assets/img/needs/voltago-in-use-optimized.webp'
    ];

    /* ---------- HERO ---------- */
    const thumbs = [
      { src:IMG.voltago, label:'VoltaGo MAX product view' },
      { poster:'assets/video/voltago-1304418.jpg', video:true, label:'Play product demonstration' },
      /* Portrait offer artwork fits the product gallery's portrait display. */
      { src:'assets/img/campaign/voltago-holiday-portrait.png', label:'Holiday Deal Christmas campaign banner',
        alt:'Holiday Deal: buy VoltaGo MAX, get a FREE carry case', campaign:true },
      { poster:'assets/img/voltago/exploded-view.png', exploded:true,
        label:'Inside VoltaGo MAX — explore the exploded-view animation' }
    ].map((t,i) => `<button type="button" class="vg-thumb${t.campaign ? ' vg-thumb--campaign' : ''}${i === 0 ? ' is-active' : ''}"
        data-vg-thumb="${i}" ${t.src ? `data-src="${t.src}"` : ''} ${t.video ? 'data-vg-video="true"' : ''}
        ${t.campaign ? 'data-vg-campaign="true"' : ''} ${t.exploded ? 'data-vg-exploded="true"' : ''}
        ${t.alt ? `data-alt="${t.alt}"` : ''}
        aria-pressed="${i === 0}" aria-label="${t.label}">
        <img src="${t.poster || t.src}" alt="" loading="lazy" decoding="async">
        ${t.video ? '<span class="vg-thumb__play" aria-hidden="true">▶</span>' : ''}
      </button>`).join('');

    const heroHTML = `<div class="vg-hero-wrap">
      <nav class="crumb" aria-label="Breadcrumb"><a href="index.html">Home</a><span>/</span><a href="collection.html">Shop</a><span>/</span><span>${C.title}</span></nav>
      <div class="vg-hero">
        <div class="vg-gallery">
          <div class="vg-thumb-rail" role="group" aria-label="Product gallery">${thumbs}</div>
          <div class="vg-gallery-main">
            <div class="vg-stage is-product-view" data-vg-stage>
              <img class="vg-main-img" data-vg-main src="${IMG.voltago}" alt="${C.title}" decoding="async">
              <div class="vg-exploded-view" data-vg-exploded-view hidden role="group" aria-label="Interactive VoltaGo MAX exploded view">
                <button type="button" class="vg-exploded-art" data-vg-exploded-art
                  data-vg-exploded-replay-art aria-label="Play the VoltaGo MAX exploded-view animation">
                  <img class="vg-exploded-placeholder" data-vg-exploded-placeholder
                    src="${IMG.voltago}" alt="" aria-hidden="true">
                  <span class="vg-exploded-sprite" data-vg-exploded-sprite aria-hidden="true"></span>
                  <span class="vg-exploded-art-hint" data-vg-exploded-hint aria-hidden="true">Tap to replay</span>
                </button>
                <div class="vg-exploded-caption">
                  <b>Powerful technology. Beautifully engineered.</b>
                  <span>Explore the technology inside VoltaGo MAX, from its Panasonic battery cells and intelligent circuitry to its Qi2 magnetic charging system.</span>
                </div>
                <div class="vg-exploded-controls" role="group" aria-label="Exploded-view animation controls">
                  <button type="button" class="vg-exploded-control" data-vg-exploded-toggle>Play</button>
                  <button type="button" class="vg-exploded-control" data-vg-exploded-replay>Replay</button>
                  <button type="button" class="vg-exploded-control" data-vg-exploded-reset>Reset</button>
                  <button type="button" class="vg-exploded-control vg-exploded-control--back"
                    data-vg-exploded-close>← Back to gallery</button>
                </div>
                <span class="visually-hidden" data-vg-exploded-status aria-live="polite">Ready to view the inside of VoltaGo MAX.</span>
              </div>
              <span class="vg-stage__sheen" aria-hidden="true"></span>
              <span class="vg-qi2-pulse" aria-hidden="true"></span>
              <span class="vg-stage__glow" aria-hidden="true"></span>
              <button type="button" class="vg-zoom-btn" data-vg-zoom aria-label="Zoom product image">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21M10.5 7.5v6M7.5 10.5h6"/></svg>
              </button>
            </div>
            <button type="button" class="vg-demo-strip" data-vg-demo aria-label="Open full product demonstration video">
              <img class="vg-demo-poster-bg" src="${C.demoVideo.poster}" alt="" aria-hidden="true" loading="lazy">
              <video class="vg-demo-video" data-vg-preview muted loop playsinline preload="metadata"
                poster="${C.demoVideo.poster}" src="${C.demoVideo.src}" aria-hidden="true" tabindex="-1"></video>
              <span class="vg-demo-strip__scrim" aria-hidden="true"></span>
              <span class="vg-demo-strip__label"><span aria-hidden="true">▶</span> Watch Product Demo <em>${C.demoVideo.duration}</em></span>
            </button>
          </div>
        </div>
        <div class="vg-purchase">
          <span class="vg-badge">${C.badge}</span>
          <h1>${C.title}</h1>
          <p class="vg-summary">${C.summary}</p>
          <div class="vg-spec-strip">${C.heroSpecs.map(([v,k]) => `<div><b>${v}</b><span>${k}</span></div>`).join('')}</div>
          <ul class="vg-feature-list">${C.heroFeatures.map(f => `<li>${f}</li>`).join('')}</ul>
          <div class="vg-pricing"><b>${money({ amount:C.pricing.amount, currency:C.pricing.currency })}</b>
            <s>${money({ amount:C.pricing.was, currency:C.pricing.currency })}</s>
            <span>Save ${money({ amount:C.pricing.save, currency:C.pricing.currency })} (${C.pricing.percent}%)</span></div>
          <div class="vg-bundles" role="radiogroup" aria-label="Choose your bundle">${C.bundles.map((b,i) => `
            <div class="vg-bundle${b.recommended ? ' is-recommended' : ''}${i === 0 ? ' is-selected' : ''}"
              role="radio" tabindex="${i === 0 ? 0 : -1}" aria-checked="${i === 0}" data-vg-bundle="${b.id}">
              <div class="vg-bundle__head"><div class="vg-bundle__title"><b>${b.name}</b>
                ${b.badge ? `<span class="vg-bundle__tag">${b.badge}</span>` : ''}</div>
                <span class="vg-bundle__check" aria-hidden="true"></span></div>
              <p class="vg-bundle__contents">${b.contents}</p>
              <div class="vg-bundle__price"><b>${money({ amount:b.price, currency:C.pricing.currency })}</b>
                ${b.was ? `<s>${money({ amount:b.was, currency:C.pricing.currency })}</s>` : ''}</div>
              <p class="vg-bundle__meta">${b.save ? 'Save ' + money({ amount:b.save, currency:C.pricing.currency }) + ' · ' : ''}${b.shipping}</p>
            </div>`).join('')}</div>
          <div class="vg-qty-row"><span>Quantity</span>
            <div class="qty" role="group" aria-label="Quantity">
              <button type="button" data-vg-qty="-1" aria-label="Decrease quantity">−</button>
              <span data-vg-qty-value aria-live="polite">1</span>
              <button type="button" data-vg-qty="1" aria-label="Increase quantity">+</button>
            </div>
          </div>
          <div class="vg-actions">
            <button type="button" class="vg-add" data-vg-add><span data-add-label>Add to Cart</span></button>
            <a class="vg-buy" id="p-buy-now" href="${productURL(p)}">Buy Now</a>
          </div>
          <div class="vg-offer-assurance" aria-label="Current offer benefits">
            <span>${C.offer.carryCase}</span><span>${C.offer.shipping}</span>
            <span>${C.offer.guarantee}</span><span>${C.offer.warranty}</span>
            <small class="vg-offer-assurance-note">${C.offer.completeKitWarranty}</small>
          </div>
        </div>
      </div>
    </div>`;

    /* ---------- TRUST STRIP ---------- */
    const trustHTML = `<section class="vg-trust-strip" aria-label="VoltaGo MAX customer and editorial proof">
      <div class="c">
        <div class="vg-proof-heading"><span class="pdp-eyebrow">Proof points</span><h2>Built with a community. <em>Reviewed beyond it.</em></h2></div>
        <div class="vg-trust-grid">
          <div class="vg-proof-item"><b>${C.proof.crowdfunding}</b><span>raised on Kickstarter</span></div>
          <div class="vg-proof-item"><b>${C.proof.backers}</b><span>Kickstarter backers</span></div>
          <div class="vg-proof-item"><b>${C.proof.customers}</b><span>Volta customers</span></div>
          <a class="vg-proof-item" href="${C.reviews.trustpilotUrl}" target="_blank" rel="noopener noreferrer">
            <b>${C.proof.trustpilot}</b><span>Trustpilot rating ↗</span></a>
          <a class="vg-proof-editorial" href="${C.sourceUrl}" target="_blank" rel="noopener noreferrer">
            <img src="assets/img/voltago/notebookcheck.webp" alt="Notebookcheck" loading="lazy" decoding="async">
            <span>${C.proof.notebookcheck}</span><small>Notebookcheck mention · via Volta offer page ↗</small></a>
        </div>
        <p class="vg-shipping-note">${C.offer.shippingNote} <a href="https://www.voltacharger.com/policies/shipping-policy" target="_blank" rel="noopener noreferrer">Shipping policy ↗</a></p>
      </div>
    </section>`;

    /* ---------- SECTIONS ---------- */
    const campaignHTML = `<section class="vg-campaign"><div class="c vg-campaign-grid">
      <div class="vg-campaign-copy"><span class="pdp-eyebrow">${C.campaign.eyebrow}</span>
        <h2>${C.campaign.heading}</h2><p>${C.campaign.text}</p>
        <button type="button" class="vg-play-cta" data-vg-demo><span aria-hidden="true">▶</span>
          ${C.campaign.cta} <em>${C.campaign.duration}</em></button></div>
      <div class="vg-campaign-media"><img src="${C.campaign.image}" alt="${C.campaign.alt}" loading="lazy" decoding="async">
        <p>${C.campaign.caption}</p></div>
    </div></section>`;

    const benefitsHTML = `<section class="pdp-section" aria-labelledby="vg-benefits-title"><div class="c">
      <div class="vg-head"><span class="pdp-eyebrow">The Advantage</span><h2 id="vg-benefits-title">Why <em>VoltaGo MAX?</em></h2></div>
      <div class="vg-benefits-grid">${C.benefits.map((f,i) => `
        <article class="vg-benefit-card vg-benefit-card--${f.layout}">
          <span class="vg-benefit-num">0${i+1}</span><b class="vg-benefit-value">${f.value}</b>
          <h3>${f.title}</h3><p>${f.text}</p></article>`).join('')}</div>
    </div></section>`;

    const performanceHTML = `<section class="pdp-section pdp-tint" aria-labelledby="vg-perf-title"><div class="c vg-perf-grid">
      <div class="vg-perf-copy"><span class="pdp-eyebrow">Real Performance</span>
        <h2 id="vg-perf-title">How much can the <em>VoltaGo MAX</em> charge?</h2>
        <p>A 27,000mAh battery keeps your essentials powered for longer — from a laptop workday to days of phone, console and earbuds use.</p>
        <p class="meta">${C.estimatesNote}</p></div>
      <div class="vg-estimates">${C.estimates.map(([device,value,ic]) => `
        <div class="vg-estimate">${icon(ic)}<b>${value}</b><span>${device}</span></div>`).join('')}</div>
    </div></section>`;

    const technologyHTML = `<section class="pdp-section vg-engineering" aria-labelledby="vg-tech-title"><div class="c">
      <div class="vg-head"><span class="pdp-eyebrow">Key Technology</span><h2 id="vg-tech-title">Engineered for <em>effortless power.</em></h2></div>
      <div class="vg-tech-grid">
         <article class="vg-tech-lead"><div class="vg-tech-lead__media"><img src="${C.technology.lead.image}" alt="${C.technology.lead.alt}" loading="lazy" decoding="async"><span class="vg-charging-current" aria-hidden="true"></span></div>
           <div class="vg-tech-lead__copy"><h3>${C.technology.lead.title}</h3><p>${C.technology.lead.text}</p></div></article>
         <div class="vg-tech-panels">${C.technology.panels.map(([title,text],i) => `
           <article class="vg-tech-panel"><span class="vg-tech-num">0${i+1}</span><div><h3>${title}</h3><p>${text}</p></div></article>`).join('')}</div>
         <div class="vg-tech-certification">
           <img src="${C.technology.certificationsImage}" alt="${C.technology.certificationsAlt}" loading="lazy" decoding="async">
           <p><b>Compliance marks listed by Volta</b><span>Qi2 / WPC · CE · FCC · RoHS · ISO 9001 / 14001 manufacturing standards</span></p>
         </div>
       </div>
    </div></section>`;

    const portsHTML = `<section class="pdp-section pdp-tint" aria-labelledby="vg-ports-title"><div class="c vg-ports-grid">
      <div class="vg-ports-media" data-vg-ports-media><img src="${C.ports.image}" alt="${C.ports.alt}" loading="lazy" decoding="async">
        <span class="vg-port-badge" data-vg-port-badge aria-hidden="true"></span>
        <span class="vg-ports-annot">Total output up to 223W</span></div>
      <div class="vg-ports-copy"><span class="pdp-eyebrow">Power Distribution</span>
        <h2 id="vg-ports-title">A port for <em>every device.</em></h2>
        <p>Smart power distribution adapts output across five connections while keeping up to 140W for your laptop.</p>
        <ul class="vg-port-list" aria-label="Select a connection to see its output">${C.ports.rows.map(([port,w,desc],i) =>
          `<li><button type="button" class="vg-port-btn" data-vg-port="${i}" aria-pressed="false">
            <b>${port}</b><span>${w}</span><em>${desc}</em></button></li>`).join('')}</ul>
      </div>
    </div></section>`;

    const comparisonHTML = `<section class="pdp-section" aria-labelledby="vg-comp-title"><div class="c vg-compare-grid">
      <div class="vg-compare-copy"><span class="pdp-eyebrow">Comparison</span>
        <h2 id="vg-comp-title">VoltaGo MAX vs a <em>regular power bank.</em></h2>
        <p>A clearer look at capacity, laptop power, wireless charging and travel readiness.</p></div>
      <div class="vg-compare-table"><table class="vg-table">
        <thead><tr>${C.comparison.columns.map((h,i) => `<th scope="col"${i === 1 ? ' class="is-volta"' : ''}>${h}</th>`).join('')}</tr></thead>
        <tbody>${C.comparison.rows.map(([f,v,r]) =>
          `<tr><th scope="row">${f}</th><td class="is-volta">${v}</td><td>${r}</td></tr>`).join('')}</tbody>
      </table><p class="vg-compare-source">${C.comparison.sourceNote}</p></div>
      <div class="vg-consolidation">
        <div><span class="pdp-eyebrow">Less to pack</span><h3>One power bank, instead of six separate charging accessories.</h3>
          <p>These are the standalone items Volta compares on its offer page — shown here without a separate-price total.</p></div>
        <ul>${C.comparison.accessories.map(item => `<li>${item}</li>`).join('')}</ul>
      </div>
    </div></section>`;

    /* Structured specifications immediately after the comparison */
    const specsHTML = `<section class="pdp-section pdp-tint" id="vg-specs" aria-labelledby="vg-specs-title"><div class="c">
      <div class="vg-head"><span class="pdp-eyebrow">Technical Details</span>
        <h2 id="vg-specs-title">Product <em>specifications.</em></h2></div>
      <div class="vg-spec-list">${C.specifications.map(([label,value]) =>
        `<div class="vg-spec-row"><span>${label}</span><b>${value}</b></div>`).join('')}</div>
    </div></section>`;

    /* Customer live feedback (uniform portrait placeholders) + charcoal
       glassmorphism reviews driven by the homepage testimonials.js carousel. */
    const customersHTML = `<section class="vg-customers" aria-label="Customer stories and reviews">
      <div class="c vg-customers-head">
        <span class="pdp-eyebrow">Customer Live Feedback</span>
        <h2>Real people. <em>Real experiences.</em></h2>
        <p>Discover how Volta fits into everyday life — customer video stories coming soon.</p>
      </div>
      <div class="c vg-feedback-grid">${C.feedbackVideos.map(f => `
        <button type="button" class="vg-feedback-card" data-vg-coming-soon
          aria-label="Customer video coming soon — illustrative placeholder portrait">
          <img src="${f.src}" alt="Illustrative placeholder portrait" loading="lazy" decoding="async">
          <span class="vg-feedback-scrim" aria-hidden="true"></span>
          <span class="vg-feedback-play" aria-hidden="true">▶</span>
          <span class="vg-feedback-label">${f.label}</span>
        </button>`).join('')}</div>
      <div class="c vg-reviews-glass" aria-labelledby="vg-reviews-title">
        <div class="vg-reviews-head"><span class="pdp-eyebrow">Customer Reviews</span>
          <h2 id="vg-reviews-title">Customer words. <em>Product-specific proof.</em></h2>
          <p>Verified VoltaGo MAX buyer comments, as published on Volta’s offer page.</p></div>
        <div class="vg-verified-quotes">${C.stories.reviews.map(r => `
          <figure><blockquote>“${r.quote}”</blockquote>
            <figcaption><b>${r.author}</b><span>✓ ${r.role}</span></figcaption></figure>`).join('')}</div>
        <a class="vg-source-link" href="${C.sourceUrl}" target="_blank" rel="noopener noreferrer">Buyer comments shown on Volta’s official offer page ↗</a>
      </div>
    </section>`;

    /* 6. Product guide videos + 7. Expert review videos — distinct libraries */
    const guideCardHTML = (video, key, className) => `
      <article class="${className} vg-guide-card" data-vg-guide-card data-guide-key="${key}">
        <img class="vg-guide-poster" src="${video.poster}" alt="" aria-hidden="true" loading="lazy" decoding="async">
        <video class="vg-guide-preview-video" data-vg-guide-video data-src="${video.src}"
          muted playsinline loop preload="none" poster="${video.poster}" aria-hidden="true" tabindex="-1"></video>
        <span class="vg-video-scrim" aria-hidden="true"></span>
        <button type="button" class="vg-guide-preview-toggle" data-vg-guide-toggle
          aria-label="Play preview of ${video.title}" aria-pressed="false"><span aria-hidden="true">▶</span></button>
        <button type="button" class="vg-guide-open" data-vg-guide-open
          aria-label="Open full video for ${video.title}">Watch full video <span aria-hidden="true">↗</span></button>
        <span class="vg-video-copy"><b>${video.title}</b><span>${video.desc}${video.duration ? ' · ' + video.duration : ''}</span></span>
      </article>`;
    const guideHTML = `<section class="pdp-section vg-video-section" aria-labelledby="vg-guide-title"><div class="c">
      <div class="vg-video-head"><span class="pdp-eyebrow">Product Guides</span>
        <h2 id="vg-guide-title">${C.guideVideos.heading}</h2><p>${C.guideVideos.sub}</p></div>
      <div class="vg-guide-layout">
        ${guideCardHTML(C.guideVideos.featured, 'featured', 'vg-video-featured')}
        <div class="vg-guide-support">${C.guideVideos.supporting.map((v,i) =>
          guideCardHTML(v, 'supporting-' + i, 'vg-video-small')).join('')}</div>
      </div>
    </div></section>`;

    const expertHTML = `<section class="pdp-section pdp-tint vg-video-section" aria-labelledby="vg-expert-title"><div class="c">
      <div class="vg-video-head"><span class="pdp-eyebrow">Independent Reviews</span>
        <h2 id="vg-expert-title">${C.expertVideos.heading}</h2><p>${C.expertVideos.sub}</p></div>
      <div class="vg-expert-frame" data-vg-expert>
        <button type="button" class="vg-expert-featured" data-vg-play="expert"
          aria-label="Play ${C.expertVideos.featured.title} by ${C.expertVideos.featured.reviewer}">
          <img src="${C.expertVideos.featured.poster}" alt="${C.expertVideos.featured.title}" loading="lazy" decoding="async">
          <video class="vg-expert-video" data-vg-expert-video autoplay muted loop playsinline preload="none"
            poster="${C.expertVideos.featured.poster}" aria-hidden="true" tabindex="-1"></video>
          <span class="vg-video-scrim" aria-hidden="true"></span><span class="vg-video-play" aria-hidden="true">▶</span>
            <span class="vg-video-copy"><b>${C.expertVideos.featured.title}</b>
              <span>“${C.expertVideos.featured.quote}”</span><span>${C.expertVideos.featured.reviewer} · Video review</span></span>
        </button>
        <button type="button" class="vg-expert-sound" data-vg-expert-sound
          aria-label="Turn sound on" aria-pressed="false">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>
          <span>Sound off</span></button>
      </div>
    </div></section>`;

    const detailsHTML = `<section class="pdp-section pdp-tint" aria-labelledby="vg-details-title"><div class="c vg-details-grid">
      <div><span class="pdp-eyebrow">Product Details</span><h2 id="vg-details-title">Everything you need <em>to know.</em></h2>
        <div class="vg-details-accordion">
          ${faqHTML([
            { q:'Why VoltaGo MAX?', a:C.heroFeatures.join('. ') + '.', source:C.source },
            { q:"What's in the Box?", a:state.selectedBundle ? state.selectedBundle.contents + '.' : 'VoltaGo MAX and free protective carry case.', source:C.source },
            { q:'Materials and Construction', a:C.details.materials, source:C.source },
            { q:'Safety & Certifications', a:'Volta states the 99Wh capacity is suitable for TSA/FAA carry-on travel and lists Qi2/WPC, CE, FCC and RoHS for the product, along with ISO 9001/14001 manufacturing standards. Built-in protection includes thermal management, overcharge and short-circuit protection.', source:C.source },
            { q:'Shipping & customs', a:C.offer.shippingNote, source:C.source },
            { q:'Warranty coverage', a:`${C.offer.warranty} ${C.offer.completeKitWarranty}`, source:C.source },
            { q:'Directions for Use', a:'Plug into a USB-C charger for a 1.5-hour quick recharge. Connect devices to USB-C1/C2/C3, USB-A or place a Qi2-compatible device on the magnetic pad. Pass-through charging is supported.', source:C.source },
            { q:'Benefits', a:'140W USB-C PD 3.1 laptop charging, 223W combined output, 15W Qi2 magnetic wireless charging, charge up to 5 devices at once, live LCD power display.', source:C.source }
          ])}
        </div></div>
      <aside class="vg-safety"><span class="pdp-eyebrow">Certified. Safe. Reliable.</span>
        <h3>Built with industry-leading safety standards.</h3>
        <div class="vg-safety-grid">${C.details.safety.map(([title,text]) =>
          `<div>${icon('shield')}<b>${title}</b><span>${text}</span></div>`).join('')}</div>
      </aside>
    </div></section>`;

    const faqHTMLBlock = `<section class="pdp-section" aria-labelledby="vg-faq-title"><div class="c vg-faq-grid">
      <div><span class="pdp-eyebrow">FAQs</span><h2 id="vg-faq-title">Frequently Asked <em>Questions.</em></h2>
        <p>Everything you need to know about VoltaGo MAX.</p></div>
      <div class="vg-faq-cols">${VOLTAGO_FAQS.slice(0,6).map(f =>
        `<details><summary>${f.q}<span class="plus" aria-hidden="true"></span></summary><div class="ans"><p>${f.a}</p></div></details>`).join('')}</div>
      <div class="vg-faq-cols">${VOLTAGO_FAQS.slice(6).map(f =>
        `<details><summary>${f.q}<span class="plus" aria-hidden="true"></span></summary><div class="ans"><p>${f.a}</p></div></details>`).join('')}</div>
    </div></section>`;

    /* ---------- mount ---------- */
    const heroHost = document.getElementById('pdp-hero');
    heroHost.outerHTML = heroHTML;
    const existingCrumb = document.querySelector('.vg-hero')?.previousElementSibling;
    if(existingCrumb && existingCrumb.classList.contains('crumb')) existingCrumb.remove();
    const blocks = [trustHTML, campaignHTML, benefitsHTML, performanceHTML,
      '<div class="e-current vg-current" aria-hidden="true"></div>',
      technologyHTML, portsHTML, comparisonHTML, specsHTML, guideHTML, expertHTML,
      customersHTML, detailsHTML, faqHTMLBlock];
    host.innerHTML = blocks.map(h => h.startsWith('<section')
      ? h.replace('<section ', '<section data-pdp-reveal ') : h).join('');

    const closing = document.getElementById('pdp-closing');
    closing.innerHTML = `<div class="c">${VoltaComponents.campaignBanner('product')}</div>`;

    /* Remove the static testimonial/FAQ markup so testimonials.js binds to the
       single carousel instance inside the charcoal glass reviews band. */
    document.querySelector('.tm-section')?.remove();
    const faqBand = document.querySelector('.faq-band'); if(faqBand) faqBand.hidden = true;

    document.getElementById('related').innerHTML = PDPComponents.RelatedProducts(ctx);
    bind(ctx);
    ctx.refreshPrice();
  }

  function bind(ctx){
    const C = VOLTAGO_COMP, p = ctx.product, state = ctx.state;
    const main = document.querySelector('[data-vg-main]');
    const stage = document.querySelector('.vg-stage');
    const thumbs = [...document.querySelectorAll('[data-vg-thumb]')];
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const zoom = document.querySelector('[data-vg-zoom]');
    const explodedView = document.querySelector('[data-vg-exploded-view]');
    const explodedPlaceholder = document.querySelector('[data-vg-exploded-placeholder]');
    const explodedSprite = document.querySelector('[data-vg-exploded-sprite]');
    const explodedArt = document.querySelector('[data-vg-exploded-art]');
    const explodedToggle = document.querySelector('[data-vg-exploded-toggle]');
    const explodedReplay = document.querySelector('[data-vg-exploded-replay]');
    const explodedReplayArt = document.querySelector('[data-vg-exploded-replay-art]');
    const explodedReset = document.querySelector('[data-vg-exploded-reset]');
    const explodedClose = document.querySelector('[data-vg-exploded-close]');
    const explodedStatus = document.querySelector('[data-vg-exploded-status]');
    const explodedHint = document.querySelector('[data-vg-exploded-hint]');
    let lastImageThumb = thumbs.find(t => !t.dataset.vgVideo && !t.dataset.vgExploded);
    let explodedState = 'idle';
    let explodedLoadPromise = null, explodedPlayRequest = 0;

    const loadExplodedFrames = () => {
      if(!explodedSprite) return Promise.resolve(false);
      if(explodedSprite.dataset.ready === 'true') return Promise.resolve(true);
      if(explodedLoadPromise) return explodedLoadPromise;
      explodedLoadPromise = new Promise(resolve => {
        const frames = new Image();
        frames.decoding = 'async';
        frames.onload = () => {
          explodedSprite.style.backgroundImage = 'url("assets/img/voltago/exploded-animation-frames.png")';
          explodedSprite.dataset.ready = 'true';
          if(explodedPlaceholder) explodedPlaceholder.hidden = true;
          resolve(true);
        };
        frames.onerror = () => {
          explodedLoadPromise = null;
          resolve(false);
        };
        frames.src = 'assets/img/voltago/exploded-animation-frames.png';
      });
      return explodedLoadPromise;
    };

    const setGalleryThumb = selected => thumbs.forEach(t => {
      const active = t === selected;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-pressed', String(active));
    });
    const setExplodedControls = () => {
      if(explodedToggle){
        explodedToggle.disabled = explodedState === 'loading';
        explodedToggle.textContent = explodedState === 'playing' ? 'Pause'
          : explodedState === 'loading' ? 'Loading…' : 'Play';
        explodedToggle.setAttribute('aria-label', explodedState === 'playing'
          ? 'Pause exploded-view animation' : explodedState === 'loading'
            ? 'Exploded-view animation loading' : 'Play exploded-view animation');
      }
      if(explodedReplay){
        explodedReplay.disabled = explodedState === 'loading';
      }
      if(explodedHint) explodedHint.textContent = explodedState === 'playing'
        ? 'Tap to replay' : explodedState === 'loading' ? 'Loading animation…' : 'Tap to play';
      if(explodedArt) explodedArt.setAttribute('aria-label',
        explodedState === 'playing' ? 'Replay the VoltaGo MAX exploded-view animation'
          : 'Play the VoltaGo MAX exploded-view animation');
    };
    const resetExploded = (announce = true) => {
      if(!explodedSprite) return;
      explodedPlayRequest++;
      explodedSprite.classList.remove('is-playing','is-paused','is-reduced-end');
      explodedSprite.style.backgroundPosition = '';
      explodedState = 'idle';
      setExplodedControls();
      if(explodedStatus) explodedStatus.textContent = announce
        ? 'Animation reset. VoltaGo MAX is assembled.'
        : 'Ready to play the exploded-view animation.';
    };
    const playExploded = async () => {
      if(!explodedSprite || !explodedView || explodedView.hidden) return;
      const request = ++explodedPlayRequest;
      explodedState = 'loading';
      setExplodedControls();
      if(explodedStatus) explodedStatus.textContent = 'Preparing the exploded-view animation.';
      const ready = await loadExplodedFrames();
      if(request !== explodedPlayRequest || explodedView.hidden) return;
      if(!ready){
        explodedState = 'idle';
        setExplodedControls();
        if(explodedStatus) explodedStatus.textContent = 'The animation could not load. Please try again.';
        return;
      }
      explodedSprite.classList.remove('is-paused','is-reduced-end','is-playing');
      explodedSprite.style.backgroundPosition = '';
      if(reduce){
        explodedSprite.style.backgroundPosition = '100% 0';
        explodedSprite.classList.add('is-reduced-end');
        explodedState = 'complete';
        if(explodedStatus) explodedStatus.textContent = 'Exploded view shown. Animation is reduced by your motion preference.';
      } else {
        /* Restart the CSS step sequence at its assembled first frame. */
        void explodedSprite.offsetWidth;
        explodedSprite.classList.add('is-playing');
        explodedState = 'playing';
        if(explodedStatus) explodedStatus.textContent = 'Exploded-view animation playing.';
      }
      setExplodedControls();
    };
    const closeExploded = (focusThumb = true) => {
      if(!explodedView || explodedView.hidden) return;
      resetExploded(false);
      explodedView.hidden = true;
      stage?.classList.remove('is-exploded-active');
      if(main) main.hidden = false;
      if(zoom) zoom.hidden = false;
      if(lastImageThumb){
        setGalleryThumb(lastImageThumb);
        const isCampaign = lastImageThumb.dataset.vgCampaign === 'true';
        main?.classList.toggle('is-campaign', isCampaign);
        if(stage) stage.classList.toggle('is-product-view', lastImageThumb.dataset.src === IMG.voltago);
      }
      if(focusThumb && lastImageThumb) lastImageThumb.focus();
    };

    thumbs.forEach(btn => btn.addEventListener('click', () => {
      if(btn.dataset.vgVideo){ ctx.openVideo && ctx.openVideo(btn); return; }
      if(btn.dataset.vgExploded === 'true'){
        if(!explodedView) return;
        lastImageThumb = lastImageThumb || thumbs[0];
        setGalleryThumb(btn);
        main.hidden = true;
        if(zoom) zoom.hidden = true;
        explodedView.hidden = false;
        stage?.classList.add('is-exploded-active');
        resetExploded(false);
        playExploded();
        return;
      }
      lastImageThumb = btn;
      setGalleryThumb(btn);
      if(explodedView && !explodedView.hidden) closeExploded(false);
      main.classList.add('is-changing');
      const isCampaign = btn.dataset.vgCampaign === 'true';
      setTimeout(() => {
        main.src = btn.dataset.src;
        main.alt = btn.dataset.alt || p.title;
        main.classList.toggle('is-campaign', isCampaign);
        /* Qi2 light sweep belongs to the main product view only */
        if(stage) stage.classList.toggle('is-product-view', btn.dataset.src === IMG.voltago);
        requestAnimationFrame(() => main.classList.remove('is-changing'));
      }, reduce ? 0 : 110);
    }));
    explodedReplay?.addEventListener('click', playExploded);
    explodedReplayArt?.addEventListener('click', playExploded);
    explodedToggle?.addEventListener('click', () => {
      if(explodedState === 'playing'){
        explodedSprite.classList.add('is-paused');
        explodedState = 'paused';
        if(explodedStatus) explodedStatus.textContent = 'Exploded-view animation paused.';
      } else if(explodedState === 'paused'){
        explodedSprite.classList.remove('is-paused');
        explodedState = 'playing';
        if(explodedStatus) explodedStatus.textContent = 'Exploded-view animation resumed.';
      } else playExploded();
      setExplodedControls();
    });
    explodedReset?.addEventListener('click', () => resetExploded());
    explodedClose?.addEventListener('click', () => closeExploded());
    const zoomBtn = document.querySelector('[data-vg-zoom]');
    zoomBtn?.addEventListener('click', () => ctx.openZoom && ctx.openZoom(main.src, zoomBtn));

    /* Pointer-driven metallic reflection on the hero product image.
       CSS custom properties only — no animation loop, desktop hover only. */
    if(stage && !reduce && window.matchMedia('(hover:hover)').matches){
      stage.addEventListener('pointermove', e => {
        const r = stage.getBoundingClientRect();
        stage.style.setProperty('--vg-px', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
        stage.style.setProperty('--vg-py', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
      });
    }

    /* Inline previews: only one may play at a time, and never while the
       full-video modal is open. Both are silent by default. */
    const preview = document.querySelector('[data-vg-preview]');
    const expertVideo = document.querySelector('[data-vg-expert-video]');
    const expertFrame = document.querySelector('[data-vg-expert]');
    const expertSound = document.querySelector('[data-vg-expert-sound]');
    const expertMedia = C.expertVideos.featured;
    let previewVisible = false, expertVisible = false, expertSoundEnabled = false;
    const pauseInlinePreviews = except => {
      [preview, expertVideo].forEach(v => { if(v && v !== except && !v.paused) v.pause(); });
    };

    /* Looping silent product demo preview beneath the hero */
    const previewPlay = () => {
      if(!preview || reduce || document.hidden || document.body.classList.contains('pdp-lightbox-open')
        || document.body.classList.contains('hd-demo-open')) return;
      pauseInlinePreviews(preview);
      preview.play().catch(() => preview.classList.add('is-blocked'));
    };
    if(preview && 'IntersectionObserver' in window){
      new IntersectionObserver(entries => {
        previewVisible = entries[0].isIntersecting;
        if(previewVisible) previewPlay(); else preview.pause();
      }, { threshold:0.25 }).observe(preview);
    }

    /* Featured expert review: muted looping preview that only loads and plays
       while this section is on screen. Source is set lazily so the autoplay
       attribute cannot start it before it is visible. */
    const expertPlay = () => {
      if(!expertVideo || reduce || document.hidden || document.body.classList.contains('pdp-lightbox-open')
        || document.body.classList.contains('hd-demo-open')) return;
      pauseInlinePreviews(expertVideo);
      if(!expertVideo.getAttribute('src')) expertVideo.src = expertMedia.src;
      expertVideo.muted = !expertSoundEnabled;
      expertVideo.play().catch(() => {}); /* poster stays visible if autoplay is blocked */
    };
    const expertPause = () => { if(expertVideo && !expertVideo.paused) expertVideo.pause(); };
    if(expertVideo && expertFrame){
      if('IntersectionObserver' in window){
        new IntersectionObserver(entries => {
          expertVisible = entries[0].isIntersecting;
          if(expertVisible) expertPlay(); else expertPause();
        }, { threshold:0.25 }).observe(expertFrame);
      } else {
        expertVisible = true;
        expertPlay();
      }
    }
    /* Product guide cards have their own hover/tap preview lifecycle. Keep
       this separate from the Expert Review and Customer Feedback players. */
    const guideCards = [...document.querySelectorAll('[data-vg-guide-card]')];
    const guideCanHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const guideVisible = new WeakMap(guideCards.map(card => [card, true]));
    const guideMedia = new Map([
      ['featured', C.guideVideos.featured],
      ...C.guideVideos.supporting.map((video,i) => ['supporting-' + i, video])
    ]);
    let activeGuideCard = null, guideModalOpen = false;

    const guideVideo = card => card.querySelector('[data-vg-guide-video]');
    const guideToggle = card => card.querySelector('[data-vg-guide-toggle]');
    const guideTitle = card => card.querySelector('.vg-video-copy b')?.textContent || 'product guide';
    const setGuideToggle = (card, playing) => {
      const button = guideToggle(card);
      if(!button) return;
      button.setAttribute('aria-pressed', String(playing));
      button.setAttribute('aria-label', card.hasAttribute('data-preview-blocked')
        ? `Preview could not start automatically. Activate to try again: ${guideTitle(card)}`
        : `${playing ? 'Pause' : 'Play'} preview of ${guideTitle(card)}`);
      const icon = button.querySelector('span');
      if(icon) icon.textContent = playing ? '❚❚' : '▶';
    };
    const stopGuidePreview = card => {
      const video = guideVideo(card);
      if(!video) return;
      if(!video.paused) video.pause();
      if(video.readyState > 0){
        try{ video.currentTime = 0; } catch {}
      }
      card.classList.remove('is-previewing');
      card.removeAttribute('data-preview-blocked');
      if(activeGuideCard === card) activeGuideCard = null;
      setGuideToggle(card, false);
    };
    const stopAllGuidePreviews = except => {
      guideCards.forEach(card => { if(card !== except) stopGuidePreview(card); });
    };
    const updateGuidePreviewState = card => {
      const video = guideVideo(card);
      const playing = activeGuideCard === card && video && !video.paused && !video.ended;
      card.classList.toggle('is-previewing', Boolean(playing));
      setGuideToggle(card, Boolean(playing));
    };
    const startGuidePreview = (card, manual = false) => {
      const video = guideVideo(card);
      if(!video || document.hidden || guideModalOpen || !guideVisible.get(card)
        || document.body.classList.contains('hd-demo-open')
        || document.body.classList.contains('pdp-lightbox-open')
        || (reduce && !manual)) return;
      if(activeGuideCard === card && !video.paused) return;

      stopAllGuidePreviews(card);
      activeGuideCard = card;
      card.removeAttribute('data-preview-blocked');
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      if(!video.getAttribute('src')){
        const src = video.dataset.src;
        if(!src) return;
        video.src = src;
        video.load();
      }
      try{
        const playback = video.play();
        if(playback && typeof playback.catch === 'function'){
          playback.catch(() => {
            if(activeGuideCard === card){
              stopGuidePreview(card);
              card.setAttribute('data-preview-blocked', '');
              setGuideToggle(card, false);
            }
          });
        }
      } catch {
        stopGuidePreview(card);
        card.setAttribute('data-preview-blocked', '');
        setGuideToggle(card, false);
      }
    };
    const openGuideModal = (card, opener) => {
      const media = guideMedia.get(card.dataset.guideKey);
      if(!media || !ctx.openMedia) return;
      stopAllGuidePreviews();
      ctx.openMedia({
        src:media.src, poster:media.poster,
        title:media.title || p.title + ' product guide'
      }, opener);
    };

    guideCards.forEach(card => {
      const video = guideVideo(card);
      const previewButton = guideToggle(card);
      const openButton = card.querySelector('[data-vg-guide-open]');
      if(!video || !previewButton) return;

      ['playing','pause','ended'].forEach(type =>
        video.addEventListener(type, () => updateGuidePreviewState(card)));
      video.addEventListener('error', () => stopGuidePreview(card));
      previewButton.addEventListener('click', event => {
        event.stopPropagation();
        if(activeGuideCard === card && !video.paused) stopGuidePreview(card);
        else startGuidePreview(card, true);
      });
      openButton?.addEventListener('click', event => {
        event.stopPropagation();
        openGuideModal(card, openButton);
      });
      card.addEventListener('click', event => {
        if(event.target.closest('button')) return;
        openGuideModal(card, openButton);
      });
      if(guideCanHover){
        card.addEventListener('pointerenter', event => {
          if(event.pointerType !== 'touch' && !reduce) startGuidePreview(card);
        });
        card.addEventListener('pointerleave', event => {
          if(event.pointerType !== 'touch') stopGuidePreview(card);
        });
      }
      setGuideToggle(card, false);
    });

    if(guideCards.length && 'IntersectionObserver' in window){
      const guideObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          const card = entry.target;
          const visible = entry.isIntersecting && entry.intersectionRatio > 0;
          guideVisible.set(card, visible);
          if(!visible) stopGuidePreview(card);
          else if(guideCanHover && !reduce && card.matches(':hover')) startGuidePreview(card);
        });
      }, { threshold:0.01 });
      guideCards.forEach(card => guideObserver.observe(card));
    } else if(guideCards.length){
      const checkGuideVisibility = () => guideCards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const visible = rect.bottom > 0 && rect.top < window.innerHeight;
        guideVisible.set(card, visible);
        if(!visible) stopGuidePreview(card);
        else if(guideCanHover && !reduce && card.matches(':hover')) startGuidePreview(card);
      });
      window.addEventListener('scroll', checkGuideVisibility, { passive:true });
      window.addEventListener('resize', checkGuideVisibility);
      checkGuideVisibility();
    }
    document.addEventListener('visibilitychange', () => {
      if(document.hidden) stopAllGuidePreviews();
      else if(guideCanHover && !reduce){
        guideCards.forEach(card => { if(card.matches(':hover')) startGuidePreview(card); });
      }
    });
    if(expertSound && expertVideo){
      expertSound.addEventListener('click', () => {
        expertSoundEnabled = !expertSoundEnabled;
        expertVideo.muted = !expertSoundEnabled;
        expertSound.setAttribute('aria-pressed', String(expertSoundEnabled));
        expertSound.setAttribute('aria-label', expertSoundEnabled ? 'Turn sound off' : 'Turn sound on');
        expertSound.querySelector('span').textContent = expertSoundEnabled ? 'Sound on' : 'Sound off';
        if(expertSoundEnabled){
          if(!expertVideo.getAttribute('src')) expertVideo.src = expertMedia.src;
          expertVideo.play().catch(() => {}); /* user gesture permits playback */
        }
      });
    }
    document.addEventListener('visibilitychange', () => {
      if(document.hidden){ expertPause(); }
      else if(expertVisible) expertPlay();
    });

    ctx.onModalOpen = () => {
      guideModalOpen = true;
      stopAllGuidePreviews();
      if(preview) preview.pause();
      expertPause();
      if(explodedSprite && explodedState === 'playing'){
        explodedSprite.classList.add('is-paused');
        explodedState = 'paused';
        setExplodedControls();
      }
    };
    ctx.onModalClose = () => {
      guideModalOpen = false;
      if(previewVisible) previewPlay();
      if(expertVisible) expertPlay();
    };
    document.querySelectorAll('[data-vg-demo]').forEach(b => b.addEventListener('click', () => {
      if(ctx.openMedia) ctx.openMedia({ src:C.demoVideo.src, poster:C.demoVideo.poster, title:p.title + ' demonstration' }, b);
      else ctx.openVideo && ctx.openVideo(b);
    }));
    document.querySelectorAll('[data-vg-play]').forEach(btn => btn.addEventListener('click', () => {
      const media = btn.dataset.vgPlay === 'guide' ? C.guideVideos.featured
        : btn.dataset.vgPlay === 'expert' ? C.expertVideos.featured : C.demoVideo;
      if(ctx.openMedia) ctx.openMedia({ src:media.src, poster:media.poster, title:media.title || p.title + ' demonstration' }, btn);
    }));
    document.querySelectorAll('[data-vg-coming-soon]').forEach(btn =>
      btn.addEventListener('click', () => typeof toast === 'function' && toast('Customer video coming soon.')));

    /* Power distribution: hover/focus/click a connection to surface its output.
       Native buttons give keyboard and touch parity; arrow keys move between ports. */
    const portList = document.querySelector('.vg-port-list');
    const portsMedia = document.querySelector('[data-vg-ports-media]');
    const portBadge = document.querySelector('[data-vg-port-badge]');
    if(portList && portsMedia && portBadge){
      const portBtns = [...portList.querySelectorAll('[data-vg-port]')];
      const rows = C.ports.rows;
      let selectedPort = -1;
      const setPort = i => {
        portBtns.forEach((b,k) => {
          const active = k === i;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        portsMedia.classList.toggle('is-port-active', i >= 0);
        if(i >= 0){ const [name,watts] = rows[i]; portBadge.textContent = `${name} · ${watts}`; }
      };
      portBtns.forEach((b,i) => {
        b.addEventListener('click', () => { selectedPort = i; setPort(i); });
        b.addEventListener('mouseenter', () => setPort(i));
        b.addEventListener('focus', () => setPort(i));
        b.addEventListener('keydown', e => {
          const step = (e.key === 'ArrowDown' || e.key === 'ArrowRight') ? 1
            : (e.key === 'ArrowUp' || e.key === 'ArrowLeft') ? -1 : 0;
          if(step){ e.preventDefault(); portBtns[(i + step + portBtns.length) % portBtns.length].focus(); }
        });
      });
      portList.addEventListener('mouseleave', () => setPort(selectedPort));
      portList.addEventListener('focusout', e => { if(!portList.contains(e.relatedTarget)) setPort(selectedPort); });
    }

    const selectBundle = id => {
      state.selectedBundle = C.bundles.find(b => b.id === id) || C.bundles[0];
      state.selectedBundleId = state.selectedBundle.id;
      document.querySelectorAll('[data-vg-bundle]').forEach(el => {
        const active = el.dataset.vgBundle === id;
        el.classList.toggle('is-selected', active);
        el.setAttribute('aria-checked', String(active));
        el.tabIndex = active ? 0 : -1;
      });
      const priceHost = document.querySelector('.vg-pricing');
      if(priceHost){
        const b = state.selectedBundle;
        const html = `<b>${money({ amount:b.price, currency:C.pricing.currency })}</b>` +
          (b.was ? `<s>${money({ amount:b.was, currency:C.pricing.currency })}</s>` : '') +
          (b.save ? `<span>Save ${money({ amount:b.save, currency:C.pricing.currency })}</span>` : '');
        /* Short crossfade on the price itself; the reserved height avoids layout shift */
        if(!reduce && priceHost.innerHTML !== html){
          priceHost.classList.add('is-updating');
          setTimeout(() => { priceHost.innerHTML = html; priceHost.classList.remove('is-updating'); }, 120);
        } else priceHost.innerHTML = html;
      }
      ctx.refreshPrice();
    };
    const bundlesHost = document.querySelector('.vg-bundles');
    bundlesHost.addEventListener('click', e => {
      const b = e.target.closest('[data-vg-bundle]'); if(b) selectBundle(b.dataset.vgBundle);
    });
    bundlesHost.addEventListener('keydown', e => {
      const b = e.target.closest('[data-vg-bundle]'); if(!b) return;
      const idx = C.bundles.findIndex(x => x.id === state.selectedBundle.id);
      if(e.key === 'ArrowRight' || e.key === 'ArrowDown'){ e.preventDefault(); const n = C.bundles[(idx+1)%C.bundles.length]; selectBundle(n.id); bundlesHost.querySelector('[data-vg-bundle="'+n.id+'"]').focus(); }
      if(e.key === 'ArrowLeft' || e.key === 'ArrowUp'){ e.preventDefault(); const n = C.bundles[(idx+C.bundles.length-1)%C.bundles.length]; selectBundle(n.id); bundlesHost.querySelector('[data-vg-bundle="'+n.id+'"]').focus(); }
    });

    document.querySelectorAll('[data-vg-qty]').forEach(b => b.addEventListener('click', () => {
      state.qty = Math.max(1, Math.min(99, state.qty + Number(b.dataset.vgQty)));
      document.querySelector('[data-vg-qty-value]').textContent = state.qty;
      ctx.refreshPrice();
    }));

    const addBtn = document.querySelector('[data-vg-add]');
    if(addBtn){
      ctx.registerAddButton(addBtn);
      addBtn.addEventListener('click', () => ctx.addToCart());
    }

    /* Align Watch Product Demo frame vertically with the bundle selection area */
    const demoStrip = document.querySelector('[data-vg-demo]');
    const bundlesBlock = document.querySelector('.vg-bundles');
    const galleryStage = document.querySelector('.vg-stage');
    const alignDemoWithBundles = () => {
      if(!demoStrip || !bundlesBlock || !galleryStage) return;
      if(window.innerWidth <= 1023){
        demoStrip.style.removeProperty('height');
        demoStrip.style.removeProperty('margin-top');
        return;
      }
      const b = bundlesBlock.getBoundingClientRect();
      const t = galleryStage.getBoundingClientRect();
      demoStrip.style.height = Math.round(b.height) + 'px';
      demoStrip.style.marginTop = Math.max(12, Math.round(b.top - t.bottom)) + 'px';
    };
    alignDemoWithBundles();
    requestAnimationFrame(() => requestAnimationFrame(alignDemoWithBundles));
    if(document.fonts && document.fonts.ready) document.fonts.ready.then(alignDemoWithBundles);
    if('ResizeObserver' in window){
      const purchase = document.querySelector('.vg-purchase');
      if(purchase) new ResizeObserver(alignDemoWithBundles).observe(purchase);
      if(bundlesBlock) new ResizeObserver(alignDemoWithBundles).observe(bundlesBlock);
    }
    window.addEventListener('resize', alignDemoWithBundles);
    window.addEventListener('load', alignDemoWithBundles);

    /* ---------- shared electric motion layer ----------
       Reuses the homepage reveal pattern (about.js / setup.css), electric.css
       keyframes and DS 2.0 easing. One observer reveals content once; a second
       observer toggles is-in-view so continuous CSS motion never runs offscreen. */
    const revealTargets = document.querySelectorAll('[data-pdp-reveal]');
    const motionTargets = [...revealTargets];
    if(stage) motionTargets.push(stage);
    const currentLine = document.querySelector('.vg-current');
    if(currentLine) motionTargets.push(currentLine);

    /* Progressive annotation / specification reveals, grouped and capped so
       the page never animates every text element. */
    const revealGroups = [
      ['.vg-spec-list','.vg-spec-row'],
      ['.vg-ports-grid','.vg-port-list li'],
      ['.vg-tech-grid','.vg-tech-panel'],
      ['.vg-perf-grid','.vg-estimate']
    ];
    revealTargets.forEach(section => revealGroups.forEach(([scope,items]) => {
      if(!section.querySelector(scope)) return;
      [...section.querySelectorAll(items)].forEach((el,i) => {
        el.classList.add('vg-reveal-item');
        el.style.setProperty('--vg-reveal-delay', Math.min(i,6) * 55 + 'ms');
      });
    }));

    if(reduce || !('IntersectionObserver' in window)){
      revealTargets.forEach(el => el.classList.add('is-visible'));
      motionTargets.forEach(el => el.classList.add('is-in-view'));
    } else {
      const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if(entry.isIntersecting){
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold:0.08, rootMargin:'0px 0px -24px 0px' });
      revealTargets.forEach(el => revealObserver.observe(el));

      const motionObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => entry.target.classList.toggle('is-in-view', entry.isIntersecting));
      }, { threshold:0 });
      motionTargets.forEach(el => motionObserver.observe(el));
    }
  }

  return { init };
})();
