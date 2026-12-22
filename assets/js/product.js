/* Product detail page behaviour — CRO-focused layout, verified data only */
document.addEventListener('DOMContentLoaded', () => {

  const id = new URLSearchParams(location.search).get('id') || 'max-lite';
  const p = productBy(id) || PRODUCTS[0];
  document.title = p.title + ' — VOLTA';
  document.getElementById('crumb-product').textContent = p.title;
  document.getElementById('p-tag').textContent = p.tag || p.category.replace('-',' ');
  document.getElementById('p-title').textContent = p.title;
  document.getElementById('p-summary').textContent = p.summary || p.description || '';
  document.getElementById('p-overview').textContent = p.description || p.summary || '';
  document.getElementById('p-buy-now').setAttribute('href', productURL(p));
  document.getElementById('p-stock').textContent = p.availability || 'In stock';

  const ratingEl = document.getElementById('p-rating');
  if(p.rating){
    ratingEl.innerHTML = stars(p.rating) + '<span>' + p.rating.toFixed(1) +
      (p.reviews ? ' (' + p.reviews + ' reviews)' : '') + '</span>';
  } else {
    ratingEl.textContent = 'Trusted by 350,000+ customers';
  }

  /* gallery */
  const shots = (p.gallery && p.gallery.length) ? p.gallery : [p.image];
  const main = document.getElementById('gallery-main');
  const thumbs = document.getElementById('gallery-thumbs');
  main.innerHTML = '<img id="main-image" src="' + shots[0] + '" alt="' + p.title + '" width="1400" height="1400">';
  const thumbHTML = shots.map((s,i) =>
    '<button class="pdp-thumb" data-src="' + s + '" aria-pressed="' + (i === 0) + '" ' +
    'aria-label="View image ' + (i + 1) + ' of ' + shots.length + '"><img src="' + s + '" alt="" loading="lazy"></button>').join('') +
    (p.video ? '<button class="pdp-thumb pdp-thumb-video" data-video="' + p.video + '" aria-pressed="false" aria-label="Play product demonstration"></button>' : '');
  thumbs.innerHTML = thumbHTML;
  thumbs.addEventListener('click', e => {
    const b = e.target.closest('.pdp-thumb');
    if(!b) return;
    thumbs.querySelectorAll('.pdp-thumb').forEach(x => x.setAttribute('aria-pressed','false'));
    b.setAttribute('aria-pressed','true');
    if(b.dataset.video){
      const v = document.createElement('video');
      v.src = b.dataset.video; v.controls = true; v.autoplay = true;
      v.setAttribute('aria-label', p.title + ' demonstration');
      main.innerHTML = ''; main.appendChild(v);
    } else {
      main.innerHTML = '<img id="main-image" src="' + b.dataset.src + '" alt="' + p.title + '" width="1400" height="1400">';
    }
  });

  /* options and live price */
  const opts = {};
  const host = document.getElementById('p-options');
  let html = '';
  if(p.options){
    if(p.options.version){
      opts.version = p.options.version[0];
      html += '<div><div class="opt-label"><span>Choose a version</span><span>1 of ' + p.options.version.length + '</span></div>' +
        '<div class="pick" role="group" aria-label="Version">' +
        p.options.version.map((v,i) => '<button type="button" data-opt="version" data-value="'+v+'" aria-pressed="'+(i===0)+'">'+v+'</button>').join('') +
        '</div></div>';
    }
    ['tip','length','material'].forEach(key => {
      if(!p.options[key]) return;
      opts[key] = p.options[key][0];
      html += '<div><div class="opt-label"><span>'+key[0].toUpperCase()+key.slice(1)+'</span><span>Choose one</span></div>' +
        '<div class="pills" role="group" aria-label="'+key+'">' +
        p.options[key].map((v,i) => '<button type="button" class="pill" data-opt="'+key+'" data-value="'+v+'" aria-pressed="'+(i===0)+'">'+v+'</button>').join('') +
        '</div></div>';
    });
    if(p.options.pack){
      opts.pack = p.options.pack[0].label;
      html += '<div><div class="opt-label"><span>Choose a pack</span><span>Best offer first</span></div><div class="packcards">' +
        p.options.pack.map((v,i) => '<label class="pack"><input type="radio" name="pack" value="'+v.label+'" '+(i===0?'checked':'')+'>' +
          '<span class="ptitle">'+v.label+'</span><span class="pdesc">'+v.note+'</span>' +
          '<span class="pprice">£'+v.price.toFixed(2)+(v.was?' <span class="was">£'+v.was.toFixed(2)+'</span>':'')+'</span></label>').join('') +
        '</div></div>';
    }
  }
  host.innerHTML = html;

  function currentPrice(){
    if(p.options && p.options.pack){
      const chosen = p.options.pack.find(x => x.label === opts.pack) || p.options.pack[0];
      return { amount:chosen.price, currency:p.price.currency, was:chosen.was, source:p.price.source };
    }
    return p.price;
  }
  function updatePrice(){
    const price = currentPrice();
    document.getElementById('p-price').innerHTML = priceHTML(price);
    const badge = document.getElementById('p-discount');
    if(price.was){
      const pct = p.price.currency === 'GBP'
        ? Math.round((1 - price.amount / price.was) * 100)
        : Math.ceil((1 - price.amount / price.was) * 100);
      badge.textContent = pct + '% Off';
      badge.hidden = false;
    } else {
      badge.hidden = true;
    }
  }
  updatePrice();

  host.addEventListener('click', e => {
    const b = e.target.closest('[data-opt]');
    if(!b) return;
    const key = b.getAttribute('data-opt');
    opts[key] = b.getAttribute('data-value');
    b.parentElement.querySelectorAll('[data-opt]').forEach(x => x.setAttribute('aria-pressed','false'));
    b.setAttribute('aria-pressed','true');
  });
  host.addEventListener('change', e => {
    if(e.target.name === 'pack'){ opts.pack = e.target.value; updatePrice(); }
  });

  /* quantity */
  let qty = 1;
  const qval = document.getElementById('q-value');
  document.getElementById('q-minus').addEventListener('click', () => { qty = Math.max(1, qty-1); qval.textContent = qty; });
  document.getElementById('q-plus').addEventListener('click', () => { qty = Math.min(99, qty+1); qval.textContent = qty; });
  document.getElementById('p-add').addEventListener('click', () => addToCart(p.id, opts, qty, currentPrice()));

  /* key benefits and specifications */
  const benefits = p.benefits || (p.specs ? p.specs.slice(0,4).map(x => x[1]) : (p.summary ? [p.summary] : []));
  document.getElementById('p-benefits').innerHTML = benefits.slice(0,5).map(b => '<li>'+b+'</li>').join('');
  document.getElementById('p-features').innerHTML = benefits.slice(0,4).map((b,i) =>
    '<article class="pdp-feature"><span>0'+(i+1)+'</span><h3>'+b+'</h3><p>'+((p.specs && p.specs[i]) ? p.specs[i][0]+': '+p.specs[i][1] : (p.summary || ''))+'</p></article>').join('');
  const specRows = (p.specs||[]).map(([k,v]) => '<tr><th>'+k+'</th><td>'+v+'</td></tr>').join('');
  const compat = (p.compat||[]).length ? '<tr><th>Compatible tips</th><td>'+p.compat.join(', ')+'</td></tr>' : '';
  document.getElementById('p-specs').innerHTML = specRows + compat +
    '<tr><th>Availability</th><td>'+(p.availability||'In stock')+'</td></tr>';

  /* what's in the box — verified only, otherwise clearly marked placeholder */
  const box = document.getElementById('p-box');
  if(p.inBox && p.inBox.length){
    box.innerHTML = p.inBox.map(x => '<li>'+x+'</li>').join('');
  } else {
    box.innerHTML = '<li class="pdp-box-note">Package contents placeholder — confirmed on the live Volta product page.</li>';
  }

  /* product demonstration — verified video or real gallery still */
  const demo = document.getElementById('p-demo');
  if(p.video){
    demo.innerHTML = '<div class="pdp-demo-media"><video src="'+p.video+'" controls muted loop playsinline aria-label="'+p.title+' demonstration"></video></div>' +
      '<div class="pdp-demo-copy"><h3>See it in action.</h3><p>Watch how '+p.title+' works in everyday use.</p></div>';
  } else {
    const still = (p.gallery && p.gallery[1]) || p.image;
    demo.innerHTML = '<div class="pdp-demo-media"><img src="'+still+'" alt="'+p.title+' in detail" loading="lazy"></div>' +
      '<div class="pdp-demo-copy"><h3>Product demonstration.</h3><p>Product demonstration video placeholder — no verified video is available for this item yet. Explore the gallery above for detailed views.</p><p class="meta">All imagery shown is from the verified Volta product assets.</p></div>';
  }

  /* customer reviews — verified Loox reviews only */
  document.getElementById('reviews').innerHTML = REVIEWS.map(r =>
    '<figure class="pdp-review">' + stars(r.rating) +
    '<span class="visually-hidden">'+r.rating+' out of 5 stars</span>' +
    '<blockquote>'+r.text+'</blockquote>' +
    '<figcaption><span class="pdp-avatar" aria-hidden="true">'+r.name.split(' ').map(x=>x[0]).slice(0,2).join('')+'</span>' +
    '<span class="pdp-person"><b>'+r.name+'</b><span>Verified · '+r.date+' · Volta MAX Cable</span></span></figcaption></figure>').join('');

  /* FAQs and related products */
  const acc = [
    { title:'How it works', body:'<p>'+(p.description || p.summary)+'</p>' },
    { title:'Delivery and returns', body:'<p>Volta ships to 150 countries. Volta MAX orders include free shipping. You have 30 days to return your order. Tax is included and shipping is calculated at checkout on the live store.</p>' },
    { title:'Frequently asked questions', body:faqHTML(FAQS) }
  ];
  document.getElementById('accordion').innerHTML = acc.map((a,i) =>
    '<details'+(i===0?' open':'')+'><summary>'+a.title+'<span class="plus" aria-hidden="true"></span></summary><div class="ans">'+a.body+'</div></details>').join('');

  let related = PRODUCTS.filter(x => x.id !== p.id && x.category === p.category).slice(0,4);
  if(related.length < 4) related = related.concat(PRODUCTS.filter(x => x.id !== p.id && !related.includes(x)).slice(0,4-related.length));
  document.getElementById('related').innerHTML = related.map(x => productCardHTML(x)).join('');

  /* phone sticky buy bar: visible once the purchase panel is out of view */
  const bar = document.createElement('div');
  bar.className = 'stickybuy';
  bar.innerHTML = '<strong>'+p.title+'</strong><button class="btn sm" data-sticky-add>Add to bag <i><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><use href="#ar"/></svg></i></button>';
  document.body.appendChild(bar);
  bar.querySelector('[data-sticky-add]').addEventListener('click', () => addToCart(p.id, opts, qty, currentPrice()));
  if('IntersectionObserver' in window){
    new IntersectionObserver(entries => { bar.classList.toggle('show', !entries[0].isIntersecting); }, {threshold:0.05}).observe(document.getElementById('p-buy-now'));
  }
});
