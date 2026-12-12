import { QUESTIONS, TAREAS, OFFICIAL_EXAM_CONFIG } from './data/questions.js';
import { CHEATSHEETS } from './data/cheatsheets.js';

const STORAGE_KEYS = {
  SRS: 'ccse2027_srs_v2',
  LEGACY_STATS: 'ccse2027_stats_v1',
  HISTORY: 'ccse2027_exam_history_v1',
  SAVED_SESSION: 'ccse2027_saved_practice_v1',
  SETTINGS: 'ccse2027_settings_v2',
  DAILY: 'ccse2027_daily_v2',
  THEME: 'ccse2027_theme_v1',
};

const IDB_NAME = 'ccse2027_device_storage';
const IDB_STORE = 'snapshots';

function openMirrorDB() {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) return reject(new Error('no idb'));
    const req = indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(IDB_STORE)) {
        db.createObjectStore(IDB_STORE);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function mirrorStateToIDB() {
  try {
    const db = await openMirrorDB();
    const snapshot = buildBackupPayload();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).put(snapshot, 'latest');
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch {}
}

async function restoreFromIDBIfNeeded() {
  try {
    const hasLocal = Boolean(localStorage.getItem(STORAGE_KEYS.SRS) || localStorage.getItem(STORAGE_KEYS.HISTORY));
    if (hasLocal) {
      mirrorStateToIDB();
      return;
    }
    const db = await openMirrorDB();
    const snapshot = await new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).get('latest');
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
    db.close();
    if (snapshot && snapshot.srs) {
      applyBackupPayload(snapshot, false);
      renderHome();
    }
  } catch {}
}

async function requestPersistentStorage() {
  try {
    if (navigator.storage && navigator.storage.persist) {
      const already = await navigator.storage.persisted();
      if (!already) await navigator.storage.persist();
    }
  } catch {}
}

const QUESTION_MAP = new Map(QUESTIONS.map((q) => [q.id, q]));

// ==================== APP STATE ====================
const state = {
  activeTab: 'view-home',
  practiceOrder: 'random',
  examFeedback: 'instant', // 'instant' | 'end'
  session: null,
  fcSession: null,
  timerInterval: null,
  questionStartedAt: null,
  lastTickAt: null,
  deferredInstallPrompt: null,
  reviewFilter: 'wrong',
  searchFilter: 'all',
  searchQuery: '',
  audioCtx: null,
};

// ==================== HELPERS ====================
function $(id) {
  return document.getElementById(id);
}

function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function yesterdayKey() {
  const d = new Date(Date.now() - 86400000);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function normalizeText(s) {
  return (s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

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
  return `${m}m ${String(s % 60).padStart(2, '0')}s`;
}

// ==================== STORAGE & SRS ENGINE ====================
function loadSettings() {
  const defaults = {
    sound: true,
    haptics: true,
    autoRead: false,
    examDate: '',
    dailyGoal: 20,
  };
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    if (raw) return { ...defaults, ...JSON.parse(raw) };
  } catch {}
  return defaults;
}

function saveSettings(settings) {
  localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  mirrorStateToIDB();
}

function loadSRS() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SRS);
    if (raw) return JSON.parse(raw);
  } catch {}

  // Migrate v1 stats cleanly if present
  const srs = { items: {}, totalAnswered: 0, totalCorrect: 0 };
  try {
    const leg = JSON.parse(localStorage.getItem(STORAGE_KEYS.LEGACY_STATS) || 'null');
    if (leg) {
      srs.totalAnswered = leg.totalAnswered || 0;
      srs.totalCorrect = leg.totalCorrect || 0;
      (leg.masteredIds || []).forEach((id) => {
        srs.items[id] = { attempts: 1, correct: 1, streak: 1, status: 'mastered', nextReviewAt: Date.now() + 3 * 86400000, starred: false };
      });
      (leg.failedIds || []).forEach((id) => {
        srs.items[id] = { attempts: 1, correct: 0, streak: 0, status: 'failed', nextReviewAt: Date.now(), starred: false };
      });
      saveSRS(srs);
    }
  } catch {}
  return srs;
}

function saveSRS(srs) {
  localStorage.setItem(STORAGE_KEYS.SRS, JSON.stringify(srs));
  mirrorStateToIDB();
}

function getItemSRS(srs, qId) {
  return srs.items[qId] || { attempts: 0, correct: 0, streak: 0, status: 'new', nextReviewAt: 0, starred: false };
}

function recordSRSAnswer(qId, isCorrect) {
  const srs = loadSRS();
  const it = getItemSRS(srs, qId);
  it.attempts += 1;
  it.lastSeenAt = Date.now();
  srs.totalAnswered += 1;

  if (isCorrect) {
    it.correct += 1;
    it.streak += 1;
    it.status = 'mastered';
    // Spaced repetition intervals: 1d, 3d, 7d, 15d, 30d
    const days = [1, 3, 7, 15, 30][Math.min(it.streak - 1, 4)];
    it.nextReviewAt = Date.now() + days * 86400000;
    srs.totalCorrect += 1;
  } else {
    it.streak = 0;
    it.status = 'failed';
    it.nextReviewAt = Date.now() + 10 * 60 * 1000; // Review again soon
  }

  srs.items[qId] = it;
  saveSRS(srs);
  bumpDailyCount(1);
}

function toggleStarred(qId) {
  const srs = loadSRS();
  const it = getItemSRS(srs, qId);
  it.starred = !it.starred;
  srs.items[qId] = it;
  saveSRS(srs);
  return it.starred;
}

function isStarred(qId) {
  const srs = loadSRS();
  return Boolean(srs.items[qId]?.starred);
}

function getSRSLists(srs = loadSRS()) {
  const mastered = [];
  const failed = [];
  const starred = [];
  const due = [];
  const now = Date.now();

  QUESTIONS.forEach((q) => {
    const it = srs.items[q.id];
    if (!it) return;
    if (it.status === 'mastered') mastered.push(q.id);
    if (it.status === 'failed') failed.push(q.id);
    if (it.starred) starred.push(q.id);
    if (it.status === 'failed' || (it.attempts > 0 && it.nextReviewAt <= now)) {
      due.push(q.id);
    }
  });
  return { mastered, failed, starred, due };
}

function buildSmartSessionQuestions(limit = 15) {
  const srs = loadSRS();
  const now = Date.now();

  // Score priority: failed (1000) > overdue (600) > unseen (300) > low streak (100)
  const scored = QUESTIONS.map((q) => {
    const it = srs.items[q.id];
    let score = 0;
    if (!it || it.attempts === 0) {
      score = 300 + Math.random() * 60;
    } else if (it.status === 'failed') {
      score = 1000 + (it.attempts - it.correct) * 20 + Math.random() * 50;
    } else if (it.nextReviewAt <= now) {
      score = 650 + Math.random() * 50;
    } else {
      score = Math.max(10, 150 - it.streak * 25) + Math.random() * 40;
    }
    if (it?.starred) score += 80;
    return { q, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return shuffle(scored.slice(0, limit).map((x) => x.q));
}

// Daily progress & Streak
function loadDaily() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.DAILY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return { lastDate: '', todayCount: 0, streak: 0 };
}

function bumpDailyCount(delta = 1) {
  const d = loadDaily();
  const today = todayKey();
  if (d.lastDate !== today) {
    if (d.lastDate === yesterdayKey()) {
      d.streak = (d.streak || 0) + 1;
    } else {
      d.streak = 1;
    }
    d.lastDate = today;
    d.todayCount = 0;
  }
  d.todayCount += delta;
  localStorage.setItem(STORAGE_KEYS.DAILY, JSON.stringify(d));
  mirrorStateToIDB();
}

function getEffectiveDaily() {
  const d = loadDaily();
  const today = todayKey();
  if (d.lastDate === today) return d;
  if (d.lastDate === yesterdayKey()) return { ...d, todayCount: 0 };
  return { lastDate: '', todayCount: 0, streak: 0 };
}

function loadHistory() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.HISTORY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return [];
}

function saveHistory(history) {
  localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history.slice(0, 20)));
  mirrorStateToIDB();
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
  localStorage.setItem(
    STORAGE_KEYS.SAVED_SESSION,
    JSON.stringify({
      label: session.label,
      questionIds: session.questions.map((q) => q.id),
      index: session.index,
      elapsedSeconds: session.elapsedSeconds,
      answers: session.answers,
      scope: session.scope,
    })
  );
}

function clearSavedPractice() {
  localStorage.removeItem(STORAGE_KEYS.SAVED_SESSION);
}

// Calculate Realistic APTO Probability (0-100%)
function computeReadiness(srs, history) {
  let weightedMastery = 0;
  for (const [tKey, count] of Object.entries(OFFICIAL_EXAM_CONFIG.distribution)) {
    const tId = Number(tKey);
    const qs = QUESTIONS.filter((q) => q.tarea === tId);
    const mCount = qs.filter((q) => srs.items[q.id]?.status === 'mastered').length;
    weightedMastery += (mCount / qs.length) * (count / OFFICIAL_EXAM_CONFIG.totalQuestions);
  }

  let examFactor = weightedMastery;
  if (history.length > 0) {
    const recent = history.slice(0, 5);
    const avgScore = recent.reduce((sum, h) => sum + h.correct / h.total, 0) / recent.length;
    examFactor = avgScore;
  }

  // Blend bank mastery (65%) + recent exam scores (35%), scaled gently for CCSE passing bar (60%)
  const combined = history.length > 0 ? weightedMastery * 0.65 + examFactor * 0.35 : weightedMastery;
  const pct = Math.min(99, Math.round(combined * 100));

  let status = 'Empieza a practicar';
  let desc = 'Domina el banco oficial y haz simulacros para subir tu probabilidad.';
  let level = 'low';

  if (srs.totalAnswered === 0 && history.length === 0) {
    return { pct: 0, status, desc, level };
  }
  if (pct >= 75) {
    status = '¡Listo para el APTO!';
    desc = 'Excelente nivel en las 5 tareas. Haz algún simulacro de repaso antes del examen.';
    level = 'ready';
  } else if (pct >= 45) {
    status = 'Muy buen progreso';
    desc = 'Vas por buen camino. Refuerza tus tareas más bajas y tus preguntas falladas.';
    level = 'mid';
  } else {
    status = 'Calentando motores';
    desc = 'Usa el Repaso Inteligente y las Flashcards para avanzar rápido cada día.';
    level = 'low';
  }

  return { pct, status, desc, level };
}

// ==================== AUDIO (TTS) & SOUND FX & HAPTICS ====================
function stopSpeech() {
  if ('speechSynthesis' in window) {
    try { window.speechSynthesis.cancel(); } catch {}
  }
  document.querySelectorAll('.tool-btn.speaking').forEach((b) => b.classList.remove('speaking'));
}

function speakText(text, btnEl = null) {
  if (!('speechSynthesis' in window)) return;
  const wasSpeaking = btnEl && btnEl.classList.contains('speaking');
  stopSpeech();
  if (wasSpeaking) return;

  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'es-ES';
  utter.rate = 0.98;
  const voices = window.speechSynthesis.getVoices();
  const esVoice = voices.find((v) => v.lang === 'es-ES') || voices.find((v) => v.lang.startsWith('es'));
  if (esVoice) utter.voice = esVoice;

  if (btnEl) {
    btnEl.classList.add('speaking');
    utter.onend = () => btnEl.classList.remove('speaking');
    utter.onerror = () => btnEl.classList.remove('speaking');
  }
  window.speechSynthesis.speak(utter);
}

function speakQuestion(q, btnEl = null) {
  const opts = Object.entries(q.options)
    .map(([k, v]) => `Opción ${k}: ${v}`)
    .join('. ');
  speakText(`${q.question}. ${opts}`, btnEl);
}

function playFeedbackTone(isCorrect) {
  const settings = loadSettings();
  if (settings.haptics && navigator.vibrate) {
    navigator.vibrate(isCorrect ? 18 : [35, 40, 35]);
  }
  if (!settings.sound) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!state.audioCtx) state.audioCtx = new AudioCtx();
    const ctx = state.audioCtx;
    if (ctx.state === 'suspended') ctx.resume();

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    const now = ctx.currentTime;
    if (isCorrect) {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.11);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.start(now);
      osc.stop(now + 0.19);
    } else {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(175, now + 0.16);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.start(now);
      osc.stop(now + 0.21);
    }
  } catch {}
}

// ==================== NAVIGATION ====================
const TAB_VIEWS = new Set(['view-home', 'view-study', 'view-exam-setup', 'view-guide']);

function showView(viewId) {
  stopSpeech();
  document.querySelectorAll('.view').forEach((v) => v.classList.remove('view-active'));
  $(viewId).classList.add('view-active');

  const showBar = TAB_VIEWS.has(viewId);
  $('bottom-nav').classList.toggle('hidden', !showBar);
  if (showBar) {
    state.activeTab = viewId;
    document.querySelectorAll('.tab-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.tab === viewId);
    });
  }

  window.scrollTo({ top: 0, behavior: 'instant' });
}

function goHome() {
  stopTimers();
  stopSpeech();
  renderHome();
  showView('view-home');
}

// ==================== THEME ====================
function initTheme() {
  const saved = localStorage.getItem(STORAGE_KEYS.THEME);
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(saved || (prefersDark ? 'dark' : 'light'));
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(STORAGE_KEYS.THEME, theme);
  const cb = $('set-dark-mode');
  if (cb) cb.checked = theme === 'dark';
}

// ==================== RENDER: HOME ====================
function renderHome() {
  const srs = loadSRS();
  const lists = getSRSLists(srs);
  const history = loadHistory();
  const settings = loadSettings();
  const daily = getEffectiveDaily();
  const savedPractice = loadSavedPractice();

  // Readiness ring
  const r = computeReadiness(srs, history);
  const circ = 263.89;
  const ring = $('readiness-ring');
  ring.style.strokeDashoffset = String(circ * (1 - r.pct / 100));
  ring.classList.remove('ready', 'mid');
  if (r.level === 'ready') ring.classList.add('ready');
  else if (r.level === 'mid') ring.classList.add('mid');

  $('readiness-pct').textContent = `${r.pct}%`;
  $('readiness-status').textContent = r.status;
  $('readiness-desc').textContent = r.desc;

  // Daily goal & streak
  const goal = settings.dailyGoal || 20;
  const doneToday = daily.todayCount || 0;
  const goalPct = Math.min(100, Math.round((doneToday / goal) * 100));
  $('daily-goal-label').innerHTML = `Meta de hoy: <strong>${doneToday} / ${goal}</strong>`;
  $('daily-goal-fill').style.width = `${goalPct}%`;
  $('streak-text').textContent = `${daily.streak || 0} ${daily.streak === 1 ? 'día' : 'días'}`;

  // Exam countdown
  if (settings.examDate) {
    const target = new Date(settings.examDate + 'T00:00:00');
    const diffDays = Math.ceil((target.getTime() - new Date().setHours(0, 0, 0, 0)) / 86400000);
    const remaining = Math.max(0, QUESTIONS.length - lists.mastered.length);
    if (diffDays > 0) {
      const rec = Math.max(5, Math.ceil(remaining / diffDays));
      $('exam-date-text').textContent = `Faltan ${diffDays} días · Sugerido: ${rec} preg/día`;
    } else if (diffDays === 0) {
      $('exam-date-text').textContent = '¡Hoy es tu examen CCSE! ¡Mucho éxito!';
    } else {
      $('exam-date-text').textContent = 'Actualizar fecha de examen';
    }
  } else {
    $('exam-date-text').textContent = 'Fijar fecha de tu examen CCSE';
  }

  // Stats strip
  $('stat-mastered').innerHTML = `${lists.mastered.length}<small>/${QUESTIONS.length}</small>`;
  $('stat-accuracy').textContent = srs.totalAnswered > 0 ? `${Math.round((srs.totalCorrect / srs.totalAnswered) * 100)}%` : '—';
  $('stat-exams').textContent = String(history.filter((h) => h.apto).length);

  // Smart pill
  $('smart-due-pill').textContent = lists.due.length > 0 ? `${lists.due.length} pendientes` : '15 preg.';

  // Resume card
  if (savedPractice && savedPractice.questionIds?.length > 0 && savedPractice.index < savedPractice.questionIds.length) {
    $('resume-card').classList.remove('hidden');
    $('resume-title').textContent = savedPractice.label || 'Práctica en curso';
    $('resume-meta').textContent = `Pregunta ${savedPractice.index + 1} de ${savedPractice.questionIds.length} · ${formatTime(savedPractice.elapsedSeconds || 0)}`;
  } else {
    $('resume-card').classList.add('hidden');
  }

  // Shortcuts
  if (lists.failed.length > 0) {
    $('btn-quick-failed').classList.remove('hidden');
    $('home-failed-count').textContent = String(lists.failed.length);
  } else {
    $('btn-quick-failed').classList.add('hidden');
  }

  if (lists.starred.length > 0) {
    $('btn-quick-starred').classList.remove('hidden');
    $('home-starred-count').textContent = String(lists.starred.length);
  } else {
    $('btn-quick-starred').classList.add('hidden');
  }

  // Tarea Mastery Map
  const mapEl = $('home-tarea-map');
  mapEl.innerHTML = '';
  Object.values(TAREAS).forEach((t) => {
    const tQs = QUESTIONS.filter((q) => q.tarea === t.id);
    const mCount = tQs.filter((q) => srs.items[q.id]?.status === 'mastered').length;
    const pct = Math.round((mCount / tQs.length) * 100);
    const btn = document.createElement('button');
    btn.className = 'tmap-btn';
    btn.innerHTML = `
      <div class="tmap-top">
        <span class="tmap-name"><strong>${t.short}:</strong> ${t.name.split('.')[0]}</span>
        <strong>${mCount}/${tQs.length} (${pct}%)</strong>
      </div>
      <div class="tb-bar"><div class="tb-fill ${pct >= 60 ? 'good' : ''}" style="width:${pct}%"></div></div>
    `;
    btn.addEventListener('click', () => startPractice(`tarea-${t.id}`));
    mapEl.appendChild(btn);
  });
}

// ==================== RENDER: STUDY TAB ====================
function renderStudyTab() {
  const srs = loadSRS();
  const lists = getSRSLists(srs);
  const unmastered = QUESTIONS.length - lists.mastered.length;

  $('badge-unmastered').textContent = String(unmastered);
  $('badge-failed').textContent = String(lists.failed.length);
  $('badge-starred').textContent = String(lists.starred.length);

  $('choice-failed').disabled = lists.failed.length === 0;
  $('choice-starred').disabled = lists.starred.length === 0;
  $('btn-fc-failed').disabled = lists.failed.length === 0;
  $('btn-fc-starred').disabled = lists.starred.length === 0;

  const unmBtn = document.querySelector('[data-practice-scope="unmastered"]');
  if (unmBtn) unmBtn.disabled = unmastered === 0;

  const container = $('tarea-options');
  container.innerHTML = '';
  Object.values(TAREAS).forEach((t) => {
    const masteredInTarea = QUESTIONS.filter((q) => q.tarea === t.id && srs.items[q.id]?.status === 'mastered').length;
    const btn = document.createElement('button');
    btn.className = 'choice-card';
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

// ==================== RENDER: EXAM TAB ====================
function renderExamTab() {
  const history = loadHistory();
  if (history.length > 0) {
    $('history-section').classList.remove('hidden');
    const list = $('history-list');
    list.innerHTML = '';
    history.slice(0, 10).forEach((item) => {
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
        <div class="history-meta inline-ico">
          <img src="./assets/fluent/clock.svg" class="fi fi-sm" alt="" aria-hidden="true" />
          <span>${formatTime(item.durationSeconds)} · ${dateStr}</span>
        </div>
      `;
      list.appendChild(row);
    });
  } else {
    $('history-section').classList.add('hidden');
  }
}

// ==================== RENDER: GUIDE TAB (SEARCH + CHEATSHEETS) ====================
function renderCheatsheets() {
  const list = $('cheatsheets-list');
  if (list.childElementCount > 0) return;
  CHEATSHEETS.forEach((sheet, idx) => {
    const det = document.createElement('details');
    det.className = 'cheat-card';
    if (idx === 0) det.open = true;
    det.innerHTML = `
      <summary class="cheat-summary">
        <img src="./assets/fluent/${sheet.icon}.svg" class="fi fi-lg" alt="" aria-hidden="true" />
        <span class="cheat-title-wrap">
          <span class="cheat-tarea">${sheet.tarea}</span>
          <span>${sheet.title}</span>
        </span>
        <span>▾</span>
      </summary>
      <div class="cheat-body">
        ${sheet.items.map((it) => `<div class="cheat-row"><strong>${it.k}</strong><span>${it.v}</span></div>`).join('')}
      </div>
    `;
    list.appendChild(det);
  });
}

function renderSearchResults() {
  const srs = loadSRS();
  const qNorm = normalizeText(state.searchQuery.trim());
  const f = state.searchFilter;

  const filtered = QUESTIONS.filter((q) => {
    const it = srs.items[q.id];
    if (f === 'starred' && !it?.starred) return false;
    if (f === 'failed' && it?.status !== 'failed') return false;
    if (['1', '2', '3', '4', '5'].includes(f) && q.tarea !== Number(f)) return false;

    if (!qNorm) return true;
    const haystack = normalizeText(
      `${q.id} ${q.question} ${Object.values(q.options).join(' ')} ${q.explanation || ''}`
    );
    return haystack.includes(qNorm);
  });

  $('search-count').textContent = `Mostrando ${filtered.length} de ${QUESTIONS.length} preguntas`;
  const container = $('search-results');
  container.innerHTML = '';

  if (filtered.length === 0) {
    container.innerHTML = '<p class="muted" style="text-align:center;padding:18px 0;">No se encontraron preguntas con ese filtro.</p>';
    return;
  }

  // Render first 60 for ultra-snappy mobile scroll, plus "Mostrar todas" button if more
  const slice = filtered.slice(0, 60);
  const appendCard = (q) => {
    const starred = Boolean(srs.items[q.id]?.starred);
    const card = document.createElement('div');
    card.className = 's-card';
    card.innerHTML = `
      <div class="s-card-head">
        <div>
          <span class="q-badge">${TAREAS[q.tarea].short}</span>
          <span class="q-id">#${q.id}</span>
        </div>
        <div class="q-tools">
          <button class="tool-btn s-speak" aria-label="Escuchar">
            <img src="./assets/fluent/headphones.svg" class="fi" alt="" aria-hidden="true" />
          </button>
          <button class="tool-btn s-star ${starred ? 'active-star' : ''}" aria-label="Favorita">
            <img src="./assets/fluent/star.svg" class="fi fi-muted" alt="" aria-hidden="true" />
          </button>
        </div>
      </div>
      <div class="s-card-q">${q.question}</div>
      <div class="s-card-ans">✓ ${q.answer.toUpperCase()}. ${q.options[q.answer]}</div>
      ${q.explanation ? `<div class="s-card-exp inline-ico" style="align-items:flex-start;"><img src="./assets/fluent/lightbulb.svg" class="fi fi-sm" style="margin-top:2px;" alt="" aria-hidden="true" /><span>${q.explanation}</span></div>` : ''}
    `;
    card.querySelector('.s-speak').addEventListener('click', (e) => {
      speakText(`${q.question}. Respuesta correcta: ${q.options[q.answer]}. ${q.explanation || ''}`, e.currentTarget);
    });
    card.querySelector('.s-star').addEventListener('click', (e) => {
      const nowStar = toggleStarred(q.id);
      e.currentTarget.classList.toggle('active-star', nowStar);
    });
    container.appendChild(card);
  };

  slice.forEach(appendCard);

  if (filtered.length > 60) {
    const moreBtn = document.createElement('button');
    moreBtn.className = 'btn btn-outline btn-block';
    moreBtn.textContent = `Mostrar las ${filtered.length - 60} restantes`;
    moreBtn.addEventListener('click', () => {
      moreBtn.remove();
      filtered.slice(60).forEach(appendCard);
    });
    container.appendChild(moreBtn);
  }
}

// ==================== START PRACTICE / EXAM ====================
function startPractice(scope, customIds = null, customLabel = null) {
  const srs = loadSRS();
  const lists = getSRSLists(srs);
  let pool = [];
  let label = customLabel || 'Práctica';

  if (customIds) {
    pool = customIds.map((id) => QUESTION_MAP.get(id)).filter(Boolean);
  } else if (scope === 'smart') {
    pool = buildSmartSessionQuestions(15);
    label = 'Repaso Inteligente';
  } else if (scope === 'all') {
    pool = [...QUESTIONS];
    label = 'Práctica completa (300)';
  } else if (scope === 'unmastered') {
    pool = QUESTIONS.filter((q) => !lists.mastered.includes(q.id));
    label = 'Preguntas pendientes';
  } else if (scope === 'failed') {
    pool = QUESTIONS.filter((q) => lists.failed.includes(q.id));
    label = 'Repaso de fallos';
  } else if (scope === 'starred') {
    pool = QUESTIONS.filter((q) => lists.starred.includes(q.id));
    label = 'Preguntas favoritas';
  } else if (scope.startsWith('tarea-')) {
    const tId = Number(scope.split('-')[1]);
    pool = QUESTIONS.filter((q) => q.tarea === tId);
    label = TAREAS[tId].short;
  }

  if (pool.length === 0) return;

  const ordered =
    scope === 'smart'
      ? pool
      : state.practiceOrder === 'random'
      ? shuffle(pool)
      : pool.sort((a, b) => a.id - b.id);

  state.session = {
    mode: 'practice',
    scope,
    label,
    instantFeedback: true,
    questions: ordered,
    index: 0,
    answers: {},
    flagged: new Set(),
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
    flagged: new Set(),
    elapsedSeconds: saved.elapsedSeconds || 0,
    timeLimitSeconds: null,
    currentAnswered: false,
  };
  enterQuizView();
}

function generateOfficialExamQuestions() {
  const examList = [];
  for (const [tareaKey, count] of Object.entries(OFFICIAL_EXAM_CONFIG.distribution)) {
    const pool = QUESTIONS.filter((q) => q.tarea === Number(tareaKey));
    examList.push(...shuffle(pool).slice(0, count));
  }
  return examList;
}

function startOfficialExam() {
  state.session = {
    mode: 'exam',
    scope: 'official',
    label: 'Simulacro Oficial CCSE',
    instantFeedback: state.examFeedback === 'instant',
    questions: generateOfficialExamQuestions(),
    index: 0,
    answers: {},
    flagged: new Set(),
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
    state.session.elapsedSeconds += (now - state.lastTickAt) / 1000;
    state.lastTickAt = now;
    updateTimerUI();

    if (state.session.mode === 'exam' && state.session.timeLimitSeconds !== null) {
      if (state.session.timeLimitSeconds - state.session.elapsedSeconds <= 0) {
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

  if (s.mode === 'exam' && s.timeLimitSeconds !== null) {
    const remaining = Math.max(0, Math.ceil(s.timeLimitSeconds - s.elapsedSeconds));
    timerMain.textContent = formatTime(remaining);
    timerPill.classList.remove('warn', 'danger');
    if (remaining <= 60) timerPill.classList.add('danger');
    else if (remaining <= 300) timerPill.classList.add('warn');
  } else {
    timerPill.classList.remove('warn', 'danger');
    timerMain.textContent = formatTime(s.elapsedSeconds);
  }

  const qSec = state.questionStartedAt ? Math.floor((Date.now() - state.questionStartedAt) / 1000) : 0;
  $('question-timer').textContent = `${qSec}s`;
}

function renderCurrentQuestion() {
  stopSpeech();
  const s = state.session;
  const q = s.questions[s.index];
  const total = s.questions.length;
  const existing = s.answers[q.id];
  const isExam = s.mode === 'exam';
  const isStrict = isExam && !s.instantFeedback;

  s.currentAnswered = Boolean(existing && s.instantFeedback);
  state.questionStartedAt = Date.now();

  $('quiz-mode-label').textContent = s.label;
  $('quiz-counter').textContent = `${s.index + 1} / ${total}`;

  const progressPct = Math.round((s.index / total) * 100);
  $('quiz-progress-bar').style.width = `${progressPct}%`;
  document.querySelector('.progress-track').setAttribute('aria-valuenow', String(progressPct));

  // Exam Sheet button & Flag button
  $('btn-open-sheet').classList.toggle('hidden', !isExam);
  $('btn-flag-q').classList.toggle('hidden', !isExam);
  if (isExam) {
    $('sheet-answered-count').textContent = `${Object.keys(s.answers).length}/${total}`;
    $('btn-flag-q').classList.toggle('active-flag', s.flagged.has(q.id));
  }

  // Star button
  const starred = isStarred(q.id);
  $('btn-star-q').classList.toggle('active-star', starred);

  const tareaInfo = TAREAS[q.tarea];
  $('q-tarea-badge').textContent = `${tareaInfo.short} · ${tareaInfo.type === 'vf' ? 'V/F' : 'Opción múltiple'}`;
  $('q-id-badge').textContent = `#${q.id}`;

  // Live score
  const liveScoreEl = $('q-score-live');
  if (s.instantFeedback) {
    const vals = Object.values(s.answers);
    const right = vals.filter((a) => a.correct).length;
    liveScoreEl.textContent = `✓ ${right} · ✗ ${vals.length - right}`;
    liveScoreEl.classList.remove('hidden');
  } else {
    liveScoreEl.classList.add('hidden');
  }

  $('q-text').textContent = q.question;

  // Options
  const list = $('options-list');
  list.innerHTML = '';
  Object.keys(q.options).forEach((key) => {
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

  // Feedback box
  const feedbackBox = $('feedback-box');
  feedbackBox.classList.add('hidden');
  feedbackBox.classList.remove('is-correct', 'is-wrong');

  // Footer mode
  $('footer-instant').classList.toggle('hidden', isStrict);
  $('footer-strict').classList.toggle('hidden', !isStrict);

  const isLast = s.index === total - 1;
  if (isStrict) {
    $('btn-prev-strict').disabled = s.index === 0;
    $('btn-next-strict').classList.toggle('hidden', isLast);
    $('btn-finish-strict').classList.toggle('hidden', !isLast);
    if (existing) {
      document.querySelectorAll('.option-btn').forEach((btn) => {
        const chosen = btn.dataset.option === existing.selected;
        btn.classList.toggle('selected', chosen);
        btn.setAttribute('aria-checked', String(chosen));
      });
    }
  } else {
    const btnNext = $('btn-next');
    btnNext.textContent = isLast ? 'Ver resultados →' : 'Continuar →';
    btnNext.disabled = !existing;
    if (existing) {
      applyAnswerVisuals(q, existing.selected);
    }
  }

  updateTimerUI();

  if (loadSettings().autoRead) {
    speakQuestion(q, $('btn-speak-q'));
  }
}

function handleOptionSelect(selectedKey) {
  const s = state.session;
  const q = s.questions[s.index];
  if (s.instantFeedback && s.currentAnswered) return;

  const timeSec = Math.max(1, Math.round((Date.now() - state.questionStartedAt) / 1000));
  const isCorrect = selectedKey === q.answer;

  s.answers[q.id] = { selected: selectedKey, correct: isCorrect, timeSec };

  if (s.mode === 'exam') {
    $('sheet-answered-count').textContent = `${Object.keys(s.answers).length}/${s.questions.length}`;
  }

  if (s.instantFeedback) {
    s.currentAnswered = true;
    recordSRSAnswer(q.id, isCorrect);
    playFeedbackTone(isCorrect);
    applyAnswerVisuals(q, selectedKey);

    const vals = Object.values(s.answers);
    const right = vals.filter((a) => a.correct).length;
    $('q-score-live').textContent = `✓ ${right} · ✗ ${vals.length - right}`;

    if (s.mode === 'practice') savePracticeSession(s);
    $('btn-next').disabled = false;
  } else {
    if (loadSettings().haptics && navigator.vibrate) navigator.vibrate(12);
    document.querySelectorAll('.option-btn').forEach((btn) => {
      const isChosen = btn.dataset.option === selectedKey;
      btn.classList.toggle('selected', isChosen);
      btn.setAttribute('aria-checked', String(isChosen));
    });
  }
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
    $('feedback-detail').textContent = `Respondida en ${state.session.answers[q.id]?.timeSec || 1}s.`;
  } else {
    feedbackBox.classList.add('is-wrong');
    $('feedback-icon').textContent = '✕';
    $('feedback-title').textContent = 'Respuesta incorrecta';
    $('feedback-detail').textContent = `La correcta es ${q.answer.toUpperCase()}: ${q.options[q.answer]}`;
  }

  if (q.explanation) {
    $('feedback-explanation').classList.remove('hidden');
    $('feedback-explanation-text').textContent = q.explanation;
  } else {
    $('feedback-explanation').classList.add('hidden');
  }
}

function handleNextQuestion() {
  const s = state.session;
  if (!s) return;
  if (s.index < s.questions.length - 1) {
    s.index += 1;
    if (s.mode === 'practice') savePracticeSession(s);
    renderCurrentQuestion();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    requestFinishExamOrPractice();
  }
}

function requestFinishExamOrPractice() {
  const s = state.session;
  if (!s) return;
  if (s.mode === 'exam') {
    const unanswered = s.questions.length - Object.keys(s.answers).length;
    if (unanswered > 0) {
      openConfirmModal(
        `Te ${unanswered === 1 ? 'falta 1 pregunta' : `faltan ${unanswered} preguntas`} sin responder`,
        'En el examen oficial CCSE los fallos NO restan puntos. Te conviene responder todas antes de entregar. ¿Quieres entregar igualmente?',
        () => finishSession(false)
      );
      return;
    }
  }
  finishSession(false);
}

// ==================== EXAM SHEET 1-25 MODAL ====================
function openExamSheet() {
  const s = state.session;
  if (!s || s.mode !== 'exam') return;

  const answeredCount = Object.keys(s.answers).length;
  const blankCount = s.questions.length - answeredCount;
  $('sheet-summary').textContent = `Respondidas: ${answeredCount} · En blanco: ${blankCount} · Dudas: ${s.flagged.size}`;

  const grid = $('sheet-grid');
  grid.innerHTML = '';
  s.questions.forEach((q, idx) => {
    const cell = document.createElement('button');
    cell.className = 'sheet-cell';
    cell.textContent = String(idx + 1);
    const ans = s.answers[q.id];
    if (idx === s.index) cell.classList.add('current');
    if (ans) {
      if (s.instantFeedback) {
        cell.classList.add(ans.correct ? 'is-ok' : 'is-bad');
      } else {
        cell.classList.add('answered');
      }
    }
    if (s.flagged.has(q.id)) cell.classList.add('flagged');

    cell.addEventListener('click', () => {
      s.index = idx;
      $('modal-sheet').classList.add('hidden');
      renderCurrentQuestion();
    });
    grid.appendChild(cell);
  });

  $('modal-sheet').classList.remove('hidden');
}

// ==================== FLASHCARDS ENGINE ====================
function startFlashcards(scope) {
  const srs = loadSRS();
  const lists = getSRSLists(srs);
  let pool = [];
  let label = 'Flashcards';

  if (scope === 'smart') {
    pool = buildSmartSessionQuestions(25);
    label = 'Flashcards Inteligentes';
  } else if (scope === 'all') {
    pool = shuffle(QUESTIONS);
    label = 'Flashcards · Todas (300)';
  } else if (scope === 'failed') {
    pool = shuffle(QUESTIONS.filter((q) => lists.failed.includes(q.id)));
    label = 'Flashcards · Falladas';
  } else if (scope === 'starred') {
    pool = shuffle(QUESTIONS.filter((q) => lists.starred.includes(q.id)));
    label = 'Flashcards · Favoritas';
  }

  if (pool.length === 0) return;

  state.fcSession = {
    label,
    questions: pool,
    index: 0,
    known: 0,
    review: 0,
  };

  showView('view-flashcards');
  renderFlashcard();
}

function renderFlashcard() {
  stopSpeech();
  const fc = state.fcSession;
  if (!fc) return;
  const q = fc.questions[fc.index];
  const total = fc.questions.length;

  $('fc-mode-label').textContent = fc.label;
  $('fc-counter').textContent = `${fc.index + 1} / ${total}`;
  $('fc-progress-bar').style.width = `${Math.round((fc.index / total) * 100)}%`;

  $('fc-card').classList.remove('flipped');
  $('fc-tarea-badge').textContent = TAREAS[q.tarea].short;
  $('fc-id-badge').textContent = `#${q.id}`;
  $('fc-id-badge-back').textContent = `#${q.id}`;
  $('fc-question').textContent = q.question;

  const prev = $('fc-options-preview');
  prev.innerHTML = Object.entries(q.options)
    .map(([k, v]) => `<li><strong>${k.toUpperCase()}.</strong> ${v}</li>`)
    .join('');

  $('fc-answer').textContent = `${q.answer.toUpperCase()}. ${q.options[q.answer]}`;
  $('fc-explanation').textContent = q.explanation || 'Consulta el Manual CCSE 2027 para ampliar este tema.';

  const starred = isStarred(q.id);
  $('btn-fc-star').classList.toggle('active-star', starred);
}

function advanceFlashcard(knewIt) {
  const fc = state.fcSession;
  if (!fc) return;
  const q = fc.questions[fc.index];
  recordSRSAnswer(q.id, knewIt);
  playFeedbackTone(knewIt);
  if (knewIt) fc.known += 1;
  else fc.review += 1;

  if (fc.index < fc.questions.length - 1) {
    fc.index += 1;
    renderFlashcard();
  } else {
    openConfirmModal(
      '¡Tanda de flashcards completada!',
      `Dominadas: ${fc.known} · Para repasar: ${fc.review}. ¿Quieres empezar otra tanda inteligente?`,
      () => startFlashcards('smart')
    );
    goHome();
  }
}

// ==================== RESULTS ====================
function finishSession(timedOut = false) {
  stopTimers();
  stopSpeech();
  const s = state.session;
  if (!s) return;

  if (!s.instantFeedback) {
    s.questions.forEach((q) => {
      const a = s.answers[q.id];
      if (a) recordSRSAnswer(q.id, a.correct);
    });
  }

  if (s.mode === 'practice') clearSavedPractice();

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
    history.unshift({ date: Date.now(), correct, total, apto, durationSeconds, timedOut });
    saveHistory(history);
  }

  $('results-header-title').textContent = isExam ? 'Resultado del Simulacro' : 'Práctica completada';
  $('results-header-sub').textContent = timedOut ? 'Se agotó el tiempo oficial de 45 min' : s.label;

  const verdictCard = $('verdict-card');
  verdictCard.classList.remove('apto', 'no-apto', 'practice');
  if (isExam) {
    verdictCard.classList.add(apto ? 'apto' : 'no-apto');
    $('verdict-badge').textContent = apto ? '✓ APTO' : '✕ NO APTO';
    $('verdict-subtitle').textContent = apto
      ? `${pct}% de aciertos · ¡Superaste el mínimo oficial de ${OFFICIAL_EXAM_CONFIG.passingScore}/${total}!`
      : `${pct}% de aciertos · Necesitas mínimo ${OFFICIAL_EXAM_CONFIG.passingScore}/${total} (60%) para aprobar.`;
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
        <div class="tb-bar"><div class="tb-fill ${tPct >= 60 ? 'good' : ''}" style="width: ${tPct}%"></div></div>
      `;
      tbContainer.appendChild(row);
    });

  const btnMissed = $('btn-retry-missed');
  if (missedIds.length > 0) {
    btnMissed.classList.remove('hidden');
    $('missed-count').textContent = String(missedIds.length);
    btnMissed.onclick = () => startPractice('custom-missed', missedIds, 'Repaso de fallos');
  } else {
    btnMissed.classList.add('hidden');
  }

  const btnRepeat = $('btn-repeat-mode');
  btnRepeat.innerHTML = isExam
    ? '<img src="./assets/fluent/clock-alarm.svg" class="fi" alt="" aria-hidden="true" /> Nuevo simulacro oficial'
    : '<img src="./assets/fluent/book-open-lightbulb.svg" class="fi" alt="" aria-hidden="true" /> Nuevo repaso inteligente';
  btnRepeat.onclick = () => {
    if (isExam) startOfficialExam();
    else startPractice('smart');
  };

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
    const chosenText = a ? `${a.selected.toUpperCase()}. ${q.options[a.selected]}` : 'Sin responder';
    const correctText = `${q.answer.toUpperCase()}. ${q.options[q.answer]}`;

    el.innerHTML = `
      <div class="review-meta">
        <span>${TAREAS[q.tarea].short} · #${q.id}</span>
        <span>${a ? `${a.timeSec}s` : 'En blanco'}</span>
      </div>
      <div class="review-q">${q.question}</div>
      <div class="review-ans">
        ${!isRight ? `<span class="bad">✕ Tu respuesta: ${chosenText}</span>` : ''}
        <span class="good">✓ Correcta: ${correctText}</span>
      </div>
      ${q.explanation ? `<div class="review-exp inline-ico" style="align-items:flex-start;"><img src="./assets/fluent/lightbulb.svg" class="fi fi-sm" style="margin-top:2px;" alt="" aria-hidden="true" /><span>${q.explanation}</span></div>` : ''}
    `;
    list.appendChild(el);
  });
}

// ==================== SETTINGS & BACKUP ====================
function openSettingsModal() {
  const settings = loadSettings();
  $('set-dark-mode').checked = document.documentElement.getAttribute('data-theme') === 'dark';
  $('set-sound').checked = settings.sound;
  $('set-haptics').checked = settings.haptics;
  $('set-autoread').checked = settings.autoRead;
  $('set-exam-date').value = settings.examDate || '';
  $('set-daily-goal').value = String(settings.dailyGoal || 20);
  $('backup-import-box').classList.add('hidden');
  $('backup-msg').classList.add('hidden');
  $('modal-settings').classList.remove('hidden');

  if (navigator.storage && navigator.storage.persisted) {
    navigator.storage.persisted().then((persisted) => {
      $('storage-status-text').textContent = persisted
        ? '✓ Almacenamiento persistente protegido en este celular (localStorage + IndexedDB).'
        : '✓ Progreso guardado localmente en este celular (localStorage + IndexedDB).';
    }).catch(() => {});
  }
}

function buildBackupPayload() {
  return {
    app: 'CCSE-2027',
    v: 2,
    exportedAt: new Date().toISOString(),
    srs: loadSRS(),
    history: loadHistory(),
    settings: loadSettings(),
    daily: loadDaily(),
  };
}

function applyBackupPayload(parsed, syncMirror = true) {
  if (!parsed || !parsed.srs) throw new Error('invalid');
  localStorage.setItem(STORAGE_KEYS.SRS, JSON.stringify(parsed.srs));
  if (parsed.history) localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(parsed.history.slice(0, 20)));
  if (parsed.settings) localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(parsed.settings));
  if (parsed.daily) localStorage.setItem(STORAGE_KEYS.DAILY, JSON.stringify(parsed.daily));
  if (syncMirror) mirrorStateToIDB();
}

function downloadBackupFile() {
  const payload = buildBackupPayload();
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `ccse-2027-progreso-${todayKey()}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  const msg = $('backup-msg');
  msg.classList.remove('hidden');
  msg.textContent = `✓ Archivo ccse-2027-progreso-${todayKey()}.json guardado en tu celular.`;
}

function handleUploadBackupFile(file) {
  if (!file) return;
  const msg = $('backup-msg');
  msg.classList.remove('hidden');
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result || ''));
      applyBackupPayload(parsed, true);
      msg.textContent = '✓ Progreso restaurado correctamente desde el archivo.';
      renderHome();
      renderStudyTab();
      renderExamTab();
    } catch {
      msg.textContent = '✕ El archivo seleccionado no es un respaldo válido de CCSE 2027.';
    }
  };
  reader.readAsText(file);
}

function exportBackupCode() {
  const code = btoa(unescape(encodeURIComponent(JSON.stringify(buildBackupPayload()))));
  const msg = $('backup-msg');
  msg.classList.remove('hidden');
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(code).then(
      () => { msg.textContent = '✓ Código copiado al portapapeles. Guárdalo en tus notas o WhatsApp.'; },
      () => {
        $('backup-import-box').classList.remove('hidden');
        $('backup-textarea').value = code;
        msg.textContent = 'Copia el código mostrado abajo.';
      }
    );
  } else {
    $('backup-import-box').classList.remove('hidden');
    $('backup-textarea').value = code;
    msg.textContent = 'Copia el código mostrado abajo.';
  }
}

function applyBackupCode() {
  const raw = $('backup-textarea').value.trim();
  const msg = $('backup-msg');
  msg.classList.remove('hidden');
  try {
    const parsed = JSON.parse(decodeURIComponent(escape(atob(raw))));
    applyBackupPayload(parsed, true);
    msg.textContent = '✓ Progreso restaurado con éxito.';
    renderHome();
    renderStudyTab();
    renderExamTab();
  } catch {
    msg.textContent = '✕ El código no es válido. Verifica que esté completo.';
  }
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

// ==================== PWA ====================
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
    if (outcome === 'accepted') $('install-banner').classList.add('hidden');
    state.deferredInstallPrompt = null;
  });
}

// ==================== EVENT WIRING ====================
function wireEvents() {
  // Bottom Tab Bar
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      if (target === 'view-home') renderHome();
      else if (target === 'view-study') renderStudyTab();
      else if (target === 'view-exam-setup') renderExamTab();
      else if (target === 'view-guide') {
        renderSearchResults();
        renderCheatsheets();
      }
      showView(target);
    });
  });

  // Home CTA buttons
  $('btn-home-smart').addEventListener('click', () => startPractice('smart'));
  $('btn-home-exam').addEventListener('click', () => { renderExamTab(); showView('view-exam-setup'); });
  $('btn-home-practice').addEventListener('click', () => { renderStudyTab(); showView('view-study'); });
  $('btn-quick-failed').addEventListener('click', () => startPractice('failed'));
  $('btn-quick-starred').addEventListener('click', () => startPractice('starred'));
  $('btn-exam-date-chip').addEventListener('click', openSettingsModal);
  $('btn-open-guide-from-home').addEventListener('click', () => {
    renderCheatsheets();
    $('guide-tab-cheats').click();
    showView('view-guide');
  });

  // Resume
  $('btn-resume').addEventListener('click', resumeSavedPractice);
  $('btn-discard-resume').addEventListener('click', () => {
    clearSavedPractice();
    renderHome();
  });

  // Back home
  document.querySelectorAll('.back-home').forEach((b) => b.addEventListener('click', goHome));

  // Study tab: Flashcards & Practice scopes
  document.querySelectorAll('[data-fc-scope]').forEach((btn) => {
    btn.addEventListener('click', () => startFlashcards(btn.dataset.fcScope));
  });
  document.querySelectorAll('[data-order]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-order]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.practiceOrder = btn.dataset.order;
    });
  });
  document.querySelectorAll('[data-practice-scope]').forEach((btn) => {
    btn.addEventListener('click', () => startPractice(btn.dataset.practiceScope));
  });

  // Exam tab
  document.querySelectorAll('.toggle-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.toggle-card').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.examFeedback = btn.dataset.feedback;
    });
  });
  $('btn-start-exam').addEventListener('click', startOfficialExam);
  $('btn-clear-history').addEventListener('click', () => {
    openConfirmModal('¿Borrar historial?', 'Se eliminará el registro de simulacros anteriores.', () => {
      localStorage.removeItem(STORAGE_KEYS.HISTORY);
      renderExamTab();
      renderHome();
    });
  });

  // Guide tab
  document.querySelectorAll('[data-guide-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-guide-tab]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const isSearch = btn.dataset.guideTab === 'search';
      $('guide-pane-search').classList.toggle('hidden', !isSearch);
      $('guide-pane-cheats').classList.toggle('hidden', isSearch);
      if (isSearch) renderSearchResults();
      else renderCheatsheets();
    });
  });

  $('search-input').addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    $('btn-clear-search').classList.toggle('hidden', !state.searchQuery);
    renderSearchResults();
  });
  $('btn-clear-search').addEventListener('click', () => {
    state.searchQuery = '';
    $('search-input').value = '';
    $('btn-clear-search').classList.add('hidden');
    renderSearchResults();
  });
  document.querySelectorAll('[data-sfilter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-sfilter]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.searchFilter = btn.dataset.sfilter;
      renderSearchResults();
    });
  });

  // Quiz controls
  $('btn-next').addEventListener('click', handleNextQuestion);
  $('btn-prev-strict').addEventListener('click', () => {
    if (state.session && state.session.index > 0) {
      state.session.index -= 1;
      renderCurrentQuestion();
    }
  });
  $('btn-next-strict').addEventListener('click', () => {
    if (state.session && state.session.index < state.session.questions.length - 1) {
      state.session.index += 1;
      renderCurrentQuestion();
    }
  });
  $('btn-finish-strict').addEventListener('click', requestFinishExamOrPractice);
  $('btn-open-sheet').addEventListener('click', openExamSheet);
  $('btn-sheet-strict').addEventListener('click', openExamSheet);
  $('btn-close-sheet').addEventListener('click', () => $('modal-sheet').classList.add('hidden'));
  $('modal-sheet').querySelector('.modal-backdrop').addEventListener('click', () => $('modal-sheet').classList.add('hidden'));
  $('btn-sheet-submit').addEventListener('click', () => {
    $('modal-sheet').classList.add('hidden');
    requestFinishExamOrPractice();
  });

  $('btn-speak-q').addEventListener('click', () => {
    if (!state.session) return;
    speakQuestion(state.session.questions[state.session.index], $('btn-speak-q'));
  });
  $('btn-star-q').addEventListener('click', () => {
    if (!state.session) return;
    const q = state.session.questions[state.session.index];
    const nowStar = toggleStarred(q.id);
    $('btn-star-q').classList.toggle('active-star', nowStar);
  });
  $('btn-flag-q').addEventListener('click', () => {
    if (!state.session) return;
    const q = state.session.questions[state.session.index];
    if (state.session.flagged.has(q.id)) state.session.flagged.delete(q.id);
    else state.session.flagged.add(q.id);
    $('btn-flag-q').classList.toggle('active-flag', state.session.flagged.has(q.id));
  });

  $('btn-exit-quiz').addEventListener('click', () => {
    const s = state.session;
    if (!s) return goHome();
    if (s.mode === 'exam') {
      openConfirmModal('¿Salir del simulacro?', 'Si sales ahora se perderá este simulacro en curso.', () => {
        state.session = null;
        goHome();
      });
    } else {
      savePracticeSession(s);
      goHome();
    }
  });

  // Flashcards controls
  $('btn-exit-fc').addEventListener('click', goHome);
  $('fc-card').addEventListener('click', () => $('fc-card').classList.toggle('flipped'));
  $('btn-fc-again').addEventListener('click', () => advanceFlashcard(false));
  $('btn-fc-know').addEventListener('click', () => advanceFlashcard(true));
  $('btn-fc-speak').addEventListener('click', () => {
    if (!state.fcSession) return;
    const q = state.fcSession.questions[state.fcSession.index];
    const flipped = $('fc-card').classList.contains('flipped');
    if (flipped) {
      speakText(`Respuesta correcta: ${q.options[q.answer]}. ${q.explanation || ''}`, $('btn-fc-speak'));
    } else {
      speakQuestion(q, $('btn-fc-speak'));
    }
  });
  $('btn-fc-star').addEventListener('click', () => {
    if (!state.fcSession) return;
    const q = state.fcSession.questions[state.fcSession.index];
    const nowStar = toggleStarred(q.id);
    $('btn-fc-star').classList.toggle('active-star', nowStar);
  });

  // Results review filters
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

  // Settings modal
  $('btn-open-settings').addEventListener('click', openSettingsModal);
  document.querySelectorAll('.open-settings-btn').forEach((b) => b.addEventListener('click', openSettingsModal));
  $('btn-close-settings').addEventListener('click', () => $('modal-settings').classList.add('hidden'));
  $('modal-settings').querySelector('.modal-backdrop').addEventListener('click', () => $('modal-settings').classList.add('hidden'));

  $('set-dark-mode').addEventListener('change', (e) => applyTheme(e.target.checked ? 'dark' : 'light'));
  $('set-sound').addEventListener('change', (e) => { const s = loadSettings(); s.sound = e.target.checked; saveSettings(s); });
  $('set-haptics').addEventListener('change', (e) => { const s = loadSettings(); s.haptics = e.target.checked; saveSettings(s); });
  $('set-autoread').addEventListener('change', (e) => { const s = loadSettings(); s.autoRead = e.target.checked; saveSettings(s); });
  $('set-exam-date').addEventListener('change', (e) => { const s = loadSettings(); s.examDate = e.target.value; saveSettings(s); renderHome(); });
  $('set-daily-goal').addEventListener('change', (e) => { const s = loadSettings(); s.dailyGoal = Number(e.target.value); saveSettings(s); renderHome(); });

  $('btn-download-backup').addEventListener('click', downloadBackupFile);
  $('btn-upload-backup').addEventListener('click', () => $('backup-file-input').click());
  $('backup-file-input').addEventListener('change', (e) => {
    handleUploadBackupFile(e.target.files?.[0]);
    e.target.value = '';
  });
  $('btn-export-backup').addEventListener('click', exportBackupCode);
  $('btn-import-backup').addEventListener('click', () => {
    $('backup-import-box').classList.toggle('hidden');
    $('backup-textarea').value = '';
    $('backup-textarea').focus();
  });
  $('btn-apply-backup').addEventListener('click', applyBackupCode);

  $('btn-reset-progress').addEventListener('click', () => {
    $('modal-settings').classList.add('hidden');
    openConfirmModal(
      '¿Reiniciar todo el progreso?',
      'Se borrarán tus preguntas dominadas, fallos, favoritas, racha y simulacros guardados.',
      () => {
        Object.values(STORAGE_KEYS).forEach((k) => {
          if (k !== STORAGE_KEYS.THEME) localStorage.removeItem(k);
        });
        openMirrorDB().then((db) => {
          const tx = db.transaction(IDB_STORE, 'readwrite');
          tx.objectStore(IDB_STORE).clear();
          db.close();
        }).catch(() => {});
        goHome();
      }
    );
  });

  // Install modal
  $('btn-ios-install-help').addEventListener('click', () => $('modal-install').classList.remove('hidden'));
  $('btn-close-install-modal').addEventListener('click', () => $('modal-install').classList.add('hidden'));
  $('modal-install').querySelector('.modal-backdrop').addEventListener('click', () => $('modal-install').classList.add('hidden'));

  // Confirm modal
  $('btn-confirm-cancel').addEventListener('click', closeConfirmModal);
  $('modal-confirm').querySelector('.modal-backdrop').addEventListener('click', closeConfirmModal);
  $('btn-confirm-ok').addEventListener('click', () => {
    const cb = confirmCallback;
    closeConfirmModal();
    if (cb) cb();
  });

  // Keyboard shortcuts on desktop
  window.addEventListener('keydown', (e) => {
    if ($('view-quiz').classList.contains('view-active')) {
      if (e.key === 'Enter' && !$('footer-instant').classList.contains('hidden') && !$('btn-next').disabled) {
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
    } else if ($('view-flashcards').classList.contains('view-active')) {
      if (e.key === ' ') {
        e.preventDefault();
        $('fc-card').classList.toggle('flipped');
      } else if (e.key === 'ArrowRight') {
        advanceFlashcard(true);
      } else if (e.key === 'ArrowLeft') {
        advanceFlashcard(false);
      }
    }
  });
}

// ==================== INIT ====================
initTheme();
setupPWA();
wireEvents();
renderHome();
requestPersistentStorage();
restoreFromIDBIfNeeded();
