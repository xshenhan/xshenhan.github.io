/* Shared slide runtime: exact 1280x720 responsive scaling + keyboard bridge to deck shell */
(function () {
  function scaleSlide() {
    var slide = document.querySelector(".slide");
    if (!slide) return;
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    var scale = Math.min(vw / 1280, vh / 720);
    slide.style.transform = "scale(" + scale + ")";
  }

  window.addEventListener("resize", scaleSlide);
  window.addEventListener("DOMContentLoaded", scaleSlide);
  scaleSlide();

  /* Forward navigation keys to parent deck shell even when user interacted with a widget inside this slide */
  window.addEventListener("keydown", function (e) {
    if (e.target && (e.target.tagName === "INPUT" && e.target.type === "range")) {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") return;
    }
    var navKeys = ["ArrowRight", "ArrowLeft", "PageDown", "PageUp", "Home", "End", "o", "O", "f", "F", "Escape"];
    if (navKeys.indexOf(e.key) !== -1 && window.parent && window.parent !== window) {
      e.preventDefault();
      window.parent.postMessage({ type: "deck-key", key: e.key }, "*");
    }
  });
})();
