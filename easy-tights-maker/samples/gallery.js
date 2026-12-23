// Samples of Easy Tights Maker: rows of legs and arms that turn, photographs of Milltina (photos.js). The whole page is seen from
// one side: turn a row and every other one stands the same way, so going down the page changes nothing.
(function () {
  "use strict";
  var W = window.GALLERY_WORDS, root = document.documentElement, page = document.getElementById("page");
  var asked = new URLSearchParams(location.search).get("lang");
  var LANGS = ["ja", "ko", "en"];
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function kept() { try { return localStorage.getItem("eukkbi-lang"); } catch (e) { return null; } }
  var guess = (navigator.language || "ja").slice(0, 2);
  var lang = LANGS.indexOf(asked) >= 0 ? asked : LANGS.indexOf(kept()) >= 0 ? kept() : LANGS.indexOf(guess) >= 0 ? guess : "en";

  function el(tag, cls, parent) { var e = document.createElement(tag); if (cls) e.className = cls; if (parent) parent.appendChild(e); return e; }
  // texts are ours (words.js), never from the address: innerHTML is only used for <br> and <small> in them
  var said = [];
  function say(e, key, html) { said.push([e, key, html]); put(e, key, html); return e; }
  function word(key) { var t = W[key]; return t ? t[LANGS.indexOf(lang)] : key; }
  function put(e, key, html) { if (html) e.innerHTML = word(key); else e.textContent = word(key); }

  // ---- what every sample wears (names: ROW_SAMPLE in words.js) ------------------------------------------------------
  // row -> its samples -> which turn (../milltina.py names them); the high-leg asks for its own by the sliders
  // how each kind stands when the page looks from the front (degrees): the high-leg so that both legs' cuts are seen, the legs so
  // that the light lies on the calf, the arms with the back of the hand
  var HOME = -34, STAND = { hero: 50, leg: 50, arm: 0, neck: -24, high: HOME };
  var CUT = { side: 125, curve: 80 };      // mm, % : the cut of the store picture
  function map(list, make) { var o = {}; list.forEach(function (k) { o[k] = make(k); }); return o; }
  function hues(of) { return map(["black", "grey", "white", "brown", "tan", "beige", "navy", "pink", "wine"], function (c) { return c === "black" ? of : of + "_" + c; }); }
  var KIND = { hero: "hero", arms: "arm", arms_length: "arm", neck: "neck", neck_sleeve: "neck", neck_kind: "neck", high: "high" }, SETS = {      // (all others: "leg")
    hero: { black: "sheer", wine: "latex", net: "net" },
    kind: { sheer: "sheer30", thick: "sheer110", fabric: "fabric40", latex: "latex100", net: "net20", own: "own" },
    denier: map([5, 10, 20, 30, 40, 60, 80, 110], function (d) { return "sheer" + d; }),
    colour: hues("sheer30"), colour_thick: hues("sheer110"), colour_fabric: hues("fabric40"), colour_latex: hues("latex80"),
    shine: { sheer0: "sheer40", sheer50: "sheer40_50", sheer100: "sheer40_100", fabric0: "fabric0", fabric50: "fabric50", fabric100: "fabric100", latex10: "latex10", latex50: "latex50", latex100: "latex100" },
    length: { sock: "sock", knee: "knee", over: "over", thigh: "sheer60", warmer: "warmer", two: "two" },
    hole: map([10, 15, 20, 30], function (h) { return "net" + h; }),
    arms: { sheer: "sheer30", thick: "sheer110", fabric: "fabric40", latex: "latex100", net: "net20" },
    arms_length: { glove: "glove", half: "half", long: "sheer60", sleeve: "sleeve" },
    neck: { low: "low", mid: "mid", tall: "tall" }, neck_sleeve: { none: "bare", some: "mid" },
    neck_kind: { sheer: "sheer30", net: "net20", fabric: "mid", latex: "latex100" },
    high: { both: "", one: "_one" },
    own: { sample: "own" }
  };

  // (Shared/booth/build-samples.ps1 says so while the version on sale still closes the fingers of a fishnet glove)
  if (root.dataset.soon === "net-glove") { delete SETS.arms.net; W.arms_p = W.arms_p_soon; }

  // ---- how the page is looked at: one for all rows -------------------------------------------------------------------
  var eye = { at: 0, speed: 0, sweep: null };      // at: degrees turned
  function sweep(from, to, span, soft) { eye.speed = 0; eye.sweep = { began: performance.now(), span: span, a: from, b: to, soft: soft }; eye.at = from; wake(); }
  function front() { var to = 360 * Math.round(eye.at / 360); if (still) { eye.at = to; eye.speed = 0; eye.sweep = null; wake(); } else sweep(eye.at, to, 700); }
  // the high-leg has two ends (it is not shown from behind): it stops there. -> the page's turn it can go to, in the same lap
  function ends(row, at) {
    if (!row || !row.cut || !Photos.high()) return at;
    var p = Photos.high(), a = p.from - HOME, b = p.to - HOME, lap = 360 * Math.round((at - (a + b) / 2) / 360);
    return Math.min(b + lap, Math.max(a + lap, at));
  }
  function near(now, goal, dt, tau) { if (still || tau <= 0) return goal; var x = goal + (now - goal) * Math.exp(-dt / tau); return Math.abs(x - goal) < 1e-3 ? goal : x; }

  // ---- one row ----------------------------------------------------------------------------------------------------
  var rows = [], hand = { x: -1, y: -1 };
  function Row(stage, id) {
    var set = SETS[id]; this.stage = stage; this.kind = KIND[id] || "leg"; this.looks = Object.keys(set).map(function (k) { return set[k]; }); this.figures = [];
    // every sample: a = its own turn, g = how far it has come forward in the hand (v = how fast)
    this.each = this.looks.map(function () { return { a: eye.at, g: 0, v: 0 }; });
    this.canvas = el("canvas", "glass", stage); this.cells = null; this.drawn = null; this.near = false; this.lead = 0; this.held = false; this.led = false;
    var me = this; rows.push(this);
    var down = null;
    stage.addEventListener("pointerdown", function (e) {
      if (e.button) return;
      down = { x: e.clientX, at: eye.at, when: performance.now(), last: e.clientX, on: e.pointerType === "mouse" };
      eye.speed = 0; eye.by = me; me.led = true; me.lead = me.under(e.clientX, e.clientY); if (down.on) { eye.sweep = null; me.take(true); }
      stage.classList.add("held"); try { stage.setPointerCapture(e.pointerId); } catch (x) { /* a finger already gone */ }
      wake();
    });
    stage.addEventListener("pointermove", function (e) {
      var real = e.clientX !== hand.x || e.clientY !== hand.y; hand.x = e.clientX; hand.y = e.clientY;     // (scrolling under a resting mouse also sends this)
      if (!real) return;
      if (!down) { me.name(me.under(e.clientX, e.clientY)); wake(); return; }
      if (!down.on) { if (Math.abs(e.clientX - down.x) < 5) return; down.on = true; eye.sweep = null; down.at = eye.at; down.x = down.last = e.clientX; me.take(true); }        // (a finger that only scrolls takes nothing)
      var now = performance.now(), turn = 360 / Math.min(720, Math.max(320, stage.clientWidth * 0.8));     // about one stage's width = once round
      // (at an end the hand starts anew from there: pulling back moves it at once)
      var to = down.at + (e.clientX - down.x) * turn; eye.at = ends(me, to); if (eye.at !== to) { down.at = eye.at; down.x = e.clientX; }
      eye.speed = 0.6 * eye.speed + 0.4 * (e.clientX - down.last) * turn / Math.max(1, now - down.when);
      eye.speed = Math.max(-0.7, Math.min(0.7, eye.speed));      // (let go at full speed: half a turn more)
      down.last = e.clientX; down.when = now; wake();
    });
    function up() { if (!down) return; if (still || performance.now() - down.when > 80) eye.speed = 0; down = null; me.take(false); stage.classList.remove("held"); wake(); }
    stage.addEventListener("pointerup", up); stage.addEventListener("pointercancel", up); stage.addEventListener("lostpointercapture", up);
    stage.addEventListener("pointerleave", function () { if (!down) me.name(-1); });
    stage.addEventListener("dblclick", front);
    stage.addEventListener("keydown", function (e) {
      var by = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[e.key];
      if (e.key !== "Home" && !by) return;
      e.preventDefault(); Photos.finer(); eye.by = me; me.led = true; if (e.key === "Home") return front();
      eye.speed = 0; eye.sweep = null; me.lead = by > 0 ? 0 : me.each.length - 1; eye.at = ends(me, eye.at + by * 15); wake();
    });
    new ResizeObserver(function () { me.cells = null; wake(); }).observe(stage);
  }
  // the sample nearest to a place on the screen
  Row.prototype.under = function (x, y) {
    var best = 0, least = 1e9;
    this.figures.forEach(function (f, i) { var b = f.getBoundingClientRect(); if (!b.width) return; var d = Math.hypot(b.left + b.width / 2 - x, Math.max(0, b.top - y, y - b.bottom) * 3); if (d < least) { least = d; best = i; } });
    return best;
  };
  Row.prototype.name = function (which) { if (this.named === which) return; this.named = which; var all = this.names || []; for (var i = 0; i < all.length; i++) all[i].classList.toggle("on", i === which); };
  Row.prototype.take = function (yes) { if (yes) Photos.finer(); this.held = yes; this.name(yes ? this.lead : -1); };
  // the one in the hand turns with it, the others run after it like a wave; all come to rest on the same side
  Row.prototype.follow = function (dt) {
    var moving = false, me = this, lead = this.place() && this.cells.filter(function (c) { return c.i === me.lead; })[0];
    this.each.forEach(function (one, i) {
      var c = me.cells && me.cells.filter(function (c) { return c.i === i; })[0], far = lead && c ? Math.hypot((c.x - lead.x) / c.w, (c.y - lead.y) / c.h) : 0;
      // (the high-leg: always inside its two ends; from one end to the other it swings round)
      var at = me.cut ? ends(me, eye.at) : eye.at; if (me.cut) at -= 360 * Math.round(at / 360);
      one.a = near(one.a, at, dt, me.led ? (far ? 26 + 30 * far : 0) : me.cut && Math.abs(one.a - at) > 20 ? 90 : 0);
      var goal = me.held && i === me.lead ? 1 : 0;
      if (still) one.g = 0; else { for (var left = dt; left > 0; left -= 8) { var h = Math.min(8, left) / 1000; one.v += ((goal - one.g) * 320 - one.v * 21) * h; one.g += one.v * h; } if (Math.abs(one.g - goal) < .002 && Math.abs(one.v) < .02) { one.g = goal; one.v = 0; } }
      if (one.a !== at || one.g !== goal || one.v) moving = true;
    });
    return moving;
  };
  // where every sample stands inside the row's picture, in its pixels
  Row.prototype.place = function () {
    if (this.cells) return true;
    var box = this.canvas.getBoundingClientRect(), k = Math.min(window.devicePixelRatio || 1, 2), me = this;
    if (!box.width) return false;
    this.canvas.width = Math.round(box.width * k); this.canvas.height = Math.round(box.height * k); this.cells = []; this.drawn = null;
    this.figures.forEach(function (f, i) {
      var b = f.getBoundingClientRect(); if (!b.width) return;      // (hidden on small screens)
      me.cells.push({ i: i, kind: me.kind, x: Math.round((b.left - box.left) * k), y: Math.round((b.top - box.top) * k), w: Math.round(b.width * k), h: Math.round(b.height * k) });
    });
    return true;
  };
  Row.prototype.draw = function () {
    var a = eye.at / 180 * Math.PI, me = this;
    if (this.dot) { this.dot.setAttribute("cx", (52 + 48 * Math.sin(a)).toFixed(1)); this.dot.setAttribute("cy", (20 + 13 * Math.cos(a)).toFixed(1)); this.dot.setAttribute("r", (4.5 + 1.5 * Math.cos(a)).toFixed(1)); }
    this.stage.setAttribute("aria-valuenow", ((Math.round(eye.at) % 360) + 360) % 360);
    if (!this.place()) return;
    if (this.cut ? !Photos.high() : !root.classList.contains("live")) return;
    this.cells.forEach(function (c) {
      var one = me.each[c.i], look = me.looks[c.i];
      c.shot = Photos.frame(me.kind, one.a + STAND[me.kind]); c.id = me.cut ? me.cut(look) : look; c.grow = 1 + (me.cut ? .025 : .05) * one.g;
    });
    var shown = this.cells.map(function (c) { return c.id + " " + c.shot + " " + c.grow.toFixed(4); }).join(); if (this.drawn !== shown && Photos.draw(this.canvas, this.cells)) this.drawn = shown;
  };

  var last = 0, awake = false, count = 0, pace = 16;
  function wake() { if (!awake) { awake = true; last = performance.now(); pace = Math.min(pace, 20); requestAnimationFrame(tick); } }
  function tick(now) {
    var dt = Math.min(50, Math.max(0, now - last)), more = false; last = now; awake = false; count++; pace += (dt - pace) * .1;
    if (eye.sweep) {
      var t = Math.min(1, (performance.now() - eye.sweep.began) / eye.sweep.span), k = eye.sweep.soft ? t * t * t * (t * (6 * t - 15) + 10) : 1 - Math.pow(1 - t, 4);
      eye.at = eye.sweep.a + (eye.sweep.b - eye.sweep.a) * k; if (t < 1) more = true; else eye.sweep = null;
    } else if (eye.speed && !document.querySelector(".stage.held")) {
      var on = eye.at + eye.speed * dt; eye.at = ends(eye.by, on); if (eye.at !== on) eye.speed = 0; eye.speed *= Math.pow(0.996, dt); if (Math.abs(eye.speed) < 0.012) eye.speed = 0; else more = true;
    }
    var seen = rows.filter(function (r) { return r.near; });
    seen.forEach(function (r) { more = r.follow(dt) || more; });
    // a slow phone: the row in the hand every time, the others now and then until all is at rest
    seen.forEach(function (r) { if (!more || pace < 24 || r.led || count % 4 === 0) r.draw(); });
    if (more || document.querySelector(".stage.held")) { awake = true; requestAnimationFrame(tick); }
  }
  // (a row is drawn before it comes into sight, already standing the way the others do)
  var seen = new IntersectionObserver(function (list) {
    list.forEach(function (e) {
      var r = e.target.row; r.near = e.isIntersecting;
      if (r.near) { if (!r.cut) r.each.forEach(function (one) { one.a = eye.at; }); r.led = false; } else Photos.rest(r.canvas);
    });
    wake();
  }, { rootMargin: "500px 0px" });

  // ---- the page -----------------------------------------------------------------------------------------------------
  var RING = '<svg viewBox="0 0 104 40" aria-hidden="true"><ellipse cx="52" cy="20" rx="48" ry="13"/><circle cx="52" cy="33" r="6"/></svg>';
  function stageOf(parent, label, id, wrap) {
    var s = el("div", "stage" + (wrap ? " wrap" : ""), parent); s.tabIndex = 0; s.setAttribute("role", "slider"); s.setAttribute("aria-valuemin", 0); s.setAttribute("aria-valuemax", 360);
    s.setAttribute("aria-valuenow", 0); said.push([s, label, "aria"]); s.setAttribute("aria-label", word(label));
    s.row = new Row(s, id); seen.observe(s); return s;
  }
  function ringOn(row, parent) {
    var b = el("div", "ring", parent); b.innerHTML = RING; row.dot = b.querySelector("circle");
    // the dot goes where the hand goes round the ring; let go, it stays there
    var held = null;
    function way(e) { var r = b.getBoundingClientRect(); return Math.atan2((e.clientX - r.left - r.width / 2) / 48 * 104 / r.width, (e.clientY - r.top - r.height / 2) / 13 * 40 / r.height) * 180 / Math.PI; }
    b.addEventListener("pointerdown", function (e) {
      if (e.button) return; e.stopPropagation(); try { b.setPointerCapture(e.pointerId); } catch (x) { /* gone */ }
      Photos.finer(); held = way(e); eye.speed = 0; eye.sweep = null; eye.by = row; row.led = true; row.lead = row.under(e.clientX, e.clientY);
    });
    b.addEventListener("pointermove", function (e) {
      if (held === null) return; e.stopPropagation();
      var now = way(e), by = now - held; by -= 360 * Math.round(by / 360); held = now; eye.at = ends(row, eye.at + by); wake();
    });
    ["pointerup", "pointercancel", "lostpointercapture"].forEach(function (k) { b.addEventListener(k, function (e) { if (held !== null) e.stopPropagation(); held = null; }); });
  }
  // what comes along with stockings of one's own, beside the pair
  function tells(floor, list) { var dl = el("dl", "tells", floor); list.forEach(function (k) { var one = el("div", "", dl); say(el("dt", "", one), k); say(el("dd", "", one), k + "_d"); }); }

  // the cut of the high-leg to play with: two sliders, by the tool's own names
  function knobs(parent, row) {
    var box = el("div", "knobs", parent), want = { side: CUT.side, curve: CUT.curve }, stops = { side: [65, 85, 105, 125, 145], curve: [0, 40, 80] };      // (as ../highs.py)
    row.cut = function (one) { return Photos.name(want.side, want.curve, one); };
    function slider(name, from, to, step, value, unit, text, set) {
      var l = el("label", "knob", box); say(el("span", "", l), name); var out = el("output", "num", l), s = el("input", "", l); s.type = "range"; s.min = from; s.max = to; s.step = step; s.value = value;
      function ahead() { if (Photos.high()) [-step, step].forEach(function (by) { var v = +s.value + by; if (v >= from && v <= to) [false, true].forEach(function (one) { Photos.get("high", name === "high_side" ? Photos.name(v, want.curve, one) : Photos.name(want.side, v, one)); }); }); }
      function told() { out.innerHTML = text(+s.value) + "<small>" + unit + "</small>"; s.style.setProperty("--at", (s.value - from) / (to - from)); s.setAttribute("aria-valuetext", text(+s.value) + " " + unit); set(+s.value); wake(); }
      s.addEventListener("input", function () { told(); ahead(); }); told();
      // (a hand on the slider: the stops beside it come now, so that they are there when it gets to them)
      ["pointerdown", "focus"].forEach(function (k) { s.addEventListener(k, ahead); });
    }
    slider("high_side", stops.side[0], stops.side[4], 20, CUT.side, "cm", function (v) { return (v / 10).toFixed(1); }, function (v) { want.side = v; });
    slider("high_curve", stops.curve[0], stops.curve[2], 40, CUT.curve, "%", function (v) { return v.toFixed(0); }, function (v) { want.curve = v; });
  }
  function fill(row, line, id) { Object.keys(SETS[id]).forEach(function (name) { var f = el("figure", "leg", line); row.figures.push(f); label(el("figcaption", "", f), id, name); }); }
  function label(e, set, name) { var key = set + "_" + name; if (W[key + "_n"]) say(el("b", "num", e), key + "_n", true); if (W[key]) say(el("b", "", e), key); if (W[key + "_d"]) say(el("i", "", e), key + "_d").style.fontStyle = "normal"; }

  function build() {
    // the first screen
    var hero = SETS.hero, first = el("section", "first stage", page);
    if (hero) {
      var words = el("div", "words", first); say(el("h1", "", words), "head", true);
      var turn = el("div", "turn", words); say(el("span", "", turn), "turn");
      first.tabIndex = 0; first.setAttribute("role", "slider"); first.setAttribute("aria-valuemin", 0); first.setAttribute("aria-valuemax", 360); first.setAttribute("aria-valuenow", 0);
      said.push([first, "turn", "aria"]); first.setAttribute("aria-label", word("turn"));
      var r = first.row = new Row(first, "hero"); ringOn(r, turn);
      var line = el("div", "line", first); fill(r, line, "hero"); seen.observe(first);
    }
    W.rows.forEach(function (spec) {
      var sets = spec.sets;
      var section = el("section", "row" + (spec.big ? " big" : ""), page), head = el("div", "head", section), left = el("div", "", head);
      section.id = spec.id;
      say(el("h2", "", left), spec.id + "_h"); if (W[spec.id + "_p"]) say(el("p", "", left), spec.id + "_p");
      var hold = el("div", "", section), tabs = null;
      if (sets.length > 1) {
        tabs = el("div", "tabs", left); tabs.setAttribute("role", "group");
        sets.forEach(function (s) { var b = say(el("button", "", tabs), s + "_tab"); b.type = "button"; b.addEventListener("click", function () { show(s); }); b.set = s; });
      }
      var ring = null;
      function show(set) {
        var old = hold.querySelector(".stage"); if (old) { seen.unobserve(old); Photos.rest(old.row.canvas); rows.splice(rows.indexOf(old.row), 1); }
        hold.textContent = ""; if (ring) ring.remove();
        var all = Object.keys(SETS[set]), n = all.length, wrap = n > 4 || spec.form === "bust", floor = spec.play || spec.beside ? el("div", "play", hold) : hold, stage = stageOf(floor, "turn", set, wrap), line = el("div", "line", stage), names = el("div", "line names" + (wrap ? " wrap" : ""), hold);
        if (floor !== hold) { floor.style.setProperty("--stage", "var(--" + spec.field + ")"); if (spec.play) knobs(floor, stage.row); else tells(floor, spec.beside); stage.after(names); }
        stage.style.setProperty("--stage", "var(--" + spec.field + ")"); if (spec.form) stage.classList.add(spec.form); stage.dataset.n = n;
        [line, names].forEach(function (l) { l.style.setProperty("--n", n); l.style.setProperty("--m", spec.form === "bust" ? 1 : n === 8 ? 4 : 3); });
        fill(stage.row, line, set); all.forEach(function (name) { label(el("div", "", names), set, name); });
        ringOn(stage.row, head); ring = head.lastChild;
        stage.row.names = names.children; if (old) { stage.row.near = true; wake(); }
        if (tabs) tabs.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", b.set === set); });
      }
      show(sets[0]);
    });
    var end = el("section", "last", page), a = el("div", "", end), b = el("div", "", end);
    say(el("h2", "", a), "about_h"); say(el("p", "", a), "about_p");
    var buy = say(el("a", "btn", a), "buy"); buy.href = document.querySelector(".site-bar .btn").href; buy.target = "_blank"; buy.rel = "noopener";
    say(el("h2", "", b), "need_h"); say(el("p", "", b), "need_p");
  }

  function speak(l) {
    lang = l; root.lang = l; document.title = word("title"); try { localStorage.setItem("eukkbi-lang", l); } catch (e) { /* private window */ }
    document.querySelectorAll("[data-t]").forEach(function (e) { e.textContent = word(e.dataset.t); });
    document.querySelectorAll("[data-set-lang]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.setLang === l); });
    said = said.filter(function (s) { return document.contains(s[0]); });
    said.forEach(function (s) { if (s[2] === "aria") s[0].setAttribute("aria-label", word(s[1])); else put(s[0], s[1], s[2]); });
  }
  document.querySelectorAll("[data-set-lang]").forEach(function (b) { b.addEventListener("click", function () { speak(b.dataset.setLang); }); });
  speak(lang);
  build(); speak(lang);
  Photos.start().then(function () {
    root.classList.add("live"); if (!Photos.high()) document.getElementById("high").hidden = true; if (!Photos.has("neck")) document.getElementById("neck").hidden = true;
    rows.forEach(function (r) { r.drawn = null; }); wake();
  }, function () { say(el("p", "note", document.querySelector(".first .words")), "none"); });
  // (once round when all of the first screen is there and nobody has touched anything yet)
  var greeted = still;
  window.addEventListener("photosmore", function () {
    wake(); if (greeted || !root.classList.contains("live")) return;
    if (scrollY > 80 || eye.at || eye.by) { greeted = true; return; }
    if (rows[0].looks.every(function (id) { return Photos.get("hero", id).whole; })) { greeted = true; sweep(0, 360, 3000, true); }
  });
  window.gallery = { rows: rows, eye: eye, wake: wake };   // (for our checks)
})();
