// Feature 3: "What do I need in the final?"
// needed = (target * (done + final) - current * done) / final
(function () {
  var ids = ["f-current", "f-done", "f-final", "f-target"];
  var inputs = {};
  ids.forEach(function (id) {
    inputs[id] = document.getElementById(id);
    inputs[id].addEventListener("input", update);
  });
  var out = document.getElementById("f-result");

  function update() {
    var raw = ids.map(function (id) { return inputs[id].value; });
    if (raw[0].trim() === "" || raw[1].trim() === "" || raw[2].trim() === "") {
      return Util.renderHint(out, "emptyHint", "hint");
    }
    var current = Util.parse(raw[0]);
    var done = Util.parse(raw[1]);
    var fin = Util.parse(raw[2]);
    var target = raw[3].trim() === "" ? 10 : Util.parse(raw[3]);

    if (!Util.isMark(current) || !Util.isMark(target)) return Util.renderHint(out, "invalidHint", "error");
    if (!Util.isCoef(done) || !Util.isCoef(fin)) return Util.renderHint(out, "invalidCoef", "error");

    var needed = (target * (done + fin) - current * done) / fin;
    var t = Util.fmt(target);

    if (needed <= 0) {
      return Util.renderHint(out, "needSecured", "pass", { target: t });
    }
    if (needed > 20) {
      return Util.renderHint(out, "needImpossible", "error", { n: Util.fmt(needed) });
    }
    Util.renderResult(out, {
      kind: "info",
      labelKey: "needResult",
      value: needed,
      message: I18n.t("needOk", { n: Util.fmt(needed), target: t })
    });
  }

  document.addEventListener("langchange", update);
  update();
})();
