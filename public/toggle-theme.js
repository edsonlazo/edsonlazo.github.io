(() => {
  const system = matchMedia("(prefers-color-scheme: dark)");
  let preference;
  try {
    preference = localStorage.getItem("theme");
  } catch {}
  function apply() {
    const theme = preference || (system.matches ? "dark" : "light");
    document.documentElement.dataset.theme = theme;
    document
      .querySelector("#theme-btn")
      ?.setAttribute("aria-pressed", String(theme === "dark"));
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#171717" : "#ffffff");
  }
  apply();
  document.addEventListener("DOMContentLoaded", apply);
  document.addEventListener("astro:after-swap", apply);
  system.addEventListener("change", apply);
  document.addEventListener("click", event => {
    const language = event.target.closest(".site-controls a[hreflang]");
    if (language) {
      try {
        localStorage.setItem("language", language.hreflang);
      } catch {}
    }
    if (!event.target.closest("#theme-btn")) return;
    preference =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem("theme", preference);
    } catch {}
    apply();
  });
})();
