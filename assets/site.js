// Eukkbi_Soft web pages: dark / light theme (2026-12-08). Load in <head> so the theme is set before the first paint.
// Dark is the default; the choice is kept in localStorage ("eukkbi-theme") and shared by every page of the site.
// Any <button data-theme-toggle> gets the moon / sun icon and switches the theme.
(function () {
  var KEY = "eukkbi-theme";
  var root = document.documentElement;
  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function store(v) { try { localStorage.setItem(KEY, v); } catch (e) { /* private window */ } }
  var asked = new URLSearchParams(location.search).get("theme"); // ?theme=light for previews and links
  root.setAttribute("data-theme", (asked || stored()) === "light" ? "light" : "dark");

  var ICON =
    '<svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>' +
    '<svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  var LABEL = { ja: ["ライトにする", "ダークにする"], ko: ["밝게 보기", "어둡게 보기"], en: ["Light theme", "Dark theme"] };

  function label(btn) {
    var l = LABEL[(root.lang || "en").slice(0, 2)] || LABEL.en;
    var text = root.getAttribute("data-theme") === "dark" ? l[0] : l[1];
    btn.setAttribute("aria-label", text);
    btn.title = text;
  }
  function setup() {
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.classList.add("theme-toggle");
      btn.type = "button";
      btn.innerHTML = ICON;
      label(btn);
      btn.addEventListener("click", function () {
        var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        root.setAttribute("data-theme", next);
        store(next);
        document.querySelectorAll("[data-theme-toggle]").forEach(label);
      });
    });
    // keep the button's label in the page language when the page switches language
    new MutationObserver(function () { document.querySelectorAll("[data-theme-toggle]").forEach(label); })
      .observe(root, { attributes: true, attributeFilter: ["lang"] });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", setup);
  else setup();
})();
