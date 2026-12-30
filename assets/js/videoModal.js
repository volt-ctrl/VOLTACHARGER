/* ============================================================
   VOLTA — shared on-demand video modal
   Used by the homepage hero and product detail galleries.
   ============================================================ */
window.VoltaVideoModal = (() => {
  const safeId = value => String(value || 'volta-video').replace(/[^a-zA-Z0-9_-]/g, '-');
  const formatTime = value => {
    if(!Number.isFinite(value) || value < 0) return '0:00';
    const seconds = Math.floor(value);
    return Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
  };

  function markup(idPrefix){
    const id = safeId(idPrefix);
    return `<div class="hd-demo-modal" id="${id}-modal" data-volta-video-modal hidden>
      <div class="hd-demo-modal__back" data-demo-close></div>
      <div class="hd-demo-modal__panel" role="dialog" aria-modal="true" aria-labelledby="${id}-title">
        <div class="hd-demo-modal__head">
          <div><span class="hd-demo-modal__kicker" data-demo-kicker>OFFICIAL PRODUCT DEMONSTRATION</span>
            <h2 id="${id}-title" data-demo-title>Product demo</h2></div>
          <button type="button" class="hd-demo-modal__close" data-demo-close aria-label="Close product demo">×</button>
        </div>
        <div class="hd-demo-modal__stage" data-demo-stage>
          <div class="hd-demo-modal__loading" data-demo-loading role="status" aria-live="polite">
            <span class="hd-demo-modal__spinner" aria-hidden="true"></span>Loading video…
          </div>
          <video data-demo-video playsinline muted preload="none" aria-label="Product demonstration"></video>
          <div class="hd-demo-modal__error" data-demo-error hidden role="alert">
            <p>This video could not be loaded.</p><button type="button" class="hd-demo-btn" data-demo-retry>Try again</button>
          </div>
          <button type="button" class="hd-demo-modal__replay" data-demo-replay hidden>↻ Replay demo</button>
        </div>
        <div class="hd-demo-modal__controls">
          <button type="button" class="hd-demo-btn" data-demo-toggle aria-label="Pause video">❚❚ Pause</button>
          <button type="button" class="hd-demo-btn" data-demo-mute aria-label="Unmute video">Sound off</button>
          <input type="range" class="hd-demo-modal__volume" data-demo-volume min="0" max="1" step="0.05" value="1" aria-label="Volume">
          <button type="button" class="hd-demo-btn hd-demo-modal__fullscreen" data-demo-fullscreen aria-label="Enter fullscreen">⛶</button>
          <input type="range" class="hd-demo-modal__progress" data-demo-seek min="0" max="100" step="0.1" value="0" aria-label="Video progress">
          <span class="hd-demo-modal__time" data-demo-time>0:00 / 0:00</span>
        </div>
      </div>
    </div>`;
  }

  function mount({ idPrefix='volta-video', container=document.body, onOpen, onClose } = {}){
    const id = safeId(idPrefix);
    const existing = document.getElementById(`${id}-modal`);
    if(existing && existing.dataset.voltaVideoModal !== undefined){
      return existing.voltaVideoController;
    }

    const host = document.createElement('div');
    host.innerHTML = markup(id);
    const modal = host.firstElementChild;
    container.appendChild(modal);

    const video = modal.querySelector('[data-demo-video]');
    const title = modal.querySelector('[data-demo-title]');
    const kicker = modal.querySelector('[data-demo-kicker]');
    const loading = modal.querySelector('[data-demo-loading]');
    const error = modal.querySelector('[data-demo-error]');
    const replay = modal.querySelector('[data-demo-replay]');
    const toggle = modal.querySelector('[data-demo-toggle]');
    const mute = modal.querySelector('[data-demo-mute]');
    const volume = modal.querySelector('[data-demo-volume]');
    const seek = modal.querySelector('[data-demo-seek]');
    const time = modal.querySelector('[data-demo-time]');
    const fullscreen = modal.querySelector('[data-demo-fullscreen]');
    const closeButton = modal.querySelector('.hd-demo-modal__close');
    let trigger = null;
    let currentMedia = null;
    let seeking = false;
    let openScrollY = 0;

    const setPlaybackLabel = state => {
      if(state === 'playing'){
        toggle.textContent = '❚❚ Pause';
        toggle.setAttribute('aria-label', 'Pause video');
      } else if(state === 'ended'){
        toggle.textContent = '↻ Replay';
        toggle.setAttribute('aria-label', 'Replay video');
      } else {
        toggle.textContent = '▶ Play';
        toggle.setAttribute('aria-label', 'Play video');
      }
    };
    const setSoundLabel = () => {
      mute.textContent = video.muted ? 'Sound off' : 'Sound on';
      mute.setAttribute('aria-label', video.muted ? 'Unmute video' : 'Mute video');
    };
    const updateTime = () => {
      const duration = Number.isFinite(video.duration) ? video.duration : 0;
      const current = Number.isFinite(video.currentTime) ? video.currentTime : 0;
      if(duration && !seeking) seek.value = String((current / duration) * 100);
      seek.style.setProperty('--progress', `${duration ? (Number(seek.value) || 0) : 0}%`);
      time.textContent = `${formatTime(current)} / ${formatTime(duration)}`;
    };
    const play = () => {
      try{
        const promise = video.play();
        if(promise && typeof promise.catch === 'function'){
          promise.catch(() => setPlaybackLabel('paused'));
        }
      } catch {
        setPlaybackLabel('paused');
      }
    };
    const stop = () => {
      video.pause();
      video.removeAttribute('src');
      video.removeAttribute('poster');
      video.load();
      video.muted = true;
      video.volume = 1;
      volume.value = '1';
      seek.value = '0';
      seeking = false;
      updateTime();
      setSoundLabel();
      setPlaybackLabel('paused');
      loading.hidden = true;
      error.hidden = true;
      replay.hidden = true;
      modal.style.removeProperty('--demo-poster');
      currentMedia = null;
    };
    const close = (restoreFocus = true) => {
      if(modal.hidden) return;
      if(document.fullscreenElement && modal.contains(document.fullscreenElement)){
        document.exitFullscreen?.().catch(() => {});
      }
      stop();
      modal.hidden = true;
      document.body.classList.remove('hd-demo-open');
      /* Returning focus must not scroll the page: the underlying product display
         has to stay exactly where it was when the demo was opened. */
      if(restoreFocus && trigger && document.contains(trigger)){
        try{ trigger.focus({ preventScroll:true }); }
        catch { trigger.focus(); }
      }
      trigger = null;
      if(window.scrollY !== openScrollY){
        window.scrollTo({ top:openScrollY, behavior:'instant' });
      }
      if(typeof onClose === 'function') onClose({ restoreFocus });
    };
    const open = (media, opener = document.activeElement) => {
      if(!media || !media.src) return false;
      if(!modal.hidden){
        if(document.fullscreenElement && modal.contains(document.fullscreenElement)){
          document.exitFullscreen?.().catch(() => {});
        }
        stop();
      }
      document.querySelectorAll('video').forEach(other => {
        if(other !== video && !other.paused) other.pause();
      });
      if(modal.hidden) openScrollY = window.scrollY;
      trigger = opener;
      currentMedia = media;
      title.textContent = media.title || 'Product demo';
      kicker.textContent = media.kicker || 'OFFICIAL PRODUCT DEMONSTRATION';
      const typeLabel = media.typeLabel || 'product demo';
      closeButton.setAttribute('aria-label', `Close ${typeLabel}`);
      replay.textContent = `↻ Replay ${typeLabel}`;
      video.setAttribute('aria-label', media.ariaLabel || (media.title
        ? `${media.title} demonstration`
        : 'Product demonstration'));
      if(media.poster){
        video.poster = media.poster;
        /* Resolve against the document: a custom property used inside a
           stylesheet resolves relative URLs from the stylesheet's directory. */
        const posterURL = new URL(media.poster, document.baseURI).href;
        modal.style.setProperty('--demo-poster', `url("${posterURL}")`);
      } else {
        video.removeAttribute('poster');
        modal.style.removeProperty('--demo-poster');
      }
      video.muted = media.muted !== false;
      video.volume = Number.isFinite(media.volume) ? media.volume : 1;
      volume.value = String(video.volume);
      seek.value = '0';
      seeking = false;
      updateTime();
      setSoundLabel();
      setPlaybackLabel('paused');
      loading.hidden = false;
      error.hidden = true;
      replay.hidden = true;
      modal.hidden = false;
      document.body.classList.add('hd-demo-open');
      if(typeof onOpen === 'function') onOpen(media);
      video.src = media.src;
      video.load();
      if(media.autoplay !== false) play();
      closeButton.focus();
      return true;
    };
    const togglePlayback = () => {
      if(video.ended){
        video.currentTime = 0;
        play();
      } else if(video.paused) play();
      else video.pause();
    };
    const toggleSound = () => {
      video.muted = !video.muted;
      if(!video.muted && video.volume === 0){
        video.volume = 1;
        volume.value = '1';
      }
      setSoundLabel();
    };
    const toggleFullscreen = async () => {
      try{
        if(document.fullscreenElement && modal.contains(document.fullscreenElement)){
          await document.exitFullscreen();
        } else if(modal.requestFullscreen){
          await modal.requestFullscreen();
        } else if(video.webkitEnterFullscreen){
          video.webkitEnterFullscreen();
        }
      } catch {}
    };

    video.addEventListener('loadedmetadata', updateTime);
    video.addEventListener('canplay', () => { loading.hidden = true; error.hidden = true; });
    video.addEventListener('playing', () => { loading.hidden = true; replay.hidden = true; setPlaybackLabel('playing'); });
    video.addEventListener('pause', () => { if(!video.ended) setPlaybackLabel('paused'); });
    video.addEventListener('ended', () => { replay.hidden = false; setPlaybackLabel('ended'); });
    video.addEventListener('error', () => {
      if(modal.hidden || !video.getAttribute('src')) return;
      loading.hidden = true;
      error.hidden = false;
      setPlaybackLabel('paused');
    });
    video.addEventListener('timeupdate', updateTime);
    modal.addEventListener('click', event => {
      if(event.target.closest('[data-demo-close]')) close(true);
      else if(event.target.closest('[data-demo-toggle]')) togglePlayback();
      else if(event.target.closest('[data-demo-mute]')) toggleSound();
      else if(event.target.closest('[data-demo-retry]')){
        if(currentMedia){
          error.hidden = true;
          loading.hidden = false;
          video.src = currentMedia.src;
          video.load();
          play();
        }
      }
      else if(event.target.closest('[data-demo-replay]')){
        video.currentTime = 0;
        play();
      }
      else if(event.target.closest('[data-demo-fullscreen]')) toggleFullscreen();
    });
    seek.addEventListener('input', () => {
      if(!Number.isFinite(video.duration) || !video.duration) return;
      seeking = true;
      video.currentTime = (Number(seek.value) / 100) * video.duration;
      updateTime();
    });
    seek.addEventListener('change', () => { seeking = false; });
    volume.addEventListener('input', () => {
      video.volume = Number(volume.value);
      video.muted = video.volume === 0;
      setSoundLabel();
    });
    document.addEventListener('fullscreenchange', () => {
      const active = Boolean(document.fullscreenElement && modal.contains(document.fullscreenElement));
      fullscreen.textContent = active ? '×' : '⛶';
      fullscreen.setAttribute('aria-label', active ? 'Exit fullscreen' : 'Enter fullscreen');
    });
    document.addEventListener('keydown', event => {
      if(modal.hidden) return;
      if(event.key === 'Escape'){
        if(document.fullscreenElement && modal.contains(document.fullscreenElement)){
          event.preventDefault();
          document.exitFullscreen?.().catch(() => {});
          return;
        }
        close(true);
      } else if(event.key === 'Tab'){
        const focusable = [...modal.querySelectorAll(
          'button:not([disabled]), input:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
        )].filter(element => !element.closest('[hidden]') && element.getClientRects().length);
        if(!focusable.length){
          event.preventDefault();
          closeButton.focus();
          return;
        }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if(event.shiftKey && (document.activeElement === first || !modal.contains(document.activeElement))){
          event.preventDefault();
          last.focus();
        } else if(!event.shiftKey && (document.activeElement === last || !modal.contains(document.activeElement))){
          event.preventDefault();
          first.focus();
        }
      } else if(event.key === ' ' && !/^(BUTTON|INPUT)$/.test(event.target.tagName) && modal.contains(event.target)){
        event.preventDefault();
        togglePlayback();
      }
    });
    document.addEventListener('focusin', event => {
      if(!modal.hidden && !modal.contains(event.target)) closeButton.focus();
    });

    const controller = {
      element:modal,
      video,
      open,
      close,
      get isOpen(){ return !modal.hidden; }
    };
    modal.voltaVideoController = controller;
    return controller;
  }

  return { markup, mount };
})();
