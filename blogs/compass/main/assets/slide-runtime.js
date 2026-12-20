/* Shared slide runtime: 1280x720 scaling + unified step/animation controller + keyboard & hover bridge */
(function () {
  function scaleSlide() {
    var slide = document.querySelector(".slide");
    if (!slide) return;
    var scale = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
    slide.style.transform = "scale(" + scale + ")";
  }

  window.addEventListener("resize", scaleSlide);
  window.addEventListener("DOMContentLoaded", scaleSlide);
  scaleSlide();

  var state = {
    total: 1,
    step: 0,
    onStep: null
  };

  function getQueryParam(name) {
    var m = new RegExp("[?&]" + name + "=([^&]+)").exec(location.search);
    return m ? decodeURIComponent(m[1]) : null;
  }

  function notifyParent(silent) {
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({
        type: "slide-steps",
        step: state.step,
        total: state.total,
        silent: !!silent
      }, "*");
    }
  }

  function applyStep(idx, silent) {
    if (idx < 0) idx = 0;
    if (idx >= state.total) idx = state.total - 1;
    state.step = idx;
    if (silent) document.documentElement.classList.add("no-init-anim");
    if (typeof state.onStep === "function") {
      state.onStep(state.step);
    }
    if (silent) {
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          document.documentElement.classList.remove("no-init-anim");
        });
      });
    }
    notifyParent(silent);
  }

  function stepBy(dir) {
    var next = state.step + dir;
    if (next >= 0 && next < state.total) {
      applyStep(next, false);
      return true;
    }
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ type: "deck-nav", dir: dir, fromStep: true }, "*");
    }
    return false;
  }

  window.SLIDE_STEPS = {
    register: function (total, onStep) {
      state.total = Math.max(1, total | 0);
      state.onStep = onStep;
      var qStep = getQueryParam("step");
      var init = 0;
      if (qStep === "end") init = state.total - 1;
      else if (qStep !== null && !isNaN(parseInt(qStep, 10))) init = parseInt(qStep, 10);
      applyStep(init, true);
    },
    set: function (idx) {
      applyStep(idx, false);
    },
    get: function () {
      return state.step;
    }
  };

  window.addEventListener("DOMContentLoaded", function () {
    if (state.onStep) return;
    var nodes = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
    if (nodes.length === 0) {
      notifyParent(true);
      return;
    }
    var maxStep = 0;
    nodes.forEach(function (el) {
      var n = parseInt(el.getAttribute("data-reveal"), 10);
      if (!isNaN(n) && n > maxStep) maxStep = n;
    });
    window.SLIDE_STEPS.register(maxStep + 1, function (step) {
      nodes.forEach(function (el) {
        var n = parseInt(el.getAttribute("data-reveal"), 10);
        el.classList.toggle("is-revealed", step >= n);
      });
    });
  });

  /* Receive commands from parent shell (step relative or jump to exact step from presenter sync) */
  window.addEventListener("message", function (e) {
    if (!e.data) return;
    if (e.data.type === "deck-step") {
      stepBy(e.data.dir);
    } else if (e.data.type === "deck-set-step") {
      applyStep(e.data.step, true);
    }
  });

  /* Forward bottom-edge mouse hover to parent shell so auto-hide control bar wakes smoothly */
  var lastNearBottom = false;
  window.addEventListener("mousemove", function (e) {
    if (!window.parent || window.parent === window) return;
    var near = (window.innerHeight - e.clientY) <= 84;
    if (near !== lastNearBottom) {
      lastNearBottom = near;
      window.parent.postMessage({ type: "deck-hover-bottom", active: near }, "*");
    }
  });
  document.addEventListener("mouseleave", function () {
    if (lastNearBottom && window.parent && window.parent !== window) {
      lastNearBottom = false;
      window.parent.postMessage({ type: "deck-hover-bottom", active: false }, "*");
    }
  });

  /* Forward keyboard navigation when focus is inside iframe */
  window.addEventListener("keydown", function (e) {
    if (e.target && e.target.tagName === "INPUT" && e.target.type === "range") {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") return;
    }
    if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") {
      e.preventDefault();
      stepBy(1);
      return;
    }
    if (e.key === "ArrowUp" || e.key === "PageUp") {
      e.preventDefault();
      stepBy(-1);
      return;
    }
    var shellKeys = ["ArrowRight", "ArrowLeft", "Home", "End", "o", "O", "f", "F", "n", "N", "p", "P", "m", "M", "Escape"];
    if (shellKeys.indexOf(e.key) !== -1 && window.parent && window.parent !== window) {
      e.preventDefault();
      window.parent.postMessage({ type: "deck-key", key: e.key }, "*");
    }
  });

  /* Single-click anywhere on slide page (except interactive controls or text selection) advances step/slide */
  var pointerDown = null;
  document.addEventListener("mousedown", function (e) {
    if (e.button !== 0) {
      pointerDown = null;
      return;
    }
    pointerDown = { x: e.clientX, y: e.clientY };
  });

  document.addEventListener("click", function (e) {
    if (e.button !== 0 || e.defaultPrevented) return;
    if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
    if (pointerDown && Math.hypot(e.clientX - pointerDown.x, e.clientY - pointerDown.y) > 6) return;
    var sel = window.getSelection && window.getSelection();
    if (sel && String(sel).trim().length > 0) return;
    var el = e.target && e.target.nodeType === 1 ? e.target : (e.target && e.target.parentElement);
    if (el && el.closest("button, a, input, select, textarea, label, [role='button'], [data-no-advance]")) return;
    stepBy(1);
  });
})();
