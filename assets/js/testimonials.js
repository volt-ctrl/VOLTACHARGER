/* ============================================================
   VOLTA — horizontal testimonial carousel
   Uses only genuine reviews from REVIEWS in data.js.
   Leading/trailing clones create a seamless edge-continuation effect.
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {

  const viewport = document.getElementById('testimonial-carousel');
  const track = document.getElementById('testimonial-track');
  const dotHost = document.getElementById('testimonial-dots');
  const arrows = Array.from(document.querySelectorAll('.tm-arrow'));
  if(!viewport || !track || typeof REVIEWS === 'undefined' || !REVIEWS.length) return;

  const starSVG = '<svg viewBox="0 0 24 24"><path d="M12 2.3l2.7 6.1 6.6.6-5 4.4 1.5 6.5L12 16.6 6.2 19.9l1.5-6.5-5-4.4 6.6-.6z"/></svg>';
  const cardHTML = (r, i, clone) => `
    <figure class="tm-card"${clone ? ' aria-hidden="true"' : ` aria-label="Testimonial ${i + 1} of ${REVIEWS.length}"`}>
      <span class="tm-quote" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M9.5 6C6.5 7.3 4.8 9.9 4.8 13.2c0 2.6 1.5 4.4 3.6 4.4 1.9 0 3.3-1.4 3.3-3.2 0-1.8-1.3-3.1-3-3.1-.3 0-.6 0-.9.1.4-1.5 1.4-2.7 2.9-3.4L9.5 6zm9.2 0c-3 1.3-4.7 3.9-4.7 7.2 0 2.6 1.5 4.4 3.6 4.4 1.9 0 3.3-1.4 3.3-3.2 0-1.8-1.3-3.1-3-3.1-.3 0-.6 0-.9.1.4-1.5 1.4-2.7 2.9-3.4L18.7 6z"/></svg>
      </span>
      <blockquote>${r.text}</blockquote>
      <figcaption>
        <span class="tm-avatar" aria-hidden="true">${r.name.split(' ').map(x => x[0]).slice(0,2).join('')}</span>
        <span class="tm-person">
          <b>${r.name}</b>
          <span>Verified · ${r.date} · Volta MAX Cable</span>
        </span>
        <span class="tm-stars" aria-label="${r.rating} out of 5 stars">${starSVG.repeat(r.rating)}</span>
      </figcaption>
    </figure>`;

  const n = REVIEWS.length;
  track.innerHTML =
    cardHTML(REVIEWS[n - 2], n - 2, true) + cardHTML(REVIEWS[n - 1], n - 1, true) +
    REVIEWS.map((r, i) => cardHTML(r, i, false)).join('') +
    cardHTML(REVIEWS[0], 0, true) + cardHTML(REVIEWS[1], 1, true);

  dotHost.innerHTML = REVIEWS.map((_, i) =>
    `<button class="tm-dot${i === 0 ? ' is-active' : ''}" data-index="${i}"
      aria-label="Go to testimonial ${i + 1}"${i === 0 ? ' aria-current="true"' : ''}></button>`).join('');

  const cards = Array.from(track.querySelectorAll('.tm-card'));
  const dots = Array.from(dotHost.querySelectorAll('.tm-dot'));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let index = 0;
  let wrapAfter = null;
  let dragging = false;
  let startX = 0;
  let startOffset = 0;
  let moved = 0;

  const metrics = () => {
    const w = cards[1].getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 0;
    return { step: w + gap, width: viewport.clientWidth };
  };
  const offsetFor = domIndex => {
    const { step, width } = metrics();
    const w = cards[domIndex].getBoundingClientRect().width;
    return width / 2 - (domIndex * step + w / 2);
  };
  const setPos = (domIndex, animate) => {
    track.style.transition = animate && !reduce ? 'transform var(--t-slow) var(--ease)' : 'none';
    track.style.transform = 'translate3d(' + offsetFor(domIndex) + 'px,0,0)';
  };
  const syncUI = () => {
    dots.forEach((d, i) => {
      d.classList.toggle('is-active', i === index);
      if(i === index) d.setAttribute('aria-current','true');
      else d.removeAttribute('aria-current');
    });
    cards.forEach((c, j) => c.classList.toggle('is-active', j === index + 2));
  };
  const go = next => {
    const target = (next + n) % n;
    wrapAfter = null;
    let domTarget = target + 2;
    if(index === n - 1 && target === 0){ domTarget = n + 2; wrapAfter = 0; }
    if(index === 0 && target === n - 1){ domTarget = 1; wrapAfter = n - 1; }
    index = target;
    setPos(domTarget, true);
    syncUI();
  };

  track.addEventListener('transitionend', e => {
    if(e.propertyName !== 'transform' || wrapAfter === null) return;
    const reset = wrapAfter;
    wrapAfter = null;
    setPos(reset + 2, false);
    void track.offsetWidth;
  });

  viewport.addEventListener('pointerdown', e => {
    dragging = true;
    moved = 0;
    startX = e.clientX;
    startOffset = offsetFor(index + 2);
    viewport.setPointerCapture(e.pointerId);
    track.style.transition = 'none';
    viewport.classList.add('dragging');
  });
  viewport.addEventListener('pointermove', e => {
    if(!dragging) return;
    moved = e.clientX - startX;
    track.style.transform = 'translate3d(' + (startOffset + moved) + 'px,0,0)';
  });
  const endDrag = () => {
    if(!dragging) return;
    dragging = false;
    viewport.classList.remove('dragging');
    if(Math.abs(moved) > 60) go(index + (moved < 0 ? 1 : -1));
    else { setPos(index + 2, true); syncUI(); }
    moved = 0;
  };
  viewport.addEventListener('pointerup', endDrag);
  viewport.addEventListener('pointercancel', endDrag);

  dots.forEach(d => d.addEventListener('click', () => go(Number(d.dataset.index))));
  arrows.forEach(a => a.addEventListener('click', () => go(index + Number(a.dataset.dir))));
  viewport.addEventListener('keydown', e => {
    if(e.key === 'ArrowRight'){ e.preventDefault(); go(index + 1); }
    if(e.key === 'ArrowLeft'){ e.preventDefault(); go(index - 1); }
  });

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => setPos(index + 2, false), 80);
  });

  setPos(2, false);
  syncUI();
});
