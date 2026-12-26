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
