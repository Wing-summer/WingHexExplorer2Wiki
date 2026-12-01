(() => {
  const darkStyle = document.getElementById("site-theme-dark");
  const lightStyle = document.getElementById("site-theme-light");
  const systemLight = window.matchMedia(lightStyle.media);
  const preferenceKey = "winghex-site-theme";
  let preference;
  let current;
  let toggle;

  function updateToggle() {
    if (toggle) {
      const label = current === "light" ? toggle.dataset.labelDark : toggle.dataset.labelLight;
      toggle.setAttribute("aria-label", label);
      toggle.title = label;
    }
  }

  function applyTheme() {
    current = preference ?? (systemLight.matches ? "light" : "dark");
    darkStyle.media = current === "dark" ? "all" : "not all";
    lightStyle.media = current === "light" ? "all" : "not all";
    document.documentElement.dataset.siteTheme = current;
    updateToggle();
  }

  try {
    const stored = localStorage.getItem(preferenceKey);
    if (stored === "light" || stored === "dark") {
      preference = stored;
    }
  } catch {
    // The system preference remains available without storage.
  }

  applyTheme();
  systemLight.addEventListener("change", () => {
    if (!preference) {
      applyTheme();
    }
  });

  document.addEventListener("DOMContentLoaded", () => {
    toggle = document.querySelector("[data-theme-toggle]");
    if (!toggle) {
      return;
    }
    updateToggle();
    toggle.addEventListener("click", () => {
      preference = current === "light" ? "dark" : "light";
      applyTheme();
      try {
        localStorage.setItem(preferenceKey, preference);
      } catch {
        // The current page still switches when storage is unavailable.
      }
    });
    toggle.hidden = false;
  });
})();
