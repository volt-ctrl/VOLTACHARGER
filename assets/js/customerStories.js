/* ============================================================
   VOLTA — Customer Stories / Video Testimonials (Electric Glass)
   Data-driven placeholder cards that switch to real video playback
   as soon as a verified `video` source is added to CUSTOMER_STORIES.
   Never invents names, quotes, ratings or verified-purchase status.
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {

  const grid = document.getElementById('stories-grid');
  if(!grid || typeof CUSTOMER_STORIES === 'undefined' || !CUSTOMER_STORIES.length) return;

  const playSVG = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>';
  const checkSVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l4 4 10-10"/></svg>';

  /* ---------- reusable testimonial card ----------
     Accepts: name, product, thumbnail, video, summary, verifiedPurchase,
     alt, featured. Only verified fields are ever rendered. */
  function StoryCard(s){
    const hasVideo = Boolean(s.video);
    const name = s.name ? s.name : 'Customer name coming soon';
    const product = s.product ? s.product : 'Product association to be confirmed';
    const aria = hasVideo
      ? `Play customer story video for ${s.name || product}`
      : 'Customer video coming soon — story placeholder';
    const sizes = s.featured
      ? '(max-width:640px) 92vw, (max-width:1023px) 92vw, 620px'
      : '(max-width:640px) 92vw, (max-width:1023px) 46vw, 380px';
    return `<button type="button" class="story-card${s.featured ? ' story-card--featured' : ''}"
        data-story-open="${s.id}" aria-label="${aria}">
      <span class="story-card__media">
        <img src="${s.thumbnail}" ${s.thumbnailSmall
          ? `srcset="${s.thumbnailSmall} 640w, ${s.thumbnail} 1200w" sizes="${sizes}"`
          : ''} alt="${s.alt || 'Lifestyle portrait placeholder'}" width="1200" height="900"
          loading="lazy" decoding="async">
        <span class="story-card__scrim" aria-hidden="true"></span>
        <span class="story-card__label">${hasVideo ? 'Customer story' : 'Video testimonial coming soon'}</span>
        <span class="story-card__play" aria-hidden="true">${playSVG}</span>
      </span>
      <span class="story-card__body">
        <span class="story-card__name">${name}</span>
        <span class="story-card__product${s.product ? '' : ' story-card__product--pending'}">${product}</span>
        ${s.summary ? `<span class="story-card__summary">${s.summary}</span>` : ''}
        ${s.verifiedPurchase ? `<span class="story-card__verified">${checkSVG}Verified purchase</span>` : ''}
        <span class="story-card__foot"><i aria-hidden="true"></i>${hasVideo ? 'Watch video' : 'Customer story placeholder'}</span>
      </span>
    </button>`;
  }

  grid.innerHTML = CUSTOMER_STORIES.map(StoryCard).join('');

  /* Retain Unsplash photographer/source attribution for every placeholder */
  const credits = document.getElementById('stories-credits');
  if(credits){
    const seen = new Map();
    CUSTOMER_STORIES.forEach(s => { if(s.credit) seen.set(s.credit.url, s.credit); });
    if(seen.size){
      credits.innerHTML = 'Placeholder portraits: ' + [...seen.values()].map(c =>
        `<a href="${c.url}" target="_blank" rel="noopener noreferrer">${c.name}</a>`
      ).join(', ') + ' via <a href="https://unsplash.com" target="_blank" rel="noopener noreferrer">Unsplash</a>. Portraits are illustrative and not Volta customers.';
    }
  }

  /* ---------- shared modal: placeholder notice + future video player ---------- */
  const modal = document.getElementById('stories-modal');
  const video = document.getElementById('stories-video');
  const title = document.getElementById('stories-modal-title');
  const notice = modal && modal.querySelector('[data-story-notice]');
  const player = modal && modal.querySelector('[data-story-player]');
  const loading = modal && modal.querySelector('[data-story-loading]');
  const errorBox = modal && modal.querySelector('[data-story-error]');
  const replay = modal && modal.querySelector('[data-story-replay]');
  const btnToggle = modal && modal.querySelector('[data-story-toggle]');
  const btnMute = modal && modal.querySelector('[data-story-mute]');
  const bar = modal && modal.querySelector('[data-story-bar]');
  const closeBtn = modal && modal.querySelector('.stories-modal__close');
  let trigger = null;
  let currentId = null;

  function stopVideo(){
    if(!video) return;
    video.pause();
    video.removeAttribute('src');
    video.load();
    if(loading) loading.hidden = false;
    if(errorBox) errorBox.hidden = true;
    if(replay) replay.hidden = true;
    if(bar) bar.style.width = '0%';
  }
  function syncToggle(){
    if(!btnToggle || !video) return;
    if(video.ended){
      btnToggle.textContent = '↻ Replay';
      btnToggle.setAttribute('aria-label', 'Replay video');
    } else if(video.paused){
      btnToggle.textContent = '▶ Play';
      btnToggle.setAttribute('aria-label', 'Play video');
    } else {
      btnToggle.textContent = '❚❚ Pause';
      btnToggle.setAttribute('aria-label', 'Pause video');
    }
  }
  function loadVideo(src){
    if(!video || !src) return;
    loading.hidden = false;
    errorBox.hidden = true;
    replay.hidden = true;
    bar.style.width = '0%';
    video.src = src;
    video.load();
    video.play().catch(() => {
      /* Autoplay can be blocked; controls remain available. */
      syncToggle();
    });
  }
  function open(id, el){
    if(!modal || !video) return;
    const s = CUSTOMER_STORIES.find(x => x.id === id);
    if(!s) return;
    stopVideo();
    trigger = el;
    currentId = id;
    modal.dataset.state = s.video ? 'video' : 'placeholder';
    title.textContent = s.video
      ? (s.name ? `${s.name} — ${s.product}` : s.product)
      : 'Customer video coming soon.';
    if(s.video){
      notice.hidden = true;
      player.hidden = false;
      video.setAttribute('aria-label', `Customer story video for ${s.name || s.product}`);
      video.muted = true;
      btnMute.textContent = 'Sound off';
      btnMute.setAttribute('aria-label', 'Unmute video');
      btnToggle.textContent = '❚❚ Pause';
      btnToggle.setAttribute('aria-label', 'Pause video');
      loadVideo(s.video);
    } else {
      player.hidden = true;
      notice.hidden = false;
    }
    modal.hidden = false;
    document.body.classList.add('stories-open');
    closeBtn.focus();
  }
  function close(restoreFocus){
    if(!modal || modal.hidden) return;
    stopVideo();
    modal.hidden = true;
    document.body.classList.remove('stories-open');
    currentId = null;
    if(restoreFocus && trigger && document.contains(trigger)) trigger.focus();
    trigger = null;
  }

  if(modal && video){
    video.addEventListener('canplay', () => {
      loading.hidden = true;
      errorBox.hidden = true;
    });
    video.addEventListener('playing', () => {
      loading.hidden = true;
      errorBox.hidden = true;
      replay.hidden = true;
      syncToggle();
    });
    video.addEventListener('pause', syncToggle);
    video.addEventListener('ended', () => { replay.hidden = false; syncToggle(); });
    video.addEventListener('error', () => {
      if(modal.hidden || modal.dataset.state !== 'video' || !video.getAttribute('src')) return;
      loading.hidden = true;
      errorBox.hidden = false;
      syncToggle();
    });
    video.addEventListener('timeupdate', () => {
      if(video.duration) bar.style.width = (video.currentTime / video.duration * 100) + '%';
    });

    grid.addEventListener('click', e => {
      const card = e.target.closest('[data-story-open]');
      if(card) open(card.dataset.storyOpen, card);
    });
    modal.addEventListener('click', e => {
      if(e.target.closest('[data-story-close]')) close(true);
      else if(e.target.closest('[data-story-toggle]')){
        if(!video.getAttribute('src')){
          const s = CUSTOMER_STORIES.find(x => x.id === currentId);
          if(s && s.video) loadVideo(s.video);
        } else if(video.ended){
          video.currentTime = 0;
          video.play().catch(() => {});
        } else if(video.paused) video.play().catch(() => {});
        else video.pause();
      }
      else if(e.target.closest('[data-story-mute]')){
        video.muted = !video.muted;
        btnMute.textContent = video.muted ? 'Sound off' : 'Sound on';
        btnMute.setAttribute('aria-label', video.muted ? 'Unmute video' : 'Mute video');
      }
      else if(e.target.closest('[data-story-retry]')){
        const s = CUSTOMER_STORIES.find(x => x.id === currentId);
        if(s && s.video) loadVideo(s.video);
      }
      else if(e.target.closest('[data-story-replay]')){
        video.currentTime = 0;
        video.play().catch(() => {});
      }
    });
    document.addEventListener('keydown', e => {
      if(e.key === 'Escape' && !modal.hidden) close(true);
    });
    document.addEventListener('visibilitychange', () => {
      if(document.hidden && !modal.hidden && !video.paused) video.pause();
    });
  }
});
