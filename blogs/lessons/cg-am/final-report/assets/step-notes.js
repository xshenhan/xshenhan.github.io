/* Render identical, text-only notes in both windows, with optional inline emphasis. */
(function () {
  var body = document.getElementById("notesBody");
  var title = document.getElementById("notesTitle");
  var caption = title || document.querySelector(".notes-panel__hd span");
  var fallback = caption.textContent;

  // Replace only the active step. Shared and single-note slides keep their original copy.
  function show(slide, step, label) {
    var current = slide.stepNotes && slide.stepNotes[step];
    var meta = slide.stepMeta && slide.stepMeta[step];
    var text = current || slide.notes || slide.claim || "";
    var pos = meta ? text.indexOf(meta.key) : -1;
    document.body.classList.toggle("guided-notes", pos >= 0);
    if (pos < 0) {
      caption.textContent = title ? label + " \u00b7 " + slide.title : fallback;
      body.textContent = text;
    } else {
      var focus = document.createElement("strong");
      focus.textContent = meta.key;
      body.replaceChildren(text.slice(0, pos), focus, text.slice(pos + meta.key.length));
      var timing = document.createElement("span");
      timing.className = "step-timing";
      timing.textContent = meta.range;
      caption.replaceChildren(label + " \u00b7 " + meta.label, timing);
    }
    body.scrollTop = 0;
  }

  window.showDeckNotes = show;
})();
