// Shared helpers: number parsing, formatting, and the result box with the 0-20 scale.
var Util = (function () {
  var PASS = 10;

  function parse(value) {
    var s = String(value == null ? "" : value).trim().replace(",", ".");
    if (s === "") return NaN;
    return Number(s);
  }

  function isMark(n) { return Number.isFinite(n) && n >= 0 && n <= 20; }
  function isCoef(n) { return Number.isFinite(n) && n > 0; }

  function fmt(n) {
    var s = String(Math.round(n * 100) / 100);
    if (I18n.get() !== "en") s = s.replace(".", ",");
    return s;
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  // Horizontal 0-20 scale with a tick at the pass mark (10) and a marker at the value.
  function scale(value) {
    var wrap = el("div");
    var pct = Math.min(Math.max(value, 0), 20) / 20 * 100;
    var bar = el("div", "scale");
    bar.setAttribute("role", "img");
    bar.setAttribute("aria-label", fmt(value) + " / 20");
    var fill = el("div", "scale-fill");
    fill.style.width = pct + "%";
    var tick = el("div", "scale-pass");
    var marker = el("div", "scale-marker");
    marker.style.left = pct + "%";
    bar.append(fill, tick, marker);
    var ends = el("div", "scale-ends");
    ends.append(el("span", "", "0"), el("span", "", String(PASS)), el("span", "", "20"));
    wrap.append(bar, ends);
    return wrap;
  }

  function verdictFor(value) {
    var v = Math.round(value * 100) / 100;
    if (v >= PASS) return { kind: "pass", message: I18n.t("pass") };
    return { kind: "fail", message: I18n.t("fail", { gap: fmt(PASS - v) }) };
  }

  // o = { kind, labelKey, value, message }
  function renderResult(box, o) {
    box.className = "result is-" + o.kind;
    box.textContent = "";
    if (o.labelKey) {
      box.appendChild(el("p", "result-label", I18n.t(o.labelKey)));
      var v = el("p", "result-value", fmt(o.value));
      v.appendChild(el("small", "", " / 20"));
      box.appendChild(v);
      box.appendChild(scale(o.value));
    }
    if (o.message) box.appendChild(el("p", "verdict", o.message));
  }

  function renderHint(box, key, kind, vars) {
    box.className = "result is-" + kind;
    box.textContent = I18n.t(key, vars);
  }

  return {
    parse: parse, isMark: isMark, isCoef: isCoef, fmt: fmt, el: el,
    verdictFor: verdictFor, renderResult: renderResult, renderHint: renderHint
  };
})();
