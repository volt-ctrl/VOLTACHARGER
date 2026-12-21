/* Collection / product listing behaviour */
document.addEventListener('DOMContentLoaded', () => {

  const params = new URLSearchParams(location.search);
  const cat = params.get('cat');
  const type = params.get('type');
  const q = params.get('q');

  const names = {
    'magnetic-cables':'Magnetic Cables', 'chargers':'Chargers',
    'power-banks':'Power Banks', 'accessories':'Accessories'
  };

  /* Prototype groupings, derived from real product names and options. */
  const typeGroups = {
    cables:['max-lite','max-cable','max-cable-only','zero','extension'],
    tpe:['max-cable','max-cable-only'],
    nylon:['max-cable','max-cable-only'],
    tips:['tips-only','mag-adapter','magring','tip-case']
  };

  if(cat && names[cat]){
    document.getElementById('col-title').textContent = names[cat] + '.';
    document.getElementById('crumb-current').textContent = names[cat];
    const cb = document.querySelector('input[name="cat"][value="'+cat+'"]');
    if(cb) cb.checked = true;
  }
  if(q){
    document.getElementById('col-title').textContent = 'Search results.';
    document.getElementById('col-desc').textContent = 'Results for “' + q + '”.';
    document.getElementById('crumb-current').textContent = 'Search';
    document.getElementById('search-input') && (document.getElementById('search-input').value = q);
  }
  document.querySelectorAll('#type-pills .pill').forEach(a => {
    const u = new URL(a.href, location.href);
    if(u.searchParams.get('type') === type && type) a.classList.add('active');
    else if(!type && u.searchParams.get('cat') === cat && !u.searchParams.get('type')) a.classList.add('active');
  });

  const selected = name => Array.from(document.querySelectorAll('input[name="'+name+'"]:checked')).map(el => el.value);

  function visible(){
    let list = PRODUCTS.slice();
    const cats = selected('cat');
    const compats = selected('compat');
    const stock = selected('stock').length > 0;

    if(cats.length) list = list.filter(p => cats.includes(p.category));
    if(type && typeGroups[type]) list = list.filter(p => typeGroups[type].includes(p.id));
    if(compats.length) list = list.filter(p => (p.compat||[]).some(c => compats.includes(c)));
    if(stock) list = list.filter(p => (p.availability||'In stock') === 'In stock');
    if(q){
      const needle = q.toLowerCase();
      list = list.filter(p => (p.title + ' ' + (p.summary||'') + ' ' + p.category).toLowerCase().includes(needle));
    }

    const sort = document.getElementById('sort').value;
    if(sort === 'az') list.sort((a,b) => a.title.localeCompare(b.title));
    else if(sort === 'rating') list.sort((a,b) => (b.rating||0) - (a.rating||0));
    else if(sort === 'price-asc' || sort === 'price-desc'){
      /* Never compare across currencies: group by currency, then sort amount. */
      const sign = sort === 'price-asc' ? 1 : -1;
      list.sort((a,b) => a.price.currency.localeCompare(b.price.currency) * sign
        || (a.price.amount - b.price.amount) * sign);
    }
    return list;
  }

  function render(){
    const list = visible();
    const grid = document.getElementById('col-grid');
    grid.innerHTML = list.length
      ? list.map(p => productCardHTML(p)).join('')
      : '<div class="empty" style="grid-column:1/-1"><h2>No products found.</h2><p class="lead">Try clearing a filter or browsing another category.</p><button class="btn" id="empty-clear">Clear filters <i><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><use href="#ar"/></svg></i></button></div>';
    const sort = document.getElementById('sort').value;
    const note = (sort === 'price-asc' || sort === 'price-desc')
      ? ' · Prices are grouped by currency, then sorted within each currency.' : '';
    document.getElementById('col-count').textContent =
      'Showing ' + list.length + ' of ' + PRODUCTS.length + ' products' + note;
    const clear = document.getElementById('empty-clear');
    if(clear) clear.addEventListener('click', reset);
  }

  function reset(){
    document.querySelectorAll('.filterbar input').forEach(i => i.checked = false);
    document.getElementById('sort').value = 'featured';
    location.href = 'collection.html';
  }

  document.querySelectorAll('.filterbar input').forEach(i => i.addEventListener('change', render));
  document.getElementById('sort').addEventListener('change', render);
  document.getElementById('clear-filters').addEventListener('click', reset);
  render();
});
