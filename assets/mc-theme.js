/* Tema claro/escuro das páginas da Master Core (mesma chave "mc-theme" da home e de /links).
   Carregar no <head>: aplica o tema salvo antes de pintar e liga o botão #theme quando a página carrega. */
(() => {
  const root = document.documentElement;
  try { const t = localStorage.getItem("mc-theme"); if (t) root.dataset.theme = t; } catch (e) {}
  const isDark = () => root.dataset.theme ? root.dataset.theme === "dark" : !matchMedia("(prefers-color-scheme: light)").matches;
  document.addEventListener("DOMContentLoaded", () => {
    const tb = document.getElementById("theme"); if (!tb) return;
    tb.innerHTML = '<span class="sun" aria-hidden="true">☀</span><span class="moon" aria-hidden="true">☾</span>';
    const paint = () => tb.setAttribute("aria-pressed", isDark());
    paint();
    tb.onclick = () => { const t = isDark() ? "light" : "dark"; root.dataset.theme = t; paint();
      try { localStorage.setItem("mc-theme", t); } catch (e) {} };
  });
})();
