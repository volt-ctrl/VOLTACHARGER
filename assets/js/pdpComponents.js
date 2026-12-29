/* ============================================================
   VOLTA — reusable Product Detail Page component system (Phase 2)
   Nine composable components shared across all 12 product routes.
   Archetype configuration in pdpConfig.js determines which
   sections each product role uses. Every value is source-backed
   from PRODUCTS / DEMO_VIDEOS / REVIEWS / FAQS / VOLTAGO_PACKAGES.
   ============================================================ */
const PDPComponents = (() => {

  const C = VoltaComponents;
  const playSVG = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>';
  const plusSVG = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>';
  const zoomSVG = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21M10.5 7.5v6M7.5 10.5h6"/></svg>';

  /* ---------- 1. ProductGallery ---------- */
  function ProductGallery(ctx){
    const p = ctx.product, m = C.mediaFor(p);
    const images = (ctx.gallery && ctx.gallery.length) ? ctx.gallery : m.gallery;
    const o = ctx.galleryOverlay;
    const overlay = (o && o.benefits && o.benefits.length)
      ? `<div class="pdp-gallery-overlay" aria-hidden="true">` + o.benefits.map(([v,k]) =>
          `<div><b>${v}</b><span>${k}</span></div>`).join('') + '</div>' : '';
    const action = (o && o.action)
      ? `<button type="button" class="pdp-gallery-action" data-gallery-action="${o.action.type}"
          ${o.action.target ? `data-target="${o.action.target}"` : ''}>${o.action.label}</button>` : '';
    const thumbs = images.map((src, i) => `
      <button type="button" class="pdp-thumb${i === 0 ? ' is-active' : ''}" data-gallery-image="${i}"
        aria-pressed="${i === 0}" aria-label="View image ${i + 1} of ${images.length}">
        <img src="${src}" alt="" loading="lazy" decoding="async">
      </button>`).join('');
    const videoThumb = m.demoVideo ? `
      <button type="button" class="pdp-thumb pdp-thumb--video" data-gallery-video
        aria-label="Play product demonstration for ${p.title}">
        <img src="${m.demoVideo.poster}" alt="" loading="lazy" decoding="async">
        <span class="pdp-thumb__play" aria-hidden="true">${playSVG}</span>
      </button>` : '';
    return `<section class="pdp-gallery-col" aria-label="Product gallery">
      <div class="pdp-stage" data-gallery-stage>
        <img class="pdp-stage__img" data-gallery-main src="${images[0]}" alt="${p.title}" width="1200" height="1200" decoding="async">
        ${overlay}
        <button type="button" class="pdp-zoom-btn" data-gallery-zoom aria-label="Zoom image for ${p.title}">${zoomSVG}</button>
      </div>
      <div class="pdp-thumbs" role="group" aria-label="Product images">${thumbs}${videoThumb}</div>
      ${action}
    </section>`;
  }
  function bindGallery(root, ctx){
    const stage = root.querySelector('[data-gallery-stage]');
    const main = root.querySelector('[data-gallery-main]');
    const thumbs = root.querySelector('.pdp-thumbs');
    if(!stage || !main || !thumbs) return;
    const images = (ctx.gallery && ctx.gallery.length) ? ctx.gallery : C.gallery(ctx.product);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let swapTimer;
    const setImage = src => {
      if(reduce){ main.src = src; main.alt = ctx.product.title; return; }
      main.classList.add('is-changing');
      clearTimeout(swapTimer);
      swapTimer = setTimeout(() => {
        main.src = src;
        main.alt = ctx.product.title;
        requestAnimationFrame(() => main.classList.remove('is-changing'));
      }, 120);
    };
    thumbs.addEventListener('click', e => {
      const imgBtn = e.target.closest('[data-gallery-image]');
      if(imgBtn){
        const i = Number(imgBtn.dataset.galleryImage);
        setImage(images[i]);
        thumbs.querySelectorAll('[data-gallery-image]').forEach(b => {
          const active = b === imgBtn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        return;
      }
      if(e.target.closest('[data-gallery-video]') && typeof ctx.openVideo === 'function') ctx.openVideo();
    });
    const zoomBtn = root.querySelector('[data-gallery-zoom]');
    if(zoomBtn) zoomBtn.addEventListener('click', () => ctx.openZoom && ctx.openZoom(main.src));
  }

  /* ---------- 2. ProductInformation ---------- */
  function ProductInformation(ctx){
    const p = ctx.product;
    const price = ctx.currentPrice();
    const tag = C.tagHTML(p);
    return `<section class="pdp-info" aria-label="Product information">
      <div class="pdp-meta">
        ${C.ratingHTML(p) ? `<span class="pdp-rating">${C.ratingHTML(p)}</span>` : ''}
        ${tag ? `<span class="pdp-tag">${tag}</span>` : ''}
      </div>
      <h1 id="p-title">${p.title}</h1>
      <p class="pdp-summary">${p.summary || p.description || ''}</p>
      <div class="pdp-pricing">
        <span class="price" data-pdp-price>${C.priceHTML(p, ctx.priceOverride())}</span>
        <span class="pdp-discount" data-pdp-discount ${ctx.discountText() ? '' : 'hidden'}>${ctx.discountText()}</span>
      </div>
      <p class="pdp-stock">${p.availability || 'In stock'}</p>
      <p class="pdp-line-total" data-pdp-line-total hidden></p>
      ${((ctx.heroBenefits && ctx.heroBenefits.length) || (ctx.keySpecs && ctx.keySpecs.length))
        ? `<ul class="pdp-key-specs">${(ctx.heroBenefits || ctx.keySpecs).map(([k,v]) =>
          `<li><b>${v}</b><span>${k}</span></li>`).join('')}</ul>` : ''}
    </section>`;
  }

  /* ---------- 3. ProductVariantSelector ---------- */
  function optionAvailable(v){
    return !(v && typeof v === 'object' && v.soldOut);
  }
  function optionLabel(v){
    return typeof v === 'object' ? v.label : v;
  }
  function ProductVariantSelector(ctx){
    const p = ctx.product, s = ctx.state;
    if(!p.options && !(ctx.archetype && ctx.archetype.allowPackages)) return '';
    let html = '<section class="pdp-variants" aria-label="Product options">';
    if(p.options){
      if(p.options.version){
        html += `<div class="pdp-opt"><div class="opt-label"><span>Choose a version</span><span>${p.options.version.length} options</span></div>
          <div class="pick" role="group" aria-label="Version">` +
          p.options.version.map((v,i) => {
            const label = optionLabel(v), avail = optionAvailable(v);
            return `<button type="button" class="opt-btn" data-opt="version" data-value="${label}"
              aria-pressed="${s.opts.version === label}" ${avail ? '' : 'disabled aria-disabled="true"'}>${label}${avail ? '' : ' — Sold out'}</button>`;
          }).join('') + '</div></div>';
      }
      ['tip','length','material','colour','connector'].forEach(key => {
        if(!p.options[key]) return;
        const list = p.options[key];
        html += `<div class="pdp-opt"><div class="opt-label"><span>${key[0].toUpperCase() + key.slice(1)}</span><span>Choose one</span></div>
          <div class="pills" role="group" aria-label="${key}">` +
          list.map(v => {
            const label = optionLabel(v), avail = optionAvailable(v);
            return `<button type="button" class="pill" data-opt="${key}" data-value="${label}"
              aria-pressed="${s.opts[key] === label}" ${avail ? '' : 'disabled aria-disabled="true"'}>${label}${avail ? '' : ' — Sold out'}</button>`;
          }).join('') + '</div></div>';
      });
      if(p.options.pack){
        html += '<div class="pdp-opt"><div class="opt-label"><span>Choose a pack</span><span>Selected option</span></div><div class="packcards" role="radiogroup" aria-label="Pack">';
        p.options.pack.forEach((v,i) => {
          const label = optionLabel(v), avail = optionAvailable(v), active = s.opts.pack === label;
          const priceStr = v.price != null ? money({ amount:v.price, currency:p.price.currency }) : '';
          const wasStr = v.was != null ? `<span class="was">${money({ amount:v.was, currency:p.price.currency })}</span>` : '';
          html += `<label class="pack${active ? ' is-selected' : ''}${avail ? '' : ' is-unavailable'}">
            <input type="radio" name="pack" value="${label}" ${active ? 'checked' : ''} ${avail ? '' : 'disabled'}>
            <span class="ptitle">${label}</span>
            ${v.note ? `<span class="pdesc">${v.note}</span>` : ''}
            ${priceStr ? `<span class="pprice">${priceStr}${wasStr}</span>` : ''}
          </label>`;
        });
        html += '</div></div>';
      }
    }
    return html + '</section>';
  }
  function bindVariants(root, ctx){
    root.addEventListener('click', e => {
      const b = e.target.closest('[data-opt]');
      if(!b || b.disabled) return;
      const key = b.dataset.opt;
      ctx.state.opts[key] = b.dataset.value;
      b.closest('[role="group"]').querySelectorAll('[data-opt]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      ctx.refreshPrice();
    });
    root.addEventListener('change', e => {
      if(e.target.name === 'pack'){
        ctx.state.opts.pack = e.target.value;
        root.querySelectorAll('.pack').forEach(l => l.classList.toggle('is-selected', l.querySelector('input').checked));
        ctx.refreshPrice();
      }
    });
  }

  /* ---------- 4. ProductPurchasePanel ---------- */
  function ProductPurchasePanel(ctx){
    const p = ctx.product, price = ctx.currentPrice();
    return `<section class="pdp-purchase" aria-label="Purchase options">
      <div class="pdp-qty-row">
        <span class="pdp-qty-label">Quantity</span>
        <div class="qty" role="group" aria-label="Quantity">
          <button type="button" id="q-minus" aria-label="Decrease quantity">${plusSVG.replace('M12 5v14M5 12h14','M5 12h14')}</button>
          <span id="q-value" aria-live="polite">${ctx.state.qty}</span>
          <button type="button" id="q-plus" aria-label="Increase quantity">${plusSVG}</button>
        </div>
      </div>
      <div class="pdp-actions">
        <button type="button" class="btn pdp-add" data-pdp-add>${ctx.state.adding ? 'Adding…' : 'Add to bag'} ${plusSVG}</button>
        <a class="btn pdp-buy-now" id="p-buy-now" href="${productURL(p)}">Buy now
          <svg class="pdp-arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg>
        </a>
      </div>
      <ul class="pdp-reassurance">
        <li>Free shipping on Volta MAX</li>
        <li>Volta ships to 150 countries</li>
        <li>30 days returns</li>
        <li>Secure checkout on voltacharger.com</li>
      </ul>
      <p class="meta pdp-tax">Tax included. Shipping calculated at checkout. Checkout is completed securely on voltacharger.com.</p>
    </section>`;
  }
  function bindPurchase(root, ctx){
    const qval = root.querySelector('#q-value');
    const minus = root.querySelector('#q-minus');
    const plus = root.querySelector('#q-plus');
    const add = root.querySelector('[data-pdp-add]');
    minus.addEventListener('click', () => {
      ctx.state.qty = Math.max(1, ctx.state.qty - 1);
      qval.textContent = ctx.state.qty;
      ctx.refreshPrice();
    });
    plus.addEventListener('click', () => {
      ctx.state.qty = Math.min(99, ctx.state.qty + 1);
      qval.textContent = ctx.state.qty;
      ctx.refreshPrice();
    });
    add.addEventListener('click', () => ctx.addToCart());
    ctx.registerAddButton(add);
  }

  /* ---------- 5. ProductFeatureSection ---------- */
  function ProductFeatureSection(ctx, opts){
    opts = opts || {};
    const p = ctx.product;
    const benefits = (p.benefits && p.benefits.length) ? p.benefits : [];
    const specs = C.specsRows(p);
    const images = C.gallery(p);
    if(opts.specsOnly){
      return specs.length ? `<table class="pdp-table"><tbody>${specs.map(([k,v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join('')}</tbody></table>` : '';
    }
    let html = '';
    if(opts.showcase){
      html += `<div class="pdp-showcase">
        <img src="${opts.showcase.image}" alt="${opts.showcase.alt || p.title}" loading="lazy" decoding="async">
        <div class="pdp-showcase-copy"><h3>${opts.showcase.heading}</h3>${opts.showcase.paragraphs.map(t => `<p>${t}</p>`).join('')}</div>
      </div>`;
    }
    const ownSpecs = p.specs || [];
    if(benefits.length || ((opts.specCards || opts.cardsOnly) && ownSpecs.length)){
      const cards = benefits.length
        ? benefits.map((b,i) => ({ title:b, meta:(ownSpecs[i] ? ownSpecs[i][0] + ': ' + ownSpecs[i][1] : '') }))
        : ownSpecs.slice(0,4).map(([k,v]) => ({ title:v, meta:k }));
      html += `<div class="pdp-feature-grid">` + cards.map((c,i) => `
        <article class="pdp-feature"><span>0${i+1}</span><h3>${c.title}</h3>${c.meta ? `<p>${c.meta}</p>` : ''}</article>`).join('') + '</div>';
    }
    if(opts.contextImage && images.length){
      const src = images[Math.min(opts.contextIndex || 0, images.length - 1)];
      html += `<div class="pdp-context"><img src="${src}" alt="${p.title} in detail" loading="lazy" decoding="async"></div>`;
    }
    if(!opts.cardsOnly && specs.length){
      html += `<table class="pdp-table"><tbody>${specs.map(([k,v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join('')}</tbody></table>`;
    }
    return html;
  }

  /* ---------- 6. ProductReviews ---------- */
  function ProductReviews(ctx){
    const p = ctx.product;
    const summary = p.rating
      ? `<div class="pdp-reviews-summary"><b>${p.rating.toFixed(1)}</b><span>${C.ratingHTML(p)}</span></div>`
      : `<div class="pdp-reviews-summary"><span>Reviews for this product are available on the live Volta store.</span></div>`;
    return summary;
  }

  /* ---------- 7. ProductFAQ ---------- */
  function ProductFAQ(ctx){
    return faqHTML(C.faqItems(ctx.product));
  }

  /* ---------- 8. RelatedProducts ---------- */
  function RelatedProducts(ctx){
    const list = (ctx.relatedOverride && ctx.relatedOverride.length)
      ? ctx.relatedOverride.map(id => productBy(id)).filter(Boolean).slice(0,4)
      : C.relatedProducts(ctx.product, 4);
    return list.map(x => productCardHTML(x)).join('');
  }

  /* ---------- additional reusable storytelling components ---------- */
  function ProductStorySection(ctx, data){
    if(!data || !data.story || !data.story.length) return '';
    return `<div class="pdp-story-grid">` + data.story.map((item,i) => `
      <article class="pdp-story-item${i % 2 ? ' is-reversed' : ''}">
        <div class="pdp-story-media"><img src="${item.image}" alt="${item.alt || item.title}" loading="lazy" decoding="async"></div>
        <div class="pdp-story-copy"><span class="pdp-story-num">0${i+1}</span><h3>${item.title}</h3><p>${item.text}</p></div>
      </article>`).join('') + '</div>';
  }
  function ProductChargingEstimates(ctx, data){
    if(!data || !data.estimates || !data.estimates.length) return '';
    return `<p class="pdp-estimates-note">${data.estimatesNote || 'Published estimates; actual results vary by device and usage.'}</p>
      <div class="pdp-estimates-grid">` + data.estimates.map(([device,value]) =>
        `<div class="pdp-estimate"><b>${value}</b><span>${device}</span></div>`).join('') + '</div>' +
      (data.compatibleGroups && data.compatibleGroups.length
        ? `<div class="pdp-compat">` + data.compatibleGroups.map(([group,devices]) =>
          `<div class="pdp-compat-row"><b>${group}</b><span>${devices}</span></div>`).join('') + '</div>'
        : '');
  }
  function ProductComparison(ctx, data){
    if(!data || !data.comparison) return '';
    const c = data.comparison;
    return `<div class="pdp-comparison-wrap">
      <table class="pdp-comparison"><thead><tr><th scope="col">${c.columns[0]}</th><th scope="col">${c.columns[1]}</th></tr></thead>
        <tbody>${c.rows.map(([a,b]) => `<tr><td class="is-volta">✓ ${a}</td><td>✕ ${b}</td></tr>`).join('')}</tbody></table>
      ${c.capabilities && c.capabilities.length
        ? `<div class="pdp-comparison-capabilities">` + c.capabilities.map(([label,value]) =>
          `<div><span>${label}</span><b>${value}</b></div>`).join('') + '</div>'
        : ''}
      ${c.sourceNote ? `<p class="meta pdp-comparison-note">${c.sourceNote}</p>` : ''}
    </div>`;
  }
  function ProductTrust(ctx, data){
    if(!data || !data.trust || !data.trust.length) return '';
    return `<div class="pdp-trust-grid">` + data.trust.map(t => `
      <article class="pdp-trust-item"><h3>${t.title}</h3><p>${t.text}</p></article>`).join('') + '</div>';
  }

  /* ---------- 9. MobileStickyPurchaseBar ---------- */
  function MobileStickyPurchaseBar(ctx){
    const p = ctx.product;
    return `<div class="stickybuy" data-sticky-bar>
      <div class="stickybuy__copy"><strong>${p.cardName || p.title}</strong><span data-sticky-price>${C.priceHTML(p, ctx.priceOverride())}</span></div>
      <button type="button" class="btn sm" data-sticky-add>Add to bag ${plusSVG}</button>
    </div>`;
  }
  function bindSticky(root, ctx){
    const bar = root.querySelector('[data-sticky-bar]');
    const btn = root.querySelector('[data-sticky-add]');
    if(!bar || !btn) return;
    btn.addEventListener('click', () => ctx.addToCart());
    ctx.registerAddButton(btn);
    const target = document.getElementById('p-buy-now');
    if(target && 'IntersectionObserver' in window){
      new IntersectionObserver(entries => bar.classList.toggle('show', !entries[0].isIntersecting), { threshold:0.05 }).observe(target);
    }
  }

  /* ---------- shared zoom + video lightbox (gallery interaction) ---------- */
  function GalleryOverlays(){
    return `<div class="pdp-lightbox" id="pdp-lightbox" hidden>
      <div class="pdp-lightbox__back" data-lightbox-close></div>
      <div class="pdp-lightbox__panel" role="dialog" aria-modal="true" aria-label="Product media viewer">
        <button type="button" class="pdp-lightbox__close" data-lightbox-close aria-label="Close viewer">×</button>
        <img data-lightbox-img alt="" hidden>
        <div class="pdp-lightbox__video" data-lightbox-video hidden>
          <div class="pdp-lightbox__frame" data-lightbox-frame>
            <video id="pdp-lightbox-video" playsinline muted preload="none" aria-label="Product demonstration"></video>
            <div class="pdp-lightbox__loading" data-lightbox-loading role="status" aria-live="polite">Loading video…</div>
            <div class="pdp-lightbox__error" data-lightbox-error hidden role="alert"><p>This video could not be loaded.</p>
              <button type="button" class="pdp-lightbox__btn" data-lightbox-retry>Try again</button></div>
            <button type="button" class="pdp-lightbox__replay" data-lightbox-replay hidden>↻ Replay</button>
          </div>
          <div class="pdp-lightbox__controls">
            <button type="button" class="pdp-lightbox__btn" data-lightbox-toggle aria-label="Pause video">❚❚</button>
            <button type="button" class="pdp-lightbox__btn" data-lightbox-mute aria-label="Unmute video">Sound off</button>
            <input type="range" class="pdp-lightbox__seek" data-lightbox-seek min="0" max="100" step="0.1" value="0" aria-label="Seek video">
            <span class="pdp-lightbox__time" data-lightbox-time>0:00 / 0:00</span>
            <input type="range" class="pdp-lightbox__volume" data-lightbox-volume min="0" max="1" step="0.05" value="1" aria-label="Volume">
            <button type="button" class="pdp-lightbox__btn" data-lightbox-fullscreen aria-label="Enter fullscreen">⛶</button>
          </div>
        </div>
      </div>
    </div>`;
  }
  function bindLightbox(root, ctx){
    const box = root.querySelector('#pdp-lightbox');
    if(!box) return;
    const img = box.querySelector('[data-lightbox-img]');
    const videoWrap = box.querySelector('[data-lightbox-video]');
    const frame = box.querySelector('[data-lightbox-frame]');
    const video = box.querySelector('#pdp-lightbox-video');
    const toggle = box.querySelector('[data-lightbox-toggle]');
    const mute = box.querySelector('[data-lightbox-mute]');
    const seek = box.querySelector('[data-lightbox-seek]');
    const volume = box.querySelector('[data-lightbox-volume]');
    const timeEl = box.querySelector('[data-lightbox-time]');
    const fullscreen = box.querySelector('[data-lightbox-fullscreen]');
    const loading = box.querySelector('[data-lightbox-loading]');
    const errorBox = box.querySelector('[data-lightbox-error]');
    const replay = box.querySelector('[data-lightbox-replay]');
    let trigger = null;
    let seeking = false;
    const fmt = s => {
      if(!isFinite(s)) return '0:00';
      const m = Math.floor(s / 60), r = Math.floor(s % 60);
      return m + ':' + String(r).padStart(2,'0');
    };
    const stop = () => {
      video.pause();
      video.removeAttribute('src');
      video.load();
      loading.hidden = false;
      errorBox.hidden = true;
      replay.hidden = true;
      seek.value = 0;
      timeEl.textContent = '0:00 / 0:00';
    };
    const close = () => {
      if(box.hidden) return;
      stop(); box.hidden = true; document.body.classList.remove('pdp-lightbox-open');
      img.hidden = true; videoWrap.hidden = true; img.classList.remove('is-zoomed');
      if(ctx.onModalClose) ctx.onModalClose();
      if(trigger && document.contains(trigger)) trigger.focus();
      trigger = null;
    };
    ctx.openZoom = (src) => {
      trigger = document.activeElement;
      stop(); videoWrap.hidden = true; img.hidden = false;
      img.src = src; img.alt = ctx.product.title; img.classList.remove('is-zoomed');
      box.hidden = false; document.body.classList.add('pdp-lightbox-open');
      box.querySelector('.pdp-lightbox__close').focus();
    };
    ctx.openMedia = (media) => {
      if(!media || !media.src) return;
      if(ctx.onModalOpen) ctx.onModalOpen();
      /* Only one video plays at a time */
      document.querySelectorAll('video').forEach(v => { if(v !== video && !v.paused) v.pause(); });
      trigger = document.activeElement;
      img.hidden = true; videoWrap.hidden = false;
      video.poster = media.poster || '';
      video.setAttribute('aria-label', media.title || ctx.product.title + ' video');
      video.src = media.src; video.muted = true; video.volume = 1;
      volume.value = '1';
      mute.textContent = 'Sound off'; mute.setAttribute('aria-label', 'Unmute video');
      loading.hidden = false; errorBox.hidden = true; replay.hidden = true;
      box.hidden = false; document.body.classList.add('pdp-lightbox-open');
      box.querySelector('.pdp-lightbox__close').focus();
      video.play().catch(() => { toggle.textContent = '▶ Play'; });
    };
    ctx.openVideo = () => {
      const m = C.mediaFor(ctx.product);
      if(m.demoVideo) ctx.openMedia({ src:m.demoVideo.src, poster:m.demoVideo.poster });
    };
    box.addEventListener('click', e => {
      if(e.target.closest('[data-lightbox-close]')) close();
      else if(e.target === img) img.classList.toggle('is-zoomed');
      else if(e.target.closest('[data-lightbox-toggle]')){
        if(video.ended){ video.currentTime = 0; video.play().catch(() => {}); }
        else if(video.paused) video.play().catch(() => {});
        else video.pause();
      }
      else if(e.target.closest('[data-lightbox-mute]')){
        video.muted = !video.muted;
        if(!video.muted && video.volume === 0){ video.volume = 1; volume.value = '1'; }
        mute.textContent = video.muted ? 'Sound off' : 'Sound on';
        mute.setAttribute('aria-label', video.muted ? 'Unmute video' : 'Mute video');
      }
      else if(e.target.closest('[data-lightbox-retry]')) ctx.openMedia({ src:video.getAttribute('data-retry-src') || video.src, poster:video.poster });
      else if(e.target.closest('[data-lightbox-replay]')){ video.currentTime = 0; video.play().catch(() => {}); }
      else if(e.target.closest('[data-lightbox-fullscreen]')){
        if(document.fullscreenElement) document.exitFullscreen().catch(() => {});
        else if(frame.requestFullscreen) frame.requestFullscreen().catch(() => {});
      }
    });
    seek.addEventListener('input', () => {
      if(video.duration){
        seeking = true;
        video.currentTime = (Number(seek.value) / 100) * video.duration;
      }
    });
    seek.addEventListener('change', () => { seeking = false; });
    video.addEventListener('seeked', () => { seeking = false; });
    box.addEventListener('input', e => {
      if(e.target === volume){
        video.volume = Number(volume.value);
        video.muted = video.volume === 0;
        mute.textContent = video.muted ? 'Sound off' : 'Sound on';
        mute.setAttribute('aria-label', video.muted ? 'Unmute video' : 'Mute video');
      }
    });
    video.addEventListener('loadedmetadata', () => {
      loading.hidden = true;
      timeEl.textContent = fmt(0) + ' / ' + fmt(video.duration);
    });
    video.addEventListener('canplay', () => { loading.hidden = true; errorBox.hidden = true; });
    video.addEventListener('timeupdate', () => {
      if(!seeking && video.duration) seek.value = String((video.currentTime / video.duration) * 100);
      timeEl.textContent = fmt(video.currentTime) + ' / ' + fmt(video.duration);
    });
    video.addEventListener('playing', () => { toggle.textContent = '❚❚'; replay.hidden = true; });
    video.addEventListener('pause', () => { toggle.textContent = '▶'; });
    video.addEventListener('ended', () => { toggle.textContent = '↻'; replay.hidden = false; });
    video.addEventListener('error', () => {
      if(box.hidden || !video.getAttribute('src')) return;
      loading.hidden = true; errorBox.hidden = false; toggle.textContent = '▶';
    });
    document.addEventListener('keydown', e => {
      if(e.key === 'Escape' && !box.hidden) close();
      if(!box.hidden && e.key === ' ' && e.target.tagName !== 'BUTTON' && e.target.tagName !== 'INPUT'){
        e.preventDefault(); toggle.click();
      }
    });
  }

  /* ---------- PDF-aligned reusable editorial components ---------- */
  /* Gallery overlay and secondary action are rendered inside ProductGallery. */
  function ProductGalleryOverlay(){ return ''; }
  function bindGalleryOverlay(root, ctx){
    const btn = root.querySelector('[data-gallery-action]');
    if(!btn) return;
    btn.addEventListener('click', () => {
      if(btn.dataset.galleryAction === 'video' && ctx.openVideo) ctx.openVideo();
      else if(btn.dataset.target){
        const el = document.querySelector(btn.dataset.target);
        if(el) el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
      }
    });
  }
  function ProductFeatureChecklist(ctx, data){
    if(!data || !data.whyPoints) return '';
    return `<div class="pdp-why-grid">` + data.whyPoints.map(([title,text]) =>
      `<article class="pdp-why-item"><h3>${title}</h3><p>${text}</p></article>`).join('') + '</div>' +
      (data.inlineFaq && data.inlineFaq.length ? `<div class="pdp-why-faq">${faqHTML(data.inlineFaq)}</div>` : '');
  }
  function ProductPromoBand(ctx, data){
    if(!data) return '';
    return `<div class="pdp-promo-band"><div><span class="pdp-promo-kicker">${data.eyebrow}</span>
      <h2>${data.heading}</h2><p>${data.text}</p></div>
      <a class="pdp-promo-cta" href="${data.target}">${data.cta} <span aria-hidden="true">→</span></a></div>`;
  }
  function ProductStatSplit(ctx, data){
    if(!data) return '';
    return `<div class="pdp-stat-split">
      <div class="pdp-stat-split__copy"><span class="pdp-eyebrow">${data.eyebrow}</span>
        <h2>${data.heading}</h2><p>${data.text}</p>
        <div class="pdp-big-stats">${data.stats.map(([v,k]) =>
          `<div><b>${v}</b><span>${k}</span></div>`).join('')}</div>
        <a class="pdp-inline-cta" href="${data.target}">${data.cta} <span aria-hidden="true">→</span></a>
      </div>
      <div class="pdp-stat-split__media"><img src="${data.image}" alt="${data.alt || ''}" loading="lazy" decoding="async"></div>
    </div>`;
  }
  function ProductStatBand(ctx, data){
    if(!data) return '';
    return `<div class="pdp-stat-band"><div class="pdp-stat-band__grid">${data.stats.map(([v,k]) =>
      `<div><b>${v}</b><span>${k}</span></div>`).join('')}</div>
      ${data.checks && data.checks.length ? `<ul class="pdp-stat-checks">${data.checks.map(c => `<li>${c}</li>`).join('')}</ul>` : ''}
    </div>`;
  }
  function ProductTabsAndVideo(ctx, data){
    if(!data || !data.tabs) return '';
    const story = (ctx.productData && ctx.productData.story) || [];
    const demo = C.mediaFor(ctx.product).demoVideo;
    return `<div class="pdp-tabs" data-pdp-tabs>
      <div class="pdp-tabs__bar" role="tablist" aria-label="Product highlights">${data.tabs.map(([label,i],k) =>
        `<button type="button" role="tab" class="pdp-tab${k === 0 ? ' is-active' : ''}"
          data-tab="${k}" aria-selected="${k === 0}" aria-controls="pdp-tab-panel">${label}</button>`).join('')}</div>
      <div class="pdp-tabs__panel" id="pdp-tab-panel" role="tabpanel">${story[0] ? `
        <div class="pdp-tab-media"><img src="${story[0].image}" alt="${story[0].alt || story[0].title}" loading="lazy" decoding="async"></div>
        <div class="pdp-tab-copy"><h3>${story[0].title}</h3><p>${story[0].text}</p></div>` : ''}</div>
      ${demo ? `<button type="button" class="pdp-video-card" data-open-demo aria-label="Play product demonstration for ${ctx.product.title}">
        <img src="${demo.poster}" alt="" loading="lazy" decoding="async">
        <span class="pdp-video-card__scrim" aria-hidden="true"></span>
        <span class="pdp-video-card__label">Official product video</span>
        <span class="pdp-video-card__play" aria-hidden="true">${playSVG}</span>
      </button>` : ''}
    </div>`;
  }
  function bindTabsAndVideo(root, ctx){
    const wrap = root.querySelector('[data-pdp-tabs]');
    if(!wrap) return;
    const story = (ctx.productData && ctx.productData.story) || [];
    const tabs = [...wrap.querySelectorAll('[data-tab]')];
    const panel = wrap.querySelector('#pdp-tab-panel');
    tabs.forEach(tab => tab.addEventListener('click', () => {
      const idx = Number(tab.dataset.tab);
      const item = story[ctx.tabMap ? ctx.tabMap[idx] : idx];
      if(!item) return;
      tabs.forEach(t => { const active = t === tab; t.classList.toggle('is-active', active); t.setAttribute('aria-selected', String(active)); });
      panel.innerHTML = `<div class="pdp-tab-media"><img src="${item.image}" alt="${item.alt || item.title}" loading="lazy" decoding="async"></div>
        <div class="pdp-tab-copy"><h3>${item.title}</h3><p>${item.text}</p></div>`;
    }));
    const vid = wrap.querySelector('[data-open-demo]');
    if(vid) vid.addEventListener('click', () => ctx.openVideo && ctx.openVideo());
  }
  function ProductEditorialBanner(ctx, data){
    if(!data) return '';
    return `<div class="pdp-editorial-banner">
      <div class="pdp-editorial-banner__copy"><span class="pdp-eyebrow">${data.eyebrow}</span>
        <h2>${data.heading}</h2><p>${data.text}</p>
        <a class="pdp-promo-cta" href="${data.target}">${data.cta} <span aria-hidden="true">→</span></a></div>
      <div class="pdp-editorial-banner__media"><img src="${data.image}" alt="${data.alt || ''}" loading="lazy" decoding="async"></div>
    </div>`;
  }
  function ProductBackerQuote(ctx, data){
    if(!data) return '';
    return `<div class="pdp-backer-quote">
      <div class="pdp-backer-quote__media"><img src="${data.image}" alt="${data.alt || ''}" loading="lazy" decoding="async"></div>
      <div class="pdp-backer-quote__copy"><span class="pdp-eyebrow">${data.eyebrow}</span>
        <div class="pdp-backer-stat"><b>${data.stat}</b><span>${data.statLabel}</span></div>
        <blockquote>“${data.quote}”</blockquote>
        <p class="meta">Source: ${data.attribution}</p>
      </div>
    </div>`;
  }
  function ProductTwoColumnFAQ(ctx, items){
    if(!items || !items.length) return '';
    return `<div class="pdp-faq-two"><div class="pdp-faq-two__head"><span class="pdp-eyebrow">Good to know</span>
      <h2>Any last <em>questions?</em></h2></div>
      <div class="pdp-faq-two__list">${faqHTML(items)}</div></div>`;
  }
  function ProductDetailedReviews(ctx, data){
    const p = ctx.product;
    const reviewCards = (data && data.reviews) ? data.reviews : [];
    return `<div class="pdp-detailed-reviews">
      <div class="pdp-detailed-reviews__head"><span class="pdp-eyebrow">Real experiences</span>
        <h2>Verified customer <em>reviews.</em></h2></div>
      ${p.rating ? `<div class="pdp-rating-summary"><b>${p.rating.toFixed(1)}</b>
        <div>${stars(p.rating)}<span>${p.reviews ? p.reviews + ' verified reviews' : 'Verified rating'}</span></div></div>` : ''}
      ${reviewCards.length ? `<div class="pdp-review-list">` + reviewCards.map(r => `
        <article class="pdp-review-card">
          <div class="pdp-review-card__top"><span class="pdp-review-avatar" aria-hidden="true">${r.name.split(' ').map(x => x[0]).slice(0,2).join('')}</span>
            <div><b>${r.name}</b><span class="pdp-review-verified">Verified store review · Volta MAX Cable</span></div>
            <span class="pdp-review-stars" aria-label="${r.rating} out of 5 stars">${stars(r.rating)}</span>
          </div>
          <h3>${r.text}</h3>
          <p class="meta">${r.date}</p>
        </article>`).join('') + '</div>' : ''}
      <a class="pdp-inline-cta" href="${(data && data.moreUrl) || STORE + '/pages/happy-customers'}" target="_blank" rel="noopener noreferrer">
        Read more verified reviews on voltacharger.com <span aria-hidden="true">↗</span></a>
    </div>`;
  }

  return {
    ProductGallery, bindGallery,
    ProductInformation,
    ProductVariantSelector, bindVariants,
    ProductPurchasePanel, bindPurchase,
    ProductFeatureSection,
    ProductStorySection, ProductChargingEstimates, ProductComparison, ProductTrust,
    ProductGalleryOverlay, bindGalleryOverlay, ProductFeatureChecklist, ProductPromoBand,
    ProductStatSplit, ProductStatBand, ProductTabsAndVideo, bindTabsAndVideo,
    ProductEditorialBanner, ProductBackerQuote, ProductTwoColumnFAQ, ProductDetailedReviews,
    ProductReviews,
    ProductFAQ,
    RelatedProducts,
    MobileStickyPurchaseBar, bindSticky,
    GalleryOverlays, bindLightbox
  };
})();
