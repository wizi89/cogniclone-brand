// Light/dark switch shared by every CogniClone surface.
// The preference is "system" (default), "light" or "dark", saved per origin
// under the key "cc-theme". The applied mode is data-theme on <html>, which
// tokens.css reads. Call initTheme() as early as possible (inline in <head>)
// so the page never flashes the wrong mode.

const KEY = "cc-theme";
const media = () => window.matchMedia("(prefers-color-scheme: dark)");

export function getThemePreference() {
  try {
    const value = localStorage.getItem(KEY);
    return value === "light" || value === "dark" ? value : "system";
  } catch {
    return "system";
  }
}

export function resolveTheme(preference = getThemePreference()) {
  if (preference === "light" || preference === "dark") return preference;
  return media().matches ? "dark" : "light";
}

function apply() {
  document.documentElement.dataset.theme = resolveTheme();
}

export function setThemePreference(preference) {
  try {
    if (preference === "light" || preference === "dark") localStorage.setItem(KEY, preference);
    else localStorage.removeItem(KEY);
  } catch {
    // Storage blocked: the choice holds for this page only.
  }
  apply();
}

// Flips between light and dark from whatever is showing now; the simple
// one-button toggle. A three-way picker calls setThemePreference instead.
export function toggleTheme() {
  setThemePreference(resolveTheme() === "dark" ? "light" : "dark");
}

export function initTheme() {
  apply();
  media().addEventListener("change", () => {
    if (getThemePreference() === "system") apply();
  });
}

// The same as initTheme for an inline <script> in <head>, before any bundle loads.
export const themeInitScript = `(function(){try{var p=localStorage.getItem("${KEY}");}catch(e){}var d=p==="dark"||(p!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.dataset.theme=d?"dark":"light";})();`;
