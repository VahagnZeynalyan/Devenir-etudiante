// Feature 2: weighted average with coefficients.
(function () {
  var list = document.getElementById("w-rows");
  var total = document.getElementById("w-total");
  var out = document.getElementById("w-result");

  function field(cls, key, value) {
    var input = document.createElement("input");
    input.type = "text";
    input.className = cls;
    input.setAttribute("autocomplete", "off");
    if (cls !== "name") input.setAttribute("inputmode", "decimal");
    input.setAttribute("data-i18n-placeholder", key);
    input.setAttribute("data-i18n-aria", key);
    if (value) input.value = value;
    input.addEventListener("input", update);
    if (cls === "coef") input.addEventListener("focus", function () { input.select(); });
    return input;
  }

  function addRow(focus) {
    var row = Util.el("div", "row weighted");
    var name = field("name", "subjectLabel");
    var mark = field("mark", "markLabel");
    var coef = field("coef", "coefLabel", "1");
    var del = Util.el("button", "icon-btn", "×");
    del.type = "button";
    del.setAttribute("data-i18n-aria", "remove");
    del.addEventListener("click", function () {
      if (list.children.length > 1) {
        row.remove();
      } else {
        name.value = ""; mark.value = ""; coef.value = "1";
      }
      update();
    });
    row.append(name, mark, coef, del);
    list.appendChild(row);
    I18n.apply(row);
    if (focus) name.focus();
  }

  function reset() {
    list.textContent = "";
    for (var i = 0; i < 3; i++) addRow(false);
    update();
  }

  function update() {
    var rows = Array.prototype.map.call(list.children, function (r) {
      return { mark: r.querySelector(".mark").value, coef: r.querySelector(".coef").value };
    }).filter(function (r) { return r.mark.trim() !== ""; });

    var coefSum = 0;
    rows.forEach(function (r) {
      var c = Util.parse(r.coef);
      if (Util.isCoef(c)) coefSum += c;
    });
    total.textContent = I18n.t("totalCoef", { n: Util.fmt(coefSum) });

    if (!rows.length) return Util.renderHint(out, "emptyHint", "hint");

    var marks = rows.map(function (r) { return Util.parse(r.mark); });
    if (!marks.every(Util.isMark)) return Util.renderHint(out, "invalidHint", "error");
    var coefs = rows.map(function (r) { return Util.parse(r.coef); });
    if (!coefs.every(Util.isCoef)) return Util.renderHint(out, "invalidCoef", "error");

    var sum = 0, weight = 0;
    for (var i = 0; i < marks.length; i++) { sum += marks[i] * coefs[i]; weight += coefs[i]; }
    var avg = sum / weight;
    var v = Util.verdictFor(avg);
    Util.renderResult(out, { kind: v.kind, labelKey: "resultWeighted", value: avg, message: v.message });
  }

  document.getElementById("w-add").addEventListener("click", function () { addRow(true); });
  document.getElementById("w-clear").addEventListener("click", reset);
  document.addEventListener("langchange", update);
  reset();
})();
