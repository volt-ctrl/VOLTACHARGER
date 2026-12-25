/* ============================================================
   VOLTA — Special Holiday Offer bundles
   Data-driven from HOLIDAY_BUNDLES in data.js.
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {

  const grid = document.getElementById('ho-grid');
  if(!grid || typeof HOLIDAY_BUNDLES === 'undefined') return;

  const ngn = amount => money({ amount, currency:'NGN' });
  const arrow = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg>';
  const voltagoImg = (typeof HERO_IMAGES !== 'undefined' && HERO_IMAGES['voltago']) || IMG.voltago;
  const cableImg = (typeof HERO_IMAGES !== 'undefined' && HERO_IMAGES['max-cable']) || IMG.max;

  const b = HOLIDAY_BUNDLES.powerBank;
  const t = HOLIDAY_BUNDLES.tripleSet;
  const g = HOLIDAY_BUNDLES.buy2get3;

  grid.innerHTML = `
    <!-- Card 1: featured power bank bundle -->
    <article class="ho-card ho-featured" aria-label="${b.title}">
      <span class="ho-badge">${b.badge}</span>
      <div class="ho-featured-inner">
        <div class="ho-visual">
          <div class="ho-pair">
            <img src="${voltagoImg}" alt="VoltaGo MAX power bank" width="1080" height="1080" loading="lazy">
            <span class="ho-plus" aria-hidden="true">+</span>
            <img src="${cableImg}" alt="Volta MAX Cable" width="1080" height="1080" loading="lazy">
          </div>
        </div>
        <div class="ho-info">
          <h3>${b.title}</h3>
          <label class="ho-option-label" for="ho-sel-1">Choose an option</label>
          <select class="ho-select" id="ho-sel-1" data-bundle="${b.id}">
            ${b.variants.map(v => `<option value="${v}">${v}</option>`).join('')}
          </select>
          <div class="ho-prices">
            <span class="ho-now">${ngn(b.now)}.00</span>
            <span class="ho-was">${ngn(b.was)}.00</span>
          </div>
          <span class="ho-save">You save ${ngn(b.was - b.now)}</span>
          <div class="ho-actions">
            <a class="ho-btn ho-btn-details" href="${b.detailsUrl}">See details</a>
            <a class="ho-btn ho-btn-buy" href="${b.buyUrl}" data-buy="${b.id}">Buy now ${arrow}</a>
          </div>
        </div>
      </div>
      <div class="ho-footlabel" style="margin-top:14px">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8l9-5 9 5v9l-9 5-9-5z"/><path d="M3 8l9 5 9-5M12 13v9"/></svg>
        ${b.categoryLabel}
      </div>
    </article>

    <!-- Card 2: Buy 2, Get 3 -->
    <article class="ho-card ho-middle" aria-label="Volta MAX Cable Buy 2 Get 3">
      <span class="ho-badge soft">${g.badge}</span>
      <div class="ho-cable-demo">
        <div class="ho-cable-group">
          <span class="ho-tag-mini">2x</span>
          <img src="${cableImg}" alt="Two Volta MAX Cables" width="1080" height="1080" loading="lazy">
        </div>
        <span class="ho-middle-plus" aria-hidden="true">+</span>
        <div class="ho-cable-group">
          <span class="ho-tag-free">FREE</span>
          <img src="${cableImg}" alt="Third Volta MAX Cable free" width="1080" height="1080" loading="lazy">
        </div>
      </div>
      <a class="ho-offer-strip" href="${g.detailsUrl}">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="9" width="18" height="12" rx="2"/><path d="M3 13h18M12 9v12M12 9C9 9 7 7 8.5 5.5 10 4 12 7 12 9zm0 0c3 0 5-2 3.5-3.5C14 4 12 7 12 9z"/></svg>
        BUY 2, GET 3
      </a>
    </article>

    <!-- Card 3: three-set cable offer -->
    <article class="ho-card ho-right" aria-label="${t.title}">
      <h3>${t.title}</h3>
      <label class="ho-option-label" for="ho-sel-3">Choose an option</label>
      <select class="ho-select" id="ho-sel-3" data-bundle="${t.id}">
        ${t.variants.map(v => `<option value="${v}">${v}</option>`).join('')}
      </select>
      <div class="ho-prices">
        <span class="ho-now">${ngn(t.now)}.00</span>
        <span class="ho-was">${ngn(t.was)}.00</span>
      </div>
      <span class="ho-save">You save ${ngn(t.was - t.now)}</span>
      <div class="ho-actions">
        <a class="ho-btn ho-btn-details" href="${t.detailsUrl}">See details</a>
        <a class="ho-btn ho-btn-buy" href="${t.buyUrl}" data-buy="${t.id}">Buy now ${arrow}</a>
      </div>
    </article>`;

  const bundlesById = {
    [b.id]:{ productId:'voltago', unit:{ amount:b.now, currency:'NGN', source:'Live store' } },
    [t.id]:{ productId:'max-cable', unit:{ amount:t.now, currency:'NGN', source:'Live store' } }
  };

  grid.addEventListener('click', e => {
    const link = e.target.closest('[data-buy]');
    if(!link) return;
    const id = link.dataset.buy;
    const bundle = bundlesById[id];
    if(!bundle) return;
    const sel = grid.querySelector('select[data-bundle="' + id + '"]');
    const opts = { bundle:id };
    if(sel) opts.option = sel.value;
    addToCart(bundle.productId, opts, 1, bundle.unit);
  });
});
