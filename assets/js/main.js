/* ============================================================
   VOLTA — shared shell: header, navigation, search, cart drawer,
   footer and common interactions.
   ============================================================ */

const ICONS = {
  arrow:'<path d="M18.5 12L5 12"/><path d="M13 18C13 18 19 13.58 19 12C19 10.42 13 6 13 6"/>',
  arrowL:'<path d="M5.5 12L19 12"/><path d="M11 6C11 6 5 10.42 5 12C5 13.58 11 18 11 18"/>',
  down:'<path d="M12 5v14"/><path d="M6 13l6 6 6-6"/>',
  search:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>',
  menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
  bag:'<path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 9V7a3 3 0 0 1 6 0v2"/>',
  user:'<circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-3.5 3-5.5 7-5.5s7 2 7 5.5"/>',
  close:'<path d="M6 6l12 12M18 6L6 18"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  minus:'<path d="M5 12h14"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  truck:'<path d="M3 7h11v10H3zM14 10h4l3 3v4h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
  ret:'<path d="M9 7L5 11l4 4"/><path d="M5 11h9a5 5 0 0 1 0 10H9"/>',
  shield:'<path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6l7-3z"/>',
  card:'<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18"/>',
  pack:'<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>',
  check:'<path d="M5 12l4 4 10-10"/>'
};
function icon(name){
  return '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[name]||'') + '</svg>';
}
function arrowBtn(label, href, extraClass){
  return '<a class="btn ' + (extraClass||'') + '" href="' + href + '">' + label + ' <i>' + icon('arrow') + '</i></a>';
}

/* --- reusable product card ---------------------------------------------- */
function productCardHTML(p, opts){
  opts = opts || {};
  const href = opts.href || ('product.html?id=' + p.id);
  const related = opts.related === true;
  return `<article class="pcard${related ? ' pcard--related' : ''}">
    <div style="position:relative">
      <a class="pcard-media" href="${href}" aria-label="View ${p.title}">
        <img src="${p.image}" alt="${p.title}" width="1080" height="1080" loading="lazy">
      </a>
      ${related ? '' : `<button class="quickadd" data-add="${p.id}" aria-label="Add ${p.title} to bag">${icon('plus')}</button>`}
    </div>
    ${p.tag ? '<span class="pcard-tag">'+p.tag+'</span>' : ''}
    <h3><a href="${href}">${p.title}</a></h3>
    ${ratingHTML(p)}
    <span class="price">${priceHTML(p.price)}</span>
    <span class="avail">${p.availability || 'In stock'}</span>
    ${related ? `<button type="button" class="pcard-add" data-add="${p.id}" aria-label="Add ${p.title} to bag">${icon('bag')}<span>Add to Cart</span></button>` : ''}
  </article>`;
}

/* --- Special Holiday Offer card: prices always come from product data ---- */
function discountFor(p){
  if(!p.price || !p.price.was) return null;
  return Math.ceil((1 - p.price.amount / p.price.was) * 100);
}
function holidayCardHTML(p){
  const d = discountFor(p);
  const now = (p.price.from ? 'From ' : '') + money(p.price);
  const was = money({ amount:p.price.was, currency:p.price.currency });
  const href = productURL(p);
  const variants = p.options
    ? Object.keys(p.options).map(k => p.options[k].join(' / ')).join(' · ')
    : '';
  const demo = p.video ? `
      <video class="hc-video" muted loop playsinline preload="none" aria-hidden="true" data-src="${p.video}"></video>
      <button class="hc-demo-toggle" type="button" aria-label="Play demonstration for ${p.title}" aria-pressed="false">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="16" height="16"><path d="M8 5l11 7-11 7z"/></svg>
      </button>` : '';
  return `<article class="holiday-card"${p.video ? ' data-demo' : ''}>
    <a class="hc-media" href="${href}" aria-label="View ${p.title}">
      <img src="${p.image}" alt="${p.title}" width="1080" height="1080" loading="lazy">${demo}
    </a>
    <div class="hc-body">
      ${d ? '<span class="hc-badge">'+d+'% Off</span>' : ''}
      <h3><a href="${href}">${p.cardName || p.title}</a></h3>
      ${variants ? '<p class="hc-meta">'+variants+'</p>' : ''}
      <p class="hc-price"><span class="hc-current">${now}</span><span class="hc-was">${was}</span></p>
      <p class="hc-avail">${p.availability || 'In stock'}</p>
      <a class="buy-line hc-buy" href="${href}">
        <span>BUY NOW</span>
        <svg class="buy-arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15"/><path d="M13 6l6 6-6 6"/></svg>
      </a>
    </div>
  </article>`;
}

/* --- reusable FAQ list --------------------------------------------------- */
function faqHTML(items){
  return items.map((f,i) => `<details name="q" ${i===0?'open':''}>
    <summary>${f.q}<span class="plus" aria-hidden="true"></span></summary>
    <div class="ans"><p>${f.a}</p>${f.link ? '<p style="margin-top:8px"><a class="linkbtn" href="'+f.link+'">Read the full answer <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" width="18" height="18" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18.5 12L5 12"/><path d="M13 18C13 18 19 13.58 19 12C19 10.42 13 6 13 6"/></svg></a></p>' : ''}
    <p class="meta" style="margin-top:8px">Source: ${f.source}</p></div>
  </details>`).join('');
}

/* --- navigation groups: only real products and collections -------------- */
const NAV_GROUPS = [
  {
    label:'Power Banks',
    columns:[{
      title:'Power banks',
      links:[
        ['VoltaGo MAX — 27,000 mAh', STORE+'/products/voltago-max-powerbank'],
        ['All power banks', STORE+'/collections/power-banks']
      ]
    }]
  },
  {
    label:'Chargers',
    columns:[{
      title:'Chargers',
      links:[
        ['140W Giga GaN Charger', STORE+'/products/140w-giga-gan-charger'],
        ['All chargers', STORE+'/collections/chargers']
      ]
    }]
  },
  {
    label:'Cables & Accessories',
    columns:[
      {
        title:'Cables',
        links:[
          ['Magnetic cables', STORE+'/collections/magnetic-cables'],
          ['Volta MAX Cable', STORE+'/products/volta-max-240w-cable'],
          ['Volta MAX Lite', 'product.html?id=max-lite'],
          ['Volta Zero 240W', STORE+'/products/volta-max-zero-cable-only'],
          ['Extension cable', STORE+'/products/2m-extension-cable'],
          ['Tips only', STORE+'/products/volta-max-tips-only']
        ]
      },
      {
        title:'Accessories',
        links:[
          ['Volta Carry Case', STORE+'/products/volta-carry-case'],
          ['Mag Adapter', STORE+'/products/volta-mag-adapters'],
          ['Volta MagRing', STORE+'/products/volta-mag-ring'],
          ['Tip Container', STORE+'/products/tip-container'],
          ['All accessories', STORE+'/collections/accessories']
        ]
      }
    ]
  },
  {
    label:'Christmas Offers',
    columns:[{
      title:'Christmas at Volta',
      links:[
        ['Buy 2, Get 3', STORE+'/products/volta-max-240w-cable'],
        ['Volta MAX Lite', 'product.html?id=max-lite'],
        ['All holiday offers', STORE+'/collections/holiday-offer']
      ]
    }]
  }
];

/* --- header ------------------------------------------------------------- */
function headerHTML(){
  const navItems = NAV_GROUPS.map((g,i) => `
    <div class="nav-item">
      <button class="nav-trigger" aria-expanded="false" aria-controls="mega-${i}">${g.label} ${icon('down')}</button>
      <div class="mega" id="mega-${i}" role="region" aria-label="${g.label}">
        <div class="mega-inner">
          ${g.columns.map(c => '<div class="mega-col"><h3>'+c.title+'</h3>'+c.links.map(([t,h]) => '<a href="'+h+'">'+t+'</a>').join('')+'</div>').join('')}
          <div class="mega-col"><h3>Discover</h3>
            <a href="${STORE}/collections/all">Shop all products</a>
            <a href="about.html">Our story</a>
          </div>
        </div>
      </div>
    </div>`).join('');
  return `
  <div class="announce">
    <div><a href="${STORE}/products/volta-max-240w-cable">Buy 2, Get 3 on the Volta MAX Cable.</a></div>
    <div><a href="${STORE}/pages/reviews">Over 350,000 customers worldwide. Trustpilot 4.6 stars</a></div>
  </div>
  <header class="hdr">
    <div class="hdr-in">
      <button class="iconbtn menu-toggle" aria-label="Open menu" aria-expanded="false">${icon('menu')}</button>
      <a class="logo" href="index.html" aria-label="Volta home"><img src="assets/img/volta-logo-white.svg" width="93" height="30" alt="Volta"></a>
      <nav class="nav" aria-label="Main navigation">${navItems}<a class="nav-link" href="about.html">About Us</a></nav>
      <div class="hdr-actions">
        <button class="iconbtn search-toggle" aria-label="Open search" aria-expanded="false">${icon('search')}</button>
        <a class="iconbtn" href="${STORE}/account" aria-label="Account">${icon('user')}</a>
        <button class="iconbtn cart-toggle" aria-label="Open bag">${icon('bag')}<span class="count" data-count hidden>0</span></button>
      </div>
    </div>
  </header>
  <div class="searchbar" id="searchbar" hidden>
    <form class="c between" id="search-form" style="padding-block:14px">
      <label class="visually-hidden" for="search-input">Search products</label>
      <input class="field" id="search-input" type="search" placeholder="Search cables, chargers, power banks" style="flex:1;margin-right:8px">
      <button class="btn sm" type="submit">Search <i>${icon('arrow')}</i></button>
    </form>
  </div>`;
}

/* --- footer ------------------------------------------------------------- */
function footerHTML(){
  const col = (title, items) => '<div><h3>'+title+'</h3>' + items.map(([t,h]) => '<a href="'+h+'">'+t+'</a>').join('') + '</div>';
  return `
  <footer class="foot">
    <div class="c">
      <div class="foot-grid">
        <div>
          <img class="logo" src="assets/img/volta-logo-white.svg" width="186" height="60" alt="Volta">
          <p class="lead" style="margin-top:20px;color:var(--txt-inv-2)">The charger that changes lives. Product drops and considered offers, without the noise.</p>
          <form class="newsletter" id="newsletter" novalidate>
            <label class="visually-hidden" for="nl-email">E-mail</label>
            <input id="nl-email" type="email" placeholder="E-mail address" required>
            <button class="btn w sm" type="submit">Subscribe <i>${icon('arrow')}</i></button>
          </form>
          <p class="form-msg" id="nl-msg" role="status"></p>
          <div class="row" style="margin-top:20px;flex-wrap:wrap">
            <a class="meta" href="https://www.instagram.com/voltacharger/">Instagram</a>
            <a class="meta" href="https://www.youtube.com/@VoltaCharger">YouTube</a>
            <a class="meta" href="https://www.tiktok.com/@voltacharger">TikTok</a>
            <a class="meta" href="https://discord.gg/8HSGUE6FeK">Discord</a>
          </div>
        </div>
        ${col('Shop',[
          ['All products',STORE+'/collections/all'],
          ['Magnetic cables','collection.html?cat=magnetic-cables'],
          ['Chargers','collection.html?cat=chargers'],
          ['Power banks','collection.html?cat=power-banks'],
          ['Accessories','collection.html?cat=accessories']
        ])}
        ${col('Company',[
          ['Our story','about.html'],
          ['Journal',STORE+'/blogs/news'],
          ['Reviews',STORE+'/pages/happy-customers'],
          ['Bulk orders',STORE+'/pages/volta-b2b']
        ])}
        ${col('Support',[
          ['Contact us',STORE+'/pages/contact-us'],
          ['FAQs',STORE+'/pages/faqs'],
          ['Returns',STORE+'/pages/volta-return-instructions'],
          ['Privacy',STORE+'/pages/privacy-policy'],
          ['Terms',STORE+'/pages/terms-of-service']
        ])}
      </div>
      <div class="foot-note">
        <span>© 2026 VOLTA. All rights reserved.</span>
        <span class="payments">American Express · Apple Pay · Google Pay · Klarna · Mastercard · PayPal · Shop Pay · Visa</span>
      </div>
      <p class="meta" style="margin-top:16px;color:var(--txt-inv-2)">Prototype note: GBP figures are the verified Volta Design System 2.0 prices for MAX Lite. Other prices are the verified live-store figures in their displayed currency. No price has been converted or invented.</p>
    </div>
  </footer>`;
}

/* --- drawers ------------------------------------------------------------ */
function drawersHTML(){
  return `
  <div class="drawer left" id="menu-drawer" aria-hidden="true">
    <div class="drawer-back" data-close></div>
    <aside class="drawer-panel" role="dialog" aria-modal="true" aria-label="Menu">
      <div class="drawer-head"><h2>Menu</h2><button class="iconbtn" data-close aria-label="Close menu">${icon('close')}</button></div>
      <nav aria-label="Mobile navigation">
        <a class="m-top" href="collection.html">Shop all products ${icon('arrow')}</a>
        ${NAV_GROUPS.map(g => `<details class="m-group">
          <summary>${g.label} ${icon('down')}</summary>
          <div>${g.columns.flatMap(c => c.links).map(([t,h]) => '<a href="'+h+'">'+t+'</a>').join('')}</div>
        </details>`).join('')}
        <a class="m-top" href="about.html">About Us ${icon('arrow')}</a>
        <a class="m-top" href="${STORE}/pages/contact-us">Support ${icon('arrow')}</a>
      </nav>
    </aside>
  </div>

  <div class="drawer" id="cart-drawer" aria-hidden="true">
    <div class="drawer-back" data-close></div>
    <aside class="drawer-panel" role="dialog" aria-modal="true" aria-label="Your bag">
      <div class="drawer-head"><h2>Your bag</h2><button class="iconbtn" data-close aria-label="Close bag">${icon('close')}</button></div>
      <div id="drawer-lines"></div>
      <div class="drawer-foot">
        <div class="between"><span>Subtotal</span><strong id="drawer-total"></strong></div>
        <p class="meta" style="margin-top:8px">Tax included. Shipping calculated at checkout.</p>
        <a class="btn add" style="margin-top:16px" href="${STORE}/cart">Continue to checkout <i>${icon('arrow')}</i></a>
      </div>
    </aside>
  </div>`;
}

/* --- cart line rendering ------------------------------------------------- */
function cartLineHTML(item, compact){
  const p = productBy(item.id);
  if(!p) return '';
  const opt = optionText(item);
  const lineTotal = money({ amount:item.unit.amount*item.qty, currency:item.unit.currency });
  return `<div class="line" style="${compact ? 'grid-template-columns:72px 1fr;gap:14px' : ''}">
    <a href="${productURL(p)}"><img src="${p.image}" alt="${p.title}" width="${compact?72:96}" height="${compact?72:96}" loading="lazy"></a>
    <div>
      <h3>${p.title}</h3>
      ${opt ? '<p class="meta">'+opt+'</p>' : '<p class="meta">'+p.category.replace('-',' ')+'</p>'}
      <div class="row" style="gap:10px;margin-top:10px">
        <div class="qty">
          <button data-qty="${item.key}" data-delta="-1" aria-label="Decrease quantity">${icon('minus')}</button>
          <span>${item.qty}</span>
          <button data-qty="${item.key}" data-delta="1" aria-label="Increase quantity">${icon('plus')}</button>
        </div>
      </div>
    </div>
    <div class="line-actions">
      <strong>${lineTotal}</strong>
      <button class="remove" data-remove="${item.key}">Remove</button>
    </div>
  </div>`;
}

function renderCartViews(){
  document.querySelectorAll('[data-count]').forEach(el => {
    const n = cartCount();
    el.textContent = n;
    el.hidden = n === 0;
  });
  const lines = document.getElementById('drawer-lines');
  if(lines){
    lines.innerHTML = cart.length
      ? cart.map(i => cartLineHTML(i,true)).join('')
      : '<p class="meta" style="padding:24px 0">Your bag is empty.</p>';
  }
  const total = document.getElementById('drawer-total');
  if(total){
    const sub = cartSubtotals();
    const parts = Object.keys(sub).map(c => moneyByCurrency(sub[c], c));
    total.textContent = parts.length ? parts.join(' + ') : '—';
  }
}

/* --- drawer helpers ------------------------------------------------------ */
let lastFocus = null;
function openDrawer(id){
  lastFocus = document.activeElement;
  const d = document.getElementById(id);
  if(!d) return;
  d.classList.add('open');
  d.setAttribute('aria-hidden','false');
  document.body.style.overflow = 'hidden';
  const f = d.querySelector('button, a, input');
  if(f) f.focus();
}
function closeDrawer(d){
  if(!d) return;
  d.classList.remove('open');
  d.setAttribute('aria-hidden','true');
  if(!document.querySelector('.drawer.open')) document.body.style.overflow = '';
  if(lastFocus && lastFocus.focus) lastFocus.focus();
}

/* --- init ---------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  const sh = document.getElementById('site-header');
  const sf = document.getElementById('site-footer');
  if(sh) sh.innerHTML = headerHTML();
  if(sf) sf.innerHTML = footerHTML();
  document.body.insertAdjacentHTML('beforeend', drawersHTML());

  renderCartViews();
  document.addEventListener('volta:cart', renderCartViews);

  const bindToggle = (sel, id) => {
    const b = document.querySelector(sel);
    if(b) b.addEventListener('click', () => openDrawer(id));
  };
  bindToggle('.cart-toggle','cart-drawer');
  bindToggle('.menu-toggle','menu-drawer');

  /* desktop mega menu: hover for mouse, click/focus for keyboard and touch */
  const navItems = Array.from(document.querySelectorAll('.nav-item'));
  function closeMegas(except){
    navItems.forEach(item => {
      if(item === except) return;
      item.classList.remove('open');
      const t = item.querySelector('.nav-trigger');
      if(t) t.setAttribute('aria-expanded','false');
    });
  }
  function openMega(item){
    closeMegas(item);
    item.classList.add('open');
    item.querySelector('.nav-trigger').setAttribute('aria-expanded','true');
  }
  navItems.forEach(item => {
    const trigger = item.querySelector('.nav-trigger');
    trigger.addEventListener('click', e => {
      e.stopPropagation();
      item.classList.contains('open') ? closeMegas() : openMega(item);
    });
    item.addEventListener('mouseenter', () => { if(window.matchMedia('(min-width:1180px)').matches) openMega(item); });
    item.addEventListener('mouseleave', () => { if(window.matchMedia('(min-width:1180px)').matches) closeMegas(); });
    item.addEventListener('focusin', () => openMega(item));
    item.addEventListener('focusout', e => { if(!item.contains(e.relatedTarget)) closeMegas(); });
  });
  document.addEventListener('click', e => { if(!e.target.closest('.nav-item')) closeMegas(); });

  document.querySelectorAll('.drawer').forEach(d => {
    d.addEventListener('click', e => {
      if(e.target.hasAttribute('data-close')) closeDrawer(d);
    });
  });
  document.addEventListener('keydown', e => {
    if(e.key === 'Escape'){
      const open = document.querySelector('.drawer.open');
      if(open) closeDrawer(open);
      closeMegas();
    }
  });

  document.addEventListener('click', e => {
    const add = e.target.closest('[data-add]');
    if(add){ addToCart(add.getAttribute('data-add'), {}, 1); }
    const dec = e.target.closest('[data-qty]');
    if(dec){
      const item = cart.find(x => x.key === dec.getAttribute('data-qty'));
      if(item) setQty(item.key, item.qty + parseInt(dec.getAttribute('data-delta'),10));
    }
    const rem = e.target.closest('[data-remove]');
    if(rem) removeItem(rem.getAttribute('data-remove'));
  });

  const searchToggle = document.querySelector('.search-toggle');
  const searchbar = document.getElementById('searchbar');
  if(searchToggle && searchbar){
    searchToggle.addEventListener('click', () => {
      searchbar.hidden = !searchbar.hidden;
      searchToggle.setAttribute('aria-expanded', String(!searchbar.hidden));
      if(!searchbar.hidden) document.getElementById('search-input').focus();
    });
    document.getElementById('search-form').addEventListener('submit', e => {
      e.preventDefault();
      const q = document.getElementById('search-input').value.trim();
      location.href = 'collection.html' + (q ? '?q=' + encodeURIComponent(q) : '');
    });
  }

  const nl = document.getElementById('newsletter');
  if(nl){
    nl.addEventListener('submit', e => {
      e.preventDefault();
      const email = document.getElementById('nl-email');
      const msg = document.getElementById('nl-msg');
      if(!email.checkValidity()){
        msg.textContent = 'Please enter a valid e-mail address.';
        email.focus();
        return;
      }
      msg.textContent = 'Thanks. You are on the list.';
      nl.reset();
    });
  }
});
