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
