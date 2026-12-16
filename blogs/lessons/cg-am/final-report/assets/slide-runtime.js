/* Shared slide runtime: exact 1280x720 scaling + keyboard bridge to deck shell */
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

  window.addEventListener("keydown", function (e) {
    if (e.target && e.target.tagName === "INPUT" && e.target.type === "range") {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") return;
    }
    var navKeys = ["ArrowRight", "ArrowLeft", "PageDown", "PageUp", "Home", "End", "o", "O", "f", "F", "n", "N", "Escape"];
    if (navKeys.indexOf(e.key) !== -1 && window.parent && window.parent !== window) {
      e.preventDefault();
      window.parent.postMessage({ type: "deck-key", key: e.key }, "*");
    }
  });
})();
