/* Cart page behaviour */
document.addEventListener('DOMContentLoaded', () => {

  /* First visit only: show a real product so the designed cart can be reviewed. */
  seedSampleCart();

  const lines = document.getElementById('cart-lines');
  const layout = document.getElementById('cart-layout');
  const summaryLines = document.getElementById('summary-lines');
  const summaryTotal = document.getElementById('summary-total');

  function render(){
    if(!cart.length){
      lines.innerHTML = '<div class="empty"><h2>Your bag is empty.</h2><p class="lead">Start with the cable that charges two devices at once.</p>' +
        '<a class="btn" href="index.html">Continue shopping <i><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><use href="#ar"/></svg></i></a></div>';
      layout.style.gridTemplateColumns = '1fr';
      document.querySelector('.summary').hidden = true;
      return;
    }
    document.querySelector('.summary').hidden = false;
    lines.innerHTML = cart.map(i => cartLineHTML(i,false)).join('');

    const sub = cartSubtotals();
    summaryLines.innerHTML = Object.keys(sub).map(c =>
      '<div class="lrow"><span>Subtotal ('+c+')</span><strong>'+moneyByCurrency(sub[c],c)+'</strong></div>').join('') +
      '<div class="lrow"><span>Shipping</span><span>Calculated at checkout</span></div>';
    summaryTotal.textContent = Object.keys(sub).map(c => moneyByCurrency(sub[c],c)).join(' + ');
  }

  document.addEventListener('volta:cart', render);
  render();

  document.getElementById('cross-sell').innerHTML =
    ['carry-case','magring','extension'].map(id => productCardHTML(productBy(id))).join('');
});
