/* Keep direct selection, the presenter, and the audience on one step index. */
(function () {
  var stage = document.querySelector(".experiment");
  var count = Number(stage.dataset.total);
  var controls = stage.querySelectorAll("[data-pick]");
  var items = stage.querySelectorAll("[data-focus]");
  var panels = stage.querySelectorAll("[data-show]");

  // Update highlights and expose only the active commentary and data panel.
  function renderStep(step) {
    stage.dataset.step = String(step);
    for (var item of items) {
      item.classList.toggle("is-on", Number(item.dataset.focus) === step);
      if (item.hasAttribute("data-delay")) {
        item.classList.toggle("waiting", Number(item.dataset.delay) > step);
      }
    }
    for (var control of controls) {
      control.setAttribute("aria-pressed", String(Number(control.dataset.pick) === step));
    }
    for (var panel of panels) {
      panel.hidden = Number(panel.dataset.show) !== step;
    }
  }

  // A clicked control goes through the shared runtime so that both windows follow it.
  function pickStep(event) {
    window.SLIDE_STEPS.set(Number(event.currentTarget.dataset.pick));
  }
  for (var control of controls) control.addEventListener("click", pickStep);
  window.SLIDE_STEPS.register(count, renderStep);
})();
