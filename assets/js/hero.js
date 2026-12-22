/* ============================================================
   VOLTA — Christmas deals hero carousel
   Slides, prices, discounts and links are rendered from data.js.
   No hardcoded promotional figures.
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {

  const root = document.getElementById('hero-carousel');
  const track = document.getElementById('hero-track');
  const pager = document.getElementById('hero-pagination');
  if(!root || !track || typeof CHRISTMAS_DEALS === 'undefined') return;

  const deals = CHRISTMAS_DEALS.map(d => {
    const p = productBy(d.id);
    if(!p) return null;
    const pack = p.options && p.options.pack ? p.options.pack[0] : null;
    const amount = pack ? pack.price : p.price.amount;
    const wasAmount = pack ? pack.was : p.price.was;
    const now = (p.price.from ? 'From ' : '') + money({ amount, currency:p.price.currency });
    const was = wasAmount ? money({ amount:wasAmount, currency:p.price.currency }) : null;
    const discount = wasAmount
      ? (p.price.currency === 'GBP' ? Math.round : Math.ceil)((1 - amount / wasAmount) * 100)
      : null;
    const variants = p.options
      ? Object.keys(p.options).map(k => p.options[k].join(' / ')).join(' · ')
      : '';
    return { ...d, product:p, now, was, discount, variants, href:productURL(p) };
  }).filter(Boolean);

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const arrows = Array.from(root.querySelectorAll('.hero-arrow'));

  /* ---------- render slides and pagination ---------- */
  track.innerHTML = deals.map((d,i) => `
    <article class="hero-slide${i === 0 ? ' is-active' : ''}" id="deal-slide-${i}"
      aria-label="Christmas deal ${i + 1} of ${deals.length}: ${d.product.cardName || d.product.title}"
      ${i === 0 ? '' : 'aria-hidden="true" inert'}>
      <span class="hero-ghost" aria-hidden="true">${(d.product.cardName || d.product.title).toUpperCase()}</span>
      <div class="hero-slide-inner">
        <div class="hero-copy">
          <span class="deal-label"><span class="deal-spark" aria-hidden="true">✦</span> Christmas deals</span>
          <span class="deal-discount">${d.discount ? d.discount + '% Off' : ''}</span>
          ${i === 0 ? '<h1 class="deal-headline">' + d.headline + '</h1>' : '<h2 class="deal-headline">' + d.headline + '</h2>'}
          <p class="deal-product">${d.product.cardName || d.product.title}<span class="deal-sub"> · ${d.label}</span></p>
          <p class="hero-lead">${d.story}</p>
          <p class="deal-prices">
            <span class="deal-now">${d.now}</span>
            ${d.was ? '<span class="deal-was">' + d.was + '</span>' : ''}
            ${d.variants ? '<span class="deal-variants">' + d.variants + '</span>' : ''}
          </p>
          <a class="btn w deal-cta" href="${d.href}">Shop the deal
            <i><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><use href="#ar"/></svg></i>
          </a>
        </div>
        <div class="hero-product">
          <span class="deal-halo" aria-hidden="true"></span>
          <span class="xmas-ribbon" aria-hidden="true"></span>
          <img src="${d.product.image}" alt="${d.product.cardName || d.product.title}"
            width="1080" height="1080" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'}>
        </div>
      </div>
    </article>`).join('');

  pager.innerHTML = `
    <div class="hero-dots">
      ${deals.map((d,i) => `<button class="hero-dot${i === 0 ? ' is-active' : ''}" data-go="${i}"
        aria-label="Go to deal ${i + 1}: ${d.product.cardName || d.product.title}"
        ${i === 0 ? 'aria-current="true"' : ''}><span>${String(i + 1).padStart(2,'0')}</span></button>`).join('')}
    </div>`;

  const slides = Array.from(track.querySelectorAll('.hero-slide'));
  const dots = Array.from(pager.querySelectorAll('.hero-dot'));

  let index = 0;
  let timer = null;
  let paused = false;
  let startX = null;
  let resumeTimer = null;

  function go(next){
    index = (next + slides.length) % slides.length;
    track.style.transform = 'translateX(-' + (index * 100) + '%)';
    root.dataset.index = String(index);
    slides.forEach((slide, i) => {
      const active = i === index;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', String(!active));
      if(active) slide.removeAttribute('inert');
      else slide.setAttribute('inert','');
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle('is-active', i === index);
      if(i === index) dot.setAttribute('aria-current','true');
      else dot.removeAttribute('aria-current');
    });
  }

  function stop(){ if(timer){ clearInterval(timer); timer = null; } }
  function start(){
    stop();
    if(reduce || paused || document.hidden) return;
    timer = window.setInterval(() => go(index + 1), 6500);
  }
  function pause(){ paused = true; stop(); }
  function resume(){ paused = false; start(); }
  function pauseSoon(){
    pause();
    window.clearTimeout(resumeTimer);
    resumeTimer = window.setTimeout(resume, 2500);
  }

  dots.forEach(dot => dot.addEventListener('click', () => { go(Number(dot.dataset.go)); pauseSoon(); }));
  arrows.forEach(arrow => arrow.addEventListener('click', () => { go(index + Number(arrow.dataset.dir)); pauseSoon(); }));

  root.addEventListener('mouseenter', pause);
  root.addEventListener('mouseleave', () => { window.clearTimeout(resumeTimer); resumeTimer = window.setTimeout(resume, 900); });
  root.addEventListener('focusin', pause);
  root.addEventListener('focusout', () => { window.clearTimeout(resumeTimer); resumeTimer = window.setTimeout(resume, 900); });

  root.addEventListener('touchstart', e => {
    startX = e.touches[0].clientX;
    pause();
  }, { passive:true });
  root.addEventListener('touchend', e => {
    if(startX !== null){
      const dx = e.changedTouches[0].clientX - startX;
      if(Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
      startX = null;
    }
    window.clearTimeout(resumeTimer);
    resumeTimer = window.setTimeout(resume, 2500);
  }, { passive:true });

  root.tabIndex = 0;
  root.addEventListener('keydown', e => {
    if(e.key === 'ArrowRight'){ e.preventDefault(); go(index + 1); pauseSoon(); }
    if(e.key === 'ArrowLeft'){ e.preventDefault(); go(index - 1); pauseSoon(); }
  });
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());

  go(0);
  start();
});
