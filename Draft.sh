#!/usr/bin/env bash
# ============================================================
# create.sh
# إنشاء مشروع "منصة الذكاء الاصطناعي الهندسية والفقه المالكي"
# التشغيل: bash create.sh
# متوافق مع: Linux, macOS, Termux
# ============================================================

set -euo pipefail

# ---------- التحقق من البيئة ----------
if ! command -v bash >/dev/null 2>&1; then
  echo "✗ bash غير متوفر" >&2
  exit 1
fi

if [ -f "index.html" ]; then
  echo "⚠️  يوجد index.html في المجلد الحالي."
  read -r -p "هل تريد المتابعة والكتابة فوق الملفات الموجودة؟ (y/N) " response
  if [[ ! "$response" =~ ^[Yy]$ ]]; then
    echo "تم الإلغاء."
    exit 0
  fi
fi

echo "🚀 إنشاء هيكل المجلدات..."
mkdir -p pages css js assets

echo "📝 كتابة الملفات..."

# ============================================================
# index.html
# ============================================================
cat > index.html << '__EOF__'
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>منصة الذكاء الاصطناعي والفقه المالكي</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.rtl.min.css" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link href="css/style.css" rel="stylesheet">
</head>
<body>

<nav class="navbar navbar-expand-lg sticky-top border-bottom" style="background: var(--surface);">
  <div class="container-fluid">
    <a class="navbar-brand" href="index.html">
      <i class="bi bi-mortarboard-fill text-primary"></i>
      أكاديمية الفقه المالكي والذكاء الاصطناعي
    </a>
    <div class="d-flex align-items-center gap-2">
      <input type="search" id="searchBox" class="form-control form-control-sm"
             placeholder="ابحث في الموسوعة..." style="width: 260px;">
      <button class="btn btn-sm btn-outline-secondary" id="themeToggle"
              title="تبديل الوضع الليلي">
        <i class="bi bi-moon-stars"></i>
      </button>
    </div>
  </div>
</nav>

<div class="d-flex" style="min-height: calc(100vh - 56px);">
  <!-- Sidebar -->
  <aside class="sidebar">
    <h6 class="px-3 text-muted small text-uppercase">المراحل</h6>
    <div class="list-group list-group-flush" id="phasesNav"></div>
    <hr>
    <h6 class="px-3 text-muted small text-uppercase">أقسام</h6>
    <div class="list-group list-group-flush">
      <a href="pages/encyclopedia.html" class="list-group-item list-group-item-action">
        <i class="bi bi-book"></i> الموسوعة
      </a>
      <a href="pages/learning-paths.html" class="list-group-item list-group-item-action">
        <i class="bi bi-signpost-split"></i> المسارات التعليمية
      </a>
      <a href="pages/assessments.html" class="list-group-item list-group-item-action">
        <i class="bi bi-clipboard-check"></i> الاختبارات
      </a>
      <a href="pages/project-map.html" class="list-group-item list-group-item-action">
        <i class="bi bi-diagram-3"></i> خريطة المشروع
      </a>
      <a href="pages/tasks.html" class="list-group-item list-group-item-action">
        <i class="bi bi-list-task"></i> المهام
      </a>
      <a href="pages/dashboard.html" class="list-group-item list-group-item-action">
        <i class="bi bi-graph-up-arrow"></i> لوحة تقدمي
      </a>
      <a href="pages/glossary.html" class="list-group-item list-group-item-action">
        <i class="bi bi-bookmark"></i> القاموس
      </a>
      <a href="pages/references.html" class="list-group-item list-group-item-action">
        <i class="bi bi-journal-bookmark"></i> المراجع
      </a>
    </div>
  </aside>

  <!-- Main -->
  <main class="main-content">
    <!-- Hero -->
    <section class="hero" id="hero"></section>

    <!-- Stats -->
    <section class="row g-3 mb-4" id="stats"></section>

    <!-- Next Recommended -->
    <section class="mb-4" id="nextRecommended"></section>

    <!-- Phases Grid -->
    <section>
      <h4 class="mb-3">المراحل</h4>
      <div class="row g-3" id="phasesGrid"></div>
    </section>

    <!-- Search results -->
    <section class="mt-4">
      <h5 class="mb-2" id="searchHeading" style="display:none;">نتائج البحث</h5>
      <div class="list-group" id="searchResults"></div>
    </section>
  </main>
</div>

<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
<script src="js/data.js"></script>
<script src="js/progress.js"></script>
<script src="js/app.js"></script>
<script src="js/search.js"></script>
<script>
document.addEventListener("DOMContentLoaded", () => {
  renderHero();
  renderStats();
  renderNextRecommended();
  renderPhasesGrid();
});

function renderHero() {
  document.getElementById("hero").innerHTML = `
    <h1>${BOOK_DATA.meta.title}</h1>
    <p class="lead mt-2">${BOOK_DATA.meta.subtitle}</p>
    <p class="mt-3 small">${BOOK_DATA.project.vision}</p>
    <p class="mt-2 small fst-italic">
      <i class="bi bi-lightbulb"></i> ${BOOK_DATA.project.principle}
    </p>
  `;
}

function renderStats() {
  const p = Progress.getOverallProgress();
  const totalStudy = Object.values(
    BOOK_DATA.phases.reduce((acc, ph) => {
      acc[ph.id] = Progress.getStudyTime(ph.id);
      return acc;
    }, {})
  ).reduce((a, b) => a + b, 0);

  document.getElementById("stats").innerHTML = `
    <div class="col-6 col-md-3">
      <div class="card text-center p-3">
        <div class="fs-2 fw-bold text-primary">${p.total}</div>
        <div class="text-muted small">إجمالي المراحل</div>
      </div>
    </div>
    <div class="col-6 col-md-3">
      <div class="card text-center p-3">
        <div class="fs-2 fw-bold text-success">${p.mastered}</div>
        <div class="text-muted small">مراحل متقنة</div>
      </div>
    </div>
    <div class="col-6 col-md-3">
      <div class="card text-center p-3">
        <div class="fs-2 fw-bold text-warning">${p.inProgress}</div>
        <div class="text-muted small">قيد الدراسة</div>
      </div>
    </div>
    <div class="col-6 col-md-3">
      <div class="card text-center p-3">
        <div class="fs-2 fw-bold">${p.percent}%</div>
        <div class="text-muted small">نسبة الإنجاز</div>
      </div>
    </div>
  `;
}

function renderNextRecommended() {
  const next = Progress.getNextRecommendedPhase();
  const container = document.getElementById("nextRecommended");
  if (!next) {
    container.innerHTML = `
      <div class="alert alert-success">
        <i class="bi bi-trophy"></i>
        أكملت جميع المراحل! يمكنك الآن تنفيذ المشروع العام.
      </div>`;
    return;
  }
  container.innerHTML = `
    <div class="card border-primary">
      <div class="card-body">
        <div class="d-flex justify-content-between align-items-center">
          <div>
            <h5 class="mb-1">
              <i class="bi bi-arrow-left-circle text-primary"></i>
              المرحلة التالية المقترحة
            </h5>
            <p class="mb-0">
              <strong>${next.number}. ${next.title}</strong> — ${next.subtitle}
            </p>
          </div>
          <a href="pages/${next.id}.html" class="btn btn-primary">
            ابدأ <i class="bi bi-arrow-left"></i>
          </a>
        </div>
      </div>
    </div>
  `;
}

function renderPhasesGrid() {
  document.getElementById("phasesGrid").innerHTML =
    BOOK_DATA.phases.map(p => {
      const status = Progress.getPhaseStatus(p.id);
      const statusBadge = {
        mastered: '<span class="badge bg-success">متقنة</span>',
        in_progress: '<span class="badge bg-warning">قيد الدراسة</span>',
        not_started: '<span class="badge bg-secondary">لم تبدأ</span>'
      }[status];
      const best = Progress.getBestScore(p.id);
      return `
        <div class="col-md-6 col-lg-4">
          <div class="card phase-card h-100">
            <div class="card-body">
              <div class="d-flex align-items-start gap-3 mb-2">
                <div class="phase-number">${p.number}</div>
                <div class="flex-grow-1">
                  <h5 class="card-title mb-1">${p.title}</h5>
                  <p class="text-muted small mb-0">${p.subtitle}</p>
                </div>
                ${statusBadge}
              </div>
              <p class="card-text small mt-2">
                ${p.overview.what || ""}
              </p>
              ${best ? `
                <p class="small mb-2">
                  <i class="bi bi-award"></i>
                  أفضل نتيجة: <strong>${best.score}/${best.max}</strong>
                  (${Progress.getLevel(best.score).name})
                </p>
              ` : ""}
              <div class="d-flex justify-content-between align-items-center mt-3">
                <small class="text-muted">
                  <i class="bi bi-clock"></i> ${p.duration.quick}
                </small>
                <a href="pages/${p.id}.html" class="btn btn-sm btn-primary">
                  فتح <i class="bi bi-arrow-left"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join("");
}
</script>
</body>
</html>
__EOF__
echo "  ✓ index.html"

# ============================================================
# pages/phase-00.html
# ============================================================
cat > pages/phase-00.html << '__EOF__'
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>المرحلة 0 — Databricks كمرجع معماري | أكاديمية الذكاء الاصطناعي والفقه المالكي</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.rtl.min.css" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link href="../css/style.css" rel="stylesheet">
</head>
<body>

<nav class="navbar navbar-expand-lg sticky-top border-bottom" style="background: var(--surface);">
  <div class="container-fluid">
    <a class="navbar-brand" href="../index.html">
      <i class="bi bi-arrow-right"></i> العودة للوحة التحكم
    </a>
    <div class="d-flex align-items-center gap-2">
      <button class="btn btn-sm btn-outline-secondary" id="themeToggle">
        <i class="bi bi-moon-stars"></i>
      </button>
    </div>
  </div>
</nav>

<div class="d-flex" style="min-height: calc(100vh - 56px);">
  <aside class="sidebar">
    <h6 class="px-3 text-muted small text-uppercase">المراحل</h6>
    <div class="list-group list-group-flush" id="phasesNav"></div>
  </aside>

  <main class="main-content">
    <header class="mb-4">
      <div class="d-flex align-items-center gap-3 mb-2">
        <div class="phase-number" style="background: var(--accent); color: white;
             width: 56px; height: 56px; border-radius: 12px; display: flex;
             align-items: center; justify-content: center; font-size: 1.5rem; font-weight: 700;">0</div>
        <div>
          <h1 class="mb-1">Databricks كمرجع معماري</h1>
          <p class="text-muted mb-0">المرحلة صفر: دراسة قبل أي تصميم</p>
        </div>
      </div>
      <div class="d-flex flex-wrap gap-2 mt-3">
        <span class="badge bg-info"><i class="bi bi-clock"></i> المسار السريع: 5 أيام</span>
        <span class="badge bg-info"><i class="bi bi-clock"></i> المتعمق: 4 أسابيع</span>
        <span class="badge bg-info"><i class="bi bi-clock"></i> العملي: أسبوعان</span>
        <span class="badge bg-secondary"><i class="bi bi-award"></i> الاجتياز: 36/60</span>
      </div>
    </header>

    <!-- Tabs -->
    <ul class="nav nav-tabs mb-4" role="tablist">
      <li class="nav-item" role="presentation">
        <button class="nav-link active" data-bs-toggle="tab"
                data-bs-target="#tab-overview">نظرة عامة</button>
      </li>
      <li class="nav-item" role="presentation">
        <button class="nav-link" data-bs-toggle="tab"
                data-bs-target="#tab-concepts">المفاهيم</button>
      </li>
      <li class="nav-item" role="presentation">
        <button class="nav-link" data-bs-toggle="tab"
                data-bs-target="#tab-application">التطبيقي</button>
      </li>
      <li class="nav-item" role="presentation">
        <button class="nav-link" data-bs-toggle="tab"
                data-bs-target="#tab-quiz">الاختبار</button>
      </li>
      <li class="nav-item" role="presentation">
        <button class="nav-link" data-bs-toggle="tab"
                data-bs-target="#tab-paths">المسارات</button>
      </li>
      <li class="nav-item" role="presentation">
        <button class="nav-link" data-bs-toggle="tab"
                data-bs-target="#tab-tasks">المهام</button>
      </li>
      <li class="nav-item" role="presentation">
        <button class="nav-link" data-bs-toggle="tab"
                data-bs-target="#tab-contribution">المساهمة</button>
      </li>
    </ul>

    <div class="tab-content">
      <div class="tab-pane fade show active" id="tab-overview"></div>
      <div class="tab-pane fade" id="tab-concepts"></div>
      <div class="tab-pane fade" id="tab-application"></div>
      <div class="tab-pane fade" id="tab-quiz">
        <div id="quizContainer"></div>
      </div>
      <div class="tab-pane fade" id="tab-paths"></div>
      <div class="tab-pane fade" id="tab-tasks">
        <div id="tasksContainer"></div>
      </div>
      <div class="tab-pane fade" id="tab-contribution"></div>
    </div>
  </main>
</div>

<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
<script src="../js/data.js"></script>
<script src="../js/progress.js"></script>
<script src="../js/app.js"></script>
<script src="../js/quiz.js"></script>
<script src="../js/tasks.js"></script>
<script>
const PHASE_ID = "phase-00";

document.addEventListener("DOMContentLoaded", () => {
  const phase = BOOK_DATA.phases.find(p => p.id === PHASE_ID);
  if (!phase) {
    alert("المرحلة غير موجودة");
    return;
  }

  renderOverview(phase);
  renderConcepts(phase);
  renderApplication(phase);
  renderPaths(phase);
  renderContribution(phase);
  Tasks.render(PHASE_ID);

  // تهيئة الاختبار عند فتح التبويب لأول مرة
  const quizTabBtn = document.querySelector('[data-bs-target="#tab-quiz"]');
  if (quizTabBtn) {
    quizTabBtn.addEventListener("shown.bs.tab", () => {
      if (!document.getElementById("quizContainer").innerHTML.trim()) {
        Quiz.init(PHASE_ID);
      }
    }, { once: true });
  }
});

function renderOverview(phase) {
  document.getElementById("tab-overview").innerHTML = `
    <div class="card mb-3">
      <div class="card-body">
        <h5><i class="bi bi-question-circle"></i> ما هي هذه المرحلة؟</h5>
        <p>${App.escapeHtml(phase.overview.what)}</p>
      </div>
    </div>
    <div class="card mb-3">
      <div class="card-body">
        <h5><i class="bi bi-bullseye"></i> لماذا؟</h5>
        <p>${App.escapeHtml(phase.overview.why)}</p>
      </div>
    </div>
    <div class="card mb-3">
      <div class="card-body">
        <h5><i class="bi bi-diagram-2"></i> علاقتها بالمراحل</h5>
        <p>${App.escapeHtml(phase.overview.relation)}</p>
        ${phase.prerequisites.length ? `
          <p class="mb-0">
            <strong>المتطلبات السابقة:</strong>
            ${phase.prerequisites.map(pr => {
              const p = BOOK_DATA.phases.find(x => x.id === pr);
              return `<a href="${pr}.html" class="badge bg-secondary text-decoration-none me-1">
                        ${p ? p.number + ". " + p.title : pr}
                      </a>`;
            }).join("")}
          </p>
        ` : `<p class="mb-0 text-muted">لا متطلبات سابقة — المرحلة الأولى.</p>`}
      </div>
    </div>
    <div class="card mb-3">
      <div class="card-body">
        <h5><i class="bi bi-list-check"></i> مؤشرات النجاح</h5>
        <ul class="mb-0">
          ${phase.kpis.map(k => `<li>${App.escapeHtml(k)}</li>`).join("")}
        </ul>
      </div>
    </div>
    <div class="card">
      <div class="card-body">
        <h5><i class="bi bi-box-arrow-right"></i> المخرجات المتوقعة</h5>
        <ul class="mb-0">
          ${phase.outputs.map(o => `<li>${App.escapeHtml(o)}</li>`).join("")}
        </ul>
      </div>
    </div>
  `;
}

function renderConcepts(phase) {
  document.getElementById("tab-concepts").innerHTML = `
    <div class="card">
      <div class="card-body">
        <h5 class="mb-3">المفاهيم والمصطلحات</h5>
        ${phase.concepts.map(c => `
          <div class="mb-3 pb-3 border-bottom">
            <h6 class="text-primary mb-1">${App.escapeHtml(c.name)}</h6>
            <p class="mb-0">${App.escapeHtml(c.desc)}</p>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

function renderApplication(phase) {
  document.getElementById("tab-application").innerHTML = `
    <div class="card mb-3">
      <div class="card-body">
        <h5><i class="bi bi-tools"></i> الأدوات والموارد</h5>
        <ul class="mb-0">
          ${phase.tools.map(t => `
            <li class="mb-2">
              ${t.url ? `<a href="${t.url}" target="_blank" rel="noopener">${App.escapeHtml(t.name)}</a>`
                      : `<strong>${App.escapeHtml(t.name)}</strong>`}
              — <span class="text-muted">${App.escapeHtml(t.desc)}</span>
            </li>
          `).join("")}
        </ul>
      </div>
    </div>

    <div class="card mb-3">
      <div class="card-body">
        <h5><i class="bi bi-lightbulb"></i> التوصيات العملية</h5>
        <ul class="mb-0">
          ${phase.recommendations.map(r => `<li>${App.escapeHtml(r)}</li>`).join("")}
        </ul>
      </div>
    </div>

    <div class="card mb-3">
      <div class="card-body">
        <h5><i class="bi bi-list-ol"></i> خطوات العمل</h5>
        <ol class="mb-0">
          ${phase.steps.map(s => `
            <li class="mb-2">
              <strong>${App.escapeHtml(s.title)}</strong>
              <br><span class="text-muted small">${App.escapeHtml(s.detail)}</span>
            </li>
          `).join("")}
        </ol>
      </div>
    </div>

    ${phase.examples.length ? `
      <div class="card mb-3">
        <div class="card-body">
          <h5><i class="bi bi-star"></i> أمثلة تطبيقية</h5>
          ${phase.examples.map(ex => `
            <div class="callout callout-info">
              <strong>${App.escapeHtml(ex.title)}</strong>
              <p class="mb-0 mt-1">${App.escapeHtml(ex.detail)}</p>
            </div>
          `).join("")}
        </div>
      </div>
    ` : ""}

    <div class="card">
      <div class="card-body">
        <h5><i class="bi bi-exclamation-triangle"></i> الأخطاء الشائعة وحلولها</h5>
        ${phase.commonMistakes.map(m => `
          <div class="mb-3 pb-3 border-bottom">
            <p class="mb-1">
              <span class="badge bg-danger">خطأ</span>
              ${App.escapeHtml(m.mistake)}
            </p>
            <p class="mb-0">
              <span class="badge bg-success">حل</span>
              ${App.escapeHtml(m.fix)}
            </p>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

function renderPaths(phase) {
  const paths = phase.learningPaths;
  const entries = [
    { key: "quick", badge: "success", icon: "lightning-charge" },
    { key: "deep", badge: "primary", icon: "book" },
    { key: "practical", badge: "warning", icon: "wrench-adjustable" }
  ];

  const chosen = Progress.getChosenPath(PHASE_ID);

  document.getElementById("tab-paths").innerHTML = `
    <div class="row g-3">
      ${entries.map(({ key, badge, icon }) => {
        const p = paths[key];
        if (!p || !p.title) return "";
        return `
          <div class="col-md-4">
            <div class="card h-100 ${chosen === key ? 'border-primary border-2' : ''}">
              <div class="card-body">
                <h5>
                  <i class="bi bi-${icon} text-${badge}"></i>
                  ${App.escapeHtml(p.title)}
                </h5>
                <p class="text-muted small mb-2">
                  <i class="bi bi-clock"></i> ${App.escapeHtml(p.duration)}
                </p>
                <p class="small mb-3">${App.escapeHtml(p.focus || "")}</p>
                <ul class="small mb-3">
                  ${(p.content || []).map(c => `<li>${App.escapeHtml(c)}</li>`).join("")}
                </ul>
                <div class="mb-2">
                  <strong class="small">المخرجات:</strong>
                  <ul class="small mb-0">
                    ${(p.deliverables || []).map(d => `<li>${App.escapeHtml(d)}</li>`).join("")}
                  </ul>
                </div>
                <button class="btn btn-sm btn-${badge} w-100"
                        onclick="Progress.setChosenPath('${PHASE_ID}','${key}');location.reload();">
                  ${chosen === key ? '✓ اخترت هذا المسار' : 'اختر هذا المسار'}
                </button>
              </div>
            </div>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

function renderContribution(phase) {
  document.getElementById("tab-contribution").innerHTML = `
    <div class="card">
      <div class="card-body">
        <h5><i class="bi bi-diagram-3"></i> مساهمة المرحلة في المشروع العام</h5>
        <p>${App.escapeHtml(phase.contribution)}</p>
      </div>
    </div>
  `;
}
</script>
</body>
</html>
__EOF__
echo "  ✓ pages/phase-00.html"

# ============================================================
# css/style.css
# ============================================================
cat > css/style.css << '__EOF__'
/* ============================================================
   style.css — تصميم المنصة (RTL + Dark mode)
   Bootstrap 5.3 RTL يُحمَّل عبر CDN قبل هذا الملف
   ============================================================ */

:root {
  --font-arabic: "IBM Plex Sans Arabic", "Cairo", "Tajawal",
                 "Segoe UI", Tahoma, sans-serif;
  --bg: #f8fafc;
  --surface: #ffffff;
  --surface-alt: #f1f5f9;
  --text: #0f172a;
  --text-muted: #64748b;
  --border: #e2e8f0;
  --accent: #2563eb;
  --accent-hover: #1d4ed8;
  --success: #16a34a;
  --warning: #d97706;
  --danger: #dc2626;
  --sidebar-width: 280px;
}

[data-theme="dark"] {
  --bg: #0f172a;
  --surface: #1e293b;
  --surface-alt: #334155;
  --text: #f1f5f9;
  --text-muted: #94a3b8;
  --border: #334155;
  --accent: #60a5fa;
  --accent-hover: #3b82f6;
}

body {
  font-family: var(--font-arabic);
  line-height: 1.8;
  letter-spacing: 0;
  background: var(--bg);
  color: var(--text);
  min-height: 100vh;
}

/* -------- Navbar -------- */
.navbar-brand {
  font-weight: 700;
  letter-spacing: 0;
}

/* -------- Sidebar -------- */
.sidebar {
  width: var(--sidebar-width);
  background: var(--surface);
  border-left: 1px solid var(--border);
  min-height: calc(100vh - 56px);
  padding: 1rem 0;
  overflow-y: auto;
}

.sidebar .list-group-item {
  border: none;
  border-radius: 0;
  background: transparent;
  color: var(--text);
  padding: 0.6rem 1rem;
}

.sidebar .list-group-item:hover {
  background: var(--surface-alt);
}

.sidebar .list-group-item.active {
  background: var(--accent);
  color: #fff;
  border-color: transparent;
}

/* -------- Main -------- */
.main-content {
  flex: 1;
  padding: 1.5rem 2rem;
  max-width: calc(100% - var(--sidebar-width));
}

/* -------- Cards -------- */
.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
}

.card-title {
  color: var(--text);
  font-weight: 600;
}

/* -------- Hero -------- */
.hero {
  background: linear-gradient(135deg, var(--accent), var(--accent-hover));
  color: #fff;
  border-radius: 16px;
  padding: 2.5rem 2rem;
  margin-bottom: 2rem;
}

.hero h1 {
  font-weight: 700;
  line-height: 1.4;
}

.hero p {
  opacity: 0.95;
  margin-bottom: 0;
}

/* -------- Phase card -------- */
.phase-card {
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}

.phase-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.08);
}

.phase-card .phase-number {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: var(--accent);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1.25rem;
}

/* -------- Status badges -------- */
.status-mastered { color: var(--success); }
.status-in_progress { color: var(--warning); }
.status-not_started { color: var(--text-muted); }

/* -------- Tabs -------- */
.nav-tabs .nav-link {
  color: var(--text-muted);
  font-weight: 500;
  border: none;
  border-bottom: 3px solid transparent;
}

.nav-tabs .nav-link.active {
  color: var(--accent);
  border-bottom-color: var(--accent);
  background: transparent;
}

/* -------- Quiz -------- */
.form-check-label {
  cursor: pointer;
  padding: 0.5rem 0.75rem;
  border-radius: 8px;
  transition: background 0.15s;
}

.form-check-input:checked + .form-check-label {
  background: rgba(37, 99, 235, 0.08);
}

/* -------- Sections -------- */
.section-anchor {
  scroll-margin-top: 80px;
}

/* -------- Tables -------- */
.table {
  color: var(--text);
}

.table code {
  color: var(--accent);
}

/* -------- Callouts -------- */
.callout {
  padding: 1rem 1.25rem;
  border-radius: 8px;
  margin: 1rem 0;
  border-right: 4px solid;
}

.callout-info {
  background: rgba(37, 99, 235, 0.08);
  border-color: var(--accent);
}

.callout-warning {
  background: rgba(217, 119, 6, 0.08);
  border-color: var(--warning);
}

.callout-success {
  background: rgba(22, 163, 74, 0.08);
  border-color: var(--success);
}

/* -------- Buttons -------- */
.btn-primary {
  background: var(--accent);
  border-color: var(--accent);
}

.btn-primary:hover {
  background: var(--accent-hover);
  border-color: var(--accent-hover);
}

/* -------- Responsive -------- */
@media (max-width: 991.98px) {
  .sidebar {
    width: 100%;
    min-height: auto;
    border-left: none;
    border-bottom: 1px solid var(--border);
  }
  .main-content {
    max-width: 100%;
    padding: 1rem;
  }
}

/* -------- RTL numerals in LTR context -------- */
.num-ltr {
  direction: ltr;
  display: inline-block;
  font-family: monospace;
  unicode-bidi: embed;
}

/* -------- Focus -------- */
:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

/* -------- Print -------- */
@media print {
  .sidebar, .navbar, .btn, .no-print {
    display: none !important;
  }
  .main-content {
    max-width: 100%;
    padding: 0;
  }
  body {
    background: #fff;
    color: #000;
  }
}
__EOF__
echo "  ✓ css/style.css"

# ============================================================
# js/data.js
# ============================================================
cat > js/data.js << '__EOF__'
/* ============================================================
   بيانات المنصة المركزية
   الإصدار 1.0 — المرحلة 0 مكتملة، بقية المراحل stubs
   البنية قابلة للانتقال إلى قاعدة بيانات: كل مفتاح مستقل
   ============================================================ */

const BOOK_DATA = {
  meta: {
    title: "منصة الذكاء الاصطناعي الهندسية والفقه المالكي",
    subtitle: "موسوعة تنفيذية من المعمارية إلى الإنتاج",
    version: "1.0",
    date: "2026",
    totalPhases: 14,
    totalChapters: 28
  },

  project: {
    vision: "منظومة واحدة تجمع ثلاثة أهداف: (1) أكاديمية تعلّم Data/AI/LLM Engineering من الصفر إلى الإنتاج، (2) مختبر حقيقي لتدريب النماذج وتقييمها ونشرها، (3) منظومة فقه مالكي تبني قاعدة معرفة مترابطة وتحلل المسائل وتقيّم الملكة الفقهية وتُبقي القرار الشرعي بيد الإنسان.",
    principle: "Databricks مرجع معماري أول، وليست منصة تشغيل وحيدة. نفصل ما يُدرَّس عن ما يُشغَّل، ونمنع الارتباط بمزوّد واحد. هذا هو ADR-001.",
    goals: [
      { key: "academy", title: "أكاديمية AI Engineering", desc: "Data Engineering + AI Engineering + LLM Engineering من الصفر إلى الإنتاج" },
      { key: "lab", title: "مختبر تدريب النماذج", desc: "تدريب QLoRA/IRT وتقييم RAGAS وتتبع MLflow ونشر عبر API" },
      { key: "fiqh", title: "منظومة الفقه المالكي", desc: "رسم بياني ثلاثي الطبقات + محرك استدلال بعشر خطوات + Rubrics سبعة أبعاد" }
    ]
  },

  skillLevels: [
    { key: "beginner", name: "مبتدئ", min: 0, max: 24, color: "secondary" },
    { key: "intermediate", name: "متوسط", min: 24, max: 36, color: "info" },
    { key: "advanced", name: "متقدم", min: 36, max: 48, color: "warning" },
    { key: "master", name: "متقن", min: 48, max: 60, color: "success" }
  ],

  phases: [
    {
      id: "phase-00",
      number: 0,
      title: "Databricks كمرجع معماري",
      subtitle: "دراسة قبل أي تصميم",
      icon: "bi-hdd-stack",
      status: "available",
      prerequisites: [],
      duration: { quick: "5 أيام", deep: "4 أسابيع", practical: "أسبوعان" },
      quizTotalScore: 60,
      quizPassScore: 36,

      overview: {
        what: "دراسة تقنية معمارية لمنصة Databricks: Control Plane / Compute Plane، و17 مكوّنًا، وعلاقاتها، وكيف تُستفاد في التدريب والتقييم والنشر.",
        why: "لا يُبدأ بتصميم الواجهة ولا بمعمارية مستقلة قبل دراسة Databricks. الدراسة تُنتج ستة قرارات (ADRs 001–006) تحكم المشروع كله.",
        relation: "هذه المرحلة صفر: مخرجها قرارات لا كود. تُستفاد مباشرة في المرحلة 1 (اختيار المكوّنات المفتوحة)، والمرحلة 7 (طبقة الفقه)، والمرحلة 8 (الامتناع)، والمرحلة 12 (الأمن)."
      },

      concepts: [
        { name: "Control Plane", desc: "خدمات خلفية تديرها Databricks: واجهة ويب، هوية، جدولة، بيانات وصفية للمساحة." },
        { name: "Compute Plane", desc: "معالجة فعلية (Spark executors، محركات SQL) في حسابك أو Serverless تديره Databricks." },
        { name: "Lakehouse", desc: "معمارية تجمع مزايا Data Warehouse وData Lake: Delta Lake + Spark + Unity Catalog." },
        { name: "Delta Lake", desc: "طبقة تخزين ACID بصلاحيات فرض/تطور المخطط وTime Travel." },
        { name: "Unity Catalog", desc: "حوكمة موحّدة: صلاحيات، Lineage، تدقيق، كتالوج بثلاثة مستويات (Metastore → Catalog → Schema)." },
        { name: "MLflow", desc: "تتبع التجارب، تسجيل النماذج، نشرها. النماذج المُسجَّلة تصبح أصولاً بحوكمة Unity Catalog." },
        { name: "Model Serving", desc: "REST API مُدار للنماذج، Serverless مع توسّع تلقائي، محكوم عبر Unity AI Gateway." },
        { name: "AI Search", desc: "استرجاع متجهي مُدار لطبقة RAG/الوكلاء." },
        { name: "Mosaic AI", desc: "مجموعة قدرات GenAI: Pre-training، Fine-tuning، RAG، Agents داخل Lakehouse دون إخراج البيانات." },
        { name: "Unity AI Gateway", desc: "طبقة تحكم لحركة LLM/Agent/MCP: Guardrails، حدود المعدل، تتبع التكلفة." },
        { name: "Lakeflow Jobs/Pipelines", desc: "تنسيق خطوط الأنابيب الدفعية والتدفقية (كانت Workflows وDLT)." },
        { name: "DBU", desc: "Databricks Unit: وحدة التسعير ثنائية الطبقة (DBUs + تكلفة السحابة التحتية)." }
      ],

      tools: [
        { name: "وثائق Databricks الرسمية", desc: "المصدر الأول للدراسة", url: "https://docs.databricks.com/" },
        { name: "حاسبة التسعير", desc: "تقدير DBUs + السحابة", url: "https://www.databricks.com/product/pricing" },
        { name: "MLflow OSS", desc: "البديل المفتوح لتتبع التجارب", url: "https://mlflow.org/" },
        { name: "Delta Lake OSS", desc: "طبقة التخزين المفتوحة", url: "https://delta.io/" },
        { name: "Apache Iceberg", desc: "بديل تخزين محايد للمزوّد", url: "https://iceberg.apache.org/" },
        { name: "Apache Gravitino", desc: "كتالوج بيانات مفتوح", url: "https://gravitino.apache.org/" },
        { name: "pgvector", desc: "بديل AI Search مفتوح على PostgreSQL", url: "https://github.com/pgvector/pgvector" },
        { name: "Milvus", desc: "بديل Vector DB للتوسع", url: "https://milvus.io/" },
        { name: "vLLM / TGI", desc: "بديل Model Serving للاستدلال عالي الأداء", url: "https://docs.vllm.ai/" }
      ],

      recommendations: [
        "لا تبدأ بالواجهة. ابدأ بدراسة المكوّنات ومقارنة البدائل.",
        "اكتب ADR لكل قرار (السياق، الخيارات، القرار، النتائج).",
        "قدّر التكلفة قبل التجربة: DBUs + تكلفة السحابة + وقت المهندس.",
        "حدّد ما تُدرّسه وما تُشغّله: Databricks للتعليم والمختبرات المتقدمة، والمفتوح للتشغيل اليومي.",
        "لا تجعل Databricks شرطاً لتشغيل المنصة؛ اجعلها مرجعاً تعليمياً.",
        "اعتبر الحوكمة نسيجاً عبر الطبقات لا طبقة منفصلة."
      ],

      steps: [
        { n: 1, title: "قراءة وثائق Databricks الرسمية", detail: "المعمارية، Unity Catalog، MLflow، Model Serving، AI Search" },
        { n: 2, title: "رسم خريطة المكوّنات والعلاقات", detail: "مخطط معماري يوضّح من يقرأ/يكتب في من" },
        { n: 3, title: "مقارنة كل مكوّن ببديل مفتوح", detail: "Iceberg, Gravitino/Polaris, MLflow OSS, vLLM, pgvector/Milvus" },
        { n: 4, title: "تقدير التكلفة لثلاثة سيناريوهات", detail: "فردي/صفّي/إنتاج" },
        { n: 5, title: "كتابة ADRs 001–006", detail: "قرارات موثقة: ما نستخدمه/نحاكيه/نطوّره/نستبدله/لا نحتاجه" },
        { n: 6, title: "تحديد حدود الطبقات الثلاث", detail: "Databricks مرجع + Open Lakehouse تشغيل + Fiqh Layer ابتكار" }
      ],

      examples: [
        { title: "Reference Architecture لـDatabricks", detail: "مسارات: Source، Ingest، Transform، Query/Process، Serve، Analysis، Storage، مع Unity Catalog كنقطة حوكمة واحدة." },
        { title: "حساب تكلفة تقديري", detail: "SQL Serverless ~$0.70/DBU؛ Jobs ~$0.15/DBU؛ Serving ~$0.07–$0.95/DBU؛ مختبر فردي 10–30 DBU/ساعة ≈ $50–$150 شهرياً قبل السحابة. [متوقع — لم يُقس]" }
      ],

      commonMistakes: [
        { mistake: "تصميم الواجهة قبل المعمارية", fix: "ابدأ بالدراسة وADRs ثم المعمارية ثم الواجهة" },
        { mistake: "افتراض أن Databricks = الحل الوحيد", fix: "قارن البدائل وحدد ما يُدرَّس/يُشغَّل" },
        { mistake: "تجاهل التكلفة", fix: "احسب DBUs + السحابة + الوقت" },
        { mistake: "خلط RAG وFine-tuning وPretraining", fix: "افصل المفاهيم في التصميم والتعليم" },
        { mistake: "اعتبار Unity Catalog طبقة منفصلة", fix: "الحوكمة نسيج عبر التخزين والحوسبة والنماذج" }
      ],

      kpis: [
        "وجود 6 ADRs مكتوبة",
        "جدول مقارنة لكل مكوّن ببديل مفتوح",
        "تقدير تكلفة لثلاثة سيناريوهات",
        "وثيقة حدود الطبقات الثلاث",
        "قرار صريح 'ما لا نحتاجه في البداية'"
      ],

      outputs: [
        "تقرير معماري (15–20 صفحة)",
        "ADRs 001–006",
        "جدول مقارنة المكوّنات",
        "تقدير تكلفة 3 سيناريوهات",
        "مخطط الطبقات الثلاث"
      ],

      contribution: "المرحلة تُنتج المرجعية المعمارية وADRs 001–006 والوعي بالتكلفة وحدود الطبقات. تُستفاد مباشرة في المرحلة 1 (اختيار المكوّنات)، والمرحلة 7 (طبقة الفقه)، والمرحلة 8 (الامتناع)، والمرحلة 12 (الأمن). القيمة: منع Lock-in، خفض التكلفة التعليمية، وضوح الحدود بين التعليم والتشغيل.",

      learningPaths: {
        quick: {
          title: "المسار السريع",
          duration: "5 أيام",
          focus: "أهم 20% التي تحقق أكبر فائدة",
          content: [
            "يوم 1: وثائق Databricks (نظرة عامة على Lakehouse وUnity Catalog)",
            "يوم 2: MLflow وModel Serving (نظرة عملية)",
            "يوم 3: جدول مقارنة 5 مكوّنات ببدائل مفتوحة",
            "يوم 4: ADRs 001–006",
            "يوم 5: مراجعة + الاختبار"
          ],
          deliverables: ["مذكرة قرار من 3 صفحات", "جدول مقارنة", "اجتياز الاختبار ≥36/60"]
        },
        deep: {
          title: "المسار المتعمق",
          duration: "4 أسابيع",
          focus: "دراسة شاملة ومنهجية",
          content: [
            "أسبوع 1: Lakehouse Architecture + Spark + Delta Lake",
            "أسبوع 2: Unity Catalog + Governance + Lineage + AI Gateway",
            "أسبوع 3: MLflow + Model Serving + AI Search + Mosaic AI",
            "أسبوع 4: مقارنة بدائل + تكلفة + كتابة ADRs"
          ],
          deliverables: ["تقرير معماري 15–20 صفحة", "ADRs 001–006", "تقدير تكلفة 3 سيناريوهات", "اختبار ≥48/60"]
        },
        practical: {
          title: "المسار العملي",
          duration: "أسبوعان",
          focus: "التعلم من خلال التنفيذ",
          content: [
            "أسبوع 1: حساب Databricks Community + Cluster + Delta table + MLflow experiment",
            "أسبوع 2: Model Serving endpoint + تقرير تكلفة فعلي + مقارنة ببدائل"
          ],
          deliverables: ["عرض توضيحي (Demo)", "تقرير تكلفة فعلي", "مقارنة عملية مع البدائل"]
        }
      },

      quiz: [
        { id: 1, type: "mcq", question: "ما الفرق بين Control Plane وCompute Plane؟", points: 2, options: ["Control Plane يشغّل الخدمات، Compute Plane يخزّن البيانات", "Control Plane تديره Databricks (واجهة، هوية، جدولة)، Compute Plane معالجة فعلية (Spark، SQL) في حسابك أو Serverless", "Control Plane للبيانات، Compute Plane للنماذج", "لا فرق، مصطلحان مترادفان"], correctIndex: 1, explanation: "Control Plane يشمل الواجهة، الهوية، الجدولة، البيانات الوصفية للمساحة. Compute Plane يشمل المعالجة الفعلية. الفصل يسمح بالاستخدام التعليمي الآمن." },
        { id: 2, type: "mcq", question: "اشرح علاقة Spark بـDelta Lake:", points: 2, options: ["Spark يخزّن، Delta يعالج", "Spark يقرأ/يكتب، Delta تضيف ACID وTime Travel وSchema Evolution فوق Object Storage", "Delta بديل كامل لـSpark", "لا علاقة بينهما"], correctIndex: 1, explanation: "Spark محرك معالجة موزّع؛ Delta طبقة تخزين ACID. Delta تبني فوق Object Storage وتضيف خصائص تشبه قواعد البيانات." },
        { id: 3, type: "mcq", question: "ما وظيفة Unity Catalog؟", points: 2, options: ["استرجاع متجهي فقط", "حوكمة موحّدة: صلاحيات، Lineage، تدقيق، كتالوج بثلاثة مستويات", "تخزين Delta فقط", "نشر النماذج كـREST API"], correctIndex: 1, explanation: "Unity Catalog هي طبقة الحوكمة الموحّدة. مستوياتها: Metastore → Catalog → Schema. تشمل الصلاحيات والـLineage والتدقيق." },
        { id: 4, type: "mcq", question: "كيف يسجّل MLflow النماذج داخل Unity Catalog؟", points: 2, options: ["يخزّنها في مجلد منفصل", "Models in UC: تسجيل النموذج كأصل مُدار بحوكمة وصلاحيات", "يرسلها إلى S3 فقط", "لا يسجّل نماذج"], correctIndex: 1, explanation: "النماذج تُسجَّل كأصول في Unity Catalog، فتُطبق عليها الصلاحيات والـLineage نفسهما المطبقين على الجداول." },
        { id: 5, type: "mcq", question: "ما الفرق بين Model Serving وAI Search؟", points: 3, options: ["الأول للنماذج، الثاني للجداول", "الأول ينشر نموذجاً كـREST API؛ الثاني استرجاع متجهي مُدار", "الأول للتدريب، الثاني للتقييم", "لا فرق"], correctIndex: 1, explanation: "Model Serving: REST API مُدار للنماذج مع توسّع تلقائي. AI Search: استرجاع متجهي مُدار، يُستخدم كطبقة استرجاع في RAG/الوكلاء." },
        { id: 6, type: "mcq", question: "لماذا لا يكفي RAG المسطّح للفقه؟", points: 3, options: ["لأنه بطيء", "لأنه لا يميّز المتن/الشرح/الحاشية ولا المعتمد/المشهور؛ يحتاج KG دلالي", "لأنه لا يدعم العربية", "لأنه لا يعمل مع Databricks"], correctIndex: 1, explanation: "RAG المسطّح يفتقد التراتب المعرفي الفقهي. المطلوب KG يربط الكتاب بالباب بالمسألة بالحكم بالدليل بالأصل بالقاعدة، ويميّز المعتمد من المشهور." },
        { id: 7, type: "mcq", question: "ما مضمون ADR-001؟", points: 2, options: ["Databricks = الحل الوحيد", "Databricks مرجع تعليمي لا منصة تشغيل وحيدة؛ منع Vendor Lock-in", "التخلي عن Databricks", "استخدام AWS فقط"], correctIndex: 1, explanation: "ADR-001: نفصل ما يُدرَّس عن ما يُشغَّل. Databricks مرجع معماري أول، وليست المنصة الوحيدة. هذا يمنع Lock-in ويخفض التكلفة التعليمية." },
        { id: 8, type: "mcq", question: "لماذا MLflow OSS كطبقة تتبع موحدة؟", points: 3, options: ["لأنه مجاني فقط", "لأنه معيار صناعي مفتوح يعمل على أي منصة؛ يربط التجارب عبر الطبقتين", "لأنه بديل Unity Catalog", "لأنه أسرع من MLflow المُدار"], correctIndex: 1, explanation: "MLflow OSS معيار صناعي مفتوح، يعمل أينما شُغّل التدريب (Databricks أو مفتوح). هذا يحقق استمرارية التتبع بين الطبقتين." },
        { id: 9, type: "mcq", question: "لماذا Iceberg/Delta OSS في التشغيل اليومي؟", points: 3, options: ["لأن Databricks لا تدعمها", "مرونة المزوّد وتكلفة أقل؛ Delta يبقى مرجعاً تعليمياً", "لأنها أسرع من Delta المُدارة", "لأنها أرخص فقط"], correctIndex: 1, explanation: "Iceberg محايد للمزوّد؛ Delta OSS مفتوح. التشغيل اليومي بهما يخفّض التكلفة ويسمح بالانتقال دون احتكاك. Delta المُدارة تبقى مرجعاً تعليمياً." },
        { id: 10, type: "mcq", question: "ما مخاطر Vendor Lock-in؟", points: 3, options: ["زيادة السرعة فقط", "احتكاك نقل البيانات/النماذج + تكلفة خروج + اعتماد على تسعير مزوّد واحد", "لا مخاطر", "تخفيض التكلفة"], correctIndex: 1, explanation: "Lock-in يعني صعوبة نقل البيانات والنماذج إلى مزوّد آخر، واعتماداً على تسعير مزوّد واحد، وارتفاع تكلفة الخروج." },
        { id: 11, type: "mcq", question: "قدّر تكلفة مختبر تدريب صغير شهرياً (تقديرياً):", points: 4, options: ["$5–$10", "$50–$150 قبل تكلفة السحابة", "$500–$1000", "أكثر من $5000"], correctIndex: 1, explanation: "10–30 DBU/ساعة × ساعات × سعر DBU + سحابة. التقدير: $50–$150 شهرياً قبل تكلفة السحابة. [متوقع — لم يُقس]" },
        { id: 12, type: "mcq", question: "ما بدائل Unity Catalog المفتوحة؟", points: 2, options: ["Presto وTrino", "Gravitino، Polaris، Lakekeeper، UC OSS", "Kafka وRabbitMQ", "Airflow وPrefect"], correctIndex: 1, explanation: "البدائل المفتوحة للكتالوج: Gravitino، Polaris، Lakekeeper، Unity Catalog OSS. كلها تتطلب جهد تشغيل أعلى من UC المُدار." },
        { id: 13, type: "mcq", question: "ما بدائل Model Serving؟", points: 2, options: ["Spark وFlink", "FastAPI + vLLM/TGI + KServe", "Kafka وRedis", "MLflow فقط"], correctIndex: 1, explanation: "البديل المفتوح: FastAPI/vLLM/TGI/KServe. تحكّم كامل لكنك تدير autoscaling وcold start بنفسك." },
        { id: 14, type: "mcq", question: "ما بدائل AI Search؟", points: 2, options: ["MySQL وOracle", "pgvector، Milvus، Qdrant، Weaviate", "S3 وGCS", "Elasticsearch فقط"], correctIndex: 1, explanation: "بدائل Vector Search: pgvector (على PostgreSQL)، Milvus، Qdrant، Weaviate. pgvector يندمج مع SQL JOINs والفلاتر." },
        { id: 15, type: "mcq", question: "متى تستخدم Databricks فعلياً؟", points: 4, options: ["دائماً", "عند توفر ميزانية/حساب لمختبر متقدم أو مشروع تخرج؛ لا كشرط تشغيل يومي", "أبداً", "فقط عند الحاجة إلى Vector Search"], correctIndex: 1, explanation: "Databricks للمختبرات المتقدمة ومشاريع التخرج عند توفر الميزانية. التشغيل اليومي على الطبقة المفتوحة." },
        { id: 16, type: "mcq", question: "كيف تربط Databricks بمنظومة الفقه؟", points: 4, options: ["Databricks تحل محل محرك الاستدلال", "تستضيف البيانات والحوكمة والتدريب داخل Lakehouse؛ طبقة الفقه تُبنى فوقها", "لا علاقة", "Databricks للواجهة فقط"], correctIndex: 1, explanation: "Databricks تستضيف البيانات والحوكمة والتدريب (دون إخراج البيانات). طبقة الفقه (KG + محرك الاستدلال + Rubrics) تُبنى فوقها كابتكار أصلي." },
        { id: 17, type: "mcq", question: "ما الذي يُحاكى تعليمياً ولا يُشترى؟", points: 3, options: ["Spark وDelta", "Lakeflow/DLT وCluster Policies وأنماط الحوكمة", "MLflow", "Unity Catalog"], correctIndex: 1, explanation: "Lakeflow/DLT وCluster Policies وأنماط الحوكمة تُحاكى تعليمياً بأدوات مفتوحة، دون شراء Databricks." },
        { id: 18, type: "mcq", question: "ما الذي يُطوَّر مستقلاً (ابتكار أصلي)؟", points: 3, options: ["Spark وDelta", "Fiqh KG، محرك الاستدلال، Rubrics، طبقة الامتناع", "Unity Catalog", "Model Serving"], correctIndex: 1, explanation: "الابتكار الأصلي: Fiqh Knowledge Graph، محرك الاستدلال بعشر خطوات، Rubrics السبعة، طبقة الامتناع ودرجة اليقين." },
        { id: 19, type: "mcq", question: "كيف تقيس نجاح الدراسة؟", points: 3, options: ["بعدد الصفحات المقروءة", "6 ADRs + جدول مقارنة + تقدير تكلفة + وثيقة حدود + قرار 'ما لا نحتاجه'", "بعدد المكوّنات فقط", "بسرعة القراءة"], correctIndex: 1, explanation: "مخرجات الدراسة قرارات ومواثيق: ADRs، جدول مقارنة، تقدير تكلفة، وثيقة حدود، قرار صريح بما لا نحتاجه." },
        { id: 20, type: "mcq", question: "ما الخطوة التالية بعد الدراسة؟", points: 2, options: ["تصميم الواجهة", "المرحلة 1: Open Lakehouse Foundation وفق ADRs 007–010", "الانتقال إلى النشر", "بناء النماذج"], correctIndex: 1, explanation: "بعد الدراسة والـADRs 001–006، تبدأ المرحلة 1: Open Lakehouse Foundation (Docker/Spark/Delta/UC OSS/MLflow) وفق ADRs 007–010." }
      ],

      tasks: [
        { id: "t0-1", title: "قراءة وثائق Databricks الرسمية", desc: "المعمارية، Unity Catalog، MLflow، Model Serving، AI Search", steps: ["زيارة docs.databricks.com", "قراءة Overview لكل قسم", "تدوين ملاحظات مقارنة"], output: "ملاحظات مقارنة" },
        { id: "t0-2", title: "كتابة ADRs 001–006", desc: "قرارات موثقة بصيغة السياق/الخيارات/القرار/النتائج", steps: ["إنشاء ملف markdown", "كتابة 6 ADRs", "مراجعة الاتساق"], output: "6 ADRs مكتوبة" },
        { id: "t0-3", title: "جدول مقارنة 5 مكوّنات", desc: "مقارنة Databricks ببدائل مفتوحة", steps: ["اختيار 5 مكوّنات", "البحث عن بديل مفتوح", "جدول مقارنة"], output: "جدول مقارنة" },
        { id: "t0-4", title: "تقدير تكلفة 3 سيناريوهات", desc: "فردي / صفّي / إنتاج", steps: ["حساب DBUs", "تقدير السحابة", "حساب الإجمالي"], output: "جدول تكلفة" },
        { id: "t0-5", title: "وثيقة حدود الطبقات", desc: "ما نستخدمه/نحاكيه/نطوّره/نستبدله/لا نحتاجه", steps: ["تصنيف المكوّنات", "كتابة الوثيقة", "مراجعة"], output: "وثيقة حدود" }
      ]
    },

    /* ---------- المراحل 1–13: stubs (تُملأ في الدفعات التالية) ---------- */
    { id: "phase-01", number: 1, title: "Open Lakehouse Foundation", subtitle: "البنية التحتية الدنيا", icon: "bi-diagram-3", status: "pending", prerequisites: ["phase-00"], duration: { quick: "—", deep: "—", practical: "—" }, quizTotalScore: 60, quizPassScore: 36, overview: { what: "Docker Compose: PostgreSQL/pgvector، MinIO، Spark 4.x، Delta، Unity Catalog OSS، MLflow، FastAPI skeleton، Bronze→Silver.", why: "بناء التشغيل اليومي منخفض التكلفة.", relation: "تلي المرحلة 0 وتُهيّئ للمرحلة 2 (البيانات)." }, concepts: [], tools: [], recommendations: [], steps: [], examples: [], commonMistakes: [], kpis: [], outputs: [], contribution: "", learningPaths: { quick: {}, deep: {}, practical: {} }, quiz: [], tasks: [] },
    { id: "phase-02", number: 2, title: "Fiqh Data Model & Graph", subtitle: "نموذج بيانات دلالي ورسم بياني", icon: "bi-graph-up", status: "pending", prerequisites: ["phase-01"], duration: { quick: "—", deep: "—", practical: "—" }, quizTotalScore: 60, quizPassScore: 36, overview: { what: "8 جداول علائقية + kg_nodes/kg_edges، تحميل مسألة 'فرائض الوضوء'، API.", why: "أساس كل ما يليه في منظومة الفقه.", relation: "تلي المرحلة 1 وتُهيّئ للمرحلة 3 (RAG) والمرحلة 7 (شروح)." }, concepts: [], tools: [], recommendations: [], steps: [], examples: [], commonMistakes: [], kpis: [], outputs: [], contribution: "", learningPaths: { quick: {}, deep: {}, practical: {} }, quiz: [], tasks: [] },
    { id: "phase-03", number: 3, title: "RAG + Graph Retrieval", subtitle: "استرجاع هجين BM25 + متجهات + RRF", icon: "bi-search", status: "pending", prerequisites: ["phase-02"], duration: { quick: "—", deep: "—", practical: "—" }, quizTotalScore: 60, quizPassScore: 36, overview: { what: "ParadeDB، bge-m3، RRF k=60، Parent-Child، تطبيع عربي، HNSW، توسيع رسم بياني.", why: "استرجاع دلالي + لفظي + توسيع عبر KG.", relation: "تلي المرحلة 2 وتُهيّئ للمرحلة 5 (RAG→LLM)." }, concepts: [], tools: [], recommendations: [], steps: [], examples: [], commonMistakes: [], kpis: [], outputs: [], contribution: "", learningPaths: { quick: {}, deep: {}, practical: {} }, quiz: [], tasks: [] },
    { id: "phase-04", number: 4, title: "LLM Lab (QLoRA)", subtitle: "أول تدريب فعلي", icon: "bi-cpu", status: "pending", prerequisites: ["phase-03"], duration: { quick: "—", deep: "—", practical: "—" }, quizTotalScore: 60, quizPassScore: 36, overview: { what: "Jais-2-8B-Chat، NF4، LoRA all-linear r=16/α=32، SFTTrainer، MLflow، فصل issue_id.", why: "إتقان الدورة الهندسية كاملة قبل توسيع البيانات.", relation: "تلي المرحلة 3 وتُهيّئ للمرحلة 5." }, concepts: [], tools: [], recommendations: [], steps: [], examples: [], commonMistakes: [], kpis: [], outputs: [], contribution: "", learningPaths: { quick: {}, deep: {}, practical: {} }, quiz: [], tasks: [] },
    { id: "phase-05", number: 5, title: "توسيع Dataset + RAG→LLM", subtitle: "تقارير RAGAS موثقة", icon: "bi-database-add", status: "pending", prerequisites: ["phase-04"], duration: { quick: "—", deep: "—", practical: "—" }, quizTotalScore: 60, quizPassScore: 36, overview: { what: "دمج مصادر مفتوحة، RAGAS، Citation Accuracy، Abstention.", why: "قياس Faithfulness وContext Recall وCitations.", relation: "تلي المرحلة 4 وتُهيّئ للمرحلة 6." }, concepts: [], tools: [], recommendations: [], steps: [], examples: [], commonMistakes: [], kpis: [], outputs: [], contribution: "", learningPaths: { quick: {}, deep: {}, practical: {} }, quiz: [], tasks: [] },
    { id: "phase-06", number: 6, title: "AI Agents & Agentic RAG", subtitle: "LangGraph بحالة صريحة", icon: "bi-robot", status: "pending", prerequisites: ["phase-05"], duration: { quick: "—", deep: "—", practical: "—" }, quizTotalScore: 60, quizPassScore: 36, overview: { what: "StateGraph بعشر عقد، أدوات retrieve/expand/judge، citation audit، HITL gate.", why: "توجيه حسب النية + حلقة تحقق تكرارية.", relation: "تلي المرحلة 5 وتُهيّئ للمرحلة 9 (أصول وقواعد)." }, concepts: [], tools: [], recommendations: [], steps: [], examples: [], commonMistakes: [], kpis: [], outputs: [], contribution: "", learningPaths: { quick: {}, deep: {}, practical: {} }, quiz: [], tasks: [] },
    { id: "phase-07", number: 7, title: "Fiqh KG Expansion + Review Queue", subtitle: "كتب الشروح والحواشي + طابور مراجعة", icon: "bi-collection", status: "pending", prerequisites: ["phase-02"], duration: { quick: "—", deep: "—", practical: "—" }, quizTotalScore: 60, quizPassScore: 36, overview: { what: "7 كتب (متن/شرح/حاشية/أصل)، SHARH_OF/HASHSHIYAH_OF/DEPENDS_ON، اقتباسات موثقة، طابور بحالات وSLA.", why: "منع النقول غير المعتمدة + شفافية علمية.", relation: "تلي المرحلة 2 وتُهيّئ للمرحلة 8." }, concepts: [], tools: [], recommendations: [], steps: [], examples: [], commonMistakes: [], kpis: [], outputs: [], contribution: "", learningPaths: { quick: {}, deep: {}, practical: {} }, quiz: [], tasks: [] },
    { id: "phase-08", number: 8, title: "Fiqh Reasoning Engine & Rubrics", subtitle: "عشر خطوات موسومة + سبعة أبعاد", icon: "bi-lightbulb", status: "pending", prerequisites: ["phase-07"], duration: { quick: "—", deep: "—", practical: "—" }, quizTotalScore: 60, quizPassScore: 36, overview: { what: "10 خطوات (quoted/analysis/inference/tarjih)، 7 أبعاد Rubrics × 5 مستويات، محكّم مختلف العائلة.", why: "فصل النقل من التحليل + تقييم تشخيصي.", relation: "تلي المرحلة 7 وتُهيّئ للمرحلة 9." }, concepts: [], tools: [], recommendations: [], steps: [], examples: [], commonMistakes: [], kpis: [], outputs: [], contribution: "", learningPaths: { quick: {}, deep: {}, practical: {} }, quiz: [], tasks: [] },
    { id: "phase-09", number: 9, title: "Usul & Qawaid + Persistence + LMS", subtitle: "ربط الأصول والقواعد وتخزين الأثر", icon: "bi-bookshelf", status: "pending", prerequisites: ["phase-06", "phase-08"], duration: { quick: "—", deep: "—", practical: "—" }, quizTotalScore: 60, quizPassScore: 36, overview: { what: "10 أصول، 7 قواعد، 3 روابط معتمدة، ReasoningRun/Step، تقارير ضعف.", why: "إكمال الخطوة 7 وتخزين التحليل.", relation: "تلي المرحلة 6 و8 وتُهيّئ للمرحلة 10." }, concepts: [], tools: [], recommendations: [], steps: [], examples: [], commonMistakes: [], kpis: [], outputs: [], contribution: "", learningPaths: { quick: {}, deep: {}, practical: {} }, quiz: [], tasks: [] },
    { id: "phase-10", number: 10, title: "Learning Path + Adaptive Assessment + Supervisor", subtitle: "DAG + BKT + لوحة مشرف", icon: "bi-signpost-split", status: "pending", prerequisites: ["phase-09"], duration: { quick: "—", deep: "—", practical: "—" }, quizTotalScore: 60, quizPassScore: 36, overview: { what: "DAG (3-color DFS + Kahn + reverse closure)، BKT مبسّط، سلّم صعوبة، at_risk مفسّر، bottlenecks.", why: "مسار تعليمي محسوب + اختبار تكيفي.", relation: "تلي المرحلة 9 وتُهيّئ للمرحلة 11." }, concepts: [], tools: [], recommendations: [], steps: [], examples: [], commonMistakes: [], kpis: [], outputs: [], contribution: "", learningPaths: { quick: {}, deep: {}, practical: {} }, quiz: [], tasks: [] },
    { id: "phase-11", number: 11, title: "Frontend RTL + React Flow + Combined Mastery", subtitle: "واجهة عربية وإتقان مركّب", icon: "bi-window", status: "pending", prerequisites: ["phase-10"], duration: { quick: "—", deep: "—", practical: "—" }, quizTotalScore: 60, quizPassScore: 36, overview: { what: "Next.js App Router، Tailwind logical properties، React Flow DAG، combined_mastery = 0.5 quiz + 0.5 rubric.", why: "واجهة عربية + إتقان من مصدرين.", relation: "تلي المرحلة 10 وتُهيّئ للمرحلة 12." }, concepts: [], tools: [], recommendations: [], steps: [], examples: [], commonMistakes: [], kpis: [], outputs: [], contribution: "", learningPaths: { quick: {}, deep: {}, practical: {} }, quiz: [], tasks: [] },
    { id: "phase-12", number: 12, title: "Auth + RBAC + API Integration", subtitle: "مصادقة وأدوار وCSRF", icon: "bi-shield-lock", status: "pending", prerequisites: ["phase-11"], duration: { quick: "—", deep: "—", practical: "—" }, quizTotalScore: 60, quizPassScore: 36, overview: { what: "JWT HS256 بـaud/iss/tv، refresh opaque متناوب، CSRF double-submit، RBAC resource:action، قفل 5/15، سجل تدقيق.", why: "إغلاق الفجوة الأمنية + حد حقيقي في الخادم.", relation: "تلي المرحلة 11 وتُهيّئ للمرحلة 13." }, concepts: [], tools: [], recommendations: [], steps: [], examples: [], commonMistakes: [], kpis: [], outputs: [], contribution: "", learningPaths: { quick: {}, deep: {}, practical: {} }, quiz: [], tasks: [] },
    { id: "phase-13", number: 13, title: "الإنتاج والتشغيل", subtitle: "نشر وCI/CD ومراقبة", icon: "bi-rocket-takeoff", status: "pending", prerequisites: ["phase-12"], duration: { quick: "—", deep: "—", practical: "—" }, quizTotalScore: 60, quizPassScore: 36, overview: { what: "Docker multi-stage، TLS proxy، أسرار، نسخ احتياطي، Alembic، Prometheus/Grafana، CI، smoke tests.", why: "من تطوير إلى نشر فعلي.", relation: "تلي المرحلة 12 وتُغلق الدورة." }, concepts: [], tools: [], recommendations: [], steps: [], examples: [], commonMistakes: [], kpis: [], outputs: [], contribution: "", learningPaths: { quick: {}, deep: {}, practical: {} }, quiz: [], tasks: [] }
  ],

  glossary: [
    { term: "Lakehouse", def: "معمارية تجمع مزايا Data Warehouse وData Lake فوق Object Storage." },
    { term: "Delta Lake", def: "طبقة تخزين ACID بصلاحيات Time Travel وSchema Evolution." },
    { term: "Unity Catalog", def: "حوكمة موحّدة للبيانات والنماذج والملفات." },
    { term: "MLflow", def: "تتبع تجارب تسجيل نماذج نشر." },
    { term: "DBU", def: "Databricks Unit: وحدة تسعير." },
    { term: "RRF", def: "Reciprocal Rank Fusion: دمج قوائم مرتبة بـ1/(k+rank)." },
    { term: "QLoRA", def: "Quantized LoRA: تخصيص نموذج بـ4-bit NF4 + LoRA." },
    { term: "BKT", def: "Bayesian Knowledge Tracing: نموذج إتقان كامن." },
    { term: "Rubric", def: "معيار تقييم بأبعاد ومستويات." },
    { term: "HITL", def: "Human-in-the-Loop: تدخل بشري في القرار." }
  ],

  references: [
    { title: "Databricks Documentation", url: "https://docs.databricks.com/", note: "المصدر الأول للمرحلة 0" },
    { title: "MLflow Documentation", url: "https://mlflow.org/", note: "تتبع التجارب وتسجيل النماذج" },
    { title: "Delta Lake", url: "https://delta.io/", note: "طبقة التخزين" },
    { title: "Apache Iceberg", url: "https://iceberg.apache.org/", note: "بديل محايد للتخزين" },
    { title: "pgvector", url: "https://github.com/pgvector/pgvector", note: "بديل مفتوح لـAI Search" },
    { title: "vLLM", url: "https://docs.vllm.ai/", note: "بديل Model Serving" }
  ]
};
__EOF__
echo "  ✓ js/data.js"

# ============================================================
# js/progress.js
# ============================================================
cat > js/progress.js << '__EOF__'
/* ============================================================
   progress.js — حفظ تقدم المستخدم
   بنية قابلة للانتقال إلى قاعدة بيانات: كل مجموعة مستقلة
   ============================================================ */

const Progress = (() => {
  const STORAGE_KEY = "maliki_academy_progress_v1";

  const emptyState = () => ({
    quizResults: {},      // { [phaseId]: [ { ts, score, max, level, answers } ] }
    taskProgress: {},     // { [taskId]: { status, notes, completedAt } }
    chosenPaths: {},      // { [phaseId]: 'quick'|'deep'|'practical' }
    studyTime: {},        // { [phaseId]: seconds }
    currentPhase: null
  });

  let state = load();

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? { ...emptyState(), ...JSON.parse(raw) } : emptyState();
    } catch (e) {
      console.warn("فشل تحميل التقدم:", e);
      return emptyState();
    }
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("فشل حفظ التقدم:", e);
    }
  }

  /* -------- نتائج الاختبارات -------- */
  function saveQuizResult(phaseId, result) {
    if (!state.quizResults[phaseId]) state.quizResults[phaseId] = [];
    state.quizResults[phaseId].push({ ...result, ts: Date.now() });
    save();
  }

  function getQuizResults(phaseId) {
    return state.quizResults[phaseId] || [];
  }

  function getBestScore(phaseId) {
    const results = getQuizResults(phaseId);
    if (!results.length) return null;
    return results.reduce((best, r) => r.score > best.score ? r : best, results[0]);
  }

  function getLatestScore(phaseId) {
    const results = getQuizResults(phaseId);
    return results.length ? results[results.length - 1] : null;
  }

  /* -------- مستوى الإتقان -------- */
  function getLevel(score) {
    const levels = BOOK_DATA.skillLevels;
    for (const l of levels) {
      if (score >= l.min && score < l.max) return l;
    }
    return levels[levels.length - 1];
  }

  function isPhaseMastered(phaseId) {
    const phase = BOOK_DATA.phases.find(p => p.id === phaseId);
    if (!phase) return false;
    const best = getBestScore(phaseId);
    return best && best.score >= phase.quizPassScore;
  }

  /* -------- المهام -------- */
  function setTaskStatus(taskId, status, notes) {
    state.taskProgress[taskId] = {
      status,
      notes: notes || "",
      completedAt: status === "done" ? Date.now() : null
    };
    save();
  }

  function getTaskStatus(taskId) {
    return state.taskProgress[taskId] || { status: "pending", notes: "" };
  }

  function getPhaseTaskProgress(phaseId) {
    const phase = BOOK_DATA.phases.find(p => p.id === phaseId);
    if (!phase || !phase.tasks) return { done: 0, total: 0 };
    const done = phase.tasks.filter(t => getTaskStatus(t.id).status === "done").length;
    return { done, total: phase.tasks.length };
  }

  /* -------- المسارات -------- */
  function setChosenPath(phaseId, pathKey) {
    state.chosenPaths[phaseId] = pathKey;
    save();
  }

  function getChosenPath(phaseId) {
    return state.chosenPaths[phaseId] || null;
  }

  /* -------- الوقت -------- */
  function addStudyTime(phaseId, seconds) {
    state.studyTime[phaseId] = (state.studyTime[phaseId] || 0) + seconds;
    save();
  }

  function getStudyTime(phaseId) {
    return state.studyTime[phaseId] || 0;
  }

  /* -------- الحالة العامة -------- */
  function setCurrentPhase(phaseId) {
    state.currentPhase = phaseId;
    save();
  }

  function getPhaseStatus(phaseId) {
    if (isPhaseMastered(phaseId)) return "mastered";
    const results = getQuizResults(phaseId);
    if (results.length > 0) return "in_progress";
    const tasks = getPhaseTaskProgress(phaseId);
    if (tasks.done > 0) return "in_progress";
    return "not_started";
  }

  function getOverallProgress() {
    const total = BOOK_DATA.phases.length;
    const mastered = BOOK_DATA.phases.filter(p => isPhaseMastered(p.id)).length;
    const inProgress = BOOK_DATA.phases.filter(p =>
      getPhaseStatus(p.id) === "in_progress").length;
    const notStarted = total - mastered - inProgress;
    return {
      total, mastered, inProgress, notStarted,
      percent: total ? Math.round((mastered / total) * 100) : 0
    };
  }

  function getNextRecommendedPhase() {
    for (const p of BOOK_DATA.phases) {
      const prereqsDone = (p.prerequisites || []).every(
        pr => isPhaseMastered(pr));
      if (prereqsDone && !isPhaseMastered(p.id)) return p;
    }
    return null;
  }

  /* -------- إعادة تعيين -------- */
  function reset() {
    if (confirm("هل تريد إعادة تعيين كل التقدم؟ لا يمكن التراجع.")) {
      state = emptyState();
      save();
      location.reload();
    }
  }

  return {
    saveQuizResult, getQuizResults, getBestScore, getLatestScore,
    getLevel, isPhaseMastered,
    setTaskStatus, getTaskStatus, getPhaseTaskProgress,
    setChosenPath, getChosenPath,
    addStudyTime, getStudyTime,
    setCurrentPhase, getPhaseStatus,
    getOverallProgress, getNextRecommendedPhase,
    reset
  };
})();
__EOF__
echo "  ✓ js/progress.js"

# ============================================================
# js/app.js
# ============================================================
cat > js/app.js << '__EOF__'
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
__EOF__
echo "  ✓ js/app.js"

# ============================================================
# js/quiz.js
# ============================================================
cat > js/quiz.js << '__EOF__'
/* ============================================================
   quiz.js — محرك الاختبار التفاعلي
   يدعم MCQ، يحتسب الدرجات، يصنف المستوى، يحفظ النتيجة
   ============================================================ */

const Quiz = (() => {
  let currentPhase = null;
  let currentIndex = 0;
  let answers = [];
  let submitted = false;

  function init(phaseId) {
    const phase = BOOK_DATA.phases.find(p => p.id === phaseId);
    if (!phase || !phase.quiz || phase.quiz.length === 0) {
      document.getElementById("quizContainer").innerHTML =
        `<div class="alert alert-info">لا يوجد اختبار لهذه المرحلة بعد.</div>`;
      return;
    }
    currentPhase = phase;
    currentIndex = 0;
    answers = phase.quiz.map(q => ({ id: q.id, selected: null }));
    submitted = false;
    render();
  }

  function render() {
    const container = document.getElementById("quizContainer");
    const phase = currentPhase;

    if (submitted) {
      renderResults(container, phase);
      return;
    }

    const q = phase.quiz[currentIndex];
    const a = answers[currentIndex];
    const progressPercent = Math.round(((currentIndex) / phase.quiz.length) * 100);

    container.innerHTML = `
      <div class="mb-3">
        <div class="d-flex justify-content-between">
          <span>السؤال ${currentIndex + 1} من ${phase.quiz.length}</span>
          <span>${q.points} درجات</span>
        </div>
        <div class="progress" style="height: 6px;">
          <div class="progress-bar" style="width: ${progressPercent}%"></div>
        </div>
      </div>
      <div class="card mb-4">
        <div class="card-body">
          <h5 class="card-title">${App.escapeHtml(q.question)}</h5>
          <div class="mt-3">
            ${q.options.map((opt, i) => `
              <div class="form-check mb-2">
                <input class="form-check-input" type="radio"
                       name="q${q.id}" id="opt${i}" value="${i}"
                       ${a.selected === i ? "checked" : ""}>
                <label class="form-check-label w-100" for="opt${i}">
                  ${App.escapeHtml(opt)}
                </label>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
      <div class="d-flex justify-content-between">
        <button class="btn btn-outline-secondary" id="prevBtn"
                ${currentIndex === 0 ? "disabled" : ""}>
          <i class="bi bi-chevron-right"></i> السابق
        </button>
        ${currentIndex === phase.quiz.length - 1
          ? `<button class="btn btn-success" id="submitBtn">
               <i class="bi bi-check2"></i> إنهاء الاختبار
             </button>`
          : `<button class="btn btn-primary" id="nextBtn">
               التالي <i class="bi bi-chevron-left"></i>
             </button>`
        }
      </div>
    `;

    // ربط الأحداث
    container.querySelectorAll('input[type="radio"]').forEach(input => {
      input.addEventListener("change", e => {
        answers[currentIndex].selected = parseInt(e.target.value);
      });
    });

    const prev = document.getElementById("prevBtn");
    const next = document.getElementById("nextBtn");
    const submit = document.getElementById("submitBtn");

    if (prev) prev.addEventListener("click", () => { currentIndex--; render(); });
    if (next) next.addEventListener("click", () => {
      if (answers[currentIndex].selected === null) {
        alert("اختر إجابة قبل المتابعة");
        return;
      }
      currentIndex++; render();
    });
    if (submit) submit.addEventListener("click", () => {
      if (answers[currentIndex].selected === null) {
        alert("اختر إجابة قبل الإنهاء");
        return;
      }
      submitted = true;
      render();
    });
  }

  function calculateScore() {
    let score = 0;
    currentPhase.quiz.forEach((q, i) => {
      if (answers[i].selected === q.correctIndex) score += q.points;
    });
    return score;
  }

  function renderResults(container, phase) {
    const score = calculateScore();
    const max = phase.quizTotalScore;
    const percent = Math.round((score / max) * 100);
    const level = Progress.getLevel(score);
    const passed = score >= phase.quizPassScore;

    Progress.saveQuizResult(phase.id, {
      score, max, percent, level: level.key,
      answers: answers.slice()
    });

    const html = `
      <div class="alert alert-${passed ? 'success' : 'warning'}">
        <h4 class="alert-heading">
          <i class="bi bi-${passed ? 'check-circle' : 'exclamation-triangle'}"></i>
          ${passed ? "اجتزت الاختبار!" : "لم تجتز بعد"}
        </h4>
        <p class="mb-1">
          الدرجة: <strong>${score} / ${max}</strong> (${percent}%)
        </p>
        <p class="mb-1">
          المستوى: <span class="badge bg-${level.color}">${level.name}</span>
        </p>
        <p class="mb-0">
          ${passed
            ? "يمكنك الانتقال إلى المرحلة التالية."
            : `تحتاج ${phase.quizPassScore - score} درجات إضافية للاجتياز.`}
        </p>
      </div>

      <h5 class="mt-4">مراجعة الإجابات</h5>
      ${phase.quiz.map((q, i) => {
        const a = answers[i];
        const correct = a.selected === q.correctIndex;
        return `
          <div class="card mb-3 ${correct ? 'border-success' : 'border-danger'}">
            <div class="card-body">
              <h6 class="mb-2">
                <span class="badge bg-${correct ? 'success' : 'danger'} me-2">
                  ${correct ? '✓' : '✗'}
                </span>
                السؤال ${i + 1}: ${App.escapeHtml(q.question)}
              </h6>
              <p class="mb-1 small">
                <strong>إجابتك:</strong>
                ${App.escapeHtml(q.options[a.selected])}
              </p>
              ${!correct ? `
                <p class="mb-1 small text-success">
                  <strong>الإجابة الصحيحة:</strong>
                  ${App.escapeHtml(q.options[q.correctIndex])}
                </p>` : ""}
              <p class="mb-0 small text-muted">
                <strong>التفسير:</strong> ${App.escapeHtml(q.explanation)}
              </p>
            </div>
          </div>
        `;
      }).join("")}

      <div class="d-flex gap-2 mt-3">
        <button class="btn btn-primary" onclick="Quiz.restart()">
          <i class="bi bi-arrow-repeat"></i> إعادة الاختبار
        </button>
        ${passed ? `
          <a href="/pages/${nextPhaseId(phase.id)}.html" class="btn btn-success">
            <i class="bi bi-arrow-left"></i> المرحلة التالية
          </a>
        ` : ""}
      </div>
    `;
    container.innerHTML = html;
  }

  function nextPhaseId(currentId) {
    const idx = BOOK_DATA.phases.findIndex(p => p.id === currentId);
    if (idx >= 0 && idx < BOOK_DATA.phases.length - 1) {
      return BOOK_DATA.phases[idx + 1].id;
    }
    return "dashboard";
  }

  function restart() {
    init(currentPhase.id);
  }

  return { init, restart };
})();
__EOF__
echo "  ✓ js/quiz.js"

# ============================================================
# js/tasks.js
# ============================================================
cat > js/tasks.js << '__EOF__'
/* ============================================================
   tasks.js — عرض وإدارة المهام لكل مرحلة
   ============================================================ */

const Tasks = (() => {
  function render(phaseId) {
    const container = document.getElementById("tasksContainer");
    const phase = BOOK_DATA.phases.find(p => p.id === phaseId);
    if (!phase || !phase.tasks || phase.tasks.length === 0) {
      container.innerHTML =
        `<div class="alert alert-info">لا توجد مهام مسجلة لهذه المرحلة بعد.</div>`;
      return;
    }

    const progress = Progress.getPhaseTaskProgress(phaseId);
    const percent = progress.total ? Math.round((progress.done / progress.total) * 100) : 0;

    container.innerHTML = `
      <div class="mb-4">
        <div class="d-flex justify-content-between mb-2">
          <strong>تقدم المهام</strong>
          <span>${progress.done} / ${progress.total}</span>
        </div>
        <div class="progress" style="height: 8px;">
          <div class="progress-bar bg-success" style="width: ${percent}%"></div>
        </div>
      </div>

      ${phase.tasks.map(task => {
        const st = Progress.getTaskStatus(task.id);
        const statusClass = st.status === "done" ? "success"
          : st.status === "in_progress" ? "warning" : "secondary";
        const statusText = st.status === "done" ? "منجزة"
          : st.status === "in_progress" ? "قيد التنفيذ" : "معلّقة";
        return `
          <div class="card mb-3">
            <div class="card-body">
              <div class="d-flex justify-content-between align-items-start">
                <h5 class="mb-1">
                  ${App.escapeHtml(task.title)}
                  <span class="badge bg-${statusClass} ms-2">${statusText}</span>
                </h5>
              </div>
              <p class="mb-2 text-muted">${App.escapeHtml(task.desc)}</p>
              <details class="mb-2">
                <summary class="small text-primary" style="cursor:pointer">
                  خطوات التنفيذ
                </summary>
                <ol class="mt-2 small">
                  ${task.steps.map(s => `<li>${App.escapeHtml(s)}</li>`).join("")}
                </ol>
              </details>
              <p class="mb-2 small">
                <strong>المخرج المطلوب:</strong> ${App.escapeHtml(task.output)}
              </p>
              <div class="mb-2">
                <textarea class="form-control form-control-sm" rows="2"
                          placeholder="ملاحظاتك على هذه المهمة..."
                          id="note-${task.id}">${App.escapeHtml(st.notes || "")}</textarea>
              </div>
              <div class="btn-group btn-group-sm" role="group">
                <button class="btn btn-outline-secondary"
                        onclick="Tasks.setStatus('${task.id}','pending','note-${task.id}')">
                  معلّقة
                </button>
                <button class="btn btn-outline-warning"
                        onclick="Tasks.setStatus('${task.id}','in_progress','note-${task.id}')">
                  قيد التنفيذ
                </button>
                <button class="btn btn-outline-success"
                        onclick="Tasks.setStatus('${task.id}','done','note-${task.id}')">
                  إنجاز
                </button>
              </div>
            </div>
          </div>
        `;
      }).join("")}
    `;
  }

  function setStatus(taskId, status, noteFieldId) {
    const notesEl = document.getElementById(noteFieldId);
    const notes = notesEl ? notesEl.value : "";
    Progress.setTaskStatus(taskId, status, notes);
    // إعادة الرسم مع الحفاظ على المرحلة الحالية
    const path = window.location.pathname;
    const match = path.match(/phase-(\d+)/);
    if (match) render(`phase-0${match[1]}`);
  }

  return { render, setStatus };
})();
__EOF__
echo "  ✓ js/tasks.js"

# ============================================================
# js/search.js
# ============================================================
cat > js/search.js << '__EOF__'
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
__EOF__
echo "  ✓ js/search.js"

# ============================================================
# README.md
# ============================================================
cat > README.md << '__EOF__'
# منصة الذكاء الاصطناعي الهندسية والفقه المالكي — الموقع التعليمي

تحويل الكتاب الموسوعي إلى منصة تعليمية تفاعلية بـHTML5 + CSS3 + JS + Bootstrap 5.

## التشغيل المحلي


# 1) استنساخ/تنزيل المشروع
cd project/

# 2) خادم ويب بسيط (الملفات تعمل بلا build)
python -m http.server 8000
# أو: npx serve .

# 3) فتح المتصفح
open http://localhost:8000/
__EOF__
