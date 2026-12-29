/* ============================================================
   VOLTA — premium product discovery hero carousel
   Data-driven components: HeroCarousel, HeroProductSlide,
   ProductSpecifications, ProductPreview (silent on-slide video),
   ProductDemo (modal), CarouselIndicators, FeaturedCategoryCards.
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {

  const stage = document.getElementById('hd-stage');
  const rail = document.getElementById('hd-indicators');
  const copy = document.getElementById('hd-copy');
  const visual = document.getElementById('hd-visual');
  const side = document.getElementById('hd-side');
  const catHost = document.getElementById('hd-categories');
  if(!stage || typeof HERO_PRODUCTS === 'undefined' || !HERO_PRODUCTS.length) return;

  const slides = HERO_PRODUCTS.map(s => ({ ...s, product: productBy(s.id) })).filter(s => s.product);
  const n = slides.length;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Compact, product-relevant feature icons — chosen from the verified
     label/sub-label of each specification, not a fixed rotation. */
  const featureIcons = {
    battery:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 10v4"/><path d="M6 10v4M10 10v4"/></svg>',
    bolt:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L5 13h6l-1 9 9-12h-6z"/></svg>',
    ports:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4"/></svg>',
    data:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17V7M7 7L4 10M7 7l3 3"/><path d="M17 7v10M17 17l3-3M17 17l-3-3"/></svg>',
    monitor:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg>',
    magnet:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4v8a6 6 0 0 0 12 0V4"/><path d="M6 9h4M14 9h4"/></svg>',
    plug:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 2v6M15 2v6"/><path d="M6 8h12v3a6 6 0 0 1-12 0z"/><path d="M12 17v5"/></svg>',
    size:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M9 4v16M4 9h16"/></svg>',
    ruler:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 15L15 3l6 6L9 21z"/><path d="M7 11l2 2M11 7l2 2M11 15l2 2"/></svg>'
  };
  function specIcon(label, sub){
    const t = (label + ' ' + sub).toLowerCase();
    if(/mah|capacity/.test(t)) return featureIcons.battery;
    if(/length|0\.5|1\.5/.test(t)) return featureIcons.ruler;
    if(/gbps|data transfer/.test(t)) return featureIcons.data;
    if(/4k|display/.test(t)) return featureIcons.monitor;
    if(/\d+w\b|watt/.test(t)) return featureIcons.bolt;
    if(/tip|magnet/.test(t)) return featureIcons.magnet;
    if(/device|phones|tablets|at once/.test(t)) return featureIcons.ports;
    if(/usb-c|connector|straight/.test(t)) return featureIcons.plug;
    if(/compact|wall/.test(t)) return featureIcons.size;
    return featureIcons.bolt;
  }

  /* ---------- reusable components ---------- */
  function CarouselIndicators(){
    rail.innerHTML = slides.map((s,i) => `
      <button class="hd-indicator${i === 0 ? ' is-active' : ''}" role="tab"
        data-index="${i}" aria-selected="${i === 0}"
        aria-label="Show ${s.product.cardName || s.product.title}">${String(i + 1).padStart(2,'0')}</button>`).join('');
  }
  function HeroProductSlide(s){
    return `
      <span class="hd-eyebrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19"/></svg>${s.category}</span>
      <h1 class="hd-title">${s.headline}</h1>
      <p class="hd-desc">${s.description}</p>
      <a class="hd-cta" href="${s.url || productURL(s.product)}">Shop now
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg>
      </a>`;
  }
  function ProductSpecifications(s){
    return s.specs.slice(0,3).map(([label,sub],i) => `
      <div class="hd-spec${i === 0 ? ' hd-spec--key' : ''}">
        <span class="hd-spec-icon" aria-hidden="true">${specIcon(label,sub)}</span>
        <span class="hd-spec-text"><b>${label}</b><span>${sub}</span></span>
      </div>`).join('');
  }
  /* Silent product preview: a muted, looping video that only loads for the
     active slide. It is a visual showcase with no player controls; the
     outlined CTA below it opens the full-video modal. Products without a
     verified official video keep their product image presentation only. */
  function ProductPreview(s){
    const name = s.product.cardName || s.product.title;
    if(s.video){
      const heroImg = (typeof HERO_IMAGES !== 'undefined' && HERO_IMAGES[s.id]) || s.product.image;
      return `<div class="hd-preview hd-preview--video">
        <img class="hd-preview__bg" src="${s.video.poster}" alt="" aria-hidden="true" loading="lazy">
        <img class="hd-preview__img" src="${heroImg}" alt="${name}" loading="lazy">
        <video class="hd-preview__video" data-preview-video muted playsinline loop preload="none"
          poster="${s.video.poster}" tabindex="-1" aria-hidden="true"></video>
      </div>`;
    }
    return `<div class="hd-preview hd-preview--static">
      <img class="hd-preview__bg" src="${s.poster}" alt="" aria-hidden="true" loading="lazy">
      <img class="hd-preview__img" src="${s.poster}" alt="${name}" loading="lazy">
    </div>`;
  }
  function ProductDemoCTA(s){
    if(!s.video) return '';
    return `<button type="button" class="hd-demo-cta" data-demo-open="${s.id}"
        aria-label="Watch product demo for ${s.product.cardName || s.product.title}">
      <span>Watch Product Demo</span><span class="hd-demo-cta__arrow" aria-hidden="true">→</span>
    </button>`;
  }
  function FeaturedCategoryCards(){
    const items = [
      { id:'gan-140', title:'Wall Charger', desc:'Fast, reliable power for all your devices.' },
      { id:'max-cable', title:'Charging Cable', desc:'Durable, magnetic and built to last.' },
      { id:'carry-case', title:'Carry Case', desc:'Keep your cable and tips together.' }
    ];
    catHost.innerHTML = items.map(it => {
      const p = productBy(it.id);
      const catImg = (typeof HERO_IMAGES !== 'undefined' && HERO_IMAGES[it.id]) || p.image;
      return `<a class="hd-cat" href="${productURL(p)}">
        <img src="${catImg}" alt="" loading="lazy">
        <span class="hd-cat-copy"><b>${it.title}</b><span>${it.desc}</span></span>
        <span class="hd-cat-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg></span>
      </a>`;
    }).join('');
  }

  /* ---------- shared homepage / product demo player ---------- */
  function previewNode(){ return side.querySelector('[data-preview-video]'); }
  function previewStop(){
    const video = previewNode();
    if(video && !video.paused) video.pause();
  }
  function previewStart(){
    const video = previewNode();
    if(!video) return;
    const slide = slides[index];
    if(!slide || !slide.video || reduce || (modal && !modal.hidden)) return;
    if(video.dataset.loaded !== slide.id){
      video.dataset.loaded = slide.id;
      video.src = slide.video.src;
    }
    video.play().catch(() => {});
  }
  if(side){
    side.addEventListener('playing', event => {
      if(event.target.matches && event.target.matches('[data-preview-video]')){
        const preview = event.target.closest('.hd-preview');
        if(preview) preview.classList.add('is-live');
      }
    }, true);
    side.addEventListener('error', event => {
      if(event.target.matches && event.target.matches('[data-preview-video]')){
        const preview = event.target.closest('.hd-preview');
        if(preview) preview.classList.remove('is-live');
      }
    }, true);
  }

  let currentDemoId = null;
  const videoPlayer = VoltaVideoModal.mount({
    idPrefix:'hd-demo',
    onClose: ({ restoreFocus } = {}) => {
      currentDemoId = null;
      resume();
      if(restoreFocus) previewStart();
    }
  });
  const modal = videoPlayer.element;
  const demoVideo = videoPlayer.video;

  function demoClose(restoreFocus = true){ videoPlayer.close(restoreFocus); }
  function demoOpen(id, trigger){
    const s = slides.find(x => x.id === id);
    if(!s || !s.video) return;
    previewStop();
    pause();
    currentDemoId = id;
    videoPlayer.open({
      src:s.video.src, poster:s.video.poster, title:s.headline,
      kicker:'OFFICIAL PRODUCT DEMONSTRATION', autoplay:true, muted:true
    }, trigger);
  }
  stage.addEventListener('click', e => {
    const btn = e.target.closest('[data-demo-open]');
    if(btn) demoOpen(btn.dataset.demoOpen, btn);
  });

  /* ---------- controller ---------- */
  let index = 0;
  let timer = null;
  let paused = false;
  let resumeTimer = null;
  let startX = null;
  let swapTimer = null;

  function paint(i, animate){
    const s = slides[i];
    previewStop();
    const apply = () => {
      if(currentDemoId) demoClose(false);
      copy.innerHTML = HeroProductSlide(s);
      const heroImg = (typeof HERO_IMAGES !== 'undefined' && HERO_IMAGES[s.id]) || s.product.image;
      visual.innerHTML =
        `<img class="hd-img" src="${heroImg}" alt="${s.product.cardName || s.product.title}" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'}>`;
      side.innerHTML = ProductSpecifications(s) + ProductPreview(s) + ProductDemoCTA(s);
      previewStart();
      if(animate && !reduce){
        requestAnimationFrame(() => visual.classList.remove('is-changing'));
      }
    };
    clearTimeout(swapTimer);
    if(animate && !reduce){
      visual.classList.add('is-changing');
      swapTimer = setTimeout(apply, 180);
    } else apply();

    Array.from(rail.querySelectorAll('.hd-indicator')).forEach((b,k) => {
      b.classList.toggle('is-active', k === i);
      b.setAttribute('aria-selected', String(k === i));
      b.tabIndex = k === i ? 0 : -1;
    });
    stage.setAttribute('aria-label', s.headline);
  }
  function go(next, manual){
    index = (next + n) % n;
    paint(index, true);
    if(manual) pauseSoon();
  }
  function stop(){ if(timer){ clearInterval(timer); timer = null; } }
  function start(){
    stop();
    if(reduce || paused || document.hidden) return;
    timer = setInterval(() => go(index + 1, false), 7000);
  }
  function pause(){ paused = true; stop(); clearTimeout(resumeTimer); }
  function resume(){
    /* never restart the auto-advance while the full-video modal is open */
    if(modal && !modal.hidden) return;
    paused = false; start();
  }
  function pauseSoon(){
    pause();
    clearTimeout(resumeTimer);
    resumeTimer = setTimeout(resume, 3000);
  }

  CarouselIndicators();
  FeaturedCategoryCards();
  paint(0, false);
  start();

  rail.addEventListener('click', e => {
    const b = e.target.closest('.hd-indicator');
    if(b) go(Number(b.dataset.index), true);
  });
  rail.addEventListener('keydown', e => {
    if(e.key === 'ArrowRight' || e.key === 'ArrowDown'){ e.preventDefault(); go(index + 1, true); rail.children[index].focus(); }
    if(e.key === 'ArrowLeft' || e.key === 'ArrowUp'){ e.preventDefault(); go(index - 1, true); rail.children[index].focus(); }
  });
  stage.addEventListener('mouseenter', pause);
  stage.addEventListener('mouseleave', () => { clearTimeout(resumeTimer); resumeTimer = setTimeout(resume, 1000); });
  stage.addEventListener('focusin', pause);
  stage.addEventListener('focusout', () => { clearTimeout(resumeTimer); resumeTimer = setTimeout(resume, 1000); });
  stage.addEventListener('touchstart', e => { startX = e.touches[0].clientX; pause(); }, { passive:true });
  stage.addEventListener('touchend', e => {
    if(startX !== null){
      const dx = e.changedTouches[0].clientX - startX;
      if(Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1), true);
      startX = null;
    }
    clearTimeout(resumeTimer);
    resumeTimer = setTimeout(resume, 3000);
  }, { passive:true });
  stage.tabIndex = 0;
  stage.addEventListener('keydown', e => {
    if(e.key === 'ArrowRight' || e.key === 'ArrowDown'){ e.preventDefault(); go(index + 1, true); }
    if(e.key === 'ArrowLeft' || e.key === 'ArrowUp'){ e.preventDefault(); go(index - 1, true); }
  });
  document.addEventListener('visibilitychange', () => {
    if(document.hidden){
      stop();
      previewStop();
      if(demoVideo && !demoVideo.paused) demoVideo.pause();
    } else {
      start();
      previewStart();
    }
  });

  /* Warm the next slide's image while idle, without loading all media at once */
  if('requestIdleCallback' in window){
    requestIdleCallback(() => {
      const next = slides[(index + 1) % n];
      const img = new Image();
      img.src = (typeof HERO_IMAGES !== 'undefined' && HERO_IMAGES[next.id]) || next.product.image;
    });
  }
});
