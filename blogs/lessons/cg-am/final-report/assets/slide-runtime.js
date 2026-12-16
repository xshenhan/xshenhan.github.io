/* Shared slide runtime: 1280x720 scaling + unified step/animation controller + keyboard bridge */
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

  function notifyParent() {
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({
        type: "slide-steps",
        step: state.step,
        total: state.total
      }, "*");
    }
  }

  function applyStep(idx) {
    if (idx < 0) idx = 0;
    if (idx >= state.total) idx = state.total - 1;
    state.step = idx;
    if (typeof state.onStep === "function") {
      state.onStep(state.step);
    }
    notifyParent();
  }

  function stepBy(dir) {
    var next = state.step + dir;
    if (next >= 0 && next < state.total) {
      applyStep(next);
      return true;
    }
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ type: "deck-nav", dir: dir, fromStep: true }, "*");
    }
    return false;
  }

  /* Public API for individual slides */
  window.SLIDE_STEPS = {
    register: function (total, onStep) {
      state.total = Math.max(1, total | 0);
      state.onStep = onStep;
      var wantEnd = location.search.indexOf("step=end") !== -1;
      applyStep(wantEnd ? state.total - 1 : 0);
    },
    set: function (idx) {
      applyStep(idx);
    },
    get: function () {
      return state.step;
    }
  };

  /* Auto-register declarative [data-reveal="N"] elements if slide doesn't call register() */
  window.addEventListener("DOMContentLoaded", function () {
    if (state.onStep) return;
    var nodes = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
    if (nodes.length === 0) {
      notifyParent();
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

  /* Receive step commands from parent shell */
  window.addEventListener("message", function (e) {
    if (!e.data || e.data.type !== "deck-step") return;
    stepBy(e.data.dir);
  });

  /* Handle keyboard events when focus is inside the slide iframe */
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
    var shellKeys = ["ArrowRight", "ArrowLeft", "Home", "End", "o", "O", "f", "F", "n", "N", "Escape"];
    if (shellKeys.indexOf(e.key) !== -1 && window.parent && window.parent !== window) {
      e.preventDefault();
      window.parent.postMessage({ type: "deck-key", key: e.key }, "*");
    }
  });
})();
