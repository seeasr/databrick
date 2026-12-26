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
