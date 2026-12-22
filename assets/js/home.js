/* Homepage behaviour */
document.addEventListener('DOMContentLoaded', () => {

  /* proof-line stars (Trustpilot green, proof line only) */
  const starSVG = '<svg viewBox="0 0 24 24"><path d="M12 2.3l2.7 6.1 6.6.6-5 4.4 1.5 6.5L12 16.6 6.2 19.9l1.5-6.5-5-4.4 6.6-.6z"/></svg>';
  document.querySelectorAll('[data-stars]').forEach(el => {
    el.innerHTML = starSVG.repeat(parseInt(el.getAttribute('data-stars'),10) || 5);
  });

  /* Special Holiday Offer — products and prices come from data.js */
  const holiday = document.getElementById('holiday-products');
  if(holiday) holiday.innerHTML = ['zero','max-cable-only','extension','carry-case']
    .map(id => holidayCardHTML(productBy(id))).join('');

  /* complementary products */
  const bundles = document.getElementById('bundles');
  if(bundles) bundles.innerHTML = ['voltago','gan-140','carry-case'].map(id => productCardHTML(productBy(id))).join('');

  /* FAQs */
  const faqs = document.getElementById('faqs');
  if(faqs) faqs.innerHTML = faqHTML(FAQS);

  /* holiday product demonstration: hover on desktop, tap on touch.
     Only cards with a verified video URL in data.js participate. */
  const demos = Array.from(document.querySelectorAll('.holiday-card[data-demo]'));
  if(demos.length){
    const stop = card => {
      const v = card.querySelector('.hc-video');
      if(v){ v.pause(); }
      card.classList.remove('playing');
      const btn = card.querySelector('.hc-demo-toggle');
      if(btn) btn.setAttribute('aria-pressed','false');
    };
    const play = card => {
      demos.forEach(other => { if(other !== card) stop(other); });
      const v = card.querySelector('.hc-video');
      if(!v) return;
      if(!v.getAttribute('src')) v.setAttribute('src', v.dataset.src);
      card.classList.add('playing');
      const btn = card.querySelector('.hc-demo-toggle');
      if(btn) btn.setAttribute('aria-pressed','true');
      v.play().catch(() => stop(card));
    };
    demos.forEach(card => {
      card.addEventListener('mouseenter', () => {
        if(window.matchMedia('(hover:hover)').matches) play(card);
      });
      card.addEventListener('mouseleave', () => {
        if(window.matchMedia('(hover:hover)').matches) stop(card);
      });
      const btn = card.querySelector('.hc-demo-toggle');
      if(btn) btn.addEventListener('click', e => {
        e.preventDefault();
        e.stopPropagation();
        card.classList.contains('playing') ? stop(card) : play(card);
      });
    });
  }

  /* testimonials: only verified reviews from data.js */
  const testimonials = document.getElementById('testimonials');
  if(testimonials){
    testimonials.innerHTML = REVIEWS.map(r => `
      <figure class="testimonial">
        <span class="stars" role="img" aria-label="${r.rating} out of 5 stars">${starSVG.repeat(r.rating)}</span>
        <blockquote>${r.text}</blockquote>
        <figcaption><b>${r.name}</b><span>Verified · ${r.date}</span></figcaption>
      </figure>`).join('');
  }

  /* before / after comparison slider: mouse drag, touch swipe and keyboard */
  const ba = document.getElementById('before-after');
  if(ba){
    const range = document.getElementById('ba-range');
    const after = ba.querySelector('.after');
    const line = ba.querySelector('.ba-line');
    const handle = ba.querySelector('.ba-handle');
    const update = () => {
      const v = range.value;
      after.style.clipPath = 'inset(0 0 0 ' + v + '%)';
      line.style.left = v + '%';
      handle.style.left = v + '%';
    };
    const setFromX = x => {
      const rect = ba.getBoundingClientRect();
      const v = Math.max(0, Math.min(100, Math.round(((x - rect.left) / rect.width) * 100)));
      range.value = v;
      update();
    };
    let dragging = false;
    ba.addEventListener('pointerdown', e => {
      dragging = true;
      ba.setPointerCapture(e.pointerId);
      setFromX(e.clientX);
    });
    ba.addEventListener('pointermove', e => { if(dragging) setFromX(e.clientX); });
    ba.addEventListener('pointerup', () => { dragging = false; });
    ba.addEventListener('pointercancel', () => { dragging = false; });
    range.addEventListener('input', update);
    update();
  }

  /* sticky buy bar on phones, after the hero */
  const bar = document.createElement('div');
  bar.className = 'stickybuy';
  bar.id = 'stickybuy';
  bar.innerHTML = '<strong>Volta MAX Lite</strong>' +
    '<a class="btn sm" href="https://www.voltacharger.com/products/volta-max-240w-cable">Buy 2, Get 3 <i><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><use href="#ar"/></svg></i></a>';
  document.body.appendChild(bar);
  const hero = document.querySelector('.hero-carousel');
  if(hero && 'IntersectionObserver' in window){
    new IntersectionObserver(entries => {
      bar.classList.toggle('show', !entries[0].isIntersecting);
    }, { threshold:0.1 }).observe(hero);
  }
});
