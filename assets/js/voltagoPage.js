/* ============================================================
   VOLTA — VoltaGo MAX product page
   Product content is sourced from the official Volta product and
   offer pages. Bundle prices and cart options use data.js.
   ============================================================ */
const VoltaGoPage = (() => {
  const icon = (name) => {
    const paths = {
      check:'<path d="m5 12 4 4L19 6"/>',
      arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
      play:'<path d="m9 6 10 6-10 6z" fill="currentColor" stroke="none"/>',
      shield:'<path d="M12 3 19 6v5c0 4.5-3 7.5-7 10-4-2.5-7-5.5-7-10V6l7-3Z"/><path d="m9 12 2 2 4-4"/>'
    };
    return `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"
      stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${paths[name] || paths.check}</svg>`;
  };

  function init(ctx){
    const p = ctx.product;
    const C = VOLTAGO_COMP;
    const bundles = VOLTAGO_PACKAGES;
    const state = ctx.state;
    const expertVideo = C.expertVideos.featured;
    const isPowerbankView = new URLSearchParams(location.search).get('view') === 'powerbank';
    if(isPowerbankView) document.body.classList.add('vg-powerbank-view-mode');
    const productImage = (typeof HERO_IMAGES !== 'undefined' && HERO_IMAGES.voltago) || IMG.voltago;
    const gallery = [
      {
        src:productImage, alt:'VoltaGo MAX power bank, front view',
        label:'Product view', caption:'A compact power bank for your everyday kit.'
      },
      {
        src:'assets/img/voltago/backer-reviews.svg',
        alt:'Backed on Kickstarter by 1,591 people; 4.7 from 58 reviews. Verified buyers Angela W.: “this is my travel buddy now. tsa let me carry it no problem. powered my work laptop on a layover.” Rex H.: “All set for another trip power to share if needed”',
        label:'Backer reviews', caption:'1,591 Kickstarter backers · 4.7 from 58 reviews.',
        fullFrame:true
      },
      {
        src:'assets/img/voltago/gallery/multi-device-setup.webp',
        alt:'VoltaGo MAX powering a laptop, tablet, phone, earbuds and handheld console together',
        label:'Everyday setup', caption:'Power a laptop and up to four more devices.'
      },
      {
        src:'assets/img/voltago/travel-benefits.svg',
        alt:'VoltaGo MAX packed in a backpack beside travel benefits: 99Wh carry-on-friendly capacity, 140W USB-C laptop output, up to five devices and 15W Qi2 wireless charging',
        label:'Travel benefits', caption:'Carry-on-friendly capacity, laptop power and Qi2 charging.'
      },
      {
        src:'assets/img/voltago/ports-labelled.png',
        alt:'VoltaGo MAX with the Qi2 pad, display, and labelled USB-C and USB-A input/output ports',
        label:'Ports & output',
        caption:'Identify the Qi2 pad and each charging port.'
      },
      {
        src:'assets/img/voltago/comparison-clean.svg',
        alt:'Side-by-side comparison: VoltaGo MAX offers 27,000mAh, 140W laptop output, up to five devices at 223W combined and 15W Qi2 wireless; typical smaller banks vary',
        label:'VoltaGo MAX vs. a smaller bank', caption:'More output, capacity and wireless charging.'
      },
      {
        src:C.technology.lead.image, alt:C.technology.lead.alt,
        label:'Inside the power bank', caption:'A closer look at the components inside.'
      },
      {
        videoSrc:expertVideo.src, poster:expertVideo.poster, video:true,
        title:`${expertVideo.title} — ${expertVideo.reviewer}`,
        kicker:`EXPERT REVIEW · ${expertVideo.reviewer}`,
        typeLabel:'expert review',
        ariaLabel:`${expertVideo.reviewer} expert review of VoltaGo MAX`,
        alt:`Featured VoltaGo MAX expert review by ${expertVideo.reviewer}`,
        label:`Expert review · ${expertVideo.reviewer}`
      }
    ];

    state.selectedBundle = bundles[0];
    state.selectedBundleId = bundles[0].id;
    ctx.priceOverride = () => ({
      amount:state.selectedBundle.price,
      currency:p.price.currency,
      was:state.selectedBundle.was,
      source:'Live store'
    });
    ctx.currentPrice = () => VoltaComponents.price(p, ctx.priceOverride());
    ctx.discountText = () => state.selectedBundle.save
      ? `Save ${money({ amount:state.selectedBundle.save, currency:p.price.currency })}` : '';
    ctx.getPurchaseOpts = () => ({ package:state.selectedBundle.name });
    ctx.gallery = gallery.filter(item => item.src).map(item => item.src);

    const productLabel = (item) => item.items.map(entry => entry.name).join(' + ');
    const bundleMarkup = bundles.map((bundle, index) => {
      const selected = index === 0;
      const saving = bundle.save
        ? `<span class="vg-bundle__saving">Save ${money({ amount:bundle.save, currency:p.price.currency })}</span>` : '';
      return `<button type="button" class="vg-bundle${selected ? ' is-selected' : ''}"
        role="radio" aria-checked="${selected}" tabindex="${selected ? 0 : -1}" data-vg-bundle="${bundle.id}">
        <span class="vg-bundle__top">
          <span class="vg-bundle__name">${bundle.name}${bundle.badge ? `<em>${bundle.badge}</em>` : ''}</span>
          <span class="vg-bundle__price">${money({ amount:bundle.price, currency:p.price.currency })}</span>
        </span>
        <span class="vg-bundle__items">${productLabel(bundle)}${bundle.freeCase ? ' + free carry case' : ''}</span>
        <span class="vg-bundle__bottom">${saving}<span>${bundle.shipping}</span></span>
      </button>`;
    }).join('');

    const thumbs = gallery.map((item, index) => `
      <button type="button" class="vg-thumb${index === 0 ? ' is-active' : ''}"
        data-vg-thumb="${index}" aria-pressed="${index === 0}"
        aria-label="${item.video ? 'Play' : 'Show'} ${item.label}">
        <img src="${item.poster || item.src}" alt="" loading="${index < 3 ? 'eager' : 'lazy'}" decoding="async">
        ${item.video ? `<span class="vg-thumb__play">${icon('play')}</span>` : ''}
      </button>`).join('');

    const specification = label => C.specifications.find(([key]) => key === label)?.[1] || '';
    const firstValue = label => specification(label).match(/^\S+/)?.[0] || specification(label);
    const dimensionsMatch = specification('Dimensions & Weight')
      .match(/([\d.]+)\s*×\s*([\d.]+)\s*×\s*([\d.]+)\s*cm\s*·\s*([\d.]+)\s*g/i);
    const [length, width, thickness, weight] = dimensionsMatch?.slice(1) || ['21','9.5','2.7','625'];
    const batteryCapacity = specification('Battery Capacity').replace(/\s*\(([^)]+)\)/, ', $1');
    const batteryCells = specification('Battery Technology').replace(' lithium-ion', '');
    const portSpecs = [
      { label:'USB-C1', spec:'USB-C1 Output', input:true, shape:'usb-c' },
      { label:'USB-C2', spec:'USB-C2 Output', shape:'usb-c' },
      { label:'USB-C3', spec:'USB-C3 Output', shape:'usb-c' },
      { label:'USB-A', spec:'USB-A Output', shape:'usb-a' }
    ];
    const fullSpecsAnswerHTML = `<div class="vg-full-spec-answer">
      <div class="vg-full-spec-ports" role="group" aria-label="Output port specifications">
        ${portSpecs.map(({ label, spec, input, shape }) => `
          <div class="vg-full-spec-port">
            <span class="vg-full-spec-port__icon vg-full-spec-port__icon--${shape}" aria-hidden="true"><i></i></span>
            <b>${firstValue(spec)}</b>
            <span>${label}</span>
            ${input ? '<small>Also recharges it</small>' : '<small aria-hidden="true">&nbsp;</small>'}
          </div>`).join('')}
      </div>
      <div class="vg-full-spec-dimensions">
        <div class="vg-full-spec-dimensions__diagram">
          <svg viewBox="0 0 560 250" role="img" aria-labelledby="vg-dimensions-title">
            <title id="vg-dimensions-title">VoltaGo MAX dimensions: ${length} by ${width} by ${thickness} centimetres</title>
            <g fill="none" stroke="#171719" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
              <path d="M66 75h310l69 96H135L66 75Z"/>
              <path d="M66 75v28l69 96v-28M135 171h310v28H135"/>
              <path d="m99 91 45 68h79l-42-68H99Z"/>
              <ellipse cx="309" cy="130" rx="48" ry="31"/>
            </g>
            <g fill="none" stroke="#df4a13" stroke-width="2.5" stroke-linecap="round">
              <path d="M66 50h310M66 42v16M376 42v16"/>
              <path d="m400 72 69 96M393 77l14-9M462 173l14-9"/>
              <path d="M466 174v25M458 174h16M458 199h16"/>
            </g>
            <g fill="#171719" font-family="Montserrat,Arial,sans-serif" font-size="17" font-weight="600">
              <text x="221" y="39" text-anchor="middle">${length} cm</text>
              <text x="474" y="122">${width} cm</text>
              <text x="482" y="195">${thickness} cm</text>
            </g>
          </svg>
        </div>
        <div class="vg-full-spec-weight"><span>Weight</span><b>${weight}g</b></div>
      </div>
      <div class="vg-full-spec-battery"><b>Battery</b><span>${batteryCapacity}, ${batteryCells}</span></div>
    </div>`;

    const faqItems = [
      { question:'Can I take VoltaGo MAX on a plane?', answer:'At 99Wh (27,000mAh), VoltaGo MAX is under the 100Wh threshold and is described by Volta as TSA/FAA carry-on approved. Check your airline’s current rules before flying.' },
      { question:'Will it charge a 16-inch MacBook Pro at full speed?', answer:'USB-C1 delivers up to 140W over USB PD 3.1. Volta states this can take a 16-inch MacBook Pro from 0 to 50% in under 30 minutes. Actual charging depends on the device and conditions.' },
      { question:'How many devices can it charge at once?', answer:'Up to five: three USB-C connections, one USB-A port and the 15W Qi2 wireless pad. Combined output is up to 223W.' },
      { question:'Full specs', answerHTML:fullSpecsAnswerHTML },
      { question:'How quickly does it recharge?', answer:'Volta states about 1.5 hours to recharge using a 60W USB-C PD input. Pass-through charging is supported.' },
      { question:'Are a cable and wall charger included?', answer:'The Solo package includes VoltaGo MAX and the free carry case. A cable or wall charger is not included unless it is listed in the bundle you select.' },
      { question:'What about shipping, returns and warranty?', answer:`${C.offer.shipping} and a 30-day money-back guarantee are listed on the offer page, along with a 12-month limited warranty. Shipping and customs terms vary by destination; review the terms at checkout.` }
    ];
    const purchaseFaqHTML = `<div class="vg-purchase-faq">
      <div class="vg-purchase-faq__head"><span class="vg-eyebrow">Good to know</span>
        <h2 id="vg-faq-title">Questions before you buy?</h2></div>
      <div class="vg-faq-list">${faqItems.map(({ question, answer, answerHTML }) => `
        <details><summary>${question}<span aria-hidden="true">+</span></summary>
          <div class="vg-faq-answer${answerHTML ? ' vg-faq-answer--specs' : ''}">${answerHTML || `<p>${answer}</p>`}</div></details>`).join('')}
      </div>
    </div>`;
    const faqSectionHTML = `<section class="vg-faq-section" aria-labelledby="vg-faq-title">
      ${purchaseFaqHTML}
    </section>`;

    const discountPercent = Math.round((1 - bundles[0].price / bundles[0].was) * 100);
    const audienceSlides = [
      {
        audience:'For work, study & life on the move',
        title:'One power bank for every kind of day.',
        lead:'From study sessions and creator setups to workdays, weekends and travel, power your compatible laptop, phone and everyday essentials with one portable setup.',
        image:'assets/img/voltago/gallery/multi-device-setup.webp',
        alt:'VoltaGo MAX powering a laptop, tablet, phone and other everyday devices'
      },
      {
        audience:'For content creators',
        title:'Keep good ideas in motion.',
        lead:'Bring power for the compatible laptop, phone and everyday devices you rely on to create, edit and share.',
        image:'assets/img/voltago/lifestyle/creator.webp',
        alt:'Creators working with a camera and laptop in a home studio'
      },
      {
        audience:'For students & campus life',
        title:'From lecture hall to late study session.',
        lead:'Carry backup power for compatible devices through classes, library sessions and the journey home.',
        image:'assets/img/voltago/gallery/multi-device-setup.webp',
        alt:'VoltaGo MAX powering a laptop, tablet, phone and other everyday devices'
      },
      {
        audience:'For work & business',
        title:'Keep the workday moving.',
        lead:'Stay ready between meetings, on the commute and through long days with laptop-capable USB-C power.',
        image:'assets/img/voltago/lifestyle/professional.webp',
        alt:'Hands using a laptop beside a VoltaGo MAX power bank and charging cables'
      },
      {
        audience:'For sea travellers',
        title:'Stay powered between ports of call.',
        lead:'Take backup power for the devices you rely on. Check your vessel’s rules for power banks and charging before you sail.',
        image:'assets/img/voltago/lifestyle/sea-travel.webp',
        alt:'Passengers on a cruise ship deck looking out over the sea'
      },
      {
        audience:'For Gen Z & always-connected days',
        title:'Keep your everyday in motion.',
        lead:'Top up a compatible phone and other essentials while out with friends, at events or getting from A to B.',
        image:'assets/img/voltago/lifestyle/always-connected.webp',
        alt:'Woman using her smartphone while out and about'
      }
    ];
    const firstAudience = audienceSlides[0];
    const audienceSwitchHTML = audienceSlides.map(({ audience }, index) => `
      <button type="button" class="vg-campaign-switch__item${index === 0 ? ' is-active' : ''}"
        data-vg-audience-slide="${index}" aria-label="Show slide ${index + 1}: ${audience}"
        aria-pressed="${index === 0}"><span aria-hidden="true">${String(index + 1).padStart(2,'0')}</span></button>`).join('');
    const campaignHeroHTML = `<div class="vg-page">
      <nav class="crumb vg-crumb" aria-label="Breadcrumb">
        <a href="index.html">Home</a><span>/</span><a href="collection.html">Shop</a><span>/</span><span>${C.title}</span>
      </nav>
      <section class="vg-campaign-hero" aria-label="VoltaGo MAX for different lifestyles"
        aria-roledescription="carousel" data-vg-audience-carousel>
        <div class="vg-campaign-hero__copy">
          <span class="vg-eyebrow"><i></i> VOLTAGO MAX · 27,000 mAh</span>
          <div class="vg-campaign-slide" data-vg-audience-content aria-live="off" aria-atomic="true">
            <span class="vg-campaign-audience" data-vg-audience-label>${firstAudience.audience}</span>
            <h1 id="vg-campaign-title" data-vg-audience-title>${firstAudience.title}</h1>
            <p class="vg-campaign-lead" data-vg-audience-lead>${firstAudience.lead}</p>
          </div>
          ${p.rating && p.reviews ? `<div class="vg-rating" role="img"
            aria-label="Rated ${p.rating.toFixed(1)} out of 5 stars from ${p.reviews} reviews">
            <span class="vg-rating__stars" aria-hidden="true">★★★★★</span>
            <b>${p.rating.toFixed(1)}</b><span>${p.reviews} verified reviews</span>
          </div>` : ''}
          <ul class="vg-campaign-checks">
            <li>${icon('check')}<span>Up to 140W USB-C laptop output</span></li>
            <li>${icon('check')}<span>Charge up to five devices at once</span></li>
            <li>${icon('check')}<span>99Wh capacity; check carrier rules before travel</span></li>
          </ul>
          <a class="vg-campaign-cta" href="#vg-buy">Choose your setup <span aria-hidden="true">↗</span></a>
          <div class="vg-campaign-offer">
            <b>${money({ amount:bundles[0].price, currency:p.price.currency })}</b>
            <s>${money({ amount:bundles[0].was, currency:p.price.currency })}</s>
            <span>${discountPercent}% off · free protective case · 30-day guarantee</span>
          </div>
          <div class="vg-campaign-controls" role="group" aria-label="Audience carousel controls">
            <div class="vg-campaign-switch" role="group" aria-label="Choose an audience">
              ${audienceSwitchHTML}
            </div>
            <span class="vg-campaign-count" data-vg-audience-count aria-hidden="true">01 / ${String(audienceSlides.length).padStart(2,'0')}</span>
          </div>
        </div>
        <figure class="vg-campaign-hero__visual">
          <img data-vg-audience-image src="${firstAudience.image}" alt="${firstAudience.alt}"
            fetchpriority="high" decoding="async">
          <button type="button" class="vg-campaign-demo" data-vg-campaign-demo
            aria-label="Watch the 1 minute 24 second VoltaGo MAX product demonstration">
            <span class="vg-campaign-demo__play" aria-hidden="true">${icon('play')}</span>
            <span><b>See VoltaGo MAX in action</b><small>Product demo · ${C.demoVideo.duration}</small></span>
          </button>
        </figure>
      </section>
    </div>`;

    const productChoiceHeading = isPowerbankView ? '' : `
        <div class="vg-product-choice__head">
          <span class="vg-eyebrow"><i></i> Find your VoltaGo MAX</span>
          <h2 id="vg-product-title">Choose your <em>setup.</em></h2>
          <p>Start with the Solo or add the Volta accessories that suit your kit.</p>
        </div>`;
    const productChoiceCrumb = isPowerbankView ? `
        <nav class="crumb vg-crumb vg-product-view-crumb" aria-label="Breadcrumb">
          <a href="index.html">Home</a><span>/</span><a href="collection.html">Shop</a><span>/</span><span>${C.title}</span>
        </nav>` : '';
    const galleryFaq = faqSectionHTML;
    const purchaseFaq = '';
    const productChoiceHTML = `<section class="vg-section vg-product-choice${isPowerbankView ? ' vg-product-choice--view' : ''}" id="vg-buy"
      ${isPowerbankView ? 'aria-label="VoltaGo MAX product and purchase options"' : 'aria-labelledby="vg-product-title"'}>
      <div class="vg-section-inner">
        ${productChoiceCrumb}${productChoiceHeading}
        <div class="vg-hero vg-product-hero">
          <div class="vg-gallery" aria-label="Product gallery">
            <div class="vg-stage">
              <img class="vg-main-img" data-vg-main src="${gallery[0].src}" alt="${gallery[0].alt}" decoding="async">
              <span class="vg-discount-badge" data-vg-discount>${discountPercent}% OFF</span>
              <button type="button" class="vg-zoom" data-vg-zoom aria-label="Zoom product image">
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.7" stroke-linecap="round">
                  <circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5M10.5 7.5v6M7.5 10.5h6"/>
                </svg>
              </button>
              <div class="vg-image-caption" data-vg-caption aria-live="polite" aria-atomic="true">
                <span data-vg-caption-label>${gallery[0].label}</span>
                <b data-vg-caption-text>${gallery[0].caption}</b>
              </div>
              <span class="vg-stage-count" data-vg-count>01 / ${String(gallery.length).padStart(2,'0')}</span>
            </div>
            <div class="vg-thumb-rail" role="group" aria-label="Choose a product image or video">${thumbs}</div>
            <button type="button" class="vg-demo-frame" data-vg-demo-video
              aria-label="Watch the 1 minute 24 second VoltaGo MAX product demonstration">
              <img src="${C.demoVideo.poster}" alt="" loading="lazy" decoding="async">
              <span class="vg-demo-frame__play">${icon('play')}</span>
              <span><b>See VoltaGo MAX in action</b><small>Product demo · ${C.demoVideo.duration}</small></span>
              ${icon('arrow')}
            </button>
            ${galleryFaq}
          </div>
          <div class="vg-product-hero__purchase-col">
          <div class="vg-purchase">
            <span class="vg-eyebrow"><i></i> VOLTAGO MAX · 27,000 mAh</span>
            <${isPowerbankView ? 'h1' : 'h2'} class="vg-purchase-title">One power bank.<br><em>Your whole setup.</em></${isPowerbankView ? 'h1' : 'h2'}>
            ${p.rating && p.reviews ? `<div class="vg-rating" role="img"
              aria-label="Rated ${p.rating.toFixed(1)} out of 5 stars from ${p.reviews} reviews">
              <span class="vg-rating__stars" aria-hidden="true">★★★★★</span>
              <b>${p.rating.toFixed(1)}</b><span>${p.reviews} reviews</span>
            </div>` : ''}
            <p class="vg-summary">A carry-on-friendly 99Wh power bank for your laptop, phone and everyday essentials. Up to 140W from one USB-C port, 223W combined output and Qi2 magnetic charging.</p>
            <div class="vg-hero-specs" aria-label="Key specifications">
              <div><b>27,000</b><span>mAh capacity</span></div>
              <div><b>140W</b><span>USB-C laptop power</span></div>
              <div><b>5</b><span>devices at once</span></div>
            </div>
            <div class="vg-package-heading">
              <div><span class="vg-eyebrow">Choose your setup</span><a href="#vg-specs">Full specifications ↓</a></div>
              <span class="vg-pricing" aria-live="polite">
                <b>${money({ amount:bundles[0].price, currency:p.price.currency })}</b>
                ${bundles[0].was ? `<s>${money({ amount:bundles[0].was, currency:p.price.currency })}</s>` : ''}
              </span>
            </div>
            <div class="vg-bundles" id="vg-packages" role="radiogroup" aria-label="Choose a VoltaGo MAX bundle">${bundleMarkup}</div>
            <div class="vg-qty-row"><span>Quantity</span>
              <div class="vg-qty" role="group" aria-label="Quantity">
                <button type="button" data-vg-qty="-1" aria-label="Decrease quantity">−</button>
                <span data-vg-qty-value aria-live="polite">1</span>
                <button type="button" data-vg-qty="1" aria-label="Increase quantity">+</button>
              </div>
            </div>
            <div class="vg-actions">
              <button type="button" class="vg-add" data-vg-add><span data-add-label aria-live="polite" aria-atomic="true">Add to bag · ${money({ amount:bundles[0].price, currency:p.price.currency })}</span>${icon('arrow')}</button>
              <a class="vg-buy" id="p-buy-now" href="${productURL(p)}">Buy now <span aria-hidden="true">↗</span></a>
            </div>
            <p class="vg-checkout-note">${icon('shield')} Secure checkout on voltacharger.com</p>
            <ul class="vg-assurance" aria-label="Order reassurance">
              <li>${C.offer.carryCase}</li><li>${C.offer.shipping}</li><li>${C.offer.guarantee}</li><li>${C.offer.warranty}</li>
            </ul>
          </div>
          ${purchaseFaq}
          </div>
        </div>
      </div>
    </section>`;

    const trustHTML = `<section class="vg-proof" aria-label="VoltaGo MAX proof points" data-pdp-reveal>
      <div class="vg-proof-inner">
        <div class="vg-proof-intro"><span class="vg-eyebrow">A community-backed design</span><p>${C.proof.notebookcheck}</p></div>
        <div class="vg-proof-stat"><b>${C.proof.crowdfunding}</b><span>crowdfunded on Kickstarter</span></div>
        <div class="vg-proof-stat"><b>${C.proof.backers}</b><span>Kickstarter backers</span></div>
        <div class="vg-proof-stat"><b>${C.proof.customers}</b><span>Volta customers</span></div>
        <a class="vg-proof-stat vg-proof-rating" href="${C.reviews.trustpilotUrl}" target="_blank" rel="noopener noreferrer">
          <b>${C.proof.trustpilot}</b><span>on Trustpilot ↗</span></a>
      </div>
    </section>`;

    const estimatesHTML = C.estimates.map(([device, value]) => `
      <div class="vg-estimate"><b>${value}</b><span>${device}</span></div>`).join('');
    const problemCards = [
      ['The outlets are already taken.','At a busy gate or café, finding a free socket can be harder than finding a seat.'],
      ['A quick top-up may not be enough.','When your laptop joins the phone and other essentials, a little extra capacity can make the difference.'],
      ['Your bag fills with chargers.','A laptop, phone and everyday accessories can mean a different charger for every device.']
    ];
    const problemCardsHTML = problemCards.map(([title, text], index) => `
      <article class="vg-problem-card">
        <span aria-hidden="true">0${index + 1}</span><h3>${title}</h3><p>${text}</p>
      </article>`).join('');
    const problemHTML = `<section class="vg-section vg-problem" aria-labelledby="vg-problem-title" data-pdp-reveal>
      <div class="vg-section-inner">
        <div class="vg-problem-heading">
          <span class="vg-eyebrow"><i></i> The familiar travel scramble</span>
          <h2 id="vg-problem-title">Your battery always dies at the <em>worst moment.</em></h2>
          <p>One low battery can interrupt work, directions or the part of the trip you were looking forward to.</p>
        </div>
        <div class="vg-problem-layout">
          <figure class="vg-problem-photo">
            <img src="assets/img/voltago/lifestyle/traveller.webp"
              alt="Traveller working on a laptop while waiting in an airport lounge" loading="lazy" decoding="async">
          </figure>
          <div class="vg-problem-cards">${problemCardsHTML}</div>
        </div>
      </div>
    </section>`;
    const powerFeatures = [
      ['Laptop power','USB-C PD 3.1 for compatible laptops and other demanding devices.'],
      ['Cable or magnetic','USB-C, USB-A and Qi2 charging in one compact setup.'],
      ['Power at a glance','The LCD keeps charging information visible while you use it.']
    ];
    const powerFeaturesHTML = powerFeatures.map(([title, text], index) => `
      <article class="vg-power-feature"><span aria-hidden="true">0${index + 1}</span>
        <div><h3>${title}</h3><p>${text}</p></div></article>`).join('');
    const powerHTML = `<section class="vg-section vg-power" aria-labelledby="vg-power-title" data-pdp-reveal>
      <div class="vg-section-inner vg-power-grid">
        <figure class="vg-power-visual"><img src="assets/img/voltago/gallery/product-details.webp"
          alt="VoltaGo MAX power banks showing the Qi2 wireless pad, LCD and charging ports" loading="lazy" decoding="async"></figure>
        <div class="vg-power-copy">
          <span class="vg-eyebrow"><i></i> One power bank does the lot</span>
          <h2 id="vg-power-title">${isPowerbankView ? 'More time using.<br><em>Less time looking for a socket.</em>' : 'Power for work.<br><em>Ready for the rest.</em>'}</h2>
          <p>${isPowerbankView
            ? 'A 27,000mAh power bank with 140W USB-C laptop output, Qi2 wireless charging and power for up to five devices—so a low battery is less likely to interrupt your day.'
            : 'Keep the devices you rely on moving with one portable power source—from focused work to the journey home.'}</p>
          <div class="vg-power-features">${powerFeaturesHTML}</div>
        </div>
      </div>
    </section>`;
    const travelMomentsHTML = `<section class="vg-section vg-moments" aria-labelledby="vg-moments-title" data-pdp-reveal>
      <div class="vg-section-inner">
        <div class="vg-moments-heading">
          <span class="vg-eyebrow"><i></i> A simpler travel routine</span>
          <h2 id="vg-moments-title">Charge it tonight.<br><em>Forget about outlets tomorrow.</em></h2>
        </div>
        <div class="vg-moments-grid">
          <article class="vg-moment-card">
            <img src="assets/img/voltago/lifestyle/professional.webp"
              alt="Laptop and everyday devices set up for a workday" loading="lazy" decoding="async">
            <div><span>BEFORE YOU GO</span><h3>Start with your setup ready.</h3>
              <p>Top up the power bank at home, then bring the devices you need for the day.</p></div>
          </article>
          <article class="vg-moment-card">
            <img src="assets/img/voltago/gallery/backpack-carry.webp"
              alt="VoltaGo MAX being placed into a backpack pocket" loading="lazy" decoding="async">
            <div><span>WHEN YOU’RE OUT</span><h3>Take one source of power.</h3>
              <p>Keep a laptop, phone and accessories close to charge whenever a wall outlet isn’t.</p></div>
          </article>
        </div>
      </div>
    </section>`;
    const powerbankAudiences = [
      {
        audience:'Work & business',
        title:'Keep your workday moving.',
        text:'USB-C1 can deliver up to 140W to a compatible laptop, while the other ports keep your phone and essentials topped up.',
        image:'assets/img/voltago/lifestyle/professional.webp',
        alt:'VoltaGo MAX beside a laptop during a workday'
      },
      {
        audience:'Content creators',
        title:'Give every good idea more runway.',
        text:'Keep compatible laptop and phone gear powered while you record, edit or share away from your desk.',
        image:'assets/img/voltago/lifestyle/creator.webp',
        alt:'Content creator working with a camera and laptop'
      },
      {
        audience:'Everyday essentials',
        title:'Keep your essentials close—and charged.',
        text:'Use the USB-C ports or Qi2 magnetic pad to top up a compatible phone and other daily devices on the go.',
        image:'assets/img/voltago/lifestyle/always-connected.webp',
        alt:'Woman using a smartphone while out and about'
      },
      {
        audience:'Travel days',
        title:'Power for the places between plans.',
        text:'Bring 99Wh of backup power for a compatible laptop, phone and essentials between stops.',
        image:'assets/img/voltago/gallery/backpack-carry.webp',
        alt:'VoltaGo MAX packed in a backpack for travel'
      },
      {
        audience:'Airport layovers',
        title:'Make the layover work for you.',
        text:'Stay powered while you wait with up to 140W USB-C laptop output and charging for up to five devices.',
        image:'assets/img/voltago/lifestyle/traveller.webp',
        alt:'Traveller using a laptop while waiting at an airport'
      },
      {
        audience:'Sea travellers',
        title:'Stay powered between ports of call.',
        text:'Take USB-C, USB-A and Qi2 charging for your trip. Check your vessel’s rules for power banks before sailing.',
        image:'assets/img/voltago/lifestyle/sea-travel.webp',
        alt:'Sea travellers aboard a cruise ship'
      }
    ];
    const powerbankAudienceCards = powerbankAudiences.map(({ audience, title, text, image, alt }, index) => `
      <article class="vg-view-audience-card">
        <img src="${image}" alt="${alt}" loading="lazy" decoding="async">
        <div class="vg-view-audience-card__copy">
          <div class="vg-view-audience-card__eyebrow">
            <span class="vg-view-audience-card__number">${String(index + 1).padStart(2,'0')}</span>
            <span class="vg-view-audience-card__audience">${audience}</span>
          </div>
          <h3>${title}</h3>
          <p>${text}</p>
        </div>
      </article>`).join('');
    const powerbankAudiencesHTML = `<section class="vg-section vg-view-audiences" aria-labelledby="vg-view-audiences-title" data-pdp-reveal>
      <div class="vg-section-inner">
        <div class="vg-view-audiences__heading">
          <span class="vg-eyebrow"><i></i> Made for the way you move</span>
          <h2 id="vg-view-audiences-title">One Powerhouse. <em>Every Lifestyle.</em></h2>
          <p>One 99Wh power bank for the laptop, phone and everyday devices you rely on—at work, at home or in transit.</p>
        </div>
        <div class="vg-view-audiences__grid">${powerbankAudienceCards}</div>
      </div>
    </section>`;
    const roadPhotosHTML = C.stories.backerDeliveries.map(backer => `
      <figure class="vg-road-photo"><img src="${backer.src}" alt="${backer.alt}" loading="lazy" decoding="async">
        <figcaption><b>${backer.name}</b><time datetime="${backer.dateTime}">${backer.date}</time></figcaption></figure>`).join('');
    const roadHTML = `<section class="vg-section vg-road" id="vg-road" aria-labelledby="vg-road-title" data-pdp-reveal>
      <div class="vg-section-inner">
        <div class="vg-road-heading"><div><span class="vg-eyebrow"><i></i> Owner snapshots</span>
          <h2 id="vg-road-title">${isPowerbankView ? 'Delivered to <em>backers.</em>' : 'Delivered. <em>Then shared.</em>'}</h2></div>
          <p>Backer photos of VoltaGo MAX and its travel case, shared after delivery.</p></div>
        <div class="vg-road-grid">${roadPhotosHTML}</div>
      </div>
    </section>`;
    const usageHTML = `<section class="vg-section vg-usage" aria-labelledby="vg-usage-title" data-pdp-reveal>
      <div class="vg-section-inner vg-usage-grid">
        <div class="vg-usage-photo">
          <img src="${C.campaign.image}" alt="${C.campaign.alt}" loading="lazy" decoding="async">
          <span>One bank. Your everyday setup.</span>
        </div>
        <div class="vg-usage-copy">
          <span class="vg-eyebrow"><i></i> Battery capacity</span>
          <h2 id="vg-usage-title">27,000mAh.<br><em>Days of phone power.</em></h2>
          <p>One 99Wh power bank for the devices you rely on. These Volta-published estimates show how its capacity may translate into everyday charges.</p>
          <div class="vg-estimates">${estimatesHTML}</div>
          <small class="vg-note">${C.estimatesNote}</small>
        </div>
      </div>
    </section>`;

    const portRows = C.ports.rows.map(([name, output, desc], index) => `
      <li><button type="button" class="vg-port" data-vg-port="${index}" aria-pressed="false">
        <span class="vg-port__name">${name}</span><b>${output}</b><span class="vg-port__desc">${desc}</span>
      </button></li>`).join('');
    const portsHTML = `<section class="vg-section vg-ports" aria-labelledby="vg-ports-title" data-pdp-reveal>
      <div class="vg-section-inner vg-ports-grid">
        <div class="vg-ports-art" data-vg-ports-media>
          <img src="${C.ports.image}" alt="${C.ports.alt}" loading="lazy" decoding="async">
          <span class="vg-port-badge" data-vg-port-badge aria-live="polite"></span>
        </div>
        <div class="vg-ports-copy">
          <span class="vg-eyebrow">Power, distributed intelligently</span>
          <h2 id="vg-ports-title">Five connections.<br><em>One compact bank.</em></h2>
          <p>Charge across three USB-C ports, USB-A and the Qi2 pad. C1 can deliver up to 140W to a laptop while the other ports are in use.</p>
          <ul class="vg-port-list" aria-label="VoltaGo MAX output ports">${portRows}</ul>
          <p class="vg-combined"><b>Up to 223W</b><span>combined output across multiple ports</span></p>
        </div>
      </div>
    </section>`;

    const panels = C.technology.panels.slice(0, 3).map(([title, text], index) => `
      <article class="vg-tech-item"><span>0${index + 1}</span><div><h3>${title}</h3><p>${text}</p></div></article>`).join('');
    const engineeringHTML = `<section class="vg-section vg-engineering" aria-labelledby="vg-tech-title" data-pdp-reveal>
      <div class="vg-section-inner">
        <div class="vg-engineering-heading"><div><span class="vg-eyebrow">Considered engineering</span>
          <h2 id="vg-tech-title">Designed around<br><em>what you carry.</em></h2></div>
          <p>Useful information, easy to see. Long-life cells, pass-through charging and built-in protection, in a single aluminium-cased power bank.</p>
        </div>
        <div class="vg-engineering-grid">
          <figure class="vg-exploded"><img src="${C.technology.lead.image}" alt="${C.technology.lead.alt}" loading="lazy" decoding="async">
            <figcaption>Inside VoltaGo MAX</figcaption></figure>
          <div class="vg-tech-list">${panels}
            <article class="vg-tech-item"><span>04</span><div><h3>Protection &amp; compliance</h3>
              <p>Overcharge, short-circuit and temperature protection. Volta lists Qi2/WPC, CE, FCC and RoHS compliance.</p></div></article>
          </div>
        </div>
        <div class="vg-certifications">
          <div class="vg-certifications__visual"><img src="${C.technology.certificationsImage}" alt="${C.technology.certificationsAlt}" loading="lazy" decoding="async"></div>
          <div class="vg-certifications__copy"><span class="vg-certifications__eyebrow">Travel-ready power</span>
            <h3>99Wh. Ready for carry-on travel.</h3>
            <p>Below the common 100Wh threshold. Check your airline’s current rules before you fly.</p>
          </div>
        </div>
      </div>
    </section>`;

    const quickLabels = new Set([
      'Battery Capacity','Battery Technology','Total Output','USB-C1 Output',
      'USB-C2 Output','USB-C3 Output','USB-A Output','Wireless Charging',
      'Recharge Time','Dimensions & Weight','Travel Compliance'
    ]);
    const quickSpecs = C.specifications.filter(([label]) => quickLabels.has(label));
    const otherSpecs = C.specifications.filter(([label]) => !quickLabels.has(label));
    const specRows = rows => rows.map(([label, value]) => `
      <div class="vg-spec-row"><dt>${label}</dt><dd>${value}</dd></div>`).join('');
    const specsHTML = `<section class="vg-section vg-specs" id="vg-specs" aria-labelledby="vg-specs-title" data-pdp-reveal>
      <div class="vg-section-inner vg-spec-grid">
        <div class="vg-spec-intro"><span class="vg-eyebrow">Technical details</span>
          <h2 id="vg-specs-title">The details,<br><em>at a glance.</em></h2>
          <p>Key specifications from Volta’s product and offer pages.</p></div>
        <div class="vg-spec-content">
          <dl class="vg-spec-list">${specRows(quickSpecs)}</dl>
          <details class="vg-full-specs"><summary>More specifications &amp; compatibility <span aria-hidden="true">+</span></summary>
            <dl class="vg-spec-list">${specRows(otherSpecs)}</dl>
          </details>
          <p class="vg-note">Airline rules can vary. Check your carrier’s current carry-on battery guidance before travel.</p>
        </div>
      </div>
    </section>`;

    const story = C.stories.reviews;
    const reviewQuotesHTML = story.map(review => `
      <blockquote class="vg-review-quote">“${review.quote}”
        <footer>${review.author} <span>· ${review.role}</span></footer>
      </blockquote>`).join('');
    const journeyVideoCardsHTML = C.journeyVideos.map(story => `
      <article class="vg-story-card${story.poster ? '' : ' vg-story-card--empty'}${story.illustrative ? ' vg-story-card--illustrative' : ''}">
        <div class="vg-story-card__media">
          ${story.poster ? `<img src="${story.poster}" alt="${story.alt}" loading="lazy" decoding="async">` : ''}
          ${story.context ? `<span class="vg-story-card__context">${story.context}</span>` : ''}
          <span class="vg-story-card__play" aria-hidden="true">${icon('play')}</span>
        </div>
        <div class="vg-story-card__copy">
          <h3>${story.title}</h3>
          <p>${story.status}</p>
        </div>
      </article>`).join('');
    const expertStory = C.expertVideos.featured;
    const storyPortraitCredits = C.feedbackVideos
      .map(item => item.credit?.replace(/\s*\/\s*Unsplash$/, ''))
      .filter(Boolean).join(', ');
    const expertStoryCardHTML = `
      <button type="button" class="vg-story-card vg-story-card--featured" data-vg-expert-story
        aria-label="Play ${expertStory.reviewer}’s VoltaGo MAX review">
        <span class="vg-story-card__media">
          <img src="${expertStory.poster}" alt="" loading="lazy" decoding="async">
          <span class="vg-story-card__play" aria-hidden="true">${icon('play')}</span>
        </span>
        <span class="vg-story-card__copy">
          <span class="vg-story-card__title">${expertStory.reviewer}’s review</span>
          <span class="vg-story-card__status">Sponsored by Volta · Watch review</span>
        </span>
      </button>`;
    const journeyStoriesHTML = `<section class="vg-section vg-video-stories" aria-labelledby="vg-video-stories-title" data-pdp-reveal>
      <div class="vg-section-inner">
        <h2 id="vg-video-stories-title">Real people using VoltaGo MAX on real trips.</h2>
        <div class="vg-video-stories__grid">${journeyVideoCardsHTML}${expertStoryCardHTML}</div>
        <p class="vg-video-stories__note">The first four story videos are coming soon. Illustrative portraits (Unsplash: ${storyPortraitCredits}) are not VoltaGo MAX customers. Joshua Vergara’s review is available to watch.</p>
      </div>
    </section>`;
    const customerHTML = `<section class="vg-section vg-customer" aria-labelledby="vg-customer-title" data-pdp-reveal>
      <div class="vg-section-inner">
        <div class="vg-customer-intro"><span class="vg-eyebrow"><i></i> From our community</span>
          <h2 id="vg-customer-title">Customer reviews.</h2></div>
        <div class="vg-review-quotes">${reviewQuotesHTML}</div>
        <a class="vg-review-source" href="${C.sourceUrl}" target="_blank" rel="noopener noreferrer">Read more on Volta’s offer page ↗</a>
      </div>
    </section>`;

    const host = document.getElementById('pdp-sections');
    const heroHost = document.getElementById('pdp-hero');
    heroHost.outerHTML = isPowerbankView ? productChoiceHTML : campaignHeroHTML;
    document.querySelector('.c > nav.crumb')?.remove();
    host.innerHTML = (isPowerbankView
      ? [trustHTML, powerbankAudiencesHTML, powerHTML, portsHTML, engineeringHTML, specsHTML, customerHTML, journeyStoriesHTML, roadHTML]
      : [problemHTML, powerHTML, usageHTML, travelMomentsHTML, productChoiceHTML, specsHTML, customerHTML, journeyStoriesHTML, roadHTML, engineeringHTML, portsHTML, trustHTML]
    ).join('');
    document.querySelector('.tm-section')?.remove();
    const faqBand = document.querySelector('.faq-band');
    if(faqBand) faqBand.hidden = true;
    document.getElementById('related')?.replaceChildren();
    const relatedSection = document.querySelector('.pdp-related-section');
    if(relatedSection) relatedSection.hidden = true;

    const closing = document.getElementById('pdp-closing');
    closing.innerHTML = `<section class="vg-close" aria-labelledby="vg-close-title">
      <div class="vg-close-inner">
        <div class="vg-close-copy"><span class="vg-eyebrow"><i></i> Power for every kind of day</span>
          <h2 id="vg-close-title">${isPowerbankView ? 'Ready for your <em>next full day?</em>' : 'For work, study, creative days and <em>everything in between.</em>'}</h2>
          <p>${isPowerbankView
            ? 'Take 27,000mAh of VoltaGo MAX power for the compatible laptop, phone and essentials you need through the day.'
            : 'From campus and creator setups to workdays, weekends and days at sea, keep compatible laptops, phones and essentials charged wherever the day takes you.'}</p>
          <a class="vg-campaign-cta" href="#vg-buy">Choose your setup <span aria-hidden="true">↗</span></a>
        </div>
        <figure class="vg-close-visual"><img data-vg-close-image src="${firstAudience.image}"
          alt="${firstAudience.alt}" loading="lazy" decoding="async">
          <figcaption data-vg-close-audience>${firstAudience.audience}</figcaption></figure>
      </div>
    </section>`;
    bind(ctx, gallery, audienceSlides);
    ctx.refreshPrice();
  }

  function bind(ctx, gallery, audienceSlides){
    const C = VOLTAGO_COMP;
    const p = ctx.product;
    const state = ctx.state;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const main = document.querySelector('[data-vg-main]');
    const count = document.querySelector('[data-vg-count]');
    const captionLabel = document.querySelector('[data-vg-caption-label]');
    const captionText = document.querySelector('[data-vg-caption-text]');
    const discountBadge = document.querySelector('[data-vg-discount]');
    const thumbs = [...document.querySelectorAll('[data-vg-thumb]')];
    const zoom = document.querySelector('[data-vg-zoom]');
    let galleryRequest = 0;
    const audienceLabel = document.querySelector('[data-vg-audience-label]');
    const audienceTitle = document.querySelector('[data-vg-audience-title]');
    const audienceLead = document.querySelector('[data-vg-audience-lead]');
    const audienceImage = document.querySelector('[data-vg-audience-image]');
    const closeImage = document.querySelector('[data-vg-close-image]');
    const closeAudience = document.querySelector('[data-vg-close-audience]');
    const audienceCounter = document.querySelector('[data-vg-audience-count]');
    const audienceControls = document.querySelector('.vg-campaign-controls');
    const audienceCarousel = document.querySelector('[data-vg-audience-carousel]');
    const audienceSwitchItems = [...document.querySelectorAll('[data-vg-audience-slide]')];
    let activeAudience = 0;
    let audienceRequest = 0;
    let autoplayTimer = 0;
    let pointerInsideCarousel = false;
    let focusInsideCarousel = false;
    const autoplayDelay = 6000;
    const audienceImageReadiness = new Map();

    audienceSlides.forEach(({ image }) => {
      if(audienceImageReadiness.has(image)) return;
      const preload = new Image();
      preload.decoding = 'async';
      preload.src = image;
      const ready = typeof preload.decode === 'function'
        ? preload.decode().catch(() => undefined)
        : new Promise(resolve => {
          if(preload.complete) resolve();
          else{
            preload.addEventListener('load', resolve, { once:true });
            preload.addEventListener('error', resolve, { once:true });
          }
        });
      audienceImageReadiness.set(image, ready);
    });

    const autoplayAllowed = () => !reduce && !pointerInsideCarousel &&
      !focusInsideCarousel && !document.hidden;
    const scheduleAutoplay = () => {
      if(!audienceCarousel) return;
      window.clearTimeout(autoplayTimer);
      autoplayTimer = 0;
      if(!autoplayAllowed()) return;
      autoplayTimer = window.setTimeout(() => {
        showAudience(activeAudience + 1, false);
        scheduleAutoplay();
      }, autoplayDelay);
    };

    const showAudience = (index, announce = true) => {
      if(!audienceSlides.length) return;
      activeAudience = (index + audienceSlides.length) % audienceSlides.length;
      const slide = audienceSlides[activeAudience];
      const request = ++audienceRequest;
      const audienceContent = document.querySelector('[data-vg-audience-content]');
      const updateSlide = () => {
        if(request !== audienceRequest) return;
        if(audienceContent) audienceContent.setAttribute('aria-live', announce ? 'polite' : 'off');
        if(audienceLabel) audienceLabel.textContent = slide.audience;
        if(audienceTitle) audienceTitle.textContent = slide.title;
        if(audienceLead) audienceLead.textContent = slide.lead;
        if(audienceCounter) audienceCounter.textContent =
          `${String(activeAudience + 1).padStart(2,'0')} / ${String(audienceSlides.length).padStart(2,'0')}`;
        audienceSwitchItems.forEach((item, itemIndex) => {
          const selected = itemIndex === activeAudience;
          item.classList.toggle('is-active', selected);
          item.setAttribute('aria-pressed', String(selected));
        });
        if(audienceImage){
          audienceImage.alt = slide.alt;
          audienceImage.src = slide.image;
        }
        if(closeImage){
          closeImage.alt = slide.alt;
          closeImage.src = slide.image;
        }
        if(closeAudience) closeAudience.textContent = slide.audience;
      };
      if(reduce){
        updateSlide();
        return;
      }

      audienceContent?.classList.add('is-changing');
      audienceImage?.classList.add('is-changing');
      closeImage?.classList.add('is-changing');
      closeAudience?.classList.add('is-changing');
      window.setTimeout(() => {
        if(request !== audienceRequest) return;
        updateSlide();
        audienceContent?.classList.remove('is-changing');
        closeAudience?.classList.remove('is-changing');
        (audienceImageReadiness.get(slide.image) || Promise.resolve()).then(() => {
          if(request !== audienceRequest) return;
          audienceImage?.classList.remove('is-changing');
          closeImage?.classList.remove('is-changing');
        });
      }, 100);
    };
    audienceSwitchItems.forEach((item, index) => item.addEventListener('click', () => {
      showAudience(index);
      scheduleAutoplay();
    }));
    audienceControls?.addEventListener('keydown', event => {
      if(event.key === 'ArrowLeft' || event.key === 'ArrowRight'){
        event.preventDefault();
        showAudience(activeAudience + (event.key === 'ArrowRight' ? 1 : -1));
        audienceSwitchItems[activeAudience]?.focus();
        scheduleAutoplay();
      }
    });
    audienceCarousel?.addEventListener('pointerenter', () => {
      pointerInsideCarousel = true;
      scheduleAutoplay();
    });
    audienceCarousel?.addEventListener('pointerleave', () => {
      pointerInsideCarousel = false;
      scheduleAutoplay();
    });
    audienceCarousel?.addEventListener('focusin', () => {
      focusInsideCarousel = true;
      scheduleAutoplay();
    });
    audienceCarousel?.addEventListener('focusout', event => {
      if(!audienceCarousel.contains(event.relatedTarget)){
        focusInsideCarousel = false;
        scheduleAutoplay();
      }
    });
    document.addEventListener('visibilitychange', scheduleAutoplay);
    if(audienceCarousel) scheduleAutoplay();

    const selectImage = (index, button) => {
      const request = ++galleryRequest;
      const item = gallery[index];
      if(!item) return;
      if(item.video){
        ctx.openMedia?.({
          src:item.videoSrc, poster:item.poster, title:item.title, kicker:item.kicker,
          typeLabel:item.typeLabel, ariaLabel:item.ariaLabel
        }, button);
        return;
      }
      thumbs.forEach((thumb, i) => {
        const active = i === index;
        thumb.classList.toggle('is-active', active);
        thumb.setAttribute('aria-pressed', String(active));
      });
      if(discountBadge) discountBadge.hidden = index !== 0;
      if(captionLabel) captionLabel.textContent = item.label;
      if(captionText) captionText.textContent = item.caption || '';
      if(main){
        main.classList.toggle('is-full-frame', Boolean(item.fullFrame));
        main.classList.add('is-changing');
        const change = () => {
          if(request !== galleryRequest) return;
          main.src = item.src;
          main.alt = item.alt;
          const clear = () => {
            if(request === galleryRequest) requestAnimationFrame(() => main.classList.remove('is-changing'));
          };
          if(main.complete) clear();
          else main.addEventListener('load', clear, { once:true });
        };
        if(reduce) change();
        else window.setTimeout(change, 100);
      }
      if(count) count.textContent = `${String(index + 1).padStart(2,'0')} / ${String(gallery.length).padStart(2,'0')}`;
    };
    thumbs.forEach((button, index) => button.addEventListener('click', () => selectImage(index, button)));
    zoom?.addEventListener('click', () => ctx.openZoom?.(main?.src, zoom));
    const demoVideoButtons = document.querySelectorAll('[data-vg-campaign-demo], [data-vg-demo-video]');
    demoVideoButtons.forEach(demoVideoButton => demoVideoButton.addEventListener('click', () => ctx.openMedia?.({
      src:C.demoVideo.src,
      poster:C.demoVideo.poster,
      title:`${p.title} product demonstration`,
      kicker:'OFFICIAL PRODUCT DEMONSTRATION',
      typeLabel:'product demo',
      ariaLabel:`VoltaGo MAX product demonstration · ${C.demoVideo.duration}`
    }, demoVideoButton)));
    const expertStoryButton = document.querySelector('[data-vg-expert-story]');
    expertStoryButton?.addEventListener('click', () => ctx.openMedia?.({
      src:C.expertVideos.featured.src,
      poster:C.expertVideos.featured.poster,
      title:`${C.expertVideos.featured.reviewer}’s review`,
      kicker:'SPONSORED REVIEW · VOLTA',
      typeLabel:'expert review',
      ariaLabel:`${C.expertVideos.featured.reviewer}’s expert review of VoltaGo MAX`
    }, expertStoryButton));

    const updateAddLabels = () => {
      const addLabel = `Add to bag · ${money({
        amount:state.selectedBundle.price * state.qty,
        currency:p.price.currency
      })}`;
      document.querySelectorAll('[data-vg-add] [data-add-label], [data-sticky-add] [data-add-label]').forEach(label => {
        label.textContent = addLabel;
      });
    };
    const selectBundle = (id) => {
      state.selectedBundle = VOLTAGO_PACKAGES.find(bundle => bundle.id === id) || VOLTAGO_PACKAGES[0];
      state.selectedBundleId = state.selectedBundle.id;
      updateAddLabels();
      document.querySelectorAll('[data-vg-bundle]').forEach(button => {
        const selected = button.dataset.vgBundle === state.selectedBundle.id;
        button.classList.toggle('is-selected', selected);
        button.setAttribute('aria-checked', String(selected));
        button.tabIndex = selected ? 0 : -1;
      });
      const price = document.querySelector('.vg-pricing');
      if(price){
        const bundle = state.selectedBundle;
        price.innerHTML = `<b>${money({ amount:bundle.price, currency:p.price.currency })}</b>` +
          (bundle.was ? `<s>${money({ amount:bundle.was, currency:p.price.currency })}</s>` : '');
      }
      ctx.refreshPrice();
    };
    const bundleHost = document.querySelector('.vg-bundles');
    bundleHost?.addEventListener('click', event => {
      const button = event.target.closest('[data-vg-bundle]');
      if(button) selectBundle(button.dataset.vgBundle);
    });
    bundleHost?.addEventListener('keydown', event => {
      const current = event.target.closest('[data-vg-bundle]');
      if(!current || !['ArrowRight','ArrowDown','ArrowLeft','ArrowUp'].includes(event.key)) return;
      event.preventDefault();
      const delta = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1 : -1;
      const index = VOLTAGO_PACKAGES.findIndex(bundle => bundle.id === state.selectedBundle.id);
      const next = VOLTAGO_PACKAGES[(index + delta + VOLTAGO_PACKAGES.length) % VOLTAGO_PACKAGES.length];
      selectBundle(next.id);
      bundleHost.querySelector(`[data-vg-bundle="${next.id}"]`)?.focus();
    });

    document.querySelectorAll('[data-vg-qty]').forEach(button => button.addEventListener('click', () => {
      state.qty = Math.max(1, Math.min(99, state.qty + Number(button.dataset.vgQty)));
      const value = document.querySelector('[data-vg-qty-value]');
      if(value) value.textContent = state.qty;
      updateAddLabels();
      ctx.refreshPrice();
    }));

    document.querySelectorAll('[data-vg-add]').forEach(button => {
      ctx.registerAddButton(button);
      button.addEventListener('click', () => ctx.addToCart());
    });

    const ports = [...document.querySelectorAll('[data-vg-port]')];
    const portBadge = document.querySelector('[data-vg-port-badge]');
    const portMedia = document.querySelector('[data-vg-ports-media]');
    let selectedPort = -1;
    const showPort = index => {
      ports.forEach((button, i) => {
        const active = i === index;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', String(active && selectedPort === i));
      });
      if(portMedia) portMedia.classList.toggle('is-port-active', index >= 0);
      if(portBadge) portBadge.textContent = index >= 0
        ? `${C.ports.rows[index][0]} · ${C.ports.rows[index][1]}` : '';
    };
    ports.forEach((button, index) => {
      button.addEventListener('click', () => { selectedPort = index; showPort(index); });
      button.addEventListener('mouseenter', () => showPort(index));
      button.addEventListener('focus', () => showPort(index));
      button.addEventListener('keydown', event => {
        const step = event.key === 'ArrowDown' || event.key === 'ArrowRight' ? 1
          : event.key === 'ArrowUp' || event.key === 'ArrowLeft' ? -1 : 0;
        if(step){ event.preventDefault(); ports[(index + step + ports.length) % ports.length].focus(); }
      });
    });
    document.querySelector('.vg-port-list')?.addEventListener('mouseleave', () => showPort(selectedPort));
    document.querySelector('.vg-port-list')?.addEventListener('focusout', event => {
      if(!event.currentTarget.contains(event.relatedTarget)) showPort(selectedPort);
    });

    const revealTargets = [...document.querySelectorAll('[data-pdp-reveal]')];
    if(!reduce && 'IntersectionObserver' in window){
      document.body.classList.add('vg-motion');
      const observer = new IntersectionObserver(entries => entries.forEach(entry => {
        if(entry.isIntersecting){
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }), { threshold:0.08, rootMargin:'0px 0px -24px 0px' });
      revealTargets.forEach(section => observer.observe(section));
    }
  }

  return { init };
})();
