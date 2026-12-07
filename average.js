// Feature 1: simple average of marks out of 20.
(function () {
  var list = document.getElementById("avg-rows");
  var out = document.getElementById("avg-result");

  function addRow(focus) {
    var row = Util.el("div", "row");
    var input = document.createElement("input");
    input.type = "text";
    input.setAttribute("inputmode", "decimal");
    input.setAttribute("autocomplete", "off");
    input.setAttribute("data-i18n-placeholder", "markLabel");
    input.setAttribute("data-i18n-aria", "markLabel");
    input.addEventListener("input", update);
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); addRow(true); }
    });

    var del = Util.el("button", "icon-btn", "×");
    del.type = "button";
    del.setAttribute("data-i18n-aria", "remove");
    del.addEventListener("click", function () {
      if (list.children.length > 1) row.remove(); else input.value = "";
      update();
    });

    row.append(input, del);
    list.appendChild(row);
    I18n.apply(row);
    if (focus) input.focus();
  }

  function reset() {
    list.textContent = "";
    for (var i = 0; i < 3; i++) addRow(false);
    update();
  }

  function update() {
    var values = Array.prototype.map.call(list.querySelectorAll("input"), function (i) { return i.value; })
      .filter(function (v) { return v.trim() !== ""; });
    if (!values.length) return Util.renderHint(out, "emptyHint", "hint");
    var nums = values.map(Util.parse);
    if (!nums.every(Util.isMark)) return Util.renderHint(out, "invalidHint", "error");
    var avg = nums.reduce(function (a, b) { return a + b; }, 0) / nums.length;
    var v = Util.verdictFor(avg);
    Util.renderResult(out, { kind: v.kind, labelKey: "resultAverage", value: avg, message: v.message });
  }

  document.getElementById("avg-add").addEventListener("click", function () { addRow(true); });
  document.getElementById("avg-clear").addEventListener("click", reset);
  document.addEventListener("langchange", update);
  reset();
})();
