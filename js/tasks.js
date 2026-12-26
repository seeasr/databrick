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
