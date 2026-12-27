// Eukkbi_Soft product wordmarks (2026-12-07, draft). The name is set in Bahnschrift (a DIN, the look of labels on
// tools and machines) and each product hides its own motif in one detail of the letters, in the product colour:
//   Easy Ikiiki        the three i-dots breathe: small, middle, large
//   Easy Material      the i-dot is a drop
//   Easy Closet Layer  "Layer" is stacked: the word repeated twice behind itself, offset, in the product colour
//   Simple Nade        one stroke over "Nade", the path of a hand patting
//   Avatar Diagnostics the last i-dot is a check mark
//   Easy Tights Maker  the "T" and "i" of Tights wear a black fine-fishnet stocking, like a pair of legs (2026-12-08)
//   Epic Soul Translator  the soul of "Translator" lifts off its body, tilted, in the product colour (picked by the user 2026-12-13)
//   Easy Bangs Stylist the tops of "Bangs" are hair in uneven strands (no shadow: the user confirmed it without, 2026-12-17), and the i-dot
//                      of "Stylist" is one lock of hair (2026-12-17). The old name: kept for the old drafts only
//   Easy Hair Styler   the product's name since 2026-12-21: two strokes meet in the y and leave as one long lock of hair, which
//                      swings out under the word (draft B, picked by the user 2026-12-21: "B로 확정")
// Use: <div data-wm="closet"></div>. Style b (the default, chosen 2026-12-07: every name starts with Easy, so the
// prefix goes small above and the name itself gets the size) or data-style="a" for one line.
const WM = {
  ikiiki: { pre: "Easy", main: "Ikiiki", color: "#2b9a7c", dot: (i) => ["s", "m", "l"][i] },
  material: { pre: "Easy", main: "Material", color: "#3f6fd8", dot: () => "drop" },
  closet: { pre: "Easy", main: "Closet Layer", color: "#7457e0", layered: "Layer" },
  nade: { pre: "Simple", main: "Nade", color: "#d45584", arc: true },
  diagnostics: { pre: "Avatar", main: "Diagnostics", color: "#8a8d94", dot: (i, n) => (i === n - 1 ? "check" : "c") },
  // nude beige, confirmed by the user 2026-12-08
  tights: { pre: "Easy", main: "Tights Maker", color: "#d6a487", stocking: "Ti" },
  soul: { pre: "Epic", main: "Soul Translator", color: "#23a3c4", soul: "Translator" },
  // Easy Bangs Stylist, chosen by the user 2026-12-17 ("H1로 돌아가기", the main hub's H1 over the image hub's round 2 and a
  // fringe laid over the letters): the tops of "Bangs" are hair in uneven strands; the shadow they
  // cast on the letter below was taken out at the user's word the same day. Coral is not chosen yet (proposed by the Bangs session).
  // The i-dot of "Stylist" is one lock of hair (the image hub's round 2 draft B, added by the user the same day).
  bangs: { pre: "Easy", main: "Bangs Stylist", color: "#e0796b", hair: "Bangs", dot: () => "lock" },
  // Easy Hair Styler. Coral as before (the drafts were shown in it). On its own light coral field the lock takes the darker #b8402f:
  // set --wm on the element there.
  hair: { pre: "Easy", main: "Hair Styler", color: "#e0796b", lockY: true },
};

function wmLetters(text, spec) {
  const count = (text.match(/i/g) || []).length;
  let k = 0;
  return [...text].map((ch) => {
    if (ch === "i" && spec.dot) {
      const kind = spec.dot(k++, count);
      return `<span class="wm-i">ı<i class="wm-dot wm-${kind}"></i></span>`;
    }
    return ch === " " ? " " : ch;
  }).join("");
}

// Hair Styler: the y. Its left stroke is the font's own, the right one a lock: three strands side by side along one curve, each with its own
// end and taper, so that they part towards the tips. Units: 1000 = 1em, baseline 0, y down; both widths of the font's y (style a is 600, b is 700).
const WM_Y = {
  a: { left: "M198.7 44.9L18.1 -506.8H127L260 -67Z", w: 104.5 },
  b: { left: "M196.3 48.8L14.6 -506.8H134.8L262 -87Z", w: 116 },
};
function wmLockY(style) {
  const { left, w } = WM_Y[style], N = 160, P = [];
  const c = document.createElementNS("http://www.w3.org/2000/svg", "path");
  c.setAttribute("d", "M385 -570L236 -52C200 74 128 172 -24 172C-190 172 -300 96 -520 122");
  for (let k = 0; k <= N; k++) { const q = c.getPointAtLength(c.getTotalLength() * k / N); P.push([q.x, q.y]); }
  const nor = P.map((p, k) => { const a = P[Math.max(k - 2, 0)], b = P[Math.min(k + 2, N)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(a[1] - b[1]) / l, (b[0] - a[0]) / l]; });
  // [offset from the curve at the root, at the tip, width, where it ends, how long it tapers], in parts of the stroke's width
  const strands = [[0, -.017, 1, .90, .50], [-.26, -.345, .5, .78, .26], [.276, .293, .448, 1, .62]].map(([o0, o1, sw, to, out]) => {
    const l = [], r = [];
    P.forEach((p, k) => {
      const t = k / N; if (t > to + 1e-6) return;
      const o = (o0 + (o1 - o0) * t * t * (3 - 2 * t)) * w, half = sw * w / 2 * (1 - (1 - Math.min((to - t) / out, 1)) ** 1.8);
      l.push([p[0] + nor[k][0] * (o + half), p[1] + nor[k][1] * (o + half)]);
      r.unshift([p[0] + nor[k][0] * (o - half), p[1] + nor[k][1] * (o - half)]);
    });
    // cut level with the tops of the small letters
    const poly = [...l, ...r], top = -506.8, d = [];
    poly.forEach((q, k) => {
      const n = poly[(k + 1) % poly.length], x = q[0] + (n[0] - q[0]) * (top - q[1]) / (n[1] - q[1] || 1);
      if (q[1] >= top) d.push(q);
      if ((q[1] >= top) !== (n[1] >= top)) d.push([x, top]);
    });
    return "M" + d.map((q) => q[0].toFixed(1) + " " + q[1].toFixed(1)).join("L") + "Z";
  }).join("");
  return `<span class="wm-y">y<svg viewBox="0 -794 429 1000" aria-hidden="true"><path d="${left}" fill="currentColor"/><path d="${strands}" fill="var(--wm)"/></svg></span>`;
}

function wordmark(name, style = "b") {
  const s = WM[name];
  let main = wmLetters(s.main, s);
  if (s.lockY) main = main.replace("y", wmLockY(style));
  if (s.layered) {
    main = main.replace(s.layered,
      `<span class="wm-layers"><span class="wm-l2" aria-hidden="true">${s.layered}</span><span class="wm-l1" aria-hidden="true">${s.layered}</span><span class="wm-l0">${s.layered}</span></span>`);
  }
  if (s.stocking) main = main.replace(s.stocking, `<span class="wm-stk">${s.stocking}</span>`);
  if (s.hair) main = main.replace(s.hair, `<span class="wm-hair">${s.hair}</span>`);
  if (s.soul) main = main.replace(s.soul, `<span class="wm-soul"><span class="wm-soul-g" aria-hidden="true">${s.soul}</span><span class="wm-soul-b">${s.soul}</span></span>`);
  const arc = s.arc ? '<svg class="wm-arc" viewBox="0 0 100 20" preserveAspectRatio="none"><path d="M3 17 C 25 2, 70 0, 97 9"/></svg>' : "";
  return `<span class="wm-pre">${s.pre}</span><span class="wm-main">${arc}${main}</span>`;
}

// Bangs: the hair as a picture inside the letters (background-clip: text, see .wm-hair). Strands left to
// right: [width share, tip depth in hundredths of the 0.6em band]; uneven on purpose, swept a little to the right. One letter
// alone (the mark) takes WM_HAIR_FEW.
const WM_HAIR = [[.10, 51], [.13, 57], [.09, 49], [.15, 58], [.11, 52], [.14, 56], [.10, 50], [.18, 55]];
const WM_HAIR_FEW = [[.30, 54], [.38, 58], [.32, 51]];
function wmHairPath(dy, strands) {
  let x = 0, y = 40, d = `M0 ${dy} V${y + dy}`;
  const total = strands.reduce((t, a) => t + a[0], 0);
  strands.forEach(([w, t], i) => {
    const sw = w / total * 100, xt = x + sw * .62, x1 = x + sw, y1 = 38 + (i % 3) * 2;
    d += ` C${x + sw * .22} ${y + dy} ${xt - sw * .12} ${t - 3 + dy} ${xt} ${t + dy}`;
    d += ` C${xt + sw * .06} ${t - 6 + dy} ${x1 - sw * .2} ${y1 + dy} ${x1} ${y1 + dy}`;
    x = x1; y = y1;
  });
  return d + ` V${dy} Z`;
}
function wmHair(span, color, strands = WM_HAIR) {
  const pic = (body) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 60' preserveAspectRatio='none'>${body}</svg>`)}")`;
  const hair = pic(`<path d='${wmHairPath(0, strands)}' fill='${color}'/>`);
  span.style.backgroundImage = `${hair}, linear-gradient(var(--wm-ink, #fff), var(--wm-ink, #fff))`;
  span.style.backgroundSize = "100% .6em, 100% 100%";
}

document.querySelectorAll("[data-wm]").forEach((el) => {
  el.classList.add("wm", "wm-" + (el.dataset.style || "b"));
  el.style.setProperty("--wm", WM[el.dataset.wm].color);
  if (WM[el.dataset.wm].arc) el.classList.add("wm-arcd");
  el.innerHTML = wordmark(el.dataset.wm, el.dataset.style || "b");
  const hair = el.querySelector(".wm-hair");
  if (hair) wmHair(hair, WM[el.dataset.wm].color);
});
