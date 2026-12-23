/* Deck Slide Preloader — double-buffered adjacent slide cache with media warm-up.
 * Keeps [current - behind, current + ahead] slides mounted in hidden iframes so
 * images, fonts, DOM layout, and <video> buffers are ready before advancing.
 * Background frames are automatically paused and muted to prevent audio leaks.
 */
(function (global) {
  "use strict";

  var STYLE_ID = "xshan-deck-preload-style";
  var STYLE_CSS = [
    ".deck-stage{position:relative;}",
    ".deck-frame.is-preloaded{position:absolute;inset:0;width:100%;height:100%;border:0;opacity:0;visibility:hidden;pointer-events:none;z-index:0;}",
    ".deck-frame.is-active{position:relative;opacity:1;visibility:visible;pointer-events:auto;z-index:2;}"
  ].join("");

  function ensureStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var st = document.createElement("style");
    st.id = STYLE_ID;
    st.textContent = STYLE_CSS;
    document.head.appendChild(st);
  }

  function buildUrl(slide, ver, targetStep) {
    var q = "?v=" + encodeURIComponent(ver || "1");
    if (targetStep === "end") q += "&step=end";
    else if (typeof targetStep === "number" && targetStep > 0) q += "&step=" + targetStep;
    return slide.file + q;
  }

  function pauseMedia(iframe, warm) {
    var doc;
    try {
      doc = iframe.contentDocument || (iframe.contentWindow && iframe.contentWindow.document);
    } catch (_e) {
      return;
    }
    if (!doc) return;
    var media = doc.querySelectorAll("video, audio");
    media.forEach(function (el) {
      if (warm && el.tagName === "VIDEO") {
        if (el.getAttribute("preload") !== "auto") {
          el.setAttribute("preload", "auto");
        }
        // Trigger metadata/initial buffer fetch for videos without playing
        try {
          if (el.readyState === 0 && (el.currentSrc || el.src || el.querySelector("source"))) {
            el.load();
          }
        } catch (_e) {}
      }
      if (el.dataset.deckAutoplay === undefined) {
        el.dataset.deckAutoplay = el.autoplay ? "1" : "0";
      }
      try {
        if (!el.paused) el.pause();
      } catch (_e) {}
    });
  }

  function resumeMedia(iframe) {
    var doc;
    try {
      doc = iframe.contentDocument || (iframe.contentWindow && iframe.contentWindow.document);
    } catch (_e) {
      return;
    }
    if (!doc) return;
    var videos = doc.querySelectorAll("video");
    videos.forEach(function (el) {
      var wantPlay = el.dataset.deckAutoplay === "1" || el.autoplay;
      if (wantPlay) {
        try {
          var p = el.play();
          if (p && typeof p.catch === "function") p.catch(function () {});
        } catch (_e) {}
      }
    });
  }

  function createDeckPreloader(opts) {
    ensureStyle();
    var stage = opts.stage;
    var slides = opts.slides || [];
    var ver = opts.ver || "1";
    var ahead = typeof opts.ahead === "number" ? opts.ahead : 2;
    var behind = typeof opts.behind === "number" ? opts.behind : 1;
    var onActiveChange = typeof opts.onActiveChange === "function" ? opts.onActiveChange : function () {};

    var cache = new Map(); // index -> { iframe, stepKey, ready, warmTimer }
    var activeIndex = -1;
    var idleHandle = null;

    // Seed initial iframe node if provided
    var seedIframe = opts.initialFrame || null;

    function createIframe(index, stepKey, isActive) {
      var s = slides[index];
      var el;
      if (seedIframe) {
        el = seedIframe;
        seedIframe = null;
      } else {
        el = document.createElement("iframe");
        el.className = "deck-frame";
        el.title = "Slide viewport";
        el.setAttribute("aria-hidden", isActive ? "false" : "true");
        el.setAttribute("loading", "eager");
        stage.appendChild(el);
      }
      el.dataset.slideIndex = String(index);
      el.classList.toggle("is-active", isActive);
      el.classList.toggle("is-preloaded", !isActive);
      el.src = buildUrl(s, ver, stepKey);

      var entry = { iframe: el, stepKey: stepKey, ready: false, warmTimers: [] };
      el.addEventListener("load", function () {
        entry.ready = true;
        if (activeIndex !== index) {
          pauseMedia(el, true);
          // Re-check a few times in case slide JS assigns video.src asynchronously
          [120, 450, 1200].forEach(function (ms) {
            var t = setTimeout(function () {
              if (activeIndex !== index && cache.get(index) === entry) {
                pauseMedia(el, true);
              }
            }, ms);
            entry.warmTimers.push(t);
          });
        }
      });
      cache.set(index, entry);
      return entry;
    }

    function clearTimers(entry) {
      while (entry.warmTimers && entry.warmTimers.length) {
        clearTimeout(entry.warmTimers.pop());
      }
    }

    function destroyEntry(index) {
      var entry = cache.get(index);
      if (!entry) return;
      clearTimers(entry);
      pauseMedia(entry.iframe, false);
      try {
        entry.iframe.src = "about:blank";
      } catch (_e) {}
      if (entry.iframe.parentNode) entry.iframe.parentNode.removeChild(entry.iframe);
      cache.delete(index);
    }

    function pruneWindow(center) {
      var minKeep = Math.max(0, center - behind);
      var maxKeep = Math.min(slides.length - 1, center + ahead);
      Array.from(cache.keys()).forEach(function (idx) {
        if (idx < minKeep || idx > maxKeep) {
          destroyEntry(idx);
        }
      });
    }

    function preloadOne(idx) {
      if (idx < 0 || idx >= slides.length) return;
      if (cache.has(idx)) return;
      createIframe(idx, 0, false);
    }

    function schedulePreload(center) {
      if (idleHandle !== null) {
        if (typeof global.cancelIdleCallback === "function") global.cancelIdleCallback(idleHandle);
        else clearTimeout(idleHandle);
        idleHandle = null;
      }
      var targets = [];
      for (var d = 1; d <= ahead; d++) {
        if (center + d < slides.length) targets.push(center + d);
      }
      for (var b = 1; b <= behind; b++) {
        if (center - b >= 0) targets.push(center - b);
      }
      var cursor = 0;
      function stepNext() {
        idleHandle = null;
        if (center !== activeIndex) return;
        while (cursor < targets.length && cache.has(targets[cursor])) cursor++;
        if (cursor >= targets.length) return;
        preloadOne(targets[cursor++]);
        if (cursor < targets.length) {
          if (typeof global.requestIdleCallback === "function") {
            idleHandle = global.requestIdleCallback(stepNext, { timeout: 1200 });
          } else {
            idleHandle = setTimeout(stepNext, 260);
          }
        }
      }
      // Small delay so current slide paints/animates first
      idleHandle = setTimeout(function () {
        if (typeof global.requestIdleCallback === "function") {
          idleHandle = global.requestIdleCallback(stepNext, { timeout: 1000 });
        } else {
          stepNext();
        }
      }, 220);
    }

    function show(index, targetStep) {
      var stepKey = targetStep === "end" ? "end" : (typeof targetStep === "number" && targetStep > 0 ? targetStep : 0);
      var prevIndex = activeIndex;
      activeIndex = index;

      // Demote previous active iframe and pause its media
      if (prevIndex >= 0 && prevIndex !== index) {
        var prev = cache.get(prevIndex);
        if (prev) {
          clearTimers(prev);
          prev.iframe.classList.remove("is-active");
          prev.iframe.classList.add("is-preloaded");
          prev.iframe.setAttribute("aria-hidden", "true");
          pauseMedia(prev.iframe, false);
        }
      }

      var entry = cache.get(index);
      if (entry && entry.ready && entry.stepKey === stepKey) {
        clearTimers(entry);
        entry.iframe.classList.remove("is-preloaded");
        entry.iframe.classList.add("is-active");
        entry.iframe.setAttribute("aria-hidden", "false");
        resumeMedia(entry.iframe);
      } else if (entry && entry.stepKey === stepKey) {
        clearTimers(entry);
        entry.iframe.classList.remove("is-preloaded");
        entry.iframe.classList.add("is-active");
        entry.iframe.setAttribute("aria-hidden", "false");
        resumeMedia(entry.iframe);
      } else if (entry && entry.ready && typeof stepKey === "number") {
        // Reuse already-loaded frame and jump step via postMessage
        clearTimers(entry);
        entry.stepKey = stepKey;
        entry.iframe.classList.remove("is-preloaded");
        entry.iframe.classList.add("is-active");
        entry.iframe.setAttribute("aria-hidden", "false");
        resumeMedia(entry.iframe);
        try {
          entry.iframe.contentWindow.postMessage({ type: "deck-set-step", step: stepKey }, "*");
        } catch (_e) {}
      } else {
        if (entry) destroyEntry(index);
        entry = createIframe(index, stepKey, true);
      }

      onActiveChange(entry.iframe);
      pruneWindow(index);
      schedulePreload(index);
      return entry.iframe;
    }

    return {
      show: show,
      getActiveFrame: function () {
        var e = cache.get(activeIndex);
        return e ? e.iframe : null;
      },
      isCurrentWindow: function (win) {
        var e = cache.get(activeIndex);
        return !!(e && win && e.iframe.contentWindow === win);
      },
      getCachedIndices: function () {
        return Array.from(cache.keys()).sort(function (a, b) { return a - b; });
      }
    };
  }

  global.createDeckPreloader = createDeckPreloader;
})(window);
