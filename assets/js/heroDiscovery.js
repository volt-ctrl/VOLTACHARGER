/* ============================================================
   VOLTA — premium product discovery hero carousel
   Data-driven components: HeroCarousel, HeroProductSlide,
   ProductSpecifications, ProductDemo, CarouselIndicators,
   FeaturedCategoryCards.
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

  const specIcons = [
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 10v4"/><path d="M6 10v4M10 10v4"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L5 13h6l-1 9 9-12h-6z"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4"/></svg>'
  ];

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
      <a class="hd-cta" href="${productURL(s.product)}">Shop now
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg>
      </a>`;
  }
  function ProductSpecifications(s){
    return s.specs.slice(0,3).map(([label,sub],i) => `
      <div class="hd-spec">
        <span class="hd-spec-icon" aria-hidden="true">${specIcons[i % specIcons.length]}</span>
        <span class="hd-spec-text"><b>${label}</b><span>${sub}</span></span>
      </div>`).join('');
  }
  function ProductDemo(s){
    if(s.video){
      return `<button type="button" class="hd-demo hd-demo--launch" data-demo-open="${s.id}"
          aria-label="Play product demonstration for ${s.headline}">
        <img class="hd-demo-bg" src="${s.video.poster}" alt="" loading="lazy" aria-hidden="true">
        <img class="hd-demo-poster" src="${s.video.poster}" alt="${s.headline} product video cover" loading="lazy">
        <span class="hd-demo-play" aria-hidden="true">▶</span>
        <span class="hd-demo-badge">Watch product demo</span>
      </button>`;
    }
    return `<div class="hd-demo">
      <img src="${s.poster || s.product.image}" alt="${s.headline} in detail" loading="lazy">
      <span class="hd-demo-badge">Product view · No demo video</span>
    </div>`;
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

  /* ---------- on-demand product demo player ---------- */
  const modal = document.getElementById('hd-demo-modal');
  const demoVideo = document.getElementById('hd-demo-video');
  const demoTitle = document.getElementById('hd-demo-title');
  const demoLoading = document.getElementById('hd-demo-loading');
  const demoError = document.getElementById('hd-demo-error');
  const demoBtnToggle = modal && modal.querySelector('[data-demo-toggle]');
  const demoBtnMute = modal && modal.querySelector('[data-demo-mute]');
  const demoReplay = modal && modal.querySelector('[data-demo-replay]');
  const demoBar = document.getElementById('hd-demo-bar');
  let demoTrigger = null;
  let currentDemoId = null;

  function demoStop(){
    if(!demoVideo) return;
    demoVideo.pause();
    demoVideo.removeAttribute('src');
    demoVideo.load();
    if(demoLoading) demoLoading.hidden = false;
    if(demoError) demoError.hidden = true;
    if(demoReplay) demoReplay.hidden = true;
    if(demoBar) demoBar.style.width = '0%';
    currentDemoId = null;
  }
  function demoClose(restoreFocus){
    if(!modal || modal.hidden) return;
    demoStop();
    modal.hidden = true;
    document.body.classList.remove('hd-demo-open');
    if(restoreFocus && demoTrigger && document.contains(demoTrigger)) demoTrigger.focus();
    demoTrigger = null;
    resume();
  }
  function demoLoad(){
    if(!demoVideo || !currentDemoId) return;
    const s = slides.find(x => x.id === currentDemoId);
    if(!s || !s.video) return;
    demoLoading.hidden = false;
    demoError.hidden = true;
    demoReplay.hidden = true;
    demoVideo.addEventListener('canplay', () => {
      demoLoading.hidden = true;
      demoVideo.play().catch(() => {
        demoBtnToggle.textContent = '▶ Play';
        demoBtnToggle.setAttribute('aria-label', 'Play video');
      });
    }, { once:true });
    demoVideo.src = s.video.src;
    demoVideo.load();
  }
  function demoOpen(id, trigger){
    const s = slides.find(x => x.id === id);
    if(!modal || !demoVideo || !s || !s.video) return;
    demoStop();
    pause();
    demoTrigger = trigger;
    currentDemoId = id;
    demoTitle.textContent = s.headline;
    demoVideo.setAttribute('aria-label', s.headline + ' official product demonstration');
    demoVideo.muted = true;
    demoBtnMute.textContent = 'Sound off';
    demoBtnMute.setAttribute('aria-label', 'Unmute video');
    demoBtnToggle.textContent = '❚❚ Pause';
    demoBtnToggle.setAttribute('aria-label', 'Pause video');
    modal.hidden = false;
    document.body.classList.add('hd-demo-open');
    demoLoad();
    modal.querySelector('.hd-demo-modal__close').focus();
  }
  if(modal && demoVideo){
    demoVideo.addEventListener('canplay', () => { demoLoading.hidden = true; demoError.hidden = true; });
    demoVideo.addEventListener('playing', () => {
      demoLoading.hidden = true;
      demoReplay.hidden = true;
      demoBtnToggle.textContent = '❚❚ Pause';
      demoBtnToggle.setAttribute('aria-label', 'Pause video');
    });
    demoVideo.addEventListener('pause', () => {
      if(!demoVideo.ended){
        demoBtnToggle.textContent = '▶ Play';
        demoBtnToggle.setAttribute('aria-label', 'Play video');
      }
    });
    demoVideo.addEventListener('ended', () => {
      demoReplay.hidden = false;
      demoBtnToggle.textContent = '↻ Replay';
      demoBtnToggle.setAttribute('aria-label', 'Replay video');
    });
    demoVideo.addEventListener('error', () => {
      demoLoading.hidden = true;
      demoError.hidden = false;
      demoBtnToggle.textContent = '▶ Play';
      demoBtnToggle.setAttribute('aria-label', 'Play video');
    });
    demoVideo.addEventListener('timeupdate', () => {
      if(demoVideo.duration) demoBar.style.width = (demoVideo.currentTime / demoVideo.duration * 100) + '%';
    });
    stage.addEventListener('click', e => {
      const btn = e.target.closest('[data-demo-open]');
      if(btn) demoOpen(btn.dataset.demoOpen, btn);
    });
    modal.addEventListener('click', e => {
      if(e.target.closest('[data-demo-close]')) demoClose(true);
      else if(e.target.closest('[data-demo-toggle]')){
        if(demoVideo.ended || !demoVideo.getAttribute('src')) demoLoad();
        else if(demoVideo.paused) demoVideo.play().catch(() => {});
        else demoVideo.pause();
      }
      else if(e.target.closest('[data-demo-mute]')){
        demoVideo.muted = !demoVideo.muted;
        demoBtnMute.textContent = demoVideo.muted ? 'Sound off' : 'Sound on';
        demoBtnMute.setAttribute('aria-label', demoVideo.muted ? 'Unmute video' : 'Mute video');
      }
      else if(e.target.closest('[data-demo-retry]')) demoLoad();
      else if(e.target.closest('[data-demo-replay]')){
        demoVideo.currentTime = 0;
        demoVideo.play().catch(() => {});
      }
    });
    document.addEventListener('keydown', e => {
      if(e.key === 'Escape' && !modal.hidden) demoClose(true);
    });
  }

  /* ---------- controller ---------- */
  let index = 0;
  let timer = null;
  let paused = false;
  let resumeTimer = null;
  let startX = null;
  let swapTimer = null;

  function paint(i, animate){
    const s = slides[i];
    const apply = () => {
      if(currentDemoId) demoClose(false);
      copy.innerHTML = HeroProductSlide(s);
      const heroImg = (typeof HERO_IMAGES !== 'undefined' && HERO_IMAGES[s.id]) || s.product.image;
      visual.innerHTML =
        `<img class="hd-img" src="${heroImg}" alt="${s.product.cardName || s.product.title}" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'}>`;
      side.innerHTML = ProductSpecifications(s) + ProductDemo(s);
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
  function pause(){ paused = true; stop(); }
  function resume(){ paused = false; start(); }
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
      if(demoVideo && !demoVideo.paused) demoVideo.pause();
    } else start();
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
