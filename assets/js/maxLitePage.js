/* ============================================================
   VOLTA — Volta MAX Lite product page
   Editorial cable layout with a dark hero, alternating warm
   sections and the shared PDP gallery, variants, cart and FAQ.
   ============================================================ */
const MaxLitePage = (() => {
  const arrow = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const icons = {
    devices:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="4" width="12" height="15" rx="2"/><rect x="13.5" y="8.5" width="8" height="11.5" rx="2"/><path d="M6.5 15.5h4M16.5 17h2"/></svg>',
    bolt:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2.6 5.7 13h5.1l-1 8.4L18.3 10h-5.4z"/></svg>',
    snap:'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4.5v6.2a7 7 0 0 0 14 0V4.5h-4v6.2a3 3 0 0 1-6 0V4.5z"/><path d="M5 8.5h4M15 8.5h4"/></svg>'
  };

  function init(ctx){
    const p = ctx.product;
    const heroImage = (typeof HERO_IMAGES !== 'undefined' && HERO_IMAGES[p.id]) || p.image;
    ctx.gallery = [heroImage, ...(p.gallery || []).slice(1)];
    document.documentElement.classList.add('ml-scroll');

    /* Dark editorial navigation for the MAX Lite page while keeping the
       shared cart, search and mobile menu controls wired up. */
    const header = document.getElementById('site-header');
    if(header){
      const nav = header.querySelector('.nav');
      if(nav){
        nav.innerHTML = `
          <a class="nav-link" href="#ml-snap">How it works</a>
          <a class="nav-link" href="#ml-versions">Versions</a>
          <a class="nav-link" href="#ml-in-use">In use</a>
          <a class="nav-link" href="#ml-reviews">Reviews</a>
          <a class="nav-link" href="#ml-questions">Questions</a>`;
      }
      const actions = header.querySelector('.hdr-actions');
      if(actions && !actions.querySelector('.ml-nav-cta')){
        actions.insertAdjacentHTML('afterbegin',
          '<a class="ml-nav-cta" href="#ml-purchase">Buy 2, Get 3 <span aria-hidden="true">→</span></a>');
      }
    }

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

    const gallery = ctx.gallery;
    const sections = document.getElementById('pdp-sections');
    const reviews = (typeof REVIEWS !== 'undefined' ? REVIEWS : []).slice(0, 3);
    const reviewsHTML = reviews.length ? `<section class="ml-reviews" id="ml-reviews" aria-labelledby="ml-reviews-title">
        <div class="ml-wrap">
          <div class="ml-section-heading">
            <p class="ml-eyebrow"><span></span> Verified reviews</p>
            <h2 id="ml-reviews-title">Trusted by <em>cable customers.</em></h2>
            <p>Real feedback from verified Volta MAX cable customers.</p>
          </div>
          <div class="ml-review-grid">
            ${reviews.map(r => `<figure class="ml-review-card">
              <div class="ml-review-stars" aria-label="${r.rating} out of 5 stars">${'★'.repeat(r.rating)}</div>
              <blockquote>“${r.text}”</blockquote>
              <figcaption><b>${r.name}</b><span>${r.date} · Verified review</span></figcaption>
            </figure>`).join('')}
          </div>
          <a class="ml-text-link" href="${STORE}/pages/reviews" target="_blank" rel="noopener noreferrer">Read more Volta reviews ${arrow}</a>
        </div>
      </section>` : '';

    sections.innerHTML = `<section class="ml-buy" id="ml-purchase" aria-labelledby="ml-buy-title">
        <div class="ml-wrap">
          <div class="ml-buy-card">
            <div class="ml-buy-card__head">
              <div class="ml-buy-card__title">
                <p class="ml-eyebrow"><span></span> Your MAX Lite setup</p>
                <h2 id="ml-buy-title">Choose your <em>version.</em></h2>
                <p>Pick a single set or the 3-set offer — one for the desk, one for the bag, one for the bedside.</p>
              </div>
              <div class="ml-price-block">
                <span class="ml-price-label">Your price</span>
                <div class="ml-price">
                  <span data-pdp-price>${VoltaComponents.priceHTML(p, ctx.priceOverride())}</span>
                  <span class="ml-discount" data-pdp-discount ${ctx.discountText() ? '' : 'hidden'}>${ctx.discountText()}</span>
                </div>
              </div>
            </div>
            <div class="ml-buy-card__body">
              ${PDPComponents.ProductVariantSelector(ctx)}
              ${PDPComponents.ProductPurchasePanel(ctx)}
            </div>
          </div>
        </div>
      </section>
      <section class="ml-proof" aria-label="Volta MAX Lite key features">
        <div class="ml-wrap ml-proof__grid">
          <div class="ml-proof__intro">
            <p class="ml-eyebrow"><span></span> Why MAX Lite</p>
            <p class="ml-proof__line">One compact cable for the devices you carry every day.</p>
          </div>
          <div class="ml-proof__stat"><b>100W</b><span>dual-head combined output</span></div>
          <div class="ml-proof__stat"><b>240W</b><span>single-head power delivery</span></div>
          <div class="ml-proof__stat"><b>3 tips</b><span>USB-C, Lightning, Micro USB</span></div>
        </div>
      </section>
      <section class="ml-snap" id="ml-snap" aria-labelledby="ml-snap-title">
        <div class="ml-wrap ml-snap__grid">
          <figure class="ml-snap__visual">
            <img src="${gallery[0]}" alt="Volta MAX Lite dual-head magnetic cable with floating magnetic tips" loading="lazy" decoding="async">
          </figure>
          <div class="ml-snap__copy">
            <p class="ml-eyebrow"><span></span> How it works</p>
            <h2 id="ml-snap-title">Snap. Charge. <em>Done.</em></h2>
            <p class="ml-section-lead">Keep a magnetic tip in each device. When you need power, the cable snaps on in a moment — and lets go if it’s pulled.</p>
            <ul class="ml-snap__features">
              <li><span>01</span><div><h3>Two devices, one cable</h3><p>The dual head charges two devices at once with up to 100W combined output.</p></div></li>
              <li><span>02</span><div><h3>Pick your style</h3><p>Choose a dual head, a single straight connector or a single 90° elbow.</p></div></li>
              <li><span>03</span><div><h3>Tips included</h3><p>Each set includes USB-C, Lightning and Micro USB magnetic tips.</p></div></li>
            </ul>
          </div>
        </div>
      </section>
      <section class="ml-story" aria-labelledby="ml-story-title">
        <div class="ml-wrap ml-story__grid">
          <figure class="ml-story__media">
            <img src="${gallery[1] || p.image}" alt="Volta MAX Lite magnetic cable with its connector tips" loading="lazy" decoding="async">
            <figcaption><span>Magnetic by design</span><b>Snap on. Pull free.</b></figcaption>
          </figure>
          <div class="ml-story__copy">
            <p class="ml-eyebrow"><span></span> Less plugging in and out</p>
            <h2 id="ml-story-title">Keep the tip.<br><em>Give your port a rest.</em></h2>
            <p>Leave a magnetic tip fitted in each device. The cable connects at the tip, so everyday charging means less plugging and unplugging — and the cable lets go if it’s pulled.</p>
            <a class="ml-text-link" href="#ml-tips">See the three connector tips ${arrow}</a>
          </div>
        </div>
      </section>
      <section class="ml-in-use" id="ml-in-use" aria-labelledby="ml-in-use-title">
        <div class="ml-wrap">
          <div class="ml-in-use__head">
            <div class="ml-section-heading">
              <p class="ml-eyebrow"><span></span> In use</p>
              <h2 id="ml-in-use-title">Made for the way <em>you charge.</em></h2>
            </div>
            <p class="ml-in-use__lead">From the desk to the bedside table, one magnetic cable keeps your everyday devices topped up without swapping plugs.</p>
          </div>
          <div class="ml-in-use__layout">
            <figure class="ml-in-use__photo">
              <img src="assets/img/about/volta-max-lite.webp" alt="Volta MAX Lite cable connecting a laptop, power bank and phone" loading="lazy" decoding="async">
              <figcaption>Laptop, power bank and phone. One cable.</figcaption>
            </figure>
            <div class="ml-in-use__cards">
              <article><span>01</span><div><h3>At the desk</h3><p>Keep the dual head connected to your laptop and phone for up to 100W combined output.</p></div></article>
              <article><span>02</span><div><h3>By the bed</h3><p>Snap the cable on when it’s time to charge, then release it with a firm pull.</p></div></article>
              <article><span>03</span><div><h3>In the bag</h3><p>Leave a magnetic tip in each device and carry one cable for the essentials.</p></div></article>
            </div>
          </div>
        </div>
      </section>
      <section class="ml-versions" id="ml-versions" aria-labelledby="ml-versions-title">
        <div class="ml-wrap">
          <div class="ml-section-heading">
            <p class="ml-eyebrow"><span></span> Versions</p>
            <h2 id="ml-versions-title">Three unique versions.<br><em>One easy connection.</em></h2>
            <p>Pick the cable style that fits your devices. You can change your selection in the <a href="#ml-purchase">order panel</a> above.</p>
          </div>
          <div class="ml-version-grid">
            <article class="ml-version-card">
              <div class="ml-version-card__media">
                <img src="${gallery[1] || p.image}" alt="Volta MAX Lite dual-head cable" loading="lazy" decoding="async">
                <span class="ml-version-card__tag">Two devices</span>
              </div>
              <div class="ml-version-card__body"><span>DUAL HEAD</span><h3>Charge two devices</h3><p>Up to 100W combined output · 80g</p></div>
            </article>
            <article class="ml-version-card">
              <div class="ml-version-card__media">
                <img src="${gallery[0]}" alt="Volta MAX Lite single straight cable and magnetic tips" loading="lazy" decoding="async">
                <span class="ml-version-card__tag">One device</span>
              </div>
              <div class="ml-version-card__body"><span>SINGLE STRAIGHT</span><h3>One device, full speed</h3><p>Up to 240W · 480Mbps data · 46g</p></div>
            </article>
            <article class="ml-version-card">
              <div class="ml-version-card__media">
                <img src="${gallery[2] || p.image}" alt="Volta MAX Lite single cable with a 90-degree elbow connector" loading="lazy" decoding="async">
                <span class="ml-version-card__tag">Angled</span>
              </div>
              <div class="ml-version-card__body"><span>SINGLE 90° ELBOW</span><h3>A different angle</h3><p>A single-device cable with a 90° elbow connector.</p></div>
            </article>
          </div>
        </div>
      </section>
      <section class="ml-tips" id="ml-tips" aria-labelledby="ml-tips-title">
        <div class="ml-wrap">
          <div class="ml-section-heading">
            <p class="ml-eyebrow"><span></span> Tips included</p>
            <h2 id="ml-tips-title">USB-C, Lightning<br><em>and Micro USB.</em></h2>
            <p>Every set comes with three magnetic tips, plus a USB-A adapter and tip tool, so the connectors you need stay close to your devices.</p>
          </div>
          <div class="ml-tip-grid">
            <article><div class="ml-tip-media"><img src="${gallery[3] || p.image}" alt="USB-C tip for Volta MAX Lite" loading="lazy" decoding="async"></div><h3>USB-C</h3><p>For compatible USB-C devices.</p></article>
            <article><div class="ml-tip-media"><img src="${gallery[4] || p.image}" alt="Lightning tip for Volta MAX Lite" loading="lazy" decoding="async"></div><h3>Lightning</h3><p>For compatible Lightning devices.</p></article>
            <article><div class="ml-tip-media"><img src="${gallery[5] || p.image}" alt="Micro USB tip for Volta MAX Lite" loading="lazy" decoding="async"></div><h3>Micro USB</h3><p>For compatible Micro USB devices.</p></article>
          </div>
        </div>
      </section>
      <section class="ml-orange" aria-label="Designed to reduce everyday port wear">
        <div class="ml-wrap ml-orange__inner">
          <div>
            <p class="ml-eyebrow"><span></span> A better everyday charging habit</p>
            <h2>Connect at the tip.<br><em>Not at the port.</em></h2>
          </div>
          <div class="ml-orange__side">
            <p>Keep the magnetic tip in your device and let the cable snap on when it’s time to charge. The cable lets go if it’s pulled.</p>
            <a href="#ml-purchase">Find your MAX Lite setup ${arrow}</a>
          </div>
        </div>
      </section>
      <section class="ml-spec-band" aria-label="Volta MAX Lite key specifications">
        <div class="ml-wrap ml-spec-band__grid">
          <div><b>100W</b><span>dual-head combined</span></div>
          <div><b>240W</b><span>single-head output</span></div>
          <div><b>480Mbps</b><span>single straight data</span></div>
          <div><b>80g</b><span>dual-head cable</span></div>
        </div>
      </section>
      <section class="ml-final" aria-labelledby="ml-final-title">
        <div class="ml-wrap">
          <div class="ml-final__inner">
            <div>
              <p class="ml-eyebrow"><span></span> Your desk, bag and bedside</p>
              <h2 id="ml-final-title">Choose your cable.<br><em>Keep charging simple.</em></h2>
              <p>Choose a single set or pick the 3-set offer for your everyday charging spots.</p>
            </div>
            <a class="ml-button" href="#ml-purchase">Choose your setup ${arrow}</a>
          </div>
        </div>
      </section>
      ${reviewsHTML}`;

    sections.querySelectorAll('[data-pdp-add]').forEach(btn => {
      if(btn.querySelector('[data-add-label]')) return;
      const svg = btn.querySelector('svg');
      const label = btn.textContent.trim();
      btn.innerHTML = (svg ? svg.outerHTML : '') + '<span data-add-label>' + label + '</span>';
    });
    PDPComponents.bindVariants(sections, ctx);
    PDPComponents.bindPurchase(sections, ctx);

    const overlays = document.getElementById('pdp-overlays');
    overlays.innerHTML = PDPComponents.GalleryOverlays() + PDPComponents.MobileStickyPurchaseBar(ctx);
    PDPComponents.bindLightbox(overlays, ctx);
    PDPComponents.bindSticky(overlays, ctx);

    document.getElementById('p-reviews-summary').innerHTML = '';
    const liteFaqs = [
      { q:'Can one cable charge two devices at once?', a:'Yes. Choose the Dual head version for two devices at once, with up to 100W combined output. The single-head versions connect to one device.', source:'Volta MAX Lite product specifications' },
      { q:'Which connector tips come with a set?', a:'USB-C, Lightning and Micro USB magnetic tips are included in every set.', source:'Volta MAX Lite product specifications' },
      { q:'What is the difference between the three versions?', a:'Choose Dual head for two devices, Single straight for one device, or Single 90° elbow for one device with an angled connector.', source:'Volta MAX Lite product options' },
      { q:'How much power can it deliver?', a:'The Dual head version delivers up to 100W combined. The Single straight version supports up to 240W Power Delivery.', source:'Volta MAX Lite product specifications' },
      { q:'What comes in the box?', a:'Each set includes a magnetic cable, USB-C, Lightning and Micro USB tips, a USB-A adapter and a tip tool.', source:'Volta MAX Lite product details' },
      { q:'How does the magnetic connection help protect my device?', a:'The magnetic tip stays fitted in the port. The cable disconnects with a firm pull, helping reduce repeated plugging and unplugging.', source:'Volta Design System 2.0' }
    ];
    document.getElementById('accordion').innerHTML = PDPComponents.ProductTwoColumnFAQ(ctx, liteFaqs);
    document.getElementById('related').innerHTML = PDPComponents.RelatedProducts(ctx);

    const faqBand = document.querySelector('.faq-band');
    if(faqBand){
      faqBand.id = 'ml-questions';
      const hiddenHead = faqBand.querySelector('.faq-section-head h2');
      if(hiddenHead) hiddenHead.removeAttribute('id');
      const faqHead = faqBand.querySelector('.pdp-faq-two__head h2');
      if(faqHead) faqHead.id = 'faq-title';
    }
    ctx.refreshPrice();
  }

  return { init };
})();
