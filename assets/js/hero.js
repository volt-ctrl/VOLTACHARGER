/* ============================================================
   VOLTA — hero carousel and interactive Christmas gift box
   Only touches the hero; all other homepage behaviour is unchanged.
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {

  const root = document.getElementById('hero-carousel');
  if(!root) return;

  const track = document.getElementById('hero-track');
  const slides = Array.from(root.querySelectorAll('.hero-slide'));
  const dots = Array.from(root.querySelectorAll('.hero-dot'));
  const arrows = Array.from(root.querySelectorAll('.hero-arrow'));
  const gift = document.getElementById('gift');
  const giftToggle = document.getElementById('gift-toggle');
  const giftClose = document.getElementById('gift-close');
  const giftReveal = document.getElementById('gift-reveal');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let index = 0;
  let timer = null;
  let paused = false;
  let startX = null;
  let resumeTimer = null;

  /* ---------- gift box ---------- */
  function openGift(){
    if(!gift) return;
    giftReveal.hidden = false;
    void giftReveal.offsetWidth; /* force reflow so the transition starts from the closed state */
    gift.classList.add('open');
    giftToggle.setAttribute('aria-expanded','true');
    if(giftClose) giftClose.focus();
  }
  function closeGift(){
    if(!gift || giftToggle.getAttribute('aria-expanded') !== 'true') return;
    gift.classList.remove('open');
    giftToggle.setAttribute('aria-expanded','false');
    window.setTimeout(() => { if(!gift.classList.contains('open')) giftReveal.hidden = true; }, 320);
    giftToggle.focus();
  }
  if(giftToggle){
    giftToggle.addEventListener('click', () => {
      giftToggle.getAttribute('aria-expanded') === 'true' ? closeGift() : openGift();
      pauseSoon();
    });
  }
  if(giftClose) giftClose.addEventListener('click', () => { closeGift(); pauseSoon(); });
  document.addEventListener('keydown', e => {
    if(e.key === 'Escape' && gift && giftToggle.getAttribute('aria-expanded') === 'true') closeGift();
  });

  /* ---------- carousel ---------- */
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
    if(index !== 0) closeGift();
  }

  function stop(){ if(timer){ clearInterval(timer); timer = null; } }
  function start(){
    stop();
    if(reduce || paused || document.hidden) return;
    timer = window.setInterval(() => go(index + 1), 6000);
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
