/* ============================================================
   VOLTA — "Complete the setup" product discovery
   Renders the live PRODUCTS catalogue in complementarity order,
   six cards initially with a dynamic View More reveal. Reuses the
   shared addToCart()/toast() cart layer and never invents data.
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {

  const grid = document.getElementById('bundles');
  const moreWrap = document.getElementById('setup-more-wrap');
  const moreBtn = document.getElementById('setup-more');
  if(!grid || typeof PRODUCTS === 'undefined' || !PRODUCTS.length) return;

  const INITIAL_LIMIT = 6;
  let expanded = false;

  /* No formal recommendation dataset exists in this project, so relevance is
     ordered by verified product role: everyday setup completers and useful
     accessories first, then compatible cables/tips, then chargers and power.
     Price is deliberately not used as a ranking signal. Any catalogue item
     not listed here is appended automatically so nothing is ever omitted. */
  const SETUP_RELEVANCE = [
    'max-cable',      /* 240W magnetic cable — the core setup connector */
    'carry-case',     /* keeps cable, tips and adapters together */
    'mag-adapter',    /* adds magnetic connection to an existing cable */
    'gan-140',        /* 140W GaN wall charger — completes the power setup */
    'zero',           /* straight 240W USB-C desk cable */
    'max-lite',       /* dual-head magnetic cable for two devices */
    'extension',      /* 2 m extra reach */
    'tip-case',       /* organised magnetic tips */
    'magring',        /* keeps the tip within reach */
    'tips-only',      /* replacement tips for devices in use */
    'max-cable-only', /* magnetic cable without tips */
    'voltago'         /* 27,000 mAh airline-safe power bank */
  ];

  const ordered = [];
  SETUP_RELEVANCE.forEach(id => {
    if(!ordered.includes(id) && productBy(id)) ordered.push(id);
  });
  PRODUCTS.forEach(p => { if(!ordered.includes(p.id)) ordered.push(p.id); });

  const plusSVG = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>';
  const moreSVG = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  function optionLabels(list){
    return (list || []).map(x => typeof x === 'object' ? x.label : x);
  }
  function pricedPack(p){
    return p.options && Array.isArray(p.options.pack)
      ? p.options.pack.find(x => x && typeof x === 'object' && x.price)
      : null;
  }
  function setupSpec(p){
    if(p.options){
      const parts = Object.keys(p.options).slice(0,2).map(k => {
        const labels = optionLabels(p.options[k]);
        return labels.length ? labels.join(' / ') : '';
      }).filter(Boolean);
      if(parts.length) return parts.join(' · ');
    }
    return p.summary || '';
  }
  function priceMarkup(p, pack){
    const amount = pack ? pack.price : p.price.amount;
    const was = pack ? pack.was : p.price.was;
    const prefix = (!pack && p.price.from) ? 'From ' : '';
    const save = was && was > amount ? Math.round((1 - amount / was) * 100) : 0;
    return `<div class="setup-card__price">
      <span class="setup-card__now">${prefix}${money({ amount, currency:p.price.currency })}</span>
      ${was ? `<s class="setup-card__was">${money({ amount:was, currency:p.price.currency })}</s>` : ''}
      ${save > 0 ? `<span class="setup-card__save">Save ${save}%</span>` : ''}
    </div>`;
  }
  function variantMarkup(p){
    const pack = pricedPack(p);
    if(!pack) return '';
    const groups = [];
    if(Array.isArray(p.options.version) && p.options.version.length){
      groups.push(`<div class="setup-card__group"><span class="setup-card__group-label">Head</span>${
        p.options.version.map((v,i) => `<button type="button" class="setup-chip" data-setup-choice="${v}"
          data-setup-group="version" aria-pressed="${i === 0}">${v}</button>`).join('')
      }</div>`);
    }
    groups.push(`<div class="setup-card__group"><span class="setup-card__group-label">Pack</span>${
      p.options.pack.map((o,i) => {
        const label = typeof o === 'object' ? o.label : o;
        return `<button type="button" class="setup-chip" data-setup-choice="${label}"
          data-setup-group="pack" aria-pressed="${i === 0}">${label}</button>`;
      }).join('')
    }</div>`);
    return `<div class="setup-card__variants">${groups.join('')}</div>`;
  }
  function SetupCard(id, animate, delay){
    const p = productBy(id);
    const url = productURL(p);
    const name = p.cardName || p.title;
    const rating = p.rating ? `<div class="setup-card__rating">${stars(p.rating)}<span>${p.rating.toFixed(1)}</span>${
      p.reviews ? `<em>(${p.reviews})</em>` : ''
    }</div>` : '';
    return `<article class="setup-card${animate ? ' is-revealed' : ''}"
        data-setup-id="${p.id}"${pricedPack(p) ? ' data-priced-pack="true"' : ''}
        ${animate ? ` style="animation-delay:${delay}ms"` : ''}>
      <a class="setup-card__media" href="${url}" aria-label="View ${name}">
        ${p.tag ? `<span class="setup-card__tag">${p.tag}</span>` : ''}
        <img src="${p.image}" alt="${name}" loading="lazy" decoding="async">
      </a>
      <div class="setup-card__body">
        <a class="setup-card__title" href="${url}">${name}</a>
        <p class="setup-card__spec">${setupSpec(p)}</p>
        ${rating}
        <div class="setup-card__price-host">${priceMarkup(p, pricedPack(p))}</div>
        ${variantMarkup(p)}
        <div class="setup-card__actions">
          <button type="button" class="setup-card__add" data-setup-add="${p.id}"
            aria-label="Add ${name} to cart">
            ${plusSVG}
            <span class="setup-card__add-full">Add to Cart</span>
            <span class="setup-card__add-short">Add</span>
          </button>
        </div>
      </div>
    </article>`;
  }

  function render(revealFrom){
    const list = expanded ? ordered : ordered.slice(0, INITIAL_LIMIT);
    grid.innerHTML = list.map((id,i) => SetupCard(id, revealFrom !== undefined && i >= revealFrom,
      revealFrom !== undefined ? Math.max(0, i - revealFrom) * 45 : 0)).join('');
    if(moreWrap && moreBtn){
      moreWrap.hidden = ordered.length <= INITIAL_LIMIT || expanded;
      moreBtn.setAttribute('aria-expanded', String(expanded));
    }
  }

  if(moreBtn){
    moreBtn.insertAdjacentHTML('beforeend', moreSVG);
    moreBtn.addEventListener('click', () => {
      if(ordered.length <= INITIAL_LIMIT || expanded) return;
      expanded = true;
      render(INITIAL_LIMIT);
    });
  }

  grid.addEventListener('click', e => {
    /* selected variant state + price update */
    const chip = e.target.closest('[data-setup-choice]');
    if(chip){
      const card = chip.closest('.setup-card');
      const p = productBy(card.dataset.setupId);
      card.querySelectorAll(`[data-setup-group="${chip.dataset.setupGroup}"]`).forEach(c =>
        c.setAttribute('aria-pressed', String(c === chip)));
      if(chip.dataset.setupGroup === 'pack'){
        const pack = (p.options.pack || []).find(o => o && o.label === chip.dataset.setupChoice);
        const host = card.querySelector('.setup-card__price-host');
        if(pack && host) host.innerHTML = priceMarkup(p, pack);
      }
      return;
    }
    /* single add-to-cart with brief lock to prevent accidental duplicates */
    const add = e.target.closest('[data-setup-add]');
    if(!add || add.disabled) return;
    const p = productBy(add.dataset.setupAdd);
    const card = add.closest('.setup-card');
    let opts = {};
    let unit;
    if(card && card.dataset.pricedPack){
      const packChip = card.querySelector('[data-setup-group="pack"][aria-pressed="true"]');
      const versionChip = card.querySelector('[data-setup-group="version"][aria-pressed="true"]');
      const pack = (p.options.pack || []).find(o => o && o.label === (packChip && packChip.dataset.setupChoice));
      if(pack){
        opts = { pack:pack.label };
        if(versionChip) opts.version = versionChip.dataset.setupChoice;
        unit = { amount:pack.price, currency:p.price.currency, source:p.price.source };
      }
    }
    addToCart(p.id, opts, 1, unit);
    add.classList.add('is-added');
    add.disabled = true;
    const full = add.querySelector('.setup-card__add-full');
    const short = add.querySelector('.setup-card__add-short');
    const prevFull = full && full.textContent;
    const prevShort = short && short.textContent;
    if(full) full.textContent = 'Added';
    if(short) short.textContent = 'Added';
    setTimeout(() => {
      add.disabled = false;
      add.classList.remove('is-added');
      if(full) full.textContent = prevFull;
      if(short) short.textContent = prevShort;
    }, 1400);
  });

  render();
});
