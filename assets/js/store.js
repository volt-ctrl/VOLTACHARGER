/* ============================================================
   VOLTA — client-side cart (prototype)
   Persists to localStorage. No payment is taken here: the checkout
   button always hands off to the real Shopify store.
   ============================================================ */

const CART_KEY = 'volta-prototype-cart-v1';

function loadCart(){
  try{
    const raw = localStorage.getItem(CART_KEY);
    if(raw !== null) return JSON.parse(raw) || [];
  }catch(e){ /* corrupted state starts clean */ }
  return [];
}

let cart = loadCart();

function saveCart(){
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  document.dispatchEvent(new CustomEvent('volta:cart', { detail:{ cart } }));
}

function itemKey(id, opts){
  const sorted = Object.keys(opts||{}).sort().map(k => k + ':' + opts[k]).join('|');
  return id + (sorted ? '::' + sorted : '');
}

function addToCart(id, opts, qty, unit){
  const p = productBy(id);
  if(!p) return;
  qty = Math.max(1, parseInt(qty,10) || 1);
  opts = opts || {};
  const price = unit || { amount:p.price.amount, currency:p.price.currency, source:p.price.source };
  const key = itemKey(id, opts);
  const found = cart.find(i => i.key === key);
  if(found) found.qty += qty;
  else cart.push({ key, id, opts, qty, unit:price });
  saveCart();
  toast(p.title + ' added to bag');
}

function setQty(key, qty){
  const i = cart.find(x => x.key === key);
  if(!i) return;
  qty = parseInt(qty,10);
  if(qty <= 0) return removeItem(key);
  i.qty = Math.min(99, qty);
  saveCart();
}

function removeItem(key){
  cart = cart.filter(x => x.key !== key);
  saveCart();
}

function cartCount(){ return cart.reduce((n,i) => n + i.qty, 0); }

function cartSubtotals(){
  const out = {};
  cart.forEach(i => {
    const c = i.unit.currency;
    out[c] = (out[c] || 0) + i.unit.amount * i.qty;
  });
  return out;
}

function moneyByCurrency(amount, currency){
  return money({ amount, currency });
}

function optionText(item){
  const p = productBy(item.id);
  if(!p) return '';
  const keys = Object.keys(item.opts||{});
  if(!keys.length) return '';
  return keys.map(k => k[0].toUpperCase() + k.slice(1) + ': ' + item.opts[k]).join(' · ');
}

/* --- shared toast ------------------------------------------------------- */
let toastTimer;
function toast(message){
  let el = document.getElementById('toast');
  if(!el){
    el = document.createElement('div');
    el.id = 'toast';
    el.className = 'toast';
    el.setAttribute('role','status');
    el.setAttribute('aria-live','polite');
    document.body.appendChild(el);
  }
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

/* --- first-visit sample cart (prototype demonstration only) ------------- */
function seedSampleCart(){
  if(localStorage.getItem(CART_KEY) !== null) return;
  const p = productBy('max-lite');
  cart.push({
    key:itemKey('max-lite', { pack:'3 sets', version:'Dual head' }),
    id:'max-lite',
    opts:{ pack:'3 sets', version:'Dual head' },
    qty:1,
    unit:{ amount:67.98, currency:'GBP', source:'DS 2.0 approved price' }
  });
  saveCart();
}
