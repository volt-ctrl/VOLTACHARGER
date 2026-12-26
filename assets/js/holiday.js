/* ============================================================
   VOLTA — Special Holiday Offer (two verified bundles)
   Data-driven from HOLIDAY_BUNDLES in data.js, synced with the
   live Volta homepage. Variant pricing and availability update
   from the live option data.
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {

  const grid = document.getElementById('ho-grid');
  if(!grid || typeof HOLIDAY_BUNDLES === 'undefined') return;

  const ngn = amount => money({ amount, currency:'NGN' });
  const arrow = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg>';
  const b = HOLIDAY_BUNDLES.powerBank;
  const t = HOLIDAY_BUNDLES.tripleSet;
  const voltagoDesc = (productBy('voltago') || {}).summary || '';
  const cableDesc = (productBy('max-cable') || {}).summary || '';

  const cardHTML = (bundle, cls, desc) => `
    <article class="ho-card ${cls}" aria-label="${bundle.title}">
      <span class="ho-pill${cls === 'ho-featured' ? ' ho-pill-orange' : ''}">${bundle.badge}</span>
      <div class="ho-visual">
        <img src="${bundle.image}" alt="${bundle.title}" width="1100" height="1100" loading="lazy">
      </div>
      <div class="ho-detail">
        <span class="ho-kicker">${bundle.categoryLabel}</span>
        <h3>${bundle.title}</h3>
        <p class="ho-desc">${desc}</p>
        <label class="ho-option-label" for="ho-sel-${bundle.id}">Choose an option</label>
        <select class="ho-select" id="ho-sel-${bundle.id}" data-bundle="${bundle.id}">
          ${bundle.variants.map(([label, price, save, soldOut], i) =>
            `<option value="${i}" data-price="${price}" data-save="${save}"${soldOut ? ' disabled' : ''}${i === 1 ? ' selected' : ''}>${label}${soldOut ? ' — Sold out' : ''}</option>`).join('')}
        </select>
        <div class="ho-prices">
          <span class="ho-now">${ngn(bundle.now)}.00</span>
          <span class="ho-was">${ngn(bundle.was)}.00</span>
        </div>
        <span class="ho-save">You save ${ngn(bundle.was - bundle.now)}</span>
        <div class="ho-actions">
          <a class="ho-link" href="${bundle.detailsUrl}">See details ${arrow}</a>
          <a class="ho-btn" href="${bundle.buyUrl}" data-buy="${bundle.id}">Buy now ${arrow}</a>
        </div>
      </div>
    </article>`;

  grid.innerHTML = cardHTML(b, 'ho-featured', voltagoDesc) + cardHTML(t, 'ho-right', cableDesc);

  const bundlesById = {
    [b.id]:{ ...b, productId:'voltago' },
    [t.id]:{ ...t, productId:'max-cable' }
  };
  let units = {
    [b.id]:{ amount:b.now, currency:'NGN', source:'Live store' },
    [t.id]:{ amount:t.now, currency:'NGN', source:'Live store' }
  };

  /* Variant selection updates displayed price, original price, savings and cart unit */
  grid.addEventListener('change', e => {
    const sel = e.target.closest('.ho-select');
    if(!sel) return;
    const bundle = bundlesById[sel.dataset.bundle];
    if(!bundle) return;
    const opt = sel.selectedOptions[0];
    if(!opt) return;
    const price = Number(opt.dataset.price);
    const save = Number(opt.dataset.save);
    const card = sel.closest('.ho-card');
    card.querySelector('.ho-now').textContent = ngn(price) + '.00';
    card.querySelector('.ho-was').textContent = ngn(price + save) + '.00';
    card.querySelector('.ho-save').textContent = 'You save ' + ngn(save);
    units[bundle.id] = { amount:price, currency:'NGN', source:'Live store' };
  });

  grid.addEventListener('click', e => {
    const link = e.target.closest('[data-buy]');
    if(!link) return;
    const id = link.dataset.buy;
    const bundle = bundlesById[id];
    if(!bundle) return;
    const sel = grid.querySelector('select[data-bundle="' + id + '"]');
    const opts = { bundle:id };
    if(sel && sel.selectedOptions[0]) opts.option = sel.selectedOptions[0].textContent;
    addToCart(bundle.productId, opts, 1, units[id]);
  });
});
