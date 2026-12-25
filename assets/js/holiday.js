/* ============================================================
   VOLTA — Special Holiday Offer bundles
   Clean editorial tiles inspired by the supplied reference.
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
    <!-- Featured power bank bundle -->
    <article class="ho-card ho-featured" aria-label="${b.title}">
      <div class="ho-tile">
        <span class="ho-pill ho-pill-orange">${b.badge}</span>
        <div class="ho-pair">
          <img src="${voltagoImg}" alt="VoltaGo MAX power bank" width="1080" height="1080" loading="lazy">
          <span class="ho-plus" aria-hidden="true">+</span>
          <img src="${cableImg}" alt="Volta MAX Cable" width="1080" height="1080" loading="lazy">
        </div>
        <div class="ho-tile-foot">
          <span class="ho-kicker">${b.categoryLabel}</span>
          <h3>${b.title}</h3>
        </div>
      </div>
      <div class="ho-detail">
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
          <a class="ho-link" href="${b.detailsUrl}">See details ${arrow}</a>
          <a class="ho-btn" href="${b.buyUrl}" data-buy="${b.id}">Buy now ${arrow}</a>
        </div>
      </div>
    </article>

    <!-- Buy 2, Get 3 cable offer -->
    <article class="ho-card ho-middle" aria-label="Volta MAX Cable Buy 2 Get 3">
      <div class="ho-tile">
        <span class="ho-pill">${g.badge}</span>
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
        <div class="ho-tile-foot">
          <span class="ho-kicker">Cable Offer</span>
          <h3>Volta MAX Cable</h3>
        </div>
      </div>
      <div class="ho-detail">
        <a class="ho-offer-strip" href="${g.detailsUrl}">BUY 2, GET 3 ${arrow}</a>
      </div>
    </article>

    <!-- Three-set cable offer -->
    <article class="ho-card ho-right" aria-label="${t.title}">
      <div class="ho-tile ho-tile-single">
        <span class="ho-pill">3 Sets</span>
        <img src="${cableImg}" alt="Volta MAX Cable, 3 sets" width="1080" height="1080" loading="lazy">
        <div class="ho-tile-foot">
          <span class="ho-kicker">Cable Bundle</span>
          <h3>${t.title}</h3>
        </div>
      </div>
      <div class="ho-detail">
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
          <a class="ho-link" href="${t.detailsUrl}">See details ${arrow}</a>
          <a class="ho-btn" href="${t.buyUrl}" data-buy="${t.id}">Buy now ${arrow}</a>
        </div>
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
