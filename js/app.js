/* ============================================================
   app.js — تهيئة عامة، تنقل، وضع ليلي
   ============================================================ */

const App = (() => {
  const THEME_KEY = "maliki_academy_theme";

  function init() {
    initTheme();
    initSidebar();
    renderNavbarActive();
  }

  /* -------- الوضع الليلي -------- */
  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY) || "light";
    document.documentElement.setAttribute("data-theme", saved);
    const btn = document.getElementById("themeToggle");
    if (btn) {
      btn.addEventListener("click", toggleTheme);
      updateThemeIcon();
    }
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem(THEME_KEY, next);
    updateThemeIcon();
  }

  function updateThemeIcon() {
    const btn = document.getElementById("themeToggle");
    if (!btn) return;
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    btn.innerHTML = dark
      ? '<i class="bi bi-sun"></i>'
      : '<i class="bi bi-moon-stars"></i>';
  }

  /* -------- الشريط الجانبي -------- */
  function initSidebar() {
    const container = document.getElementById("phasesNav");
    if (!container) return;

    container.innerHTML = BOOK_DATA.phases.map(p => {
      const status = Progress.getPhaseStatus(p.id);
      const statusIcon = status === "mastered"
        ? '<i class="bi bi-check-circle-fill text-success"></i>'
        : status === "in_progress"
          ? '<i class="bi bi-circle-half text-warning"></i>'
          : '<i class="bi bi-circle text-muted"></i>';
      return `
        <a href="/pages/${p.id}.html" class="list-group-item list-group-item-action
           d-flex justify-content-between align-items-center
           ${App.isCurrentPhase(p.id) ? 'active' : ''}">
          <span>
            ${statusIcon}
            <span class="ms-2">${p.number}. ${p.title}</span>
          </span>
          <small class="text-muted">${p.duration.quick !== "—" ? p.duration.quick : ""}</small>
        </a>`;
    }).join("");
  }

  function isCurrentPhase(phaseId) {
    const path = window.location.pathname;
    return path.includes(phaseId);
  }

  function renderNavbarActive() {
    const path = window.location.pathname;
    document.querySelectorAll(".navbar-nav .nav-link").forEach(link => {
      const href = link.getAttribute("href");
      if (href && path.includes(href.replace(".html", "").replace("/", ""))) {
        link.classList.add("active");
      }
    });
  }

  /* -------- مساعدات -------- */
  function escapeHtml(str) {
    if (!str) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function formatDate(ts) {
    if (!ts) return "—";
    return new Date(ts).toLocaleDateString("ar-EG");
  }

  function formatDuration(seconds) {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    if (h > 0) return `${h} س ${m} د`;
    return `${m} د`;
  }

  return { init, toggleTheme, escapeHtml, formatDate, formatDuration, isCurrentPhase };
})();

document.addEventListener("DOMContentLoaded", App.init);
