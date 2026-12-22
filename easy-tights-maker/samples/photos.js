// All samples are photographs of Milltina wearing what the tool really made. The model itself is never on the web.
//   high/      the high-leg (../highs.py): from her one side over the front to the other, one turn for every stop of the two sliders
//   turn/KIND/ everything else (../milltina.py): once round. KIND = hero, leg, arm
// Packed by ../turn.py. A file = one turn: u32 count, count x (u32 length, u16 left, u16 width), the WebP pictures, each cut to what
// is on it. Under turn/ they stand from coarse to fine (order), so a sample can be turned long before all of it has come, and
// they lie in two files: NAME.bin has every second picture, NAME_2.bin the ones between, fetched when somebody really turns.
// Only so much stays unpacked as a phone can hold: what is shown, then its neighbours.
window.Photos = (function () {
  "use strict";
  var kinds = {}, turns = {}, asks = new Map(), store = [], turning = false, used = 0, busy = 0, clock = 0;
  var small = window.innerWidth <= 900 || navigator.deviceMemory <= 4, ROOM = small ? 110e6 : 300e6, line = navigator.connection || {}, thin = line.saveData || /2g|3g/.test(line.effectiveType || "");
  function told() { window.dispatchEvent(new Event("photosmore")); }
  function json(url) { return fetch(url).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }); }
  function start() {
    var high = json("high/index.json").then(function (i) { kinds.high = i; told(); }, function () { kinds.high = null; });
    return Promise.all([high, json("turn/index.json").then(function (all) { Object.keys(all).forEach(function (k) { kinds[k] = all[k]; kinds[k].loop = true; }); told(); })]);
  }
  function nearest(list, v) { return list.reduce(function (a, b) { return Math.abs(b - v) < Math.abs(a - v) ? b : a; }); }
  // side in mm, curve in %
  function name(side, curve, one) { return nearest(kinds.high.sides, side) + "_" + nearest(kinds.high.curves, curve) + (one ? "_one" : ""); }
  // (as in ../turn.py)
  function order(n, loop) {
    var out = [], had = {}, by = loop ? [8, 4, 2, 1] : [1];
    by.forEach(function (step) { for (var i = 0; i < n; i += step) if (!had[i]) { had[i] = 1; out.push(i); } });
    return out;
  }
  function get(kind, id) {
    var key = kind + "/" + id, t = turns[key];
    if (t) return t;
    var n = kinds[kind].frames, which = order(n, kinds[kind].loop), half = kinds[kind].loop ? Math.ceil(n / 2) : n;
    t = turns[key] = { key: key, kind: kinds[kind], parts: [], frames: [], waits: {}, tall: 0, wide: 0, open: 0, url: (kind === "high" ? "high/" : "turn/" + kind + "/") + id, rest: which.slice(half) };
    load(t, ".bin", which.slice(0, half)); if (kind === "hero" && innerWidth > 720) more(t);     // (the big ones at once, on a phone only when turned)
    return t;
  }
  // the pictures between (not on a thin line)
  function more(t) { if (!t.rest.length || thin) return; var which = t.rest; t.rest = []; load(t, "_2.bin", which); }
  function load(t, end, which) {
    t.open++; t.whole = false;
    fetch(t.url + end).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      var bytes = new Uint8Array(1 << 20), have = 0, n = which.length, at = 4 + 8 * n, next = 0;
      function add(more) {
        if (have + more.length > bytes.length) { var b = new Uint8Array(Math.max(2 * bytes.length, have + more.length)); b.set(bytes.subarray(0, have)); bytes = b; }
        bytes.set(more, have); have += more.length; if (have < 4 + 8 * n) return;
        var view = new DataView(bytes.buffer), came = false;
        while (next < n) {
          var o = 4 + 8 * next, size = view.getUint32(o, true); if (at + size > have) break;
          var p = t.parts[which[next]] = { x: view.getUint16(o + 4, true), w: view.getUint16(o + 6, true), file: new Blob([bytes.slice(at, at + size)], { type: "image/webp" }) };
          t.wide = Math.max(t.wide, p.w); at += size; next++; came = true;
        }
        if (came) told();
      }
      if (!r.body || !r.body.getReader) return r.arrayBuffer().then(function (b) { add(new Uint8Array(b)); });
      var reader = r.body.getReader();
      return (function on() { return reader.read().then(function (x) { if (x.done) return; add(x.value); return on(); }); })();
    }).then(function () { if (!--t.open) t.whole = true; told(); }, function () { t.open--; if (end === ".bin") t.gone = true; told(); });      // (that one stays empty or coarse, the others are still shown)
  }
  function near(t, i) { var n = t.kind.frames; return t.kind.loop ? (i % n + n) % n : i < 0 || i >= n ? -1 : i; }
  function drop(e) { used -= e.bytes; if (e.t.frames[e.i] === e) e.t.frames[e.i] = null; e.m.close(); }
  function pump() {
    if (busy >= 8) return;
    var best = null;
    asks.forEach(function (list) { for (var k = 0; k < list.length; k++) { var a = list[k]; if (a.t.frames[a.i] || a.t.waits[a.i] || !a.t.parts[a.i]) continue; if (!best || a.p < best.p) best = a; break; } });
    if (!best) return;
    var t = best.t, i = best.i, p = t.parts[i], tall = t.tall, k = tall / t.kind.size[1], w = Math.max(1, Math.round(p.w * k)); t.waits[i] = 1; busy++;
    createImageBitmap(p.file, { resizeWidth: w, resizeHeight: tall, resizeQuality: "high" }).then(function (m) {
      busy--; delete t.waits[i];
      if (t.tall !== tall) m.close(); else {
        var e = t.frames[i] = { t: t, i: i, m: m, bytes: 4 * w * tall, at: clock }; store.push(e); used += e.bytes;
        if (used > ROOM) { store.sort(function (a, b) { return b.at - a.at; }); while (used > ROOM * .9 && store.length && store[store.length - 1].at < clock - 12) drop(store.pop()); }
      }
      told(); pump();
    }, function () { busy--; t.parts[i] = null; delete t.waits[i]; pump(); });
    pump();
  }
  // the turn the page is in -> which picture (degrees; the high-leg ends at her sides)
  function frame(kind, turned) {
    var k = kinds[kind]; if (!k) return 0;
    if (k.loop) return ((Math.round(turned / 360 * k.frames) % k.frames) + k.frames) % k.frames;
    return Math.round((Math.min(k.to, Math.max(k.from, turned)) - k.from) / (k.to - k.from) * (k.frames - 1));
  }
  // the unpacked picture nearest to the wanted one
  function best(t, shot) {
    for (var d = 0; d < t.kind.frames; d++) { var a = near(t, shot - d), b = near(t, shot + d); if (a >= 0 && t.frames[a]) return t.frames[a]; if (b >= 0 && t.frames[b]) return t.frames[b]; }
    return null;
  }
  // cells: { x, y, w, h, kind, id, shot, grow }; false = not yet the very pictures that are wanted
  function draw(canvas, cells) {
    if (cells.some(function (c) { return !kinds[c.kind]; })) return false;
    var all = true, was = canvas.shown || (canvas.shown = []); clock++;
    var mine = cells.map(function (c) {
      var t = get(c.kind, c.id); if (turning) more(t); var tall = Math.round(Math.min(t.kind.size[1], c.h, small ? 640 : 1160));
      if (tall > t.tall * 1.05) { t.frames.forEach(function (e) { if (e) { drop(e); store.splice(store.indexOf(e), 1); } }); t.frames = []; t.tall = tall; }
      return t;
    });
    // what is wanted now, then to both sides as far as there is room for
    var each = mine.reduce(function (sum, t) { var k = t.tall / t.kind.size[1]; return sum + 4 * t.tall * (t.wide || t.kind.size[0]) * k; }, 0), list = [];
    var reach = Math.min(Math.ceil(mine[0].kind.frames / (mine[0].kind.loop ? 2 : 1)), Math.max(2, Math.floor(ROOM * .4 / each / 2)));
    for (var d = 0; d <= reach; d++) for (var j = 0; j < cells.length; j++) for (var s = d ? -1 : 1; s <= 1; s += 2) {
      var i = near(mine[j], cells[j].shot + s * d); if (i < 0) continue; var e = mine[j].frames[i]; if (e) e.at = clock; else if (mine[j].parts[i]) list.push({ t: mine[j], i: i, p: d });
    }
    asks.set(canvas, list); pump();
    var pick = cells.map(function (c, i) {
      var t = mine[i], e = t.frames[c.shot]; if (!e && !t.gone) all = false;
      // (another cut: the one before stays until the same view of the new one is there)
      if (!e && was[i] && was[i] !== t && was[i].frames[c.shot]) return was[i].frames[c.shot];
      e = e || best(t, c.shot); if (e) was[i] = t; return e;
    });
    var x = canvas.getContext("2d"); x.clearRect(0, 0, canvas.width, canvas.height); x.imageSmoothingQuality = "high";
    var tight = cells[0].kind === "high" && canvas.width < 1.1 * cells.reduce(function (sum, c) { return sum + c.w; }, 0);
    cells.forEach(function (c, i) {
      var e = pick[i]; if (!e) return; e.at = clock;
      var size = e.t.kind.size, p = e.t.parts[e.i], k = c.h / size[1] * (c.grow || 1);
      var wide = p.w * k, at = c.x + c.w / 2 + (p.x - size[0] / 2) * k;
      // (no room beside the figures on a small screen: seen from the side the foot in front would be cut off, so she stays inside her place)
      if (tight) at = wide >= c.w ? c.x + (c.w - wide) / 2 : Math.min(c.x + c.w - wide, Math.max(c.x, at));
      x.drawImage(e.m, at, c.y + c.h - size[1] * k, wide, size[1] * k);
    });
    return all;
  }
  // somebody turns: from now on every picture is worth fetching
  function finer() { if (!turning) { turning = true; told(); } }
  function rest(canvas) { asks.delete(canvas); }      // (out of sight)
  return { start: start, draw: draw, finer: finer, rest: rest, frame: frame, name: name, get: get, high: function () { return kinds.high; }, has: function (kind) { return !!kinds[kind]; }, used: function () { return { bytes: used, pictures: store.length }; } };
})();
