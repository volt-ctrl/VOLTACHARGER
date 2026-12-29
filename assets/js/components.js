/* ============================================================
   VOLTA — shared, pure product component helpers (Phase 1 foundation)
   Namespaced to avoid collisions with existing page globals.
   Every helper returns source-backed values from PRODUCTS,
   DEMO_VIDEOS, HERO_IMAGES, FAQS or VOLTAGO_FAQS; nothing is
   invented, converted between currencies, or rendered yet.
   Page templates will adopt these in Phase 3 (no UI change here).
   ============================================================ */
const VoltaComponents = (() => {

  const currencyOf = (p, override) => (override && override.currency) || p.price.currency;

  function price(p, override){
    if(override){
      return {
        amount: override.amount,
        currency: currencyOf(p, override),
        was: override.was,
        source: override.source || p.price.source
      };
    }
    return {
      amount: p.price.amount,
      currency: p.price.currency,
      was: p.price.was,
      from: Boolean(p.price.from),
      source: p.price.source
    };
  }

  function priceHTML(p, override){
    const v = price(p, override);
    const prefix = (!override && v.from) ? 'From ' : '';
    return prefix + money({ amount:v.amount, currency:v.currency });
  }

  function discountPercent(p, override){
    const v = price(p, override);
    return (v.was && v.was > v.amount) ? Math.round((1 - v.amount / v.was) * 100) : null;
  }

  function ratingHTML(p){
    if(!p.rating) return '';
    return stars(p.rating) + '<span>' + p.rating.toFixed(1) +
      (p.reviews ? ' (' + p.reviews + ' reviews)' : '') + '</span>';
  }

  function tagHTML(p){
    return p.tag || '';
  }

  function gallery(p){
    return (p.gallery && p.gallery.length) ? p.gallery.slice() : [p.image];
  }

  function optionsSummary(p){
    if(!p.options) return '';
    return Object.keys(p.options).map(k => {
      const list = p.options[k];
      const labels = (list || []).map(x => typeof x === 'object' ? x.label : x);
      return labels.length ? labels.join(' / ') : '';
    }).filter(Boolean).join(' · ');
  }

  function specsRows(p){
    const rows = (p.specs || []).map(([k,v]) => [k,v]);
    if(p.compat && p.compat.length) rows.push(['Compatible tips', p.compat.join(', ')]);
    rows.push(['Availability', p.availability || 'In stock']);
    return rows;
  }

  function boxContents(p, selectedPackage){
    if(selectedPackage && selectedPackage.items){
      const items = selectedPackage.items.map(x => x.name);
      if(selectedPackage.freeCase) items.push('1 Free Carry On Case');
      return items;
    }
    return p.inBox && p.inBox.length ? p.inBox.slice() : null;
  }

  function faqItems(p){
    if(p.id === 'voltago' && typeof VOLTAGO_FAQS !== 'undefined') return VOLTAGO_FAQS.slice();
    return typeof FAQS !== 'undefined' ? FAQS.slice() : [];
  }

  function relatedProducts(p, limit){
    const n = limit || 4;
    let list = PRODUCTS.filter(x => x.id !== p.id && x.category === p.category).slice(0, n);
    if(list.length < n){
      list = list.concat(PRODUCTS.filter(x => x.id !== p.id && !list.includes(x)).slice(0, n - list.length));
    }
    return list;
  }

  /* Preserves the current cart contract exactly: VoltaGo packages pass
     { package: name }; other products pass their selected option map. */
  function purchaseOptions(p, state){
    if(p.id === 'voltago' && state && state.selectedPackage){
      return { package: state.selectedPackage.name };
    }
    return (state && state.opts) ? { ...state.opts } : {};
  }

  function mediaFor(p){
    return {
      primaryImage: p.image,
      gallery: gallery(p),
      transparentHero: (typeof HERO_IMAGES !== 'undefined' && HERO_IMAGES[p.id]) || null,
      demoVideo: (typeof DEMO_VIDEOS !== 'undefined' && DEMO_VIDEOS[p.id]) || null,
      demoVideoKey: p.demoVideoId || null
    };
  }

  /* Shared campaign artwork. VoltaGo MAX uses its supplied wide banner at the
     bottom of the product page; keep the existing responsive artwork as fallback. */
  function campaignBanner(variant){
    const isProduct = variant === 'product';
    const desktopImage = isProduct
      ? 'assets/img/campaign/voltago-holiday-wide.png'
      : 'assets/img/campaign/voltago-christmas-1774.webp';
    const mobileImage = isProduct
      ? desktopImage
      : 'assets/img/campaign/voltago-christmas-1000.webp';
    return `<div class="xmas-campaign xmas-campaign--${variant || 'ad'}"
      role="img" aria-label="Holiday Deal: Buy VoltaGo MAX and get a free carry case">
      <picture>
        <source media="(max-width:700px)" srcset="${mobileImage}">
        <img src="${desktopImage}" width="1774" height="887"
          alt="Volta Holiday Deal: Buy VoltaGo MAX, get a free carry case" loading="lazy" decoding="async">
      </picture>
    </div>`;
  }

  return {
    currencyOf, price, priceHTML, discountPercent, ratingHTML, tagHTML, campaignBanner,
    gallery, optionsSummary, specsRows, boxContents, faqItems,
    relatedProducts, purchaseOptions, mediaFor
  };
})();
