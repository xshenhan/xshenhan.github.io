(() => {
  'use strict';

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const connection = navigator.connection;
  const automatic = () => !motion.matches && !(connection && connection.saveData);
  const previews = Array.from(document.querySelectorAll('[data-preview]'));
  const states = new Map();

  function load(video) {
    const source = video.querySelector('source[data-src]');
    if (source && !source.hasAttribute('src')) {
      source.src = source.dataset.src;
      video.load();
    }
  }

  function update(video) {
    const state = states.get(video);
    const shouldPlay = !document.hidden && state.visible && !state.pausedByUser &&
      (state.requestedByUser || automatic());
    if (shouldPlay) {
      load(video);
      video.muted = true;
      const attempt = video.play();
      if (attempt) attempt.catch(() => {}); // The visible play button also handles autoplay denial.
    } else {
      video.pause();
    }
  }

  previews.forEach((video) => {
    const button = video.closest('.publication-preview').querySelector('.preview-toggle');
    states.set(video, { visible: false, pausedByUser: false, requestedByUser: false });
    button.hidden = false;
    const title = video.closest('.publication').querySelector('h3').textContent;
    button.setAttribute('aria-label', `Play preview: ${title}`);
    button.addEventListener('click', () => {
      const state = states.get(video);
      state.pausedByUser = !video.paused;
      state.requestedByUser = video.paused;
      // A keyboard-activated button can be visible while its video is just outside the viewport.
      state.visible = true;
      update(video);
    });
    video.addEventListener('play', () => {
      button.textContent = 'Pause preview';
      button.setAttribute('aria-label', `Pause preview: ${title}`);
      button.setAttribute('aria-pressed', 'true');
    });
    video.addEventListener('pause', () => {
      button.textContent = 'Play preview';
      button.setAttribute('aria-label', `Play preview: ${title}`);
      button.setAttribute('aria-pressed', 'false');
    });
    video.addEventListener('error', () => {
      button.textContent = 'Retry preview';
    });
  });

  if ('IntersectionObserver' in window) {
    const nearby = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting && automatic()) load(target);
      });
    }, { rootMargin: '200px 0px' });
    const visible = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        states.get(target).visible = isIntersecting;
        update(target);
      });
    }, { threshold: 0.1 });
    previews.forEach((video) => { nearby.observe(video); visible.observe(video); });
  }
  // Without IntersectionObserver, keep static posters and explicit play controls.
  const refresh = () => previews.forEach(update);
  document.addEventListener('visibilitychange', refresh);
  motion.addEventListener('change', refresh);
  if (connection) connection.addEventListener('change', refresh);

  const globeButton = document.querySelector('.globe-load');
  if (!globeButton) return;
  const frame = document.querySelector('.visitor-globe-frame');
  const status = document.querySelector('.globe-status');
  let currentFrame;
  let timer;
  globeButton.hidden = false;
  globeButton.addEventListener('click', () => {
    if (currentFrame) currentFrame.remove();
    clearTimeout(timer);
    globeButton.hidden = true;
    status.textContent = 'Loading visitor globe…';
    currentFrame = document.createElement('iframe');
    currentFrame.title = 'Visitor globe by MapMyVisitors';
    currentFrame.setAttribute('sandbox', 'allow-scripts');
    currentFrame.referrerPolicy = 'no-referrer';
    // A separate parser preserves document.write-based embeds without blocking or replacing this page.
    // Third-party code is isolated from our DOM and only fetched after an explicit click.
    currentFrame.srcdoc = `<!doctype html><html><head><meta name="referrer" content="no-referrer"><style>html,body{margin:0;width:112px;height:112px;overflow:hidden}canvas,img,iframe{width:112px!important;height:112px!important;object-fit:contain}</style></head><body><script id="mapmyvisitors" src="https://mapmyvisitors.com/globe.js?d=pCGDI4H2YBwfwe81Q-WiqDIGQpQcxL9w2TsWuXpsu6M" onload="parent.postMessage('visitor-globe-loaded','*')" onerror="parent.postMessage('visitor-globe-error','*')"><\/script></body></html>`;
    frame.appendChild(currentFrame);
    timer = setTimeout(failed, 12000);
  });
  function failed() {
    clearTimeout(timer);
    if (currentFrame) currentFrame.remove();
    currentFrame = null;
    globeButton.hidden = false;
    globeButton.textContent = 'Retry globe';
    status.textContent = 'Globe unavailable. You can retry or visit the map service.';
  }
  window.addEventListener('message', (event) => {
    if (!currentFrame || event.source !== currentFrame.contentWindow) return;
    if (event.data === 'visitor-globe-error') failed();
    if (event.data === 'visitor-globe-loaded') {
      clearTimeout(timer);
      globeButton.hidden = false;
      globeButton.textContent = 'Reload globe';
      status.textContent = 'If the globe is blank, reload or visit the map service.';
    }
  });
})();
