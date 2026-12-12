import { QUESTIONS, TAREAS, OFFICIAL_EXAM_CONFIG } from './data/questions.js';

const STORAGE_KEYS = {
  STATS: 'ccse2027_stats_v1',
  HISTORY: 'ccse2027_exam_history_v1',
  SAVED_SESSION: 'ccse2027_saved_practice_v1',
  THEME: 'ccse2027_theme_v1',
};

// Map questions by ID for instant lookup
const QUESTION_MAP = new Map(QUESTIONS.map((q) => [q.id, q]));

// ==================== STATE ====================
const state = {
  practiceOrder: 'random', // 'random' | 'sequential'
  examFeedback: 'instant', // 'instant' | 'end'
  session: null, // active quiz or exam session
  timerInterval: null,
  questionStartedAt: null,
  lastTickAt: null,
  deferredInstallPrompt: null,
  reviewFilter: 'wrong',
};

// ==================== PERSISTENCE ====================
function loadStats() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.STATS);
    if (raw) return JSON.parse(raw);
  } catch {}
  return {
    masteredIds: [],
    failedIds: [],
    totalAnswered: 0,
    totalCorrect: 0,
  };
}

function saveStats(stats) {
  localStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(stats));
}

function loadHistory() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.HISTORY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return [];
}

function saveHistory(history) {
  localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history.slice(0, 15)));
}

function loadSavedPractice() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SAVED_SESSION);
    if (raw) return JSON.parse(raw);
  } catch {}
  return null;
}

function savePracticeSession(session) {
  if (!session || session.mode !== 'practice') return;
  const payload = {
    label: session.label,
    questionIds: session.questions.map((q) => q.id),
    index: session.index,
    elapsedSeconds: session.elapsedSeconds,
    answers: session.answers,
    scope: session.scope,
  };
  localStorage.setItem(STORAGE_KEYS.SAVED_SESSION, JSON.stringify(payload));
}

function clearSavedPractice() {
  localStorage.removeItem(STORAGE_KEYS.SAVED_SESSION);
}

// ==================== UTILS ====================
function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function formatTime(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  const mm = String(mins).padStart(2, '0');
  const ss = String(secs).padStart(2, '0');
  return hrs > 0 ? `${hrs}:${mm}:${ss}` : `${mm}:${ss}`;
}

function formatShortDuration(totalSeconds) {
  const s = Math.max(0, Math.round(totalSeconds));
  if (s < 60) return `${s}s`;
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}m ${String(rem).padStart(2, '0')}s`;
}

function $(id) {
  return document.getElementById(id);
}

function showView(viewId) {
  document.querySelectorAll('.view').forEach((v) => v.classList.remove('view-active'));
  $(viewId).classList.add('view-active');
  window.scrollTo({ top: 0, behavior: 'instant' });
}

// ==================== THEME ====================
function initTheme() {
  const saved = localStorage.getItem(STORAGE_KEYS.THEME);
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const theme = saved || (prefersDark ? 'dark' : 'light');
  applyTheme(theme);
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  $('theme-icon').textContent = theme === 'dark' ? '☀️' : '🌙';
  localStorage.setItem(STORAGE_KEYS.THEME, theme);
}

// ==================== HOME RENDER ====================
function renderHome() {
  const stats = loadStats();
  const history = loadHistory();
  const savedPractice = loadSavedPractice();

  $('stat-mastered').innerHTML = `${stats.masteredIds.length}<small>/${QUESTIONS.length}</small>`;
  if (stats.totalAnswered > 0) {
    const pct = Math.round((stats.totalCorrect / stats.totalAnswered) * 100);
    $('stat-accuracy').textContent = `${pct}%`;
  } else {
    $('stat-accuracy').textContent = '—';
  }
  const aptoCount = history.filter((h) => h.apto).length;
  $('stat-exams').textContent = String(aptoCount);

  // Resume card
  if (savedPractice && savedPractice.questionIds?.length > 0 && savedPractice.index < savedPractice.questionIds.length) {
    $('resume-card').classList.remove('hidden');
    $('resume-title').textContent = savedPractice.label || 'Práctica guardada';
    $('resume-meta').textContent = `Pregunta ${savedPractice.index + 1} de ${savedPractice.questionIds.length} · ${formatTime(savedPractice.elapsedSeconds || 0)}`;
  } else {
    $('resume-card').classList.add('hidden');
  }

  // Failed shortcut
  if (stats.failedIds.length > 0) {
    $('btn-quick-failed').classList.remove('hidden');
    $('failed-shortcut-text').textContent = `Repasar ${stats.failedIds.length} ${stats.failedIds.length === 1 ? 'pregunta fallada' : 'preguntas falladas'}`;
  } else {
    $('btn-quick-failed').classList.add('hidden');
  }

  // History
  if (history.length > 0) {
    $('history-section').classList.remove('hidden');
    const list = $('history-list');
    list.innerHTML = '';
    history.slice(0, 6).forEach((item) => {
      const row = document.createElement('div');
      row.className = 'history-item';
      const dateStr = new Date(item.date).toLocaleDateString('es-ES', {
        day: '2-digit',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
      });
      row.innerHTML = `
        <div class="history-left">
          <span class="h-badge ${item.apto ? 'apto' : 'no-apto'}">${item.apto ? 'APTO' : 'NO APTO'}</span>
          <strong>${item.correct}/${item.total}</strong>
        </div>
        <div class="history-meta">⏱ ${formatTime(item.durationSeconds)} · ${dateStr}</div>
      `;
      list.appendChild(row);
    });
  } else {
    $('history-section').classList.add('hidden');
  }
}

// ==================== PRACTICE SETUP ====================
function renderPracticeSetup() {
  const stats = loadStats();
  const unmasteredCount = QUESTIONS.length - stats.masteredIds.length;
  $('badge-unmastered').textContent = String(unmasteredCount);
  $('badge-failed').textContent = String(stats.failedIds.length);
  $('choice-failed').disabled = stats.failedIds.length === 0;

  const unmasteredBtn = document.querySelector('[data-practice-scope="unmastered"]');
  if (unmasteredBtn) unmasteredBtn.disabled = unmasteredCount === 0;

  const container = $('tarea-options');
  container.innerHTML = '';
  Object.values(TAREAS).forEach((t) => {
    const masteredInTarea = QUESTIONS.filter((q) => q.tarea === t.id && stats.masteredIds.includes(q.id)).length;
    const btn = document.createElement('button');
    btn.className = 'choice-card';
    btn.dataset.practiceScope = `tarea-${t.id}`;
    btn.innerHTML = `
      <div class="choice-main">
        <strong>${t.short}: ${t.name}</strong>
        <span>Dominadas: ${masteredInTarea}/${t.totalBank} · En examen salen ${t.examCount}</span>
      </div>
      <span class="choice-badge">${t.totalBank}</span>
    `;
    btn.addEventListener('click', () => startPractice(`tarea-${t.id}`));
    container.appendChild(btn);
  });
}

function startPractice(scope, customIds = null, customLabel = null) {
  const stats = loadStats();
  let pool = [];
  let label = customLabel || 'Práctica';

  if (customIds) {
    pool = customIds.map((id) => QUESTION_MAP.get(id)).filter(Boolean);
  } else if (scope === 'all') {
    pool = [...QUESTIONS];
    label = 'Práctica completa (300)';
  } else if (scope === 'unmastered') {
    pool = QUESTIONS.filter((q) => !stats.masteredIds.includes(q.id));
    label = 'Preguntas pendientes';
  } else if (scope === 'failed') {
    pool = QUESTIONS.filter((q) => stats.failedIds.includes(q.id));
    label = 'Repaso de fallos';
  } else if (scope.startsWith('tarea-')) {
    const tId = Number(scope.split('-')[1]);
    pool = QUESTIONS.filter((q) => q.tarea === tId);
    label = `${TAREAS[tId].short}`;
  }

  if (pool.length === 0) return;

  const ordered = state.practiceOrder === 'random' ? shuffle(pool) : pool.sort((a, b) => a.id - b.id);

  state.session = {
    mode: 'practice',
    scope,
    label,
    instantFeedback: true,
    questions: ordered,
    index: 0,
    answers: {}, // { [qId]: { selected, correct, timeSec } }
    elapsedSeconds: 0,
    timeLimitSeconds: null,
    currentAnswered: false,
  };

  savePracticeSession(state.session);
  enterQuizView();
}

function resumeSavedPractice() {
  const saved = loadSavedPractice();
  if (!saved || !saved.questionIds?.length) return;
  const questions = saved.questionIds.map((id) => QUESTION_MAP.get(id)).filter(Boolean);
  if (questions.length === 0) return;

  state.session = {
    mode: 'practice',
    scope: saved.scope || 'all',
    label: saved.label || 'Práctica',
    instantFeedback: true,
    questions,
    index: Math.min(saved.index || 0, questions.length - 1),
    answers: saved.answers || {},
    elapsedSeconds: saved.elapsedSeconds || 0,
    timeLimitSeconds: null,
    currentAnswered: false,
  };
  enterQuizView();
}

// ==================== OFFICIAL EXAM SIMULATOR ====================
function generateOfficialExamQuestions() {
  const examList = [];
  for (const [tareaKey, count] of Object.entries(OFFICIAL_EXAM_CONFIG.distribution)) {
    const tareaId = Number(tareaKey);
    const pool = QUESTIONS.filter((q) => q.tarea === tareaId);
    const picked = shuffle(pool).slice(0, count);
    examList.push(...picked);
  }
  // Keep official order by Tarea (1 -> 2 -> 3 -> 4 -> 5), just like the real Instituto Cervantes booklet
  return examList;
}

function startOfficialExam() {
  const questions = generateOfficialExamQuestions();
  state.session = {
    mode: 'exam',
    scope: 'official',
    label: 'Simulacro Oficial CCSE',
    instantFeedback: state.examFeedback === 'instant',
    questions,
    index: 0,
    answers: {},
    elapsedSeconds: 0,
    timeLimitSeconds: OFFICIAL_EXAM_CONFIG.durationSeconds,
    currentAnswered: false,
  };
  enterQuizView();
}

// ==================== QUIZ ENGINE ====================
function enterQuizView() {
  showView('view-quiz');
  startTimers();
  renderCurrentQuestion();
}

function stopTimers() {
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
}

function startTimers() {
  stopTimers();
  state.lastTickAt = Date.now();
  state.questionStartedAt = Date.now();
  updateTimerUI();

  state.timerInterval = setInterval(() => {
    if (!state.session) return;
    const now = Date.now();
    const delta = (now - state.lastTickAt) / 1000;
    state.lastTickAt = now;
    state.session.elapsedSeconds += delta;

    updateTimerUI();

    // Check official countdown expiry
    if (state.session.mode === 'exam' && state.session.timeLimitSeconds !== null) {
      const remaining = state.session.timeLimitSeconds - state.session.elapsedSeconds;
      if (remaining <= 0) {
        state.session.elapsedSeconds = state.session.timeLimitSeconds;
        finishSession(true);
      }
    }
  }, 250);
}

function updateTimerUI() {
  const s = state.session;
  if (!s) return;

  const timerPill = $('quiz-timer');
  const timerMain = $('timer-main');
  const qTimerEl = $('question-timer');

  if (s.mode === 'exam' && s.timeLimitSeconds !== null) {
    const remaining = Math.max(0, Math.ceil(s.timeLimitSeconds - s.elapsedSeconds));
    timerMain.textContent = formatTime(remaining);
    timerPill.classList.remove('warn', 'danger');
    if (remaining <= 60) {
      timerPill.classList.add('danger');
    } else if (remaining <= 300) {
      timerPill.classList.add('warn');
    }
  } else {
    timerPill.classList.remove('warn', 'danger');
    timerMain.textContent = formatTime(s.elapsedSeconds);
  }

  const qSec = state.questionStartedAt ? Math.floor((Date.now() - state.questionStartedAt) / 1000) : 0;
  qTimerEl.textContent = `${qSec}s`;
}

function renderCurrentQuestion() {
  const s = state.session;
  const q = s.questions[s.index];
  const total = s.questions.length;
  const existing = s.answers[q.id];

  s.currentAnswered = Boolean(existing && s.instantFeedback);
  state.questionStartedAt = Date.now();

  $('quiz-mode-label').textContent = s.label;
  $('quiz-counter').textContent = `${s.index + 1} / ${total}`;

  const progressPct = Math.round(((s.index) / total) * 100);
  $('quiz-progress-bar').style.width = `${progressPct}%`;
  document.querySelector('.progress-track').setAttribute('aria-valuenow', String(progressPct));

  const tareaInfo = TAREAS[q.tarea];
  $('q-tarea-badge').textContent = `${tareaInfo.short} · ${tareaInfo.type === 'vf' ? 'Verdadero / Falso' : 'Opción múltiple'}`;
  $('q-id-badge').textContent = `#${q.id}`;

  // Live score (only when instantFeedback is on)
  const liveScoreEl = $('q-score-live');
  if (s.instantFeedback) {
    const answeredVals = Object.values(s.answers);
    const right = answeredVals.filter((a) => a.correct).length;
    const wrong = answeredVals.length - right;
    liveScoreEl.textContent = `✓ ${right} · ✗ ${wrong}`;
    liveScoreEl.classList.remove('hidden');
  } else {
    liveScoreEl.classList.add('hidden');
  }

  $('q-text').textContent = q.question;

  // Render options
  const list = $('options-list');
  list.innerHTML = '';
  const keys = Object.keys(q.options);
  keys.forEach((key) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.dataset.option = key;
    btn.setAttribute('role', 'radio');
    btn.setAttribute('aria-checked', 'false');
    btn.innerHTML = `
      <span class="opt-letter">${key}</span>
      <span class="opt-text">${q.options[key]}</span>
      <span class="opt-status" aria-hidden="true"></span>
    `;
    btn.addEventListener('click', () => handleOptionSelect(key));
    list.appendChild(btn);
  });

  // Hide feedback & disable next initially
  const feedbackBox = $('feedback-box');
  feedbackBox.classList.add('hidden');
  feedbackBox.classList.remove('is-correct', 'is-wrong');

  const btnNext = $('btn-next');
  const isLast = s.index === total - 1;
  btnNext.textContent = isLast ? 'Ver resultados →' : 'Continuar →';
  btnNext.disabled = true;

  // If already answered (e.g. resumed)
  if (existing) {
    applyAnswerVisuals(q, existing.selected);
    btnNext.disabled = false;
  }

  updateTimerUI();
}

function handleOptionSelect(selectedKey) {
  const s = state.session;
  const q = s.questions[s.index];

  if (s.instantFeedback && s.currentAnswered) return;

  const timeSec = Math.max(1, Math.round((Date.now() - state.questionStartedAt) / 1000));
  const isCorrect = selectedKey === q.answer;

  s.answers[q.id] = {
    selected: selectedKey,
    correct: isCorrect,
    timeSec,
  };

  if (s.instantFeedback) {
    s.currentAnswered = true;
    recordGlobalAnswer(q.id, isCorrect);
    applyAnswerVisuals(q, selectedKey);
    // Update live score
    const answeredVals = Object.values(s.answers);
    const right = answeredVals.filter((a) => a.correct).length;
    const wrong = answeredVals.length - right;
    $('q-score-live').textContent = `✓ ${right} · ✗ ${wrong}`;

    // Save practice progress immediately
    if (s.mode === 'practice') {
      savePracticeSession(s);
    }
  } else {
    // Strict exam mode: highlight chosen option, allow changing before clicking Continuar
    document.querySelectorAll('.option-btn').forEach((btn) => {
      const isChosen = btn.dataset.option === selectedKey;
      btn.classList.toggle('selected', isChosen);
      btn.setAttribute('aria-checked', String(isChosen));
    });
  }

  $('btn-next').disabled = false;
}

function applyAnswerVisuals(q, selectedKey) {
  const isCorrect = selectedKey === q.answer;

  document.querySelectorAll('.option-btn').forEach((btn) => {
    const key = btn.dataset.option;
    btn.disabled = true;
    btn.classList.remove('selected', 'correct', 'wrong', 'dimmed');
    const statusEl = btn.querySelector('.opt-status');

    if (key === q.answer) {
      btn.classList.add('correct');
      statusEl.textContent = '✓';
    } else if (key === selectedKey && !isCorrect) {
      btn.classList.add('wrong');
      statusEl.textContent = '✕';
    } else {
      btn.classList.add('dimmed');
      statusEl.textContent = '';
    }
  });

  const feedbackBox = $('feedback-box');
  feedbackBox.classList.remove('hidden', 'is-correct', 'is-wrong');
  if (isCorrect) {
    feedbackBox.classList.add('is-correct');
    $('feedback-icon').textContent = '✓';
    $('feedback-title').textContent = '¡Respuesta correcta!';
    $('feedback-detail').textContent = `Has respondido bien en ${state.session.answers[q.id]?.timeSec || 1}s.`;
  } else {
    feedbackBox.classList.add('is-wrong');
    $('feedback-icon').textContent = '✕';
    $('feedback-title').textContent = 'Respuesta incorrecta';
    $('feedback-detail').textContent = `La correcta es ${q.answer.toUpperCase()}: ${q.options[q.answer]}`;
  }
}

function recordGlobalAnswer(qId, isCorrect) {
  const stats = loadStats();
  stats.totalAnswered += 1;
  if (isCorrect) {
    stats.totalCorrect += 1;
    if (!stats.masteredIds.includes(qId)) stats.masteredIds.push(qId);
    stats.failedIds = stats.failedIds.filter((id) => id !== qId);
  } else {
    if (!stats.failedIds.includes(qId)) stats.failedIds.push(qId);
    stats.masteredIds = stats.masteredIds.filter((id) => id !== qId);
  }
  saveStats(stats);
}

function handleNextQuestion() {
  const s = state.session;
  if (!s) return;

  if (s.index < s.questions.length - 1) {
    s.index += 1;
    if (s.mode === 'practice') {
      savePracticeSession(s);
    }
    renderCurrentQuestion();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    finishSession(false);
  }
}

// ==================== RESULTS ====================
function finishSession(timedOut = false) {
  stopTimers();
  const s = state.session;
  if (!s) return;

  // If strict exam mode (instantFeedback === false), record stats now for all answered
  if (!s.instantFeedback) {
    s.questions.forEach((q) => {
      const a = s.answers[q.id];
      if (a) recordGlobalAnswer(q.id, a.correct);
    });
  }

  if (s.mode === 'practice') {
    clearSavedPractice();
  }

  const total = s.questions.length;
  let correct = 0;
  let wrong = 0;
  const missedIds = [];

  const byTarea = {};
  s.questions.forEach((q) => {
    if (!byTarea[q.tarea]) byTarea[q.tarea] = { total: 0, correct: 0 };
    byTarea[q.tarea].total += 1;
    const ans = s.answers[q.id];
    if (ans && ans.correct) {
      correct += 1;
      byTarea[q.tarea].correct += 1;
    } else {
      wrong += 1;
      missedIds.push(q.id);
    }
  });

  const pct = Math.round((correct / total) * 100);
  const durationSeconds = Math.round(s.elapsedSeconds);
  const avgSec = Math.round(durationSeconds / Math.max(1, Object.keys(s.answers).length || total));

  const isExam = s.mode === 'exam';
  const apto = isExam ? correct >= OFFICIAL_EXAM_CONFIG.passingScore : pct >= 60;

  if (isExam) {
    const history = loadHistory();
    history.unshift({
      date: Date.now(),
      correct,
      total,
      apto,
      durationSeconds,
      timedOut,
    });
    saveHistory(history);
  }

  // Render Results UI
  $('results-header-title').textContent = isExam ? 'Resultado del Simulacro' : 'Práctica completada';
  $('results-header-sub').textContent = timedOut ? 'Se agotó el tiempo oficial de 45 min' : s.label;

  const verdictCard = $('verdict-card');
  verdictCard.classList.remove('apto', 'no-apto', 'practice');

  if (isExam) {
    verdictCard.classList.add(apto ? 'apto' : 'no-apto');
    $('verdict-badge').textContent = apto ? '✓ APTO' : '✕ NO APTO';
    $('verdict-subtitle').textContent = apto
      ? `${pct}% de aciertos · ¡Superaste el mínimo oficial de ${OFFICIAL_EXAM_CONFIG.passingScore}/${total}!`
      : `${pct}% de aciertos · Necesitas al menos ${OFFICIAL_EXAM_CONFIG.passingScore}/${total} (60%) para aprobar.`;
  } else {
    verdictCard.classList.add('practice');
    $('verdict-badge').textContent = `${pct}% ACIERTOS`;
    $('verdict-subtitle').textContent = `Completaste ${total} ${total === 1 ? 'pregunta' : 'preguntas'} de ${s.label}.`;
  }

  $('verdict-score').textContent = `${correct} / ${total}`;
  $('res-correct').textContent = String(correct);
  $('res-wrong').textContent = String(wrong);
  $('res-time').textContent = formatTime(durationSeconds);
  $('res-avg').textContent = formatShortDuration(avgSec);

  // Tarea breakdown
  const tbContainer = $('res-tarea-breakdown');
  tbContainer.innerHTML = '';
  Object.keys(byTarea)
    .map(Number)
    .sort((a, b) => a - b)
    .forEach((tId) => {
      const info = TAREAS[tId];
      const data = byTarea[tId];
      const tPct = Math.round((data.correct / data.total) * 100);
      const row = document.createElement('div');
      row.className = 'tb-row';
      row.innerHTML = `
        <div class="tb-top">
          <span><strong>${info.short}</strong> · ${info.name.split('.')[0]}</span>
          <strong>${data.correct}/${data.total} (${tPct}%)</strong>
        </div>
        <div class="tb-bar">
          <div class="tb-fill ${tPct >= 60 ? 'good' : ''}" style="width: ${tPct}%"></div>
        </div>
      `;
      tbContainer.appendChild(row);
    });

  // Missed button
  const btnMissed = $('btn-retry-missed');
  if (missedIds.length > 0) {
    btnMissed.classList.remove('hidden');
    $('missed-count').textContent = String(missedIds.length);
    btnMissed.onclick = () => startPractice('custom-missed', missedIds, 'Repaso de fallos');
  } else {
    btnMissed.classList.add('hidden');
  }

  // Repeat button
  const btnRepeat = $('btn-repeat-mode');
  btnRepeat.textContent = isExam ? '⏱️ Nuevo simulacro oficial' : '📚 Practicar de nuevo';
  btnRepeat.onclick = () => {
    if (isExam) {
      startOfficialExam();
    } else {
      showView('view-practice-setup');
      renderPracticeSetup();
    }
  };

  // Review list
  state.reviewFilter = missedIds.length > 0 ? 'wrong' : 'all';
  $('rev-filter-wrong').classList.toggle('active', state.reviewFilter === 'wrong');
  $('rev-filter-all').classList.toggle('active', state.reviewFilter === 'all');
  renderReviewList();

  showView('view-results');
}

function renderReviewList() {
  const s = state.session;
  if (!s) return;
  const list = $('review-list');
  list.innerHTML = '';

  const items = s.questions.filter((q) => {
    const a = s.answers[q.id];
    const isRight = Boolean(a && a.correct);
    return state.reviewFilter === 'all' || !isRight;
  });

  if (items.length === 0) {
    list.innerHTML = '<p class="muted" style="text-align:center;margin:8px 0;">¡Sin fallos en esta sesión! Excelente trabajo.</p>';
    return;
  }

  items.forEach((q) => {
    const a = s.answers[q.id];
    const isRight = Boolean(a && a.correct);
    const el = document.createElement('div');
    el.className = `review-item ${isRight ? 'rev-correct' : 'rev-wrong'}`;
    const chosenText = a
      ? `${a.selected.toUpperCase()}. ${q.options[a.selected]}`
      : 'Sin responder';
    const correctText = `${q.answer.toUpperCase()}. ${q.options[q.answer]}`;

    el.innerHTML = `
      <div class="review-meta">
        <span>${TAREAS[q.tarea].short} · #${q.id}</span>
        <span>${a ? `⏱ ${a.timeSec}s` : 'Sin tiempo'}</span>
      </div>
      <div class="review-q">${q.question}</div>
      <div class="review-ans">
        ${!isRight ? `<span class="bad">✕ Tu respuesta: ${chosenText}</span>` : ''}
        <span class="good">✓ Correcta: ${correctText}</span>
      </div>
    `;
    list.appendChild(el);
  });
}

// ==================== CONFIRM MODAL ====================
let confirmCallback = null;

function openConfirmModal(title, message, onConfirm) {
  $('modal-confirm-title').textContent = title;
  $('modal-confirm-msg').textContent = message;
  confirmCallback = onConfirm;
  $('modal-confirm').classList.remove('hidden');
}

function closeConfirmModal() {
  $('modal-confirm').classList.add('hidden');
  confirmCallback = null;
}

// ==================== PWA INSTALL & SERVICE WORKER ====================
function setupPWA() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    state.deferredInstallPrompt = e;
    $('install-banner').classList.remove('hidden');
  });

  window.addEventListener('appinstalled', () => {
    state.deferredInstallPrompt = null;
    $('install-banner').classList.add('hidden');
  });

  $('btn-install-app').addEventListener('click', async () => {
    if (!state.deferredInstallPrompt) {
      $('modal-install').classList.remove('hidden');
      return;
    }
    state.deferredInstallPrompt.prompt();
    const { outcome } = await state.deferredInstallPrompt.userChoice;
    if (outcome === 'accepted') {
      $('install-banner').classList.add('hidden');
    }
    state.deferredInstallPrompt = null;
  });
}

// ==================== EVENT WIRING ====================
function wireEvents() {
  // Theme toggle
  $('btn-theme').addEventListener('click', () => {
    const cur = document.documentElement.getAttribute('data-theme');
    applyTheme(cur === 'dark' ? 'light' : 'dark');
  });

  // Home navigation
  $('btn-open-practice').addEventListener('click', () => {
    renderPracticeSetup();
    showView('view-practice-setup');
  });

  $('btn-open-exam').addEventListener('click', () => {
    showView('view-exam-setup');
  });

  $('btn-quick-failed').addEventListener('click', () => {
    startPractice('failed');
  });

  $('btn-resume').addEventListener('click', resumeSavedPractice);

  $('btn-discard-resume').addEventListener('click', () => {
    clearSavedPractice();
    renderHome();
  });

  // Back to home buttons
  document.querySelectorAll('.back-home').forEach((btn) => {
    btn.addEventListener('click', () => {
      stopTimers();
      renderHome();
      showView('view-home');
    });
  });

  // Practice order selector
  document.querySelectorAll('.seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.seg-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.practiceOrder = btn.dataset.order;
    });
  });

  // Practice scope cards (static ones)
  document.querySelectorAll('[data-practice-scope]').forEach((btn) => {
    btn.addEventListener('click', () => startPractice(btn.dataset.practiceScope));
  });

  // Exam feedback mode toggle
  document.querySelectorAll('.toggle-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.toggle-card').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.examFeedback = btn.dataset.feedback;
    });
  });

  $('btn-start-exam').addEventListener('click', startOfficialExam);

  // Quiz controls
  $('btn-next').addEventListener('click', handleNextQuestion);

  $('btn-exit-quiz').addEventListener('click', () => {
    const s = state.session;
    if (!s) return;
    if (s.mode === 'exam') {
      openConfirmModal(
        '¿Salir del simulacro?',
        'Si sales ahora se perderá este simulacro en curso.',
        () => {
          stopTimers();
          state.session = null;
          renderHome();
          showView('view-home');
        }
      );
    } else {
      savePracticeSession(s);
      stopTimers();
      renderHome();
      showView('view-home');
    }
  });

  // Review filters
  $('rev-filter-wrong').addEventListener('click', () => {
    state.reviewFilter = 'wrong';
    $('rev-filter-wrong').classList.add('active');
    $('rev-filter-all').classList.remove('active');
    renderReviewList();
  });

  $('rev-filter-all').addEventListener('click', () => {
    state.reviewFilter = 'all';
    $('rev-filter-all').classList.add('active');
    $('rev-filter-wrong').classList.remove('active');
    renderReviewList();
  });

  // History clear & progress reset
  $('btn-clear-history').addEventListener('click', () => {
    openConfirmModal(
      '¿Borrar historial de simulacros?',
      'Se eliminará el registro de simulacros anteriores.',
      () => {
        localStorage.removeItem(STORAGE_KEYS.HISTORY);
        renderHome();
      }
    );
  });

  $('btn-reset-progress').addEventListener('click', () => {
    openConfirmModal(
      '¿Reiniciar todo el progreso?',
      'Se borrarán tus preguntas dominadas, fallos y simulacros guardados.',
      () => {
        Object.values(STORAGE_KEYS).forEach((k) => {
          if (k !== STORAGE_KEYS.THEME) localStorage.removeItem(k);
        });
        renderHome();
      }
    );
  });

  // Install help modal
  $('btn-ios-install-help').addEventListener('click', () => {
    $('modal-install').classList.remove('hidden');
  });
  $('btn-close-install-modal').addEventListener('click', () => {
    $('modal-install').classList.add('hidden');
  });
  $('modal-install').querySelector('.modal-backdrop').addEventListener('click', () => {
    $('modal-install').classList.add('hidden');
  });

  // Confirm modal
  $('btn-confirm-cancel').addEventListener('click', closeConfirmModal);
  $('modal-confirm').querySelector('.modal-backdrop').addEventListener('click', closeConfirmModal);
  $('btn-confirm-ok').addEventListener('click', () => {
    const cb = confirmCallback;
    closeConfirmModal();
    if (cb) cb();
  });

  // Keyboard support on desktop (1/2/3 or a/b/c + Enter)
  window.addEventListener('keydown', (e) => {
    if (!$('view-quiz').classList.contains('view-active')) return;
    if (e.key === 'Enter' && !$('btn-next').disabled) {
      e.preventDefault();
      handleNextQuestion();
      return;
    }
    const map = { '1': 'a', '2': 'b', '3': 'c', a: 'a', b: 'b', c: 'c' };
    const opt = map[e.key.toLowerCase()];
    if (opt) {
      const btn = document.querySelector(`.option-btn[data-option="${opt}"]`);
      if (btn && !btn.disabled) btn.click();
    }
  });
}

// ==================== INIT ====================
initTheme();
setupPWA();
wireEvents();
renderHome();
