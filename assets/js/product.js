/* Volta product detail page behaviour — verified data only */
document.addEventListener('DOMContentLoaded', () => {

  const id = new URLSearchParams(location.search).get('id') || 'voltago';
  const p = productBy(id) || PRODUCTS[0];
  const isVoltaGo = p.id === 'voltago';
  /* Verified currency of the VoltaGo package source — never assume NGN globally. */
  const pkgCurrency = (productBy('voltago') || {}).price.currency;
  document.title = p.title + ' — VOLTA';
  document.getElementById('crumb-product').textContent = p.title;
  document.getElementById('p-tag').textContent = p.tag || (isVoltaGo ? 'Best seller' : p.category.replace('-',' '));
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

  /* ---------- gallery ---------- */
  const shots = (p.gallery && p.gallery.length) ? p.gallery : [p.image];
  const galleryImgs = isVoltaGo ? [IMG.voltago, ...shots] : shots;
  const main = document.getElementById('gallery-main');
  const thumbs = document.getElementById('gallery-thumbs');
  main.innerHTML = '<img id="main-image" src="' + galleryImgs[0] + '" alt="' + p.title + '" width="1400" height="1400">';
  thumbs.innerHTML = galleryImgs.map((s,i) =>
    '<button class="pdp-thumb" data-src="' + s + '" aria-pressed="' + (i === 0) + '" ' +
    'aria-label="View image ' + (i + 1) + ' of ' + galleryImgs.length + '"><img src="' + s + '" alt="" loading="lazy"></button>').join('') +
    (p.video ? '<button class="pdp-thumb pdp-thumb-video" data-video="' + p.video + '" aria-pressed="false" aria-label="Play product demonstration"></button>' : '');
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

  /* ---------- package selection (VoltaGo MAX only) ---------- */
  let selectedPackage = isVoltaGo ? VOLTAGO_PACKAGES[0] : null;
  const pkgSection = document.getElementById('choose-package');
  const pkgGrid = document.getElementById('package-grid');
  const pkgSummary = document.getElementById('p-package-summary');
  const boxList = document.getElementById('p-box');

  const renderBox = () => {
    if(isVoltaGo && selectedPackage){
      boxList.innerHTML = selectedPackage.items.map(x => '<li>' + x.name + '</li>').join('') +
        (selectedPackage.freeCase ? '<li>1 Free Carry On Case</li>' : '');
    } else if(p.inBox && p.inBox.length){
      boxList.innerHTML = p.inBox.map(x => '<li>' + x + '</li>').join('');
    } else {
      boxList.innerHTML = '<li class="pdp-box-note">Package contents placeholder — confirmed on the live Volta product page.</li>';
    }
  };

  if(isVoltaGo && typeof VOLTAGO_PACKAGES !== 'undefined'){
    pkgSection.hidden = false;
    pkgGrid.innerHTML = VOLTAGO_PACKAGES.map((pkg,i) => `
      <div class="pdp-package" role="radio" tabindex="${i === 0 ? 0 : -1}"
        aria-checked="${i === 0}" data-pkg="${pkg.id}">
        <div class="pdp-pkg-top">
          <span class="pdp-pkg-radio" aria-hidden="true"></span>
          ${pkg.badge ? '<span class="pdp-pkg-badge">' + pkg.badge + '</span>' : ''}
        </div>
        <div class="pdp-pkg-name">${pkg.name}</div>
        <div class="pdp-pkg-price"><b>${money({amount:pkg.price,currency:pkgCurrency})}</b>
          <span class="was">${money({amount:pkg.was,currency:pkgCurrency})}</span></div>
        <span class="pdp-pkg-save">Save ${money({amount:pkg.save,currency:pkgCurrency})}</span>
        <span class="pdp-pkg-ship">${pkg.shipping}</span>
        <div class="pdp-pkg-items">
          ${pkg.items.map(it => '<span class="pdp-pkg-item"><img src="' + it.image + '" alt="" loading="lazy">' + it.name + '</span>').join('')}
        </div>
        <div class="pdp-pkg-free">${pkg.freeCase ? '+ 1 Free Carry On Case' : ''}</div>
      </div>`).join('');

    const selectPackage = pkgId => {
      selectedPackage = VOLTAGO_PACKAGES.find(x => x.id === pkgId) || VOLTAGO_PACKAGES[0];
      pkgGrid.querySelectorAll('.pdp-package').forEach(el => {
        const active = el.dataset.pkg === selectedPackage.id;
        el.setAttribute('aria-checked', String(active));
        el.tabIndex = active ? 0 : -1;
      });
      pkgSummary.hidden = false;
      document.getElementById('p-package-name').textContent = selectedPackage.name + ' · ' + selectedPackage.shipping;
      updatePrice();
      renderBox();
    };
    pkgGrid.addEventListener('click', e => {
      const card = e.target.closest('.pdp-package');
      if(card) selectPackage(card.dataset.pkg);
    });
    pkgGrid.addEventListener('keydown', e => {
      const card = e.target.closest('.pdp-package');
      if(!card) return;
      if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); selectPackage(card.dataset.pkg); }
      if(e.key === 'ArrowRight' || e.key === 'ArrowDown'){
        e.preventDefault(); const next = VOLTAGO_PACKAGES[(VOLTAGO_PACKAGES.indexOf(selectedPackage)+1) % VOLTAGO_PACKAGES.length];
        selectPackage(next.id); pkgGrid.querySelector('[data-pkg="'+next.id+'"]').focus();
      }
      if(e.key === 'ArrowLeft' || e.key === 'ArrowUp'){
        e.preventDefault(); const prev = VOLTAGO_PACKAGES[(VOLTAGO_PACKAGES.indexOf(selectedPackage)+VOLTAGO_PACKAGES.length-1) % VOLTAGO_PACKAGES.length];
        selectPackage(prev.id); pkgGrid.querySelector('[data-pkg="'+prev.id+'"]').focus();
      }
    });
    selectPackage(VOLTAGO_PACKAGES[0].id);
  } else {
    renderBox();
  }

  /* ---------- options and live price ---------- */
  const opts = {};
  const host = document.getElementById('p-options');
  let optHTML = '';
  if(p.options){
    if(p.options.version){
      opts.version = p.options.version[0];
      optHTML += '<div><div class="opt-label"><span>Choose a version</span><span>1 of ' + p.options.version.length + '</span></div>' +
        '<div class="pick" role="group" aria-label="Version">' +
        p.options.version.map((v,i) => '<button type="button" data-opt="version" data-value="'+v+'" aria-pressed="'+(i===0)+'">'+v+'</button>').join('') +
        '</div></div>';
    }
    ['tip','length','material'].forEach(key => {
      if(!p.options[key]) return;
      opts[key] = p.options[key][0];
      optHTML += '<div><div class="opt-label"><span>'+key[0].toUpperCase()+key.slice(1)+'</span><span>Choose one</span></div>' +
        '<div class="pills" role="group" aria-label="'+key+'">' +
        p.options[key].map((v,i) => '<button type="button" class="pill" data-opt="'+key+'" data-value="'+v+'" aria-pressed="'+(i===0)+'">'+v+'</button>').join('') +
        '</div></div>';
    });
    if(p.options.pack){
      opts.pack = p.options.pack[0].label;
      optHTML += '<div><div class="opt-label"><span>Choose a pack</span><span>Best offer first</span></div><div class="packcards">' +
        p.options.pack.map((v,i) => '<label class="pack"><input type="radio" name="pack" value="'+v.label+'" '+(i===0?'checked':'')+'>' +
          '<span class="ptitle">'+v.label+'</span><span class="pdesc">'+v.note+'</span>' +
          '<span class="pprice">'+money({amount:v.price,currency:p.price.currency})+(v.was?' <span class="was">'+money({amount:v.was,currency:p.price.currency})+'</span>':'')+'</span></label>').join('') +
        '</div></div>';
    }
  }
  host.innerHTML = optHTML;

  function currentPrice(){
    if(isVoltaGo && selectedPackage) return { amount:selectedPackage.price, currency:pkgCurrency, was:selectedPackage.was, source:'Live store' };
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
      badge.textContent = isVoltaGo
        ? 'Save ' + money({ amount: selectedPackage.save, currency:pkgCurrency })
        : (price.currency === 'GBP' ? Math.round : Math.ceil)((1 - price.amount / price.was) * 100) + '% Off';
      badge.hidden = false;
    } else badge.hidden = true;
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

  /* ---------- quantity and purchase actions ---------- */
  let qty = 1;
  const qval = document.getElementById('q-value');
  document.getElementById('q-minus').addEventListener('click', () => { qty = Math.max(1, qty-1); qval.textContent = qty; });
  document.getElementById('q-plus').addEventListener('click', () => { qty = Math.min(99, qty+1); qval.textContent = qty; });
  const purchaseOpts = () => isVoltaGo ? { package:selectedPackage.name } : opts;
  document.getElementById('p-add').addEventListener('click', () => addToCart(p.id, purchaseOpts(), qty, currentPrice()));

  /* ---------- product education ---------- */
  const benefits = p.benefits || (p.specs ? p.specs.slice(0,4).map(x => x[1]) : (p.summary ? [p.summary] : []));
  document.getElementById('p-benefits').innerHTML = benefits.slice(0,4).map(b => '<li>'+b+'</li>').join('');
  document.getElementById('p-features').innerHTML = benefits.slice(0,4).map((b,i) =>
    '<article class="pdp-feature"><span>0'+(i+1)+'</span><h3>'+b+'</h3><p>'+((p.specs && p.specs[i]) ? p.specs[i][0]+': '+p.specs[i][1] : (p.summary || ''))+'</p></article>').join('');
  const specRows = (p.specs||[]).map(([k,v]) => '<tr><th>'+k+'</th><td>'+v+'</td></tr>').join('');
  const compat = (p.compat||[]).length ? '<tr><th>Compatible tips</th><td>'+p.compat.join(', ')+'</td></tr>' : '';
  document.getElementById('p-specs').innerHTML = specRows + compat +
    '<tr><th>Availability</th><td>'+(p.availability||'In stock')+'</td></tr>';

  if(isVoltaGo){
    document.querySelector('#p-showcase').innerHTML =
      '<img src="' + IMG.gallery[3] + '" alt="VoltaGo MAX 240W charging" loading="lazy">' +
      '<div class="pdp-showcase-copy"><h3>27,000 mAh. Up to 140W to your laptop.</h3>' +
      '<p>Charge five devices at once, or give a single USB-C port up to 140W for your laptop. Qi2 magnetic wireless charging sits on the front of the power bank, with a clear LCD display for power in and out.</p>' +
      '<p class="meta">TSA-approved for air travel · 1.5 hours quick recharge · Emergency power station</p></div>';
    const guide = document.getElementById('getting-started');
    guide.hidden = false;
    document.getElementById('guide-grid').innerHTML = [
      ['Know your ports','140W USB-C1, 45W USB-C2, 20W USB-C3 and 18W USB-A let you charge up to 5 devices at once.',IMG.voltago],
      ['Recharge the power bank','Connect to USB-C for a 1.5-hour quick recharge. The LCD display shows charging information.',IMG.gallery[0]],
      ['Connect your devices','Plug into a USB-C or USB-A port for up to 140W single-port or 223W multi-port output.',IMG.gallery[3]],
      ['Use wireless charging','Align a Qi2-compatible device with the magnetic circle on the front to activate wireless charging.',IMG.gallery[2]],
      ['Read the display','The LCD shows input and output wattage and temperature while you charge.',IMG.gallery[4]]
    ].map(([title,text,img],i) =>
      '<article class="pdp-step"><span class="step-num">0'+(i+1)+'</span><h3>'+title+'</h3><p>'+text+'</p></article>').join('');
  } else {
    const showcase = document.getElementById('p-showcase');
    if(showcase) showcase.closest('section').hidden = true;
  }

  /* demonstration */
  const demo = document.getElementById('p-demo');
  if(p.video){
    demo.innerHTML = '<div class="pdp-demo-media"><video src="'+p.video+'" controls muted loop playsinline aria-label="'+p.title+' demonstration"></video></div>' +
      '<div class="pdp-demo-copy"><h3>See it in action.</h3><p>Watch how '+p.title+' works in everyday use.</p></div>';
  } else {
    const still = (p.gallery && p.gallery[1]) || p.image;
    demo.innerHTML = '<div class="pdp-demo-media"><img src="'+still+'" alt="'+p.title+' in detail" loading="lazy"></div>' +
      '<div class="pdp-demo-copy"><h3>Product demonstration.</h3><p>Product demonstration video placeholder — no verified video is available for this item yet. Explore the gallery above for detailed views.</p><p class="meta">All imagery shown is from the verified Volta product assets.</p></div>';
  }

  /* payment reassurance — only methods listed on the live Volta footer */
  document.getElementById('payment-methods').innerHTML =
    ['American Express','Apple Pay','Google Pay','Klarna','Mastercard','PayPal','Shop Pay','Visa']
      .map(m => '<li>'+m+'</li>').join('');

  /* FAQ — homepage accordion styling, VoltaGo-specific verified answers */
  const faqItems = isVoltaGo && typeof VOLTAGO_FAQS !== 'undefined' ? VOLTAGO_FAQS : FAQS;
  document.getElementById('accordion').innerHTML = faqHTML(faqItems);

  /* related products */
  let related = PRODUCTS.filter(x => x.id !== p.id && x.category === p.category).slice(0,4);
  if(related.length < 4) related = related.concat(PRODUCTS.filter(x => x.id !== p.id && !related.includes(x)).slice(0,4-related.length));
  document.getElementById('related').innerHTML = related.map(x => productCardHTML(x)).join('');

  /* mobile sticky purchase bar */
  const bar = document.createElement('div');
  bar.className = 'stickybuy';
  bar.innerHTML = '<strong>'+p.title+'</strong><button class="btn sm" data-sticky-add>Add to bag <i><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><use href="#ar"/></svg></i></button>';
  document.body.appendChild(bar);
  bar.querySelector('[data-sticky-add]').addEventListener('click', () => addToCart(p.id, purchaseOpts(), qty, currentPrice()));
  if('IntersectionObserver' in window){
    new IntersectionObserver(entries => { bar.classList.toggle('show', !entries[0].isIntersecting); }, {threshold:0.05}).observe(document.getElementById('p-buy-now'));
  }
});
