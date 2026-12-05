(() => {
  const key = "winghex-site-language";
  const languages = ["zh", "en"];
  const url = new URL(window.location.href);
  let preference = url.searchParams.get("lang");
  if (!languages.includes(preference)) {
    try {
      preference = localStorage.getItem(key);
    } catch {
      preference = null;
    }
  }

  const englishEntry = document.currentScript.dataset.englishEntry;
  const browserLanguage = navigator.language || navigator.languages?.[0] || "";
  if (englishEntry && (preference === "en" ||
      (!languages.includes(preference) && browserLanguage && !/^zh(?:-|$)/i.test(browserLanguage)))) {
    const target = new URL(englishEntry, url);
    target.search = url.search;
    target.hash = url.hash;
    window.location.replace(target);
  }

  document.addEventListener("click", (event) => {
    const link = event.target.closest?.("[data-site-language]");
    if (!link) return;

    try {
      localStorage.setItem(key, link.dataset.siteLanguage);
    } catch {
      const target = new URL(link.href);
      target.searchParams.set("lang", link.dataset.siteLanguage);
      link.href = target.href;
    }
  });
})();
