// Light/dark switch. Loaded in <head> so a saved choice applies before the
// first paint. Without a saved choice the site follows the system setting.
(function () {
  var root = document.documentElement;
  var system = matchMedia("(prefers-color-scheme: dark)");

  try {
    var saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") root.dataset.theme = saved;
  } catch (e) {}

  function isDark() {
    return root.dataset.theme ? root.dataset.theme === "dark" : system.matches;
  }

  document.addEventListener("DOMContentLoaded", function () {
    var button = document.querySelector(".theme");
    if (!button) return;

    function sync() { button.setAttribute("aria-pressed", String(isDark())); }

    button.hidden = false;
    sync();
    system.addEventListener("change", sync);
    button.addEventListener("click", function () {
      root.dataset.theme = isDark() ? "light" : "dark";
      try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
      sync();
    });
  });
})();
