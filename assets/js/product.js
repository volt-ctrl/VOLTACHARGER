/* Product detail page behaviour */
document.addEventListener('DOMContentLoaded', () => {

  const id = new URLSearchParams(location.search).get('id') || 'max-lite';
  const p = productBy(id) || PRODUCTS[0];
  document.title = p.title + ' — VOLTA';
  document.getElementById('crumb-product').textContent = p.title;
  document.getElementById('p-tag').textContent = p.tag || p.category.replace('-',' ');
  document.getElementById('p-title').textContent = p.title;
  document.getElementById('p-rating').innerHTML = ratingHTML(p);
  document.getElementById('p-summary').textContent = p.summary || p.description || '';

  /* gallery */
  const shots = (p.gallery && p.gallery.length) ? p.gallery : [p.image];
  const gallery = document.getElementById('gallery');
  gallery.innerHTML =
    '<div class="thumbs" role="group" aria-label="Product images">' +
      shots.map((s,i) => '<button class="thumb" data-src="'+s+'" aria-pressed="'+(i===0)+'" aria-label="View image '+(i+1)+' of '+shots.length+'"><img src="'+s+'" alt="" loading="lazy"></button>').join('') +
    '</div>' +
    '<div class="mainshot"><img id="main-image" src="'+shots[0]+'" alt="'+p.title+'" width="1400" height="1400"></div>';
  gallery.querySelectorAll('.thumb').forEach(b => b.addEventListener('click', () => {
    gallery.querySelectorAll('.thumb').forEach(x => x.setAttribute('aria-pressed','false'));
    b.setAttribute('aria-pressed','true');
    document.getElementById('main-image').src = b.getAttribute('data-src');
  }));

  /* options and live price */
  const opts = {};
  const host = document.getElementById('p-options');
  let html = '';
  if(p.options){
    if(p.options.version){
      opts.version = p.options.version[0];
      html += '<div><div class="opt-label"><span>Choose a version</span><span>1 of '+p.options.version.length+'</span></div>' +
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
    document.getElementById('p-price').innerHTML = priceHTML(currentPrice());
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

  /* accordion: only verified content */
  const steps = [
    ['Insert the tip into device', IMG.how1],
    ['Move device close to cable to magnetically snap on', IMG.how2],
    ['Charge your device at the optimal speed', IMG.how3],
    ['Disconnect with ease with snag-safe design', IMG.how4]
  ];
  const specRows = (p.specs||[]).map(([k,v]) => '<tr><th>'+k+'</th><td>'+v+'</td></tr>').join('');
  const compat = (p.compat||[]).length ? '<p class="small" style="margin-top:14px">Compatible tips: '+p.compat.join(', ')+'.</p>' : '';
  const acc = [
    {
      title:'Description and how to use',
      body:'<p>'+ (p.description || p.summary) +'</p><div class="grid-3" style="margin-top:20px">' + steps.map(([t,src]) =>
        '<figure><img src="'+src+'" alt="'+t+'" loading="lazy" style="border-radius:var(--r-card);aspect-ratio:4/3;object-fit:cover;width:100%"><figcaption class="meta" style="margin-top:8px">'+t+'</figcaption></figure>').join('') + '</div>'
    },
    {
      title:'Materials and build quality',
      body:'<p>Premium materials crafted to withstand daily use and extreme conditions. Reinforced materials for a premium build and durability.</p>' + (p.id==='max-lite' ? '<p class="small" style="margin-top:10px">Dual head: 100W combined, two devices, 80 g. Single head: 240W one device, 480 Mbps data, 46 g (straight).</p>' : '')
    },
    {
      title:'Power specification and compatible devices',
      body:'<table><tbody>'+specRows+'</tbody></table>'+compat
    },
    {
      title:'Volta at a glance',
      body:'<table><tbody>'+specRows+'<tr><th>Availability</th><td>'+(p.availability||'In stock')+'</td></tr></tbody></table><p class="meta" style="margin-top:12px">Specifications shown are taken from the referenced Volta sources. No untested claim is made.</p>'
    },
    {
      title:'Shipping and returns',
      body:'<p>Volta ships to 150 countries. Volta MAX orders include free shipping. You have 30 days to return your order. Tax is included and shipping is calculated at checkout on the live store.</p>'
    },
    { title:'FAQs', body:'<div class="faq" style="margin-top:4px">'+faqHTML(FAQS)+'</div>' }
  ];
  document.getElementById('accordion').innerHTML = acc.map((a,i) =>
    '<details'+(i===0?' open':'')+'><summary>'+a.title+'<span class="plus" aria-hidden="true"></span></summary><div class="ans">'+a.body+'</div></details>').join('');

  /* customer photos and reviews */
  document.getElementById('wild').innerHTML = IMG.wild.map((src,i) =>
    '<figure class="pcard"><img src="'+src+'" alt="Customer photo of the Volta MAX cable, image '+(i+1)+'" loading="lazy" style="aspect-ratio:4/3;object-fit:cover;border-radius:var(--r-float);width:100%"></figure>').join('');
  document.getElementById('reviews').innerHTML = REVIEWS.map(r =>
    '<article class="review"><span class="rating">'+stars(r.rating)+'<span>'+r.rating.toFixed(1)+'</span></span>' +
    '<p>'+r.text+'</p><p class="meta">'+r.name+' · Verified · '+r.date+' · Volta MAX Cable</p></article>').join('');

  /* related products */
  let related = PRODUCTS.filter(x => x.id !== p.id && x.category === p.category).slice(0,4);
  if(related.length < 4) related = related.concat(PRODUCTS.filter(x => x.id !== p.id && !related.includes(x)).slice(0,4-related.length));
  document.getElementById('related').innerHTML = related.map(x => productCardHTML(x)).join('');

  /* phone sticky buy bar: visible once the buy box is out of view */
  const bar = document.createElement('div');
  bar.className = 'stickybuy';
  bar.innerHTML = '<strong>'+p.title+'</strong><button class="btn sm" data-sticky-add>Add to bag <i><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><use href="#ar"/></svg></i></button>';
  document.body.appendChild(bar);
  bar.querySelector('[data-sticky-add]').addEventListener('click', () => addToCart(p.id, opts, qty, currentPrice()));
  if('IntersectionObserver' in window){
    new IntersectionObserver(entries => { bar.classList.toggle('show', !entries[0].isIntersecting); }, {threshold:0.05}).observe(document.getElementById('buybox'));
  }
});
