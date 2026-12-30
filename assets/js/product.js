/* ============================================================
   VOLTA — PDP controller
   Composes reusable PDPComponents. Other products follow their
   category archetype; VoltaGo MAX follows the supplied six-page
   PDF structure translated into Volta's design system.
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {

  const id = new URLSearchParams(location.search).get('id') || 'max-lite';
  const p = productBy(id) || PRODUCTS[0];
  const archetype = PRODUCT_PAGE_ARCHETYPES[p.category] || PRODUCT_PAGE_ARCHETYPES['magnetic-cables'];
  const isVoltaGo = p.id === 'voltago';
  const C = VoltaComponents;
  const pkgCurrency = (productBy('voltago') || {}).price.currency;
  const vData = isVoltaGo && typeof VOLTAGO_DATA !== 'undefined' ? VOLTAGO_DATA : null;

  if(isVoltaGo) document.body.classList.add('pdp-pdf');
  if(p.id === 'max-lite') document.body.classList.add('pdp-max-lite');

  /* initial verified default selections (first available option) */
  const opts = {};
  if(p.options){
    Object.keys(p.options).forEach(k => {
      const first = (p.options[k] || []).find(v => !(v && typeof v === 'object' && v.soldOut));
      opts[k] = first ? (typeof first === 'object' ? first.label : first) : '';
    });
  }
  const state = {
    opts,
    selectedPackage: isVoltaGo && typeof VOLTAGO_PACKAGES !== 'undefined' ? VOLTAGO_PACKAGES[0] : null,
    qty: 1,
    adding: false
  };

  document.title = p.title + ' — VOLTA';
  document.getElementById('crumb-product').textContent = p.title;

  const priceOverride = () => {
    if(isVoltaGo && state.selectedPackage){
      return { amount:state.selectedPackage.price, currency:pkgCurrency,
        was:state.selectedPackage.was, source:'Live store' };
    }
    if(p.options && p.options.pack){
      const chosen = p.options.pack.find(x => x.label === state.opts.pack) || p.options.pack[0];
      return { amount:chosen.price, currency:p.price.currency, was:chosen.was, source:p.price.source };
    }
    return null;
  };
  const currentPrice = () => VoltaComponents.price(p, priceOverride()) || p.price;
  const discountText = () => {
    if(isVoltaGo && state.selectedPackage && state.selectedPackage.save){
      return 'Save ' + money({ amount:state.selectedPackage.save, currency:pkgCurrency });
    }
    const pct = VoltaComponents.discountPercent(p, priceOverride());
    return pct ? pct + '% Off' : '';
  };
  const purchaseOpts = () => ctx.getPurchaseOpts
    ? ctx.getPurchaseOpts()
    : VoltaComponents.purchaseOptions(p, { opts:state.opts, selectedPackage:state.selectedPackage });

  const addButtons = [];
  const ctx = {
    product:p, productData:vData, archetype, state, priceOverride, currentPrice, discountText,
    gallery: vData ? vData.gallery : null,
    heroBenefits: vData ? vData.heroBenefits : null,
    keySpecs: vData ? vData.keySpecs : null,
    relatedOverride: vData ? vData.relatedIds : null,
    tabMap: (vData && vData.tabsVideo && vData.tabsVideo.tabs) ? vData.tabsVideo.tabs.map(x => x[1]) : null,
    galleryOverlay: vData ? {
      benefits:[['140W','Laptop speed'],['223W','Combined output'],['15W Qi2','Magnetic wireless']],
      action:{ type:'video', label:'Watch product demo' }
    } : null,
    registerAddButton(btn){ addButtons.push(btn); }
  };

  ctx.refreshPrice = () => {
    document.querySelectorAll('[data-pdp-price]').forEach(el => {
      el.textContent = VoltaComponents.priceHTML(p, priceOverride());
    });
    const d = discountText();
    document.querySelectorAll('[data-pdp-discount]').forEach(el => {
      el.textContent = d;
      el.hidden = !d;
    });
    const line = document.querySelector('[data-pdp-line-total]');
    if(line){
      const total = currentPrice().amount * state.qty;
      line.textContent = state.qty > 1
        ? state.qty + ' × ' + VoltaComponents.priceHTML(p, priceOverride()) + ' = ' +
          money({ amount:total, currency:currentPrice().currency })
        : '';
      line.hidden = state.qty <= 1;
    }
    const sticky = document.querySelector('[data-sticky-price]');
    if(sticky) sticky.textContent = VoltaComponents.priceHTML(p, priceOverride());
  };

  const FIRST_ADD_DELAY = 120;
  const ADD_LOCK = 1400;
  ctx.addToCart = () => {
    if(state.adding) return;
    state.adding = true;
    addButtons.forEach(b => { b.disabled = true; b.classList.add('is-adding'); });
    addToCart(p.id, purchaseOpts(), state.qty, ctx.currentPrice());
    setTimeout(() => {
      state.adding = false;
      addButtons.forEach(b => {
        b.disabled = false;
        b.classList.remove('is-adding');
        b.classList.add('is-added');
        const label = b.querySelector('[data-add-label]');
        if(label){ b.dataset.prevLabel = label.textContent; label.textContent = 'Added'; }
      });
    }, FIRST_ADD_DELAY);
    setTimeout(() => {
      addButtons.forEach(b => {
        b.classList.remove('is-added');
        const label = b.querySelector('[data-add-label]');
        if(label && b.dataset.prevLabel){ label.textContent = b.dataset.prevLabel; delete b.dataset.prevLabel; }
      });
    }, FIRST_ADD_DELAY + ADD_LOCK);
  };

  /* Volta MAX Lite uses the cable-specific editorial layout while keeping
     shared product selection, cart, gallery and sticky-buy interactions. */
  if(p.id === 'max-lite' && typeof MaxLitePage !== 'undefined'){
    MaxLitePage.init(ctx);
    return;
  }

  /* VoltaGo MAX master composition: uses the same controller, cart,
     lightbox and sticky bar via the shared ctx. */
  if(isVoltaGo && typeof VoltaGoPage !== 'undefined'){
    VoltaGoPage.init(ctx);
    const overlays = document.getElementById('pdp-overlays');
    overlays.innerHTML = PDPComponents.GalleryOverlays() + PDPComponents.MobileStickyPurchaseBar(ctx);
    PDPComponents.bindLightbox(overlays, ctx);
    PDPComponents.bindSticky(overlays, ctx);
    return;
  }

  /* ---------- hero: gallery + information + variants + purchase ---------- */
  const hero = document.getElementById('pdp-hero');
  hero.innerHTML = PDPComponents.ProductGallery(ctx) + PDPComponents.ProductGalleryOverlay(ctx) +
    `<div class="pdp-buy-panel">
      ${PDPComponents.ProductInformation(ctx)}
      ${isVoltaGo ? `<div class="pdp-package-summary" id="p-package-summary" hidden>
        <div><span class="meta">Selected package</span><b id="p-package-name"></b></div>
        <a href="#choose-package" class="linkbtn">Change package</a>
      </div>` : ''}
      ${PDPComponents.ProductVariantSelector(ctx)}
      ${PDPComponents.ProductPurchasePanel(ctx)}
    </div>`;
  PDPComponents.bindGallery(hero, ctx);
  PDPComponents.bindGalleryOverlay(hero, ctx);
  PDPComponents.bindVariants(hero, ctx);
  PDPComponents.bindPurchase(hero, ctx);

  /* ---------- section builders (shared, data-driven) ---------- */
  const section = (cls, eyebrow, heading, body, extraAttrs) =>
    `<section class="pdp-section ${cls}" ${extraAttrs || ''}>
      <div class="c"><div class="pdp-head"><span class="pdp-eyebrow">${eyebrow}</span><h2>${heading}</h2></div>
      ${body}</div></section>`;

  const builders = {
    packages: () => {
      if(!(isVoltaGo && typeof VOLTAGO_PACKAGES !== 'undefined')) return '';
      return `<section class="pdp-section pdp-tint" id="choose-package" aria-labelledby="package-title">
        <div class="c">
          <div class="pdp-head"><span class="pdp-eyebrow">How it comes</span>
            <h2 id="package-title">Choose Your VoltaGo MAX Package</h2>
            <p class="lead">Every package includes a free carry-on case. Select the setup that fits how you charge.</p>
          </div>
          <div class="pdp-packages" id="package-grid" role="radiogroup" aria-label="VoltaGo MAX packages">` +
          VOLTAGO_PACKAGES.map((pkg,i) => `
            <div class="pdp-package${vData && vData.recommendedBundleId === pkg.id ? ' is-recommended' : ''}"
              role="radio" tabindex="${i === 0 ? 0 : -1}" aria-checked="${i === 0}" data-pkg="${pkg.id}">
              <div class="pdp-pkg-top"><span class="pdp-pkg-radio" aria-hidden="true"></span>
                ${pkg.badge ? '<span class="pdp-pkg-badge">' + pkg.badge + '</span>' : ''}</div>
              <div class="pdp-pkg-name">${pkg.name}</div>
              <div class="pdp-pkg-price"><b>${money({amount:pkg.price,currency:pkgCurrency})}</b>
                <span class="was">${money({amount:pkg.was,currency:pkgCurrency})}</span></div>
              <span class="pdp-pkg-save">Save ${money({amount:pkg.save,currency:pkgCurrency})}</span>
              <span class="pdp-pkg-ship">${pkg.shipping}</span>
              <div class="pdp-pkg-items">${pkg.items.map(it =>
                '<span class="pdp-pkg-item"><img src="' + it.image + '" alt="" loading="lazy">' + it.name + '</span>').join('')}</div>
              <div class="pdp-pkg-free">${pkg.freeCase ? '+ 1 Free Carry On Case' : ''}</div>
            </div>`).join('') + '</div></div></section>';
    },
    why: () => vData ? `<section class="pdp-section pdp-tint" aria-labelledby="why-title">
      <div class="c"><div class="pdp-head"><span class="pdp-eyebrow">Why VoltaGo MAX</span>
        <h2 id="why-title">Everything you need to <em>stay powered.</em></h2></div>
        ${PDPComponents.ProductFeatureChecklist(ctx, {
          whyPoints:vData.whyPoints, inlineFaq:C.faqItems(p).slice(0,5)
        })}
      </div></section>` : '',
    promo: () => vData ? `<section class="pdp-section pdp-dark pdp-promo-wrap" aria-label="Bundle savings">
      <div class="c">${PDPComponents.ProductPromoBand(ctx, vData.promo)}</div></section>` : '',
    statSplit: () => vData ? `<section class="pdp-section" aria-labelledby="stat-split-title">
      <div class="c"><div id="stat-split-title">${PDPComponents.ProductStatSplit(ctx, vData.statSplit)}</div></div></section>` : '',
    statBand: () => vData ? `<section class="pdp-section pdp-tint" aria-labelledby="stat-band-title">
      <div class="c"><div class="pdp-head"><span class="pdp-eyebrow">${vData.statBand.eyebrow}</span>
        <h2 id="stat-band-title">${vData.statBand.heading}</h2></div>
        ${PDPComponents.ProductStatBand(ctx, vData.statBand)}
      </div></section>` : '',
    tabsVideo: () => vData ? `<section class="pdp-section" aria-labelledby="tabs-title">
      <div class="c"><div class="pdp-head"><span class="pdp-eyebrow">${vData.tabsVideo.eyebrow}</span>
        <h2 id="tabs-title">${vData.tabsVideo.heading}</h2></div>
        ${PDPComponents.ProductTabsAndVideo(ctx, vData.tabsVideo)}
      </div></section>` : '',
    story: () => {
      const hasCards = (p.benefits && p.benefits.length) || (p.specs && p.specs.length);
      if(!(hasCards || isVoltaGo)) return '';
      return `<section class="pdp-section pdp-tint" aria-labelledby="features-title">
        <div class="c"><div class="pdp-head"><span class="pdp-eyebrow">${isVoltaGo ? 'Why VoltaGo MAX' : 'Key details'}</span>
          <h2 id="features-title">${isVoltaGo ? 'Built for the devices that matter.' : 'Designed for everyday charging.'}</h2></div>
          ${PDPComponents.ProductFeatureSection(ctx, { showcase:isVoltaGo ? VOLTAGO_SHOWCASE : null, cardsOnly:true })}
        </div></section>`;
    },
    estimates: () => vData ? `<section class="pdp-section pdp-dark" aria-labelledby="estimates-title">
      <div class="c"><div class="pdp-head"><span class="pdp-eyebrow">Charging performance</span>
        <h2 id="estimates-title">What <em>27,000mAh</em> can do.</h2></div>
        ${PDPComponents.ProductChargingEstimates(ctx, vData)}
      </div></section>` : '',
    specs: () => {
      const specs = PDPComponents.ProductFeatureSection(ctx, { specsOnly:true });
      if(!specs) return '';
      return `<section class="pdp-section" id="specs" aria-labelledby="specs-title">
        <div class="c"><div class="pdp-head"><span class="pdp-eyebrow">Details</span><h2 id="specs-title">Product specifications.</h2></div>
          ${vData && vData.keySpecs ? `<div class="pdp-spec-strip">${vData.keySpecs.map(([k,v]) =>
            `<div><span>${k}</span><b>${v}</b></div>`).join('')}</div>` : ''}
          ${specs}
          <p class="meta" style="margin-top:16px">Specifications are taken from the referenced Volta sources. Availability is confirmed at checkout.</p>
        </div></section>`;
    },
    inBox: () => {
      const box = VoltaComponents.boxContents(p, state.selectedPackage);
      if(!box || !box.length) return '';
      return `<section class="pdp-section pdp-tint" aria-labelledby="box-title" id="p-box-section">
        <div class="c"><div class="pdp-head"><span class="pdp-eyebrow">In the box</span><h2 id="box-title">What's included.</h2></div>
          <ul class="pdp-box-list" id="p-box">${box.map(x => '<li>' + x + '</li>').join('')}</ul>
        </div></section>`;
    },
    guide: () => (isVoltaGo && typeof VOLTAGO_GUIDE !== 'undefined')
      ? `<section class="pdp-section" id="getting-started" aria-labelledby="guide-title">
        <div class="c"><div class="pdp-head"><span class="pdp-eyebrow">First time here</span>
          <h2 id="guide-title">Getting Started With Your VoltaGo MAX</h2></div>
          <div class="pdp-steps" id="guide-grid">${VOLTAGO_GUIDE.map(([title,text],i) =>
            `<article class="pdp-step"><span class="step-num">0${i+1}</span><h3>${title}</h3><p>${text}</p></article>`).join('')}</div>
        </div></section>` : '',
    comparison: () => vData ? `<section class="pdp-section pdp-tint" aria-labelledby="comparison-title">
      <div class="c"><div class="pdp-head"><span class="pdp-eyebrow">The difference</span>
        <h2 id="comparison-title">VoltaGo MAX vs a <em>standard power bank.</em></h2></div>
        ${PDPComponents.ProductComparison(ctx, vData)}
      </div></section>` : '',
    editorial: () => vData ? `<section class="pdp-section pdp-dark" aria-label="Travel ready">
      <div class="c">${PDPComponents.ProductEditorialBanner(ctx, vData.editorial)}</div></section>` : '',
    backers: () => vData ? `<section class="pdp-section" aria-label="Volta community">
      <div class="c">${PDPComponents.ProductBackerQuote(ctx, vData.backers)}</div></section>` : '',
    trust: () => vData ? `<section class="pdp-section pdp-tint" aria-labelledby="trust-title">
      <div class="c"><div class="pdp-head"><span class="pdp-eyebrow">Peace of mind</span>
        <h2 id="trust-title">Backed by <em>Volta.</em></h2></div>
        ${PDPComponents.ProductTrust(ctx, vData)}
      </div></section>` : '',
    demo: () => {
      const media = VoltaComponents.mediaFor(p);
      const still = (p.gallery && p.gallery[1]) || p.image;
      return `<section class="pdp-section pdp-tint" aria-labelledby="demo-title">
        <div class="c"><div class="pdp-head"><span class="pdp-eyebrow">See it in detail</span><h2 id="demo-title">Product demonstration.</h2></div>
          <div class="pdp-demo">
            <div class="pdp-demo-media">${media.demoVideo
              ? `<video src="${media.demoVideo.src}" poster="${media.demoVideo.poster}" controls muted playsinline preload="none" aria-label="${p.title} demonstration"></video>`
              : `<img src="${still}" alt="${p.title} in detail" loading="lazy">`}</div>
            <div class="pdp-demo-copy"><h3>${media.demoVideo ? 'See it in action.' : 'Product demonstration.'}</h3>
              <p>${media.demoVideo ? 'Watch how ' + p.title + ' works in everyday use.' : 'Product demonstration video placeholder — no verified video is available for this item yet. Explore the gallery above for detailed views.'}</p>
              ${media.demoVideo ? '' : '<p class="meta">All imagery shown is from the verified Volta product assets.</p>'}
            </div>
          </div>
        </div></section>`;
    },
    payment: () => typeof PDP_PAYMENT_METHODS !== 'undefined'
      ? `<section class="pdp-section pdp-tint2" aria-labelledby="payment-title">
        <div class="c pdp-payment"><div><span class="pdp-eyebrow">Payment</span><h2 id="payment-title">Secure ways to pay.</h2>
          <p class="meta">Checkout is completed securely on voltacharger.com.</p></div>
          <ul class="pdp-payments">${PDP_PAYMENT_METHODS.map(m => '<li>' + m + '</li>').join('')}</ul>
        </div></section>` : '',
    detailedReviews: () => vData ? `<section class="pdp-section" aria-labelledby="reviews-title">
      <div class="c" id="reviews-title">${PDPComponents.ProductDetailedReviews(ctx, {
        reviews:typeof REVIEWS !== 'undefined' ? REVIEWS : [],
        moreUrl:STORE + '/products/voltago-max-powerbank'
      })}</div></section>` : '',
    closing: () => vData ? `<section class="pdp-section pdp-dark" aria-labelledby="closing-title">
      <div class="c pdp-closing"><div><span class="pdp-eyebrow">Ready when you are</span>
        <h2 id="closing-title">Charge your world with <em>VoltaGo MAX.</em></h2></div>
        <a class="pdp-promo-cta" href="#choose-package">Choose your bundle <span aria-hidden="true">→</span></a>
      </div></section>` : ''
  };

  /* VoltaGo MAX follows the six-page reference structure; other products
     keep their category archetype sequence. */
  const sectionOrder = isVoltaGo && vData
    ? ['packages','why','promo','statSplit','statBand','tabsVideo','story','estimates',
       'comparison','editorial','backers','trust','specs','inBox','guide','demo','payment']
    : archetype.sections;
  const ordered = [...new Set(sectionOrder)];
  const host = document.getElementById('pdp-sections');
  host.innerHTML = ordered.map(name => builders[name] ? builders[name]() : '').join('');
  const reviewsHost = document.getElementById('pdp-detailed-reviews');
  if(reviewsHost) reviewsHost.innerHTML = isVoltaGo ? builders.detailedReviews() : '';
  const closingHost = document.getElementById('pdp-closing');
  if(closingHost) closingHost.innerHTML = isVoltaGo ? builders.closing() : '';

  /* package selection behaviour (VoltaGo only) */
  if(isVoltaGo && state.selectedPackage){
    const pkgGrid = document.getElementById('package-grid');
    const pkgSummary = document.getElementById('p-package-summary');
    const pkgName = document.getElementById('p-package-name');
    const selectPackage = pkgId => {
      state.selectedPackage = VOLTAGO_PACKAGES.find(x => x.id === pkgId) || VOLTAGO_PACKAGES[0];
      pkgGrid.querySelectorAll('.pdp-package').forEach(el => {
        const active = el.dataset.pkg === state.selectedPackage.id;
        el.setAttribute('aria-checked', String(active));
        el.tabIndex = active ? 0 : -1;
      });
      pkgSummary.hidden = false;
      pkgName.textContent = state.selectedPackage.name + ' · ' + state.selectedPackage.shipping;
      const box = document.getElementById('p-box');
      if(box){
        const items = VoltaComponents.boxContents(p, state.selectedPackage);
        box.innerHTML = items.map(x => '<li>' + x + '</li>').join('');
      }
      ctx.refreshPrice();
    };
    pkgGrid.addEventListener('click', e => {
      const card = e.target.closest('.pdp-package');
      if(card) selectPackage(card.dataset.pkg);
    });
    pkgGrid.addEventListener('keydown', e => {
      const card = e.target.closest('.pdp-package');
      if(!card) return;
      const idx = VOLTAGO_PACKAGES.indexOf(state.selectedPackage);
      if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); selectPackage(card.dataset.pkg); }
      if(e.key === 'ArrowRight' || e.key === 'ArrowDown'){
        e.preventDefault(); const next = VOLTAGO_PACKAGES[(idx + 1) % VOLTAGO_PACKAGES.length];
        selectPackage(next.id); pkgGrid.querySelector('[data-pkg="' + next.id + '"]').focus();
      }
      if(e.key === 'ArrowLeft' || e.key === 'ArrowUp'){
        e.preventDefault(); const prev = VOLTAGO_PACKAGES[(idx + VOLTAGO_PACKAGES.length - 1) % VOLTAGO_PACKAGES.length];
        selectPackage(prev.id); pkgGrid.querySelector('[data-pkg="' + prev.id + '"]').focus();
      }
    });
    selectPackage(VOLTAGO_PACKAGES[0].id);
  }

  PDPComponents.bindTabsAndVideo(host, ctx);

  /* reviews summary, FAQ (light two-column for VoltaGo), related */
  document.getElementById('p-reviews-summary').innerHTML = PDPComponents.ProductReviews(ctx);
  const accordion = document.getElementById('accordion');
  if(isVoltaGo) accordion.classList.remove('faq'); /* light two-column treatment, no dark glass */
  accordion.innerHTML = isVoltaGo
    ? PDPComponents.ProductTwoColumnFAQ(ctx, C.faqItems(p))
    : PDPComponents.ProductFAQ(ctx);
  document.getElementById('related').innerHTML = PDPComponents.RelatedProducts(ctx);

  /* overlays + mobile sticky purchase bar */
  const overlays = document.getElementById('pdp-overlays');
  overlays.innerHTML = PDPComponents.GalleryOverlays() + PDPComponents.MobileStickyPurchaseBar(ctx);
  PDPComponents.bindLightbox(overlays, ctx);
  PDPComponents.bindSticky(overlays, ctx);

  hero.querySelectorAll('[data-pdp-add], [data-sticky-add]').forEach(btn => {
    if(!btn.querySelector('[data-add-label]') && btn.textContent.trim() !== ''){
      const svg = btn.querySelector('svg');
      const label = btn.textContent.trim();
      btn.innerHTML = (svg ? svg.outerHTML : '') + '<span data-add-label>' + label + '</span>';
    }
  });
  ctx.refreshPrice();
});
