#!/usr/bin/env bash
# ============================================================
#  create_full.sh — إنشاء منصة الذكاء الاصطناعي والفقه المالكي
#  الاستخدام:  bash create_full.sh [project_dir]
# ============================================================
set -euo pipefail

GREEN='\033[0;32m'; YELLOW='\033[1;33m'
BLUE='\033[0;34m'; RED='\033[0;31m'; NC='\033[0m'

PROJECT_DIR="${1:-ai-fiqh-platform}"

echo -e "${BLUE}═══════════════════════════════════════════════════════════${NC}"
echo -e "${BLUE}  🏗  إنشاء منصة الذكاء الاصطناعي الهندسية والفقه المالكي${NC}"
echo -e "${BLUE}═══════════════════════════════════════════════════════════${NC}"

# ---------- 1) المجلدات ----------
mkdir -p "${PROJECT_DIR}/css" "${PROJECT_DIR}/js"
echo -e "${GREEN}✓${NC} أُنشئت المجلدات: ${PROJECT_DIR}/{css,js}"

# ---------- 2) index.html ----------
cat > "${PROJECT_DIR}/index.html" <<'HTMLEOF'
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>منصة الذكاء الاصطناعي الهندسية والفقه المالكي</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.rtl.min.css" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css" rel="stylesheet">
  <link href="css/styles.css" rel="stylesheet">
</head>
<body>

<!-- ═══════════════════ Header ═══════════════════ -->
<header class="page-header">
  <div class="container-fluid">
    <div class="row align-items-center g-3">
      <div class="col-lg-8">
        <h1 class="h2 mb-1 fw-bold" id="site-title">منصة الذكاء الاصطناعي الهندسية والفقه المالكي</h1>
        <p class="mb-0 opacity-75" id="site-subtitle">موسوعة تنفيذية من المعمارية إلى الإنتاج</p>
      </div>
      <div class="col-lg-4">
        <div class="d-flex gap-3 justify-content-lg-end justify-content-start">
          <div class="stat-pill">
            <div class="stat-value" id="stat-phases">—</div>
            <div class="stat-label">مرحلة</div>
          </div>
          <div class="stat-pill">
            <div class="stat-value" id="stat-chapters">—</div>
            <div class="stat-label">فصل</div>
          </div>
          <div class="stat-pill">
            <div class="stat-value" id="stat-version">—</div>
            <div class="stat-label">الإصدار</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</header>

<!-- ═══════════════════ Main Layout ═══════════════════ -->
<div class="container-fluid">
  <div class="row">

    <!-- Sidebar -->
    <aside class="col-lg-3 col-xl-2 sidebar">
      <div class="sidebar-inner">
        <div class="input-group input-group-sm mb-3">
          <span class="input-group-text bg-white border-end-0"><i class="bi bi-search"></i></span>
          <input type="text" class="form-control border-start-0" id="search-input" placeholder="ابحث في المنصة...">
        </div>

        <a href="#" class="phase-link home-link" onclick="App.showHome(); return false;">
          <i class="bi bi-house-door-fill"></i>
          <span>الصفحة الرئيسية</span>
        </a>

        <div class="sidebar-divider"></div>
        <div class="sidebar-label">المراحل</div>
        <div id="sidebar-phases"></div>

        <div class="sidebar-divider"></div>
        <div class="sidebar-label">التقدم</div>
        <div class="progress-info">
          <div class="progress mb-2" style="height:8px;">
            <div class="progress-bar bg-success" id="progress-bar" style="width:0%"></div>
          </div>
          <div class="small text-muted" id="progress-text">0 / 0 مرحلة</div>
        </div>
      </div>
    </aside>

    <!-- Main Content -->
    <main class="col-lg-9 col-xl-10 main-area">
      <div class="p-4">

        <!-- Home / Overview -->
        <div id="project-overview">
          <div class="card stat-card mb-4">
            <div class="card-body p-4">
              <h4 class="mb-3"><i class="bi bi-bullseye text-primary"></i> الرؤية</h4>
              <p id="project-vision" class="lead"></p>
              <hr>
              <h5 class="mb-3"><i class="bi bi-shield-check text-success"></i> المبدأ</h5>
              <p id="project-principle"></p>
              <hr>
              <h5 class="mb-3"><i class="bi bi-flag text-danger"></i> الأهداف</h5>
              <div class="row g-3" id="project-goals"></div>
            </div>
          </div>

          <div class="card stat-card">
            <div class="card-body p-4">
              <h5 class="mb-3"><i class="bi bi-stars"></i> مستويات المهارة</h5>
              <div class="row g-3" id="skill-levels"></div>
            </div>
          </div>
        </div>

        <!-- Phase content -->
        <div id="main-content"></div>

      </div>
    </main>
  </div>
</div>

<!-- ═══════════════════ Footer ═══════════════════ -->
<footer class="footer text-center py-4">
  <div class="container-fluid">
    <p class="mb-0 text-muted small">
      منصة الذكاء الاصطناعي الهندسية والفقه المالكي — الإصدار <span id="footer-version">2.0</span> — <span id="footer-date">2026</span>
    </p>
  </div>
</footer>

<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"></script>
<script src="js/data.js"></script>
<script src="js/app.js"></script>
</body>
</html>
HTMLEOF
echo -e "${GREEN}✓${NC} index.html"

# ---------- 3) css/styles.css ----------
cat > "${PROJECT_DIR}/css/styles.css" <<'CSSEOF'
/* ============================================================
   منصة الذكاء الاصطناعي الهندسية والفقه المالكي — styles.css
   ============================================================ */

:root {
  --brand-primary: #0d6efd;
  --brand-success: #198754;
  --brand-info: #0dcaf0;
  --brand-warning: #ffc107;
  --brand-danger: #dc3545;
  --brand-purple: #6610f2;
  --bg-soft: #f5f7fa;
  --card-shadow: 0 2px 12px rgba(13, 110, 253, .06);
  --card-shadow-hover: 0 6px 24px rgba(13, 110, 253, .12);
  --border-soft: #e9ecef;
}

* { -webkit-font-smoothing: antialiased; }

body {
  font-family: 'Segoe UI', 'Tahoma', 'Arial', 'Noto Sans Arabic', sans-serif;
  background: var(--bg-soft);
  color: #212529;
  line-height: 1.7;
}

/* ---------- Header ---------- */
.page-header {
  background: linear-gradient(135deg, #0d6efd 0%, #6610f2 100%);
  color: #fff;
  padding: 2rem 0;
  box-shadow: 0 4px 20px rgba(13, 110, 253, .25);
  position: relative;
  overflow: hidden;
}

.page-header::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 20% 80%, rgba(255,255,255,.12), transparent 50%),
              radial-gradient(circle at 80% 20%, rgba(255,255,255,.08), transparent 50%);
  pointer-events: none;
}

.stat-pill {
  background: rgba(255,255,255,.15);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255,255,255,.25);
  border-radius: 12px;
  padding: .5rem 1rem;
  text-align: center;
  min-width: 80px;
}
.stat-value { font-size: 1.5rem; font-weight: 700; line-height: 1; }
.stat-label { font-size: .72rem; opacity: .85; margin-top: 2px; }

/* ---------- Sidebar ---------- */
.sidebar {
  background: #fff;
  min-height: calc(100vh - 140px);
  border-left: 1px solid var(--border-soft);
  position: sticky;
  top: 0;
  align-self: start;
  max-height: 100vh;
  overflow-y: auto;
}
.sidebar-inner { padding: 1.25rem .75rem; }
.sidebar-label {
  font-size: .72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: .05em;
  color: #6c757d;
  padding: 0 .5rem;
  margin-bottom: .5rem;
}
.sidebar-divider {
  height: 1px;
  background: var(--border-soft);
  margin: .75rem 0;
}

.phase-link {
  display: flex;
  align-items: center;
  gap: .6rem;
  padding: .6rem .75rem;
  border-radius: .55rem;
  text-decoration: none;
  color: #495057;
  transition: all .18s ease;
  margin-bottom: .2rem;
  border-right: 3px solid transparent;
  font-size: .88rem;
}
.phase-link:hover { background: #f1f5ff; color: var(--brand-primary); }
.phase-link.active {
  background: #e7f1ff;
  border-right-color: var(--brand-primary);
  color: var(--brand-primary);
  font-weight: 600;
}
.phase-link.completed { border-right-color: var(--brand-success); }
.phase-link.completed .phase-check { color: var(--brand-success); }
.phase-check { margin-right: auto; font-size: .85rem; color: #adb5bd; }
.phase-num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 6px;
  background: #e9ecef;
  color: #495057;
  font-size: .72rem;
  font-weight: 700;
  flex-shrink: 0;
}
.phase-link.active .phase-num { background: var(--brand-primary); color: #fff; }
.phase-title { flex: 1; line-height: 1.3; }

.home-link { background: #f8f9fa; font-weight: 600; }
.home-link:hover { background: #e7f1ff; }

/* ---------- Cards ---------- */
.stat-card {
  border: 1px solid var(--border-soft);
  border-radius: 14px;
  box-shadow: var(--card-shadow);
  transition: box-shadow .2s;
  background: #fff;
}
.stat-card:hover { box-shadow: var(--card-shadow-hover); }

.phase-section { margin-bottom: 1.5rem; }
.phase-section .card-header {
  border-radius: 14px 14px 0 0 !important;
  border: none;
  padding: .9rem 1.25rem;
  font-weight: 600;
}

/* ---------- Phase header ---------- */
.phase-header {
  background: #fff;
  border: 1px solid var(--border-soft);
  border-radius: 14px;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
  box-shadow: var(--card-shadow);
}
.phase-icon-large {
  width: 64px;
  height: 64px;
  border-radius: 16px;
  background: linear-gradient(135deg, #e7f1ff 0%, #d0e2ff 100%);
  color: var(--brand-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  flex-shrink: 0;
}
.phase-meta-badges { display: flex; flex-wrap: wrap; gap: .4rem; }
.phase-meta-badges .badge { font-weight: 500; padding: .45rem .7rem; }

/* ---------- Concept cards ---------- */
.concept-card {
  border: 1px solid var(--border-soft);
  border-radius: 12px;
  transition: all .2s;
  background: #fff;
}
.concept-card:hover {
  border-color: var(--brand-info);
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(13, 202, 240, .15);
}
.concept-card .card-title { color: var(--brand-primary); font-weight: 600; }

/* ---------- Steps ---------- */
.step-num {
  width: 32px; height: 32px;
  border-radius: 50%;
  background: var(--brand-primary);
  color: #fff;
  display: flex; align-items: center; justify-content: center;
  font-weight: 700; font-size: .85rem;
  flex-shrink: 0;
}
.list-group-item { border-color: var(--border-soft); }

/* ---------- Code examples ---------- */
.example-code {
  background: #1e1e2e;
  color: #cdd6f4;
  padding: 1rem;
  border-radius: 8px;
  font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
  font-size: .82rem;
  direction: ltr;
  text-align: left;
  white-space: pre-wrap;
  word-break: break-word;
  max-height: 300px;
  overflow-y: auto;
}

/* ---------- Quiz ---------- */
.quiz-question {
  background: #fff;
  border: 1px solid var(--border-soft);
  border-radius: 12px;
  padding: 1rem 1.25rem;
}
.quiz-option {
  cursor: pointer;
  padding: .75rem 1rem;
  border: 1.5px solid var(--border-soft);
  border-radius: 10px;
  margin-bottom: .5rem;
  transition: all .15s;
  background: #fff;
}
.quiz-option:hover { background: #f8f9fa; border-color: #ced4da; }
.quiz-option.selected { background: #e7f1ff; border-color: var(--brand-primary); }
.quiz-option.correct { background: #d1e7dd; border-color: var(--brand-success); }
.quiz-option.incorrect { background: #f8d7da; border-color: var(--brand-danger); }
.quiz-option .form-check-input:checked { background-color: var(--brand-primary); border-color: var(--brand-primary); }

.quiz-feedback {
  border-radius: 10px;
  padding: .75rem 1rem;
  font-size: .9rem;
}
.quiz-feedback.alert-success { background: #d1e7dd; border-color: #a3cfbb; }
.quiz-feedback.alert-danger { background: #f8d7da; border-color: #f1aeb5; }

/* ---------- Learning paths ---------- */
.path-card { border-radius: 12px; overflow: hidden; height: 100%; }
.path-card .card-header { font-weight: 600; }
.path-card ul { padding-right: 1.2rem; margin-bottom: 0; }

/* ---------- Search results ---------- */
.search-result-card { cursor: pointer; transition: all .2s; }
.search-result-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--card-shadow-hover);
  border-color: var(--brand-primary);
}

/* ---------- Progress ---------- */
.progress-info { padding: 0 .5rem; }

/* ---------- Footer ---------- */
.footer {
  background: #fff;
  border-top: 1px solid var(--border-soft);
  margin-top: 2rem;
}

/* ---------- Utilities ---------- */
.pill-badge { border-radius: 99px; }

/* ---------- Responsive ---------- */
@media (max-width: 991px) {
  .sidebar {
    position: relative;
    min-height: auto;
    max-height: none;
    border-left: none;
    border-bottom: 1px solid var(--border-soft);
  }
  .sidebar-inner { padding: 1rem; }
  #sidebar-phases { max-height: 320px; overflow-y: auto; }
  .phase-icon-large { width: 48px; height: 48px; font-size: 1.5rem; }
}

/* ---------- Scrollbar ---------- */
::-webkit-scrollbar { width: 10px; height: 10px; }
::-webkit-scrollbar-track { background: #f1f3f5; }
::-webkit-scrollbar-thumb { background: #ced4da; border-radius: 5px; }
::-webkit-scrollbar-thumb:hover { background: #adb5bd; }

/* ---------- Print ---------- */
@media print {
  .sidebar, .page-header, .footer, .btn { display: none !important; }
  .main-area { width: 100% !important; }
  .stat-card { box-shadow: none; border: 1px solid #dee2e6; }
}
CSSEOF
echo -e "${GREEN}✓${NC} css/styles.css"

# ---------- 4) js/app.js ----------
cat > "${PROJECT_DIR}/js/app.js" <<'JSEOF'
/* ============================================================
   app.js — منطق عرض منصة الذكاء الاصطناعي والفقه المالكي
   ============================================================ */

const App = {
  data: null,
  currentPhase: null,
  quizState: {},

  /* ---------------------------------------------------------
     INIT
  --------------------------------------------------------- */
  init() {
    if (!window.BOOK_DATA) {
      document.getElementById('main-content').innerHTML = `
        <div class="alert alert-danger">
          <h4><i class="bi bi-exclamation-octagon"></i> ملف البيانات غير موجود</h4>
          <p>تأكد من وجود <code>js/data.js</code> وأنه يُعرّف <code>window.BOOK_DATA</code>.</p>
        </div>`;
      return;
    }
    this.data = window.BOOK_DATA;
    this.renderHeader();
    this.renderSidebar();
    this.renderOverview();
    this.updateProgress();

    // استعادة آخر مرحلة
    const last = localStorage.getItem('ai-fiqh-last-phase');
    if (last && this.data.phases.find(p => p.id === last)) {
      this.showPhase(last);
    } else {
      this.showHome();
    }
  },

  /* ---------------------------------------------------------
     HEADER
  --------------------------------------------------------- */
  renderHeader() {
    const m = this.data.meta || {};
    document.getElementById('site-title').textContent = m.title || 'منصة';
    document.getElementById('site-subtitle').textContent = m.subtitle || '';
    document.getElementById('stat-phases').textContent = this.data.phases.length;
    document.getElementById('stat-chapters').textContent = m.totalChapters || '—';
    document.getElementById('stat-version').textContent = m.version || '—';
    document.getElementById('footer-version').textContent = m.version || '—';
    document.getElementById('footer-date').textContent = m.date || '—';
  },

  /* ---------------------------------------------------------
     SIDEBAR
  --------------------------------------------------------- */
  renderSidebar() {
    const container = document.getElementById('sidebar-phases');
    container.innerHTML = '';
    this.data.phases.forEach(phase => {
      const a = document.createElement('a');
      a.href = '#';
      a.className = 'phase-link';
      a.dataset.phaseId = phase.id;
      a.innerHTML = `
        <span class="phase-num">${phase.number}</span>
        <span class="phase-title">${this.esc(phase.title)}</span>
        <i class="bi bi-check-circle-fill phase-check" style="display:none"></i>
      `;
      a.addEventListener('click', (e) => {
        e.preventDefault();
        this.showPhase(phase.id);
      });
      container.appendChild(a);
    });
    this.updateSidebarCompletion();
  },

  updateSidebarCompletion() {
    this.data.phases.forEach(phase => {
      const link = document.querySelector(`.phase-link[data-phase-id="${phase.id}"]`);
      if (!link) return;
      const passed = localStorage.getItem(`ai-fiqh-quiz-passed-${phase.id}`) === 'true';
      const check = link.querySelector('.phase-check');
      if (check) check.style.display = passed ? 'inline-block' : 'none';
      link.classList.toggle('completed', passed);
    });
    this.updateProgress();
  },

  updateProgress() {
    const total = this.data.phases.length;
    let passed = 0;
    this.data.phases.forEach(p => {
      if (localStorage.getItem(`ai-fiqh-quiz-passed-${p.id}`) === 'true') passed++;
    });
    const pct = total ? Math.round((passed / total) * 100) : 0;
    const bar = document.getElementById('progress-bar');
    const txt = document.getElementById('progress-text');
    if (bar) bar.style.width = pct + '%';
    if (txt) txt.textContent = `${passed} / ${total} مرحلة مكتملة`;
  },

  /* ---------------------------------------------------------
     OVERVIEW (Home)
  --------------------------------------------------------- */
  renderOverview() {
    const p = this.data.project || {};
    document.getElementById('project-vision').textContent = p.vision || '';
    document.getElementById('project-principle').textContent = p.principle || '';

    const goals = document.getElementById('project-goals');
    if (goals && p.goals) {
      goals.innerHTML = p.goals.map(g => `
        <div class="col-md-4">
          <div class="card stat-card h-100">
            <div class="card-body">
              <h6 class="card-title"><i class="bi bi-check-circle-fill text-success"></i> ${this.esc(g.title)}</h6>
              <p class="card-text small text-muted mb-0">${this.esc(g.desc)}</p>
            </div>
          </div>
        </div>
      `).join('');
    }

    const levels = document.getElementById('skill-levels');
    if (levels && this.data.skillLevels) {
      levels.innerHTML = this.data.skillLevels.map(l => `
        <div class="col-md-3 col-6">
          <div class="text-center p-3 rounded-3 bg-light h-100">
            <div class="h5 mb-1 text-${l.color}">${this.esc(l.name)}</div>
            <div class="small text-muted">${l.min} – ${l.max} نقطة</div>
          </div>
        </div>
      `).join('');
    }
  },

  showHome() {
    document.getElementById('project-overview').style.display = 'block';
    document.getElementById('main-content').innerHTML = '';
    document.querySelectorAll('.phase-link').forEach(el => el.classList.remove('active'));
    document.querySelector('.home-link')?.classList.add('active');
    localStorage.removeItem('ai-fiqh-last-phase');
    this.currentPhase = null;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  /* ---------------------------------------------------------
     PHASE
  --------------------------------------------------------- */
  showPhase(phaseId) {
    const phase = this.data.phases.find(p => p.id === phaseId);
    if (!phase) return;
    this.currentPhase = phase;
    localStorage.setItem('ai-fiqh-last-phase', phaseId);

    document.getElementById('project-overview').style.display = 'none';
    document.querySelectorAll('.phase-link').forEach(el => el.classList.remove('active'));
    document.querySelector(`.phase-link[data-phase-id="${phaseId}"]`)?.classList.add('active');

    if (!this.quizState[phaseId]) {
      this.quizState[phaseId] = this.loadQuizState(phaseId);
    }

    this.renderPhase(phase);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  renderPhase(phase) {
    document.getElementById('main-content').innerHTML = this.phaseHTML(phase);
    this.bindQuizEvents(phase);
    this.restoreQuizVisuals(phase);
  },

  phaseHTML(phase) {
    const d = phase.duration || {};
    return `
      <div class="phase-header">
        <div class="d-flex align-items-center mb-3 flex-wrap gap-3">
          <div class="phase-icon-large"><i class="bi ${phase.icon || 'bi-book'}"></i></div>
          <div>
            <div class="text-muted small">المرحلة ${phase.number}</div>
            <h1 class="h2 mb-1 fw-bold">${this.esc(phase.title)}</h1>
            <p class="text-muted mb-0">${this.esc(phase.subtitle || '')}</p>
          </div>
        </div>
        <div class="phase-meta-badges">
          ${d.quick ? `<span class="badge bg-primary"><i class="bi bi-lightning-charge"></i> سريع: ${this.esc(d.quick)}</span>` : ''}
          ${d.deep ? `<span class="badge bg-info text-dark"><i class="bi bi-book"></i> متعمق: ${this.esc(d.deep)}</span>` : ''}
          ${d.practical ? `<span class="badge bg-warning text-dark"><i class="bi bi-tools"></i> عملي: ${this.esc(d.practical)}</span>` : ''}
          ${phase.quizPassScore ? `<span class="badge bg-secondary"><i class="bi bi-award"></i> النجاح: ${phase.quizPassScore}/${phase.quizTotalScore}</span>` : ''}
        </div>
      </div>

      ${this.sectionOverview(phase)}
      ${this.sectionConcepts(phase)}
      ${this.sectionTools(phase)}
      ${this.sectionRecommendations(phase)}
      ${this.sectionSteps(phase)}
      ${this.sectionExamples(phase)}
      ${this.sectionMistakes(phase)}
      ${this.sectionKpis(phase)}
      ${this.sectionOutputs(phase)}
      ${this.sectionContribution(phase)}
      ${this.sectionPaths(phase)}
      ${this.sectionQuiz(phase)}
      ${this.sectionTasks(phase)}
    `;
  },

  card(title, icon, color, content) {
    return `
      <div class="card stat-card phase-section">
        <div class="card-header bg-${color} text-white">
          <i class="bi ${icon}"></i> ${title}
        </div>
        <div class="card-body">${content}</div>
      </div>`;
  },

  /* ---------- Sections ---------- */
  sectionOverview(phase) {
    const o = phase.overview || {};
    return this.card('نظرة عامة', 'bi-info-circle', 'primary', `
      <div class="row g-3">
        <div class="col-md-4">
          <div class="p-3 bg-light rounded-3 h-100">
            <h6 class="text-primary"><i class="bi bi-question-circle"></i> ما هي؟</h6>
            <p class="mb-0 small">${this.esc(o.what || '')}</p>
          </div>
        </div>
        <div class="col-md-4">
          <div class="p-3 bg-light rounded-3 h-100">
            <h6 class="text-success"><i class="bi bi-lightbulb"></i> لماذا؟</h6>
            <p class="mb-0 small">${this.esc(o.why || '')}</p>
          </div>
        </div>
        <div class="col-md-4">
          <div class="p-3 bg-light rounded-3 h-100">
            <h6 class="text-info"><i class="bi bi-link-45deg"></i> العلاقة</h6>
            <p class="mb-0 small">${this.esc(o.relation || '')}</p>
          </div>
        </div>
      </div>`);
  },

  sectionConcepts(phase) {
    if (!phase.concepts?.length) return '';
    return this.card('المفاهيم', 'bi-book', 'info', `
      <div class="row g-3">
        ${phase.concepts.map(c => `
          <div class="col-md-6">
            <div class="card concept-card h-100">
              <div class="card-body">
                <h6 class="card-title mb-1">${this.esc(c.name)}</h6>
                <p class="card-text small text-muted mb-0">${this.esc(c.desc)}</p>
              </div>
            </div>
          </div>`).join('')}
      </div>`);
  },

  sectionTools(phase) {
    if (!phase.tools?.length) return '';
    return this.card('الأدوات', 'bi-tools', 'secondary', `
      <div class="row g-2">
        ${phase.tools.map(t => `
          <div class="col-md-6 col-lg-4">
            <div class="p-3 border rounded-3 h-100 bg-white">
              <div class="fw-bold small">${this.esc(t.name)}</div>
              <div class="text-muted small">${this.esc(t.desc)}</div>
              ${t.url ? `<a href="${this.esc(t.url)}" target="_blank" rel="noopener" class="small mt-1 d-inline-block">
                <i class="bi bi-box-arrow-up-left"></i> رابط
              </a>` : ''}
            </div>
          </div>`).join('')}
      </div>`);
  },

  sectionRecommendations(phase) {
    if (!phase.recommendations?.length) return '';
    return this.card('التوصيات', 'bi-check2-circle', 'warning', `
      <ul class="mb-0">
        ${phase.recommendations.map(r => `<li class="mb-2">${this.esc(r)}</li>`).join('')}
      </ul>`);
  },

  sectionSteps(phase) {
    if (!phase.steps?.length) return '';
    return this.card('الخطوات', 'bi-list-ol', 'primary', `
      <div class="list-group">
        ${phase.steps.map(s => `
          <div class="list-group-item">
            <div class="d-flex gap-3">
              <div class="step-num">${s.n}</div>
              <div>
                <div class="fw-bold">${this.esc(s.title)}</div>
                <div class="small text-muted">${this.esc(s.detail)}</div>
              </div>
            </div>
          </div>`).join('')}
      </div>`);
  },

  sectionExamples(phase) {
    if (!phase.examples?.length) return '';
    const id = 'examples-' + phase.id;
    return this.card('أمثلة', 'bi-code-slash', 'dark', `
      <div class="accordion" id="${id}">
        ${phase.examples.map((e, i) => `
          <div class="accordion-item">
            <h2 class="accordion-header">
              <button class="accordion-button collapsed" type="button"
                      data-bs-toggle="collapse" data-bs-target="#${id}-${i}">
                ${this.esc(e.title)}
              </button>
            </h2>
            <div id="${id}-${i}" class="accordion-collapse collapse" data-bs-parent="#${id}">
              <div class="accordion-body">
                <pre class="example-code mb-0">${this.esc(e.detail)}</pre>
              </div>
            </div>
          </div>`).join('')}
      </div>`);
  },

  sectionMistakes(phase) {
    if (!phase.commonMistakes?.length) return '';
    return this.card('الأخطاء الشائعة', 'bi-exclamation-triangle', 'danger', `
      <div class="table-responsive">
        <table class="table table-hover align-middle mb-0">
          <thead><tr><th>الخطأ</th><th>التصحيح</th></tr></thead>
          <tbody>
            ${phase.commonMistakes.map(m => `
              <tr>
                <td class="text-danger"><i class="bi bi-x-circle"></i> ${this.esc(m.mistake)}</td>
                <td class="text-success"><i class="bi bi-check-circle"></i> ${this.esc(m.fix)}</td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>`);
  },

  sectionKpis(phase) {
    if (!phase.kpis?.length) return '';
    return this.card('مؤشرات الأداء', 'bi-graph-up-arrow', 'success', `
      <ul class="mb-0">
        ${phase.kpis.map(k => `<li class="mb-2"><i class="bi bi-check-circle-fill text-success"></i> ${this.esc(k)}</li>`).join('')}
      </ul>`);
  },

  sectionOutputs(phase) {
    if (!phase.outputs?.length) return '';
    return this.card('المخرجات', 'bi-box-seam', 'primary', `
      <ul class="mb-0">
        ${phase.outputs.map(o => `<li class="mb-2"><i class="bi bi-file-earmark-text text-primary"></i> ${this.esc(o)}</li>`).join('')}
      </ul>`);
  },

  sectionContribution(phase) {
    if (!phase.contribution) return '';
    return this.card('المساهمة', 'bi-gift', 'info', `<p class="mb-0">${this.esc(phase.contribution)}</p>`);
  },

  sectionPaths(phase) {
    const paths = phase.learningPaths;
    if (!paths) return '';
    const meta = {
      quick:     { color: 'primary', icon: 'bi-lightning-charge' },
      deep:      { color: 'info',    icon: 'bi-book' },
      practical: { color: 'success', icon: 'bi-tools' },
    };
    const cards = Object.keys(meta)
      .filter(k => paths[k])
      .map(k => {
        const p = paths[k], m = meta[k];
        return `
          <div class="col-md-4">
            <div class="card path-card border-${m.color}">
              <div class="card-header bg-${m.color} text-white">
                <i class="bi ${m.icon}"></i> ${this.esc(p.title)}
              </div>
              <div class="card-body small">
                <div class="mb-2">
                  <span class="badge bg-${m.color}">${this.esc(p.duration)}</span>
                </div>
                <div class="text-muted mb-2">${this.esc(p.focus)}</div>
                <ul class="mb-2">${p.content.map(c => `<li>${this.esc(c)}</li>`).join('')}</ul>
                <hr class="my-2">
                <div class="fw-bold small">المخرجات:</div>
                <ul class="mb-0">${p.deliverables.map(d => `<li>${this.esc(d)}</li>`).join('')}</ul>
              </div>
            </div>
          </div>`;
      }).join('');
    return this.card('مسارات التعلم', 'bi-signpost-split', 'primary', `<div class="row g-3">${cards}</div>`);
  },

  sectionQuiz(phase) {
    if (!phase.quiz?.length) return '';
    return this.card('الاختبار', 'bi-patch-question', 'primary', `
      <div class="alert alert-info d-flex align-items-center gap-2 mb-3">
        <i class="bi bi-info-circle"></i>
        <div class="small">
          الدرجة الكاملة: <strong>${phase.quizTotalScore || '—'}</strong> —
          درجة النجاح: <strong>${phase.quizPassScore || '—'}</strong> —
          عدد الأسئلة: <strong>${phase.quiz.length}</strong>
        </div>
      </div>
      <div id="quiz-${phase.id}">
        ${phase.quiz.map((q, i) => this.quizQuestionHTML(phase, q, i)).join('')}
      </div>
      <div class="d-flex flex-wrap gap-2 mt-3">
        <button class="btn btn-primary" onclick="App.submitQuiz('${phase.id}')">
          <i class="bi bi-check2-square"></i> تصحيح الاختبار
        </button>
        <button class="btn btn-outline-secondary" onclick="App.resetQuiz('${phase.id}')">
          <i class="bi bi-arrow-counterclockwise"></i> إعادة
        </button>
      </div>
      <div id="quiz-result-${phase.id}" class="mt-3"></div>`);
  },

  quizQuestionHTML(phase, q, i) {
    return `
      <div class="quiz-question mb-3" data-question-id="${q.id}">
        <div class="d-flex justify-content-between align-items-start mb-2">
          <div class="fw-bold">
            <span class="badge bg-secondary me-2">${i + 1}</span>
            ${this.esc(q.question)}
          </div>
          <span class="badge bg-primary">${q.points} ن</span>
        </div>
        <div class="quiz-options">
          ${q.options.map((opt, idx) => `
            <div class="quiz-option" data-question-id="${q.id}" data-option-idx="${idx}">
              <div class="form-check mb-0">
                <input class="form-check-input" type="radio"
                       name="q-${phase.id}-${q.id}"
                       id="q-${phase.id}-${q.id}-${idx}"
                       value="${idx}">
                <label class="form-check-label w-100" for="q-${phase.id}-${q.id}-${idx}">
                  ${this.esc(opt)}
                </label>
              </div>
            </div>`).join('')}
        </div>
        <div class="quiz-feedback mt-2" style="display:none"></div>
      </div>`;
  },

  sectionTasks(phase) {
    if (!phase.tasks?.length) return '';
    return this.card('المهام العملية', 'bi-list-task', 'success', `
      <div class="row g-3">
        ${phase.tasks.map(t => `
          <div class="col-md-6">
            <div class="card h-100 border-start border-4 border-success">
              <div class="card-body">
                <div class="d-flex justify-content-between align-items-start mb-2">
                  <h6 class="card-title mb-0">${this.esc(t.title)}</h6>
                  <span class="badge bg-success">${this.esc(t.id)}</span>
                </div>
                <p class="small text-muted">${this.esc(t.desc)}</p>
                <div class="small">
                  <strong>الخطوات:</strong>
                  <ul class="mb-1">${t.steps.map(s => `<li>${this.esc(s)}</li>`).join('')}</ul>
                  <strong>المخرج:</strong> <span class="text-success">${this.esc(t.output)}</span>
                </div>
              </div>
            </div>
          </div>`).join('')}
      </div>`);
  },

  /* ---------------------------------------------------------
     QUIZ
  --------------------------------------------------------- */
  bindQuizEvents(phase) {
    const root = document.getElementById(`quiz-${phase.id}`);
    if (!root) return;
    root.querySelectorAll('.quiz-option').forEach(opt => {
      opt.addEventListener('click', () => {
        const qid = opt.dataset.questionId;
        const idx = opt.dataset.optionIdx;
        // reset siblings
        opt.parentElement.querySelectorAll('.quiz-option').forEach(sib => {
          sib.classList.remove('selected', 'correct', 'incorrect');
        });
        opt.classList.add('selected');
        const radio = opt.querySelector('input[type="radio"]');
        if (radio) radio.checked = true;
        // feedback clear
        const qEl = opt.closest('.quiz-question');
        const fb = qEl?.querySelector('.quiz-feedback');
        if (fb) { fb.style.display = 'none'; fb.innerHTML = ''; }
        // store
        this.quizState[phase.id][qid] = idx;
        this.saveQuizState(phase.id);
      });
    });
  },

  loadQuizState(phaseId) {
    try {
      const s = localStorage.getItem(`ai-fiqh-quiz-answers-${phaseId}`);
      return s ? JSON.parse(s) : {};
    } catch { return {}; }
  },

  saveQuizState(phaseId) {
    localStorage.setItem(`ai-fiqh-quiz-answers-${phaseId}`, JSON.stringify(this.quizState[phaseId] || {}));
  },

  restoreQuizVisuals(phase) {
    const state = this.quizState[phase.id] || {};
    phase.quiz.forEach(q => {
      const idx = state[q.id];
      if (idx === undefined) return;
      const opt = document.querySelector(
        `#quiz-${phase.id} .quiz-option[data-question-id="${q.id}"][data-option-idx="${idx}"]`);
      if (opt) {
        opt.classList.add('selected');
        const radio = opt.querySelector('input[type="radio"]');
        if (radio) radio.checked = true;
      }
    });
  },

  submitQuiz(phaseId) {
    const phase = this.data.phases.find(p => p.id === phaseId);
    if (!phase) return;
    const state = this.quizState[phaseId] || {};
    let score = 0, total = 0, answered = 0;

    phase.quiz.forEach(q => {
      total += q.points;
      const userIdx = parseInt(state[q.id]);
      const qEl = document.querySelector(`#quiz-${phaseId} .quiz-question[data-question-id="${q.id}"]`);
      if (!qEl) return;

      qEl.querySelectorAll('.quiz-option').forEach((opt, idx) => {
        opt.classList.remove('correct', 'incorrect');
        if (idx === q.correctIndex) opt.classList.add('correct');
        else if (idx === userIdx) opt.classList.add('incorrect');
      });

      if (!isNaN(userIdx)) answered++;
      const isCorrect = userIdx === q.correctIndex;
      if (isCorrect) score += q.points;

      const fb = qEl.querySelector('.quiz-feedback');
      if (fb) {
        fb.style.display = 'block';
        fb.className = 'quiz-feedback mt-2 alert ' + (isCorrect ? 'alert-success' : 'alert-danger');
        fb.innerHTML = `
          <div class="fw-bold">
            ${isCorrect ? '✓ إجابة صحيحة' : '✗ إجابة خاطئة'}
            ${!isCorrect && !isNaN(userIdx) ? ` — الصحيح: (${q.correctIndex + 1}) ${this.esc(q.options[q.correctIndex])}` : ''}
          </div>
          ${q.explanation ? `<div class="small mt-1">${this.esc(q.explanation)}</div>` : ''}`;
      }
    });

    const passed = score >= (phase.quizPassScore || 0);
    const resEl = document.getElementById(`quiz-result-${phaseId}`);
    if (resEl) {
      resEl.innerHTML = `
        <div class="alert ${passed ? 'alert-success' : 'alert-warning'}">
          <h5>${passed ? '<i class="bi bi-trophy-fill"></i> نجحت!' : '<i class="bi bi-exclamation-triangle"></i> لم تنجح بعد'}</h5>
          <div>درجتك: <strong>${score}/${total}</strong> — النجاح: <strong>${phase.quizPassScore}</strong></div>
          <div class="small">أجبت على ${answered}/${phase.quiz.length} سؤالاً</div>
        </div>`;
      resEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    if (passed) {
      localStorage.setItem(`ai-fiqh-quiz-passed-${phaseId}`, 'true');
    } else {
      localStorage.removeItem(`ai-fiqh-quiz-passed-${phaseId}`);
    }
    this.updateSidebarCompletion();
  },

  resetQuiz(phaseId) {
    this.quizState[phaseId] = {};
    localStorage.removeItem(`ai-fiqh-quiz-answers-${phaseId}`);
    localStorage.removeItem(`ai-fiqh-quiz-passed-${phaseId}`);
    const phase = this.data.phases.find(p => p.id === phaseId);
    if (phase) this.renderPhase(phase);
    this.updateSidebarCompletion();
  },

  /* ---------------------------------------------------------
     SEARCH
  --------------------------------------------------------- */
  bindSearch() {
    const input = document.getElementById('search-input');
    if (!input) return;
    let timer;
    input.addEventListener('input', (e) => {
      clearTimeout(timer);
      const q = e.target.value.trim();
      timer = setTimeout(() => {
        if (q.length < 2) {
          this.showHome();
          return;
        }
        this.renderSearch(q);
      }, 200);
    });
  },

  renderSearch(query) {
    const q = query.toLowerCase();
    const results = [];
    this.data.phases.forEach(phase => {
      let score = 0;
      const hay = JSON.stringify(phase).toLowerCase();
      if (hay.includes(q)) score = 1;
      // boost title matches
      if (phase.title?.toLowerCase().includes(q)) score += 10;
      if (phase.subtitle?.toLowerCase().includes(q)) score += 5;
      if (score > 0) results.push({ phase, score });
    });
    results.sort((a, b) => b.score - a.score);

    document.getElementById('project-overview').style.display = 'none';
    document.querySelectorAll('.phase-link').forEach(el => el.classList.remove('active'));

    document.getElementById('main-content').innerHTML = `
      <div class="mb-4">
        <h3><i class="bi bi-search"></i> نتائج البحث: «${this.esc(query)}»</h3>
        <p class="text-muted">${results.length} مرحلة تحتوي على النتائج</p>
      </div>
      ${results.length === 0
        ? `<div class="alert alert-info"><i class="bi bi-info-circle"></i> لا توجد نتائج مطابقة.</div>`
        : `<div class="row g-3">
            ${results.map(({ phase }) => `
              <div class="col-md-6">
                <div class="card stat-card search-result-card h-100"
                     onclick="App.showPhase('${phase.id}')">
                  <div class="card-body">
                    <div class="d-flex align-items-center gap-2 mb-2">
                      <div class="phase-icon-large" style="width:42px;height:42px;font-size:1.2rem;border-radius:10px;">
                        <i class="bi ${phase.icon || 'bi-book'}"></i>
                      </div>
                      <div>
                        <div class="small text-muted">المرحلة ${phase.number}</div>
                        <h6 class="mb-0">${this.esc(phase.title)}</h6>
                      </div>
                    </div>
                    <p class="small text-muted mb-0">${this.esc(phase.subtitle || '')}</p>
                  </div>
                </div>
              </div>`).join('')}
          </div>`}`;
  },

  /* ---------------------------------------------------------
     HELPERS
  --------------------------------------------------------- */
  esc(s) {
    if (s == null) return '';
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  },
};

document.addEventListener('DOMContentLoaded', () => {
  App.init();
  App.bindSearch();
});
JSEOF
echo -e "${GREEN}✓${NC} js/app.js"

# ---------- 5) data.js ----------
if [ -f "${PROJECT_DIR}/js/data.js" ]; then
  echo -e "${GREEN}✓${NC} js/data.js موجود مسبقاً — لن يُستبدل"
else
  # محاولة نسخ من مكان آخر
  SRC=""
  for cand in "js/data.js" "data.js" "deepseek_javascript_20261226_47c5dc.js" "${PROJECT_DIR}/../js/data.js"; do
    if [ -f "$cand" ]; then SRC="$cand"; break; fi
  done
  if [ -n "$SRC" ]; then
    cp "$SRC" "${PROJECT_DIR}/js/data.js"
    echo -e "${GREEN}✓${NC} نُسخ ${SRC} → ${PROJECT_DIR}/js/data.js"
  else
    echo -e "${YELLOW}⚠${NC}  ملف data.js غير موجود. انسخه يدوياً إلى: ${PROJECT_DIR}/js/data.js"
    echo -e "${YELLOW}    (الملف المرفق: deepseek_javascript_20261226_47c5dc.js)${NC}"
  fi
fi
