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
      console:'<rect x="2" y="7" width="20" height="10" rx="4"/><path d="M7 12h4M9 10v4M16 11h.01M18 13h.01"/>',
      earbuds:'<circle cx="8" cy="10" r="3"/><circle cx="16" cy="10" r="3"/><path d="M8 13v7M16 13v7"/>'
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
      'assets/img/voltago/qi2-indicator.webp',
      'assets/img/voltago/dark-lcd.webp',
      'assets/img/voltago/travel-pocket.webp',
      'assets/img/needs/voltago-in-use-optimized.webp'
    ];

    /* ---------- HERO ---------- */
    const thumbs = [
      { src:IMG.voltago, label:'VoltaGo MAX product view' },
      { poster:'assets/video/voltago-1304418.jpg', video:true, label:'Play product demonstration' },
      { src:C.holiday.image, label:'Holiday offer bundle' },
      { src:'assets/img/voltago/qi2-indicator.webp', label:'Qi2 magnetic charging' },
      { src:'assets/img/voltago/dark-lcd.webp', label:'Live power display' },
      { src:'assets/img/voltago/travel-pocket.webp', label:'Travel ready' }
    ].map((t,i) => `<button type="button" class="vg-thumb${i === 0 ? ' is-active' : ''}"
        data-vg-thumb="${i}" ${t.src ? `data-src="${t.src}"` : ''} ${t.video ? 'data-vg-video="true"' : ''}
        aria-pressed="${i === 0}" aria-label="${t.label}">
        <img src="${t.poster || t.src}" alt="" loading="lazy" decoding="async">
        ${t.video ? '<span class="vg-thumb__play" aria-hidden="true">▶</span>' : ''}
      </button>`).join('');

    const heroHTML = `<div class="c">
      <nav class="crumb" aria-label="Breadcrumb"><a href="index.html">Home</a><span>/</span><a href="collection.html">Shop</a><span>/</span><span>${C.title}</span></nav>
      <div class="vg-hero">
        <div class="vg-gallery">
          <div class="vg-thumb-rail" role="group" aria-label="Product gallery">${thumbs}</div>
          <div class="vg-gallery-main">
            <div class="vg-stage" data-vg-stage>
              <img class="vg-main-img" data-vg-main src="${IMG.voltago}" alt="${C.title}" width="1200" height="1200" decoding="async">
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
          <div class="vg-rating-line"><span class="vg-stars" aria-label="${C.rating} out of 5 stars">${stars(C.rating)}</span>
            <b>${C.rating} (${C.reviewCount.toLocaleString('en-US')} reviews)</b><span class="vg-sep" aria-hidden="true">|</span>
            <span>${C.customerCount} customers</span></div>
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
        </div>
      </div>
    </div>`;

    /* ---------- TRUST STRIP ---------- */
    const trustHTML = `<div class="vg-trust-strip"><div class="c vg-trust-grid">${C.trust.map(([ic,title,sub]) =>
      `<div class="vg-trust-item">${icon(ic)}<div><b>${title}</b><span>${sub}</span></div></div>`).join('')}</div></div>`;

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
      <div class="vg-benefits-grid">${C.benefits.map(([title,text],i) => `
        <article class="vg-benefit-card"><span class="vg-benefit-num">0${i+1}</span>
          <h3>${title}</h3><p>${text}</p></article>`).join('')}</div>
    </div></section>`;

    const performanceHTML = `<section class="pdp-section pdp-tint" aria-labelledby="vg-perf-title"><div class="c vg-perf-grid">
      <div class="vg-perf-copy"><span class="pdp-eyebrow">Real Performance</span>
        <h2 id="vg-perf-title">How much can the <em>VoltaGo MAX</em> charge?</h2>
        <p>A 27,000mAh battery keeps your essentials powered for longer — from a laptop workday to days of phone, console and earbuds use.</p>
        <p class="meta">Published charging estimates; actual results vary by device and usage.</p></div>
      <div class="vg-estimates">${C.estimates.map(([device,value,ic]) => `
        <div class="vg-estimate">${icon(ic)}<b>${value}</b><span>${device}</span></div>`).join('')}</div>
    </div></section>`;

    const technologyHTML = `<section class="pdp-section" aria-labelledby="vg-tech-title"><div class="c">
      <div class="vg-head"><span class="pdp-eyebrow">Key Technology</span><h2 id="vg-tech-title">Engineered for <em>effortless power.</em></h2></div>
      <div class="vg-tech-grid">
        <article class="vg-tech-lead"><div class="vg-tech-lead__media"><img src="${C.technology.lead.image}" alt="${C.technology.lead.title}" loading="lazy" decoding="async"><span class="vg-charging-current" aria-hidden="true"></span></div>
          <div class="vg-tech-lead__copy"><h3>${C.technology.lead.title}</h3><p>${C.technology.lead.text}</p></div></article>
        <div class="vg-tech-panels">${C.technology.panels.map(([title,text],i) => `
          <article class="vg-tech-panel"><span class="vg-tech-num">0${i+1}</span><div><h3>${title}</h3><p>${text}</p></div></article>`).join('')}</div>
      </div>
    </div></section>`;

    const portsHTML = `<section class="pdp-section pdp-tint" aria-labelledby="vg-ports-title"><div class="c vg-ports-grid">
      <div class="vg-ports-media"><img src="${C.ports.image}" alt="${C.ports.alt}" loading="lazy" decoding="async">
        <span class="vg-ports-annot">Total output up to 223W</span></div>
      <div class="vg-ports-copy"><span class="pdp-eyebrow">Power Distribution</span>
        <h2 id="vg-ports-title">A port for <em>every device.</em></h2>
        <p>Smart power distribution adapts output across five connections while keeping up to 140W for your laptop.</p>
        <ul class="vg-port-list">${C.ports.rows.map(([port,w,desc]) =>
          `<li><b>${port}</b><span>${w}</span><em>${desc}</em></li>`).join('')}</ul>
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
      </table></div>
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
          <h2 id="vg-reviews-title">Loved by <em>350,000+ users.</em></h2>
          <p>Verified rating and real customer feedback from the Volta store.</p></div>
        <div class="vg-reviews-stats">
          <div class="vg-review-score"><b>${C.reviews.rating.toFixed(1)}</b>
            <span class="vg-stars" aria-label="${C.reviews.rating} out of 5 stars">${stars(C.reviews.rating)}</span>
            <span>${C.reviews.count.toLocaleString('en-US')} verified reviews</span></div>
          <div class="vg-distribution">${C.reviews.distribution.map(([star,pct]) =>
            `<div><span>${star} ★</span><div class="vg-bar"><i style="width:${typeof pct === 'number' ? pct : 1}%"></i></div><b>${typeof pct === 'number' ? pct + '%' : pct}</b></div>`).join('')}</div>
          <figure class="vg-featured-review"><blockquote>“${C.stories.featured.quote}”</blockquote>
            <figcaption><b>${C.stories.featured.author}</b><span>✓ ${C.stories.featured.role}</span></figcaption></figure>
        </div>
        <div class="tm-viewport" id="testimonial-carousel" tabindex="0"
          aria-roledescription="carousel" aria-label="Customer testimonials">
          <div class="tm-track" id="testimonial-track"></div>
        </div>
        <div class="tm-controls">
          <button class="tm-arrow" data-dir="-1" aria-label="Previous testimonial">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" width="18" height="18" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 12L19 12"/><path d="M11 6C11 6 5 10.42 5 12C5 13.58 11 18 11 18"/></svg>
          </button>
          <div class="tm-dots" id="testimonial-dots" role="group" aria-label="Choose testimonial"></div>
          <button class="tm-arrow" data-dir="1" aria-label="Next testimonial">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" width="18" height="18" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18.5 12L5 12"/><path d="M13 6l6 6-6 6"/></svg>
          </button>
        </div>
      </div>
    </section>`;

    /* 6. Product guide videos + 7. Expert review videos — distinct libraries */
    const guideHTML = `<section class="pdp-section" aria-labelledby="vg-guide-title"><div class="c">
      <div class="vg-video-head"><span class="pdp-eyebrow">Product Guides</span>
        <h2 id="vg-guide-title">${C.guideVideos.heading}</h2><p>${C.guideVideos.sub}</p></div>
      <div class="vg-guide-layout">
        <button type="button" class="vg-video-featured" data-vg-play="guide" aria-label="Play ${C.guideVideos.featured.title}">
          <img src="${C.guideVideos.featured.poster}" alt="${C.guideVideos.featured.title}" loading="lazy" decoding="async">
          <span class="vg-video-scrim" aria-hidden="true"></span><span class="vg-video-play" aria-hidden="true">▶</span>
          <span class="vg-video-copy"><b>${C.guideVideos.featured.title}</b><span>${C.guideVideos.featured.desc}</span></span>
        </button>
        <div class="vg-guide-support">${C.guideVideos.supporting.map(v => `
          <button type="button" class="vg-video-small" data-vg-play="demo" aria-label="Play ${v.title}">
            <img src="${v.poster}" alt="${v.title}" loading="lazy" decoding="async">
            <span class="vg-video-scrim" aria-hidden="true"></span><span class="vg-video-play" aria-hidden="true">▶</span>
            <span class="vg-video-copy"><b>${v.title}</b><span>${v.desc}${v.duration ? ' · ' + v.duration : ''}</span></span>
          </button>`).join('')}</div>
      </div>
    </div></section>`;

    const expertHTML = `<section class="pdp-section pdp-tint" aria-labelledby="vg-expert-title"><div class="c">
      <div class="vg-video-head"><span class="pdp-eyebrow">Independent Reviews</span>
        <h2 id="vg-expert-title">${C.expertVideos.heading}</h2><p>${C.expertVideos.sub}</p></div>
      <button type="button" class="vg-expert-featured" data-vg-play="expert"
        aria-label="Play ${C.expertVideos.featured.title} by ${C.expertVideos.featured.reviewer}">
        <img src="${C.expertVideos.featured.poster}" alt="${C.expertVideos.featured.title}" loading="lazy" decoding="async">
        <span class="vg-video-scrim" aria-hidden="true"></span><span class="vg-video-play" aria-hidden="true">▶</span>
        <span class="vg-video-copy"><b>${C.expertVideos.featured.title}</b><span>${C.expertVideos.featured.reviewer} · Video review</span></span>
      </button>
    </div></section>`;

    const detailsHTML = `<section class="pdp-section pdp-tint" aria-labelledby="vg-details-title"><div class="c vg-details-grid">
      <div><span class="pdp-eyebrow">Product Details</span><h2 id="vg-details-title">Everything you need <em>to know.</em></h2>
        <div class="vg-details-accordion">
          ${faqHTML([
            { q:'Why VoltaGo MAX?', a:C.heroFeatures.join('. ') + '.', source:C.source },
            { q:"What's in the Box?", a:state.selectedBundle ? state.selectedBundle.contents + '. Every bundle includes a free carry-on case.' : 'VoltaGo MAX and carry-on case.', source:C.source },
            { q:'Materials and Construction', a:C.details.materials, source:C.source },
            { q:'Safety & Certifications', a:'TSA-approved 99Wh carry-on capacity, Qi2-certified 15W magnetic pad, overcharge protection, temperature regulation and short-circuit protection.', source:C.source },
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
    const thumbs = [...document.querySelectorAll('[data-vg-thumb]')];
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    thumbs.forEach(btn => btn.addEventListener('click', () => {
      if(btn.dataset.vgVideo){ ctx.openVideo && ctx.openVideo(); return; }
      thumbs.forEach(t => { const active = t === btn; t.classList.toggle('is-active', active); t.setAttribute('aria-pressed', String(active)); });
      main.classList.add('is-changing');
      setTimeout(() => {
        main.src = btn.dataset.src;
        main.alt = p.title;
        requestAnimationFrame(() => main.classList.remove('is-changing'));
      }, reduce ? 0 : 110);
    }));
    document.querySelector('[data-vg-zoom]')?.addEventListener('click', () => ctx.openZoom && ctx.openZoom(main.src));

    /* Looping silent product demo preview beneath the hero */
    const preview = document.querySelector('[data-vg-preview]');
    let previewVisible = false;
    const previewPlay = () => {
      if(!preview || reduce || document.body.classList.contains('pdp-lightbox-open')) return;
      preview.play().catch(() => preview.classList.add('is-blocked'));
    };
    if(preview && 'IntersectionObserver' in window){
      new IntersectionObserver(entries => {
        previewVisible = entries[0].isIntersecting;
        if(previewVisible) previewPlay(); else preview.pause();
      }, { threshold:0.25 }).observe(preview);
    }
    ctx.onModalOpen = () => { if(preview) preview.pause(); };
    ctx.onModalClose = () => { if(previewVisible) previewPlay(); };
    document.querySelectorAll('[data-vg-demo]').forEach(b => b.addEventListener('click', () => {
      if(ctx.openMedia) ctx.openMedia({ src:C.demoVideo.src, poster:C.demoVideo.poster, title:p.title + ' demonstration' });
      else ctx.openVideo && ctx.openVideo();
    }));
    document.querySelectorAll('[data-vg-play]').forEach(btn => btn.addEventListener('click', () => {
      const media = btn.dataset.vgPlay === 'guide' ? C.guideVideos.featured
        : btn.dataset.vgPlay === 'expert' ? C.expertVideos.featured : C.demoVideo;
      if(ctx.openMedia) ctx.openMedia({ src:media.src, poster:media.poster, title:media.title || p.title + ' demonstration' });
    }));
    document.querySelectorAll('[data-vg-coming-soon]').forEach(btn =>
      btn.addEventListener('click', () => typeof toast === 'function' && toast('Customer video coming soon.')));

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
        priceHost.innerHTML = `<b>${money({ amount:b.price, currency:C.pricing.currency })}</b>` +
          (b.was ? `<s>${money({ amount:b.was, currency:C.pricing.currency })}</s>` : '') +
          (b.save ? `<span>Save ${money({ amount:b.save, currency:C.pricing.currency })}</span>` : '');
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
    const stage = document.querySelector('.vg-stage');
    const alignDemoWithBundles = () => {
      if(!demoStrip || !bundlesBlock || !stage) return;
      if(window.innerWidth <= 1023){
        demoStrip.style.removeProperty('height');
        demoStrip.style.removeProperty('margin-top');
        return;
      }
      const b = bundlesBlock.getBoundingClientRect();
      const t = stage.getBoundingClientRect();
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

    /* Gentle viewport reveals mirroring the homepage motion language */
    const revealTargets = document.querySelectorAll('[data-pdp-reveal]');
    if(reduce || !('IntersectionObserver' in window)){
      revealTargets.forEach(el => el.classList.add('is-visible'));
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
    }
  }

  return { init };
})();
