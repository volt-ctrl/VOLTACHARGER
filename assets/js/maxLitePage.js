/* ============================================================
   VOLTA — Volta MAX Lite product page
   A cable-specific editorial layout using the shared PDP cart,
   gallery, variant and sticky-purchase components.
   ============================================================ */
const MaxLitePage = (() => {
  const arrow = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  function init(ctx){
    const p = ctx.product;
    const heroImage = (typeof HERO_IMAGES !== 'undefined' && HERO_IMAGES[p.id]) || p.image;
    ctx.gallery = [heroImage, ...(p.gallery || []).slice(1)];

    const hero = document.getElementById('pdp-hero');
    hero.innerHTML = `<section class="ml-hero" aria-labelledby="ml-title">
      <div class="ml-hero__copy">
        <p class="ml-eyebrow"><span></span> VOLTA MAX LITE · MAGNETIC CABLE</p>
        <h1 id="ml-title">One cable.<br>Two devices.<br><em>Both charging.</em></h1>
        <p class="ml-hero__lead">Leave the right tip in each device. When it’s time to charge, the magnetic connection simply snaps into place.</p>
        <ul class="ml-hero__checks">
          <li><span aria-hidden="true">✓</span> Charge two devices at once with the dual head</li>
          <li><span aria-hidden="true">✓</span> USB-C, Lightning and Micro USB tips in every set</li>
          <li><span aria-hidden="true">✓</span> Choose the connector style that suits your setup</li>
        </ul>
        <a class="ml-button" href="#ml-purchase">Choose your version ${arrow}</a>
        <p class="ml-hero__note">Magnetic tips stay in your devices between charges.</p>
      </div>
      <div class="ml-hero__visual">
        ${PDPComponents.ProductGallery(ctx)}
        <div class="ml-gallery-note"><b>Three tips. One cable.</b><span>Ready for the devices you use every day.</span></div>
      </div>
    </section>`;

    PDPComponents.bindGallery(hero, ctx);

    const gallery = ctx.gallery;
    const sections = document.getElementById('pdp-sections');
    sections.innerHTML = `<nav class="ml-jump" aria-label="On this page">
        <a href="#ml-snap">How it works</a><a href="#ml-versions">Choose a version</a>
        <a href="#ml-tips">Connector tips</a><a href="#faq-title">Questions</a>
      </nav>
      <section class="ml-proof" aria-label="Volta MAX Lite key features">
        <div><b>100W</b><span>dual-head combined output</span></div>
        <div><b>240W</b><span>single-head power delivery</span></div>
        <div><b>3 tips</b><span>USB-C, Lightning, Micro USB</span></div>
      </section>
      <section class="ml-snap" id="ml-snap" aria-labelledby="ml-snap-title">
        <div class="ml-wrap">
          <div class="ml-section-heading">
            <p class="ml-eyebrow ml-eyebrow--light"><span></span> One small connection</p>
            <h2 id="ml-snap-title">Snap. Charge. <em>Done.</em></h2>
            <p>Keep the magnetic tips in your devices, then connect the cable when you need power.</p>
          </div>
          <div class="ml-snap-grid">
            <article class="ml-snap-card">
              <img src="${gallery[1] || p.image}" alt="Volta MAX Lite dual-head cable for charging two devices" loading="lazy" decoding="async">
              <div><span>01 · DUAL HEAD</span><h3>Two devices, one cable.</h3><p>The dual-head version charges two devices at once with up to 100W combined output.</p></div>
            </article>
            <article class="ml-snap-card">
              <img src="${gallery[2] || p.image}" alt="Volta MAX Lite cable with its single 90-degree elbow connector" loading="lazy" decoding="async">
              <div><span>02 · PICK YOUR STYLE</span><h3>Straight or angled.</h3><p>Choose a dual head, a single straight connector or a single 90° elbow.</p></div>
            </article>
            <article class="ml-snap-card ml-snap-card--tip">
              <img src="${gallery[3] || p.image}" alt="USB-C magnetic tip for the Volta MAX Lite cable" loading="lazy" decoding="async">
              <div><span>03 · TIPS INCLUDED</span><h3>The right tip, ready.</h3><p>Each set includes USB-C, Lightning and Micro USB magnetic tips.</p></div>
            </article>
          </div>
        </div>
      </section>
      <section class="ml-story" aria-labelledby="ml-story-title">
        <div class="ml-story__media"><img src="${gallery[0]}" alt="Volta MAX Lite magnetic cable with interchangeable device tips" loading="lazy" decoding="async"></div>
        <div class="ml-story__copy">
          <p class="ml-eyebrow"><span></span> Less plugging in and out</p>
          <h2 id="ml-story-title">Keep the tip.<br><em>Give your port a rest.</em></h2>
          <p>Leave a magnetic tip fitted in each device. The cable connects at the tip, so everyday charging takes less plugging and unplugging.</p>
          <a class="ml-text-link" href="#ml-tips">See the three connector tips ${arrow}</a>
        </div>
      </section>
      <section class="ml-versions" id="ml-versions" aria-labelledby="ml-versions-title">
        <div class="ml-wrap">
          <div class="ml-section-heading ml-section-heading--light">
            <p class="ml-eyebrow"><span></span> Made for the way you charge</p>
            <h2 id="ml-versions-title">Three unique versions.<br><em>One easy connection.</em></h2>
            <p>Pick the cable style that fits your devices. You can change your selection in the order panel above.</p>
          </div>
          <div class="ml-version-grid">
            <article class="ml-version-card">
              <img src="${gallery[1] || p.image}" alt="Volta MAX Lite dual-head cable" loading="lazy" decoding="async">
              <div><span>DUAL HEAD</span><h3>Charge two devices</h3><p>Up to 100W combined output · 80g</p></div>
            </article>
            <article class="ml-version-card">
              <img src="${gallery[0]}" alt="Volta MAX Lite single straight cable and magnetic tips" loading="lazy" decoding="async">
              <div><span>SINGLE STRAIGHT</span><h3>One device, full speed</h3><p>Up to 240W · 480Mbps data · 46g</p></div>
            </article>
            <article class="ml-version-card">
              <img src="${gallery[2] || p.image}" alt="Volta MAX Lite single cable with a 90-degree elbow connector" loading="lazy" decoding="async">
              <div><span>SINGLE 90° ELBOW</span><h3>A different angle</h3><p>A single-device cable with a 90° elbow connector.</p></div>
            </article>
          </div>
        </div>
      </section>
      <section class="ml-tips" id="ml-tips" aria-labelledby="ml-tips-title">
        <div class="ml-wrap">
          <div class="ml-section-heading">
            <p class="ml-eyebrow"><span></span> Your devices, covered</p>
            <h2 id="ml-tips-title">USB-C, Lightning<br>and Micro USB.</h2>
            <p>Every set comes with three magnetic tips, so you can keep the connectors you need close to your devices.</p>
          </div>
          <div class="ml-tip-grid">
            <article><img src="${gallery[3] || p.image}" alt="USB-C tip for Volta MAX Lite" loading="lazy" decoding="async"><h3>USB-C</h3><p>For compatible USB-C devices.</p></article>
            <article><img src="${gallery[4] || p.image}" alt="Lightning tip for Volta MAX Lite" loading="lazy" decoding="async"><h3>Lightning</h3><p>For compatible Lightning devices.</p></article>
            <article><img src="${gallery[5] || p.image}" alt="Micro USB tip for Volta MAX Lite" loading="lazy" decoding="async"><h3>Micro USB</h3><p>For compatible Micro USB devices.</p></article>
          </div>
        </div>
      </section>
      <section class="ml-orange" aria-label="Designed to reduce everyday port wear">
        <div class="ml-wrap">
          <p class="ml-eyebrow ml-eyebrow--light"><span></span> A better everyday charging habit</p>
          <h2>Connect at the tip.<br><em>Not at the port.</em></h2>
          <p>Keep the magnetic tip in your device and let the cable snap on when it’s time to charge.</p>
          <a href="#ml-purchase">Find your MAX Lite setup ${arrow}</a>
        </div>
      </section>
      <section class="ml-spec-band" aria-label="Volta MAX Lite key specifications">
        <div class="ml-wrap">
          <div><b>100W</b><span>dual-head combined</span></div>
          <div><b>240W</b><span>single-head output</span></div>
          <div><b>480Mbps</b><span>single straight data</span></div>
          <div><b>80g</b><span>dual-head cable</span></div>
        </div>
      </section>
      <section class="ml-final" aria-labelledby="ml-final-title">
        <div class="ml-wrap ml-final__inner">
          <div><p class="ml-eyebrow"><span></span> Your desk, bag and bedside</p>
            <h2 id="ml-final-title">Choose your cable.<br><em>Keep charging simple.</em></h2>
            <p>Choose a single set or pick the 3-set offer for your everyday charging spots.</p>
          </div>
          <a class="ml-button" href="#ml-purchase">Choose your setup ${arrow}</a>
        </div>
      </section>`;

    const purchase = `<div class="ml-buy-card" id="ml-purchase">
      <div class="ml-buy-card__head"><div><p class="ml-eyebrow"><span></span> Your MAX Lite setup</p>
        <h2>Choose your version.</h2></div>
        <div class="ml-price"><span data-pdp-price>${VoltaComponents.priceHTML(p, ctx.priceOverride())}</span>
          <span class="ml-discount" data-pdp-discount ${ctx.discountText() ? '' : 'hidden'}>${ctx.discountText()}</span></div>
      </div>
      ${PDPComponents.ProductVariantSelector(ctx)}
      ${PDPComponents.ProductPurchasePanel(ctx)}
    </div>`;
    hero.insertAdjacentHTML('beforeend', purchase);
    hero.querySelectorAll('[data-pdp-add], [data-sticky-add]').forEach(btn => {
      if(btn.querySelector('[data-add-label]')) return;
      const svg = btn.querySelector('svg');
      const label = btn.textContent.trim();
      btn.innerHTML = (svg ? svg.outerHTML : '') + '<span data-add-label>' + label + '</span>';
    });
    PDPComponents.bindVariants(hero, ctx);
    PDPComponents.bindPurchase(hero, ctx);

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
    ctx.refreshPrice();
  }

  return { init };
})();
