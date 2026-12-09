/**
 * sentences/srs-core.mjs
 * Pure ES Module: SM-2 Enhanced Spaced Repetition, 5-Skill Mastery Tracking,
 * Mistake Collector, Low-Friction Gamification, Schema Migration & Dashboard Analytics.
 *
 * Strictly separates curriculum data (immutable JSON) from user progress (localStorage).
 * Strictly separates passive completion (viewed/studied) from active mastery (verified recall).
 */

export const STORAGE_KEY = 'indo_kazu_progress_v1';
export const SCHEMA_VERSION = 1;
export const DAY_MS = 86400000;

export const SKILL_KEYS = ['reading', 'listening', 'zhToTarget', 'speaking', 'pattern'];

export const SKILL_LABELS = {
  reading: '閱讀理解（印→中）',
  listening: '聽力理解',
  zhToTarget: '主動翻譯（中→印）',
  speaking: '口說表達',
  pattern: '句型應用'
};

export const LEVEL_TITLES = [
  { level: 1, minXp: 0, title: '短句啟程者', idTitle: 'Pemula Kalimat' },
  { level: 2, minXp: 120, title: '語感探索者', idTitle: 'Penjelajah Frasa' },
  { level: 3, minXp: 300, title: '核心 30 學徒', idTitle: 'Perakit Inti' },
  { level: 4, minXp: 600, title: '生活對話手', idTitle: 'Penutur Harian' },
  { level: 5, minXp: 1000, title: '句型延伸師', idTitle: 'Arsitek Pola' },
  { level: 6, minXp: 1500, title: '雙語體實戰家', idTitle: 'Praktisi Baku & Santai' },
  { level: 7, minXp: 2200, title: '自由表達者', idTitle: 'Pembicara Bebas' },
  { level: 8, minXp: 3200, title: '流利溝通大師', idTitle: 'Master Komunikasi' }
];

export const ACHIEVEMENTS = [
  { id: 'first_recall', icon: '⚡', title: '首次主動提取', desc: '完成第 1 次主動回憶評分（非單純瀏覽）', check: p => p.totals.reviews >= 1 },
  { id: 'core_10', icon: '🌱', title: '核心 10 句啟動', desc: '學習至少 10 個 Level 1 核心句型', check: p => countStudiedPrefix(p, 'CORE-') >= 10 },
  { id: 'core_30_done', icon: '⭐', title: '核心 30 句全開通', desc: '完成全部 30 個核心句型的初學與延伸', check: p => countStudiedPrefix(p, 'CORE-') >= 30 },
  { id: 'master_15', icon: '🏆', title: '真正內化 15 句', desc: '透過主動複習與多技能驗證掌握 15 句以上', check: p => countMasteredAll(p) >= 15 },
  { id: 'listening_20', icon: '🎧', title: '順耳聽力訓練', desc: '完成 20 題以上聽力辨義或聽寫練習', check: p => p.totals.listeningTotal >= 20 },
  { id: 'speaking_10', icon: '🗣️', title: '勇敢開口 10 次', desc: '完成 10 次以上口說主動輸出或跟讀練習', check: p => (p.totals.speakingCount + p.totals.shadowingCount) >= 10 },
  { id: 'builder_15', icon: '🧩', title: '句型組合工匠', desc: '完成 15 次句型排序、填空、轉換或造句練習', check: p => p.totals.patternTotal >= 15 },
  { id: 'conv_3', icon: '💬', title: '情境實戰通關', desc: '完成至少 3 場多輪真實情境對話', check: p => (p.completedConversations?.length || 0) >= 3 },
  { id: 'streak_5', icon: '🔥', title: '穩定節奏 5 日', desc: '累積連續 5 天進行短句練習', check: p => (p.streak?.current || 0) >= 5 }
];

export function dateKey(now = Date.now()) {
  const d = new Date(now);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function createEmptySkillMap() {
  return {
    reading: { correct: 0, total: 0 },
    listening: { correct: 0, total: 0 },
    zhToTarget: { correct: 0, total: 0 },
    speaking: { correct: 0, total: 0 },
    pattern: { correct: 0, total: 0 }
  };
}

export function createDefaultItemRecord(id) {
  return {
    id,
    viewed: 0,
    firstStudiedAt: 0,
    lastStudiedAt: 0,
    reps: 0,
    intervalDays: 0,
    ease: 2.5,
    lapses: 0,
    dueAt: 0,
    lastReviewedAt: 0,
    lastQuality: 0,
    skills: createEmptySkillMap()
  };
}

export function createDefaultProgress() {
  return {
    schemaVersion: SCHEMA_VERSION,
    createdAt: Date.now(),
    updatedAt: Date.now(),
    dailyPlanMinutes: 15,
    preferredRegister: 'spoken', // 'spoken' | 'formal' | 'informal'
    xp: 0,
    streak: {
      current: 0,
      best: 0,
      lastActiveDay: ''
    },
    records: {},          // { [sentenceId]: ItemRecord }
    favorites: [],        // string[]
    mistakes: {},         // { [sentenceId]: { count, lastSkill, updatedAt, consecutiveRight } }
    customSentences: [],  // { id, zh, patternId, savedAt }[]
    completedConversations: [], // string[]
    speakingHistory: [],  // { id, spokenText, targetText, score, mode, at }[] (capped 60)
    dailyLog: {},         // { [YYYY-MM-DD]: { minutes, reviews, studied, correct, total, speaking, shadowing, xp } }
    planDoneToday: {},    // { [YYYY-MM-DD]: string[] completed block ids }
    totals: {
      reviews: 0,
      listeningCorrect: 0,
      listeningTotal: 0,
      translateCorrect: 0,
      translateTotal: 0,
      speakingCount: 0,
      speakingScoreSum: 0,
      shadowingCount: 0,
      patternCorrect: 0,
      patternTotal: 0,
      studyMinutes: 0
    },
    recordsBest: {
      bestAccuracy: 0,
      bestCombo: 0,
      currentCombo: 0
    },
    unlockedAchievements: []
  };
}

/**
 * Safely migrates raw persisted state to current SCHEMA_VERSION without losing records.
 */
export function migrateProgress(raw) {
  const base = createDefaultProgress();
  if (!raw || typeof raw !== 'object') return base;
  const merged = {
    ...base,
    ...raw,
    schemaVersion: SCHEMA_VERSION,
    streak: { ...base.streak, ...(raw.streak || {}) },
    totals: { ...base.totals, ...(raw.totals || {}) },
    recordsBest: { ...base.recordsBest, ...(raw.recordsBest || {}) },
    records: {},
    mistakes: raw.mistakes && typeof raw.mistakes === 'object' ? { ...raw.mistakes } : {},
    favorites: Array.isArray(raw.favorites) ? [...new Set(raw.favorites)] : [],
    customSentences: Array.isArray(raw.customSentences) ? raw.customSentences.slice(0, 200) : [],
    completedConversations: Array.isArray(raw.completedConversations) ? [...new Set(raw.completedConversations)] : [],
    speakingHistory: Array.isArray(raw.speakingHistory) ? raw.speakingHistory.slice(0, 60) : [],
    dailyLog: raw.dailyLog && typeof raw.dailyLog === 'object' ? { ...raw.dailyLog } : {},
    planDoneToday: raw.planDoneToday && typeof raw.planDoneToday === 'object' ? { ...raw.planDoneToday } : {},
    unlockedAchievements: Array.isArray(raw.unlockedAchievements) ? [...new Set(raw.unlockedAchievements)] : []
  };

  if (raw.records && typeof raw.records === 'object') {
    for (const [id, rec] of Object.entries(raw.records)) {
      if (!rec || typeof rec !== 'object') continue;
      const def = createDefaultItemRecord(id);
      merged.records[id] = {
        ...def,
        ...rec,
        id,
        skills: {
          reading: { ...def.skills.reading, ...(rec.skills?.reading || {}) },
          listening: { ...def.skills.listening, ...(rec.skills?.listening || {}) },
          zhToTarget: { ...def.skills.zhToTarget, ...(rec.skills?.zhToTarget || {}) },
          speaking: { ...def.skills.speaking, ...(rec.skills?.speaking || {}) },
          pattern: { ...def.skills.pattern, ...(rec.skills?.pattern || {}) }
        }
      };
    }
  }
  return merged;
}

export function loadProgress(storage = typeof localStorage !== 'undefined' ? localStorage : null) {
  if (!storage) return createDefaultProgress();
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultProgress();
    return migrateProgress(JSON.parse(raw));
  } catch {
    return createDefaultProgress();
  }
}

export function saveProgress(progress, storage = typeof localStorage !== 'undefined' ? localStorage : null) {
  progress.updatedAt = Date.now();
  if (!storage) return true;
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(progress));
    return true;
  } catch {
    return false;
  }
}

function ensureRecord(progress, id) {
  if (!progress.records[id]) {
    progress.records[id] = createDefaultItemRecord(id);
  }
  return progress.records[id];
}

function ensureDailyBucket(progress, now = Date.now()) {
  const key = dateKey(now);
  if (!progress.dailyLog[key]) {
    progress.dailyLog[key] = {
      minutes: 0,
      reviews: 0,
      studied: 0,
      correct: 0,
      total: 0,
      speaking: 0,
      shadowing: 0,
      xp: 0
    };
  }
  return progress.dailyLog[key];
}

export function touchStreak(progress, now = Date.now()) {
  const today = dateKey(now);
  const yesterday = dateKey(now - DAY_MS);
  if (progress.streak.lastActiveDay === today) return;
  if (progress.streak.lastActiveDay === yesterday) {
    progress.streak.current += 1;
  } else {
    progress.streak.current = 1;
  }
  progress.streak.lastActiveDay = today;
  if (progress.streak.current > progress.streak.best) {
    progress.streak.best = progress.streak.current;
  }
}

export function addStudyMinutes(progress, minutes, now = Date.now()) {
  const mins = Math.max(0, Number(minutes) || 0);
  if (mins <= 0) return;
  const bucket = ensureDailyBucket(progress, now);
  bucket.minutes = Number((bucket.minutes + mins).toFixed(2));
  progress.totals.studyMinutes = Number((progress.totals.studyMinutes + mins).toFixed(2));
}

export function awardXp(progress, xpAmount, now = Date.now()) {
  const xp = Math.max(0, Math.round(Number(xpAmount) || 0));
  if (!xp) return [];
  progress.xp += xp;
  const bucket = ensureDailyBucket(progress, now);
  bucket.xp += xp;
  touchStreak(progress, now);
  return checkNewAchievements(progress);
}

export function checkNewAchievements(progress) {
  const newlyUnlocked = [];
  for (const ach of ACHIEVEMENTS) {
    if (!progress.unlockedAchievements.includes(ach.id) && ach.check(progress)) {
      progress.unlockedAchievements.push(ach.id);
      newlyUnlocked.push(ach);
    }
  }
  return newlyUnlocked;
}

export function getLevelInfo(xp = 0) {
  let cur = LEVEL_TITLES[0];
  let next = LEVEL_TITLES[1] || null;
  for (let i = 0; i < LEVEL_TITLES.length; i++) {
    if (xp >= LEVEL_TITLES[i].minXp) {
      cur = LEVEL_TITLES[i];
      next = LEVEL_TITLES[i + 1] || null;
    }
  }
  const span = next ? Math.max(1, next.minXp - cur.minXp) : 1;
  const pct = next ? Math.min(100, Math.round(((xp - cur.minXp) / span) * 100)) : 100;
  return { ...cur, nextXp: next ? next.minXp : cur.minXp, percent: pct };
}

/**
 * Records passive study/view of a sentence.
 * IMPORTANT: NEVER marks a sentence mastered! Schedules initial active recall due immediately.
 */
export function recordStudyView(progress, id, now = Date.now()) {
  const rec = ensureRecord(progress, id);
  const firstTime = rec.viewed === 0;
  rec.viewed += 1;
  if (!rec.firstStudiedAt) rec.firstStudiedAt = now;
  rec.lastStudiedAt = now;
  if (!rec.dueAt) rec.dueAt = now; // eligible for immediate active recall
  if (firstTime) {
    const bucket = ensureDailyBucket(progress, now);
    bucket.studied += 1;
    addStudyMinutes(progress, 0.5, now);
    awardXp(progress, 5, now);
  }
  return rec;
}

/**
 * SM-2 Enhanced Spaced Repetition Scheduling + Multi-Skill Verification.
 * quality: 1 (Again), 2 (Hard), 3 (Good), 4 (Easy)
 * skill: 'reading' | 'listening' | 'zhToTarget' | 'speaking' | 'pattern'
 */
export function recordActiveRecall(progress, {
  id,
  quality,
  skill = 'zhToTarget',
  speakingScore = null,
  studyMinutes = 0.6,
  now = Date.now()
}) {
  const q = Math.min(4, Math.max(1, Math.round(Number(quality) || 1)));
  const rec = ensureRecord(progress, id);
  if (!rec.firstStudiedAt) rec.firstStudiedAt = now;
  if (rec.viewed === 0) rec.viewed = 1;
  rec.lastStudiedAt = now;
  rec.lastReviewedAt = now;
  rec.lastQuality = q;

  const passed = q >= 3;
  const skillKey = SKILL_KEYS.includes(skill) ? skill : 'zhToTarget';
  rec.skills[skillKey].total += 1;
  if (passed) rec.skills[skillKey].correct += 1;

  // SM-2 ease & interval update
  if (q === 1) {
    rec.reps = 0;
    rec.lapses += 1;
    rec.intervalDays = 0;
    rec.ease = Math.max(1.3, Number((rec.ease - 0.2).toFixed(2)));
    rec.dueAt = now + 10 * 60 * 1000; // re-appear in 10 minutes
  } else if (q === 2) {
    rec.reps = Math.max(1, rec.reps);
    rec.intervalDays = rec.intervalDays > 0 ? Math.max(1, Math.round(rec.intervalDays * 1.2)) : 1;
    rec.ease = Math.max(1.3, Number((rec.ease - 0.15).toFixed(2)));
    rec.dueAt = now + rec.intervalDays * DAY_MS;
  } else if (q === 3) {
    rec.reps += 1;
    if (rec.reps === 1) rec.intervalDays = 1;
    else if (rec.reps === 2) rec.intervalDays = 6;
    else rec.intervalDays = Math.max(rec.intervalDays + 1, Math.round(rec.intervalDays * rec.ease));
    rec.dueAt = now + rec.intervalDays * DAY_MS;
  } else {
    // q === 4 (Easy)
    rec.reps += 1;
    if (rec.reps === 1) rec.intervalDays = 2;
    else if (rec.reps === 2) rec.intervalDays = 8;
    else rec.intervalDays = Math.max(rec.intervalDays + 2, Math.round(rec.intervalDays * rec.ease * 1.3));
    rec.ease = Math.min(3.0, Number((rec.ease + 0.15).toFixed(2)));
    rec.dueAt = now + rec.intervalDays * DAY_MS;
  }

  // Mistake auto-collection & gentle recovery
  if (!passed) {
    const prev = progress.mistakes[id] || { count: 0, consecutiveRight: 0 };
    progress.mistakes[id] = {
      count: prev.count + 1,
      lastSkill: skillKey,
      updatedAt: now,
      consecutiveRight: 0
    };
    progress.recordsBest.currentCombo = 0;
  } else {
    progress.recordsBest.currentCombo += 1;
    if (progress.recordsBest.currentCombo > progress.recordsBest.bestCombo) {
      progress.recordsBest.bestCombo = progress.recordsBest.currentCombo;
    }
    if (progress.mistakes[id]) {
      progress.mistakes[id].consecutiveRight = (progress.mistakes[id].consecutiveRight || 0) + 1;
      if (progress.mistakes[id].consecutiveRight >= 2) {
        delete progress.mistakes[id];
      }
    }
  }

  // Totals & daily trend log
  progress.totals.reviews += 1;
  const bucket = ensureDailyBucket(progress, now);
  bucket.reviews += 1;
  bucket.total += 1;
  if (passed) bucket.correct += 1;

  if (skillKey === 'listening') {
    progress.totals.listeningTotal += 1;
    if (passed) progress.totals.listeningCorrect += 1;
  } else if (skillKey === 'reading' || skillKey === 'zhToTarget') {
    progress.totals.translateTotal += 1;
    if (passed) progress.totals.translateCorrect += 1;
  } else if (skillKey === 'speaking') {
    progress.totals.speakingCount += 1;
    bucket.speaking += 1;
    if (typeof speakingScore === 'number') {
      progress.totals.speakingScoreSum += speakingScore;
    }
  } else if (skillKey === 'pattern') {
    progress.totals.patternTotal += 1;
    if (passed) progress.totals.patternCorrect += 1;
  }

  addStudyMinutes(progress, studyMinutes, now);
  const xpEarned = q === 4 ? 15 : q === 3 ? 12 : q === 2 ? 8 : 4;
  const unlocked = awardXp(progress, xpEarned, now);

  return { record: rec, xpEarned, unlocked, masteredNow: isSentenceMastered(rec) };
}

export function recordShadowingPass(progress, id, now = Date.now()) {
  const rec = ensureRecord(progress, id);
  if (!rec.firstStudiedAt) rec.firstStudiedAt = now;
  rec.viewed = Math.max(1, rec.viewed);
  rec.lastStudiedAt = now;
  progress.totals.shadowingCount += 1;
  const bucket = ensureDailyBucket(progress, now);
  bucket.shadowing += 1;
  addStudyMinutes(progress, 0.5, now);
  const unlocked = awardXp(progress, 8, now);
  return { xpEarned: 8, unlocked };
}

export function logSpeakingAttempt(progress, entry) {
  progress.speakingHistory.unshift({
    id: entry.id,
    spokenText: entry.spokenText || '',
    targetText: entry.targetText || '',
    score: Math.round(Number(entry.score) || 0),
    mode: entry.mode || 'speaking',
    at: Date.now()
  });
  if (progress.speakingHistory.length > 60) {
    progress.speakingHistory.length = 60;
  }
}

export function toggleFavorite(progress, id) {
  const idx = progress.favorites.indexOf(id);
  if (idx >= 0) {
    progress.favorites.splice(idx, 1);
    return false;
  }
  progress.favorites.push(id);
  return true;
}

/**
 * Mastery Criterion (Section 8):
 * NEVER mastered from viewing alone!
 * Requires EITHER:
 *  - Active SM-2 stability: reps >= 2 AND intervalDays >= 6 AND lastQuality >= 3
 *  - OR verified multi-skill recall: >= 2 distinct skills with >= 1 active skill
 *    (listening / zhToTarget / speaking / pattern), overall accuracy >= 75%, total >= 2, lastQuality >= 3.
 */
export function isSentenceMastered(record) {
  if (!record || record.lastQuality < 3) return false;
  const totalSkillAttempts = SKILL_KEYS.reduce((s, k) => s + (record.skills?.[k]?.total || 0), 0);
  if (totalSkillAttempts === 0) return false;

  if (record.reps >= 2 && record.intervalDays >= 6) return true;

  const passedSkills = SKILL_KEYS.filter(k => {
    const st = record.skills?.[k];
    return st && st.total >= 1 && (st.correct / st.total) >= 0.75;
  });
  const hasActiveSkill = passedSkills.some(k => k !== 'reading');
  return passedSkills.length >= 2 && hasActiveSkill && totalSkillAttempts >= 2;
}

export function isSentenceStudied(record) {
  return !!(record && (record.viewed > 0 || record.firstStudiedAt > 0));
}

function countStudiedPrefix(progress, prefix) {
  return Object.values(progress.records || {}).filter(r => r.id.startsWith(prefix) && isSentenceStudied(r)).length;
}

function countMasteredAll(progress) {
  return Object.values(progress.records || {}).filter(isSentenceMastered).length;
}

/**
 * Returns prioritized due SRS review items:
 *   1. Active mistakes & lapses first
 *   2. Most overdue items next
 *   3. Lower ease / lower reps next (Mastered high-interval cards appear far less frequently)
 */
export function getDueQueue(progress, allIds, now = Date.now()) {
  const idSet = new Set(allIds);
  const due = [];
  for (const [id, rec] of Object.entries(progress.records || {})) {
    if (!idSet.has(id)) continue;
    const isMistake = !!progress.mistakes[id];
    const isDue = rec.dueAt > 0 && rec.dueAt <= now;
    if (isDue || isMistake) {
      const overdueDays = rec.dueAt > 0 ? Math.max(0, (now - rec.dueAt) / DAY_MS) : 0;
      const priority = (isMistake ? 1000 : 0) + (rec.lapses * 100) + (overdueDays * 20) + (3 - Math.min(3, rec.ease)) * 30 - (rec.intervalDays * 2);
      due.push({ id, record: rec, isMistake, overdueDays, priority });
    }
  }
  due.sort((a, b) => b.priority - a.priority);
  return due;
}

/**
 * Builds 7-day or 30-day daily activity trend array.
 */
export function getTrendSeries(progress, days = 7, now = Date.now()) {
  const series = [];
  for (let i = days - 1; i >= 0; i--) {
    const ts = now - i * DAY_MS;
    const key = dateKey(ts);
    const d = new Date(ts);
    const label = `${d.getMonth() + 1}/${d.getDate()}`;
    const b = progress.dailyLog[key] || { minutes: 0, reviews: 0, studied: 0, correct: 0, total: 0, speaking: 0, shadowing: 0, xp: 0 };
    series.push({
      date: key,
      label,
      minutes: Number((b.minutes || 0).toFixed(1)),
      reviews: b.reviews || 0,
      studied: b.studied || 0,
      xp: b.xp || 0,
      accuracy: b.total > 0 ? Math.round((b.correct / b.total) * 100) : null
    });
  }
  return series;
}

/**
 * Computes all 13 Dashboard Metrics (Section 11), keeping Completion vs Mastery strictly separate.
 */
export function computeDashboardStats(progress, curriculum, now = Date.now()) {
  const coreIds = curriculum.core30.map(c => c.id);
  const dailyIds = curriculum.daily300.map(d => d.id);
  const allIds = [...coreIds, ...dailyIds];

  // Note: Core 30 links to canonical DAILY IDs, while tracking Core 30 progress under CORE-xxx
  const coreStudied = coreIds.filter(id => isSentenceStudied(progress.records[id])).length;
  const coreMastered = coreIds.filter(id => isSentenceMastered(progress.records[id])).length;

  const dailyStudied = dailyIds.filter(id => isSentenceStudied(progress.records[id])).length;
  const dailyMastered = dailyIds.filter(id => isSentenceMastered(progress.records[id])).length;

  const totalUniqueItems = dailyIds.length; // 300 daily + core progress shown distinctly
  const masteredUnique = allIds.filter(id => isSentenceMastered(progress.records[id])).length;
  const unmasteredUnique = allIds.length - masteredUnique;

  const dueQueue = getDueQueue(progress, allIds, now);
  const mistakeIds = Object.keys(progress.mistakes || {});

  // Per-category (15 categories) completion vs mastery
  const categoryStats = curriculum.categories.map(cat => {
    const items = curriculum.daily300.filter(d => d.categoryId === cat.id);
    const studied = items.filter(d => isSentenceStudied(progress.records[d.id])).length;
    const mastered = items.filter(d => isSentenceMastered(progress.records[d.id])).length;
    let badge = '探索中';
    if (mastered >= 18) badge = '🥇 精通金章';
    else if (mastered >= 10) badge = '🥈 熟練銀章';
    else if (studied >= 5) badge = '🥉 起步銅章';
    return {
      id: cat.id,
      code: cat.code,
      name: cat.name,
      icon: cat.icon,
      total: items.length,
      studied,
      mastered,
      completionPct: Math.round((studied / Math.max(1, items.length)) * 100),
      masteryPct: Math.round((mastered / Math.max(1, items.length)) * 100),
      badge
    };
  });

  // 5-skill accuracy aggregates
  const skillBreakdown = SKILL_KEYS.map(key => {
    let correct = 0;
    let total = 0;
    for (const rec of Object.values(progress.records || {})) {
      correct += rec.skills?.[key]?.correct || 0;
      total += rec.skills?.[key]?.total || 0;
    }
    return {
      key,
      label: SKILL_LABELS[key],
      correct,
      total,
      accuracy: total > 0 ? Math.round((correct / total) * 100) : null
    };
  });

  const listeningAccuracy = progress.totals.listeningTotal > 0
    ? Math.round((progress.totals.listeningCorrect / progress.totals.listeningTotal) * 100)
    : null;
  const translateAccuracy = progress.totals.translateTotal > 0
    ? Math.round((progress.totals.translateCorrect / progress.totals.translateTotal) * 100)
    : null;
  const speakingAvgScore = progress.totals.speakingCount > 0
    ? Math.round(progress.totals.speakingScoreSum / progress.totals.speakingCount)
    : null;

  const trend7 = getTrendSeries(progress, 7, now);
  const trend30 = getTrendSeries(progress, 30, now);

  // Recent 7-day accuracy for adaptive hints
  const recent7Reviews = trend7.reduce((s, d) => s + d.reviews, 0);
  const recentAccDays = trend7.filter(d => d.accuracy !== null);
  const recentAccuracy = recentAccDays.length > 0
    ? Math.round(recentAccDays.reduce((s, d) => s + d.accuracy, 0) / recentAccDays.length)
    : null;

  // Weakness analysis
  const testedSkills = skillBreakdown.filter(s => s.total >= 2).sort((a, b) => (a.accuracy ?? 100) - (b.accuracy ?? 100));
  const weakestSkill = testedSkills[0] || skillBreakdown.find(s => s.total === 0) || skillBreakdown[0];
  const activeCats = categoryStats.filter(c => c.studied > 0).sort((a, b) => a.masteryPct - b.masteryPct);
  const weakestCategory = activeCats[0] || categoryStats[0];

  // Actionable Next-Step Recommendations
  const recommendations = [];
  if (dueQueue.length > 0) {
    recommendations.push({
      action: 'flashcard',
      scope: 'due',
      icon: '🔁',
      title: `先清空今日 ${dueQueue.length} 句到期複習`,
      reason: '趁遺忘曲線臨界點做主動回憶，長期保留率最高。'
    });
  }
  if (coreStudied < 30) {
    recommendations.push({
      action: 'core30',
      icon: '⭐',
      title: `推進核心 30 句（已完成 ${coreStudied}/30）`,
      reason: '先建立 30 個高頻基本短句反射，能大幅加速後續 300 句與造句。'
    });
  }
  if (mistakeIds.length > 0) {
    recommendations.push({
      action: 'flashcard',
      scope: 'mistakes',
      icon: '🎯',
      title: `攻克 ${mistakeIds.length} 個易錯句`,
      reason: '針對最近答錯的句子進行低挫折重練，連對 2 次即可移出錯題清單。'
    });
  }
  if ((progress.totals.listeningTotal || 0) < 5) {
    recommendations.push({
      action: 'listening',
      icon: '🎧',
      title: '開始 3 分鐘母語聽力辨義',
      reason: 'Kazu 學習法強調從聲音直接建立語感，不靠死記拼字。'
    });
  } else if ((progress.totals.speakingCount + progress.totals.shadowingCount) < 5) {
    recommendations.push({
      action: 'speaking',
      icon: '🗣️',
      title: '開口做 5 句跟讀與口說練習',
      reason: '把口腔肌肉記憶練起來，看到中文就能自然反應印尼文。'
    });
  } else if (weakestSkill && weakestSkill.accuracy !== null && weakestSkill.accuracy < 75) {
    const modeMap = { listening: 'listening', speaking: 'speaking', pattern: 'builder', reading: 'flashcard', zhToTarget: 'flashcard' };
    recommendations.push({
      action: modeMap[weakestSkill.key] || 'flashcard',
      icon: '📈',
      title: `補強最弱能力：${weakestSkill.label}（目前 ${weakestSkill.accuracy}%）`,
      reason: '專注單一弱項練習 5 分鐘，能最快拉升整體溝通反應速度。'
    });
  }
  if (recommendations.length < 3) {
    recommendations.push({
      action: 'conversation',
      icon: '💬',
      title: '挑戰多輪真實情境對話',
      reason: '將短句串連成完整餐廳、購物、交通與商務實戰對話。'
    });
  }

  return {
    levelInfo: getLevelInfo(progress.xp),
    xp: progress.xp,
    streak: progress.streak,
    core30: {
      total: coreIds.length,
      studied: coreStudied,
      mastered: coreMastered,
      completionPct: Math.round((coreStudied / Math.max(1, coreIds.length)) * 100),
      masteryPct: Math.round((coreMastered / Math.max(1, coreIds.length)) * 100)
    },
    daily300: {
      total: dailyIds.length,
      studied: dailyStudied,
      mastered: dailyMastered,
      completionPct: Math.round((dailyStudied / Math.max(1, dailyIds.length)) * 100),
      masteryPct: Math.round((dailyMastered / Math.max(1, dailyIds.length)) * 100)
    },
    categoryStats,
    masteredCount: masteredUnique,
    unmasteredCount: unmasteredUnique,
    totalSentencesTrackable: allIds.length,
    dueTodayCount: dueQueue.length,
    mistakeCount: mistakeIds.length,
    favoritesCount: progress.favorites.length,
    listeningAccuracy,
    translateAccuracy,
    speakingRecord: {
      speakingCount: progress.totals.speakingCount,
      shadowingCount: progress.totals.shadowingCount,
      avgScore: speakingAvgScore,
      recent: progress.speakingHistory.slice(0, 8)
    },
    studyMinutesTotal: Math.round(progress.totals.studyMinutes),
    todayMinutes: Number((progress.dailyLog[dateKey(now)]?.minutes || 0).toFixed(1)),
    trend7,
    trend30,
    recent7Reviews,
    recentAccuracy,
    skillBreakdown,
    weakness: {
      weakestSkill,
      weakestCategory,
      topMistakeIds: mistakeIds.slice(0, 8)
    },
    recommendations: recommendations.slice(0, 3),
    achievementsUnlocked: progress.unlockedAchievements.length,
    achievementsTotal: ACHIEVEMENTS.length
  };
}
