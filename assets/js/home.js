/* Homepage behaviour */
document.addEventListener('DOMContentLoaded', () => {

  /* proof-line stars (Trustpilot green, proof line only) */
  const starSVG = '<svg viewBox="0 0 24 24"><path d="M12 2.3l2.7 6.1 6.6.6-5 4.4 1.5 6.5L12 16.6 6.2 19.9l1.5-6.5-5-4.4 6.6-.6z"/></svg>';
  document.querySelectorAll('[data-stars]').forEach(el => {
    el.innerHTML = starSVG.repeat(parseInt(el.getAttribute('data-stars'),10) || 5);
  });

  /* category discovery */
  const cats = document.getElementById('categories');
  if(cats){
    cats.innerHTML = CATEGORIES.map(c => `<a class="cat" href="collection.html?cat=${c.id}">
      <span class="cat-media"><img src="${c.image}" alt="${c.name}" width="800" height="600" loading="lazy"></span>
      <h3>${c.name}</h3>
      <span class="meta">Explore ${c.name.toLowerCase()}</span>
    </a>`).join('');
  }

  /* bestsellers and bundles */
  const best = document.getElementById('bestsellers');
  if(best) best.innerHTML = ['max-lite','max-cable','zero','voltago'].map(id => productCardHTML(productBy(id))).join('');

  const bundles = document.getElementById('bundles');
  if(bundles) bundles.innerHTML = ['voltago','gan-140','carry-case'].map(id => productCardHTML(productBy(id))).join('');

  /* FAQs */
  const faqs = document.getElementById('faqs');
  if(faqs) faqs.innerHTML = faqHTML(FAQS);

  /* before / after comparison slider */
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
  const hero = document.querySelector('.hero');
  if(hero && 'IntersectionObserver' in window){
    new IntersectionObserver(entries => {
      bar.classList.toggle('show', !entries[0].isIntersecting);
    }, { threshold:0.1 }).observe(hero);
  }
});
