// Eukkbi_Soft product wordmarks (2026-12-07, draft). The name is set in Bahnschrift (a DIN, the look of labels on
// tools and machines) and each product hides its own motif in one detail of the letters, in the product colour:
//   Easy Ikiiki        the three i-dots breathe: small, middle, large
//   Easy Material      the i-dot is a drop
//   Easy Closet Layer  "Layer" is stacked: the word repeated twice behind itself, offset, in the product colour
//   Simple Nade        one stroke over "Nade", the path of a hand patting
//   Avatar Diagnostics the last i-dot is a check mark
//   Easy Tights Maker  the "T" and "i" of Tights wear a black fine-fishnet stocking, like a pair of legs (2026-12-08)
//   Epic Soul Translator  the soul of "Translator" lifts off its body, tilted, in the product colour (picked by the user 2026-12-13)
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

function wordmark(name) {
  const s = WM[name];
  let main = wmLetters(s.main, s);
  if (s.layered) {
    main = main.replace(s.layered,
      `<span class="wm-layers"><span class="wm-l2" aria-hidden="true">${s.layered}</span><span class="wm-l1" aria-hidden="true">${s.layered}</span><span class="wm-l0">${s.layered}</span></span>`);
  }
  if (s.stocking) main = main.replace(s.stocking, `<span class="wm-stk">${s.stocking}</span>`);
  if (s.soul) main = main.replace(s.soul, `<span class="wm-soul"><span class="wm-soul-g" aria-hidden="true">${s.soul}</span><span class="wm-soul-b">${s.soul}</span></span>`);
  const arc = s.arc ? '<svg class="wm-arc" viewBox="0 0 100 20" preserveAspectRatio="none"><path d="M3 17 C 25 2, 70 0, 97 9"/></svg>' : "";
  return `<span class="wm-pre">${s.pre}</span><span class="wm-main">${arc}${main}</span>`;
}

document.querySelectorAll("[data-wm]").forEach((el) => {
  el.classList.add("wm", "wm-" + (el.dataset.style || "b"));
  el.style.setProperty("--wm", WM[el.dataset.wm].color);
  if (WM[el.dataset.wm].arc) el.classList.add("wm-arcd");
  el.innerHTML = wordmark(el.dataset.wm);
});
