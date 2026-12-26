/* ============================================================
   search.js — البحث في محتوى الموسوعة
   يبني فهرساً من كل المحتوى النصي في BOOK_DATA
   ============================================================ */

const Search = (() => {
  let index = [];

  function buildIndex() {
    index = [];
    BOOK_DATA.phases.forEach(phase => {
      index.push({
        phaseId: phase.id,
        phaseTitle: phase.title,
        type: "phase",
        title: `${phase.number}. ${phase.title}`,
        excerpt: phase.subtitle || "",
        url: `/pages/${phase.id}.html`
      });
      (phase.concepts || []).forEach(c => {
        index.push({
          phaseId: phase.id, phaseTitle: phase.title,
          type: "concept", title: c.name,
          excerpt: c.desc, url: `/pages/${phase.id}.html#concepts`
        });
      });
      (phase.tools || []).forEach(t => {
        index.push({
          phaseId: phase.id, phaseTitle: phase.title,
          type: "tool", title: t.name,
          excerpt: t.desc, url: `/pages/${phase.id}.html#application`
        });
      });
    });
    BOOK_DATA.glossary.forEach(g => {
      index.push({
        phaseId: null, phaseTitle: "القاموس",
        type: "glossary", title: g.term,
        excerpt: g.def, url: "/pages/glossary.html"
      });
    });
  }

  function search(query) {
    const q = (query || "").trim().toLowerCase();
    if (!q) return [];
    return index.filter(item =>
      item.title.toLowerCase().includes(q) ||
      (item.excerpt || "").toLowerCase().includes(q)
    ).slice(0, 20);
  }

  function initSearchBox() {
    const box = document.getElementById("searchBox");
    if (!box) return;
    box.addEventListener("input", e => {
      const results = search(e.target.value);
      const resultsContainer = document.getElementById("searchResults");
      if (!resultsContainer) return;
      if (!e.target.value.trim()) {
        resultsContainer.innerHTML = "";
        return;
      }
      if (!results.length) {
        resultsContainer.innerHTML =
          `<div class="list-group-item text-muted">لا نتائج</div>`;
        return;
      }
      resultsContainer.innerHTML = results.map(r => `
        <a href="${r.url}" class="list-group-item list-group-item-action">
          <div class="d-flex justify-content-between">
            <strong>${App.escapeHtml(r.title)}</strong>
            <span class="badge bg-secondary">${r.phaseTitle}</span>
          </div>
          <small class="text-muted">${App.escapeHtml(r.excerpt || "")}</small>
        </a>
      `).join("");
    });
  }

  return { buildIndex, search, initSearchBox };
})();

document.addEventListener("DOMContentLoaded", () => {
  Search.buildIndex();
  Search.initSearchBox();
});
