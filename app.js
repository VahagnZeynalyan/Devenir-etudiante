// Wires up the language buttons and starts the app.
(function () {
  var buttons = document.querySelectorAll(".langs button");

  buttons.forEach(function (b) {
    b.addEventListener("click", function () { I18n.set(b.getAttribute("data-lang")); });
  });

  document.addEventListener("langchange", function () {
    buttons.forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === I18n.get()));
    });
  });

  I18n.set(I18n.get());
})();
