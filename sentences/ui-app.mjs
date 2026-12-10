/**
 * sentences/ui-app.mjs
 * Kazu Languages Sentence-First Learning System UI Application (Indonesia)
 *
 * Mounts inside #sentence-first-root in #sentences-view without disrupting
 * any existing Indo Learning Hub views, scripts, or user progress keys.
 *
 * Modes implemented:
 *  - Dashboard & Adaptive Daily Plan (5 / 10 / 15 / 30 / 60 min + 13 KPIs + 7d/30d trends)
 *  - Mode A: Core 30 Sequential Learning (CORE-001 ~ CORE-030 + 6-8 extensions + instant recall)
 *  - Mode B: Daily 300 Categorized Library (15 categories x 20, search, filter, favorites, quick review)
 *  - Mode C: Flashcard Active Recall (zh->id, id->zh, mixed, flip, SM-2 4-tier rating, keyboard)
 *  - Mode D: Listening Training (4-choice comprehension + dictation, 1.0x/0.72x/repeat)
 *  - Mode E: Speaking Production (Web Speech id-ID + honest text-match feedback + typing/self-rate fallback)
 *  - Mode F: Shadowing Rhythm Trainer (segmented chunks + full sentence + 0.65x-1.15x speed + loop)
 *  - Mode G: Sentence Builder (Scramble, Cloze, 3,000+ Level 3 Matrix & 30 Patterns, Transforms, Free Compose)
 *  - Mode H: 8 Multi-Turn Conversations (3 progressive scaffolding levels, offline zero-API)
 *  - Preserved Legacy 10-Dimension Sentences Tab toggle
 */

import {
  STORAGE_KEY,
  ACHIEVEMENTS,
  SKILL_LABELS,
  loadProgress,
  saveProgress,
  migrateProgress,
  recordStudyView,
  recordActiveRecall,
  recordShadowingPass,
  logSpeakingAttempt,
  toggleFavorite,
  isSentenceMastered,
  isSentenceStudied,
  getDueQueue,
  computeDashboardStats,
  awardXp,
  addStudyMinutes
} from './srs-core.mjs';
import { DAILY_PRESETS, buildAdaptivePlan, markPlanBlockDone } from './planner.mjs';
import {
  compareIndonesianResponse,
  splitIntoShadowingChunks,
  buildListeningOptions,
  buildWordScramble,
  buildFillBlank,
  TRANSFORM_DRILLS,
  diagnoseFreeSentence,
  generateMatrixSentence,
  evaluateConversationReply
} from './practice-logic.mjs';
import { CORE_PATTERNS } from './core30.mjs';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));

const DIFF_LABELS = { 1: 'L1 基礎', 2: 'L2 實用', 3: 'L3 進階' };

// ============================================================================
// Audio & Speech Recognition Bridge (Reuses existing Indo Hub AudioEngine + safe fallback)
// ============================================================================
let activeLoopTimer = null;
let activeRecognition = null;

function stopLoop() {
  if (activeLoopTimer) {
    clearTimeout(activeLoopTimer);
    activeLoopTimer = null;
  }
}

function stopRecognition() {
  if (activeRecognition) {
    try { activeRecognition.stop(); } catch {}
    activeRecognition = null;
  }
}

function getSpeechRecognitionCtor() {
  if (typeof window === 'undefined') return null;
  return window.SpeechRecognition || window.webkitSpeechRecognition || null;
}

function speakIndo(text, rate = 1.0) {
  if (!text) return Promise.resolve();
  try {
    if (window.indoAudioEngine && typeof window.indoAudioEngine.speak === 'function') {
      return window.indoAudioEngine.speak(text, { lang: 'id', rate });
    }
    if (typeof window !== 'undefined' && window.speechSynthesis && window.SpeechSynthesisUtterance) {
      window.speechSynthesis.cancel();
      return new Promise(resolve => {
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'id-ID';
        u.rate = rate;
        u.onend = () => resolve();
        u.onerror = () => resolve();
        window.speechSynthesis.speak(u);
      });
    }
  } catch {}
  return Promise.resolve();
}

function speakBilingual(idText, zhText, rate = 1.0) {
  if (!idText) return Promise.resolve();
  try {
    if (window.indoAudioEngine && typeof window.indoAudioEngine.speakBilingual === 'function') {
      return window.indoAudioEngine.speakBilingual(idText, zhText, { rate });
    }
  } catch {}
  return speakIndo(idText, rate);
}

function syncHubXp(xpDelta, category = 'srs') {
  if (!xpDelta || xpDelta <= 0) return;
  try {
    if (typeof window.indoAddPoints === 'function') window.indoAddPoints(xpDelta);
    if (window.IndoGameJuice && typeof window.IndoGameJuice.rewardAction === 'function') {
      window.IndoGameJuice.rewardAction({ xp: xpDelta, category });
    }
  } catch {}
}

// ============================================================================
// Main Application Factory
// ============================================================================
export async function mountSentenceFirstApp(rootEl) {
  if (!rootEl) return null;
  if (rootEl.dataset.sfMounted === '1') return window.IndoSentenceFirst;
  rootEl.dataset.sfMounted = '1';

  rootEl.innerHTML = `
    <div class="sf-loading-card">
      <i class="fa-solid fa-spinner fa-spin"></i>
      <span>正在載入短句優先教材庫（核心 30 句 · 生活 300 句 · 句型延伸 · 8 大情境對話）...</span>
    </div>
  `;

  let curriculum;
  try {
    const res = await fetch('sentences/curriculum-data.json');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    curriculum = await res.json();
  } catch (err) {
    rootEl.innerHTML = `
      <div class="sf-error-card">
        <h3>⚠️ 短句優先教材載入失敗</h3>
        <p>請透過本機 HTTP 伺服器或網站開啟（錯誤：${esc(err.message)}）。既有語句庫功能仍可正常使用。</p>
      </div>
    `;
    return null;
  }

  let progress = loadProgress();

  // Lookup maps
  const coreById = new Map(curriculum.core30.map(c => [c.id, c]));
  const dailyById = new Map(curriculum.daily300.map(d => [d.id, d]));
  const allItemsMap = new Map([...coreById, ...dailyById]);
  const patternBuilderMap = new Map(CORE_PATTERNS.map(c => [c.patternId, c.generator]));

  function getItem(id) {
    return allItemsMap.get(id) || curriculum.core30[0];
  }

  // UI Runtime State
  const ui = {
    tab: 'dashboard', // dashboard | core30 | daily300 | flashcard | listening | speaking | builder | conversation | legacy
    trendRange: 7,    // 7 | 30
    showMethodModal: false,
    toast: null,
    activePlanBlockId: null,

    // Mode A: Core 30
    coreTheme: 'all',
    coreIdx: 0,
    coreShowRecall: false,
    coreRecallRevealed: false,
    coreRecallInput: '',
    coreRecallResult: null,

    // Mode B: Daily 300
    dailyCat: 'all',
    dailyDiff: 'all',
    dailyStatus: 'all',
    dailyQuery: '',
    dailyLimit: 24,
    dailyExpandedId: null,

    // Mode C: Flashcard
    fcScope: 'due',        // due | core30 | daily300 | favorites | mistakes | custom
    fcDirection: 'zh2id',  // zh2id | id2zh | mixed
    fcQueue: [],
    fcIdx: 0,
    fcFlipped: false,
    fcDoneCount: 0,
    fcCustomIds: null,

    // Mode D: Listening
    lsMode: 'choice',      // choice | dictation
    lsQueue: [],
    lsIdx: 0,
    lsOptions: [],
    lsAnswered: null,      // { ok, selected, feedback }
    lsDictInput: '',
    lsShowHint: false,
    lsSpeed: 1.0,
    lsSessionRight: 0,
    lsSessionTotal: 0,

    // Mode E & F: Speaking, Shadowing/Overlapping & 3-Sec Pause Q&A Loop
    spSubMode: 'speaking', // speaking | shadowing | pause3s
    spQueue: [],
    spIdx: 0,
    spShowHint: false,
    spShowAnswer: false,
    spListening: false,
    spInput: '',
    spResult: null,
    shSpeed: 0.9,
    shLooping: false,
    shOverlapMode: true,
    shActiveChunk: -1,
    shPassCount: 0,
    p3sRunning: false,
    p3sPhase: '',

    // Mode G: Sentence Builder
    bdSubMode: 'matrix',   // scramble | cloze | matrix | transform | free
    bdScrambleIdx: 0,
    bdScrambleState: null, // { data, picked: [], checked: null }
    bdClozeIdx: 0,
    bdClozeState: null,    // { data, picked: null, ok: null }
    bdTransformIdx: 0,
    bdTransformInput: '',
    bdTransformResult: null,
    bdMatrixMode: 'universal', // universal | pattern30
    bdMatrixReg: 'formal',
    bdMatrixSel: { subjectIdx: 0, aspectIdx: 1, verbIdx: 0, objectIdx: 0, timeIdx: 1, mode: 'affirmative' },
    bdPatternId: 'PATTERN-001',
    bdPatternSel: {},
    bdFreePatternIdx: 0,
    bdFreeInput: '',
    bdFreeDiag: null,

    // Mode H: Conversation
    cvSelectedId: null,
    cvScaffold: 1,         // 1 (Imitation) | 2 (Guided) | 3 (Free)
    cvTurnIdx: 0,
    cvHistory: [],
    cvInput: '',
    cvLastFeedback: null,
    cvListening: false,
    cvFinished: false
  };

  function showToast(msg, tone = 'info') {
    ui.toast = { msg, tone, id: Date.now() };
    const slot = rootEl.querySelector('#sf-toast-slot');
    if (slot) {
      slot.innerHTML = `<div class="sf-toast ${tone}" role="status" aria-live="polite">${esc(msg)}</div>`;
      setTimeout(() => {
        if (ui.toast && Date.now() - ui.toast.id >= 2700) {
          const s2 = rootEl.querySelector('#sf-toast-slot');
          if (s2) s2.innerHTML = '';
        }
      }, 2800);
    }
  }

  function persist(xpEarned = 0, category = 'srs') {
    const ok = saveProgress(progress);
    if (!ok) {
      showToast('⚠️ 瀏覽器儲存空間不足或處於無痕限制模式，建議使用「匯出 JSON」備份進度。', 'warn');
    }
    if (xpEarned > 0) syncHubXp(xpEarned, category);
    syncMapQuickWidget();
  }

  // Toggle visibility of preserved legacy #sentences-view elements cleanly
  function syncLegacyVisibility() {
    const section = document.getElementById('sentences-view');
    if (!section) return;
    const legacyWrap = document.getElementById('sf-legacy-sentences-wrap');
    if (legacyWrap) {
      legacyWrap.style.display = ui.tab === 'legacy' ? 'block' : 'none';
    }
  }

  // ==========================================================================
  // Queue Builders for Modes C, D, E, F, G
  // ==========================================================================
  function initFlashcardQueue(scope = ui.fcScope, customIds = null) {
    ui.fcScope = scope;
    ui.fcCustomIds = customIds;
    const allIds = [...curriculum.core30.map(c => c.id), ...curriculum.daily300.map(d => d.id)];
    let ids = [];
    if (customIds && customIds.length) {
      ids = [...customIds];
    } else if (scope === 'due') {
      ids = getDueQueue(progress, allIds).map(x => x.id);
      if (ids.length === 0) ids = curriculum.core30.slice(0, 10).map(c => c.id);
    } else if (scope === 'core30') {
      ids = curriculum.core30.map(c => c.id);
    } else if (scope === 'daily300') {
      ids = curriculum.daily300.slice(0, 40).map(d => d.id);
    } else if (scope === 'favorites') {
      ids = [...progress.favorites];
    } else if (scope === 'mistakes') {
      ids = Object.keys(progress.mistakes || {});
    }
    ui.fcQueue = ids;
    ui.fcIdx = 0;
    ui.fcFlipped = false;
    ui.fcDoneCount = 0;
  }

  function initListeningQueue(customIds = null) {
    const pool = customIds && customIds.length
      ? customIds.map(getItem)
      : [...curriculum.core30, ...curriculum.daily300.slice(0, 60)];
    ui.lsQueue = pool;
    ui.lsIdx = 0;
    ui.lsSessionRight = 0;
    ui.lsSessionTotal = 0;
    prepareListeningQuestion();
  }

  function prepareListeningQuestion() {
    const item = ui.lsQueue[ui.lsIdx % Math.max(1, ui.lsQueue.length)] || curriculum.core30[0];
    ui.lsOptions = buildListeningOptions(item, curriculum.daily300, ui.lsIdx + 1);
    ui.lsAnswered = null;
    ui.lsDictInput = '';
    ui.lsShowHint = false;
  }

  function initSpeakingQueue(customIds = null) {
    stopLoop();
    stopRecognition();
    ui.spQueue = customIds && customIds.length
      ? customIds.map(getItem)
      : [...curriculum.core30, ...curriculum.daily300.slice(0, 60)];
    ui.spIdx = 0;
    resetSpeakingTurn();
  }

  function resetSpeakingTurn() {
    stopLoop();
    stopRecognition();
    ui.spShowHint = false;
    ui.spShowAnswer = false;
    ui.spListening = false;
    ui.spInput = '';
    ui.spResult = null;
    ui.shLooping = false;
    ui.shActiveChunk = -1;
  }

  function prepareScramble(idx = ui.bdScrambleIdx) {
    const pool = [...curriculum.core30, ...curriculum.daily300.filter(d => d.tokens.length >= 3 && d.tokens.length <= 7)];
    const item = pool[idx % pool.length];
    ui.bdScrambleIdx = idx % pool.length;
    ui.bdScrambleState = {
      item,
      data: buildWordScramble(item, idx + 3),
      picked: [],
      checked: null
    };
  }

  function prepareCloze(idx = ui.bdClozeIdx) {
    const pool = [...curriculum.core30, ...curriculum.daily300];
    const item = pool[idx % pool.length];
    ui.bdClozeIdx = idx % pool.length;
    ui.bdClozeState = {
      item,
      data: buildFillBlank(item),
      picked: null,
      ok: null
    };
  }

  function initPatternDefaults(patternId) {
    const pat = curriculum.patterns.find(p => p.id === patternId) || curriculum.patterns[0];
    ui.bdPatternId = pat.id;
    const sel = {};
    for (const [k] of Object.entries(pat.slots)) sel[k] = 0;
    ui.bdPatternSel = sel;
  }

  function startConversation(convId) {
    stopRecognition();
    ui.cvSelectedId = convId;
    ui.cvTurnIdx = 0;
    ui.cvHistory = [];
    ui.cvInput = '';
    ui.cvLastFeedback = null;
    ui.cvListening = false;
    ui.cvFinished = false;
    const conv = curriculum.conversations.find(c => c.id === convId);
    if (conv && conv.turns[0]) {
      ui.cvHistory.push({ role: 'partner', id: conv.turns[0].partnerId, zh: conv.turns[0].partnerZh });
    }
  }

  // Initialize default queues
  initFlashcardQueue('due');
  initListeningQueue();
  initSpeakingQueue();
  prepareScramble(0);
  prepareCloze(0);
  initPatternDefaults('PATTERN-001');

  // ==========================================================================
  // Render Helpers per Tab
  // ==========================================================================
  function renderTopHeader(stats) {
    const tabs = [
      { id: 'dashboard', icon: 'fa-chart-line', label: '今日計畫 & 總覽' },
      { id: 'core30', icon: 'fa-star', label: `核心 30 句 (${stats.core30.studied}/30)` },
      { id: 'daily300', icon: 'fa-list-ul', label: `生活 300 句 (${stats.daily300.studied}/300)` },
      { id: 'flashcard', icon: 'fa-layer-group', label: `記憶卡${stats.dueTodayCount ? ` (${stats.dueTodayCount})` : ''}` },
      { id: 'listening', icon: 'fa-headphones', label: '聽力訓練' },
      { id: 'speaking', icon: 'fa-microphone', label: '口說 & 跟讀' },
      { id: 'builder', icon: 'fa-cubes', label: '句型組合 3000+' },
      { id: 'conversation', icon: 'fa-comments', label: '情境對話 (8)' },
      { id: 'legacy', icon: 'fa-clock-rotate-left', label: '原站經典句庫' }
    ];

    return `
      <div class="sf-hero-shell">
        <div class="sf-hero-top">
          <div class="sf-hero-title">
            <div class="sf-pill-row">
              <span class="sf-badge primary">🇮🇩 短句優先系統 (Sentence-First)</span>
              <span class="sf-badge soft">30 核心 → 300 生活 → 3,000+ 造句</span>
              <button type="button" class="sf-link-btn" data-action="toggle-method-modal">
                <i class="fa-solid fa-circle-info"></i> 方法論與資料來源
              </button>
            </div>
            <h2>Kazu 理念啟發 · 印尼語短句優先學習中心</h2>
            <p class="sf-hero-sub">不是死背句子，而是從 30 個高頻核心短句出發，透過母語發音模仿、主動回憶 SRS、句型替換與多輪實境對話，練出自然理解與自主造句力。</p>
          </div>
          <div class="sf-level-card" aria-label="個人等級與連續學習狀態">
            <div class="sf-level-row">
              <span class="sf-level-num">Lv.${stats.levelInfo.level}</span>
              <div>
                <strong>${esc(stats.levelInfo.title)}</strong>
                <small>${esc(stats.levelInfo.idTitle)}</small>
              </div>
            </div>
            <div class="sf-progress-track" aria-label="等級經驗值進度"><div class="sf-progress-fill" style="width:${stats.levelInfo.percent}%"></div></div>
            <div class="sf-level-meta">
              <span>⭐ ${stats.xp} XP</span>
              <span>🔥 連續 ${stats.streak.current} 天</span>
              <span>🔁 待複習 ${stats.dueTodayCount}</span>
            </div>
          </div>
        </div>

        <div class="sf-subnav" role="tablist" aria-label="短句優先學習模式切換">
          ${tabs.map(t => `
            <button type="button" role="tab" aria-selected="${ui.tab === t.id}" class="sf-tab-btn ${ui.tab === t.id ? 'active' : ''}" data-action="switch-tab" data-tab="${t.id}">
              <i class="fa-solid ${t.icon}"></i>
              <span>${esc(t.label)}</span>
            </button>
          `).join('')}
        </div>
      </div>
      <div id="sf-toast-slot" class="sf-toast-slot"></div>
      ${typeof navigator !== 'undefined' && navigator.onLine === false ? `
        <div class="sf-offline-banner" role="status">
          <i class="fa-solid fa-wifi"></i>
          <span>目前為離線狀態：教材資料庫與本機學習進度完全可用；發音將自動切換為裝置內建 Web Speech 引擎與 IPA／音節視覺提示。</span>
        </div>
      ` : ''}
      ${ui.showMethodModal ? renderMethodModal() : ''}
    `;
  }

  function renderMethodModal() {
    const m = curriculum.methodology;
    return `
      <div class="sf-inline-modal" role="dialog" aria-label="方法論與資料來源說明">
        <div class="sf-inline-modal-head">
          <h3><i class="fa-solid fa-book-open"></i> 方法論區分與資料來源透明說明</h3>
          <button type="button" class="sf-icon-btn" data-action="toggle-method-modal" aria-label="關閉說明"><i class="fa-solid fa-xmark"></i></button>
        </div>
        <div class="sf-method-grid">
          <div class="sf-method-box">
            <h4>1. ${esc(m.originalConceptAuthor)} 原始核心理念</h4>
            <ul>${m.originalConceptSummary.map(s => `<li>${esc(s)}</li>`).join('')}</ul>
            <p class="sf-source-links">參考公開資料：${m.references.map(r => `<a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.title)}</a>`).join(' · ')}</p>
          </div>
          <div class="sf-method-box accent">
            <h4>2. 本專案獨立編寫延伸內容（非官方教材）</h4>
            <p>${esc(m.projectExtensionsDisclaimer)}</p>
            <p class="sf-muted-sm"><strong>外部資料存取紀錄：</strong>${esc(m.accessLimitationNote)}</p>
            <p class="sf-muted-sm"><strong>發音與語音說明：</strong>本站採用免費原生語音串流與瀏覽器 Web Speech API（離線自動降級＋音節／IPA 視覺提示）；口說辨識結果僅為語音轉文字比對參考，非專業聲學評分。</p>
          </div>
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // Tab 0: Dashboard & Adaptive Daily Plan (Section 10 & 11)
  // --------------------------------------------------------------------------
  function renderDashboard(stats, plan) {
    const trend = ui.trendRange === 30 ? stats.trend30 : stats.trend7;
    const maxAct = Math.max(4, ...trend.map(t => t.reviews + t.studied));

    return `
      <div class="sf-grid-2">
        <!-- Adaptive Daily Plan -->
        <div class="sf-card sf-plan-card">
          <div class="sf-card-head">
            <div>
              <span class="sf-kicker">📅 每日自適應學習計畫</span>
              <h3>今日訓練組合 · ${esc(plan.preset.label)}（${esc(plan.preset.tag)}）</h3>
            </div>
            <span class="sf-badge success">${plan.completedCount}/${plan.totalBlocks} 完成</span>
          </div>

          <div class="sf-preset-bar" role="group" aria-label="選擇每日學習時間">
            ${DAILY_PRESETS.map(p => `
              <button type="button" class="sf-preset-btn ${plan.preset.minutes === p.minutes ? 'active' : ''}" data-action="set-plan-minutes" data-minutes="${p.minutes}">
                <strong>${esc(p.label)}</strong>
                <span>${esc(p.tag)}</span>
              </button>
            `).join('')}
          </div>

          <div class="sf-adaptive-note">
            <i class="fa-solid fa-wand-magic-sparkles"></i>
            <span>${esc(plan.adaptiveReason)}</span>
          </div>

          <div class="sf-plan-blocks">
            ${plan.blocks.map(b => `
              <div class="sf-plan-block ${b.done ? 'done' : ''}">
                <div class="sf-plan-block-info">
                  <span class="sf-plan-icon">${b.icon}</span>
                  <div>
                    <strong>${esc(b.title)} <span class="sf-count-pill">${b.count} ${esc(b.unit)}</span></strong>
                    <p>${esc(b.desc)}</p>
                  </div>
                </div>
                <div class="sf-plan-block-actions">
                  <button type="button" class="sf-btn ${b.done ? 'secondary' : 'primary'} sm" data-action="launch-plan-block" data-block-id="${esc(b.id)}">
                    ${b.done ? '再練一次' : '開始 →'}
                  </button>
                  <button type="button" class="sf-icon-btn sm" data-action="toggle-plan-done" data-block-id="${esc(b.id)}" title="標記此任務完成" aria-label="標記 ${esc(b.title)} 完成">
                    <i class="fa-solid ${b.done ? 'fa-circle-check' : 'fa-regular fa-circle'}"></i>
                  </button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Next-Step Smart Recommendations & Weakness Analysis -->
        <div class="sf-card">
          <div class="sf-card-head">
            <div>
              <span class="sf-kicker">🧭 下一步學習建議與弱點分析</span>
              <h3>個人化行動指引</h3>
            </div>
          </div>

          <div class="sf-rec-list">
            ${stats.recommendations.map(rec => `
              <button type="button" class="sf-rec-item" data-action="run-recommendation" data-mode="${esc(rec.action)}" data-scope="${esc(rec.scope || '')}">
                <span class="sf-rec-icon">${rec.icon}</span>
                <div class="sf-rec-body">
                  <strong>${esc(rec.title)}</strong>
                  <span>${esc(rec.reason)}</span>
                </div>
                <i class="fa-solid fa-chevron-right"></i>
              </button>
            `).join('')}
          </div>

          <div class="sf-divider"></div>
          <h4 class="sf-subhead">五項獨立能力掌握度（區分被動瀏覽與主動掌握）</h4>
          <div class="sf-skills-list">
            ${stats.skillBreakdown.map(sk => `
              <div class="sf-skill-row">
                <div class="sf-skill-label">
                  <span>${esc(sk.label)}</span>
                  <small>${sk.total > 0 ? `${sk.accuracy}%（${sk.correct}/${sk.total}）` : '尚未測驗'}</small>
                </div>
                <div class="sf-progress-track">
                  <div class="sf-progress-fill ${sk.accuracy !== null && sk.accuracy < 65 ? 'warn' : 'ok'}" style="width:${sk.accuracy ?? 0}%"></div>
                </div>
              </div>
            `).join('')}
          </div>

          <div class="sf-weakness-box">
            <strong>弱點診斷：</strong>
            ${stats.mistakeCount > 0
              ? `目前錯題清單累積 <b>${stats.mistakeCount}</b> 句；最需補強能力為「<b>${esc(stats.weakness.weakestSkill.label)}</b>」。`
              : `目前無待清錯題！建議優先加強「<b>${esc(stats.weakness.weakestSkill.label)}</b>」與「<b>${esc(stats.weakness.weakestCategory.name)}</b>」情境。`}
          </div>
        </div>
      </div>

      <!-- Completion vs Mastery Dual Metric Cards (Section 11) -->
      <div class="sf-legend-strip">
        <span><i class="sf-dot studied"></i> <strong>已學習（完成度）</strong>：已閱讀或開啟練習的句子</span>
        <span><i class="sf-dot mastered"></i> <strong>已掌握（熟練度）</strong>：通過主動回憶排程或雙技能驗證才計入，兩者分開計算</span>
      </div>
      <div class="sf-kpi-strip">
        <div class="sf-kpi-card">
          <span class="sf-kpi-label">核心 30 句：完成度 vs 熟練度</span>
          <div class="sf-dual-nums">
            <div><strong class="sf-num-blue">${stats.core30.studied}/30</strong><small>已學習 (${stats.core30.completionPct}%)</small></div>
            <div><strong class="sf-num-green">${stats.core30.mastered}/30</strong><small>已掌握 (${stats.core30.masteryPct}%)</small></div>
          </div>
          <div class="sf-dual-bar">
            <div class="sf-bar-studied" style="width:${stats.core30.completionPct}%"></div>
            <div class="sf-bar-mastered" style="width:${stats.core30.masteryPct}%"></div>
          </div>
        </div>

        <div class="sf-kpi-card">
          <span class="sf-kpi-label">生活 300 句：完成度 vs 熟練度</span>
          <div class="sf-dual-nums">
            <div><strong class="sf-num-blue">${stats.daily300.studied}/300</strong><small>已學習 (${stats.daily300.completionPct}%)</small></div>
            <div><strong class="sf-num-green">${stats.daily300.mastered}/300</strong><small>已掌握 (${stats.daily300.masteryPct}%)</small></div>
          </div>
          <div class="sf-dual-bar">
            <div class="sf-bar-studied" style="width:${stats.daily300.completionPct}%"></div>
            <div class="sf-bar-mastered" style="width:${stats.daily300.masteryPct}%"></div>
          </div>
        </div>

        <div class="sf-kpi-card compact">
          <span class="sf-kpi-label">已掌握 / 尚未掌握</span>
          <strong class="sf-big-num">${stats.masteredCount} <small>/ ${stats.unmasteredCount} 待掌握</small></strong>
          <small class="sf-kpi-hint">須通過主動回憶或雙技能驗證才計為已掌握</small>
        </div>

        <div class="sf-kpi-card compact">
          <span class="sf-kpi-label">今日待複習數量</span>
          <strong class="sf-big-num ${stats.dueTodayCount > 0 ? 'warn' : 'ok'}">${stats.dueTodayCount} 句</strong>
          <small class="sf-kpi-hint">含錯題 ${stats.mistakeCount} 句 · 收藏 ${stats.favoritesCount} 句</small>
        </div>

        <div class="sf-kpi-card compact">
          <span class="sf-kpi-label">聽力 / 翻譯正確率</span>
          <strong class="sf-big-num">${stats.listeningAccuracy !== null ? `${stats.listeningAccuracy}%` : '—'} <small>/ ${stats.translateAccuracy !== null ? `${stats.translateAccuracy}%` : '—'}</small></strong>
          <small class="sf-kpi-hint">聽力 ${progress.totals.listeningTotal} 題 · 翻譯 ${progress.totals.translateTotal} 題</small>
        </div>

        <div class="sf-kpi-card compact">
          <span class="sf-kpi-label">口說紀錄 / 累積時間</span>
          <strong class="sf-big-num">${stats.speakingRecord.speakingCount + stats.speakingRecord.shadowingCount} 次 <small>/ ${stats.studyMinutesTotal} 分</small></strong>
          <small class="sf-kpi-hint">口說平均比對 ${stats.speakingRecord.avgScore !== null ? `${stats.speakingRecord.avgScore}%` : '尚無'} · 今日 ${stats.todayMinutes} 分</small>
        </div>
      </div>

      <!-- 7d / 30d Trend & Achievements -->
      <div class="sf-grid-2">
        <div class="sf-card">
          <div class="sf-card-head">
            <div>
              <span class="sf-kicker">📈 學習趨勢視覺化</span>
              <h3>最近 ${ui.trendRange} 天主動複習與新學紀錄</h3>
            </div>
            <div class="sf-seg-group">
              <button type="button" class="sf-seg-btn ${ui.trendRange === 7 ? 'active' : ''}" data-action="set-trend-range" data-range="7">7 天</button>
              <button type="button" class="sf-seg-btn ${ui.trendRange === 30 ? 'active' : ''}" data-action="set-trend-range" data-range="30">30 天</button>
            </div>
          </div>
          <div class="sf-chart-bars ${ui.trendRange === 30 ? 'dense' : ''}" role="img" aria-label="最近 ${ui.trendRange} 天學習趨勢長條圖">
            ${trend.map(t => {
              const total = t.reviews + t.studied;
              const h = Math.max(total > 0 ? 12 : 4, Math.round((total / maxAct) * 100));
              return `
                <div class="sf-bar-col" title="${t.date}：複習 ${t.reviews} 句、新學 ${t.studied} 句、${t.minutes} 分鐘${t.accuracy !== null ? `、正確率 ${t.accuracy}%` : ''}">
                  <div class="sf-bar-value">${total > 0 && ui.trendRange === 7 ? total : ''}</div>
                  <div class="sf-bar-track"><div class="sf-bar-fill ${total > 0 ? 'has-data' : ''}" style="height:${h}%"></div></div>
                  <span class="sf-bar-label">${ui.trendRange === 7 || Number(t.label.split('/')[1]) % 5 === 0 ? esc(t.label) : ''}</span>
                </div>
              `;
            }).join('')}
          </div>
          <p class="sf-muted-sm" style="margin-top:0.6rem;">個人最佳紀錄：最長連續 <b>${stats.streak.best}</b> 天 · 最高連對 <b>${progress.recordsBest.bestCombo}</b> 次 · 已完成多輪對話 <b>${progress.completedConversations.length}/8</b> 場。</p>
        </div>

        <div class="sf-card">
          <div class="sf-card-head">
            <div>
              <span class="sf-kicker">🏅 正向成就與資料備份</span>
              <h3>里程碑成就（${stats.achievementsUnlocked}/${stats.achievementsTotal}）</h3>
            </div>
          </div>
          <div class="sf-ach-grid">
            ${ACHIEVEMENTS.map(a => {
              const unlocked = progress.unlockedAchievements.includes(a.id);
              return `
                <div class="sf-ach-item ${unlocked ? 'unlocked' : ''}" title="${esc(a.desc)}">
                  <span class="sf-ach-icon">${a.icon}</span>
                  <div>
                    <strong>${esc(a.title)}</strong>
                    <small>${esc(a.desc)}</small>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
          <div class="sf-backup-bar">
            <button type="button" class="sf-btn secondary sm" data-action="export-progress"><i class="fa-solid fa-download"></i> 匯出學習紀錄 (JSON)</button>
            <label class="sf-btn secondary sm sf-file-btn"><i class="fa-solid fa-upload"></i> 匯入備份<input type="file" accept="application/json" id="sf-import-file" hidden></label>
          </div>
        </div>
      </div>

      <!-- 15 Scenarios Mastery Matrix -->
      <div class="sf-card">
        <div class="sf-card-head">
          <div>
            <span class="sf-kicker">🗺️ 15 大生活情境熟練度矩陣（共 300 句）</span>
            <h3>各情境完成度與實際掌握度（點擊直達該情境）</h3>
          </div>
        </div>
        <div class="sf-cat-matrix">
          ${stats.categoryStats.map(c => `
            <button type="button" class="sf-cat-tile" data-action="jump-daily-cat" data-cat="${esc(c.id)}">
              <div class="sf-cat-tile-top">
                <span>${c.icon} <strong>${esc(c.name)}</strong></span>
                <span class="sf-cat-badge">${esc(c.badge)}</span>
              </div>
              <div class="sf-dual-bar sm">
                <div class="sf-bar-studied" style="width:${c.completionPct}%"></div>
                <div class="sf-bar-mastered" style="width:${c.masteryPct}%"></div>
              </div>
              <div class="sf-cat-tile-meta">
                <span>已學 ${c.studied}/${c.total}</span>
                <span>已掌握 ${c.mastered}/${c.total} (${c.masteryPct}%)</span>
              </div>
            </button>
          `).join('')}
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // Tab 1: Mode A — Core 30 Sequential Learning (Level 1)
  // --------------------------------------------------------------------------
  function renderCore30() {
    const filtered = ui.coreTheme === 'all'
      ? curriculum.core30
      : curriculum.core30.filter(c => c.themeId === ui.coreTheme);
    if (ui.coreIdx >= filtered.length) ui.coreIdx = 0;
    const item = filtered[ui.coreIdx] || curriculum.core30[0];
    const rec = progress.records[item.id];
    const studied = isSentenceStudied(rec);
    const mastered = isSentenceMastered(rec);
    const fav = progress.favorites.includes(item.id);

    return `
      <div class="sf-card">
        <div class="sf-card-head">
          <div>
            <span class="sf-kicker">⭐ Level 1 · 30 個最高頻核心句型（循序學習 → 發音 → 拆解 → 延伸 → 即時練習）</span>
            <h3>核心 30 句循序學習路徑</h3>
          </div>
          <div class="sf-inline-actions">
            <button type="button" class="sf-btn secondary sm" data-action="launch-core-flashcards"><i class="fa-solid fa-layer-group"></i> 30 句記憶卡</button>
            <button type="button" class="sf-btn secondary sm" data-action="jump-pattern-builder" data-pattern="${esc(item.corePatternId)}"><i class="fa-solid fa-cubes"></i> 進入此句型產生器</button>
          </div>
        </div>

        <div class="sf-chip-row" role="group" aria-label="核心主題篩選">
          <button type="button" class="sf-chip ${ui.coreTheme === 'all' ? 'active' : ''}" data-action="set-core-theme" data-theme="all">全部 30 句</button>
          ${curriculum.coreThemes.map(th => `
            <button type="button" class="sf-chip ${ui.coreTheme === th.id ? 'active' : ''}" data-action="set-core-theme" data-theme="${esc(th.id)}">${th.icon} ${esc(th.name)}</button>
          `).join('')}
        </div>

        <!-- Numbered Sequential Stepper Rail -->
        <div class="sf-core-rail" aria-label="核心 30 句序號導覽">
          ${filtered.map((c, idx) => {
            const r = progress.records[c.id];
            const cls = isSentenceMastered(r) ? 'mastered' : (isSentenceStudied(r) ? 'studied' : '');
            return `<button type="button" class="sf-rail-dot ${cls} ${idx === ui.coreIdx ? 'current' : ''}" data-action="select-core-idx" data-idx="${idx}" title="${esc(c.id)}: ${esc(c.spoken)} (${esc(c.zh)})">${c.order}</button>`;
          }).join('')}
        </div>
      </div>

      <!-- Focused Active Study Card -->
      <div class="sf-card sf-study-card">
        <div class="sf-study-top">
          <div class="sf-pill-row">
            <span class="sf-badge primary">${esc(item.id)}</span>
            <span class="sf-badge soft">${esc(item.themeName)}</span>
            <span class="sf-badge soft">${DIFF_LABELS[item.difficulty]}</span>
            <span class="sf-badge outline" title="與 Level 2 共用基準句關聯">關聯 ${esc(item.linkedDailyId)}</span>
            ${mastered ? '<span class="sf-badge success">🏆 已掌握</span>' : (studied ? '<span class="sf-badge info">📘 已學習（待主動複習掌握）</span>' : '<span class="sf-badge outline">🆕 未學習</span>')}
          </div>
          <div class="sf-inline-actions">
            <button type="button" class="sf-icon-btn ${fav ? 'fav-active' : ''}" data-action="toggle-fav" data-id="${esc(item.id)}" aria-label="收藏此句" title="收藏常用句">
              <i class="fa-${fav ? 'solid' : 'regular'} fa-star"></i>
            </button>
            <button type="button" class="sf-btn secondary sm" data-action="mark-core-studied" data-id="${esc(item.id)}">
              <i class="fa-solid fa-check"></i> ${studied ? '再次記錄學習' : '標記已學並排入複習'}
            </button>
          </div>
        </div>

        <div class="sf-main-sentence-box ${ui.coreShowRecall && !ui.coreRecallResult ? 'sf-masked-recall' : ''}">
          ${ui.coreShowRecall && !ui.coreRecallResult ? '<div class="sf-mask-banner">🙈 主動回憶測試中：印尼文答案已自動遮蔽，請先在下方回憶作答！</div>' : ''}
          <div class="sf-formula-tag">核心公式：<code>${esc(item.patternFormula)}</code></div>
          <div class="sf-id-headline">${esc(item.spoken)}</div>
          <div class="sf-zh-headline">${esc(item.zh)}</div>
          <div class="sf-pron-line">
            <span class="sf-ipa">${esc(item.ipa)}</span>
            <span class="sf-syllables">${esc(item.pronunciationHint)}</span>
          </div>
          <div class="sf-audio-bar">
            <button type="button" class="sf-btn primary" data-action="speak-id" data-text="${esc(item.spoken)}" data-rate="1"><i class="fa-solid fa-volume-high"></i> 母語發音 (1.0x)</button>
            <button type="button" class="sf-btn secondary" data-action="speak-id" data-text="${esc(item.spoken)}" data-rate="0.72"><i class="fa-solid fa-gauge-simple-low"></i> 慢速模仿 (0.72x)</button>
            <button type="button" class="sf-btn secondary" data-action="speak-bi" data-id-text="${esc(item.spoken)}" data-zh-text="${esc(item.zh)}"><i class="fa-solid fa-language"></i> 中印雙語</button>
          </div>
        </div>

        <!-- Register Comparison -->
        <div class="sf-register-grid ${ui.coreShowRecall && !ui.coreRecallResult ? 'sf-masked-recall' : ''}">
          <div class="sf-register-box">
            <span class="sf-reg-label formal">正式表達 (Baku)</span>
            <div class="sf-reg-text">${esc(item.formal)}</div>
            <button type="button" class="sf-mini-play" data-action="speak-id" data-text="${esc(item.formal)}" data-rate="1"><i class="fa-solid fa-volume-high"></i> 朗讀</button>
          </div>
          <div class="sf-register-box">
            <span class="sf-reg-label informal">非正式口語 (Santai)</span>
            <div class="sf-reg-text">${esc(item.informal)}</div>
            <button type="button" class="sf-mini-play" data-action="speak-id" data-text="${esc(item.informal)}" data-rate="1"><i class="fa-solid fa-volume-high"></i> 朗讀</button>
          </div>
        </div>

        <!-- Word-by-word Token Breakdown -->
        <div class="sf-section-block">
          <h4><i class="fa-solid fa-puzzle-piece"></i> 單字拆解與逐字語序（點擊單字發音）</h4>
          <div class="sf-tokens-row">
            ${item.tokens.map(tk => `
              <button type="button" class="sf-token-chip" data-action="speak-id" data-text="${esc(tk.word)}" data-rate="0.9">
                <strong>${esc(tk.word)}</strong>
                <span>${esc(tk.gloss)}</span>
                ${tk.affix ? `<em>${esc(tk.affix)}</em>` : ''}
              </button>
            `).join('')}
          </div>
          <p class="sf-literal-line"><strong>逐字語序：</strong>${esc(item.literalZh)}</p>
        </div>

        <!-- Grammar & Cultural Localization Notes -->
        <div class="sf-notes-grid">
          <div class="sf-note-box">
            <h4><i class="fa-solid fa-graduation-cap"></i> 文法反向解析</h4>
            <p>${esc(item.grammar)}</p>
          </div>
          <div class="sf-note-box">
            <h4><i class="fa-solid fa-earth-asia"></i> 使用情境與印尼在地注意事項</h4>
            <p><strong>情境：</strong>${esc(item.situation)}</p>
            <p>${esc(item.usageNote)}</p>
          </div>
        </div>

        <!-- 6-8 Natural Extensions -->
        <div class="sf-section-block">
          <h4><i class="fa-solid fa-code-branch"></i> 自然延伸例句（共 ${item.extensions.length} 句 · 舉一反三）</h4>
          <div class="sf-ext-grid">
            ${item.extensions.map(ext => `
              <div class="sf-ext-card">
                <div class="sf-ext-head">
                  <span class="sf-badge soft">${esc(ext.tag)}</span>
                  <button type="button" class="sf-mini-play" data-action="speak-id" data-text="${esc(ext.id)}" data-rate="1" aria-label="播放 ${esc(ext.id)}"><i class="fa-solid fa-volume-high"></i></button>
                </div>
                <div class="sf-ext-id">${esc(ext.id)}</div>
                <div class="sf-ext-zh">${esc(ext.zh)}</div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Embedded Instant Active Recall Practice -->
        <div class="sf-instant-practice" data-no-indo-tip="1">
          <div class="sf-instant-head">
            <h4><i class="fa-solid fa-bolt"></i> 即時主動回憶練習（遮住答案說／寫一次，才真正記進腦袋！）</h4>
            <button type="button" class="sf-btn ${ui.coreShowRecall ? 'secondary' : 'primary'} sm" data-action="toggle-core-recall">
              ${ui.coreShowRecall ? '收起練習' : '⚡ 開始即時回憶'}
            </button>
          </div>
          ${ui.coreShowRecall ? `
            <div class="sf-instant-body">
              <p class="sf-prompt-zh">請不看上方印尼文，用印尼語表達：「<strong>${esc(item.zh)}</strong>」</p>
              <div class="sf-input-row">
                <input type="text" class="sf-text-input" id="sf-core-recall-input" value="${esc(ui.coreRecallInput)}" placeholder="輸入印尼文（或先大聲說出後點核對）...">
                <button type="button" class="sf-btn primary" data-action="check-core-recall" data-id="${esc(item.id)}">核對答案</button>
              </div>
              ${ui.coreRecallResult ? `
                <div class="sf-feedback-box ${ui.coreRecallResult.passed ? 'ok' : 'warn'}">
                  <strong>比對參考：${ui.coreRecallResult.score}%</strong> · ${esc(ui.coreRecallResult.feedback)}
                  <div class="sf-ref-ans">參考句：<b>${esc(item.spoken)}</b>（口語：${esc(item.informal)}）</div>
                  <div class="sf-rate-row">
                    <span>依剛才回憶流暢度排入 SRS：</span>
                    <button type="button" class="sf-rate-btn q1" data-action="rate-core-recall" data-id="${esc(item.id)}" data-q="1">1 忘記</button>
                    <button type="button" class="sf-rate-btn q2" data-action="rate-core-recall" data-id="${esc(item.id)}" data-q="2">2 有點卡</button>
                    <button type="button" class="sf-rate-btn q3" data-action="rate-core-recall" data-id="${esc(item.id)}" data-q="3">3 想起來</button>
                    <button type="button" class="sf-rate-btn q4" data-action="rate-core-recall" data-id="${esc(item.id)}" data-q="4">4 很熟練</button>
                  </div>
                </div>
              ` : ''}
            </div>
          ` : ''}
        </div>

        <div class="sf-pager-bar">
          <button type="button" class="sf-btn secondary" data-action="core-prev" ${ui.coreIdx === 0 ? 'disabled' : ''}><i class="fa-solid fa-arrow-left"></i> 上一句</button>
          <span class="sf-pager-info">第 ${ui.coreIdx + 1} / ${filtered.length} 句</span>
          <button type="button" class="sf-btn primary" data-action="core-next" ${ui.coreIdx >= filtered.length - 1 ? 'disabled' : ''}>下一句 <i class="fa-solid fa-arrow-right"></i></button>
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // Tab 2: Mode B — Daily 300 Categorized Library (Level 2)
  // --------------------------------------------------------------------------
  function getFilteredDaily300() {
    const q = ui.dailyQuery.trim().toLowerCase();
    return curriculum.daily300.filter(d => {
      if (ui.dailyCat !== 'all' && d.categoryId !== ui.dailyCat) return false;
      if (ui.dailyDiff !== 'all' && String(d.difficulty) !== String(ui.dailyDiff)) return false;
      const rec = progress.records[d.id];
      if (ui.dailyStatus === 'favorites' && !progress.favorites.includes(d.id)) return false;
      if (ui.dailyStatus === 'due' && !(rec && rec.dueAt > 0 && rec.dueAt <= Date.now())) return false;
      if (ui.dailyStatus === 'mistakes' && !progress.mistakes[d.id]) return false;
      if (ui.dailyStatus === 'mastered' && !isSentenceMastered(rec)) return false;
      if (ui.dailyStatus === 'new' && isSentenceStudied(rec)) return false;
      if (q) {
        const hay = `${d.id} ${d.spoken} ${d.formal} ${d.informal} ${d.zh} ${d.focusGloss} ${d.categoryName}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderDaily300() {
    const filtered = getFilteredDaily300();
    const visible = filtered.slice(0, ui.dailyLimit);

    return `
      <div class="sf-card">
        <div class="sf-card-head">
          <div>
            <span class="sf-kicker">📚 Level 2 · 15 大生活情境 × 20 句 ＝ 完整 300 個高頻實用短句</span>
            <h3>生活 300 句探索與快速複習庫</h3>
          </div>
          <div class="sf-inline-actions">
            <button type="button" class="sf-btn primary sm" data-action="quick-review-filtered" data-mode="flashcard" ${filtered.length === 0 ? 'disabled' : ''}><i class="fa-solid fa-layer-group"></i> 記憶卡 (${Math.min(20, filtered.length)})</button>
            <button type="button" class="sf-btn secondary sm" data-action="quick-review-filtered" data-mode="listening" ${filtered.length === 0 ? 'disabled' : ''}><i class="fa-solid fa-headphones"></i> 聽力抽測</button>
            <button type="button" class="sf-btn secondary sm" data-action="quick-review-filtered" data-mode="speaking" ${filtered.length === 0 ? 'disabled' : ''}><i class="fa-solid fa-microphone"></i> 口說抽練</button>
          </div>
        </div>

        <div class="sf-filter-toolbar">
          <div class="sf-search-wrap">
            <i class="fa-solid fa-magnifying-glass"></i>
            <input type="search" id="sf-daily-search" class="sf-text-input" value="${esc(ui.dailyQuery)}" placeholder="搜尋印尼文、中文、情境或 ID（如 DAILY-121、QRIS、炒飯）...">
          </div>
          <select id="sf-daily-diff" class="sf-select" aria-label="依難度篩選">
            <option value="all" ${ui.dailyDiff === 'all' ? 'selected' : ''}>全部難度</option>
            <option value="1" ${ui.dailyDiff === '1' ? 'selected' : ''}>L1 基礎</option>
            <option value="2" ${ui.dailyDiff === '2' ? 'selected' : ''}>L2 實用</option>
            <option value="3" ${ui.dailyDiff === '3' ? 'selected' : ''}>L3 進階</option>
          </select>
          <select id="sf-daily-status" class="sf-select" aria-label="依學習狀態篩選">
            <option value="all" ${ui.dailyStatus === 'all' ? 'selected' : ''}>全部狀態</option>
            <option value="favorites" ${ui.dailyStatus === 'favorites' ? 'selected' : ''}>⭐ 已收藏 (${progress.favorites.length})</option>
            <option value="due" ${ui.dailyStatus === 'due' ? 'selected' : ''}>🔁 待複習</option>
            <option value="mistakes" ${ui.dailyStatus === 'mistakes' ? 'selected' : ''}>🎯 錯題集 (${Object.keys(progress.mistakes).length})</option>
            <option value="mastered" ${ui.dailyStatus === 'mastered' ? 'selected' : ''}>🏆 已掌握</option>
            <option value="new" ${ui.dailyStatus === 'new' ? 'selected' : ''}>🆕 尚未學習</option>
          </select>
        </div>

        <div class="sf-chip-row scrollable" role="group" aria-label="15 大情境分類篩選">
          <button type="button" class="sf-chip ${ui.dailyCat === 'all' ? 'active' : ''}" data-action="set-daily-cat" data-cat="all">全部 300 句</button>
          ${curriculum.categories.map(c => `
            <button type="button" class="sf-chip ${ui.dailyCat === c.id ? 'active' : ''}" data-action="set-daily-cat" data-cat="${esc(c.id)}">${c.icon} ${esc(c.name)}</button>
          `).join('')}
        </div>

        <div class="sf-result-bar">
          <span>符合條件：<strong>${filtered.length}</strong> / 300 句</span>
          ${ui.dailyQuery || ui.dailyCat !== 'all' || ui.dailyDiff !== 'all' || ui.dailyStatus !== 'all'
            ? '<button type="button" class="sf-link-btn" data-action="reset-daily-filters">重設篩選</button>'
            : ''}
        </div>
      </div>

      ${filtered.length === 0 ? `
        <div class="sf-card sf-empty-state">
          <p>找不到符合條件的短句，試試調整篩選或清除搜尋關鍵字。</p>
        </div>
      ` : `
        <div class="sf-daily-grid">
          ${visible.map(d => {
            const rec = progress.records[d.id];
            const studied = isSentenceStudied(rec);
            const mastered = isSentenceMastered(rec);
            const fav = progress.favorites.includes(d.id);
            const expanded = ui.dailyExpandedId === d.id;
            return `
              <article class="sf-daily-card ${mastered ? 'mastered' : ''}">
                <div class="sf-daily-card-top">
                  <div class="sf-pill-row">
                    <span class="sf-id-code">${esc(d.id)}</span>
                    <span class="sf-badge soft">${esc(d.categoryName)}</span>
                    <span class="sf-badge outline">${DIFF_LABELS[d.difficulty]}</span>
                    ${mastered ? '<span class="sf-badge success">已掌握</span>' : (studied ? '<span class="sf-badge info">已學</span>' : '')}
                  </div>
                  <button type="button" class="sf-icon-btn sm ${fav ? 'fav-active' : ''}" data-action="toggle-fav" data-id="${esc(d.id)}" aria-label="收藏 ${esc(d.id)}">
                    <i class="fa-${fav ? 'solid' : 'regular'} fa-star"></i>
                  </button>
                </div>

                <div class="sf-daily-id">${esc(d.spoken)}</div>
                <div class="sf-daily-zh">${esc(d.zh)}</div>
                <div class="sf-daily-meta">
                  <span class="sf-focus-tag">${esc(d.focusGloss)}</span>
                  <span class="sf-ipa sm">${esc(d.ipa)}</span>
                </div>

                <div class="sf-daily-actions">
                  <button type="button" class="sf-btn primary xs" data-action="speak-id" data-text="${esc(d.spoken)}" data-rate="1"><i class="fa-solid fa-volume-high"></i> 發音</button>
                  <button type="button" class="sf-btn secondary xs" data-action="speak-id" data-text="${esc(d.spoken)}" data-rate="0.72">🐢 慢速</button>
                  <button type="button" class="sf-btn secondary xs" data-action="toggle-daily-expand" data-id="${esc(d.id)}">
                    ${expanded ? '收起解析 ▲' : '拆解與語體 ▼'}
                  </button>
                  <button type="button" class="sf-btn outline xs" data-action="mark-daily-studied" data-id="${esc(d.id)}">
                    ${studied ? '✓ 已排入複習' : '+ 加入複習'}
                  </button>
                </div>

                ${expanded ? `
                  <div class="sf-daily-detail">
                    <div class="sf-detail-reg">
                      <div><strong>正式 (Baku)：</strong>${esc(d.formal)} <button type="button" class="sf-mini-play" data-action="speak-id" data-text="${esc(d.formal)}" data-rate="1"><i class="fa-solid fa-volume-high"></i></button></div>
                      <div><strong>口語 (Santai)：</strong>${esc(d.informal)} <button type="button" class="sf-mini-play" data-action="speak-id" data-text="${esc(d.informal)}" data-rate="1"><i class="fa-solid fa-volume-high"></i></button></div>
                    </div>
                    <div class="sf-detail-tokens">
                      ${d.tokens.map(t => `<span class="sf-mini-token"><b>${esc(t.word)}</b> ${esc(t.gloss)}</span>`).join('')}
                    </div>
                    <p><strong>文法：</strong>${esc(d.grammar)}</p>
                    <p><strong>發音輔助：</strong>${esc(d.pronunciationHint)}</p>
                    <p><strong>使用注意：</strong>${esc(d.usageNote)}</p>
                    <p class="sf-muted-sm"><strong>核心句型：</strong>${esc(d.coreId)}（<code>${esc(d.patternFormula)}</code>）</p>
                  </div>
                ` : ''}
              </article>
            `;
          }).join('')}
        </div>
        ${filtered.length > visible.length ? `
          <div class="sf-load-more-wrap">
            <button type="button" class="sf-btn secondary" data-action="load-more-daily">顯示更多（已顯示 ${visible.length} / ${filtered.length} 句）</button>
          </div>
        ` : ''}
      `}
    `;
  }

  // --------------------------------------------------------------------------
  // Tab 3: Mode C — Flashcard Active Recall + SM-2
  // --------------------------------------------------------------------------
  function renderFlashcard() {
    const queueLen = ui.fcQueue.length;
    const isFinished = queueLen === 0 || ui.fcIdx >= queueLen;
    const currentId = !isFinished ? ui.fcQueue[ui.fcIdx] : null;
    const item = currentId ? getItem(currentId) : null;
    const dir = ui.fcDirection === 'mixed' ? (ui.fcIdx % 2 === 0 ? 'zh2id' : 'id2zh') : ui.fcDirection;

    return `
      <div class="sf-card">
        <div class="sf-card-head">
          <div>
            <span class="sf-kicker">🗂️ Mode C · 主動回憶記憶卡（SM-2 間隔重複演算法）</span>
            <h3>先在腦中提取，再點擊翻面核對（快捷鍵：Space 翻面 · 1–4 評分 · R 播放）</h3>
          </div>
        </div>

        <div class="sf-fc-controls">
          <div class="sf-seg-group" role="group" aria-label="複習來源">
            <button type="button" class="sf-seg-btn ${ui.fcScope === 'due' ? 'active' : ''}" data-action="set-fc-scope" data-scope="due">🔁 今日到期</button>
            <button type="button" class="sf-seg-btn ${ui.fcScope === 'core30' ? 'active' : ''}" data-action="set-fc-scope" data-scope="core30">⭐ 核心 30</button>
            <button type="button" class="sf-seg-btn ${ui.fcScope === 'daily300' ? 'active' : ''}" data-action="set-fc-scope" data-scope="daily300">📚 生活 300</button>
            <button type="button" class="sf-seg-btn ${ui.fcScope === 'favorites' ? 'active' : ''}" data-action="set-fc-scope" data-scope="favorites">★ 收藏 (${progress.favorites.length})</button>
            <button type="button" class="sf-seg-btn ${ui.fcScope === 'mistakes' ? 'active' : ''}" data-action="set-fc-scope" data-scope="mistakes">🎯 錯題 (${Object.keys(progress.mistakes).length})</button>
          </div>
          <div class="sf-seg-group" role="group" aria-label="回憶方向">
            <button type="button" class="sf-seg-btn ${ui.fcDirection === 'zh2id' ? 'active' : ''}" data-action="set-fc-dir" data-dir="zh2id">中 → 印（主動說出）</button>
            <button type="button" class="sf-seg-btn ${ui.fcDirection === 'id2zh' ? 'active' : ''}" data-action="set-fc-dir" data-dir="id2zh">印 → 中（快速理解）</button>
            <button type="button" class="sf-seg-btn ${ui.fcDirection === 'mixed' ? 'active' : ''}" data-action="set-fc-dir" data-dir="mixed">雙向混合</button>
          </div>
        </div>
      </div>

      ${isFinished ? `
        <div class="sf-card sf-empty-state">
          <h3>🎉 ${ui.fcDoneCount > 0 ? `完成本輪 ${ui.fcDoneCount} 張主動回憶！` : '此清單目前沒有待複習卡片'}</h3>
          <p>${ui.fcDoneCount > 0 ? '系統已依你的熟悉度自動計算下次最佳複習日期。' : '試試切換「核心 30 句」或先收藏喜歡的句子！'}</p>
          <div class="sf-inline-actions" style="justify-content:center; margin-top:1rem;">
            <button type="button" class="sf-btn primary" data-action="set-fc-scope" data-scope="core30">練習核心 30 句</button>
            <button type="button" class="sf-btn secondary" data-action="switch-tab" data-tab="dashboard">返回今日計畫</button>
          </div>
        </div>
      ` : `
        <div class="sf-fc-stage" data-no-indo-tip="1">
          <div class="sf-fc-progress">
            <span>卡片進度：${ui.fcIdx + 1} / ${queueLen}</span>
            <span>${esc(item.id)} · ${esc(item.categoryName)}</span>
          </div>

          <div class="sf-flashcard ${ui.fcFlipped ? 'flipped' : ''}" tabindex="0" role="button" aria-label="點擊翻轉記憶卡" data-action="flip-fc">
            <div class="sf-fc-face">
              <span class="sf-badge soft">${dir === 'zh2id' ? '中文 → 印尼文（請先說出或想出印尼文）' : '印尼文 → 中文（請先理解句意）'}</span>
              ${!ui.fcFlipped ? `
                <div class="sf-fc-prompt">${dir === 'zh2id' ? esc(item.zh) : esc(item.spoken)}</div>
                <p class="sf-fc-hint">${dir === 'zh2id' ? `情境：${esc(item.situation)}` : `${esc(item.ipa)}`}</p>
                <div class="sf-inline-actions" style="justify-content:center; margin-top:1rem;">
                  ${dir === 'id2zh' ? `<button type="button" class="sf-btn secondary sm" data-action="speak-id" data-text="${esc(item.spoken)}" data-rate="1"><i class="fa-solid fa-volume-high"></i> 聽發音</button>` : ''}
                  <button type="button" class="sf-btn primary" data-action="flip-fc">點擊翻面看答案 (Space)</button>
                </div>
              ` : `
                <div class="sf-fc-answer-id">${esc(item.spoken)}</div>
                <div class="sf-fc-answer-zh">${esc(item.zh)}</div>
                <div class="sf-fc-answer-meta">
                  <span><strong>IPA：</strong>${esc(item.ipa)}</span>
                  <span><strong>正式：</strong>${esc(item.formal)}</span>
                  <span><strong>口語：</strong>${esc(item.informal)}</span>
                </div>
                <div class="sf-fc-answer-grammar"><strong>文法與逐字：</strong>${esc(item.literalZh)} ｜ ${esc(item.grammar)}</div>
                <div class="sf-audio-bar" style="justify-content:center;">
                  <button type="button" class="sf-btn primary sm" data-action="speak-id" data-text="${esc(item.spoken)}" data-rate="1"><i class="fa-solid fa-volume-high"></i> 正常發音 (R)</button>
                  <button type="button" class="sf-btn secondary sm" data-action="speak-id" data-text="${esc(item.spoken)}" data-rate="0.72">🐢 慢速</button>
                  <button type="button" class="sf-btn outline sm" data-action="toggle-fav" data-id="${esc(item.id)}">${progress.favorites.includes(item.id) ? '★ 已收藏' : '☆ 收藏'}</button>
                </div>
              `}
            </div>
          </div>

          ${ui.fcFlipped ? `
            <div class="sf-fc-rating-panel">
              <p>你剛才主動回憶的流暢度如何？（系統將依 SM-2 自動排程下次複習）</p>
              <div class="sf-rate-grid">
                <button type="button" class="sf-rate-btn q1" data-action="rate-fc" data-q="1" data-skill="${dir === 'zh2id' ? 'zhToTarget' : 'reading'}"><strong>1 · 忘記了</strong><span>10 分鐘後重現 · 加入錯題</span></button>
                <button type="button" class="sf-rate-btn q2" data-action="rate-fc" data-q="2" data-skill="${dir === 'zh2id' ? 'zhToTarget' : 'reading'}"><strong>2 · 有點卡</strong><span>1 天後優先複習</span></button>
                <button type="button" class="sf-rate-btn q3" data-action="rate-fc" data-q="3" data-skill="${dir === 'zh2id' ? 'zhToTarget' : 'reading'}"><strong>3 · 想起來</strong><span>依 SM-2 拉長間隔</span></button>
                <button type="button" class="sf-rate-btn q4" data-action="rate-fc" data-q="4" data-skill="${dir === 'zh2id' ? 'zhToTarget' : 'reading'}"><strong>4 · 很熟練</strong><span>降低出現頻率</span></button>
              </div>
            </div>
          ` : ''}
        </div>
      `}
    `;
  }

  // --------------------------------------------------------------------------
  // Tab 4: Mode D — Listening (Choice + Dictation)
  // --------------------------------------------------------------------------
  function renderListening() {
    const item = ui.lsQueue[ui.lsIdx % Math.max(1, ui.lsQueue.length)] || curriculum.core30[0];
    return `
      <div class="sf-card" data-no-indo-tip="1">
        <div class="sf-card-head">
          <div>
            <span class="sf-kicker">🎧 Mode D · 母語聽力訓練（正常 / 慢速 / 重複播放）</span>
            <h3>從聲音直接建立理解反射（本輪答對：${ui.lsSessionRight}/${ui.lsSessionTotal}）</h3>
          </div>
          <div class="sf-seg-group">
            <button type="button" class="sf-seg-btn ${ui.lsMode === 'choice' ? 'active' : ''}" data-action="set-ls-mode" data-mode="choice">聽音選義</button>
            <button type="button" class="sf-seg-btn ${ui.lsMode === 'dictation' ? 'active' : ''}" data-action="set-ls-mode" data-mode="dictation">聽寫練習</button>
          </div>
        </div>

        <div class="sf-listen-player">
          <div class="sf-listen-meta">
            <span class="sf-badge soft">${esc(item.id)} · ${esc(item.categoryName)}</span>
            <span class="sf-badge outline">${DIFF_LABELS[item.difficulty]}</span>
          </div>
          <div class="sf-audio-bar" style="justify-content:center; margin: 1rem 0;">
            <button type="button" class="sf-btn primary lg" data-action="speak-id" data-text="${esc(item.spoken)}" data-rate="1"><i class="fa-solid fa-play"></i> 正常播放 (1.0x)</button>
            <button type="button" class="sf-btn secondary lg" data-action="speak-id" data-text="${esc(item.spoken)}" data-rate="0.72"><i class="fa-solid fa-turtle"></i> 慢速播放 (0.72x)</button>
            <button type="button" class="sf-btn outline" data-action="ls-toggle-hint"><i class="fa-solid fa-lightbulb"></i> ${ui.lsShowHint ? '隱藏音節提示' : '音節／情境提示'}</button>
          </div>
          ${ui.lsShowHint ? `<div class="sf-hint-strip">情境：${esc(item.situation)} ｜ 音節結構：<code>${esc(item.pronunciationHint.split('｜')[0])}</code></div>` : ''}
        </div>

        ${ui.lsMode === 'choice' ? `
          <div class="sf-choice-grid">
            ${ui.lsOptions.map((opt, idx) => {
              let stateCls = '';
              if (ui.lsAnswered) {
                if (opt.correct) stateCls = 'correct';
                else if (ui.lsAnswered.selectedIdx === idx) stateCls = 'wrong';
              }
              return `
                <button type="button" class="sf-choice-btn ${stateCls}" data-action="answer-ls-choice" data-idx="${idx}" ${ui.lsAnswered ? 'disabled' : ''}>
                  <span class="sf-choice-key">${idx + 1}</span>
                  <span>${esc(opt.zh)}</span>
                </button>
              `;
            }).join('')}
          </div>
        ` : `
          <div class="sf-dictation-box">
            <p class="sf-muted-sm">請聆聽上方印尼文發音後，輸入你聽到的完整句子（不區分大小寫與標點）：</p>
            <div class="sf-input-row">
              <input type="text" id="sf-ls-dict-input" class="sf-text-input" value="${esc(ui.lsDictInput)}" placeholder="例如：Selamat pagi..." ${ui.lsAnswered ? 'disabled' : ''}>
              <button type="button" class="sf-btn primary" data-action="submit-ls-dictation" ${ui.lsAnswered ? 'disabled' : ''}>送出核對</button>
            </div>
          </div>
        `}

        ${ui.lsAnswered ? `
          <div class="sf-feedback-box ${ui.lsAnswered.ok ? 'ok' : 'warn'}">
            <strong>${ui.lsAnswered.ok ? '✅ 聽辨正確！' : '🔄 再聽一次對照原文！'}</strong>
            <p>${esc(ui.lsAnswered.feedback)}</p>
            <div class="sf-ref-ans">
              <div><strong>印尼文原文：</strong>${esc(item.spoken)} <button type="button" class="sf-mini-play" data-action="speak-id" data-text="${esc(item.spoken)}" data-rate="1"><i class="fa-solid fa-volume-high"></i></button></div>
              <div><strong>繁體中文：</strong>${esc(item.zh)}</div>
              <div><strong>文法重點：</strong>${esc(item.grammar)}</div>
            </div>
            <div class="sf-inline-actions" style="margin-top:0.8rem;">
              <button type="button" class="sf-btn primary" data-action="ls-next">下一題 <i class="fa-solid fa-arrow-right"></i></button>
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // Tab 5: Modes E & F — Speaking Production & Shadowing
  // --------------------------------------------------------------------------
  function renderSpeakingAndShadowing() {
    const item = ui.spQueue[ui.spIdx % Math.max(1, ui.spQueue.length)] || curriculum.core30[0];
    const hasSR = !!getSpeechRecognitionCtor();
    const chunks = splitIntoShadowingChunks(item.spoken);

    return `
      <div class="sf-card">
        <div class="sf-card-head">
          <div>
            <span class="sf-kicker">🗣️ Mode E & F · 主動口說 × Kazuma 重疊練習（Overlapping）× 3 秒暫停問答流</span>
            <h3>${ui.spSubMode === 'speaking' ? '看中文主動說出印尼文（口腔反射訓練）' : ui.spSubMode === 'pause3s' ? '邊走邊捂耳搶答：3 秒暫停問答通勤連播流' : '母語發音分段＋Kazuma 同步疊音跟讀'}</h3>
          </div>
          <div class="sf-seg-group">
            <button type="button" class="sf-seg-btn ${ui.spSubMode === 'speaking' ? 'active' : ''}" data-action="set-sp-submode" data-sub="speaking">🎤 Mode E 口說</button>
            <button type="button" class="sf-seg-btn ${ui.spSubMode === 'shadowing' ? 'active' : ''}" data-action="set-sp-submode" data-sub="shadowing">🎧 Mode F 重疊跟讀</button>
            <button type="button" class="sf-seg-btn ${ui.spSubMode === 'pause3s' ? 'active' : ''}" data-action="set-sp-submode" data-sub="pause3s">🚶 3 秒問答流</button>
          </div>
        </div>

        <div class="sf-pill-row" style="margin-bottom:0.8rem;">
          <span class="sf-badge primary">${esc(item.id)}</span>
          <span class="sf-badge soft">${esc(item.categoryName)}</span>
          <span class="sf-badge outline">${ui.spIdx + 1} / ${ui.spQueue.length}</span>
        </div>

        ${ui.spSubMode === 'speaking' ? `
          <div class="sf-speaking-stage" data-no-indo-tip="1">
            <div class="sf-prompt-box">
              <span class="sf-kicker">請說出這句話的印尼文：</span>
              <div class="sf-zh-headline">${esc(item.zh)}</div>
              <p class="sf-muted-sm">情境：${esc(item.situation)}</p>
              ${ui.spShowHint ? `<div class="sf-hint-strip">起頭提示：<code>${esc(item.spoken.split(' ').slice(0, 2).join(' '))} ...</code>（共 ${item.tokens.length} 詞）</div>` : ''}
            </div>

            <div class="sf-mic-panel">
              ${hasSR ? `
                <button type="button" class="sf-btn ${ui.spListening ? 'danger' : 'primary'} lg" data-action="toggle-sp-mic">
                  <i class="fa-solid ${ui.spListening ? 'fa-stop' : 'fa-microphone'}"></i>
                  ${ui.spListening ? '停止辨識（聆聽 id-ID 中...）' : '開始語音辨識開口說 (id-ID)'}
                </button>
              ` : `
                <div class="sf-fallback-notice">
                  <i class="fa-solid fa-circle-info"></i>
                  <span>目前瀏覽器不支援 Web Speech 語音辨識。請直接大聲說出後使用下方「打字核對」或「顯示參考答案自評」，完全不影響口說訓練！</span>
                </div>
              `}
              <div class="sf-inline-actions" style="justify-content:center;">
                <button type="button" class="sf-btn secondary sm" data-action="sp-toggle-hint">💡 關鍵字提示</button>
                <button type="button" class="sf-btn secondary sm" data-action="sp-toggle-answer">👀 ${ui.spShowAnswer ? '隱藏參考答案' : '偷看參考答案'}</button>
                <button type="button" class="sf-btn outline sm" data-action="speak-id" data-text="${esc(item.spoken)}" data-rate="0.85">🔊 聽示範音</button>
              </div>
            </div>

            <div class="sf-input-row" style="margin-top:0.8rem;">
              <input type="text" id="sf-sp-text-input" class="sf-text-input" value="${esc(ui.spInput)}" placeholder="語音辨識結果會自動填入，也可直接打字核對...">
              <button type="button" class="sf-btn primary" data-action="check-speaking">比對參考答案</button>
            </div>

            ${ui.spShowAnswer ? `
              <div class="sf-ref-ans" style="margin-top:0.8rem;">
                <div><strong>自然口語：</strong>${esc(item.spoken)} <span class="sf-ipa sm">${esc(item.ipa)}</span></div>
                <div><strong>正式 (Baku)：</strong>${esc(item.formal)} ｜ <strong>口語 (Santai)：</strong>${esc(item.informal)}</div>
              </div>
            ` : ''}

            ${ui.spResult ? `
              <div class="sf-feedback-box ${ui.spResult.passed ? 'ok' : 'warn'}">
                <div class="sf-score-head">
                  <strong>文字比對吻合度：${ui.spResult.score}%</strong>
                  <span class="sf-badge outline">${esc(ui.spResult.disclaimer)}</span>
                </div>
                <p>${esc(ui.spResult.feedback)}</p>
                <div class="sf-word-diff">
                  ${ui.spResult.matchedWords.length ? `<span class="sf-diff-ok">✓ 命中：${esc(ui.spResult.matchedWords.join(' '))}</span>` : ''}
                  ${ui.spResult.missingWords.length ? `<span class="sf-diff-miss">○ 可補強：${esc(ui.spResult.missingWords.join(' '))}</span>` : ''}
                </div>
                <div class="sf-ref-ans">
                  <div><strong>參考表達：</strong>${esc(item.spoken)} <button type="button" class="sf-mini-play" data-action="speak-id" data-text="${esc(item.spoken)}" data-rate="1"><i class="fa-solid fa-volume-high"></i></button></div>
                  <div><strong>替代口語：</strong>${esc(item.informal)}</div>
                </div>
                <div class="sf-inline-actions" style="margin-top:0.75rem;">
                  <button type="button" class="sf-btn secondary sm" data-action="sp-retry"><i class="fa-solid fa-rotate-left"></i> 重試這句</button>
                  <button type="button" class="sf-btn primary sm" data-action="sp-next">下一句 →</button>
                </div>
              </div>
            ` : `
              <div class="sf-self-rate-bar">
                <span>若已直接大聲說完，也可核對後快速自評：</span>
                <button type="button" class="sf-rate-btn q2" data-action="sp-self-rate" data-q="2">有點卡（重練）</button>
                <button type="button" class="sf-rate-btn q3" data-action="sp-self-rate" data-q="3">流利說出 ✓</button>
              </div>
            `}
          </div>
        ` : ui.spSubMode === 'shadowing' ? `
          <!-- Mode F: Shadowing -->
          <div class="sf-shadowing-stage">
            <div class="sf-main-sentence-box">
              <div class="sf-id-headline">${esc(item.spoken)}</div>
              <div class="sf-zh-headline">${esc(item.zh)}</div>
              <div class="sf-pron-line">
                <span class="sf-ipa">${esc(item.ipa)}</span>
                <span class="sf-syllables">${esc(item.pronunciationHint)}</span>
              </div>
            </div>

            <div class="sf-speed-bar" role="group" aria-label="跟讀語速調整">
              <span>語速調整：</span>
              ${[0.65, 0.75, 0.9, 1.0, 1.15].map(r => `
                <button type="button" class="sf-seg-btn ${ui.shSpeed === r ? 'active' : ''}" data-action="set-sh-speed" data-rate="${r}">${r}x</button>
              `).join('')}
            </div>

            <div class="sf-section-block">
              <h4>步驟 1：分段跟讀（點擊每個意群逐段模仿節奏）</h4>
              <div class="sf-chunk-row">
                ${chunks.map((ch, ci) => `
                  <button type="button" class="sf-chunk-btn ${ui.shActiveChunk === ci ? 'active' : ''}" data-action="play-sh-chunk" data-idx="${ci}" data-text="${esc(ch)}">
                    <span class="sf-chunk-num">${ci + 1}</span>
                    <span>${esc(ch)}</span>
                    <i class="fa-solid fa-volume-high"></i>
                  </button>
                `).join('')}
              </div>
            </div>

            <div class="sf-section-block">
              <h4>步驟 2：完整句子反覆跟讀 × Kazuma「重疊練習（Overlapping）」</h4>
              <p class="sf-muted-sm" style="margin-bottom:0.55rem;">
                ${ui.shOverlapMode
                  ? '🎧 <strong>Kazuma 重疊同步模式已開啟：</strong>請在按下播放的<strong>同一秒同步看著句子大聲疊音唸出來</strong>（聽、說、讀三感官合一，壓縮間隔至 0.45 秒）！'
                  : '🔁 <strong>傳統影子跟讀模式：</strong>每句播完預留 1.6 秒空檔供你複誦。'}
              </p>
              <div class="sf-audio-bar">
                <button type="button" class="sf-btn primary" data-action="play-sh-full" data-text="${esc(item.spoken)}"><i class="fa-solid fa-play"></i> 完整播放 (${ui.shSpeed}x)</button>
                <button type="button" class="sf-btn ${ui.shOverlapMode ? 'primary' : 'outline'}" data-action="toggle-sh-overlap">
                  🎧 ${ui.shOverlapMode ? '重疊練習 Overlapping：開啟' : '切換重疊練習'}
                </button>
                <button type="button" class="sf-btn ${ui.shLooping ? 'danger' : 'secondary'}" data-action="toggle-sh-loop" data-text="${esc(item.spoken)}">
                  <i class="fa-solid ${ui.shLooping ? 'fa-stop' : 'fa-repeat'}"></i> ${ui.shLooping ? '停止反覆跟讀' : '開啟反覆跟讀循環'}
                </button>
                <button type="button" class="sf-btn success" data-action="complete-sh-pass" data-id="${esc(item.id)}">
                  <i class="fa-solid fa-check"></i> 完成 1 輪跟讀 (+8 XP · 今日已跟讀 ${ui.shPassCount} 次)
                </button>
              </div>
            </div>
          </div>
        ` : ui.spSubMode === 'pause3s' ? `
          <!-- 3-Second Pause Q&A Commute Audio Loop (Kumehara x Seino) -->
          <div class="sf-speaking-stage" data-no-indo-tip="1">
            <div class="sf-prompt-box">
              <span class="sf-kicker">🚶 粂原圭太郎 × 清野孝彌「3 秒暫停問答錄音連播法」（建議邊走路或輕捂單耳製造聽覺違和感！）</span>
              <div class="sf-zh-headline">${esc(item.zh)}</div>
              <p class="sf-muted-sm">情境：${esc(item.situation)} ｜ ${ui.p3sPhase ? `<strong style="color:var(--primary);">${esc(ui.p3sPhase)}</strong>` : '按下啟動後：系統顯示中文並停頓 3 秒讓你開口搶答 → 自動播母語正解 → 自動推進下一句！'}</p>
              ${ui.p3sPhase.includes('正解') ? `<div class="sf-ref-ans" style="margin-top:0.55rem;"><strong>🇮🇩 原音核對：</strong>${esc(item.spoken)} <span class="sf-ipa sm">${esc(item.ipa)}</span></div>` : ''}
            </div>
            <div class="sf-audio-bar" style="justify-content:center;margin-top:0.9rem;">
              <button type="button" class="sf-btn ${ui.p3sRunning ? 'danger' : 'primary'} lg" data-action="toggle-p3s-loop">
                <i class="fa-solid ${ui.p3sRunning ? 'fa-stop' : 'fa-person-walking'}"></i>
                ${ui.p3sRunning ? '停止 3 秒問答通勤連播' : '啟動 3 秒暫停問答自動連播'}
              </button>
            </div>
          </div>
        ` : `
          <!-- Fallback -->
          <div></div>
        `}

        <div class="sf-pager-bar">
          <button type="button" class="sf-btn secondary" data-action="sp-prev"><i class="fa-solid fa-arrow-left"></i> 上一句</button>
          <span class="sf-pager-info">句庫序列 ${ui.spIdx + 1} / ${ui.spQueue.length}</span>
          <button type="button" class="sf-btn primary" data-action="sp-next">下一句 <i class="fa-solid fa-arrow-right"></i></button>
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // Tab 6: Mode G — Sentence Builder & Level 3 3,000+ Pattern Engine
  // --------------------------------------------------------------------------
  function renderBuilder() {
    const subTabs = [
      { id: 'matrix', label: '🏭 3,000+ 句型替換器' },
      { id: 'scramble', label: '🔀 單字排序' },
      { id: 'cloze', label: '✏️ 句型填空' },
      { id: 'transform', label: '⚖️ 肯否疑／語體轉換' },
      { id: 'free', label: '✍️ 自由造句診斷' }
    ];

    let body = '';

    if (ui.bdSubMode === 'matrix') {
      const m = curriculum.level3Matrix;
      const matRes = generateMatrixSentence(m, ui.bdMatrixSel, ui.bdMatrixReg);
      const selectedVerb = m.verbs[ui.bdMatrixSel.verbIdx] || m.verbs[0];

      // Pattern-30 builder
      const patConfig = curriculum.patterns.find(p => p.id === ui.bdPatternId) || curriculum.patterns[0];
      const patGen = patternBuilderMap.get(patConfig.id);
      const patSelObj = {};
      for (const [k, slot] of Object.entries(patConfig.slots)) {
        patSelObj[k] = slot.options[ui.bdPatternSel[k] ?? 0] || slot.options[0];
      }
      const patRes = patGen ? patGen.build(patSelObj, ui.bdMatrixReg) : patConfig.sampleFormal;
      const activeOutput = ui.bdMatrixMode === 'universal' ? matRes : patRes;

      body = `
        <div class="sf-builder-panel">
          <div class="sf-inline-actions" style="justify-content:space-between; flex-wrap:wrap; margin-bottom:1rem;">
            <div class="sf-seg-group">
              <button type="button" class="sf-seg-btn ${ui.bdMatrixMode === 'universal' ? 'active' : ''}" data-action="set-matrix-mode" data-mode="universal">全自由句型矩陣 (${curriculum.stats.matrixCombinationCapacity.toLocaleString()} 句)</button>
              <button type="button" class="sf-seg-btn ${ui.bdMatrixMode === 'pattern30' ? 'active' : ''}" data-action="set-matrix-mode" data-mode="pattern30">核心 30 句型專屬產生器 (${curriculum.stats.patternCombinationCapacity.toLocaleString()} 句)</button>
            </div>
            <div class="sf-seg-group">
              <button type="button" class="sf-seg-btn ${ui.bdMatrixReg === 'formal' ? 'active' : ''}" data-action="set-matrix-reg" data-reg="formal">正式語體 (Baku)</button>
              <button type="button" class="sf-seg-btn ${ui.bdMatrixReg === 'informal' ? 'active' : ''}" data-action="set-matrix-reg" data-reg="informal">非正式口語 (Santai)</button>
            </div>
          </div>

          <div class="sf-generated-output">
            <span class="sf-badge primary">${ui.bdMatrixReg === 'formal' ? '正式 Baku' : '日常 Santai'} · 即時組句成果</span>
            <div class="sf-id-headline">${esc(activeOutput.id)}</div>
            <div class="sf-zh-headline">${esc(activeOutput.zh)}</div>
            ${activeOutput.grammarNote ? `<p class="sf-muted-sm">${esc(activeOutput.grammarNote)}</p>` : ''}
            <div class="sf-audio-bar">
              <button type="button" class="sf-btn primary" data-action="speak-id" data-text="${esc(activeOutput.id)}" data-rate="1"><i class="fa-solid fa-volume-high"></i> 朗讀這句</button>
              <button type="button" class="sf-btn secondary" data-action="speak-id" data-text="${esc(activeOutput.id)}" data-rate="0.72">🐢 慢速</button>
              <button type="button" class="sf-btn outline" data-action="save-custom-sentence" data-id-text="${esc(activeOutput.id)}" data-zh-text="${esc(activeOutput.zh)}"><i class="fa-solid fa-bookmark"></i> 收藏到我的造句本 (${progress.customSentences.length})</button>
            </div>
          </div>

          ${ui.bdMatrixMode === 'universal' ? `
            <div class="sf-slot-grid">
              <label class="sf-slot-box">
                <span>1. 主詞替換</span>
                <select class="sf-select" data-action="matrix-change" data-field="subjectIdx">
                  ${m.subjects.map((s, i) => `<option value="${i}" ${ui.bdMatrixSel.subjectIdx === i ? 'selected' : ''}>${esc(ui.bdMatrixReg === 'informal' ? s.informal : s.id)}（${esc(s.zh)}）</option>`).join('')}
                </select>
              </label>
              <label class="sf-slot-box">
                <span>2. 時間體貌／語氣</span>
                <select class="sf-select" data-action="matrix-change" data-field="aspectIdx">
                  ${m.aspects.map((a, i) => `<option value="${i}" ${ui.bdMatrixSel.aspectIdx === i ? 'selected' : ''}>${esc((ui.bdMatrixReg === 'informal' ? a.informal : a.id) || '（無）')} ${a.zh ? `（${esc(a.zh)}）` : '（一般現在）'}</option>`).join('')}
                </select>
              </label>
              <label class="sf-slot-box">
                <span>3. 核心動詞替換</span>
                <select class="sf-select" data-action="matrix-change" data-field="verbIdx">
                  ${m.verbs.map((v, i) => `<option value="${i}" ${ui.bdMatrixSel.verbIdx === i ? 'selected' : ''}>${esc(ui.bdMatrixReg === 'informal' ? v.informal : v.id)}（${esc(v.zh)}）</option>`).join('')}
                </select>
              </label>
              <label class="sf-slot-box">
                <span>4. 受詞／地點替換</span>
                <select class="sf-select" data-action="matrix-change" data-field="objectIdx">
                  ${selectedVerb.objects.map((o, i) => `<option value="${i}" ${(ui.bdMatrixSel.objectIdx || 0) === i ? 'selected' : ''}>${esc(o.id)}（${esc(o.zh)}）</option>`).join('')}
                </select>
              </label>
              <label class="sf-slot-box">
                <span>5. 時間詞變化</span>
                <select class="sf-select" data-action="matrix-change" data-field="timeIdx">
                  ${m.times.map((t, i) => `<option value="${i}" ${ui.bdMatrixSel.timeIdx === i ? 'selected' : ''}>${esc(t.id || '（不加時間）')} ${t.zh ? `（${esc(t.zh)}）` : ''}</option>`).join('')}
                </select>
              </label>
              <label class="sf-slot-box">
                <span>6. 肯定／否定／疑問</span>
                <select class="sf-select" data-action="matrix-change" data-field="mode">
                  ${m.modes.map(md => `<option value="${md.id}" ${ui.bdMatrixSel.mode === md.id ? 'selected' : ''}>${esc(md.label)}</option>`).join('')}
                </select>
              </label>
            </div>
          ` : `
            <div class="sf-slot-box" style="margin-bottom:1rem;">
              <span>選擇核心句型（PATTERN-001 ~ PATTERN-030）：</span>
              <select class="sf-select" data-action="select-pattern30">
                ${curriculum.patterns.map(p => `<option value="${esc(p.id)}" ${ui.bdPatternId === p.id ? 'selected' : ''}>${esc(p.id)} · ${esc(p.title)}（${esc(p.formula)}）</option>`).join('')}
              </select>
            </div>
            <div class="sf-slot-grid">
              ${Object.entries(patConfig.slots).map(([slotKey, slotDef]) => `
                <label class="sf-slot-box">
                  <span>${esc(slotDef.label)}</span>
                  <select class="sf-select" data-action="pattern30-slot" data-slot="${esc(slotKey)}">
                    ${slotDef.options.map((opt, oi) => `<option value="${oi}" ${(ui.bdPatternSel[slotKey] ?? 0) === oi ? 'selected' : ''}>${esc((ui.bdMatrixReg === 'informal' && opt.informal) ? opt.informal : opt.id)}（${esc(opt.zh)}）</option>`).join('')}
                  </select>
                </label>
              `).join('')}
            </div>
          `}
        </div>
      `;
    } else if (ui.bdSubMode === 'scramble') {
      const st = ui.bdScrambleState;
      const usedKeys = new Set(st.picked.map(p => p.key));
      body = `
        <div class="sf-builder-panel" data-no-indo-tip="1">
          <div class="sf-prompt-box">
            <span class="sf-kicker">🔀 點選單字依照印尼語 SVO / D-M 語序排出正確句子：</span>
            <div class="sf-zh-headline">${esc(st.data.zh)}</div>
            <small class="sf-muted-sm">${esc(st.item.id)} · ${esc(st.item.categoryName)}</small>
          </div>

          <div class="sf-drop-zone" aria-label="已選排列句">
            ${st.picked.length === 0 ? '<span class="sf-placeholder">點選下方字塊組出印尼文句子...</span>' : st.picked.map((p, idx) => `
              <button type="button" class="sf-word-tile picked" data-action="scramble-unpick" data-idx="${idx}">${esc(p.text)}</button>
            `).join('')}
          </div>

          <div class="sf-tile-bank">
            ${st.data.tiles.map(t => `
              <button type="button" class="sf-word-tile" data-action="scramble-pick" data-key="${esc(t.key)}" ${usedKeys.has(t.key) ? 'disabled' : ''}>${esc(t.text)}</button>
            `).join('')}
          </div>

          <div class="sf-inline-actions" style="margin-top:1rem;">
            <button type="button" class="sf-btn primary" data-action="scramble-check" ${st.picked.length === 0 ? 'disabled' : ''}>檢查排序</button>
            <button type="button" class="sf-btn secondary" data-action="scramble-clear">重排</button>
            <button type="button" class="sf-btn outline" data-action="scramble-next">下一題 →</button>
          </div>

          ${st.checked ? `
            <div class="sf-feedback-box ${st.checked.ok ? 'ok' : 'warn'}">
              <strong>${st.checked.ok ? '✅ 語序完全正確！' : '🔄 語序還差一點，看看標準排列：'}</strong>
              <div class="sf-ref-ans">正確句子：<b>${esc(st.data.answer)}</b> <button type="button" class="sf-mini-play" data-action="speak-id" data-text="${esc(st.data.answer)}" data-rate="1"><i class="fa-solid fa-volume-high"></i></button></div>
              <p class="sf-muted-sm">文法：${esc(st.item.grammar)}</p>
            </div>
          ` : ''}
        </div>
      `;
    } else if (ui.bdSubMode === 'cloze') {
      const st = ui.bdClozeState;
      body = `
        <div class="sf-builder-panel" data-no-indo-tip="1">
          <div class="sf-prompt-box">
            <span class="sf-kicker">✏️ 句型骨架填空（選出最正確的關鍵詞）</span>
            <div class="sf-id-headline">${esc(st.data.prompt)}</div>
            <div class="sf-zh-headline">${esc(st.data.zh)}</div>
          </div>

          <div class="sf-choice-grid">
            ${st.data.choices.map(ch => {
              let cls = '';
              if (st.picked !== null) {
                if (ch.toLowerCase() === st.data.answer.toLowerCase()) cls = 'correct';
                else if (ch === st.picked) cls = 'wrong';
              }
              return `<button type="button" class="sf-choice-btn ${cls}" data-action="cloze-pick" data-choice="${esc(ch)}" ${st.picked !== null ? 'disabled' : ''}><strong>${esc(ch)}</strong></button>`;
            }).join('')}
          </div>

          ${st.picked !== null ? `
            <div class="sf-feedback-box ${st.ok ? 'ok' : 'warn'}">
              <strong>${st.ok ? '✅ 填空正確！' : `🔄 正確答案是：${esc(st.data.answer)}`}</strong>
              <div class="sf-ref-ans">${esc(st.data.fullSentence)} <button type="button" class="sf-mini-play" data-action="speak-id" data-text="${esc(st.data.fullSentence)}" data-rate="1"><i class="fa-solid fa-volume-high"></i></button></div>
              <p>${esc(st.data.grammarHint)}</p>
              <button type="button" class="sf-btn primary sm" data-action="cloze-next" style="margin-top:0.5rem;">下一題 →</button>
            </div>
          ` : ''}
        </div>
      `;
    } else if (ui.bdSubMode === 'transform') {
      const dr = TRANSFORM_DRILLS[ui.bdTransformIdx % TRANSFORM_DRILLS.length];
      body = `
        <div class="sf-builder-panel" data-no-indo-tip="1">
          <div class="sf-prompt-box">
            <span class="sf-badge primary">${esc(dr.type)}（${ui.bdTransformIdx + 1}/${TRANSFORM_DRILLS.length}）</span>
            <p class="sf-muted-sm" style="margin-top:0.4rem;">原句：<strong>${esc(dr.base)}</strong>（${esc(dr.baseZh)}）</p>
            <div class="sf-zh-headline">${esc(dr.task)}</div>
          </div>
          <div class="sf-input-row">
            <input type="text" id="sf-transform-input" class="sf-text-input" value="${esc(ui.bdTransformInput)}" placeholder="輸入轉換後的印尼文句子...">
            <button type="button" class="sf-btn primary" data-action="check-transform">核對轉換</button>
          </div>
          ${ui.bdTransformResult ? `
            <div class="sf-feedback-box ${ui.bdTransformResult.passed ? 'ok' : 'warn'}">
              <strong>${ui.bdTransformResult.passed ? '✅ 轉換成功！' : '🔄 參考標準轉換：'}</strong>（吻合度 ${ui.bdTransformResult.score}%）
              <div class="sf-ref-ans">標準答案：<b>${esc(dr.answer)}</b> <button type="button" class="sf-mini-play" data-action="speak-id" data-text="${esc(dr.answer)}" data-rate="1"><i class="fa-solid fa-volume-high"></i></button></div>
              <p>${esc(dr.tip)}</p>
              <button type="button" class="sf-btn primary sm" data-action="transform-next" style="margin-top:0.5rem;">下一題轉換 →</button>
            </div>
          ` : ''}
        </div>
      `;
    } else {
      // Free composition with live Indonesian grammar diagnostic
      const promptCore = curriculum.core30[ui.bdFreePatternIdx % curriculum.core30.length];
      body = `
        <div class="sf-builder-panel">
          <div class="sf-prompt-box">
            <span class="sf-badge soft">參考骨架 ${esc(promptCore.id)}：<code>${esc(promptCore.patternFormula)}</code></span>
            <div class="sf-zh-headline">自由造句任務：試著用「${esc(promptCore.themeName)}」造一句屬於你自己的真實印尼語句子！</div>
            <p class="sf-muted-sm">示範原句：${esc(promptCore.spoken)}（${esc(promptCore.zh)}）</p>
          </div>

          <div class="sf-input-row">
            <input type="text" id="sf-free-input" class="sf-text-input" value="${esc(ui.bdFreeInput)}" placeholder="例如：Saya mau minum es kopi susu tanpa gula hari ini.">
            <button type="button" class="sf-btn primary" data-action="check-free-compose">文法陷阱診斷</button>
            <button type="button" class="sf-btn secondary" data-action="free-next-prompt">換個句型</button>
          </div>

          ${ui.bdFreeDiag ? `
            <div class="sf-feedback-box ${ui.bdFreeDiag.ok ? 'ok' : 'warn'}">
              ${ui.bdFreeDiag.warnings.map(w => `<p>${esc(w)}</p>`).join('')}
              ${ui.bdFreeDiag.praises.map(p => `<p>${esc(p)}</p>`).join('')}
              <div class="sf-inline-actions" style="margin-top:0.6rem;">
                <button type="button" class="sf-btn secondary sm" data-action="speak-id" data-text="${esc(ui.bdFreeInput)}" data-rate="1"><i class="fa-solid fa-volume-high"></i> 聽這句發音</button>
                <button type="button" class="sf-btn primary sm" data-action="save-custom-sentence" data-id-text="${esc(ui.bdFreeInput)}" data-zh-text="個人自由造句（${esc(promptCore.id)}）"><i class="fa-solid fa-bookmark"></i> 存進我的造句本</button>
              </div>
            </div>
          ` : ''}

          ${progress.customSentences.length > 0 ? `
            <div class="sf-section-block" style="margin-top:1.2rem;">
              <h4>📒 我的自造句收藏本（${progress.customSentences.length} 句）</h4>
              <div class="sf-ext-grid">
                ${progress.customSentences.slice(0, 8).map((cs, ci) => `
                  <div class="sf-ext-card">
                    <div class="sf-ext-head">
                      <span class="sf-badge soft">個人原創</span>
                      <div class="sf-inline-actions">
                        <button type="button" class="sf-mini-play" data-action="speak-id" data-text="${esc(cs.id)}" data-rate="1" aria-label="朗讀自造句"><i class="fa-solid fa-volume-high"></i></button>
                        <button type="button" class="sf-mini-play" data-action="delete-custom-sentence" data-idx="${ci}" aria-label="移除自造句" title="移除"><i class="fa-solid fa-trash"></i></button>
                      </div>
                    </div>
                    <div class="sf-ext-id">${esc(cs.id)}</div>
                    <div class="sf-ext-zh">${esc(cs.zh)}</div>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}
        </div>
      `;
    }

    return `
      <div class="sf-card">
        <div class="sf-card-head">
          <div>
            <span class="sf-kicker">🧩 Mode G · Level 3 句型延伸與自由表達系統（總組合容量 ${curriculum.stats.totalGenerativeCapacity.toLocaleString()}+ 句）</span>
            <h3>從 30 核心句型裂變出數千句真實表達</h3>
          </div>
        </div>
        <div class="sf-chip-row" role="tablist">
          ${subTabs.map(t => `
            <button type="button" class="sf-chip ${ui.bdSubMode === t.id ? 'active' : ''}" data-action="set-bd-submode" data-sub="${t.id}">${esc(t.label)}</button>
          `).join('')}
        </div>
        ${body}
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // Tab 7: Mode H — 8 Multi-Turn Real-World Conversations
  // --------------------------------------------------------------------------
  function renderConversation() {
    if (!ui.cvSelectedId) {
      return `
        <div class="sf-card">
          <div class="sf-card-head">
            <div>
              <span class="sf-kicker">💬 Mode H · 8 大真實生活多輪情境對話（免付費 API · 離線可用）</span>
              <h3>選擇情境，從「全提示模仿」漸進挑戰到「無提示自由表達」</h3>
            </div>
          </div>
          <div class="sf-conv-grid">
            ${curriculum.conversations.map(cv => {
              const done = progress.completedConversations.includes(cv.id);
              return `
                <article class="sf-conv-card ${done ? 'done' : ''}">
                  <div class="sf-conv-card-top">
                    <span class="sf-conv-icon">${cv.icon}</span>
                    <div>
                      <span class="sf-badge ${done ? 'success' : 'soft'}">${done ? '✓ 已通關' : `${cv.turns.length} 輪對話`}</span>
                      <span class="sf-badge outline">${esc(cv.register)}</span>
                    </div>
                  </div>
                  <h4>${esc(cv.title)}</h4>
                  <p>${esc(cv.setting)}</p>
                  <button type="button" class="sf-btn primary sm" data-action="open-conv" data-id="${esc(cv.id)}">進入情境對話 →</button>
                </article>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }

    const conv = curriculum.conversations.find(c => c.id === ui.cvSelectedId);
    const turn = conv.turns[ui.cvTurnIdx];
    const hasSR = !!getSpeechRecognitionCtor();

    return `
      <div class="sf-card">
        <div class="sf-card-head">
          <div>
            <button type="button" class="sf-link-btn" data-action="close-conv"><i class="fa-solid fa-arrow-left"></i> 返回 8 大情境列表</button>
            <h3>${conv.icon} ${esc(conv.title)} <span class="sf-badge soft">${esc(conv.register)}</span></h3>
            <p class="sf-muted-sm">${esc(conv.setting)}</p>
          </div>
          <div class="sf-seg-group" role="group" aria-label="提示輔助等級">
            <button type="button" class="sf-seg-btn ${ui.cvScaffold === 1 ? 'active' : ''}" data-action="set-cv-scaffold" data-level="1">Lv.1 模仿選項</button>
            <button type="button" class="sf-seg-btn ${ui.cvScaffold === 2 ? 'active' : ''}" data-action="set-cv-scaffold" data-level="2">Lv.2 關鍵詞引導</button>
            <button type="button" class="sf-seg-btn ${ui.cvScaffold === 3 ? 'active' : ''}" data-action="set-cv-scaffold" data-level="3">Lv.3 自由表達</button>
          </div>
        </div>

        <!-- Multi-Turn Chat Stream -->
        <div class="sf-chat-log" aria-live="polite">
          ${ui.cvHistory.map(msg => `
            <div class="sf-chat-bubble ${msg.role}">
              <div class="sf-chat-sender">${msg.role === 'partner' ? esc(conv.partnerRole) : '你 (Saya)'}</div>
              <div class="sf-chat-id">${esc(msg.id)}
                <button type="button" class="sf-mini-play" data-action="speak-id" data-text="${esc(msg.id)}" data-rate="1"><i class="fa-solid fa-volume-high"></i></button>
              </div>
              ${msg.zh && (msg.role === 'user' || ui.cvScaffold < 3) ? `<div class="sf-chat-zh">${esc(msg.zh)}</div>` : ''}
            </div>
          `).join('')}
        </div>

        ${ui.cvLastFeedback ? `
          <div class="sf-feedback-box ${ui.cvLastFeedback.passed ? 'ok' : 'warn'}">
            <strong>${esc(ui.cvLastFeedback.feedback)}</strong>
            <p class="sf-muted-sm">💡 在地教練提醒：${esc(ui.cvLastFeedback.coachTip)}</p>
          </div>
        ` : ''}

        ${ui.cvFinished ? `
          <div class="sf-conv-complete">
            <h4>🎉 恭喜完成「${esc(conv.title)}」全部 ${conv.turns.length} 輪實境對話！</h4>
            <p>建議切換到 <b>Lv.2 關鍵詞引導</b> 或 <b>Lv.3 自由表達</b> 再挑戰一次，徹底脫稿開口！</p>
            <div class="sf-inline-actions" style="justify-content:center; margin-top:0.8rem;">
              <button type="button" class="sf-btn primary" data-action="restart-conv">升級難度再練一次</button>
              <button type="button" class="sf-btn secondary" data-action="close-conv">選擇其他情境</button>
            </div>
          </div>
        ` : `
          <div class="sf-conv-reply-box" data-no-indo-tip="1">
            <div class="sf-conv-goal">
              <span class="sf-badge primary">第 ${ui.cvTurnIdx + 1} / ${conv.turns.length} 輪任務</span>
              <strong>請回應對方：${esc(turn.goalZh)}</strong>
            </div>

            ${ui.cvScaffold === 1 ? `
              <div class="sf-choice-grid single">
                ${turn.options.map((opt, oi) => `
                  <button type="button" class="sf-choice-btn" data-action="conv-pick-option" data-idx="${oi}">
                    <span>${esc(opt.text)}</span>
                  </button>
                `).join('')}
              </div>
            ` : `
              ${ui.cvScaffold === 2 ? `
                <div class="sf-hint-strip">
                  <strong>關鍵詞引導：</strong>${turn.keywords.map(k => `<code>${esc(k)}</code>`).join(' · ')}
                  ｜ <strong>語塊提示：</strong>${turn.chunks.map(c => `<button type="button" class="sf-mini-chip" data-action="conv-append-chunk" data-chunk="${esc(c)}">+ ${esc(c)}</button>`).join(' ')}
                </div>
              ` : '<p class="sf-muted-sm">🔥 自由表達模式：無關鍵字提示，請直接輸入或用麥克風說出你的印尼文回應！</p>'}
              <div class="sf-input-row">
                <input type="text" id="sf-conv-input" class="sf-text-input" value="${esc(ui.cvInput)}" placeholder="輸入你的印尼文回應...">
                ${hasSR ? `<button type="button" class="sf-btn ${ui.cvListening ? 'danger' : 'secondary'}" data-action="toggle-cv-mic" title="語音輸入 id-ID"><i class="fa-solid ${ui.cvListening ? 'fa-stop' : 'fa-microphone'}"></i></button>` : ''}
                <button type="button" class="sf-btn primary" data-action="conv-submit-free">送出回應</button>
              </div>
            `}
          </div>
        `}
      </div>
    `;
  }

  // ==========================================================================
  // Main Render Orchestrator
  // ==========================================================================
  function render() {
    const stats = computeDashboardStats(progress, curriculum);
    const plan = buildAdaptivePlan(progress, curriculum, progress.dailyPlanMinutes);

    let tabHtml = '';
    if (ui.tab === 'dashboard') tabHtml = renderDashboard(stats, plan);
    else if (ui.tab === 'core30') tabHtml = renderCore30();
    else if (ui.tab === 'daily300') tabHtml = renderDaily300();
    else if (ui.tab === 'flashcard') tabHtml = renderFlashcard();
    else if (ui.tab === 'listening') tabHtml = renderListening();
    else if (ui.tab === 'speaking') tabHtml = renderSpeakingAndShadowing();
    else if (ui.tab === 'builder') tabHtml = renderBuilder();
    else if (ui.tab === 'conversation') tabHtml = renderConversation();
    else if (ui.tab === 'legacy') {
      tabHtml = `
        <div class="sf-card" style="margin-bottom:1rem;">
          <span class="sf-kicker">📎 保留原有功能與教材</span>
          <h3>原站 10 大交際維度語句庫與 1 秒神回覆表</h3>
          <p class="sf-muted-sm">完整保留既有專案的所有原始短句與雙語語音功能（顯示於下方）。</p>
        </div>
      `;
    }

    rootEl.innerHTML = `<div class="sf-app">${renderTopHeader(stats)}<div class="sf-panel-body">${tabHtml}</div></div>`;
    syncLegacyVisibility();
  }

  // ==========================================================================
  // Event Delegation & Keyboard Navigation
  // ==========================================================================
  function startSpeechInput(onTranscript, onStateChange) {
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) return;
    stopRecognition();
    const rec = new Ctor();
    rec.lang = 'id-ID';
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    activeRecognition = rec;
    onStateChange(true);

    rec.onresult = (evt) => {
      const txt = evt.results?.[0]?.[0]?.transcript || '';
      onStateChange(false);
      activeRecognition = null;
      if (txt) onTranscript(txt);
    };
    rec.onerror = () => {
      onStateChange(false);
      activeRecognition = null;
      showToast('未偵測到麥克風語音，可直接打字輸入或重試。', 'warn');
    };
    rec.onend = () => {
      onStateChange(false);
      activeRecognition = null;
    };
    try { rec.start(); } catch {
      onStateChange(false);
      activeRecognition = null;
    }
  }

  rootEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.dataset.action;

    if (action === 'switch-tab') {
      stopLoop();
      stopRecognition();
      ui.tab = btn.dataset.tab;
      if (ui.tab === 'flashcard' && ui.fcQueue.length === 0) initFlashcardQueue(ui.fcScope);
      render();
      return;
    }
    if (action === 'toggle-method-modal') {
      ui.showMethodModal = !ui.showMethodModal;
      render();
      return;
    }
    if (action === 'speak-id') {
      e.stopPropagation();
      speakIndo(btn.dataset.text, parseFloat(btn.dataset.rate) || 1.0);
      return;
    }
    if (action === 'speak-bi') {
      e.stopPropagation();
      speakBilingual(btn.dataset.idText, btn.dataset.zhText, 1.0);
      return;
    }
    if (action === 'toggle-fav') {
      e.stopPropagation();
      const added = toggleFavorite(progress, btn.dataset.id);
      persist();
      render();
      showToast(added ? '⭐ 已加入收藏清單' : '已取消收藏');
      return;
    }

    // Dashboard & Plan
    if (action === 'set-plan-minutes') {
      progress.dailyPlanMinutes = Number(btn.dataset.minutes) || 15;
      persist();
      render();
      return;
    }
    if (action === 'set-trend-range') {
      ui.trendRange = Number(btn.dataset.range) === 30 ? 30 : 7;
      render();
      return;
    }
    if (action === 'toggle-plan-done') {
      markPlanBlockDone(progress, btn.dataset.blockId);
      persist(10);
      render();
      showToast('✅ 今日任務階段已完成 (+10 XP)', 'ok');
      return;
    }
    if (action === 'launch-plan-block') {
      const plan = buildAdaptivePlan(progress, curriculum, progress.dailyPlanMinutes);
      const block = plan.blocks.find(b => b.id === btn.dataset.blockId);
      if (!block) return;
      ui.activePlanBlockId = block.id;
      if (block.mode === 'flashcard') {
        initFlashcardQueue('due', block.itemIds);
        ui.tab = 'flashcard';
      } else if (block.mode === 'core30') {
        ui.coreTheme = 'all';
        const firstCore = curriculum.core30.findIndex(c => c.id === block.itemIds[0]);
        ui.coreIdx = firstCore >= 0 ? firstCore : 0;
        ui.tab = 'core30';
      } else if (block.mode === 'daily300') {
        ui.dailyStatus = 'new';
        ui.tab = 'daily300';
      } else if (block.mode === 'listening') {
        initListeningQueue(block.itemIds);
        ui.tab = 'listening';
      } else if (block.mode === 'speaking') {
        initSpeakingQueue(block.itemIds);
        ui.spSubMode = 'speaking';
        ui.tab = 'speaking';
      } else if (block.mode === 'builder') {
        ui.bdSubMode = 'scramble';
        ui.tab = 'builder';
      } else if (block.mode === 'conversation') {
        startConversation(block.itemIds[0] || curriculum.conversations[0].id);
        ui.tab = 'conversation';
      }
      render();
      return;
    }
    if (action === 'run-recommendation') {
      const mode = btn.dataset.mode;
      const scope = btn.dataset.scope;
      if (mode === 'flashcard' && scope) initFlashcardQueue(scope);
      ui.tab = mode;
      render();
      return;
    }
    if (action === 'jump-daily-cat') {
      ui.dailyCat = btn.dataset.cat;
      ui.dailyDiff = 'all';
      ui.dailyStatus = 'all';
      ui.dailyQuery = '';
      ui.tab = 'daily300';
      render();
      return;
    }
    if (action === 'export-progress') {
      const blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `indo-sentence-first-progress-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast('已匯出個人學習進度 JSON 備份。', 'ok');
      return;
    }

    // Mode A: Core 30
    if (action === 'set-core-theme') {
      ui.coreTheme = btn.dataset.theme;
      ui.coreIdx = 0;
      ui.coreShowRecall = false;
      ui.coreRecallResult = null;
      render();
      return;
    }
    if (action === 'select-core-idx') {
      ui.coreIdx = Number(btn.dataset.idx) || 0;
      ui.coreShowRecall = false;
      ui.coreRecallInput = '';
      ui.coreRecallResult = null;
      render();
      return;
    }
    if (action === 'core-prev') {
      ui.coreIdx = Math.max(0, ui.coreIdx - 1);
      ui.coreShowRecall = false;
      ui.coreRecallInput = '';
      ui.coreRecallResult = null;
      render();
      return;
    }
    if (action === 'core-next') {
      const filtered = ui.coreTheme === 'all' ? curriculum.core30 : curriculum.core30.filter(c => c.themeId === ui.coreTheme);
      ui.coreIdx = Math.min(filtered.length - 1, ui.coreIdx + 1);
      ui.coreShowRecall = false;
      ui.coreRecallInput = '';
      ui.coreRecallResult = null;
      render();
      return;
    }
    if (action === 'mark-core-studied') {
      recordStudyView(progress, btn.dataset.id);
      const item = coreById.get(btn.dataset.id);
      if (item?.linkedDailyId) recordStudyView(progress, item.linkedDailyId);
      persist(5);
      render();
      showToast('已加入個人主動複習清單（需通過主動回憶才計為已掌握）', 'ok');
      return;
    }
    if (action === 'toggle-core-recall') {
      ui.coreShowRecall = !ui.coreShowRecall;
      ui.coreRecallInput = '';
      ui.coreRecallResult = null;
      render();
      return;
    }
    if (action === 'check-core-recall') {
      const inputEl = rootEl.querySelector('#sf-core-recall-input');
      ui.coreRecallInput = inputEl ? inputEl.value : ui.coreRecallInput;
      const item = coreById.get(btn.dataset.id);
      ui.coreRecallResult = compareIndonesianResponse(ui.coreRecallInput, [item.spoken, item.formal, item.informal]);
      render();
      return;
    }
    if (action === 'rate-core-recall') {
      const q = Number(btn.dataset.q);
      const res = recordActiveRecall(progress, { id: btn.dataset.id, quality: q, skill: 'zhToTarget' });
      const item = coreById.get(btn.dataset.id);
      if (item?.linkedDailyId) recordActiveRecall(progress, { id: item.linkedDailyId, quality: q, skill: 'zhToTarget', studyMinutes: 0 });
      persist(res.xpEarned);
      ui.coreShowRecall = false;
      ui.coreRecallResult = null;
      render();
      showToast(`已排入 SRS（+${res.xpEarned} XP）${res.masteredNow ? ' · 🏆 恭喜掌握此核心句！' : ''}`, 'ok');
      return;
    }
    if (action === 'launch-core-flashcards') {
      initFlashcardQueue('core30');
      ui.tab = 'flashcard';
      render();
      return;
    }
    if (action === 'jump-pattern-builder') {
      ui.bdSubMode = 'matrix';
      ui.bdMatrixMode = 'pattern30';
      initPatternDefaults(btn.dataset.pattern);
      ui.tab = 'builder';
      render();
      return;
    }

    // Mode B: Daily 300
    if (action === 'set-daily-cat') {
      ui.dailyCat = btn.dataset.cat;
      ui.dailyLimit = 24;
      render();
      return;
    }
    if (action === 'reset-daily-filters') {
      ui.dailyCat = 'all';
      ui.dailyDiff = 'all';
      ui.dailyStatus = 'all';
      ui.dailyQuery = '';
      ui.dailyLimit = 24;
      render();
      return;
    }
    if (action === 'toggle-daily-expand') {
      ui.dailyExpandedId = ui.dailyExpandedId === btn.dataset.id ? null : btn.dataset.id;
      render();
      return;
    }
    if (action === 'mark-daily-studied') {
      recordStudyView(progress, btn.dataset.id);
      persist(5);
      render();
      showToast('已記錄學習並排入今日待複習！', 'ok');
      return;
    }
    if (action === 'load-more-daily') {
      ui.dailyLimit += 30;
      render();
      return;
    }
    if (action === 'quick-review-filtered') {
      const ids = getFilteredDaily300().slice(0, 20).map(d => d.id);
      if (btn.dataset.mode === 'listening') {
        initListeningQueue(ids);
        ui.tab = 'listening';
      } else if (btn.dataset.mode === 'speaking') {
        initSpeakingQueue(ids);
        ui.spSubMode = 'speaking';
        ui.tab = 'speaking';
      } else {
        initFlashcardQueue('daily300', ids);
        ui.tab = 'flashcard';
      }
      render();
      return;
    }

    // Mode C: Flashcard
    if (action === 'set-fc-scope') {
      initFlashcardQueue(btn.dataset.scope);
      render();
      return;
    }
    if (action === 'set-fc-dir') {
      ui.fcDirection = btn.dataset.dir;
      ui.fcFlipped = false;
      render();
      return;
    }
    if (action === 'flip-fc') {
      e.stopPropagation();
      ui.fcFlipped = !ui.fcFlipped;
      render();
      return;
    }
    if (action === 'rate-fc') {
      const id = ui.fcQueue[ui.fcIdx];
      const q = Number(btn.dataset.q);
      const skill = btn.dataset.skill || 'zhToTarget';
      const res = recordActiveRecall(progress, { id, quality: q, skill });
      if (q === 1) ui.fcQueue.push(id); // gentle re-queue within session
      ui.fcIdx += 1;
      ui.fcDoneCount += 1;
      ui.fcFlipped = false;
      if (ui.fcIdx >= ui.fcQueue.length && ui.activePlanBlockId === 'block-review') {
        markPlanBlockDone(progress, 'block-review');
      }
      persist(res.xpEarned);
      render();
      showToast(`已評分（+${res.xpEarned} XP）${res.unlocked.length ? ` · 🏅 解鎖：${res.unlocked[0].title}` : ''}`, 'ok');
      return;
    }

    // Mode D: Listening
    if (action === 'set-ls-mode') {
      ui.lsMode = btn.dataset.mode;
      prepareListeningQuestion();
      render();
      return;
    }
    if (action === 'ls-toggle-hint') {
      ui.lsShowHint = !ui.lsShowHint;
      render();
      return;
    }
    if (action === 'answer-ls-choice') {
      const idx = Number(btn.dataset.idx);
      const opt = ui.lsOptions[idx];
      const item = ui.lsQueue[ui.lsIdx % ui.lsQueue.length];
      const ok = !!opt?.correct;
      ui.lsSessionTotal += 1;
      if (ok) ui.lsSessionRight += 1;
      const res = recordActiveRecall(progress, { id: item.id, quality: ok ? 3 : 1, skill: 'listening' });
      ui.lsAnswered = { ok, selectedIdx: idx, feedback: ok ? '精準聽懂語意！' : `正確意思為「${item.zh}」。` };
      if (ui.lsSessionTotal >= 4 && ui.activePlanBlockId === 'block-listen') {
        markPlanBlockDone(progress, 'block-listen');
      }
      persist(res.xpEarned);
      render();
      return;
    }
    if (action === 'submit-ls-dictation') {
      const inp = rootEl.querySelector('#sf-ls-dict-input');
      ui.lsDictInput = inp ? inp.value : ui.lsDictInput;
      const item = ui.lsQueue[ui.lsIdx % ui.lsQueue.length];
      const cmp = compareIndonesianResponse(ui.lsDictInput, [item.spoken, item.formal, item.informal]);
      ui.lsSessionTotal += 1;
      if (cmp.passed) ui.lsSessionRight += 1;
      const res = recordActiveRecall(progress, { id: item.id, quality: cmp.exact ? 4 : (cmp.passed ? 3 : 1), skill: 'listening' });
      ui.lsAnswered = { ok: cmp.passed, feedback: `聽寫比對 ${cmp.score}%：${cmp.feedback}` };
      persist(res.xpEarned);
      render();
      return;
    }
    if (action === 'ls-next') {
      ui.lsIdx = (ui.lsIdx + 1) % Math.max(1, ui.lsQueue.length);
      prepareListeningQuestion();
      render();
      return;
    }

    // Mode E & F: Speaking & Shadowing
    if (action === 'set-sp-submode') {
      stopLoop();
      stopRecognition();
      ui.p3sRunning = false;
      ui.p3sPhase = '';
      ui.spSubMode = btn.dataset.sub;
      resetSpeakingTurn();
      render();
      return;
    }
    if (action === 'sp-toggle-hint') { ui.spShowHint = !ui.spShowHint; render(); return; }
    if (action === 'sp-toggle-answer') { ui.spShowAnswer = !ui.spShowAnswer; render(); return; }
    if (action === 'toggle-sp-mic') {
      if (ui.spListening) {
        stopRecognition();
        ui.spListening = false;
        render();
      } else {
        startSpeechInput((txt) => {
          ui.spInput = txt;
          const item = ui.spQueue[ui.spIdx % ui.spQueue.length];
          ui.spResult = compareIndonesianResponse(txt, [item.spoken, item.formal, item.informal]);
          logSpeakingAttempt(progress, { id: item.id, spokenText: txt, targetText: item.spoken, score: ui.spResult.score, mode: 'speech_api' });
          const res = recordActiveRecall(progress, {
            id: item.id,
            quality: ui.spResult.exact ? 4 : (ui.spResult.passed ? 3 : 2),
            skill: 'speaking',
            speakingScore: ui.spResult.score
          });
          persist(res.xpEarned, 'output');
          render();
        }, (listening) => {
          ui.spListening = listening;
          render();
        });
      }
      return;
    }
    if (action === 'check-speaking') {
      const inp = rootEl.querySelector('#sf-sp-text-input');
      ui.spInput = inp ? inp.value : ui.spInput;
      const item = ui.spQueue[ui.spIdx % ui.spQueue.length];
      ui.spResult = compareIndonesianResponse(ui.spInput, [item.spoken, item.formal, item.informal]);
      logSpeakingAttempt(progress, { id: item.id, spokenText: ui.spInput, targetText: item.spoken, score: ui.spResult.score, mode: 'typed_speaking' });
      const res = recordActiveRecall(progress, {
        id: item.id,
        quality: ui.spResult.exact ? 4 : (ui.spResult.passed ? 3 : 2),
        skill: 'speaking',
        speakingScore: ui.spResult.score
      });
      if (ui.activePlanBlockId === 'block-speak') markPlanBlockDone(progress, 'block-speak');
      persist(res.xpEarned, 'output');
      render();
      return;
    }
    if (action === 'sp-self-rate') {
      const q = Number(btn.dataset.q);
      const item = ui.spQueue[ui.spIdx % ui.spQueue.length];
      logSpeakingAttempt(progress, { id: item.id, spokenText: '(口說自評)', targetText: item.spoken, score: q >= 3 ? 85 : 50, mode: 'self_rate' });
      const res = recordActiveRecall(progress, { id: item.id, quality: q, skill: 'speaking', speakingScore: q >= 3 ? 85 : 50 });
      if (ui.activePlanBlockId === 'block-speak') markPlanBlockDone(progress, 'block-speak');
      persist(res.xpEarned, 'output');
      ui.spIdx = (ui.spIdx + 1) % ui.spQueue.length;
      resetSpeakingTurn();
      render();
      showToast(`已記錄口說練習（+${res.xpEarned} XP）`, 'ok');
      return;
    }
    if (action === 'sp-retry') { resetSpeakingTurn(); render(); return; }
    if (action === 'sp-prev') { ui.spIdx = (ui.spIdx - 1 + ui.spQueue.length) % ui.spQueue.length; resetSpeakingTurn(); render(); return; }
    if (action === 'sp-next') { ui.spIdx = (ui.spIdx + 1) % ui.spQueue.length; resetSpeakingTurn(); render(); return; }

    // Mode F: Shadowing
    if (action === 'set-sh-speed') { ui.shSpeed = parseFloat(btn.dataset.rate) || 0.9; render(); return; }
    if (action === 'play-sh-chunk') {
      ui.shActiveChunk = Number(btn.dataset.idx);
      speakIndo(btn.dataset.text, ui.shSpeed);
      render();
      return;
    }
    if (action === 'play-sh-full') {
      ui.shActiveChunk = -1;
      speakIndo(btn.dataset.text, ui.shSpeed);
      return;
    }
    if (action === 'toggle-sh-overlap') {
      ui.shOverlapMode = !ui.shOverlapMode;
      render();
      return;
    }
    if (action === 'toggle-p3s-loop') {
      if (ui.p3sRunning) {
        stopLoop();
        ui.p3sRunning = false;
        ui.p3sPhase = '';
        render();
      } else {
        stopLoop();
        ui.p3sRunning = true;
        const stepP3s = () => {
          if (!ui.p3sRunning) return;
          const curItem = ui.spQueue[ui.spIdx % Math.max(1, ui.spQueue.length)] || curriculum.core30[0];
          ui.p3sPhase = '⏳ 停頓 3 秒！請立刻開口搶答這句印尼文...';
          render();
          activeLoopTimer = setTimeout(() => {
            if (!ui.p3sRunning) return;
            ui.p3sPhase = '🔊 母語正解核對中（跟著重疊唸一遍！）';
            render();
            speakIndo(curItem.spoken, ui.shSpeed).then(() => {
              if (!ui.p3sRunning) return;
              activeLoopTimer = setTimeout(() => {
                if (!ui.p3sRunning) return;
                ui.spIdx = (ui.spIdx + 1) % Math.max(1, ui.spQueue.length);
                stepP3s();
              }, 1400);
            });
          }, 3000);
        };
        stepP3s();
      }
      return;
    }
    if (action === 'toggle-sh-loop') {
      const text = btn.dataset.text;
      if (ui.shLooping) {
        stopLoop();
        ui.shLooping = false;
        render();
      } else {
        ui.shLooping = true;
        render();
        const runCycle = () => {
          if (!ui.shLooping) return;
          speakIndo(text, ui.shSpeed).then(() => {
            if (!ui.shLooping) return;
            activeLoopTimer = setTimeout(runCycle, ui.shOverlapMode ? 450 : 1600);
          });
        };
        runCycle();
      }
      return;
    }
    if (action === 'complete-sh-pass') {
      const res = recordShadowingPass(progress, btn.dataset.id);
      ui.shPassCount += 1;
      if (ui.activePlanBlockId === 'block-speak') markPlanBlockDone(progress, 'block-speak');
      persist(res.xpEarned, 'output');
      render();
      showToast('🎤 完成 1 輪跟讀節奏練習 (+8 XP)', 'ok');
      return;
    }

    // Mode G: Builder
    if (action === 'set-bd-submode') { ui.bdSubMode = btn.dataset.sub; render(); return; }
    if (action === 'set-matrix-mode') { ui.bdMatrixMode = btn.dataset.mode; render(); return; }
    if (action === 'set-matrix-reg') { ui.bdMatrixReg = btn.dataset.reg; render(); return; }
    if (action === 'save-custom-sentence') {
      const idText = (btn.dataset.idText || '').trim();
      const zhText = (btn.dataset.zhText || '').trim();
      if (!idText) return;
      if (!progress.customSentences.some(c => c.id === idText)) {
        progress.customSentences.unshift({ id: idText, zh: zhText, savedAt: Date.now() });
        awardXp(progress, 10);
        addStudyMinutes(progress, 0.5);
        persist(10);
        render();
        showToast('⭐ 已收藏至個人造句本 (+10 XP)', 'ok');
      } else {
        showToast('這句已經在你的造句本裡囉！');
      }
      return;
    }
    if (action === 'delete-custom-sentence') {
      const idx = Number(btn.dataset.idx);
      if (idx >= 0 && idx < progress.customSentences.length) {
        progress.customSentences.splice(idx, 1);
        persist();
        render();
        showToast('已從個人造句本移除。');
      }
      return;
    }
    if (action === 'scramble-pick') {
      const tile = ui.bdScrambleState.data.tiles.find(t => t.key === btn.dataset.key);
      if (tile) ui.bdScrambleState.picked.push(tile);
      render();
      return;
    }
    if (action === 'scramble-unpick') {
      ui.bdScrambleState.picked.splice(Number(btn.dataset.idx), 1);
      render();
      return;
    }
    if (action === 'scramble-clear') { ui.bdScrambleState.picked = []; ui.bdScrambleState.checked = null; render(); return; }
    if (action === 'scramble-check') {
      const built = ui.bdScrambleState.picked.map(p => p.text).join(' ');
      const cmp = compareIndonesianResponse(built, ui.bdScrambleState.data.answer);
      ui.bdScrambleState.checked = { ok: cmp.exact };
      const res = recordActiveRecall(progress, { id: ui.bdScrambleState.item.id, quality: cmp.exact ? 3 : 1, skill: 'pattern' });
      if (ui.activePlanBlockId === 'block-builder') markPlanBlockDone(progress, 'block-builder');
      persist(res.xpEarned);
      render();
      return;
    }
    if (action === 'scramble-next') { prepareScramble(ui.bdScrambleIdx + 1); render(); return; }

    if (action === 'cloze-pick') {
      const ch = btn.dataset.choice;
      const ok = ch.toLowerCase() === ui.bdClozeState.data.answer.toLowerCase();
      ui.bdClozeState.picked = ch;
      ui.bdClozeState.ok = ok;
      const res = recordActiveRecall(progress, { id: ui.bdClozeState.item.id, quality: ok ? 3 : 1, skill: 'pattern' });
      if (ui.activePlanBlockId === 'block-builder') markPlanBlockDone(progress, 'block-builder');
      persist(res.xpEarned);
      render();
      return;
    }
    if (action === 'cloze-next') { prepareCloze(ui.bdClozeIdx + 1); render(); return; }

    if (action === 'check-transform') {
      const inp = rootEl.querySelector('#sf-transform-input');
      ui.bdTransformInput = inp ? inp.value : ui.bdTransformInput;
      const dr = TRANSFORM_DRILLS[ui.bdTransformIdx % TRANSFORM_DRILLS.length];
      ui.bdTransformResult = compareIndonesianResponse(ui.bdTransformInput, [dr.answer, ...(dr.alts || [])]);
      progress.totals.patternTotal += 1;
      if (ui.bdTransformResult.passed) progress.totals.patternCorrect += 1;
      awardXp(progress, ui.bdTransformResult.passed ? 12 : 4);
      addStudyMinutes(progress, 0.5);
      persist(ui.bdTransformResult.passed ? 12 : 4);
      render();
      return;
    }
    if (action === 'transform-next') {
      ui.bdTransformIdx = (ui.bdTransformIdx + 1) % TRANSFORM_DRILLS.length;
      ui.bdTransformInput = '';
      ui.bdTransformResult = null;
      render();
      return;
    }
    if (action === 'check-free-compose') {
      const inp = rootEl.querySelector('#sf-free-input');
      ui.bdFreeInput = inp ? inp.value : ui.bdFreeInput;
      ui.bdFreeDiag = diagnoseFreeSentence(ui.bdFreeInput);
      if (ui.bdFreeDiag.ok) {
        progress.totals.patternTotal += 1;
        progress.totals.patternCorrect += 1;
        awardXp(progress, 10);
        addStudyMinutes(progress, 0.5);
        persist(10);
      } else if (ui.bdFreeDiag.issues?.length) {
        // Sync free-compose Chinese-interference trap to shared Four-Engine telemetry store
        try {
          const rawUltra = localStorage.getItem('indo_ultralearning_state_v1');
          const uState = rawUltra ? JSON.parse(rawUltra) : { drillMistakes: {}, errorLog: [] };
          uState.drillMistakes ||= { listening: 0, reading: 0, skeleton: 0, register: 0, output: 0 };
          uState.drillMistakes.output = (uState.drillMistakes.output || 0) + 1;
          uState.errorLog ||= [];
          uState.errorLog.unshift({
            at: Date.now(),
            category: 'SentenceFirst:FreeCompose',
            trap: String(ui.bdFreeDiag.issues[0]).slice(0, 80),
            userRaw: String(ui.bdFreeInput || '').slice(0, 60)
          });
          if (uState.errorLog.length > 20) uState.errorLog.length = 20;
          localStorage.setItem('indo_ultralearning_state_v1', JSON.stringify(uState));
        } catch {}
      }
      render();
      return;
    }
    if (action === 'free-next-prompt') {
      ui.bdFreePatternIdx = (ui.bdFreePatternIdx + 1) % curriculum.core30.length;
      ui.bdFreeInput = '';
      ui.bdFreeDiag = null;
      render();
      return;
    }

    // Mode H: Conversation
    if (action === 'open-conv') {
      startConversation(btn.dataset.id);
      render();
      return;
    }
    if (action === 'close-conv') {
      stopRecognition();
      ui.cvSelectedId = null;
      render();
      return;
    }
    if (action === 'restart-conv') {
      const nextLevel = Math.min(3, ui.cvScaffold + 1);
      ui.cvScaffold = nextLevel;
      startConversation(ui.cvSelectedId);
      render();
      return;
    }
    if (action === 'set-cv-scaffold') {
      ui.cvScaffold = Number(btn.dataset.level) || 1;
      render();
      return;
    }
    if (action === 'conv-append-chunk') {
      const inp = rootEl.querySelector('#sf-conv-input');
      const cur = (inp ? inp.value : ui.cvInput).trim();
      ui.cvInput = cur ? `${cur} ${btn.dataset.chunk}` : btn.dataset.chunk;
      render();
      return;
    }
    if (action === 'toggle-cv-mic') {
      if (ui.cvListening) {
        stopRecognition();
        ui.cvListening = false;
        render();
      } else {
        startSpeechInput((txt) => {
          ui.cvInput = txt;
          render();
        }, (l) => {
          ui.cvListening = l;
          render();
        });
      }
      return;
    }
    if (action === 'conv-pick-option') {
      const conv = curriculum.conversations.find(c => c.id === ui.cvSelectedId);
      const turn = conv.turns[ui.cvTurnIdx];
      const opt = turn.options[Number(btn.dataset.idx)];
      if (!opt) return;
      const passed = opt.quality === 'best';
      ui.cvLastFeedback = { passed, feedback: opt.feedback, coachTip: turn.coachTip };
      if (passed) {
        advanceConversationTurn(conv, opt.text, turn.goalZh);
      } else {
        render();
      }
      return;
    }
    if (action === 'conv-submit-free') {
      const inp = rootEl.querySelector('#sf-conv-input');
      ui.cvInput = inp ? inp.value : ui.cvInput;
      const conv = curriculum.conversations.find(c => c.id === ui.cvSelectedId);
      const turn = conv.turns[ui.cvTurnIdx];
      const evalRes = evaluateConversationReply(turn, ui.cvInput);
      ui.cvLastFeedback = evalRes;
      if (evalRes.passed) {
        advanceConversationTurn(conv, ui.cvInput, turn.goalZh);
      } else {
        render();
      }
      return;
    }
  });

  function advanceConversationTurn(conv, userText, zhGoal) {
    ui.cvHistory.push({ role: 'user', id: userText, zh: zhGoal });
    ui.cvInput = '';
    const nextIdx = ui.cvTurnIdx + 1;
    if (nextIdx >= conv.turns.length) {
      ui.cvFinished = true;
      if (!progress.completedConversations.includes(conv.id)) {
        progress.completedConversations.push(conv.id);
      }
      // Credit linked pattern & speaking practice
      for (const rid of (conv.relatedIds || []).slice(0, 2)) {
        if (allItemsMap.has(rid)) {
          recordActiveRecall(progress, { id: rid, quality: 3, skill: 'pattern', studyMinutes: 0.4 });
        }
      }
      if (ui.activePlanBlockId === 'block-conv') markPlanBlockDone(progress, 'block-conv');
      awardXp(progress, 30);
      addStudyMinutes(progress, 2);
      persist(30, 'output');
      showToast(`🎉 完成「${conv.title}」情境對話 (+30 XP)`, 'ok');
    } else {
      ui.cvTurnIdx = nextIdx;
      const nextTurn = conv.turns[nextIdx];
      ui.cvHistory.push({ role: 'partner', id: nextTurn.partnerId, zh: nextTurn.partnerZh });
      awardXp(progress, 8);
      persist(8);
    }
    render();
  }

  // Input / Select change listeners
  rootEl.addEventListener('input', (e) => {
    if (e.target.id === 'sf-daily-search') {
      ui.dailyQuery = e.target.value;
      ui.dailyLimit = 24;
      render();
      // Restore focus & caret cleanly after live search render
      const el = rootEl.querySelector('#sf-daily-search');
      if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
    } else if (e.target.id === 'sf-ls-dict-input') {
      ui.lsDictInput = e.target.value;
    } else if (e.target.id === 'sf-sp-text-input') {
      ui.spInput = e.target.value;
    } else if (e.target.id === 'sf-transform-input') {
      ui.bdTransformInput = e.target.value;
    } else if (e.target.id === 'sf-free-input') {
      ui.bdFreeInput = e.target.value;
    } else if (e.target.id === 'sf-conv-input') {
      ui.cvInput = e.target.value;
    } else if (e.target.id === 'sf-core-recall-input') {
      ui.coreRecallInput = e.target.value;
    }
  });

  rootEl.addEventListener('change', (e) => {
    if (e.target.id === 'sf-daily-diff') { ui.dailyDiff = e.target.value; render(); return; }
    if (e.target.id === 'sf-daily-status') { ui.dailyStatus = e.target.value; render(); return; }
    if (e.target.id === 'sf-import-file') {
      const file = e.target.files?.[0];
      if (!file) return;
      file.text().then(txt => {
        const parsed = JSON.parse(txt);
        progress = migrateProgress(parsed);
        persist();
        render();
        showToast('✅ 已成功匯入個人學習進度！', 'ok');
      }).catch(() => showToast('匯入失敗：檔案格式無效。', 'warn'));
      return;
    }
    const action = e.target.dataset?.action;
    if (action === 'matrix-change') {
      const field = e.target.dataset.field;
      ui.bdMatrixSel[field] = field === 'mode' ? e.target.value : Number(e.target.value);
      if (field === 'verbIdx') ui.bdMatrixSel.objectIdx = 0;
      render();
    } else if (action === 'select-pattern30') {
      initPatternDefaults(e.target.value);
      render();
    } else if (action === 'pattern30-slot') {
      ui.bdPatternSel[e.target.dataset.slot] = Number(e.target.value);
      render();
    }
  });

  // Enter key submission inside interactive text inputs
  rootEl.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    const id = e.target.id;
    if (id === 'sf-core-recall-input') {
      e.preventDefault();
      rootEl.querySelector('[data-action="check-core-recall"]')?.click();
    } else if (id === 'sf-ls-dict-input') {
      e.preventDefault();
      rootEl.querySelector('[data-action="submit-ls-dictation"]')?.click();
    } else if (id === 'sf-sp-text-input') {
      e.preventDefault();
      rootEl.querySelector('[data-action="check-speaking"]')?.click();
    } else if (id === 'sf-transform-input') {
      e.preventDefault();
      rootEl.querySelector('[data-action="check-transform"]')?.click();
    } else if (id === 'sf-free-input') {
      e.preventDefault();
      rootEl.querySelector('[data-action="check-free-compose"]')?.click();
    } else if (id === 'sf-conv-input') {
      e.preventDefault();
      rootEl.querySelector('[data-action="conv-submit-free"]')?.click();
    }
  });

  // Keyboard shortcuts when #sentences-view is active (never hijacks text inputs)
  document.addEventListener('keydown', (e) => {
    const view = document.getElementById('sentences-view');
    if (!view || !view.classList.contains('active')) return;
    if (e.target.closest('input, textarea, select')) return;

    if (ui.tab === 'flashcard' && ui.fcQueue.length > 0 && ui.fcIdx < ui.fcQueue.length) {
      if (e.code === 'Space') {
        e.preventDefault();
        ui.fcFlipped = !ui.fcFlipped;
        render();
      } else if (ui.fcFlipped && ['Digit1', 'Digit2', 'Digit3', 'Digit4'].includes(e.code)) {
        const q = Number(e.code.slice(-1));
        const btn = rootEl.querySelector(`[data-action="rate-fc"][data-q="${q}"]`);
        if (btn) btn.click();
      } else if (e.key.toLowerCase() === 'r') {
        const item = getItem(ui.fcQueue[ui.fcIdx]);
        if (item) speakIndo(item.spoken, 1.0);
      }
    } else if (ui.tab === 'listening') {
      if (e.key.toLowerCase() === 'r') {
        const item = ui.lsQueue[ui.lsIdx % Math.max(1, ui.lsQueue.length)];
        if (item) speakIndo(item.spoken, 1.0);
      } else if (ui.lsMode === 'choice' && !ui.lsAnswered && ['Digit1', 'Digit2', 'Digit3', 'Digit4'].includes(e.code)) {
        const idx = Number(e.code.slice(-1)) - 1;
        rootEl.querySelector(`[data-action="answer-ls-choice"][data-idx="${idx}"]`)?.click();
      } else if (ui.lsAnswered && e.key === 'Enter') {
        rootEl.querySelector('[data-action="ls-next"]')?.click();
      }
    } else if (ui.tab === 'core30') {
      if (e.key === 'ArrowRight') {
        const nextBtn = rootEl.querySelector('[data-action="core-next"]');
        if (nextBtn && !nextBtn.disabled) nextBtn.click();
      } else if (e.key === 'ArrowLeft') {
        const prevBtn = rootEl.querySelector('[data-action="core-prev"]');
        if (prevBtn && !prevBtn.disabled) prevBtn.click();
      }
    }
  });

  // Clean up shadowing loop & mic recognition if user switches away from #sentences-view
  const sentencesViewEl = document.getElementById('sentences-view');
  if (sentencesViewEl && typeof MutationObserver !== 'undefined') {
    const obs = new MutationObserver(() => {
      if (!sentencesViewEl.classList.contains('active')) {
        stopLoop();
        stopRecognition();
        ui.shLooping = false;
        ui.spListening = false;
        ui.cvListening = false;
      }
    });
    obs.observe(sentencesViewEl, { attributes: true, attributeFilter: ['class'] });
  }

  // Sync compact home-page quick banner widget on #map-view
  function syncMapQuickWidget() {
    const host = document.getElementById('kazu-map-showcase-stats');
    if (!host) return;
    const stats = computeDashboardStats(progress, curriculum);
    host.innerHTML = `
      <span>⭐ 核心 30 句：<b>${stats.core30.studied}/30</b>（已掌握 ${stats.core30.mastered}）</span>
      <span>📚 生活 300 句：<b>${stats.daily300.studied}/300</b>（已掌握 ${stats.daily300.mastered}）</span>
      <span>🔁 今日待複習：<b>${stats.dueTodayCount}</b> 句</span>
    `;
  }

  // Initial render
  render();
  syncMapQuickWidget();

  const api = {
    STORAGE_KEY,
    curriculum,
    openTab(tab, opts = {}) {
      if (typeof window.indoSwitchView === 'function') window.indoSwitchView('sentences-view');
      ui.tab = tab || 'dashboard';
      if (tab === 'daily300' && opts.categoryId) ui.dailyCat = opts.categoryId;
      if (tab === 'flashcard' && opts.scope) initFlashcardQueue(opts.scope);
      if (tab === 'conversation' && opts.convId) startConversation(opts.convId);
      render();
      try { window.scrollTo({ top: 0, behavior: 'instant' }); } catch { window.scrollTo(0, 0); }
    },
    getStats: () => computeDashboardStats(progress, curriculum),
    getPlan: (mins) => buildAdaptivePlan(progress, curriculum, mins || progress.dailyPlanMinutes)
  };
  window.IndoSentenceFirst = api;
  return api;
}

// Auto-mount on DOM ready
function boot() {
  const root = document.getElementById('sentence-first-root');
  if (root) mountSentenceFirstApp(root);
}
if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
}
