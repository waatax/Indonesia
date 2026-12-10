/**
 * ultra-engine.js
 * High-Frequency Skeleton x Ultralearning Interactive LXD Engine for Indo Learning Hub
 *
 * Powers 4 core views prioritized for maximum Communication (Listening/Speaking) & Reading mastery:
 *  1. skeleton-view     -> 5-Noun Aha! Demo, 50 High-Frequency Skeleton Words (5 groups + Reflex Drill),
 *                          20 Core Verbs Nuclear Fission Machine, 24 Golden Starter Chunks
 *  2. reading-view      -> Mode A: Anti-Dictionary 4-Step Parallel Bilingual Reader (with data-no-indo-tip lock)
 *                          Mode B: High-Repetition Graded Micro-Stories (Word Order Internalization)
 *                          Mode C: Indonesian News 3+ High-Frequency Word Filter + Add-to-SRS
 *  3. output-drill-view -> Engine A: 3-Step Closed-Loop Output Trainer (Blind Output -> Corrective Diagnosis -> Closed-Book Re-Speak)
 *                          Engine B: Direct-Then-Drill 5-Minute Bottleneck Micro-Drills (5 Ultralearning tactics)
 *  4. ultralearning-view-> Stage 0 Metalearning 3-Column Map, 7-Day/30-Day/Maintenance Sprints,
 *                          Focus Session Timer (5m/25m/50m/10m Feynman), Unified SRS Deck, 9-Principle Audit & A/B Lab
 */

(function initIndoUltraEngine() {
  'use strict';
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (window.__indoUltraInitialized) return;
  window.__indoUltraInitialized = true;

  const STORAGE_KEY = 'indo_ultralearning_state_v1';
  const SRS_DAYS = [1, 3, 7, 14, 30];
  const DAY_MS = 86400000;

  const NEWS_STOPWORDS = new Set([
    'yang', 'dan', 'di', 'ke', 'dari', 'untuk', 'dengan', 'ini', 'itu', 'pada', 'juga',
    'karena', 'tidak', 'bisa', 'dapat', 'lebih', 'akan', 'saat', 'oleh', 'agar', 'atau',
    'para', 'bagi', 'sangat', 'banyak', 'telah', 'secara', 'dalam', 'seperti', 'setiap',
    'masih', 'sudah', 'jadi', 'hanya', 'tetap', 'mereka', 'kami', 'kita', 'saya', 'adalah',
    'sehingga', 'selain', 'namun', 'meskipun', 'antara', 'melalui', 'sebelum', 'setelah',
    'mulai', 'baru', 'semakin', 'sering', 'terus', 'maupun', 'beliau', 'hingga', 'telah'
  ]);

  // ==========================================================================
  // State Management
  // ==========================================================================
  function defaultState() {
    return {
      masteredSkeleton: [],      // skeleton word IDs mastered
      fissionPracticed: [],      // verb IDs practiced
      chunksPracticed: [],       // chunk IDs practiced
      storiesReadAloud: {},      // { "ps-01:1": 2 } count of read-aloud passes
      storiesGuessed: {},        // { "ps-01:1:0": true }
      microCompleted: [],        // micro-story IDs completed
      outputLocked: [],          // 3-step closed-loop locked scenario IDs
      drillMistakes: {           // bottleneck tracker
        listening: 0,
        reading: 0,
        skeleton: 0,
        register: 0,
        output: 0
      },
      drillDone: [],             // completed drill IDs
      activeSprint: '7day',
      sprintChecks: {},          // { "7day:0": true }
      auditChecks: {},           // { "p1": true }
      feynmanNotes: '',
      abLog: [],                 // [{ date, title, result }]
      srs: {},                   // { id: { id, front, back, note, visualHook, level, due } }
      // Four-Engine Deep Optimization Persisted State
      pruningGoal: 'daily_30d',
      offRampChoice: 'maintain',
      harvestedLiveWords: [],    // [{ word, zh, root }] from News 3+ Filter -> Workbench
      forwardTested: {},         // { "ft-01": "pickedOption" }
      questionBook: [],          // [{ id, question, answer, visualHook }]
      feynmanTopicId: 'feyn-01',
      feynmanSubmissions: {},    // { "feyn-01": { text, passed, missing, at } }
      errorLog: [],              // [{ at, category, trap, userRaw }] telemetry history
      // Nine-Source Cross-Domain Synthesis Persisted State
      ferrissMastered: [],       // [1..12] Tim Ferriss 12 Deconstruction Dozen sentences mastered
      milleLayers: 0,            // 0..10 Mille-Feuille 10-day high-speed sweep layers completed
      oneSecWords: [],           // IDs of words/chunks recalled in <= 1.4s (sub-1-sec recall gate)
      bestWpm: 0,                // Best Indonesian reading speed WPM
      overlapCompleted: [],      // Completed Kazuma Overlapping sync-read paragraph keys
      revTransCompleted: {},     // { "rt-01": { reps: 20, done: true } }
      soakStage: 1,              // 1..6 Lonsdale Brain-Soaking current physiological stage
      asrPassedIds: [],          // Seino ASR practical speech pass gate IDs
      mediaQuizAnswers: {},      // { 0: "pickedOpt" } 50% subtitle-free unlock gate
      weekExitChecks: {},        // { "w1": true } 13-week spiral roadmap exit criteria
      habitStackChecks: {},      // { "ha1": true } Kumehara daily habit anchors
      pledge: null               // { toDo, notToDo, vision, cheatSheet }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return {
        ...defaultState(),
        ...parsed,
        drillMistakes: { ...defaultState().drillMistakes, ...(parsed.drillMistakes || {}) }
      };
    } catch {
      return defaultState();
    }
  }

  let state = loadState();
  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
    syncMapProgressBadges();
  }

  // ==========================================================================
  // Speech & Normalization Helpers
  // ==========================================================================
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

  const normIndo = s => String(s ?? '')
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[.,!?;:"()[\]…—–]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  function speakId(text, slow = false) {
    if (!text) return;
    if (slow && typeof window.indoSpeakSlow === 'function') {
      window.indoSpeakSlow(text);
      return;
    }
    if (!slow && typeof window.indoSpeakWord === 'function') {
      window.indoSpeakWord(text);
      return;
    }
    if (window.indoAudioEngine && typeof window.indoAudioEngine.speak === 'function') {
      window.indoAudioEngine.speak(text, { lang: 'id', rate: slow ? 0.72 : 1.0 });
      return;
    }
    try {
      if (window.speechSynthesis && window.SpeechSynthesisUtterance) {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'id-ID';
        u.rate = slow ? 0.72 : 0.95;
        window.speechSynthesis.speak(u);
      }
    } catch {}
  }

  function rewardPoints(pts, juiceOpts = {}) {
    if (typeof window.indoAddPoints === 'function') {
      try { window.indoAddPoints(pts); } catch {}
    }
    if (window.IndoGameJuice && typeof window.IndoGameJuice.rewardAction === 'function') {
      try { window.IndoGameJuice.rewardAction({ xp: pts, ...juiceOpts }); } catch {}
    }
  }

  function addSrsCard(id, front, back, note = '', visualHook = '') {
    if (!id || !front) return false;
    const exists = !!state.srs[id];
    if (!exists) {
      state.srs[id] = {
        id,
        front,
        back,
        note,
        visualHook: visualHook || '',
        level: 0,
        due: Date.now() // due immediately for first retrieval
      };
      saveState();
      return true;
    }
    if (visualHook && !state.srs[id].visualHook) {
      state.srs[id].visualHook = visualHook;
      saveState();
    }
    return false;
  }

  function getDueSrsCards() {
    const now = Date.now();
    return Object.values(state.srs).filter(c => c.due <= now);
  }

  function reviewSrsCard(id, ok) {
    const card = state.srs[id];
    if (!card) return;
    if (ok) {
      card.level = Math.min(SRS_DAYS.length - 1, (card.level ?? -1) + 1);
      card.due = Date.now() + SRS_DAYS[card.level] * DAY_MS;
      rewardPoints(8, { category: 'srs' });
    } else {
      card.level = 0;
      card.due = Date.now();
      window.IndoGameJuice?.SoundJuice?.error?.();
    }
    saveState();
  }

  // Highlight any of the 50 skeleton words inside Indonesian text
  let skeletonTokenSet = new Set();
  function highlightSkeletonTokens(text) {
    if (!text) return '';
    return esc(text).replace(/\b([A-Za-z-]+)\b/g, (m) => {
      if (skeletonTokenSet.has(m.toLowerCase())) {
        return `<span class="sk-anchor" title="高頻功能骨架詞路標">${m}</span>`;
      }
      return m;
    });
  }

  // ==========================================================================
  // Runtime UI State (non-persisted)
  // ==========================================================================
  let data = null;

  const ui = {
    // Skeleton view
    skTab: 'aha',            // 'aha' | 'skeleton50' | 'verbs20' | 'chunks' | 'reflex'
    ahaLayer: 0,
    skGroup: 'pronouns',
    verbId: 'v01',
    chunkCat: '全部',
    reflexIdx: 0,
    reflexPool: [],
    reflexFeedback: null,

    // Reading view
    readMode: 'parallel',    // 'parallel' | 'micro' | 'news'
    parallelId: 'ps-01',
    paraIdx: 0,
    readStep: 1,             // 1: 30s Chinese Scene | 2: Anti-Dict Guess | 3: Bilingual + Affix | 4: 2x Read Aloud
    showSkAnchors: true,
    sceneCountdown: 30,
    sceneTimer: null,
    microId: 'ms-01',
    microHighlight: null,
    newsId: 'news-01',
    newsDimRare: true,

    // Output & Drill view
    outTab: 'loop',          // 'loop' | 'drill'
    outCat: '全部',
    outIdx: 0,
    outStep: 1,              // 1: Blind Output | 2: Corrective Diagnosis | 3: Closed-Book Re-Speak
    outDraft: '',
    outStep3Draft: '',
    outDiagnosis: null,
    outRecording: false,
    activeDrillId: null,
    drillIdx: 0,
    drillScore: 0,
    drillFeedback: null,
    drillDoneSummary: null,

    // Ultralearning Dashboard view
    ultraTab: 'planner',     // 'planner' | 'timer' | 'srs' | 'feynman' | 'ai-prompt' | 'audit'
    timerMode: 25,
    timerRemaining: 25 * 60,
    timerRunning: false,
    timerInterval: null,
    srsIdx: 0,
    srsRevealed: false,
    srsDraft: '',
    qbOpenIds: {},

    // Four-Engine UI States
    wbRegister: 'baku',      // 'baku' | 'santai'
    wb: { starter: 0, subject: 0, aspect: 0, action: 0, liveWord: 0, connector: 0 },
    step3VerifyResult: null,
    step3OralChecked: false,

    // Opt-in 60s Skeleton Fission Speed Arena (Bartle Killer / Proceduralization)
    speedRunning: false,
    speedRemaining: 60,
    speedTimer: null,
    speedScore: 0,
    speedIdx: 0,
    speedDeck: [],
    speedSummary: null,

    // 10-Min Struggle Shield & Feynman Whiteboard
    struggleSecLeft: 600,
    struggleRunning: false,
    struggleTimer: null,
    struggleUnlockedTopics: {},
    feynmanDraft: '',
    feynmanEval: null,

    // Chapter 5 AI Prompt Studio & 6-Red-Line Linter + Local 3-Step Simulator
    aiModeId: 'corrective_3step',
    aiPipelineStage: 'stage_a_xray',
    aiFerrissIdx: 10,        // default sentence #11 ("Saya akan memberikannya kepada dia besok.")
    aiCustomSceneZh: '我將在下週一向客戶簡報本季行銷計畫。',
    linterInput: '',
    linterReport: null,
    simIdx: 0,
    simStep: 1,
    simDraft1: '',
    simDraft3: '',
    simDiag: null,
    simVerify3: null,

    // Nine-Source Runtime UI States
    ferrissShowXray: true,   // Conflict #1 toggle: Day-1 word-by-word X-ray vs Week-3 direct intuition
    ferrissShowUpgrade: true,
    milleRunning: false,
    milleIdx: 0,
    milleSec: 0,             // 0..9 seconds within current card
    milleTimer: null,
    milleMonoMode: false,    // Monolingual Indonesian dictionary toggle (Kamus Bahasa Indonesia)
    milleQuizMode: false,    // 1-second lightning recall check mode
    milleQuizIdx: 0,
    milleQuizShownAt: 0,
    milleQuizMsg: '',

    // Reading Overlapping & WPM Speedometer
    wpmRunning: false,
    wpmStartedAt: 0,
    wpmLastResult: null,
    overlapPlaying: false,

    // Reverse Translation & 20x Oral Muscle Counter
    revIdx: 0,
    revShowPreEdit: false,
    revDraft: '',
    revResult: null,

    // Brain-Soaking, ASR Pass Gate & 3-Sec Pause Q&A Audio Loop
    soakStreamId: 'soak-01',
    asrGateIdx: 0,
    asrLastTranscript: '',
    asrLastOk: null,
    pauseLoopRunning: false,
    pauseLoopIdx: 0,
    pauseLoopPhase: '',
    pauseLoopTimer: null,

    // Octalysis Gamification: TTFW 90s First-Win + CD3 Sentence Sandbox + Combo Flow
    ttfwStep: 1,             // 1: Listen | 2: Read Skeleton | 3: Speak & Win
    ttfwReplay: false,
    ttfwMsg: '',
    reflexCombo: 0,
    drillCombo: 0,
    sandbox: {
      person: 0,
      time: 0,
      action: 0,
      connector: 1
    }
  };

  // CD3 Creative Sentence Sandbox Slots (100% grammatically natural Indonesian combinations!)
  const SANDBOX_SLOTS = {
    person: [
      { id: 'Saya', zh: '我（禮貌）' },
      { id: 'Aku', zh: '我（熟人）' },
      { id: 'Kita', zh: '我們（含你）' },
      { id: 'Dia', zh: '他／她' }
    ],
    time: [
      { id: 'hari ini', zh: '今天' },
      { id: 'besok', zh: '明天' },
      { id: 'sekarang', zh: '現在' },
      { id: 'belum', zh: '還沒' },
      { id: 'sudah', zh: '已經' }
    ],
    action: [
      { id: 'mau minum kopi panas', zh: '想喝熱咖啡' },
      { id: 'perlu pergi ke stasiun MRT', zh: '需要去 MRT 車站' },
      { id: 'bisa bayar pakai QRIS', zh: '能用 QRIS 付款' },
      { id: 'mau makan nasi goreng sedikit pedas', zh: '想吃微辣印尼炒飯' },
      { id: 'harus kerja di kafe dekat kantor', zh: '必須在辦公室附近咖啡廳工作' }
    ],
    connector: [
      { id: '', zh: '（單句收尾）' },
      { id: ', tapi belum punya waktu', zh: '，但是還沒時間' },
      { id: ' karena di luar hujan deras', zh: '，因為外面下大雨' },
      { id: ' kalau cuaca cerah', zh: '，如果天氣晴朗' },
      { id: ' sambil mengobrol dengan teman', zh: '，一邊和朋友聊天' }
    ]
  };

  function composeSandboxSentence() {
    const p = SANDBOX_SLOTS.person[ui.sandbox.person] || SANDBOX_SLOTS.person[0];
    const tm = SANDBOX_SLOTS.time[ui.sandbox.time] || SANDBOX_SLOTS.time[0];
    const ac = SANDBOX_SLOTS.action[ui.sandbox.action] || SANDBOX_SLOTS.action[0];
    const co = SANDBOX_SLOTS.connector[ui.sandbox.connector] || SANDBOX_SLOTS.connector[0];
    // Keep aspect words (belum/sudah) cleanly compatible with verb phrase
    const cleanActionId = (tm.id === 'belum' || tm.id === 'sudah')
      ? ac.id.replace(/^(mau |perlu |bisa |harus )/, '')
      : ac.id;
    const cleanActionZh = (tm.id === 'belum' || tm.id === 'sudah')
      ? ac.zh.replace(/^(想|需要|能|必須)/, '')
      : ac.zh;
    const idSentence = `${p.id} ${tm.id} ${cleanActionId}${co.id}.`.replace(/\s+,/g, ',');
    const zhSentence = `${p.zh.replace(/（[^）]*）/g, '')}${tm.zh}${cleanActionZh}${co.id ? co.zh : ''}。`;
    return { id: idSentence, zh: zhSentence };
  }

  // ==========================================================================
  // Four-Engine Core Algorithms (Musk Idiot Index, Workbench, Strict Step-3,
  // Feynman Socratic Evaluator, 6-Variable AI Prompt Compiler & 6-Red-Line Linter)
  // ==========================================================================
  function computeIdiotIndex(profileId = state.pruningGoal) {
    const profiles = data?.fourEngine?.muskPrinciples?.pruningProfiles || [];
    const p = profiles.find(x => x.id === profileId) || profiles[0];
    if (!p) return null;
    const tradIdiotIndex = Number((p.tradHours / Math.max(1, p.tradSentences)).toFixed(2));
    const prunedIdiotIndex = Number((p.prunedHours / Math.max(1, p.prunedSentences)).toFixed(2));
    const speedup = Number((tradIdiotIndex / Math.max(0.01, prunedIdiotIndex)).toFixed(1));
    return {
      ...p,
      tradIdiotIndex,
      prunedIdiotIndex,
      speedup
    };
  }

  function harvestLiveWord(word, zh, root = '') {
    const clean = String(word || '').trim();
    if (!clean) return false;
    const exists = state.harvestedLiveWords.some(x => x.word.toLowerCase() === clean.toLowerCase());
    if (!exists) {
      state.harvestedLiveWords.unshift({ word: clean, zh: zh || '新聞高頻活詞', root: root || clean });
      if (state.harvestedLiveWords.length > 30) state.harvestedLiveWords.length = 30;
    }
    addSrsCard(`news:${clean.toLowerCase()}`, clean, zh || '高頻活詞', `新聞 3+ 次高頻活詞 · ${root}`, `🖼️ 想像在雅加達街頭報紙頭條看見大大的「${clean}（${zh}）」！`);
    saveState();
    return !exists;
  }

  function getWorkbenchLiveWords() {
    const defaults = data?.fourEngine?.chunkWorkbench?.defaultLiveWords || [];
    const custom = (state.harvestedLiveWords || []).map(h => ({
      word: h.word,
      zh: h.zh,
      source: '📰 報紙 3+ 匯入'
    }));
    const seen = new Set();
    const merged = [];
    for (const item of [...custom, ...defaults]) {
      const k = item.word.toLowerCase();
      if (!seen.has(k)) {
        seen.add(k);
        merged.push(item);
      }
    }
    return merged;
  }

  function composeWorkbenchSentence(reg = ui.wbRegister) {
    const wbData = data?.fourEngine?.chunkWorkbench;
    if (!wbData) return { id: '', zh: '', baku: '', santai: '' };
    const st = wbData.starters[ui.wb.starter] || wbData.starters[0];
    const sb = wbData.subjects[ui.wb.subject] || wbData.subjects[0];
    const as = wbData.aspects[ui.wb.aspect] || wbData.aspects[0];
    const ac = wbData.actions[ui.wb.action] || wbData.actions[0];
    const liveList = getWorkbenchLiveWords();
    const lw = liveList[ui.wb.liveWord] || liveList[0] || { word: 'stasiun MRT', zh: 'MRT 車站' };
    const co = wbData.connectors[ui.wb.connector] || wbData.connectors[0];

    let baku = '';
    let santai = '';
    let zh = '';
    if (st.isNounFollower) {
      baku = `${st.baku} ${lw.word} ${co.id}.`;
      santai = `${st.santai} ${lw.word} ${co.id.replace('karena', 'soalnya').replace('kalau', 'kalo')}.`;
      zh = `${st.zh.replace(/（[^）]*）/g, '')}「${lw.zh}」${co.zh}。`;
    } else {
      const joinSpace = st.baku.endsWith(',') ? ' ' : ' ';
      baku = `${st.baku}${joinSpace}${sb.id} ${as.id} ${ac.id} ${lw.word} ${co.id}.`;
      const santaiAction = ac.id
        .replace('memeriksa ulang', 'cek lagi')
        .replace('membicarakan', 'ngobrolin')
        .replace('menggunakan', 'pakai');
      const santaiAspect = as.id.replace('belum bisa', 'belom bisa').replace('sudah harus', 'udah harus');
      santai = `${st.santai}${joinSpace}${sb.id === 'saya' ? 'aku' : sb.id} ${santaiAspect} ${santaiAction} ${lw.word} ${co.id.replace('karena', 'soalnya').replace('kalau', 'kalo')}.`;
      zh = `${st.zh}${sb.zh.replace(/（[^）]*）/g, '')}${as.zh}${ac.zh}「${lw.zh}」${co.zh}。`;
    }
    return {
      id: reg === 'santai' ? santai : baku,
      baku,
      santai,
      zh
    };
  }

  function evaluateStep3Recall(scenario, rawStep3, oralSelfConfirmed = false) {
    const cleaned = normIndo(rawStep3);
    if (!cleaned && !oralSelfConfirmed) {
      return {
        passed: false,
        score: 0,
        reason: '⛔ 紅線五防呆攔截：尚未偵測到你的閉書重說或盲打內容！請先用麥克風說出或不看答案輸入剛才修正後的道地印尼語，完成主動提取神經迴路。'
      };
    }
    if (!cleaned && oralSelfConfirmed) {
      return {
        passed: true,
        score: 100,
        oralMode: true,
        reason: '✓ 已確認完成無提示大聲複述閉環（口腔程序記憶已鎖定）。'
      };
    }
    const diag = evaluateOutputAttempt(scenario, rawStep3);
    if (diag.trapHits.length > 0) {
      return {
        passed: false,
        score: diag.score,
        trapHits: diag.trapHits,
        reason: `⚠️ 閉書複述仍出現母語直譯慣性：${diag.trapHits[0]} 請再憑記憶修正一次！`
      };
    }
    if (diag.score < 75) {
      return {
        passed: false,
        score: diag.score,
        missing: diag.missingKeywords,
        reason: `📡 閉書提取完整度 ${diag.score}%（未達 75% 門檻），尚缺關鍵骨架／實詞：${diag.missingKeywords.join('、')}。試著回想剛才的語塊結構再輸出一遍！`
      };
    }
    return {
      passed: true,
      score: diag.score,
      reason: `✅ 三步閉環驗證通過（核心骨架命中率 ${diag.score}% · 零母語直譯殘留）！大腦已建立主動提取迴路。`
    };
  }

  function addQuestionBookItem(question, answer, visualHook = '') {
    const q = String(question || '').trim();
    const a = String(answer || '').trim();
    if (!q || !a) return null;
    const id = `qb-custom-${Date.now()}`;
    const item = { id, question: q, answer: a, visualHook: String(visualHook || '').trim() };
    state.questionBook.unshift(item);
    addSrsCard(`qb:${id}`, q, a, '問題筆記本自我提問提取', item.visualHook);
    saveState();
    return item;
  }

  function evaluateFeynmanExplanation(topicId, explanationText) {
    const topics = data?.fourEngine?.feynmanTopics || [];
    const topic = topics.find(t => t.id === topicId) || topics[0];
    if (!topic) return null;
    const clean = String(explanationText || '').trim();
    const lower = clean.toLowerCase();
    if (clean.length < 12) {
      return {
        passed: false,
        score: 0,
        missing: topic.checkpoints,
        feedback: '⛔ 紅線四保護：請至少用一句完整的白話加上 1 個例子寫出你的理解（至少 12 字），不要跳過主動思考直接看解答！',
        socraticHint: topic.socraticHint
      };
    }
    const hitList = [];
    const missList = [];
    for (const cp of topic.checkpoints) {
      const alts = cp.toLowerCase().split('|');
      if (alts.some(a => lower.includes(a))) hitList.push(alts[0]);
      else missList.push(alts[0]);
    }
    const score = Math.round((hitList.length / Math.max(1, topic.checkpoints.length)) * 100);
    const passed = score >= 75;
    state.feynmanSubmissions[topic.id] = { text: clean, passed, score, missing: missList, at: Date.now() };
    if (passed) {
      ui.struggleUnlockedTopics[topic.id] = true;
      window.IndoGameJuice?.recordFeynmanPass?.();
    }
    saveState();
    return {
      passed,
      score,
      hitList,
      missing: missList,
      feedback: passed
        ? `✅ 費曼白話直覺驗收通過（概念覆蓋率 ${score}%）！你能用極簡語言講清底層規律，已徹底破除理解錯覺。`
        : `🤔 蘇格拉底缺口定位（目前覆蓋 ${score}%）：你的解釋還少觸及「${missList.join('、')}」這個關鍵環節。請參考下方最小線索再微調一次！`,
      socraticHint: topic.socraticHint,
      modelIntuition: (passed || ui.struggleUnlockedTopics[topic.id]) ? topic.modelIntuition : null
    };
  }

  function buildAiTelemetryContext(overrideColumn = null) {
    const gj = window.IndoGameJuice;
    const journey = gj?.getJourneyStage?.() || { id: 'discovery', name: '1. 發現階段 (Discovery)' };
    const player = gj?.getPlayerType?.() || { id: 'explorer', name: '探索者 (Explorer)', hat: 'CD3+CD7' };
    const prune = computeIdiotIndex(state.pruningGoal);

    // Gather mastered skeleton words (actual Indonesian tokens)
    const allSk = (data?.skeletonGroups || []).flatMap(g => g.words);
    const masteredWords = allSk.filter(w => state.masteredSkeleton.includes(w.id)).map(w => w.word);
    const sampleSkeleton = masteredWords.length
      ? masteredWords.slice(0, 25).join(', ')
      : 'saya, kamu, kita, kami, sudah, belum, sedang, mau, bisa, tapi, karena, kalau, di, ke, dari, tidak, bukan（預設核心起步集）';

    const practicedVerbs = (data?.coreVerbs20 || [])
      .filter(v => state.fissionPracticed.includes(v.id))
      .map(v => v.root);
    const sampleVerbs = practicedVerbs.length
      ? practicedVerbs.join(', ')
      : 'pergi, datang, makan, minum, mau, perlu, bisa, punya, tahu, bayar（預設前 10 核心動詞）';

    // Aggregate real telemetry errors from Hub + Quest localStorage if present
    const mistakeRanking = Object.entries(state.drillMistakes || {})
      .sort((a, b) => b[1] - a[1])
      .filter(([, c]) => c > 0)
      .map(([k, c]) => `${k}(${c}次)`);
    const recentTraps = (state.errorLog || []).slice(0, 3).map(e => e.trap);
    const telemetrySummary = [
      mistakeRanking.length ? `速率瓶頸分佈：${mistakeRanking.join(' > ')}` : '尚無大量錯題累積（建議優先檢測 tidak/bukan、D-M 後置修飾與 setengah 半點陷阱）',
      recentTraps.length ? `近期實測攔截直譯陷阱：${recentTraps.join('；')}` : ''
    ].filter(Boolean).join('｜');

    const modeObj = (data?.fourEngine?.aiPromptEngineering?.modes || []).find(m => m.id === ui.aiModeId);
    return {
      learnerStageAndGoal: `${journey.name}｜專案目標：${prune ? prune.title : '30 天日常流利溝通'}（白痴指數目標 ${prune ? prune.prunedIdiotIndex : 0.08} 小時/句）`,
      masteredSkeletonAndVerbs: `已掌握骨架詞 (${state.masteredSkeleton.length}/50): [${sampleSkeleton}]｜已裂變核心動詞 (${practicedVerbs.length}/20): [${sampleVerbs}]`,
      knowledgeColumnTag: overrideColumn || modeObj?.columnTag || '程序 (Procedure) × 條件反射',
      playerMotivationType: `${player.name}（${player.hat}）`,
      errorTelemetryHistory: telemetrySummary,
      struggleSafetyMargin: '10 分鐘掙扎計時上限（卡關先給場景/骨架線索，嚴禁立刻劇透翻譯）＋ 嚴守 i+1 生詞密度（每句未知生詞 ≤ 1 個）'
    };
  }

  function compileSystemPrompt(modeId = ui.aiModeId) {
    const modes = data?.fourEngine?.aiPromptEngineering?.modes || [];
    const mode = modes.find(m => m.id === modeId) || modes[0];
    const ctx = buildAiTelemetryContext(mode?.columnTag);

    const modeDirectives = {
      pruner: [
        '1. 依序將我的印尼語目標拆解為「概念（語序/免變位邏輯）／事實（50骨架+高頻語塊）／程序（口腔發音與語流反射）」三欄。',
        '2. 嚴格執行馬斯克五步減法：刪除所有孤立名詞背誦表與現階段不影響溝通的冷門複雜環綴，輸出明確的「果斷延後清單 (Exclude List)」與計算後的學習白痴指數。',
        '3. 輸出緊迫但非災難性的每日並行排程（Day 1 學骨架同時即開啟平行閱讀）。'
      ].join('\n'),
      skeleton_drill: [
        '1. 嚴格遵守「禁用孤立單字教學」原則！每次僅鎖定 1 個印尼語黃金起手式（如 Menurut saya / Sebenarnya / Itu tergantung pada）或 1 個核心動詞。',
        '2. 強制只在我上方【已掌握骨架與動詞清單】範圍內做時間（sudah/belum/sedang）、因果（karena/soalnya）、轉折（tapi/walaupun）與條件（kalau）替換裂變。',
        '3. 若我輸入過多生僻名詞，主動提醒我回歸基礎詞彙，專注訓練句法組合的條件反射。'
      ].join('\n'),
      parallel_reader: [
        '1. 擔任「防查字典語境腳手架」：每次推送印尼語短文前，先用 2 句生動繁體中文摘要幫我建立清晰畫面與情緒。',
        '2. 當我詢問原文某個印尼語生詞時，【嚴禁直接給出字典翻譯】，必須引導我回到已知劇情脈絡、前後骨架小詞與 Imbuhan 字根線索自行猜測詞義！',
        '3. 自動標註文本中重複出現 ≥ 3 次的高頻活詞供我匯入語塊替換庫，並提示略過僅出現 1 次的冷僻詞。'
      ].join('\n'),
      corrective_3step: [
        '1. 你是「無關自尊的數據遙測員」，奉行「好話是迷魂藥，壞話才救命」：將語言真實性優先於情緒安撫。',
        '2. 強制執行【三步防錯狀態機】：',
        '   - 第一輪：僅給繁體中文真實情境，要求我在無任何印尼語提示下自主輸出。',
        '   - 第二輪：精準比對道地 Baku（書面）與 Santai（日常口語）語料庫，客觀遙測並一針見血指出我的「母語直譯陷阱」（如 tidak+名詞、D-M 詞序顛倒、setengah 半點誤算、walaupun...tapi 疊用），禁止空洞讚美，聚焦 CD3 結構組合回饋。',
        '   - 第三輪：要求我「遮住／不看剛才的答案，憑記憶重新說或打出一遍道地印尼語」，唯有確認我完成第三步主動複述，才准進入下一題！'
      ].join('\n'),
      feynman_socratic: [
        '1. 進入「蘇格拉底＋費曼直覺驗收模式」：絕不直接給出長篇大論的文法規則講解。',
        '2. 要求我用「小學生也能懂的白話＋1 個生活實例」向你解釋該印尼語規律的底層原因。',
        '3. 若我卡殼或解釋有漏洞，保護「合意困難」與 10 分鐘掙扎空間——先給最小場景對比線索讓我自己推導出規律，最後才做精準微調。'
      ].join('\n')
    };

    return [
      `# Role: 四引擎驅動之印尼語 AI 教練 — ${mode ? mode.name : ''}`,
      '',
      '## [Context Telemetry Variables · 即時學習者六維狀態注入]',
      `- 學習者階段與目標類型: ${ctx.learnerStageAndGoal}`,
      `- 已掌握骨架與動詞清單: ${ctx.masteredSkeletonAndVerbs}`,
      `- 知識三欄標籤: ${ctx.knowledgeColumnTag}`,
      `- 玩家動機偏好標籤: ${ctx.playerMotivationType}`,
      `- 錯誤歸因歷史（遙測數據）: ${ctx.errorTelemetryHistory}`,
      `- 容錯安全邊際設定: ${ctx.struggleSafetyMargin}`,
      '',
      '## [Core Execution Protocol · 核心執行邏輯]',
      modeDirectives[mode?.id] || modeDirectives.corrective_3step,
      '',
      '## [Six Anti-Error Red Lines · 六大強制防錯紅線（違反任一條即視為系統失效）]',
      '1. 【紅線一 · 嚴防 HAL 9000 目標衝突】語言真實性優先於情緒安撫；客觀遙測、壞消息優先，絕不為討好我而放水通過中式直譯。',
      '2. 【紅線二 · 嚴防過度辯證效應】禁止廉價讚美與濫發空洞虛擬分數；回饋必須聚焦創造力與具體結構組合效果（CD3）。',
      '3. 【紅線三 · 禁止白帽轉黑帽懲罰】禁止懲罰性黑帽威脅或未達標扣分警告；緊迫挑戰僅限我自願開啟，結算立即導回白帽真實溝通意義。',
      '4. 【紅線四 · 禁止局部優化與超前劇透】禁止超綱炫技與罕見同義詞堆砌；我卡住時先給場景線索不直接劇透，保護掙扎空間。',
      '5. 【紅線五 · 強制三步防錯狀態機】給出修正句後，必須要求我遮住答案憑記憶重述，確認完成第三步主動複述才算完成該題。',
      '6. 【紅線六 · 非災難性試錯底線】嚴控 i+1 生詞密度（僅用已掌握骨架＋每句 ≤ 1 個新實詞），將每次錯誤轉化為遙測數據而非挫折。'
    ].join('\n');
  }

  function lintPromptAgainstRedLines(promptText) {
    const text = String(promptText || '');
    const rules = data?.fourEngine?.aiPromptEngineering?.redLines || [];
    const results = rules.map(rl => {
      const badRe = new RegExp(rl.badPattern, 'i');
      const goodTokens = rl.goodMustHave.split('|');
      const hitBad = badRe.exec(text);
      const hasGood = goodTokens.some(tok => text.toLowerCase().includes(tok.toLowerCase()));
      const passed = !hitBad && hasGood;
      let detail = '';
      if (hitBad) {
        detail = `❌ 觸犯紅線違規詞「${hitBad[0]}」：${rl.rule}`;
      } else if (!hasGood) {
        detail = `⚠️ 缺少明確防呆約束（建議寫入：${goodTokens.join(' 或 ')}）`;
      } else {
        detail = `✅ 合規通過：已明確約束並避開反模式陷阱。`;
      }
      return {
        id: rl.id,
        code: rl.code,
        title: rl.title,
        passed,
        hitBad: hitBad ? hitBad[0] : null,
        hasGood,
        detail
      };
    });
    const passedCount = results.filter(r => r.passed).length;
    return {
      allPassed: passedCount === results.length && results.length > 0,
      passedCount,
      total: results.length,
      results
    };
  }

  // ==========================================================================
  // Nine-Source Pure Algorithms
  // (1-Sec Recall Gate, WPM Speedometer, Reverse Translation Evaluator,
  //  Content-Based Progress Metrics, Sunday Buffer Domino Check, AI 3-Stage Prompts)
  // ==========================================================================
  function evaluateOneSecRecall(card, pickedMeaning, elapsedMs) {
    if (!card) return { ok: false, withinOneSec: false, elapsedSec: 0 };
    const expected = ui.milleMonoMode ? card.monoId : card.zh;
    const ok = pickedMeaning === expected;
    const safeMs = Math.max(50, Number(elapsedMs) || 9999);
    // Account for ~450ms human pointer click motor time around 1.0s cognitive retrieval threshold
    const withinOneSec = ok && safeMs <= 1500;
    const elapsedSec = Number((safeMs / 1000).toFixed(2));
    if (withinOneSec && !state.oneSecWords.includes(card.id)) {
      state.oneSecWords.push(card.id);
      saveState();
    }
    return { ok, withinOneSec, elapsedSec };
  }

  function calculateReadingWpm(text, elapsedMs) {
    const words = (String(text || '').trim().match(/\S+/g) || []).length;
    const minutes = Math.max(0.05, (Number(elapsedMs) || 1000) / 60000);
    const wpm = Math.min(600, Math.max(20, Math.round(words / minutes)));
    if (wpm > (state.bestWpm || 0)) {
      state.bestWpm = wpm;
      saveState();
    }
    const tier = wpm >= 240 ? '🔥 母語高中生級流暢掃讀 (240+ WPM)'
      : wpm >= 170 ? '⚡ 突破母語仲介門檻 (170–239 WPM)'
      : '🌱 起步解碼期（持續刷 9 秒千層派將詞義提取壓進 1 秒內！）';
    return { words, wpm, bestWpm: state.bestWpm, tier };
  }

  function evaluateReverseTranslation(item, rawAttempt) {
    const cleaned = normIndo(rawAttempt);
    if (!cleaned) {
      return { score: 0, matched: [], missing: item?.keywords || [], passed: false };
    }
    const matched = [];
    const missing = [];
    for (const kwSpec of (item?.keywords || [])) {
      const alts = kwSpec.split('|').map(x => normIndo(x));
      if (alts.some(a => cleaned.includes(a))) matched.push(alts[0]);
      else missing.push(alts[0]);
    }
    const score = item?.keywords?.length ? Math.round((matched.length / item.keywords.length) * 100) : 100;
    return {
      score,
      matched,
      missing,
      passed: score >= 70
    };
  }

  function isSundayBufferDay(now = Date.now()) {
    return new Date(now).getDay() === 0;
  }

  function getContentProgressSummary() {
    const completedUnits =
      (state.ferrissMastered?.length || 0) +
      (state.masteredSkeleton?.length || 0) +
      (state.fissionPracticed?.length || 0) +
      (state.outputLocked?.length || 0) +
      (state.microCompleted?.length || 0) +
      Object.values(state.revTransCompleted || {}).filter(x => x?.done).length;
    return {
      completedUnits,
      oneSecWordCount: state.oneSecWords?.length || 0,
      milleLayers: state.milleLayers || 0,
      bestWpm: state.bestWpm || 0,
      asrPassed: state.asrPassedIds?.length || 0,
      sundayBufferActive: isSundayBufferDay()
    };
  }

  function compileAiThreeStagePrompt(stageId = ui.aiPipelineStage) {
    const dozen = data?.nineSource?.deconstructionDozen || [];
    const picked = dozen[ui.aiFerrissIdx] || dozen[10] || { id: 'Saya akan memberikannya kepada dia besok.', engRef: "I'm going to give it to him tomorrow." };
    const sceneZh = ui.aiCustomSceneZh || '我將在下週一向客戶簡報本季行銷計畫。';

    if (stageId === 'stage_a_xray') {
      return [
        '請充當頂級的「印漢對比語言學家」，列出 Tim Ferriss 的 12 個印尼語（Bahasa Indonesia）核心碰撞假人結構句（以 apel 蘋果與 Budi 為假人名詞）。',
        '要求在每一句印尼語（並附日常口語 Santai 對照）下方：',
        '1. 標註嚴格「字對字對齊（使用連字號 - 連接，絕對不要意譯）」的繁體中文直譯；',
        '2. 一針見血指出這句話在中文／英文與印尼語對比中，語序（D-M 後置、零 be 動詞、無「把」字句）、代詞（kita vs kami、-nya）與時態（免變位體貌詞）上最核心的語法斷層陷阱；',
        '3. 給出一個將假人名詞替換為「現代台印職場高頻場景」的對照升級例句。',
        '（注意：此字對字顯微鏡僅供我在第 1 天看透結構差異而對中式直譯徹底死心，請勿堆砌罕見書面同義詞。）'
      ].join('\n');
    }

    if (stageId === 'stage_b_preedit') {
      return [
        '我正在練習結合清野孝彌「精神年齡 10 歲母語預編輯法」與 Tim Ferriss「12 金句模塊替換法」進行印尼語口語／口說筆記寫作。',
        `- 我選定的印尼語 12 金句鋼骨是：「${picked.id}」（對應原結構：${picked.engRef}）`,
        `- 我想表達的真實生活／職場中文念頭是：「${sceneZh}」`,
        '',
        '請嚴格依序執行以下四步（遵守馬斯克壞話優先原則，禁止空洞讚美）：',
        '1. 【母語預編輯降維】：先將我原本複雜的中文念頭，改寫為「10 歲精神年齡、結構極簡清晰」的短句或狀態句（A=B）；',
        '2. 【中式直譯診斷】：若我自行試寫了印尼語，請一針見血抓出任何母語直譯痕跡（如誤加 adalah、D-M 顛倒、誤用 tidak+名詞）；',
        '3. 【鋼骨 vs 零件標註】：給出最道地的印尼語表達，並清楚標註哪些是「不可動的語法骨架」、哪些是「可自由替換的語塊零件」；',
        '4. 【母語同義換句＋閉書驗收】：提供另外 2 個符合雅加達母語者習慣的日常同義換句（Baku 與 Santai 各一），並在最後要求我「遮住螢幕憑記憶重新輸出一次」才算完成！'
      ].join('\n');
    }

    return [
      '請擔任我的「Tammet 三步防錯 × 清野孝彌散步語音通話印尼語教練」（嚴格遵守六大防錯紅線：追求真實勝過討好、零空洞加分讚美、严控 i+1 已知骨架）：',
      '1. 每次請用繁體中文給我 1 個雅加達真實生活或職場微情境（不要給我任何印尼語提示），等我開口或打字回答；',
      '2. 收到我的回答後，立刻以客觀遙測指出我的語序、詞綴或中式直譯盲點，並給出最自然的日常口語（Santai）與標準語（Baku）對照；',
      '3. 【強制閉環】：請立刻要求我「關掉／不看螢幕，憑記憶大聲朗讀道地句子（目標累積 20 遍口腔肌肉記憶）並重述一遍給你確認」，在我完成無提示複述前，絕對不要進入下一題！'
    ].join('\n');
  }

  function renderTtfwCard() {
    const mount = document.getElementById('ttfw-first-win-root');
    if (!mount) return;
    const gj = window.IndoGameJuice;
    const done = !!gj?.getProfile?.()?.ttfwDone;

    if (done && !ui.ttfwReplay) {
      mount.innerHTML = `
        <div class="ttfw-card completed">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.75rem;">
            <div>
              <span class="ultra-pill success">🚀 TTFW 首勝已達成 · 聽／讀／說三連解鎖</span>
              <h3 style="margin:0.35rem 0 0.2rem;font-size:1.12rem;">幹得好！你已經跨過第一道心理門檻（CD1 + CD2）</h3>
              <p style="margin:0;font-size:0.86rem;color:var(--text-muted);">點擊左下角 <strong>群島護照 / 🎁 寶箱</strong> 開啟獎勵，或直接進入 50 骨架裂變與平行閱讀室！</p>
            </div>
            <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
              <button type="button" class="ultra-btn primary" data-act="open-passport">🎁 開啟護照／寶箱</button>
              <button type="button" class="ultra-btn" data-act="replay-ttfw">🔄 重玩 90 秒熱身</button>
            </div>
          </div>
        </div>
      `;
      return;
    }

    let stepBody = '';
    if (ui.ttfwStep === 1) {
      stepBody = `
        <p style="font-weight:800;margin:0 0 0.5rem;">👂 第 1 步（20 秒盲聽）：點擊發音，聽聽這句印尼咖啡廳實戰句的意思？</p>
        <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.7rem;">
          <button type="button" class="ultra-btn primary" data-ultra-say="Saya mau kopi panas, tapi tidak pakai gula.">🔊 播放真實印尼語</button>
          <button type="button" class="ultra-btn" data-ultra-slow="Saya mau kopi panas, tapi tidak pakai gula.">🐢 0.7x 慢速</button>
        </div>
        <div class="guess-options">
          <button type="button" class="ultra-choice-btn" data-ttfw-s1="ok">我想喝熱咖啡，但不要加糖</button>
          <button type="button" class="ultra-choice-btn" data-ttfw-s1="no">我要兩碗很辣的炒麵</button>
          <button type="button" class="ultra-choice-btn" data-ttfw-s1="no">請問火車站在哪裡</button>
        </div>
      `;
    } else if (ui.ttfwStep === 2) {
      stepBody = `
        <p style="font-weight:800;margin:0 0 0.5rem;">📖 第 2 步（30 秒骨架閱讀）：看這句真實印尼話，猜猜核心骨架詞 <code>belum</code> 是什麼意思？</p>
        <div class="aha-sentence-row" style="margin-bottom:0.7rem;" data-no-indo-tip="1">
          <div class="aha-sentence-id">Hari ini saya <span class="sk-anchor">belum</span> makan, jadi saya mau pergi ke warung.</div>
          <button type="button" class="ultra-btn" data-ultra-say="Hari ini saya belum makan, jadi saya mau pergi ke warung.">🔊 聽整句</button>
        </div>
        <div class="guess-options">
          <button type="button" class="ultra-choice-btn" data-ttfw-s2="ok">還沒（今天我還沒吃飯，所以想去小吃攤）</button>
          <button type="button" class="ultra-choice-btn" data-ttfw-s2="no">已經吃飽了</button>
          <button type="button" class="ultra-choice-btn" data-ttfw-s2="no">明天晚上</button>
        </div>
      `;
    } else {
      stepBody = `
        <p style="font-weight:800;margin:0 0 0.5rem;">🎤 第 3 步（30 秒開口拿首勝）：聽完後大聲跟著說出這句最實用的印尼語「非常謝謝」！</p>
        <div class="aha-sentence-row" style="margin-bottom:0.75rem;">
          <div>
            <div class="aha-sentence-id">Terima kasih banyak!（te·ri·ma ka·sih ba·nyak）</div>
            <div class="aha-sentence-zh">非常謝謝！（印尼最溫暖萬用道謝句）</div>
          </div>
          <button type="button" class="ultra-btn primary" data-ultra-say="Terima kasih banyak!">🔊 聽原音跟讀</button>
        </div>
        <button type="button" class="ultra-btn success" data-act="finish-ttfw">🎉 我已大聲唸出來！領取首勝 60 XP ＋ 免費驚喜寶箱 🎁</button>
      `;
    }

    mount.innerHTML = `
      <div class="ttfw-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;">
          <div>
            <span class="ultra-pill warning">🚀 90 秒極速首勝挑戰（TTFW · 聽說讀體驗）</span>
            <h3 style="margin:0.35rem 0 0.15rem;font-size:1.18rem;">只要 3 步，90 秒證明你立刻聽得懂、讀得懂、說得出印尼語！</h3>
          </div>
          <span class="ultra-pill purple">🎁 完成即送免費驚喜寶箱</span>
        </div>
        <div class="ttfw-step-dots">
          <span class="ttfw-dot ${ui.ttfwStep === 1 ? 'active' : 'done'}">1. 盲聽抓重點</span>
          <span class="ttfw-dot ${ui.ttfwStep === 2 ? 'active' : ui.ttfwStep > 2 ? 'done' : ''}">2. 骨架秒閱讀</span>
          <span class="ttfw-dot ${ui.ttfwStep === 3 ? 'active' : ''}">3. 開口拿首勝</span>
        </div>
        ${stepBody}
        ${ui.ttfwMsg ? `<p style="margin:0.6rem 0 0;font-size:0.85rem;font-weight:800;color:var(--primary);">${esc(ui.ttfwMsg)}</p>` : ''}
      </div>
    `;
  }

  // ==========================================================================
  // Speech Recognition (Web Speech API id-ID for Spoken Output!)
  // ==========================================================================
  let activeRecognizer = null;
  function hasSpeechRecognition() {
    return typeof window !== 'undefined' && !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  }

  function startVoiceInput(onTranscript, onStateChange) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      onStateChange(false, '此瀏覽器不支援語音辨識，請改用鍵盤輸入或大聲朗讀核對！');
      return;
    }
    if (activeRecognizer) {
      try { activeRecognizer.stop(); } catch {}
      activeRecognizer = null;
      onStateChange(false, '');
      return;
    }
    try {
      const rec = new SR();
      rec.lang = 'id-ID';
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      activeRecognizer = rec;
      onStateChange(true, '🎙️ 聆聽印尼語中…請自然說出整句話！');

      rec.onresult = (evt) => {
        const text = evt.results?.[0]?.[0]?.transcript || '';
        if (text) onTranscript(text);
      };
      rec.onerror = () => {
        activeRecognizer = null;
        onStateChange(false, '未偵測到清晰語音，可再試一次或直接打字輸入。');
      };
      rec.onend = () => {
        activeRecognizer = null;
        onStateChange(false, '');
      };
      rec.start();
    } catch {
      activeRecognizer = null;
      onStateChange(false, '無法啟動麥克風，請檢查權限或直接打字輸入。');
    }
  }

  // ==========================================================================
  // Sync Map View 4-Step Progress Badges
  // ==========================================================================
  function syncMapProgressBadges() {
    const skEl = document.getElementById('ultra-map-sk-count');
    const rdEl = document.getElementById('ultra-map-rd-count');
    const outEl = document.getElementById('ultra-map-out-count');
    const srsEl = document.getElementById('ultra-map-srs-count');
    if (skEl) skEl.textContent = `已掌握 ${state.masteredSkeleton.length} / 50 骨架詞`;
    if (rdEl) {
      const readPasses = Object.values(state.storiesReadAloud).filter(v => v >= 1).length;
      rdEl.textContent = `已完成 ${readPasses} 段落朗讀 · ${state.microCompleted.length} 篇微故事`;
    }
    if (outEl) outEl.textContent = `已鎖定 ${state.outputLocked.length} 句閉環 · ${state.drillDone.length} 鑽研`;
    if (srsEl) srsEl.textContent = `${getDueSrsCards().length} 張到期 SRS 複習卡`;
  }

  // ==========================================================================
  // VIEW 1: SKELETON NUCLEAR FISSION ENGINE (#skeleton-view-root)
  // ==========================================================================
  function buildReflexPool() {
    const all = data.skeletonGroups.flatMap(g => g.words.map(w => ({ ...w, groupTitle: g.title })));
    return [...all].sort(() => Math.random() - 0.5).slice(0, 10);
  }

  function renderSkeletonView() {
    const mount = document.getElementById('skeleton-view-root');
    if (!mount || !data) return;

    const masteredCount = state.masteredSkeleton.length;
    const fts = data.fourEngine?.forwardTests || [];
    const ftDone = Object.keys(state.forwardTested || {}).length;
    const ferrissDone = (state.ferrissMastered || []).length;
    const tabs = [
      { id: 'ferriss12', label: `🔬 12句碰撞假人解剖 (${ferrissDone}/12)` },
      { id: 'statefirst', label: '⚖️ 1天極簡文法＆狀態句 A=B' },
      { id: 'forward', label: `🔮 學前預測盲測 (${ftDone}/${fts.length})` },
      { id: 'aha', label: '💡 5 名詞頓悟實驗' },
      { id: 'skeleton50', label: `🦴 50 高頻骨架詞 (${masteredCount}/50)` },
      { id: 'reflex', label: '⚡ 條件反射抽測' },
      { id: 'verbs20', label: '☢️ 20 核心動詞裂變' },
      { id: 'workbench', label: `🛠️ 起手式工作台 (${state.harvestedLiveWords.length} 活詞)` },
      { id: 'mille9s', label: `🍰 9秒千層派刷詞 (Lv.${state.milleLayers}/10)` },
      { id: 'sandbox', label: '🧩 自由造句沙盒' },
      { id: 'chunks', label: '🧱 24 黃金語塊' },
      { id: 'speed60', label: '⏱️ 60秒極速賽' }
    ];

    let body = '';
    if (ui.skTab === 'ferriss12') {
      body = renderFerrissDozen();
    } else if (ui.skTab === 'statefirst') {
      body = renderStateSentenceFirst();
    } else if (ui.skTab === 'mille9s') {
      body = renderMilleFeuille9s();
    } else if (ui.skTab === 'forward') {
      body = renderForwardTesting();
    } else if (ui.skTab === 'aha') {
      body = renderAhaExperiment();
    } else if (ui.skTab === 'skeleton50') {
      body = renderSkeleton50();
    } else if (ui.skTab === 'reflex') {
      body = renderReflexDrill();
    } else if (ui.skTab === 'verbs20') {
      body = renderVerbs20Fission();
    } else if (ui.skTab === 'workbench') {
      body = renderChunkWorkbench();
    } else if (ui.skTab === 'sandbox') {
      body = renderSentenceSandbox();
    } else if (ui.skTab === 'chunks') {
      body = renderChunksLab();
    } else if (ui.skTab === 'speed60') {
      body = renderFissionSpeed60();
    }

    mount.innerHTML = `
      <div class="ultra-wrap">
        <div class="ultra-hero-card">
          <div class="ultra-hero-top">
            <div>
              <span class="ultra-pill">⚡ 第 1 階段 · Day 1–2 骨架優先反轉課綱</span>
              <h2>50 高頻功能骨架詞 × 20 核心動詞口語核裂變引擎</h2>
              <p>別再從孤立名詞（蘋果、桌子）開始背！印尼語沒有動詞時態變位、無聲調，先花 1–2 天把這 <strong>50 個功能骨架詞（鋼筋）</strong> 與 <strong>20 個高頻動詞</strong> 練成條件反射，就能立刻聽懂並組織 90% 的真實生活與閱讀句子。</p>
            </div>
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
              <button type="button" class="ultra-btn accent" data-jump-view="reading-view">下一步：平行閱讀 →</button>
              <a href="quest/#learn" class="ultra-btn success">🎮 去 Quest 闖關</a>
            </div>
          </div>
          <div class="ultra-subtabs" role="tablist">
            ${tabs.map(t => `
              <button type="button" role="tab" aria-selected="${ui.skTab === t.id}" class="ultra-subtab-btn ${ui.skTab === t.id ? 'active' : ''}" data-sk-tab="${t.id}">
                ${t.label}
              </button>
            `).join('')}
          </div>
        </div>
        ${body}
      </div>
    `;
  }

  function renderAhaExperiment() {
    const demo = data.fiveNounDemo;
    const layer = demo.layers[ui.ahaLayer] || demo.layers[0];
    return `
      <div class="ultra-card">
        <h3>🧪 5 名詞頓悟實驗：為什麼先學「骨架小詞」比背千個名詞快 10 倍？</h3>
        <p class="ultra-card-sub">假設你現在<strong>只認識這 5 個最基本的印尼語名詞</strong>（點擊可發音），完全不背任何新名詞——依序點擊下方骨架層，親眼見證語言如何瞬間核裂變！</p>
        <div class="aha-nouns-row">
          ${demo.nouns.map(n => `
            <button type="button" class="aha-noun-chip" data-ultra-say="${esc(n.id)}">
              🔊 <strong>${esc(n.id)}</strong>（${esc(n.zh)}）
            </button>
          `).join('')}
        </div>

        <div class="aha-layer-bar">
          ${demo.layers.map((l, idx) => `
            <button type="button" class="aha-layer-btn ${ui.ahaLayer === idx ? 'active' : ''}" data-aha-layer="${idx}">
              階段 ${idx}：${idx === 0 ? '只有磚塊' : idx === 1 ? '+人稱動詞' : idx === 2 ? '+時間否定' : idx === 3 ? '+邏輯連接' : '🔥 完整長句'}
            </button>
          `).join('')}
        </div>

        <div class="aha-output-box">
          <div>
            <span class="ultra-pill success">${esc(layer.badge)}</span>
            <p style="margin:0.45rem 0 0;color:var(--text-muted);font-size:0.9rem;">${esc(layer.desc)}</p>
          </div>
          ${layer.sentences.map(s => `
            <div class="aha-sentence-row">
              <div>
                <div class="aha-sentence-id">${ui.ahaLayer > 0 ? highlightSkeletonTokens(s.id) : esc(s.id)}</div>
                <div class="aha-sentence-zh">${esc(s.zh)}</div>
              </div>
              <div style="display:flex;gap:0.4rem;flex-shrink:0;">
                <button type="button" class="ultra-btn" data-ultra-say="${esc(s.id)}" title="標準發音">🔊 朗讀</button>
                <button type="button" class="ultra-btn" data-ultra-slow="${esc(s.id)}" title="0.7x 慢速跟讀">🐢 慢速</button>
              </div>
            </div>
          `).join('')}
        </div>

        <div style="margin-top:1rem;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.6rem;">
          <small style="color:var(--text-muted);">💡 藍底加線即為「50 高頻骨架路標」——大腦就是靠這些小詞在 0.5 秒內破譯陌生語言結構！</small>
          <button type="button" class="ultra-btn primary" data-sk-tab="skeleton50">立即開始立起 50 骨架詞 →</button>
        </div>
      </div>
    `;
  }

  function renderForwardTesting() {
    const fts = data.fourEngine?.forwardTests || [];
    return `
      <div class="ultra-card">
        <h3>🔮 學前預測測試（Forward-Testing · Karpicke & Blunt 合意困難機制）</h3>
        <p class="ultra-card-sub">認知科學證實：<strong>在看文法講義「之前」先大膽猜測句法結構</strong>（即使猜錯），大腦對後續規則的記憶留存率比直接看教學高出近兩倍！請憑直覺先猜這 5 道印尼語核心謎題：</p>
        ${fts.map((ft, idx) => {
          const picked = state.forwardTested[ft.id];
          return `
            <div class="guess-card">
              <span class="ultra-pill purple">預測第 ${idx + 1} 題 · ${esc(ft.topic)}</span>
              <p style="margin:0.5rem 0 0.45rem;font-weight:800;color:var(--text-main);">${esc(ft.question)}</p>
              <div class="guess-options">
                ${ft.options.map(opt => {
                  let cls = '';
                  if (picked) {
                    if (opt === ft.answer) cls = 'correct';
                    else if (opt === picked) cls = 'wrong';
                  }
                  return `
                    <button type="button" class="ultra-choice-btn ${cls}" data-ft-id="${ft.id}" data-ft-opt="${esc(opt)}" data-ft-ans="${esc(ft.answer)}">
                      ${esc(opt)}
                    </button>
                  `;
                }).join('')}
              </div>
              ${picked ? `<p style="margin:0.6rem 0 0;font-size:0.86rem;color:var(--success);font-weight:700;">${picked === ft.answer ? '✅ 直覺超準！' : '💡 預測校準（犯錯讓記憶更深！）：'} ${esc(ft.insight)}</p>` : ''}
            </div>
          `;
        }).join('')}
        <div style="margin-top:1rem;display:flex;justify-content:flex-end;">
          <button type="button" class="ultra-btn primary" data-sk-tab="skeleton50">預測暖身完畢 → 進入 50 高頻骨架詞 →</button>
        </div>
      </div>
    `;
  }

  function renderFerrissDozen() {
    const list = data.nineSource?.deconstructionDozen || [];
    const doneCount = (state.ferrissMastered || []).length;
    return `
      <div class="ultra-card">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:0.65rem;margin-bottom:0.85rem;">
          <div style="max-width:680px;">
            <span class="ultra-pill warning">🔬 三重骨架第 1 層 · Tim Ferriss「12 句碰撞假人解構法 (Deconstruction Dozen)」</span>
            <h3 style="margin-top:0.4rem;">只用「蘋果 (apel)」與「布迪 (Budi)」，1 天逆向解剖印尼語 7 大語法支柱！</h3>
            <p class="ultra-card-sub" style="margin:0;">
              <strong>⚖️ 衝突協調邊界（解剖用顯微鏡，輸出忘掉直譯）：</strong>第 1 天開啟「字對字連字號直譯」是為了親眼看清中印結構斷層（零 be 動詞、無「把」字句、所有格後置、數量詞免重疊）而徹底對中式直譯死心；掌握後請一鍵切換至「直接語感模式」與「職場高階替換」！
            </p>
          </div>
          <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
            <button type="button" class="ultra-btn ${ui.ferrissShowXray ? 'primary' : ''}" data-act="toggle-ferriss-xray">
              ${ui.ferrissShowXray ? '🔬 字對字顯微鏡：開啟中（Day 1 解剖）' : '🧠 直接語感模式：已切斷直譯（Week 3+）'}
            </button>
            <button type="button" class="ultra-btn ${ui.ferrissShowUpgrade ? 'accent' : ''}" data-act="toggle-ferriss-upgrade">
              ${ui.ferrissShowUpgrade ? '💼 隱藏職場升級句' : '💼 顯示職場高階替換'}
            </button>
          </div>
        </div>

        <div class="skeleton-grid">
          ${list.map(item => {
            const mastered = state.ferrissMastered.includes(item.no);
            return `
              <article class="skeleton-card ${mastered ? 'mastered' : ''}">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;">
                  <span class="ultra-pill purple">#${item.no} · ${esc(item.pillar)}</span>
                  <button type="button" class="ultra-btn" data-ultra-say="${esc(item.id.split(' (')[0])}">🔊</button>
                </div>
                <div style="font-size:1.12rem;font-weight:900;color:var(--primary);margin-top:0.2rem;">${esc(item.id)}</div>
                <div style="font-size:0.84rem;font-weight:700;color:var(--accent);">🗣️ 口語：${esc(item.santai)} ｜ <small style="color:var(--text-muted);">原句: ${esc(item.engRef)}</small></div>
                ${ui.ferrissShowXray ? `
                  <div class="skeleton-reflex">🔬 <strong>字對字對齊：</strong>${esc(item.wordByWord)}</div>
                  <div class="skeleton-trap">⚡ ${esc(item.trap)}</div>
                ` : ''}
                ${ui.ferrissShowUpgrade ? `
                  <div class="skeleton-example" data-ultra-say="${esc(item.workplaceUpgrade.id)}" title="點擊朗讀職場高階替換句">
                    <strong>💼 職場同構替換：🔊 ${esc(item.workplaceUpgrade.id)}</strong>
                    <small>${esc(item.workplaceUpgrade.zh)}</small>
                  </div>
                ` : ''}
                <div class="skeleton-actions">
                  <button type="button" class="ultra-btn ${mastered ? 'success' : ''}" data-toggle-ferriss="${item.no}">
                    ${mastered ? '✓ 已看透此結構' : '標記已解剖掌握'}
                  </button>
                  <button type="button" class="ultra-btn" data-ferriss-to-ai="${item.no - 1}">🤖 送入 AI 替換陪練</button>
                </div>
              </article>
            `;
          }).join('')}
        </div>
        <div style="margin-top:1rem;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;">
          <span class="ultra-pill success">已解剖掌握 ${doneCount} / 12 條印尼語底層 DNA</span>
          <button type="button" class="ultra-btn primary" data-sk-tab="statefirst">下一步：三重骨架第 3 層「狀態句優先 A=B」→</button>
        </div>
      </div>
    `;
  }

  function renderStateSentenceFirst() {
    const lab = data.nineSource?.stateSentenceLab;
    if (!lab) return '';
    return `
      <div class="ultra-card">
        <span class="ultra-pill success">⚖️ 清野孝彌鐵則一：1 天內學完印尼語極簡核心文法（切忌把文法讀到把熱情讀死！）</span>
        <h3 style="margin-top:0.4rem;">踢足球只需知道不能用手：印尼語上場實戰僅需這 4 條鐵則</h3>
        <div class="fe-dual-list" style="margin-bottom:1.1rem;">
          ${lab.oneDayRules.map(r => `
            <div class="fe-prune-panel emphasize">
              <strong style="color:var(--text-main);">${esc(r.title)}</strong>
              <p style="margin:0.35rem 0;font-size:0.86rem;color:var(--success);font-weight:700;">✅ 保留上場：${esc(r.keep)}</p>
              <small style="color:var(--text-muted);">✂️ ${esc(r.cut)}</small>
            </div>
          `).join('')}
        </div>

        <hr style="border:none;border-top:1px solid var(--border-color);margin:1rem 0;" />
        <span class="ultra-pill purple">🧠 三重骨架第 3 層 · 狀態句優先策略 (A = B) × 10 歲精神年齡降維</span>
        <h3 style="margin-top:0.4rem;">開口不卡頓神技：把複雜動作句降維成「零 be 動詞狀態句（A ＝ B）」！</h3>
        <p class="ultra-card-sub">清野孝彌指出：初學者開口當機，是因為想用「幼兒園詞彙講出 30 歲大人的複雜動作句」！印尼語連英文的 am/is/are 都不用寫，只要把念頭轉成<strong>「主題 A ＋ 狀態形容詞 B」</strong>，第 1 天就能流暢表達立場：</p>

        ${lab.conversions.map(c => `
          <div class="guess-card">
            <div style="font-size:0.84rem;color:var(--text-muted);">${esc(c.complexZh)}</div>
            <div style="font-size:0.9rem;font-weight:800;color:var(--purple);margin:0.3rem 0;">⤵️ ${esc(c.mentalAgeZh)}</div>
            <div class="aha-sentence-row">
              <div>
                <div class="aha-sentence-id">${highlightSkeletonTokens(c.stateId)}</div>
                <div class="aha-sentence-zh">💡 ${esc(c.actionCompare)}</div>
              </div>
              <div style="display:flex;gap:0.35rem;">
                <button type="button" class="ultra-btn primary" data-ultra-say="${esc(c.stateId)}">🔊 朗讀</button>
                <button type="button" class="ultra-btn" data-add-srs="st:${esc(c.stateId)}" data-srs-front="${esc(c.mentalAgeZh)}" data-srs-back="${esc(c.stateId)}" data-srs-note="${esc(c.actionCompare)}">+ SRS</button>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderMilleFeuille9s() {
    const deck = data.nineSource?.milleFeuilleDeck || [];
    if (!deck.length) return '';
    const cur = deck[ui.milleIdx % deck.length] || deck[0];
    const stepPhase = ui.milleSec < 2 ? 1 : ui.milleSec < 4 ? 2 : ui.milleSec < 6 ? 3 : 4;

    if (ui.milleQuizMode) {
      const qCard = deck[ui.milleQuizIdx % deck.length] || deck[0];
      const correctText = ui.milleMonoMode ? qCard.monoId : qCard.zh;
      const distractors = deck
        .filter(d => d.id !== qCard.id)
        .slice(0, 8)
        .sort((a, b) => a.id.localeCompare(b.id))
        .slice(0, 3)
        .map(d => ui.milleMonoMode ? d.monoId : d.zh);
      const opts = [correctText, ...distractors].sort((a, b) => a.localeCompare(b));

      return `
        <div class="ultra-card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.75rem;">
            <span class="ultra-pill warning">⚡ 清野孝彌「1 秒內想起詞義」閃電提取檢核（270 WPM 閱讀提速門檻）</span>
            <div style="display:flex;gap:0.4rem;">
              <button type="button" class="ultra-btn ${ui.milleMonoMode ? 'accent' : ''}" data-act="toggle-mille-mono">
                ${ui.milleMonoMode ? '🇮🇩 單語印尼文釋義測驗中' : '🇹🇼 切換印尼文單語字典測驗'}
              </button>
              <button type="button" class="ultra-btn" data-act="exit-mille-quiz">返回 9 秒千層派刷詞</button>
            </div>
          </div>
          <p class="ultra-card-sub">若母語者認字需 0.2 秒、初學者需 1 秒以上，讀長文會慢 5 倍！請在看到詞組瞬間<strong>「1 秒內」</strong>反射點選正確含義（已達標 1 秒提取：<strong>${state.oneSecWords.length} / ${deck.length}</strong> 詞）：</p>
          <div class="srs-card-box">
            <div style="font-size:1.8rem;font-weight:900;color:var(--primary);margin-bottom:0.85rem;">${esc(qCard.word)}</div>
            <div class="guess-options" style="flex-direction:column;max-width:540px;margin:0 auto;">
              ${opts.map(opt => `
                <button type="button" class="ultra-choice-btn" data-mille-qpick="${esc(opt)}">
                  <strong>${esc(opt)}</strong>
                </button>
              `).join('')}
            </div>
            ${ui.milleQuizMsg ? `<p style="margin:0.75rem 0 0;font-weight:800;color:var(--primary);">${esc(ui.milleQuizMsg)}</p>` : ''}
          </div>
        </div>
      `;
    }

    return `
      <div class="ultra-card">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:0.6rem;margin-bottom:0.85rem;">
          <div style="max-width:650px;">
            <span class="ultra-pill accent">🍰 清野孝彌鐵則五 · 9 秒千層派記憶法（一對一高頻語塊 × 單語字典切換）</span>
            <h3 style="margin-top:0.4rem;">不查、不停、不糾結！每詞 9 秒四步極速滲透（目前已刷第 ${state.milleLayers} / 10 層千層派）</h3>
            <p class="ultra-card-sub" style="margin:0;">每個詞僅花 9 秒走完「①看拼字 → ②模仿發音 → ③對上一對一意思 → ④掃過例句」自動跳下一張！連續刷滿 10 層，記憶如千層派般從「好像看過」進化為「0.5 秒直接懂」：</p>
          </div>
          <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
            <button type="button" class="ultra-btn ${ui.milleMonoMode ? 'accent' : ''}" data-act="toggle-mille-mono">
              ${ui.milleMonoMode ? '🇮🇩 單語字典模式 (Kamus ID)' : '🇮🇩 切換單語印尼文解釋'}
            </button>
            <button type="button" class="ultra-btn warning" data-act="start-mille-quiz">⚡ 測驗「1 秒內提取」(${state.oneSecWords.length}/${deck.length})</button>
          </div>
        </div>

        <div class="reading-protocol-bar">
          <div class="protocol-step ${stepPhase === 1 ? 'active' : stepPhase > 1 ? 'done' : ''}">0–2s ① 看清拼字音節</div>
          <div class="protocol-step ${stepPhase === 2 ? 'active' : stepPhase > 2 ? 'done' : ''}">2–4s ② 模仿開口發音</div>
          <div class="protocol-step ${stepPhase === 3 ? 'active' : stepPhase > 3 ? 'done' : ''}">4–6s ③ 對上一對一詞義</div>
          <div class="protocol-step ${stepPhase === 4 ? 'active' : ''}">6–9s ④ 掃過真實例句</div>
        </div>

        <div class="srs-card-box">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.4rem;margin-bottom:0.5rem;">
            <span class="ultra-pill purple">${esc(cur.type)} · 第 ${(ui.milleIdx % deck.length) + 1} / ${deck.length} 詞</span>
            <span class="ultra-pill ${ui.milleRunning ? 'warning' : ''}" id="fe-mille-clock">⏱️ 本卡計時：${ui.milleSec} / 9 秒</span>
          </div>
          <div style="font-size:1.9rem;font-weight:900;color:var(--primary);">${esc(cur.word)}</div>
          <div style="font-size:0.9rem;color:var(--text-muted);margin-bottom:0.65rem;">音節：${esc(cur.syl)}</div>

          <div style="padding:0.75rem 1rem;background:var(--surface);border:1.5px solid var(--border-color);border-radius:10px;max-width:560px;margin:0 auto 0.75rem;">
            ${ui.milleMonoMode
              ? `<div style="font-size:1.05rem;font-weight:800;color:var(--accent);">🇮🇩 Kamus ID：${esc(cur.monoId)}</div><small style="color:var(--text-muted);">（用簡單印尼語直接理解新詞＝外語獨立思考里程碑！）</small>`
              : `<div style="font-size:1.15rem;font-weight:900;color:var(--text-main);">🎯 一對一核心義：${esc(cur.zh)}</div><small style="color:var(--text-muted);">🇮🇩 單語解釋預覽：${esc(cur.monoId)}</small>`
            }
          </div>

          <div style="font-size:0.98rem;font-weight:800;color:var(--text-main);">${highlightSkeletonTokens(cur.exId)}</div>
          <div style="font-size:0.86rem;color:var(--text-muted);margin-bottom:0.9rem;">${esc(cur.exZh)}</div>

          <div style="display:flex;justify-content:center;gap:0.55rem;flex-wrap:wrap;">
            <button type="button" class="ultra-btn primary" data-act="mille-toggle">
              ${ui.milleRunning ? '⏸️ 暫停 9 秒極速流' : '▶️ 啟動 9 秒千層派自動極速流'}
            </button>
            <button type="button" class="ultra-btn" data-ultra-say="${esc(cur.word + '. ' + cur.exId)}">🔊 發音</button>
            <button type="button" class="ultra-btn" data-act="mille-next">下一張 (不糾結秒過) →</button>
          </div>
        </div>
      </div>
    `;
  }

  function renderChunkWorkbench() {
    const wbData = data.fourEngine?.chunkWorkbench;
    if (!wbData) return '';
    const liveWords = getWorkbenchLiveWords();
    const built = composeWorkbenchSentence(ui.wbRegister);
    const selectedStarter = wbData.starters[ui.wb.starter] || wbData.starters[0];

    const slotGroups = [
      { key: 'starter', label: '1. 黃金起手式語塊 (Golden Starter)', items: wbData.starters.map(s => ({ label: ui.wbRegister === 'santai' ? s.santai : s.baku, sub: s.zh })) },
      ...(selectedStarter.isNounFollower ? [] : [
        { key: 'subject', label: '2. 人物主詞 (骨架組 1)', items: wbData.subjects.map(s => ({ label: s.id, sub: s.zh })) },
        { key: 'aspect', label: '3. 體貌與情態骨架 (骨架組 2)', items: wbData.aspects.map(s => ({ label: s.id, sub: s.zh })) },
        { key: 'action', label: '4. 核心動詞組', items: wbData.actions.map(s => ({ label: s.id, sub: s.zh })) }
      ]),
      { key: 'liveWord', label: `5. 真實場景／報紙 3+ 匯入活詞槽（共 ${liveWords.length} 組）`, items: liveWords.map(w => ({ label: w.word, sub: `${w.zh}${w.source?.includes('報紙') ? ' 🔥' : ''}` })) },
      { key: 'connector', label: '6. 因果／假設／轉折／目的骨架 (骨架組 3)', items: wbData.connectors.map(c => ({ label: c.id.split(' ')[0] + '...', sub: c.zh })) }
    ];

    return `
      <div class="ultra-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.6rem;margin-bottom:0.6rem;">
          <div>
            <h3>🛠️ 黃金起手式 × 50 骨架「語塊替換裂變工作台」</h3>
            <p class="ultra-card-sub" style="margin:0;">鎖定 1 個母語者固定起手式，僅替換時間體貌、報紙 3+ 活詞與邏輯連詞（karena / kalau / tapi / supaya），1 分鐘裂變出數百句合乎語法的真實觀點！</p>
          </div>
          <div style="display:flex;gap:0.4rem;">
            <button type="button" class="ultra-btn ${ui.wbRegister === 'baku' ? 'primary' : ''}" data-wb-reg="baku">📖 標準書面 (Baku)</button>
            <button type="button" class="ultra-btn ${ui.wbRegister === 'santai' ? 'accent' : ''}" data-wb-reg="santai">🗣️ 日常口語 (Santai)</button>
          </div>
        </div>

        <div class="sandbox-slots-grid">
          ${slotGroups.map(sg => `
            <div class="sandbox-slot-box">
              <span class="sandbox-slot-label">${esc(sg.label)}</span>
              <div class="sandbox-chip-wrap">
                ${sg.items.map((it, idx) => `
                  <button type="button" class="sandbox-chip ${ui.wb[sg.key] === idx ? 'active' : ''}" data-wb-slot="${sg.key}" data-wb-idx="${idx}">
                    ${esc(it.label)} <small style="opacity:0.8;">${esc(it.sub)}</small>
                  </button>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>

        <div class="sandbox-live-stage">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.4rem;">
            <span class="ultra-pill success">✨ 即時語塊裂變產出（${ui.wbRegister === 'santai' ? 'Santai 雅加達日常口語' : 'Baku 標準書面與新聞語體'}）</span>
            <button type="button" class="ultra-btn" data-jump-view="reading-view" data-act="go-news-harvest">📰 去報紙閱讀器獵捕更多 3+ 活詞 →</button>
          </div>
          <div style="font-size:1.22rem;font-weight:900;color:var(--text-main);margin:0.6rem 0 0.25rem;line-height:1.55;">
            ${highlightSkeletonTokens(built.id)}
          </div>
          <div style="font-size:0.92rem;color:var(--text-muted);margin-bottom:0.35rem;">${esc(built.zh)}</div>
          <div style="font-size:0.82rem;color:var(--accent);margin-bottom:0.85rem;">
            🔄 雙語體對照：${esc(ui.wbRegister === 'santai' ? `標準 Baku：${built.baku}` : `日常 Santai：${built.santai}`)}
          </div>
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
            <button type="button" class="ultra-btn primary" data-ultra-say="${esc(built.id)}">🔊 朗讀裂變長句</button>
            <button type="button" class="ultra-btn" data-ultra-slow="${esc(built.id)}">🐢 0.7x 慢速跟讀</button>
            <button type="button" class="ultra-btn accent" data-act="wb-random">🎲 隨機裂變一組</button>
            <button type="button" class="ultra-btn success" data-act="wb-save">💾 存入個人語塊資產 ＆ SRS (+15 XP)</button>
          </div>
        </div>
      </div>
    `;
  }

  function renderFissionSpeed60() {
    const deck = data.fourEngine?.fissionSpeedDeck || [];
    const gj = window.IndoGameJuice;
    const best = gj?.getProfile?.()?.fissionBestScore || 0;

    if (!ui.speedRunning && !ui.speedSummary) {
      const bracket = gj?.getFissionBracket?.(best) || { percentile: '鄰近熱身進步區間', peers: [] };
      return `
        <div class="ultra-card">
          <div class="fe-speed-arena">
            <span class="ultra-pill warning">⚡ 競技者自願開啟 · 遵循紅線三（零懲罰黑帽，完賽導回白帽掌控感）</span>
            <h3 style="margin-top:0.5rem;">⏱️ 60 秒骨架詞裂變極速對決（促成程序化肌肉反射）</h3>
            <p class="ultra-card-sub">在 60 秒倒數內連續完成高頻骨架詞（belum / bukan / walaupun / sambil / supaya / setengah / D-M 詞序）閃電裂變！系統僅顯示<strong>鄰近區間與前 10% 段位</strong>，絕不展示打擊自信的百萬人絕望總榜。</p>
            <div style="display:flex;gap:0.65rem;align-items:center;flex-wrap:wrap;margin-bottom:1rem;">
              <button type="button" class="ultra-btn primary" data-act="start-speed60">🔥 我自願開啟 60 秒極速挑戰！</button>
              <span class="ultra-pill accent">🏆 個人最佳紀錄：${best} 題／60秒（${esc(bracket.percentile)}）</span>
            </div>
            ${bracket.peers.map((p, i) => `
              <div class="cohort-row ${p.isMe ? 'me' : ''}">
                <span>#${i + 1} ${p.icon} ${esc(p.name)}</span>
                <span>⚡ ${p.score} 題 / 60s</span>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    if (ui.speedSummary) {
      const br = ui.speedSummary.bracket;
      return `
        <div class="ultra-card">
          <div class="fe-speed-arena" style="text-align:center;">
            <div style="font-size:2.4rem;">⚡</div>
            <h3 style="justify-content:center;">60 秒極速裂變完賽：本局答對 ${ui.speedSummary.score} 題！</h3>
            <p class="ultra-card-sub">🌟 <strong>白帽意義肯定：</strong>你剛才在無思考延遲下直接反射了 ${ui.speedSummary.score} 組印尼語核心句法鋼筋，這正是真實對話不當機的程序化記憶！目前段位：<strong>${esc(br.percentile)}</strong></p>
            <div style="max-width:460px;margin:0 auto 1rem;text-align:left;">
              ${br.peers.map((p, i) => `
                <div class="cohort-row ${p.isMe ? 'me' : ''}">
                  <span>#${i + 1} ${p.icon} ${esc(p.name)}</span>
                  <span>⚡ ${p.score} 題 / 60s</span>
                </div>
              `).join('')}
            </div>
            <div style="display:flex;gap:0.6rem;justify-content:center;flex-wrap:wrap;">
              <button type="button" class="ultra-btn primary" data-act="start-speed60">🔄 再挑戰一局 60 秒</button>
              <button type="button" class="ultra-btn" data-act="reset-speed60">返回排行榜大廳</button>
            </div>
          </div>
        </div>
      `;
    }

    const cur = ui.speedDeck[ui.speedIdx % ui.speedDeck.length] || deck[0];
    return `
      <div class="ultra-card">
        <div class="fe-speed-arena">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.8rem;">
            <span class="ultra-pill warning" id="fe-speed-clock">⏱️ 剩餘 ${ui.speedRemaining} 秒</span>
            <span class="ultra-pill success">🔥 本局連破：${ui.speedScore} 題</span>
            <button type="button" class="ultra-btn" data-act="stop-speed60">提前結算</button>
          </div>
          <h4 style="font-size:1.08rem;line-height:1.6;white-space:pre-line;margin:0 0 0.85rem;">${esc(cur.q)}</h4>
          <div class="guess-options" style="flex-direction:column;">
            ${cur.opts.map(opt => `
              <button type="button" class="ultra-choice-btn" data-speed-pick="${esc(opt)}" data-speed-ans="${esc(cur.ans)}">
                <strong>${esc(opt)}</strong>
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function renderSkeleton50() {
    const groups = data.skeletonGroups;
    const activeGroup = groups.find(g => g.id === ui.skGroup) || groups[0];
    return `
      <div class="ultra-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.6rem;margin-bottom:0.8rem;">
          <div>
            <h3>🦴 50 高頻功能骨架詞 · 五大功能組</h3>
            <p class="ultra-card-sub" style="margin-bottom:0;">${esc(activeGroup.mission)} <strong>訓練重點：</strong>${esc(activeGroup.reflexTip)}</p>
          </div>
          <button type="button" class="ultra-btn primary" data-sk-tab="reflex">⚡ 測驗我的條件反射</button>
        </div>

        <div class="ultra-subtabs" style="margin-top:0;margin-bottom:1rem;">
          ${groups.map(g => {
            const doneInGrp = g.words.filter(w => state.masteredSkeleton.includes(w.id)).length;
            return `
              <button type="button" class="ultra-subtab-btn ${g.id === activeGroup.id ? 'active' : ''}" data-sk-group="${g.id}">
                ${g.icon} ${esc(g.title)} (${doneInGrp}/${g.words.length})
              </button>
            `;
          }).join('')}
        </div>

        <div class="skeleton-grid">
          ${activeGroup.words.map(w => {
            const mastered = state.masteredSkeleton.includes(w.id);
            const inSrs = !!state.srs[`sk:${w.id}`];
            const registerLine = [
              w.baku ? `書面: ${w.baku}` : '',
              w.santai && w.santai !== w.word ? `口語: ${w.santai}` : ''
            ].filter(Boolean).join(' · ');

            return `
              <article class="skeleton-card ${mastered ? 'mastered' : ''}">
                <div class="skeleton-card-head">
                  <div>
                    <span class="skeleton-word">${esc(w.word)}</span>
                    <span class="skeleton-syl">${esc(w.syllables)}</span>
                    ${registerLine ? `<div><span class="skeleton-register-tag">${esc(registerLine)}</span></div>` : ''}
                  </div>
                  <div style="display:flex;gap:0.3rem;">
                    <button type="button" class="ultra-btn" data-ultra-say="${esc(w.word.replace(/^-/, ''))}" title="標準發音">🔊</button>
                    <button type="button" class="ultra-btn" data-ultra-slow="${esc(w.word.replace(/^-/, ''))}" title="慢速發音">🐢</button>
                  </div>
                </div>
                <div class="skeleton-zh">${esc(w.zh)}</div>
                <div class="skeleton-reflex">⚡ <strong>條件反射：</strong>${esc(w.reflex)}</div>
                <div class="skeleton-example" data-ultra-say="${esc(w.exId)}" title="點擊朗讀例句">
                  <strong>🔊 ${esc(w.exId)}</strong>
                  <small>${esc(w.exZh)}</small>
                </div>
                <div class="skeleton-trap">⚠️ ${esc(w.trap)}</div>
                <div class="skeleton-actions">
                  <button type="button" class="ultra-btn ${mastered ? 'success' : ''}" data-toggle-sk="${w.id}">
                    ${mastered ? '✓ 已自動化反射' : '標記已反射'}
                  </button>
                  <button type="button" class="ultra-btn" data-add-srs="sk:${w.id}" data-srs-front="${esc(w.word)}" data-srs-back="${esc(w.zh + '｜' + w.exId)}" data-srs-note="${esc(w.reflex)}" ${inSrs ? 'disabled' : ''}>
                    ${inSrs ? '✓ 已在 SRS' : '+ 加入 SRS'}
                  </button>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  function renderReflexDrill() {
    if (!ui.reflexPool.length) ui.reflexPool = buildReflexPool();
    const cur = ui.reflexPool[ui.reflexIdx];
    if (!cur) {
      return `
        <div class="ultra-card" style="text-align:center;">
          <h3>🎉 條件反射閃電抽測完成！</h3>
          <p class="ultra-card-sub">持續把這 50 個骨架詞從「要想一下」練成「騎腳踏車般的肌肉反射（程序化記憶）」！</p>
          <button type="button" class="ultra-btn primary" data-act="restart-reflex">🔄 再抽 10 題強化反射</button>
        </div>
      `;
    }
    const allWords = data.skeletonGroups.flatMap(g => g.words);
    if (!cur._opts) {
      const distractors = allWords.filter(x => x.id !== cur.id).sort(() => Math.random() - 0.5).slice(0, 3);
      cur._opts = [cur, ...distractors].sort(() => Math.random() - 0.5);
    }

    return `
      <div class="ultra-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;">
          <span class="ultra-pill accent">⚡ 條件反射抽測 · 第 ${ui.reflexIdx + 1} / ${ui.reflexPool.length} 題</span>
          <span class="ultra-pill">${esc(cur.groupTitle)}</span>
        </div>
        <h3 style="margin-top:0.85rem;">你想表達：「${esc(cur.zh)}」——該立刻反射哪個骨架詞？</h3>
        <p class="ultra-card-sub">提示語境：${esc(cur.exZh)}</p>
        <div class="guess-options" style="flex-direction:column;">
          ${cur._opts.map(opt => {
            let cls = '';
            if (ui.reflexFeedback) {
              if (opt.id === cur.id) cls = 'correct';
              else if (opt.id === ui.reflexFeedback.pickedId) cls = 'wrong';
            }
            return `
              <button type="button" class="ultra-choice-btn ${cls}" data-reflex-pick="${opt.id}" ${ui.reflexFeedback ? 'disabled' : ''}>
                <strong>${esc(opt.word)}</strong> ${opt.santai && opt.santai !== opt.word ? `<small>（口語: ${esc(opt.santai)}）</small>` : ''}
              </button>
            `;
          }).join('')}
        </div>
        ${ui.reflexFeedback ? `
          <div class="diagnosis-box">
            <strong>${ui.reflexFeedback.ok ? '✅ 反射正確！大聲唸兩遍鎖定肌肉記憶：' : '↻ 錯題立刻修復！請看清並大聲朗讀正解：'}</strong>
            <div class="aha-sentence-row">
              <div>
                <div class="aha-sentence-id">${esc(cur.exId)}</div>
                <div class="aha-sentence-zh">${esc(cur.exZh)} · ${esc(cur.reflex)}</div>
              </div>
              <button type="button" class="ultra-btn" data-ultra-say="${esc(cur.exId)}">🔊 朗讀</button>
            </div>
            <div>
              <button type="button" class="ultra-btn primary" data-act="next-reflex">下一題 →</button>
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderVerbs20Fission() {
    const verbs = data.coreVerbs20;
    const v = verbs.find(x => x.id === ui.verbId) || verbs[0];
    const practiced = state.fissionPracticed.includes(v.id);

    return `
      <div class="ultra-card">
        <h3>☢️ 20 個核心動詞 × 50 骨架「口語核裂變機」</h3>
        <p class="ultra-card-sub">不用背幾百個冷僻動詞！點選任一核心動詞，同時掌握<strong>日常口語原型（聽說）</strong>與<strong>標準詞綴形式（閱讀新聞小說）</strong>，再用 50 骨架詞一鍵裂變出 6 種實戰長句！</p>

        <div class="verb-selector-grid">
          ${verbs.map((item, idx) => `
            <button type="button" class="ultra-verb-pill ${item.id === v.id ? 'active' : ''}" data-pick-verb="${item.id}">
              ${idx + 1}. ${esc(item.root)}（${esc(item.zh.split('/')[0])}）${state.fissionPracticed.includes(item.id) ? ' ✓' : ''}
            </button>
          `).join('')}
        </div>

        <div class="fission-stage-box">
          <div class="fission-header">
            <div>
              <span class="ultra-pill purple">核心字根：${esc(v.root)}</span>
              <span class="ultra-pill accent">🗣️ 聽說口語：${esc(v.santai)}</span>
              <span class="ultra-pill success">📖 閱讀書面：${esc(v.baku)}</span>
              <h4 style="margin:0.5rem 0 0.2rem;font-size:1.18rem;color:var(--text-main);">極簡起點句：${esc(v.seed.id)} <small style="color:var(--text-muted);font-weight:600;">（${esc(v.seed.zh)}）</small></h4>
            </div>
            <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
              <button type="button" class="ultra-btn" data-ultra-say="${esc(v.seed.id)}">🔊 聽起點句</button>
              <button type="button" class="ultra-btn ${practiced ? 'success' : 'primary'}" data-mark-fission="${v.id}">
                ${practiced ? '✓ 本動詞已大聲裂變過' : '✓ 我已逐句大聲朗讀 2 遍'}
              </button>
            </div>
          </div>

          <div class="fission-list">
            ${v.fissions.map(f => `
              <div class="fission-item">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;">
                  <span class="fission-item-tag">${esc(f.tag)}</span>
                  <div style="display:flex;gap:0.3rem;">
                    <button type="button" class="ultra-btn" data-ultra-say="${esc(f.id)}" title="標準發音">🔊</button>
                    <button type="button" class="ultra-btn" data-ultra-slow="${esc(f.id)}" title="0.7x 慢速">🐢</button>
                  </div>
                </div>
                <div class="fission-item-id">${highlightSkeletonTokens(f.id)}</div>
                <div class="fission-item-zh">${esc(f.zh)}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function renderSentenceSandbox() {
    const built = composeSandboxSentence();
    const saved = window.IndoGameJuice?.getProfile?.()?.customSentences || [];
    const slotDefs = [
      { key: 'person', label: '1. 人物主詞 (骨架組1)' },
      { key: 'time', label: '2. 時間／體貌 (骨架組2)' },
      { key: 'action', label: '3. 核心動詞與生活場景' },
      { key: 'connector', label: '4. 邏輯連接擴展 (骨架組3)' }
    ];

    return `
      <div class="ultra-card">
        <h3>🧩 自由骨架造句沙盒（Octalysis CD3 創意授權 × CD4 專屬語句資產）</h3>
        <p class="ultra-card-sub">像玩樂高一樣自由排列骨架積木！即時合成 100% 自然的印尼語長句並大聲跟讀，還能收藏進你的<strong>專屬個人句庫 & SRS 抗遺忘卡片</strong>（創造 3 句解鎖「🧩 語境造句建築師」徽章）！</p>

        <div class="sandbox-slots-grid">
          ${slotDefs.map(sd => `
            <div class="sandbox-slot-box">
              <span class="sandbox-slot-label">${sd.label}</span>
              <div class="sandbox-chip-wrap">
                ${SANDBOX_SLOTS[sd.key].map((opt, idx) => `
                  <button type="button" class="sandbox-chip ${ui.sandbox[sd.key] === idx ? 'active' : ''}" data-sb-slot="${sd.key}" data-sb-idx="${idx}">
                    ${esc(opt.id || '無擴展')} <small style="opacity:0.78;">${esc(opt.zh)}</small>
                  </button>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>

        <div class="sandbox-live-stage">
          <span class="ultra-pill success">✨ 即時合成印尼語長句（點擊聽原音）</span>
          <div style="font-size:1.22rem;font-weight:900;color:var(--text-main);margin:0.55rem 0 0.25rem;line-height:1.5;">
            ${highlightSkeletonTokens(built.id)}
          </div>
          <div style="font-size:0.94rem;color:var(--text-muted);margin-bottom:0.85rem;">${esc(built.zh)}</div>
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
            <button type="button" class="ultra-btn primary" data-ultra-say="${esc(built.id)}">🔊 朗讀我的造句</button>
            <button type="button" class="ultra-btn" data-ultra-slow="${esc(built.id)}">🐢 0.7x 慢速跟讀</button>
            <button type="button" class="ultra-btn accent" data-act="sandbox-random">🎲 隨機靈感組合</button>
            <button type="button" class="ultra-btn success" data-act="sandbox-save">💾 收藏進我的語句資產 & SRS (+15 XP)</button>
          </div>
        </div>

        <div>
          <h4 style="margin:0 0 0.5rem;font-size:0.98rem;">🗂️ 我的自創專屬語句資產（已沉澱 ${saved.length} 句）</h4>
          ${saved.length ? saved.slice(0, 8).map(s => `
            <div class="aligned-sentence-row">
              <div>
                <div style="font-weight:800;color:var(--text-main);">${esc(s.id)}</div>
                <div style="font-size:0.84rem;color:var(--text-muted);">${esc(s.zh)}</div>
              </div>
              <button type="button" class="ultra-btn" data-ultra-say="${esc(s.id)}">🔊</button>
            </div>
          `).join('') : '<p style="font-size:0.86rem;color:var(--text-muted);margin:0;">試著組合一句貼近你生活的句子並點擊收藏，開始累積你的個人印尼語資產！</p>'}
        </div>
      </div>
    `;
  }

  function renderChunksLab() {
    const cats = ['全部', ...new Set(data.chunks.map(c => c.category))];
    const list = ui.chunkCat === '全部' ? data.chunks : data.chunks.filter(c => c.category === ui.chunkCat);

    return `
      <div class="ultra-card">
        <h3>🧱 黃金起手式 & 24 組高頻語塊（Chunks）系統</h3>
        <p class="ultra-card-sub">母語者從不逐字從零拼句子，而是直接調用「固定語塊」！先熟練每個起手式的<strong>閱讀書面 (Baku)</strong> 與<strong>日常口語 (Santai)</strong>，再點擊下方 3 種真實替換例句大聲跟讀。</p>

        <div class="ultra-subtabs" style="margin-top:0;margin-bottom:1rem;">
          ${cats.map(cat => `
            <button type="button" class="ultra-subtab-btn ${ui.chunkCat === cat ? 'active' : ''}" data-chunk-cat="${esc(cat)}">${esc(cat)}</button>
          `).join('')}
        </div>

        <div class="chunks-grid">
          ${list.map(ch => {
            const inSrs = !!state.srs[`ch:${ch.id}`];
            return `
              <article class="chunk-card">
                <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.4rem;">
                  <span class="ultra-pill accent">${esc(ch.category)}</span>
                  <button type="button" class="ultra-btn" data-add-srs="ch:${ch.id}" data-srs-front="${esc(ch.baku)}" data-srs-back="${esc(ch.zh + '｜口語: ' + ch.santai)}" data-srs-note="${esc(ch.usage)}" ${inSrs ? 'disabled' : ''}>
                    ${inSrs ? '✓ 已在 SRS' : '+ SRS'}
                  </button>
                </div>
                <div class="chunk-registers">
                  <div class="chunk-baku">📖 ${esc(ch.baku)}</div>
                  <div class="chunk-santai">🗣️ 口語：${esc(ch.santai)}</div>
                </div>
                <div style="font-weight:800;color:var(--text-main);font-size:0.95rem;">${esc(ch.zh)}</div>
                <p style="margin:0;font-size:0.82rem;color:var(--text-muted);line-height:1.5;">${esc(ch.usage)}</p>
                <div class="chunk-sub-list">
                  ${ch.subs.map(sub => `
                    <div class="chunk-sub-item" data-ultra-say="${esc(sub.id)}" title="點擊朗讀此替換句">
                      <div>
                        <div style="font-weight:700;color:var(--text-main);">${esc(sub.id)}</div>
                        <div style="font-size:0.8rem;color:var(--text-muted);">${esc(sub.zh)}</div>
                      </div>
                      <span>🔊</span>
                    </div>
                  `).join('')}
                </div>
              </article>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // VIEW 2: PARALLEL READING & GRADED INPUT LAB (#reading-view-root)
  // ==========================================================================
  function stopSceneCountdown() {
    if (ui.sceneTimer) {
      clearInterval(ui.sceneTimer);
      ui.sceneTimer = null;
    }
  }

  function startSceneCountdown() {
    stopSceneCountdown();
    ui.sceneCountdown = 30;
    ui.sceneTimer = setInterval(() => {
      ui.sceneCountdown--;
      const el = document.getElementById('parallel-scene-timer');
      if (el) el.textContent = ui.sceneCountdown > 0 ? `${ui.sceneCountdown} 秒` : '時間到！可進入猜詞';
      if (ui.sceneCountdown <= 0) stopSceneCountdown();
    }, 1000);
  }

  function renderReadingView() {
    const mount = document.getElementById('reading-view-root');
    if (!mount || !data) return;

    const modes = [
      { id: 'parallel', label: '📘 動作 A：雙語平行＆重疊朗讀 WPM' },
      { id: 'micro', label: '🌱 動作 B：降維微故事（語序本能化）' },
      { id: 'news', label: '📰 動作 C：報紙 3+ 活詞過濾器' },
      { id: 'soak', label: `🎧 動作 D：泡腦子六階調頻＆50%無字幕門檻 (S${state.soakStage}/6)` }
    ];

    let body = '';
    if (ui.readMode === 'parallel') body = renderParallelReader();
    else if (ui.readMode === 'micro') body = renderMicroStories();
    else if (ui.readMode === 'soak') body = renderBrainSoakingLab();
    else body = renderNewsFilter();

    mount.innerHTML = `
      <div class="ultra-wrap">
        <div class="ultra-hero-card">
          <div class="ultra-hero-top">
            <div>
              <span class="ultra-pill accent">📖 第 2 階段 · 可理解性輸入與閱讀提速引擎</span>
              <h2>雙語平行閱讀室 × 降維高重複微故事 × 報紙 3+ 高頻過濾器</h2>
              <p>複製丹尼爾·塔梅特 7 天解碼冰島語的三大真實輸入管線：<strong>先建立畫面 → 防查字典主動猜詞（合意困難）→ 剝開詞綴核對 → 大聲朗讀 2 遍</strong>，讓閱讀力與聽力節奏同步爆發！</p>
            </div>
            <button type="button" class="ultra-btn primary" data-jump-view="output-drill-view">下一步：三步防錯開口 →</button>
          </div>
          <div class="ultra-subtabs" role="tablist">
            ${modes.map(m => `
              <button type="button" role="tab" aria-selected="${ui.readMode === m.id}" class="ultra-subtab-btn ${ui.readMode === m.id ? 'active' : ''}" data-read-mode="${m.id}">
                ${m.label}
              </button>
            `).join('')}
          </div>
        </div>
        ${body}
      </div>
    `;
  }

  function renderParallelReader() {
    const stories = data.parallelStories;
    const story = stories.find(s => s.id === ui.parallelId) || stories[0];
    const para = story.paragraphs[ui.paraIdx] || story.paragraphs[0];
    const passKey = `${story.id}:${para.no}`;
    const readPasses = state.storiesReadAloud[passKey] || 0;

    const steps = [
      { n: 1, title: '步驟 1：先看 30 秒中文畫面' },
      { n: 2, title: '步驟 2：防查字典掃描猜詞' },
      { n: 3, title: '步驟 3：雙語核對＋詞綴解碼' },
      { n: 4, title: `步驟 4：大聲朗讀 2 遍 (${readPasses}/2)` }
    ];

    const indoBodyHtml = ui.showSkAnchors ? highlightSkeletonTokens(para.id) : esc(para.id);

    return `
      <div class="ultra-card">
        <div class="reading-story-picker">
          ${stories.map(s => `
            <button type="button" class="reading-story-btn ${s.id === story.id ? 'active' : ''}" data-pick-parallel="${s.id}">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.2rem;">
                <span style="font-size:1.25rem;">${s.icon}</span>
                ${s.isClassic ? '<span class="ultra-pill purple" style="font-size:0.68rem;">經典熟悉劇情</span>' : '<span class="ultra-pill" style="font-size:0.68rem;">當代實境</span>'}
              </div>
              <strong style="font-size:0.92rem;display:block;line-height:1.35;">${esc(s.title)}</strong>
              <small style="color:var(--text-muted);">${esc(s.level)}</small>
            </button>
          `).join('')}
        </div>

        <p class="ultra-card-sub">${esc(story.summary)}</p>

        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.85rem;">
          <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
            ${story.paragraphs.map((p, idx) => {
              const done = (state.storiesReadAloud[`${story.id}:${p.no}`] || 0) >= 2;
              return `
                <button type="button" class="ultra-btn ${idx === ui.paraIdx ? 'primary' : done ? 'success' : ''}" data-pick-para="${idx}">
                  第 ${p.no} 段 ${done ? '✓' : ''}
                </button>
              `;
            }).join('')}
          </div>
          <label style="font-size:0.84rem;font-weight:700;color:var(--text-muted);display:inline-flex;align-items:center;gap:0.35rem;cursor:pointer;">
            <input type="checkbox" id="toggle-sk-anchors" ${ui.showSkAnchors ? 'checked' : ''} />
            標示 50 骨架路標
          </label>
        </div>

        <div class="reading-protocol-bar">
          ${steps.map(st => `
            <button type="button" class="protocol-step ${ui.readStep === st.n ? 'active' : ui.readStep > st.n ? 'done' : ''}" data-read-step="${st.n}">
              ${st.title}
            </button>
          `).join('')}
        </div>

        <div class="parallel-columns">
          <!-- Left: Indonesian Original -->
          <div class="parallel-pane ${ui.readStep === 2 ? 'locked-tip' : ''}" ${ui.readStep === 2 ? 'data-no-indo-tip="1"' : ''}>
            <div class="parallel-pane-label">
              <span>🇮🇩 印尼語原文 · 第 ${para.no} 段</span>
              ${ui.readStep === 2 ? '<span class="ultra-pill warning">🔒 防查字典模式（即指即譯暫鎖）</span>' : '<span class="ultra-pill success">🔓 可用即指即譯查詞</span>'}
            </div>
            <div class="${ui.readStep === 1 ? 'parallel-blurred' : ''}">
              ${indoBodyHtml}
            </div>
            ${ui.readStep >= 2 ? `
              <div style="margin-top:0.85rem;display:flex;gap:0.45rem;flex-wrap:wrap;">
                <button type="button" class="ultra-btn" data-ultra-say="${esc(para.id)}">🔊 標準速朗讀全段</button>
                <button type="button" class="ultra-btn" data-ultra-slow="${esc(para.id)}">🐢 0.7x 慢速跟讀</button>
              </div>
            ` : ''}
          </div>

          <!-- Right: Chinese Context / Verification -->
          <div class="parallel-pane">
            <div class="parallel-pane-label">
              <span>🇹🇼 一一對應繁中譯文（建立清晰畫面）</span>
              ${ui.readStep === 1 ? `<span class="ultra-pill" id="parallel-scene-timer">${ui.sceneCountdown} 秒</span>` : ''}
            </div>
            <div class="${ui.readStep === 2 ? 'parallel-blurred' : ''}">
              ${esc(para.zh)}
            </div>
            ${ui.readStep === 1 ? `
              <div style="margin-top:0.9rem;display:flex;gap:0.5rem;flex-wrap:wrap;">
                <button type="button" class="ultra-btn" data-act="start-scene-timer">⏱️ 開始 30 秒讀畫面</button>
                <button type="button" class="ultra-btn primary" data-read-step="2">畫面清楚了，進入防查字典猜詞 →</button>
              </div>
            ` : ''}
            ${ui.readStep === 2 ? `
              <p style="margin-top:0.75rem;font-size:0.84rem;color:var(--warning);font-weight:700;">
                🧠 靠剛才的中文畫面＋左側藍色骨架路標掃描原文，完成下方語境猜詞後自動解鎖雙語核對！
              </p>
            ` : ''}
          </div>
        </div>

        ${ui.readStep === 2 ? `
          <div>
            <h4 style="margin:0.8rem 0 0.4rem;font-size:1rem;">🎯 主動語境猜詞（合意困難：先猜再驗證，記憶深度勝過查字典！）</h4>
            ${para.guessTargets.map((gt, gIdx) => {
              const gKey = `${story.id}:${para.no}:${gIdx}`;
              const picked = state.storiesGuessed[gKey];
              return `
                <div class="guess-card">
                  <div><span class="ultra-pill purple">猜詞目標：${esc(gt.phrase)}</span></div>
                  <p style="margin:0.45rem 0 0.35rem;font-weight:700;color:var(--text-main);">${esc(gt.question)}</p>
                  <div class="guess-options">
                    ${gt.options.map(opt => {
                      let cls = '';
                      if (picked) {
                        if (opt === gt.answer) cls = 'correct';
                        else if (opt === picked) cls = 'wrong';
                      }
                      return `
                        <button type="button" class="ultra-choice-btn ${cls}" data-guess-key="${gKey}" data-guess-opt="${esc(opt)}" data-guess-ans="${esc(gt.answer)}">
                          ${esc(opt)}
                        </button>
                      `;
                    }).join('')}
                  </div>
                  ${picked ? `<p style="margin:0.55rem 0 0;font-size:0.85rem;color:var(--success);font-weight:700;">${picked === gt.answer ? '✅ 猜對了！' : '💡 核對正解：' + esc(gt.answer) + ' · '}🧩 構詞拆解：${esc(gt.rootNote)}</p>` : ''}
                </div>
              `;
            }).join('')}
            <div style="margin-top:0.9rem;">
              <button type="button" class="ultra-btn primary" data-read-step="3">進入步驟 3：解鎖雙語逐句核對與詞綴拆解 →</button>
            </div>
          </div>
        ` : ''}

        ${ui.readStep >= 3 ? `
          <div style="margin-top:0.9rem;">
            <h4 style="margin:0 0 0.5rem;font-size:1rem;">🧩 本段核心詞綴（Imbuhan）閱讀解碼</h4>
            <div class="affix-chip-row">
              ${para.affixNotes.map(af => `
                <div class="affix-decode-chip">
                  <strong>${esc(af.form)}</strong> = ${esc(af.breakdown)}<br/>
                  <small style="color:var(--text-muted);">${esc(af.meaning)}</small>
                </div>
              `).join('')}
            </div>

            <h4 style="margin:1.1rem 0 0.55rem;font-size:1rem;">🔊 逐句對照＋大聲朗讀 2 遍（讓口腔肌肉記住語流節奏）</h4>
            ${para.sentences.map(s => `
              <div class="aligned-sentence-row">
                <div>
                  <div style="font-weight:800;color:var(--text-main);line-height:1.5;">${ui.showSkAnchors ? highlightSkeletonTokens(s.id) : esc(s.id)}</div>
                  <div style="font-size:0.86rem;color:var(--text-muted);margin-top:0.15rem;">${esc(s.zh)}</div>
                </div>
                <div style="display:flex;gap:0.35rem;flex-shrink:0;">
                  <button type="button" class="ultra-btn" data-ultra-say="${esc(s.id)}">🔊 1.0x</button>
                  <button type="button" class="ultra-btn" data-ultra-slow="${esc(s.id)}">🐢 0.7x</button>
                </div>
              </div>
            `).join('')}

            <div class="read-aloud-bar">
              <div>
                <strong>🗣️ 步驟 4：大聲朗讀兩遍 ＋ Kazuma「重疊練習（Overlapping）」（已完成 ${readPasses} / 2 遍）</strong>
                <div style="font-size:0.84rem;color:var(--text-muted);">重疊練習：按下「🎧 同步重疊跟讀」在音檔播放的<strong>同一秒同步開口跟著唸</strong>，將聽、說、讀三感官壓縮合一！</div>
              </div>
              <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
                <button type="button" class="ultra-btn accent" data-overlap-say="${esc(para.id)}" data-overlap-key="${passKey}">
                  🎧 啟動 Kazuma 同步重疊朗讀 ${state.overlapCompleted.includes(passKey) ? '✓' : ''}
                </button>
                <button type="button" class="ultra-btn success" data-read-aloud-pass="${passKey}">
                  ${readPasses >= 2 ? '🎉 本段已完成 2 遍朗讀 (+1)' : `✓ 完成第 ${readPasses + 1} 遍大聲朗讀`}
                </button>
                ${ui.paraIdx < story.paragraphs.length - 1 ? `
                  <button type="button" class="ultra-btn primary" data-pick-para="${ui.paraIdx + 1}">下一段（第 ${ui.paraIdx + 2} 段）→</button>
                ` : ''}
              </div>
            </div>

            <div class="fe-struggle-banner" style="margin-top:0.85rem;margin-bottom:0;">
              <div>
                <strong>⚡ 清野孝彌「閱讀速率 WPM 測速儀」（目標從 120 邁向 200–270 WPM · 最佳紀錄：${state.bestWpm || 0} WPM）</strong>
                <div style="font-size:0.81rem;color:var(--text-muted);">按下開始計時 → 不在腦內翻成中文字，直接順著印尼語原文抓意象讀完本段 → 按結束計算 WPM！</div>
                ${ui.wpmLastResult ? `<div style="margin-top:0.35rem;font-size:0.86rem;font-weight:900;color:var(--primary);">📊 本段實測：${ui.wpmLastResult.wpm} WPM（共 ${ui.wpmLastResult.words} 詞）· ${esc(ui.wpmLastResult.tier)}</div>` : ''}
              </div>
              <div>
                ${!ui.wpmRunning
                  ? `<button type="button" class="ultra-btn primary" data-act="wpm-start">⏱️ 開始本段 WPM 測速</button>`
                  : `<button type="button" class="ultra-btn warning" data-wpm-stop="${esc(para.id)}">⏹️ 我讀完了！結算 WPM</button>`
                }
              </div>
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderBrainSoakingLab() {
    const bs = data.nineSource?.brainSoaking;
    if (!bs) return '';
    const curStream = bs.soakStreams.find(s => s.id === ui.soakStreamId) || bs.soakStreams[0];
    const gateItem = bs.speechPassGates[ui.asrGateIdx % bs.speechPassGates.length] || bs.speechPassGates[0];
    const pauseItem = bs.threeSecPauseDeck[ui.pauseLoopIdx % bs.threeSecPauseDeck.length] || bs.threeSecPauseDeck[0];

    const mediaTotal = bs.mediaUnlockQuiz.length;
    const mediaCorrect = bs.mediaUnlockQuiz.filter((q, idx) => state.mediaQuizAnswers[idx] === q.ans).length;
    const mediaAnswered = Object.keys(state.mediaQuizAnswers || {}).length;
    const mediaPct = mediaAnswered > 0 ? Math.round((mediaCorrect / mediaTotal) * 100) : 0;

    return `
      <div class="ultra-card">
        <span class="ultra-pill accent">🎧 第 3 章 · 龍飛虎「泡腦子（Brain Soaking）」六階段聽覺過濾器 × 大腦盒子五感直連</span>
        <h3 style="margin-top:0.4rem;">徹底擺脫「外語聾子」：嚴禁看中文字幕，只聽旋律節奏＋想像五感畫面！</h3>
        <p class="ultra-card-sub">母語者看到火龍果是「五感意象 → 聲音」，低效學習者卻是「意象 → 中文字 → 翻譯成印尼文（雙重轉譯卡頓）」！選一段純印尼語音流閉眼浸泡，標記你目前達到的生理調頻階段：</p>

        <div class="fe-journey-stepper" style="grid-template-columns:repeat(auto-fit,minmax(165px,1fr));">
          ${bs.sixStages.map(st => `
            <button type="button" class="fe-journey-step ${state.soakStage === st.stage ? 'current' : ''}" style="text-align:left;cursor:pointer;" data-pick-soak-stage="${st.stage}">
              <div style="font-weight:900;color:var(--text-main);margin-bottom:0.2rem;">${esc(st.title)} ${state.soakStage >= st.stage ? '✓' : ''}</div>
              <div style="font-size:0.77rem;color:var(--text-muted);line-height:1.45;">${esc(st.desc)}</div>
            </button>
          `).join('')}
        </div>

        <div class="ultra-subtabs" style="margin-top:0.8rem;margin-bottom:0.8rem;">
          ${bs.soakStreams.map(s => `
            <button type="button" class="ultra-subtab-btn ${s.id === curStream.id ? 'active' : ''}" data-pick-soak-stream="${s.id}">
              ${esc(s.title.split('（')[0])}
            </button>
          `).join('')}
        </div>

        <div class="sandbox-live-stage">
          <div style="font-weight:800;color:var(--purple);font-size:0.9rem;margin-bottom:0.65rem;">${esc(curStream.imageryBox)}</div>
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
            <button type="button" class="ultra-btn primary" data-ultra-say="${esc(curStream.audioScript)}">🔊 閉眼純音頻泡腦子（1.0x 原生旋律）</button>
            <button type="button" class="ultra-btn" data-ultra-slow="${esc(curStream.audioScript)}">🐢 0.72x 音節邊界切分聆聽</button>
          </div>
          <details style="margin-top:0.65rem;font-size:0.84rem;color:var(--text-muted);">
            <summary style="cursor:pointer;font-weight:700;">👁️ 泡完 3 遍後才可點開檢視印尼語音節原文（無中文逐字翻譯，防大腦盒子退化）</summary>
            <div style="margin-top:0.45rem;font-weight:800;color:var(--text-main);line-height:1.6;">${highlightSkeletonTokens(curStream.audioScript)}</div>
          </details>
        </div>
      </div>

      <div class="ultra-card">
        <span class="ultra-pill success">🎙️ 清野孝彌鐵則二 · 手機語音辨識實戰及格門檻 ＆ 卡拉 OK 口腔肌肉訓練</span>
        <h3 style="margin-top:0.4rem;">拒絕完美主義拖延：只要語音辨識聽得懂，發音即達實戰及格線！（已過關 ${state.asrPassedIds.length}/${bs.speechPassGates.length}）</h3>
        <p class="ultra-card-sub">「你能準確發出的音，才是你能聽取的音！」像唱卡拉 OK 抓換氣與節奏（練到舌尖與臉部微痠代表新神經迴路建立中），點擊收音測試系統能否辨識出目標句：</p>

        <div class="output-prompt-box" data-no-indo-tip="1">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.4rem;">
            <span class="ultra-pill accent">及格檢測 #${(ui.asrGateIdx % bs.speechPassGates.length) + 1} · 口腔重點：${esc(gateItem.focus)}</span>
            <button type="button" class="ultra-btn" data-act="next-asr-gate">換下一句 ↻</button>
          </div>
          <div style="font-size:1.25rem;font-weight:900;color:var(--primary);margin:0.45rem 0 0.2rem;">${esc(gateItem.target)}</div>
          <div style="font-size:0.88rem;color:var(--text-muted);">${esc(gateItem.zh)}</div>
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:0.75rem;">
            <button type="button" class="ultra-btn" data-ultra-say="${esc(gateItem.target)}">🔊 先聽母語卡拉 OK 節奏</button>
            <button type="button" class="ultra-btn primary mic-btn ${ui.outRecording ? 'recording' : ''}" data-act="run-asr-gate">
              ${ui.outRecording ? '⏹️ 停止收音' : '🎙️ 開口實測語音辨識及格線 (id-ID)'}
            </button>
            <button type="button" class="ultra-btn success" data-act="manual-pass-asr">✓ 我已用手機鍵盤語音實測通過</button>
          </div>
          ${ui.asrLastTranscript ? `
            <div style="margin-top:0.65rem;font-size:0.88rem;font-weight:800;color:${ui.asrLastOk ? 'var(--success)' : 'var(--warning)'};">
              ${ui.asrLastOk ? '✅ 實戰及格通過！' : '↻ 差一點點（注意重音與字尾收音）：'} 系統聽見「${esc(ui.asrLastTranscript)}」
            </div>
          ` : ''}
        </div>

        <div class="fe-struggle-banner" style="margin-bottom:0;">
          <div>
            <strong>🚶 粂原圭太郎 × 清野孝彌「3 秒暫停問答錄音連播器」（邊走路／捂耳製造聽覺違和感）</strong>
            <div style="font-size:0.82rem;color:var(--text-muted);">自動循環：唸中文提問 → <strong>停頓 3 秒讓你捂住耳朵或邊走邊搶答</strong> → 播道地印尼語正解！目前題目：${esc(pauseItem.qZh)}</div>
            ${ui.pauseLoopPhase ? `<div style="font-size:0.85rem;font-weight:900;color:var(--purple);margin-top:0.25rem;">${esc(ui.pauseLoopPhase)}</div>` : ''}
          </div>
          <button type="button" class="ultra-btn ${ui.pauseLoopRunning ? 'warning' : 'accent'}" data-act="toggle-3s-loop">
            ${ui.pauseLoopRunning ? '⏹️ 停止 3 秒問答連播' : '▶️ 啟動 3 秒暫停問答連播'}
          </button>
        </div>
      </div>

      <div class="ultra-card">
        <span class="ultra-pill warning">🎬 衝突協調第 4 點 · 原聲影視「50% 無字幕理解率」雙軌解鎖檢測儀</span>
        <h3 style="margin-top:0.4rem;">現在該關掉中文字幕看印尼劇／YouTube 了嗎？（目前實測理解率：${mediaPct}%）</h3>
        <p class="ultra-card-sub">
          ${mediaPct >= 50
            ? '🎉 <strong>已達 ≥ 50% 門檻！</strong>你可以正式關掉中文字幕看印尼 Vlog／影集作為主力聽力強化材料！'
            : '🛡️ <strong>未滿 50% 前保護策略（防 i+10 挫敗）：</strong>看印尼影視請先開母語字幕「僅欣賞語調與抓熟識短句」，主力先刷 50 骨架＋9 秒千層派！'}
        </p>
        ${bs.mediaUnlockQuiz.map((mq, idx) => {
          const picked = state.mediaQuizAnswers[idx];
          return `
            <div class="guess-card">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.4rem;">
                <strong>${esc(mq.q)}</strong>
                <button type="button" class="ultra-btn primary" data-ultra-say="${esc(mq.audio)}">🔊 盲聽無字幕原音</button>
              </div>
              <div class="guess-options">
                ${mq.opts.map(opt => {
                  let cls = '';
                  if (picked) {
                    if (opt === mq.ans) cls = 'correct';
                    else if (opt === picked) cls = 'wrong';
                  }
                  return `
                    <button type="button" class="ultra-choice-btn ${cls}" data-media-qidx="${idx}" data-media-opt="${esc(opt)}">
                      ${esc(opt)}
                    </button>
                  `;
                }).join('')}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderMicroStories() {
    const list = data.microStories;
    const ms = list.find(m => m.id === ui.microId) || list[0];
    const fullText = ms.lines.map(l => l.id).join(' ');
    const lowerText = fullText.toLowerCase();
    const counts = ms.targets.map(t => {
      const m = lowerText.match(new RegExp(`\\b${t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'g'));
      return { word: t, count: m ? m.length : 0 };
    });
    const isDone = state.microCompleted.includes(ms.id);

    const highlightTarget = (line) => {
      return esc(line).replace(/\b([A-Za-z-]+)\b/g, (m) => {
        const lw = m.toLowerCase();
        if (ui.microHighlight ? lw === ui.microHighlight : ms.targets.includes(lw)) {
          return `<span class="sk-anchor">${m}</span>`;
        }
        return m;
      });
    };

    return `
      <div class="ultra-card">
        <h3>🌱 降維高重複微故事（童書式極簡語序本能化）</h3>
        <p class="ultra-card-sub">同一個骨架詞與核心動詞在短短 10 句故事裡重複轟炸 18–27 次！無痛把印尼語 SVO 與 D-M 語序刻進大腦直覺。</p>

        <div class="reading-story-picker">
          ${list.map(m => `
            <button type="button" class="reading-story-btn ${m.id === ms.id ? 'active' : ''}" data-pick-micro="${m.id}">
              <strong style="font-size:0.92rem;display:block;">${esc(m.title)} ${state.microCompleted.includes(m.id) ? '✅' : ''}</strong>
              <small style="color:var(--text-muted);">${esc(m.zhTitle)} · ${esc(m.level)}</small>
            </button>
          `).join('')}
        </div>

        <div style="margin-bottom:0.65rem;font-size:0.86rem;font-weight:700;color:var(--text-muted);">
          🎯 本篇高密度重複骨架（點擊可單獨高亮聚焦，再點取消）：
        </div>
        <div class="micro-target-bar">
          ${counts.map(c => `
            <button type="button" class="micro-target-chip ${ui.microHighlight === c.word ? 'active' : ''}" data-micro-hl="${esc(c.word)}">
              ${esc(c.word)} × ${c.count} 次
            </button>
          `).join('')}
        </div>

        <div style="margin-bottom:0.85rem;display:flex;gap:0.5rem;flex-wrap:wrap;">
          <button type="button" class="ultra-btn accent" data-ultra-say="${esc(fullText)}">🔊 連播整篇故事</button>
          <button type="button" class="ultra-btn" data-ultra-slow="${esc(fullText)}">🐢 慢速連播跟讀</button>
          <button type="button" class="ultra-btn ${isDone ? 'success' : 'primary'}" data-complete-micro="${ms.id}">
            ${isDone ? '✓ 已完成本篇微故事朗讀' : '✓ 標記完成朗讀 (+10 XP)'}
          </button>
        </div>

        ${ms.lines.map((l, i) => `
          <div class="aligned-sentence-row">
            <div>
              <div style="font-weight:800;color:var(--text-main);font-size:1rem;">${i + 1}. ${highlightTarget(l.id)}</div>
              <div style="font-size:0.86rem;color:var(--text-muted);margin-top:0.15rem;">${esc(l.zh)}</div>
            </div>
            <div style="display:flex;gap:0.3rem;flex-shrink:0;">
              <button type="button" class="ultra-btn" data-ultra-say="${esc(l.id)}">🔊</button>
              <button type="button" class="ultra-btn" data-ultra-slow="${esc(l.id)}">🐢</button>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderNewsFilter() {
    const digests = data.newsDigests;
    const digest = digests.find(d => d.id === ui.newsId) || digests[0];

    // Real-time frequency analysis across title + paragraphs
    const allText = digest.title + ' ' + digest.paragraphs.map(p => p.id).join(' ');
    const tokens = (allText.toLowerCase().match(/[a-z]+(?:-[a-z]+)*/g) || []);
    const freq = {};
    for (const w of tokens) {
      if (w.length < 3 || NEWS_STOPWORDS.has(w)) continue;
      freq[w] = (freq[w] || 0) + 1;
    }
    const hotWords = Object.entries(freq).filter(([, c]) => c >= 3).sort((a, b) => b[1] - a[1]);
    const hotSet = new Set(hotWords.map(([w]) => w));

    const styleNewsText = (text) => esc(text).replace(/\b([A-Za-z]+(?:-[A-Za-z]+)*)\b/g, (m) => {
      const lw = m.toLowerCase();
      if (hotSet.has(lw)) {
        return `<span class="news-word-hot" data-ultra-say="${m}" title="本篇高頻詞：出現 ${freq[lw]} 次（點擊發音）">${m}</span>`;
      }
      if (ui.newsDimRare && freq[lw] === 1 && !skeletonTokenSet.has(lw)) {
        return `<span class="news-word-rare" title="僅出現 1 次的冷門詞，可暫時略過保護大腦頻寬">${m}</span>`;
      }
      return m;
    });

    return `
      <div class="ultra-card">
        <h3>📰 印尼新聞與生活短訊「3+ 次高頻詞自動過濾器」</h3>
        <p class="ultra-card-sub">遵循極度功利的閱讀法則：<strong>只抓本篇重複出現 ≥ 3 次的真實世界高頻詞（金黃標示）</strong>；僅出現 1 次的冷門生詞自動淡化，保護認知頻寬！</p>

        <div class="reading-story-picker">
          ${digests.map(d => `
            <button type="button" class="reading-story-btn ${d.id === digest.id ? 'active' : ''}" data-pick-news="${d.id}">
              <span class="ultra-pill warning" style="margin-bottom:0.35rem;">${esc(d.category)}</span>
              <strong style="font-size:0.88rem;display:block;line-height:1.35;">${esc(d.zhTitle)}</strong>
            </button>
          `).join('')}
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.6rem;margin-bottom:0.8rem;">
          <div>
            <h4 style="margin:0;font-size:1.12rem;color:var(--text-main);">${styleNewsText(digest.title)}</h4>
            <small style="color:var(--text-muted);">${esc(digest.zhTitle)} · ${esc(digest.date)}</small>
          </div>
          <label style="font-size:0.84rem;font-weight:700;color:var(--text-muted);display:inline-flex;align-items:center;gap:0.35rem;cursor:pointer;">
            <input type="checkbox" id="toggle-news-dim" ${ui.newsDimRare ? 'checked' : ''} />
            淡化僅出現 1 次的生詞
          </label>
        </div>

        ${digest.paragraphs.map((p, idx) => `
          <div class="parallel-columns" style="margin:0.65rem 0;">
            <div class="parallel-pane">
              <div class="parallel-pane-label">
                <span>🇮🇩 新聞第 ${idx + 1} 段</span>
                <button type="button" class="ultra-btn" data-ultra-say="${esc(p.id)}">🔊 聽播報</button>
              </div>
              <div>${styleNewsText(p.id)}</div>
            </div>
            <div class="parallel-pane">
              <div class="parallel-pane-label"><span>🇹🇼 對應中文大意</span></div>
              <div>${esc(p.zh)}</div>
            </div>
          </div>
        `).join('')}

        <h4 style="margin:1rem 0 0.4rem;font-size:1rem;">🔥 本篇自動篩出 ≥ 3 次高頻必學活詞（共 ${hotWords.length} 個 · 點擊一鍵匯入語塊裂變工作台 ＋ SRS）</h4>
        <div class="news-hot-grid">
          ${hotWords.map(([w, count]) => {
            const meta = digest.wordMeta[w] || { zh: '高頻核心詞（點擊上方即指即譯看釋義）', root: w, note: '於本篇反覆出現。' };
            const srsId = `news:${w}`;
            const inSrs = !!state.srs[srsId];
            const inWb = state.harvestedLiveWords.some(x => x.word.toLowerCase() === w.toLowerCase());
            return `
              <div class="news-hot-card">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <strong style="font-size:1.05rem;color:var(--primary);">${esc(w)}</strong>
                  <span class="ultra-pill warning">出現 ${count} 次</span>
                </div>
                <div style="font-weight:800;font-size:0.92rem;">${esc(meta.zh)}</div>
                <div style="font-size:0.8rem;color:var(--purple);">🧩 ${esc(meta.root)}</div>
                <div style="font-size:0.8rem;color:var(--text-muted);">${esc(meta.note)}</div>
                <div style="display:flex;gap:0.35rem;margin-top:0.35rem;flex-wrap:wrap;">
                  <button type="button" class="ultra-btn" data-ultra-say="${esc(w)}">🔊</button>
                  <button type="button" class="ultra-btn ${inWb ? 'success' : 'primary'}" data-harvest-word="${esc(w)}" data-harvest-zh="${esc(meta.zh)}" data-harvest-root="${esc(meta.root)}" ${inWb ? 'disabled' : ''}>
                    ${inWb ? '✓ 已在裂變庫 & SRS' : '⚡ 匯入語塊庫 + SRS'}
                  </button>
                  ${!inWb ? `
                    <button type="button" class="ultra-btn ${inSrs ? 'success' : ''}" data-add-srs="${srsId}" data-srs-front="${esc(w)}" data-srs-back="${esc(meta.zh)}" data-srs-note="${esc(meta.root + ' · ' + meta.note)}" ${inSrs ? 'disabled' : ''}>
                      ${inSrs ? '✓ SRS' : '+ 僅SRS'}
                    </button>
                  ` : ''}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // VIEW 3: 3-STEP CLOSED-LOOP OUTPUT & DIRECT-THEN-DRILL (#output-drill-view-root)
  // ==========================================================================
  function evaluateOutputAttempt(scenario, rawInput) {
    const cleaned = normIndo(rawInput);
    const matchedKeywords = [];
    const missingKeywords = [];
    for (const kwSpec of scenario.keywords) {
      const alts = kwSpec.split('|').map(x => normIndo(x));
      if (alts.some(a => cleaned.includes(a))) matchedKeywords.push(alts[0]);
      else missingKeywords.push(alts[0]);
    }

    const trapHits = [];
    for (const tr of scenario.traps || []) {
      const patterns = tr.pattern.split('|').map(x => normIndo(x));
      if (patterns.some(p => cleaned.includes(p))) {
        trapHits.push(tr.msg);
      }
    }

    const ratio = scenario.keywords.length ? matchedKeywords.length / scenario.keywords.length : 1;
    const score = Math.round(ratio * 100);
    if (score < 70 || trapHits.length > 0) {
      state.drillMistakes.output = (state.drillMistakes.output || 0) + 1;
      if (trapHits.length > 0) {
        state.errorLog.unshift({
          at: Date.now(),
          category: scenario.category || 'output',
          trap: trapHits[0],
          userRaw: String(rawInput || '').trim()
        });
        if (state.errorLog.length > 20) state.errorLog.length = 20;
      }
      saveState();
    }

    return {
      score,
      matchedKeywords,
      missingKeywords,
      trapHits,
      userRaw: String(rawInput || '').trim()
    };
  }

  function getTopBottleneckSkill() {
    const entries = Object.entries(state.drillMistakes || {});
    entries.sort((a, b) => b[1] - a[1]);
    return entries[0] && entries[0][1] > 0 ? entries[0][0] : 'register';
  }

  function renderBottleneckRadarCard() {
    const axes = [
      { key: 'listening', label: '盲聽語速', drillId: 'time_slicing' },
      { key: 'reading',   label: '詞綴閱讀', drillId: 'affix_reading' },
      { key: 'skeleton',  label: '50骨架反射', drillId: 'copycat_connectors' },
      { key: 'register',  label: '雙語體切換', drillId: 'audio_santai' },
      { key: 'output',    label: '口腔與防錯輸出', drillId: 'prosody_copycat' }
    ];
    const maxErr = Math.max(4, ...axes.map(a => state.drillMistakes[a.key] || 0));
    const cx = 130;
    const cy = 122;
    const R = 82;

    const ptAt = (i, frac) => {
      const ang = -Math.PI / 2 + (i * 2 * Math.PI) / axes.length;
      return [
        (cx + R * frac * Math.cos(ang)).toFixed(1),
        (cy + R * frac * Math.sin(ang)).toFixed(1)
      ];
    };

    const rings = [0.33, 0.66, 1.0].map(f =>
      axes.map((_, i) => ptAt(i, f).join(',')).join(' ')
    );

    // Plot bottleneck pressure (higher = wider warning polygon so weak areas pop visually!)
    const errPoints = axes.map((a, i) => {
      const val = state.drillMistakes[a.key] || 0;
      const frac = Math.min(1, Math.max(0.18, val / maxErr));
      return ptAt(i, frac).join(',');
    }).join(' ');

    const topWeak = getTopBottleneckSkill();
    const recAxis = axes.find(a => a.key === topWeak) || axes[3];
    const totalErrs = axes.reduce((s, a) => s + (state.drillMistakes[a.key] || 0), 0);

    return `
      <div class="ultra-card">
        <div class="fe-radar-layout">
          <div class="fe-radar-svg-wrap">
            <svg viewBox="0 0 260 245" width="250" height="235" role="img" aria-label="聽說讀寫五維速率瓶頸雷達圖">
              ${rings.map(pts => `<polygon points="${pts}" fill="none" stroke="var(--border-color)" stroke-width="1.2" />`).join('')}
              ${axes.map((a, i) => {
                const [x, y] = ptAt(i, 1);
                const [lx, ly] = ptAt(i, 1.24);
                return `
                  <line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="var(--border-color)" stroke-width="1" />
                  <text x="${lx}" y="${ly}" text-anchor="middle" dominant-baseline="middle" font-size="10.5" font-weight="800" fill="var(--text-main)">${esc(a.label)}</text>
                `;
              }).join('')}
              <polygon points="${errPoints}" fill="rgba(231, 111, 81, 0.25)" stroke="var(--primary)" stroke-width="2.2" />
            </svg>
          </div>
          <div>
            <span class="ultra-pill warning">📡 Roger Craig 視覺化弱區遙測 · Direct-Then-Drill</span>
            <h3 style="margin-top:0.45rem;">聽說讀寫「五維速率瓶頸雷達圖」</h3>
            <p class="ultra-card-sub" style="margin-bottom:0.7rem;">系統自動記錄你在骨架抽測、平行閱讀猜詞、三步防錯輸出與鑽研中的遙測失誤（累計 ${totalErrs} 次遙測點）。面積越突出的維度代表你當前的<strong>最慢決定步驟（Rate-Determining Step）</strong>！</p>
            <div style="display:flex;flex-wrap:wrap;gap:0.45rem;margin-bottom:0.85rem;">
              ${axes.map(a => `
                <span class="ultra-pill ${a.key === topWeak ? 'warning' : ''}">
                  ${esc(a.label)}：${state.drillMistakes[a.key] || 0} 次卡殼
                </span>
              `).join('')}
            </div>
            <div style="display:flex;gap:0.55rem;flex-wrap:wrap;">
              <button type="button" class="ultra-btn primary" data-start-drill="${recAxis.drillId}">
                🎯 立即單點突破「${esc(recAxis.label)}」5 分鐘鑽研 →
              </button>
              <button type="button" class="ultra-btn" data-jump-view="ultralearning-view" data-act="go-ai-telemetry">
                🤖 將遙測弱點注入 AI 教練 Prompt →
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderOutputDrillView() {
    const mount = document.getElementById('output-drill-view-root');
    if (!mount || !data) return;

    const revList = data.nineSource?.reverseTranslationLab || [];
    const revDone = Object.values(state.revTransCompleted || {}).filter(x => x?.done).length;
    const tabs = [
      { id: 'loop', label: `🎤 嚴格三步防錯閉環 (${state.outputLocked.length}/${data.outputScenarios.length})` },
      { id: 'revtrans', label: `✍️ 逆翻譯寫作＆20遍朗讀 (${revDone}/${revList.length})` },
      { id: 'drill', label: `🎯 Direct-Then-Drill 瓶頸鑽研庫 (${data.bottleneckDrills.length} 大戰術)` }
    ];

    mount.innerHTML = `
      <div class="ultra-wrap">
        <div class="ultra-hero-card">
          <div class="ultra-hero-top">
            <div>
              <span class="ultra-pill purple">🎤 模組 2.4 · 壞消息大聲說 × 嚴格三步神經閉環（紅線一、二、五落地）</span>
              <h2>三步防錯主動輸出閉環 × 五維瓶頸雷達鑽研室</h2>
              <p>奉行《馬斯克原理》「好話是迷魂藥，壞話才救命」：1. <strong>無提示盲說／盲打提取</strong> → 2. <strong>無關自尊數據遙測（精準攔截中式直譯）</strong> → 3. <strong>遮蔽答案強制驗證閉書重說</strong>，搭配五維雷達單點消滅最弱瓶頸！</p>
            </div>
            <button type="button" class="ultra-btn accent" data-jump-view="ultralearning-view">查看減法排程 & SRS →</button>
          </div>
          <div class="ultra-subtabs" role="tablist">
            ${tabs.map(t => `
              <button type="button" role="tab" aria-selected="${ui.outTab === t.id}" class="ultra-subtab-btn ${ui.outTab === t.id ? 'active' : ''}" data-out-tab="${t.id}">
                ${t.label}
              </button>
            `).join('')}
          </div>
        </div>
        ${renderBottleneckRadarCard()}
        ${ui.outTab === 'loop' ? renderClosedLoopTrainer() : ui.outTab === 'revtrans' ? renderReverseTranslationLab() : renderBottleneckDrills()}
      </div>
    `;
  }

  function renderClosedLoopTrainer() {
    const cats = ['全部', ...new Set(data.outputScenarios.map(s => s.category))];
    const pool = ui.outCat === '全部' ? data.outputScenarios : data.outputScenarios.filter(s => s.category === ui.outCat);
    if (ui.outIdx >= pool.length) ui.outIdx = 0;
    const sc = pool[ui.outIdx] || data.outputScenarios[0];
    const isLocked = state.outputLocked.includes(sc.id);

    return `
      <div class="ultra-card">
        <div class="ultra-subtabs" style="margin-top:0;margin-bottom:1rem;">
          ${cats.map(cat => `
            <button type="button" class="ultra-subtab-btn ${ui.outCat === cat ? 'active' : ''}" data-out-cat="${esc(cat)}">${esc(cat)}</button>
          `).join('')}
        </div>

        <div class="loop-steps-header">
          <div class="loop-step-badge ${ui.outStep === 1 ? 'active' : ui.outStep > 1 ? 'done' : ''}">步驟 1：不看答案自行輸出</div>
          <div class="loop-step-badge ${ui.outStep === 2 ? 'active' : ui.outStep > 2 ? 'done' : ''}">步驟 2：權威核對＋防中式糾錯</div>
          <div class="loop-step-badge ${ui.outStep === 3 ? 'active' : isLocked ? 'done' : ''}">步驟 3：蓋掉答案閉書重說</div>
        </div>

        <div class="output-prompt-box" data-no-indo-tip="1">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;">
            <span class="ultra-pill accent">${esc(sc.context)} · 第 ${ui.outIdx + 1} / ${pool.length} 情境</span>
            ${isLocked ? '<span class="ultra-pill success">✓ 神經迴路已閉環鎖定</span>' : ''}
          </div>
          <div class="output-prompt-zh">「${esc(sc.promptZh)}」</div>
          <details style="margin-top:0.5rem;font-size:0.86rem;color:var(--text-muted);">
            <summary style="cursor:pointer;font-weight:700;">💡 卡住了？查看黃金起手式骨架提示（不含完整答案）</summary>
            <div style="margin-top:0.4rem;font-weight:800;color:var(--purple);">${esc(sc.starter)}</div>
          </details>
        </div>

        ${ui.outStep === 1 ? `
          <div>
            <label for="ultra-output-input" style="font-weight:800;font-size:0.9rem;display:block;margin-bottom:0.45rem;">
              🎙️ 請直接開口說（或獨立輸入）你的印尼語句子——先經過大腦提取，不要先偷看解答：
            </label>
            <textarea id="ultra-output-input" class="output-textarea" lang="id" placeholder="例如：Saya mau pesan ...">${esc(ui.outDraft)}</textarea>
            <div id="ultra-mic-status" style="font-size:0.83rem;color:var(--accent);margin:0.4rem 0;min-height:1.2em;"></div>
            <div style="display:flex;gap:0.55rem;flex-wrap:wrap;margin-top:0.4rem;">
              <button type="button" class="ultra-btn accent mic-btn ${ui.outRecording ? 'recording' : ''}" data-act="mic-step1">
                ${ui.outRecording ? '⏹️ 停止錄音' : '🎙️ 開口說印尼語 (id-ID)'}
              </button>
              <button type="button" class="ultra-btn primary" data-act="check-step1">提交並進行權威核對 →</button>
              <button type="button" class="ultra-btn" data-act="next-output">跳下一個情境</button>
            </div>
          </div>
        ` : ''}

        ${ui.outStep === 2 && ui.outDiagnosis ? `
          <div class="diagnosis-box">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;">
              <strong>📡 步驟 2 無關自尊數據遙測 · 壞消息優先核對（骨架命中率：${ui.outDiagnosis.score}%）</strong>
              <span class="ultra-pill ${ui.outDiagnosis.score >= 70 && !ui.outDiagnosis.trapHits.length ? 'success' : 'warning'}">
                原始輸出：${esc(ui.outDiagnosis.userRaw || '（空白／僅口頭嘗試）')}
              </span>
            </div>

            ${ui.outDiagnosis.trapHits.length
              ? ui.outDiagnosis.trapHits.map(t => `<div class="diagnosis-trap">🚨 <strong>母語直譯陷阱攔截：</strong>${esc(t)}</div>`).join('')
              : '<div style="font-size:0.84rem;color:var(--text-muted);">📡 遙測掃描：未觸發已知華語直譯詞序陷阱。</div>'}

            ${ui.outDiagnosis.missingKeywords.length ? `
              <div style="font-size:0.86rem;color:var(--warning);font-weight:700;">
                🔧 結構差異遙測（漏失骨架／實詞）：${ui.outDiagnosis.missingKeywords.map(k => `<code>${esc(k)}</code>`).join('、')}
              </div>
            ` : `<div style="font-size:0.88rem;color:var(--success);font-weight:800;">🔩 結構完整性核對（CD3 創造力回饋）：你已精準把 <code>${esc(ui.outDiagnosis.matchedKeywords.join(' + '))}</code> 串接為道地語流，試著對照下方 Baku/Santai 語體差異！</div>`}

            <div class="diagnosis-ref">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;">
                <div>
                  <span class="ultra-pill accent">🗣️ 地道日常口語 (Santai)</span>
                  <div style="font-size:1.05rem;font-weight:900;margin-top:0.35rem;color:var(--text-main);">${esc(sc.santai)}</div>
                </div>
                <div style="display:flex;gap:0.35rem;">
                  <button type="button" class="ultra-btn" data-ultra-say="${esc(sc.santai)}">🔊 聽口語</button>
                  <button type="button" class="ultra-btn" data-ultra-slow="${esc(sc.santai)}">🐢 慢速</button>
                </div>
              </div>
            </div>

            <div class="diagnosis-ref">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;">
                <div>
                  <span class="ultra-pill success">📖 標準書面表達 (Baku)</span>
                  <div style="font-size:1.02rem;font-weight:800;margin-top:0.35rem;color:var(--text-main);">${esc(sc.baku)}</div>
                </div>
                <div style="display:flex;gap:0.35rem;">
                  <button type="button" class="ultra-btn" data-ultra-say="${esc(sc.baku)}">🔊 聽標準</button>
                </div>
              </div>
            </div>

            <p style="margin:0;font-size:0.86rem;color:var(--text-muted);">💡 語料庫結構解析：${esc(sc.why)}</p>

            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:0.35rem;">
              <button type="button" class="ultra-btn primary" data-act="enter-step3">🙈 遮蔽答案 → 強制進入步驟 3 閉書重說驗收</button>
              <button type="button" class="ultra-btn" data-add-srs="out:${sc.id}" data-srs-front="${esc(sc.promptZh)}" data-srs-back="${esc(sc.santai + ' / ' + sc.baku)}" data-srs-note="${esc(sc.why)}">+ 存進 SRS 複習</button>
            </div>
          </div>
        ` : ''}

        ${ui.outStep === 3 ? `
          <div class="closed-book-shield" data-no-indo-tip="1">
            <h4 style="margin:0 0 0.4rem;color:var(--purple);">🙈 步驟 3（紅線五強制驗收）：答案已遮蔽！請憑記憶「開口重說」或「盲打還原」</h4>
            <p style="margin:0 0 0.75rem;font-size:0.88rem;color:var(--text-muted);">嚴禁看完解答就結束！系統會實際檢驗你閉書輸出的骨架命中率（≥ 75% 且零直譯陷阱）才授予神經迴路閉環認證：</p>
            <textarea id="ultra-step3-input" class="output-textarea" lang="id" placeholder="不看解答，用麥克風說出或盲打輸入剛才的道地印尼語句子...">${esc(ui.outStep3Draft)}</textarea>
            <div id="ultra-mic-status-3" style="font-size:0.83rem;color:var(--accent);margin:0.4rem 0;min-height:1.2em;"></div>
            <label style="display:inline-flex;align-items:center;gap:0.45rem;font-size:0.83rem;color:var(--text-muted);margin-bottom:0.55rem;cursor:pointer;">
              <input type="checkbox" id="ultra-step3-oral-only" ${ui.step3OralChecked ? 'checked' : ''} />
              若裝置無麥克風且不便打字：我確認已不看螢幕大聲流暢唸出整句道地印尼語 2 遍
            </label>
            ${ui.step3VerifyResult && !ui.step3VerifyResult.passed ? `
              <div class="diagnosis-trap" style="margin-bottom:0.65rem;">${esc(ui.step3VerifyResult.reason)}</div>
            ` : ''}
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:0.2rem;">
              <button type="button" class="ultra-btn accent mic-btn ${ui.outRecording ? 'recording' : ''}" data-act="mic-step3">
                ${ui.outRecording ? '⏹️ 停止錄音' : '🎙️ 閉書開口重說辨識 (id-ID)'}
              </button>
              <button type="button" class="ultra-btn success" data-act="lock-step3">✓ 提交閉書重說驗收，鎖定神經迴路 (+25 XP)</button>
              <button type="button" class="ultra-btn" data-act="peek-step2">👀 忘記了？退回步驟 2 再看一眼</button>
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderBottleneckDrills() {
    const topWeak = getTopBottleneckSkill();
    const drills = data.bottleneckDrills;

    if (ui.activeDrillId) {
      const drill = drills.find(d => d.id === ui.activeDrillId);
      if (ui.drillDoneSummary) {
        return `
          <div class="ultra-card" style="text-align:center;">
            <div style="font-size:2.4rem;">🎯</div>
            <h3>5 分鐘單點鑽研完成：${esc(drill.title)}</h3>
            <p class="ultra-card-sub">答對 ${ui.drillDoneSummary.score} / ${ui.drillDoneSummary.total} 題！現在立刻回到「三步口語輸出」或「平行閱讀」，完成 <strong>Direct → Drill → Direct</strong> 整合閉環！</p>
            <div style="display:flex;gap:0.6rem;justify-content:center;flex-wrap:wrap;">
              <button type="button" class="ultra-btn primary" data-out-tab="loop">回到真實口語輸出整合 →</button>
              <button type="button" class="ultra-btn" data-act="exit-drill">返回五大瓶頸鑽研庫</button>
            </div>
          </div>
        `;
      }
      const item = drill.items[ui.drillIdx];
      return `
        <div class="ultra-card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;">
            <span class="ultra-pill warning">${drill.icon} ${esc(drill.tactic)} · 第 ${ui.drillIdx + 1} / ${drill.items.length} 題</span>
            <button type="button" class="ultra-btn" data-act="exit-drill">✕ 結束鑽研</button>
          </div>
          <h3 style="margin-top:0.85rem;">${esc(item.prompt)}</h3>
          ${item.audio ? `
            <div style="display:flex;gap:0.5rem;margin:0.65rem 0 0.9rem;flex-wrap:wrap;">
              <button type="button" class="ultra-btn primary" data-ultra-say="${esc(item.audio)}">🔊 播放原生語音</button>
              <button type="button" class="ultra-btn" data-ultra-slow="${esc(item.audio)}">🐢 0.7x 慢速音節</button>
            </div>
          ` : ''}
          <div class="guess-options" style="flex-direction:column;">
            ${item.options.map(opt => {
              let cls = '';
              if (ui.drillFeedback) {
                if (opt === item.answer) cls = 'correct';
                else if (opt === ui.drillFeedback.picked) cls = 'wrong';
              }
              return `
                <button type="button" class="ultra-choice-btn ${cls}" data-drill-pick="${esc(opt)}" ${ui.drillFeedback ? 'disabled' : ''}>
                  ${esc(opt)}
                </button>
              `;
            }).join('')}
          </div>
          ${ui.drillFeedback ? `
            <div class="diagnosis-box">
              <strong>${ui.drillFeedback.ok ? '✅ 突破成功！' : '↻ 發現速率瓶頸！立刻看清原音並跟讀：'}</strong>
              ${item.audio ? `<div style="font-weight:800;color:var(--primary);">原文：${esc(item.audio)}</div>` : ''}
              <p style="margin:0;font-size:0.88rem;color:var(--text-main);">💡 ${esc(item.explain)}</p>
              <div>
                <button type="button" class="ultra-btn primary" data-act="next-drill-item">繼續下一題 →</button>
              </div>
            </div>
          ` : ''}
        </div>
      `;
    }

    return `
      <div class="ultra-card">
        <h3>🎯 Direct-Then-Drill 五大速率瓶頸微型鑽研庫</h3>
        <p class="ultra-card-sub">不要平均分配時間複習已經會的內容！把拉低你聽說讀速度的「最慢步驟（Rate-Determining Step）」抽出來單獨猛練 5 分鐘，再回真實情境驗證。</p>
        <div class="drill-grid">
          ${drills.map(d => {
            const isRec = d.skillTag === topWeak;
            const done = state.drillDone.includes(d.id);
            return `
              <article class="drill-card ${isRec ? 'recommended' : ''}">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;">
                  <span style="font-size:1.45rem;">${d.icon}</span>
                  ${isRec ? '<span class="ultra-pill warning">🔥 推薦優先突破</span>' : done ? '<span class="ultra-pill success">✓ 已完成</span>' : '<span class="ultra-pill">5 分鐘鑽研</span>'}
                </div>
                <div style="font-size:0.78rem;font-weight:800;color:var(--purple);">${esc(d.tactic)}</div>
                <h4 style="margin:0;font-size:1rem;color:var(--text-main);">${esc(d.title)}</h4>
                <p style="margin:0;font-size:0.84rem;color:var(--text-muted);line-height:1.5;flex:1;">${esc(d.desc)}</p>
                <button type="button" class="ultra-btn primary" style="margin-top:0.5rem;" data-start-drill="${d.id}">
                  啟動鑽研（${d.items.length} 題）→
                </button>
              </article>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  function renderReverseTranslationLab() {
    const list = data.nineSource?.reverseTranslationLab || [];
    if (!list.length) return '';
    const cur = list[ui.revIdx % list.length] || list[0];
    const rec = state.revTransCompleted[cur.id] || { reps: 0, done: false };

    return `
      <div class="ultra-card">
        <span class="ultra-pill purple">✍️ 第 4.1 & 4.3 章 · Kazuma「逆翻譯」× 清野孝彌「寫作即高速口說試金石」× Tammet 20 遍朗讀</span>
        <h3 style="margin-top:0.4rem;">口說其實就是高速寫作：先降維母語精神年齡，再用區塊堆疊逆翻譯！</h3>
        <p class="ultra-card-sub">口說靠氣勢能蒙混過關，但<strong>寫作是最誠實的試金石</strong>！不必糾結完美拼字，當作「口說筆記」直接堆疊已知語塊；卡住時點開「10 歲精神年齡母語預編輯」，對照批改後<strong>關掉文字大聲朗讀滿 20 遍</strong>壓進潛意識：</p>

        <div class="ultra-subtabs" style="margin-top:0;margin-bottom:0.9rem;">
          ${list.map((it, idx) => `
            <button type="button" class="ultra-subtab-btn ${idx === (ui.revIdx % list.length) ? 'active' : ''}" data-pick-rev="${idx}">
              #${idx + 1} ${esc(it.title.split('：')[1] || it.title)} ${state.revTransCompleted[it.id]?.done ? '✅' : ''}
            </button>
          `).join('')}
        </div>

        <div class="output-prompt-box" data-no-indo-tip="1">
          <span class="ultra-pill accent">${esc(cur.title)}</span>
          <div class="output-prompt-zh" style="font-size:1.08rem;">「${esc(cur.zhOriginal)}」</div>
          <button type="button" class="ultra-btn" data-act="toggle-rev-preedit">
            ${ui.revShowPreEdit ? '🙈 隱藏預編輯提示' : '🧠 卡住了？先看清野孝彌「10 歲精神年齡母語預編輯降維」'}
          </button>
          ${ui.revShowPreEdit ? `<div style="margin-top:0.55rem;font-weight:800;color:var(--purple);font-size:0.92rem;">${esc(cur.preEditedZh)}</div>` : ''}
        </div>

        <textarea id="fe-rev-textarea" class="output-textarea" placeholder="把寫作當成口說筆記（邊寫邊小聲唸出來刺激三感官），試著把上面那段話翻回印尼語區塊...">${esc(ui.revDraft)}</textarea>
        <div style="display:flex;gap:0.55rem;flex-wrap:wrap;margin-top:0.55rem;">
          <button type="button" class="ultra-btn primary" data-act="check-revtrans">🔍 對照母語原文批改逆翻譯</button>
        </div>

        ${ui.revResult ? `
          <div class="diagnosis-box">
            <strong>📡 逆翻譯區塊命中率：${ui.revResult.score}% ${ui.revResult.passed ? '（核心區塊架構完整！）' : '（發現詞彙／區塊缺口，正是寫作試金石的價值！）'}</strong>
            ${ui.revResult.missing.length ? `<div style="font-size:0.86rem;color:var(--warning);font-weight:700;">🔧 可補上的道地積木區塊：${ui.revResult.missing.map(m => `<code>${esc(m)}</code>`).join('、')}</div>` : ''}
            <div class="diagnosis-trap">⚠️ ${esc(cur.trapNote)}</div>
            <div class="diagnosis-ref">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;">
                <div>
                  <span class="ultra-pill success">🇮🇩 道地母語原文對照</span>
                  <div style="font-size:1.05rem;font-weight:900;margin-top:0.35rem;color:var(--text-main);line-height:1.55;">${highlightSkeletonTokens(cur.targetId)}</div>
                </div>
                <div style="display:flex;gap:0.35rem;">
                  <button type="button" class="ultra-btn primary" data-ultra-say="${esc(cur.targetId)}">🔊 聽語流</button>
                  <button type="button" class="ultra-btn" data-ultra-slow="${esc(cur.targetId)}">🐢 慢速</button>
                </div>
              </div>
            </div>

            <div class="read-aloud-bar">
              <div>
                <strong>🎙️ Tammet 階段 C：閉書口腔肌肉朗讀 20 遍計數器（目前累計：${rec.reps} / 20 遍）</strong>
                <div style="font-size:0.82rem;color:var(--text-muted);">每不看文字大聲流暢唸完 5 遍點擊一次「+5 遍」，滿 20 遍徹底內化為高速口說直覺！</div>
              </div>
              <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
                <button type="button" class="ultra-btn accent" data-rev-rep="${cur.id}" data-rep-add="1">+1 遍朗讀</button>
                <button type="button" class="ultra-btn success" data-rev-rep="${cur.id}" data-rep-add="5">+5 遍閉書朗讀 🔥</button>
              </div>
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  // ==========================================================================
  // VIEW 4: STAGE 0 METALEARNING & ULTRALEARNING DASHBOARD (#ultralearning-view-root)
  // ==========================================================================
  function formatMMSS(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function playChime() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'sine';
      o.frequency.value = 660;
      g.gain.setValueAtTime(0.08, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
      o.connect(g).connect(ctx.destination);
      o.start();
      o.stop(ctx.currentTime + 0.55);
    } catch {}
  }

  function renderUltralearningView() {
    const mount = document.getElementById('ultralearning-view-root');
    if (!mount || !data) return;

    const dueCount = getDueSrsCards().length;
    const weekDone = Object.values(state.weekExitChecks || {}).filter(Boolean).length;
    const tabs = [
      { id: 'roadmap13w', label: `🌀 13週螺旋藍圖＆衝突協調 (${weekDone}/8)` },
      { id: 'planner', label: '✂️ 減法地圖＆白痴指數' },
      { id: 'timer', label: '⚡ 1分鐘成癮啟動＆小抄' },
      { id: 'srs', label: `🧠 閉卷 SRS＆問題筆記本 (${dueCount})` },
      { id: 'feynman', label: '🧑‍🏫 費曼白板＆八角動機' },
      { id: 'ai-prompt', label: '🤖 AI 三階指令＆六紅線艙' },
      { id: 'audit', label: '📋 九大原則＆A/B 實驗' }
    ];

    let body = '';
    if (ui.ultraTab === 'roadmap13w') body = render13WeekAndConflicts();
    else if (ui.ultraTab === 'planner') body = renderMetalearningPlanner();
    else if (ui.ultraTab === 'timer') body = renderFocusTimer();
    else if (ui.ultraTab === 'srs') body = renderSrsDeck();
    else if (ui.ultraTab === 'feynman') body = renderFeynmanAndOctalysisStudio();
    else if (ui.ultraTab === 'ai-prompt') body = renderAiPromptStudio();
    else body = renderAuditAndAbLab();

    mount.innerHTML = `
      <div class="ultra-wrap">
        <div class="ultra-hero-card">
          <div class="ultra-hero-top">
            <div>
              <span class="ultra-pill success">🧭 四引擎總控艙 · 第一性原理五步減法 × 超速學習 × 八角動機 × AI 遙測工程</span>
              <h2>Ultralearning 減法地圖 × 費曼直覺 × AI Prompt 工程駕駛艙</h2>
              <p>先用<strong>馬斯克白痴指數與強調／排除法</strong>砍掉 80% 低效背誦，結合<strong>問題筆記本＋視覺記憶術 SRS</strong>、<strong>10 分鐘掙扎蘇格拉底費曼白板</strong>、<strong>八角四階段旅程調控</strong>與<strong>六紅線 AI 遙測教練</strong>，精準驅動真實流利度！</p>
            </div>
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
              <button type="button" class="ultra-btn accent" data-act="open-passport">🛂 群島護照＆驚喜寶箱</button>
              <button type="button" class="ultra-btn primary" data-jump-view="skeleton-view">立刻啟動 Day 1 骨架 →</button>
            </div>
          </div>
          <div class="ultra-subtabs" role="tablist">
            ${tabs.map(t => `
              <button type="button" role="tab" aria-selected="${ui.ultraTab === t.id}" class="ultra-subtab-btn ${ui.ultraTab === t.id ? 'active' : ''}" data-ultra-tab="${t.id}">
                ${t.label}
              </button>
            `).join('')}
          </div>
        </div>
        ${body}
      </div>
    `;
  }

  function renderMetalearningPlanner() {
    const ml = data.metalearning;
    const sprint = ml.sprints.find(s => s.id === state.activeSprint) || ml.sprints[0];
    const musk = data.fourEngine?.muskPrinciples;
    const prune = computeIdiotIndex(state.pruningGoal);
    const profiles = musk?.pruningProfiles || [];
    const offRamps = musk?.offRamps || [];

    return `
      ${musk && prune ? `
        <div class="ultra-card">
          <span class="ultra-pill warning">🚀 模組 2.1 · 馬斯克第一性原理 × 強調／排除法目標精靈</span>
          <h3 style="margin-top:0.4rem;">✂️ 學習「白痴指數」計算器 ＆ 課綱減法裁剪器</h3>
          <p class="ultra-card-sub" style="margin-bottom:0.65rem;">
            <strong>效用公式：</strong>${esc(musk.utilityFormula)}<br/>
            選擇你的真實用途，系統自動套用「五步工作法」砍掉冗餘內容並計算<strong>白痴指數（投入小時數 ÷ 真實可用句子數，越低越高效）</strong>：
          </p>

          <div class="ultra-subtabs" style="margin-top:0;margin-bottom:0.9rem;">
            ${profiles.map(pf => `
              <button type="button" class="ultra-subtab-btn ${pf.id === prune.id ? 'active' : ''}" data-pick-prune="${pf.id}">
                ${esc(pf.title)}
              </button>
            `).join('')}
          </div>

          <div class="fe-kpi-grid">
            <div class="fe-kpi-box warn">
              <small style="font-weight:800;color:var(--warning);">傳統填鴨課綱白痴指數</small>
              <div class="fe-kpi-num">${prune.tradIdiotIndex} <small style="font-size:0.82rem;">小時／可用句</small></div>
              <small style="color:var(--text-muted);">耗時 ${prune.tradHours} 小時僅產出約 ${prune.tradSentences} 句實戰對話</small>
            </div>
            <div class="fe-kpi-box highlight">
              <small style="font-weight:800;color:var(--success);">四引擎減法後白痴指數</small>
              <div class="fe-kpi-num">${prune.prunedIdiotIndex} <small style="font-size:0.82rem;">小時／可用句</small></div>
              <small style="color:var(--text-muted);">僅投入 ${prune.prunedHours} 小時裂變 ${prune.prunedSentences}+ 句真實表達</small>
            </div>
            <div class="fe-kpi-box">
              <small style="font-weight:800;color:var(--primary);">⚡ 認知效率加速倍率</small>
              <div class="fe-kpi-num">${prune.speedup}× <small style="font-size:0.82rem;">倍提速</small></div>
              <small style="color:var(--text-muted);">第 0 階語音與骨架暖身建議：${prune.preheatHours} 小時｜反帕金森期限：${prune.deadlineDays} 天</small>
            </div>
          </div>

          <div class="fe-dual-list">
            <div class="fe-prune-panel emphasize">
              <strong style="color:var(--success);">✅ 強調保留核心（Emphasize · 80% 火力集中區）</strong>
              <ul>
                ${prune.emphasizeList.map(it => `<li>${esc(it)}</li>`).join('')}
              </ul>
            </div>
            <div class="fe-prune-panel exclude">
              <strong style="color:var(--primary);">✂️ 果斷延後清單（Exclude · 現階段直接刪除防分心）</strong>
              <ul>
                ${prune.excludeList.map(it => `<li>${esc(it)}</li>`).join('')}
              </ul>
              <div style="margin-top:0.65rem;padding-top:0.55rem;border-top:1px dashed var(--border-color);font-size:0.81rem;color:var(--text-muted);">
                🧪 <strong>馬斯克 10% 補回檢驗：</strong>${esc(prune.tenPercentRestoreNote)}
              </div>
            </div>
          </div>

          <details style="margin-top:0.9rem;">
            <summary style="cursor:pointer;font-weight:800;font-size:0.88rem;color:var(--accent);">🔩 展開檢視：本站每個模組如何通過《馬斯克五步工作法》工程過濾？</summary>
            <div style="margin-top:0.6rem;display:grid;gap:0.45rem;">
              ${musk.fiveSteps.map(st => `
                <div style="padding:0.55rem 0.8rem;background:var(--background);border:1px solid var(--border-color);border-radius:8px;font-size:0.85rem;">
                  <strong>${esc(st.title)}：</strong>${esc(st.desc)}
                </div>
              `).join('')}
            </div>
          </details>
        </div>
      ` : ''}

      <div class="ultra-card">
        <h3>📐 印尼語知識三欄自動分類器（概念 ／ 事實 ／ 程序）</h3>
        <p class="ultra-card-sub">一眼看清印尼語中哪些要「理解邏輯」、哪些靠「SRS 事實記憶」、哪些必須靠「開口與掃讀程序化」——避免拿錯工具事倍功半！</p>
        <div class="three-col-grid">
          ${ml.threeColumns.map(col => `
            <div class="three-col-box">
              <span class="ultra-pill ${col.color}">${esc(col.type)}</span>
              <small style="font-weight:700;color:var(--text-muted);">${esc(col.badge)}</small>
              <ul>
                ${col.items.map(it => `<li>${esc(it)}</li>`).join('')}
              </ul>
              <div style="margin-top:auto;padding-top:0.55rem;font-size:0.82rem;font-weight:700;color:var(--primary);border-top:1px solid var(--border-color);">
                🛠️ 對應戰術：${esc(col.tactic)}
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="ultra-card">
        <h3>🗓️ 反帕金森衝刺排程 ＆ 第 6 階段結案三路徑分流</h3>
        <p class="ultra-card-sub">設定緊迫但非災難性的完成期限（避免任務如氣體無止境膨脹），達標後依你的生命階段選擇結案路徑！</p>
        <div class="ultra-subtabs" style="margin-top:0;margin-bottom:1rem;">
          ${ml.sprints.map(sp => `
            <button type="button" class="ultra-subtab-btn ${sp.id === sprint.id ? 'active' : ''}" data-pick-sprint="${sp.id}">
              ${esc(sp.title.split('（')[0])}
            </button>
          `).join('')}
        </div>

        <div style="margin-bottom:0.9rem;">
          <strong style="font-size:1.05rem;">${esc(sprint.title)}</strong>
          <div style="font-size:0.86rem;color:var(--accent);font-weight:700;margin-top:0.15rem;">⏱️ ${esc(sprint.duration)}</div>
          <p style="margin:0.25rem 0 0;font-size:0.88rem;color:var(--text-muted);">🎯 目標：${esc(sprint.goal)}</p>
        </div>

        ${sprint.days.map((d, idx) => {
          const ckKey = `${sprint.id}:${idx}`;
          const checked = !!state.sprintChecks[ckKey];
          return `
            <div class="sprint-day-row ${checked ? 'checked' : ''}">
              <label style="display:flex;align-items:center;gap:0.65rem;cursor:pointer;flex:1;">
                <input type="checkbox" data-sprint-check="${ckKey}" ${checked ? 'checked' : ''} />
                <span><strong>${esc(d.day)}：</strong>${esc(d.title)}</span>
              </label>
              <button type="button" class="ultra-btn" data-jump-view="${d.targetView}">前往執行 →</button>
            </div>
          `;
        }).join('')}

        ${offRamps.length ? `
          <hr style="border:none;border-top:1px solid var(--border-color);margin:1.1rem 0;" />
          <h4 style="margin:0 0 0.55rem;">🏁 第 6 階段：專案達標結案分流（維持 ／ 快速重學 ／ 專業精通）</h4>
          <div class="three-col-grid">
            ${offRamps.map(or => `
              <div class="three-col-box" style="${state.offRampChoice === or.id ? 'border-color:var(--success);background:var(--success-light);' : ''}">
                <strong>${or.icon} ${esc(or.title)}</strong>
                <small style="color:var(--text-muted);">${esc(or.when)}</small>
                <p style="margin:0;font-size:0.84rem;line-height:1.5;">${esc(or.action)}</p>
                <button type="button" class="ultra-btn ${state.offRampChoice === or.id ? 'success' : ''}" style="margin-top:auto;" data-pick-offramp="${or.id}">
                  ${state.offRampChoice === or.id ? '✓ 目前選定路徑' : '設為我的結案路徑'}
                </button>
              </div>
            `).join('')}
          </div>
          <div style="margin-top:0.85rem;display:flex;justify-content:flex-end;">
            <button type="button" class="ultra-btn" data-act="export-four-engine-json">📦 匯出個人骨架 ＋ SRS ＋ 問題筆記本 JSON 備份包</button>
          </div>
        ` : ''}
      </div>
    `;
  }

  function render13WeekAndConflicts() {
    const ns = data.nineSource;
    if (!ns) return '';
    const cp = getContentProgressSummary();

    return `
      <div class="ultra-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.65rem;">
          <div>
            <span class="ultra-pill success">📊 清野孝彌「內容型目標進度條」× 鐵則三「週日骨牌失敗緩衝日」</span>
            <h3 style="margin-top:0.35rem;">拒絕「每天坐滿 30 分鐘」的假努力：越專注完成內容，越快贏回自由時間！</h3>
          </div>
          <span class="ultra-pill ${cp.sundayBufferActive ? 'warning' : 'accent'}">
            ${cp.sundayBufferActive ? '🛡️ 今日為週日骨牌緩衝日（自由補進度或無罪惡感休養！）' : '🗓️ 週一～週六推進日（週日自動享有免費骨牌緩衝保護）'}
          </span>
        </div>

        <div class="fe-kpi-grid">
          <div class="fe-kpi-box highlight">
            <small style="font-weight:800;color:var(--success);">📦 已攻克內容單元總數</small>
            <div class="fe-kpi-num">${cp.completedUnits} <small style="font-size:0.82rem;">單元／句組</small></div>
            <small style="color:var(--text-muted);">12金句 + 50骨架 + 20動詞 + 閉環輸出 + 逆翻譯</small>
          </div>
          <div class="fe-kpi-box">
            <small style="font-weight:800;color:var(--primary);">⚡ 1 秒內閃電提取詞數</small>
            <div class="fe-kpi-num">${cp.oneSecWordCount} <small style="font-size:0.82rem;">詞 (千層派 Lv.${cp.milleLayers}/10)</small></div>
            <small style="color:var(--text-muted);">逼近母語者 0.2–1.0 秒直覺反應</small>
          </div>
          <div class="fe-kpi-box">
            <small style="font-weight:800;color:var(--accent);">📖 最佳無中譯閱讀速率</small>
            <div class="fe-kpi-num">${cp.bestWpm || '—'} <small style="font-size:0.82rem;">WPM</small></div>
            <small style="color:var(--text-muted);">語音辨識實戰及格：${cp.asrPassed}/5 關</small>
          </div>
        </div>
      </div>

      <div class="ultra-card">
        <span class="ultra-pill purple">🌀 第 6.1 章 · 九大來源收斂「13 週（3 個月）螺旋式實戰課表與過關檢核」</span>
        <h3 style="margin-top:0.4rem;">從零基礎「泡腦子＋12 句解剖」到第 13 週「無字幕原聲解鎖」完整路徑</h3>
        <p class="ultra-card-sub">點擊右側按鈕可直接跳轉該週對應的本站實戰工具；達成「階段過關檢核標準（Exit Criteria）」即可勾選推進：</p>

        ${ns.thirteenWeekBlueprint.map(wk => {
          const checked = !!state.weekExitChecks[wk.id];
          return `
            <div class="sprint-day-row ${checked ? 'checked' : ''}" style="align-items:flex-start;">
              <label style="display:flex;align-items:flex-start;gap:0.65rem;cursor:pointer;flex:1;">
                <input type="checkbox" data-week-exit="${wk.id}" ${checked ? 'checked' : ''} style="margin-top:0.3rem;" />
                <div>
                  <div><span class="ultra-pill accent" style="margin-right:0.4rem;">${esc(wk.weeks)}</span><strong>${esc(wk.module)}</strong></div>
                  <div style="font-size:0.85rem;color:var(--text-main);margin-top:0.3rem;line-height:1.5;">🛠️ <strong>執行整合：</strong>${esc(wk.methods)}</div>
                  <div style="font-size:0.83rem;color:var(--success);font-weight:700;margin-top:0.2rem;">🏁 過關檢核：${esc(wk.exitCriteria)}</div>
                </div>
              </label>
              <button type="button" class="ultra-btn primary" data-week-go-view="${wk.targetView}" data-week-go-sub="${wk.targetSub}">直達工具 →</button>
            </div>
          `;
        }).join('')}
      </div>

      <div class="ultra-card">
        <span class="ultra-pill warning">⚖️ 第 6.2 章 · 跨來源四大方法論表面衝突協調與適用邊界矩陣</span>
        <h3 style="margin-top:0.4rem;">為什麼大師主張看似相反？因為它們分別掌管「不同階段與不同認知目標」！</h3>
        <div class="fe-dual-list">
          ${ns.conflictMatrix.map(cm => `
            <div class="fe-prune-panel emphasize">
              <strong style="color:var(--primary);font-size:0.96rem;">${esc(cm.conflict)}</strong>
              <p style="margin:0.35rem 0;font-size:0.83rem;color:var(--text-muted);">${esc(cm.sides)}</p>
              <div style="font-size:0.86rem;font-weight:700;color:var(--text-main);line-height:1.55;">✅ ${esc(cm.resolution)}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  function renderFocusTimer() {
    const presets = [
      { min: 1, label: '⚡ 1 分鐘勞動興奮啟動', desc: '粂原圭太郎《成癮式學習法》核心：人類是「先動起來大腦才分泌多巴胺」！只做 60 秒立刻破除拖延！' },
      { min: 5, label: '🚀 5 分鐘啟動法則', desc: '對抗拖延！告訴自己只練 5 分鐘就好，輕鬆跨過啟動阻力。' },
      { min: 10, label: '🧠 10 分鐘費曼掙扎計時', desc: '遇到長難句或語法卡關時，強迫自己先推敲 10 分鐘不偷看答案！' },
      { min: 25, label: '🍅 25 分鐘番茄鐘', desc: '高度專注 25 分鐘（關閉手機與通知），休息 5 分鐘。' },
      { min: 50, label: '🔥 50 分鐘深度區塊', desc: 'Ultralearning 黃金區塊：前 20 分閱讀輸入、後 30 分開口輸出與鑽研！' }
    ];
    const hacks = data.nineSource?.addictionHacks;
    const pledge = state.pledge || hacks?.defaultPledge || { toDo: '', notToDo: '', vision: '', cheatSheet: '' };

    return `
      <div class="ultra-card" style="text-align:center;">
        <span class="ultra-pill warning">🔥 第 5 章 · 粂原圭太郎《成癮式學習法》「投入大於效率」× 勞動興奮啟動器</span>
        <h3 style="justify-content:center;margin-top:0.4rem;">⏱️ 1 分鐘勞動興奮啟動 ＆ 深度專注區塊計時器</h3>
        <p class="ultra-card-sub">別當不斷換教材的「學習方法收藏家」！沒動力時直接點<strong>「⚡ 1 分鐘勞動興奮啟動」</strong>，也可以邊走路邊唸或躲進無誘惑狹窄角落啟動<strong>彩色浴效應</strong>。</p>
        <div class="ultra-subtabs" style="justify-content:center;margin-bottom:0.8rem;">
          ${presets.map(p => `
            <button type="button" class="ultra-subtab-btn ${ui.timerMode === p.min ? 'active' : ''}" data-timer-preset="${p.min}">
              ${p.label}
            </button>
          `).join('')}
        </div>
        <div class="focus-timer-display" id="ultra-timer-clock">${formatMMSS(ui.timerRemaining)}</div>
        <p style="color:var(--text-muted);font-size:0.88rem;margin:0 0 1rem;">
          ${esc((presets.find(p => p.min === ui.timerMode) || presets[0]).desc)}
        </p>
        <div style="display:flex;justify-content:center;gap:0.65rem;flex-wrap:wrap;">
          <button type="button" class="ultra-btn primary" data-act="timer-toggle">
            ${ui.timerRunning ? '⏸️ 暫停計時' : '▶️ 立即啟動多巴胺專注'}
          </button>
          <button type="button" class="ultra-btn" data-act="timer-reset">🔄 重設</button>
        </div>
      </div>

      ${hacks ? `
        <div class="ultra-card">
          <h3>🔗 日常習慣堆疊掛載點（清野孝彌同時推進多語的時間駭客）</h3>
          <p class="ultra-card-sub">不用戒手機，而是把手機設為印尼語，並將聽讀直接掛在每天必定發生的生理習慣後面：</p>
          ${hacks.habitAnchors.map(ha => `
            <div class="sprint-day-row ${state.habitStackChecks[ha.id] ? 'checked' : ''}">
              <label style="display:flex;align-items:center;gap:0.65rem;cursor:pointer;flex:1;">
                <input type="checkbox" data-habit-check="${ha.id}" ${state.habitStackChecks[ha.id] ? 'checked' : ''} />
                <span><strong>${esc(ha.trigger)} → </strong>${esc(ha.action)}</span>
              </label>
            </div>
          `).join('')}
        </div>

        <div class="ultra-card">
          <h3>📝 成癮承諾三欄（要做 ／ 決定不做 ／ 實現畫面）＆ 極限一頁小抄濃縮器</h3>
          <p class="ultra-card-sub">粂原圭太郎發現「做一頁極限小抄」強迫大腦在有限空間提煉最核心重點，做完小抄的瞬間其實就已經全學會了！</p>
          <div style="display:grid;gap:0.65rem;">
            <div>
              <label style="font-size:0.84rem;font-weight:800;color:var(--success);">✅ 要做的內容型目標 (To-Do)：</label>
              <input type="text" id="fe-pledge-todo" value="${esc(pledge.toDo)}" style="width:100%;padding:0.55rem 0.8rem;border:1.5px solid var(--border-color);border-radius:8px;background:var(--background);color:var(--text-main);box-sizing:border-box;" />
            </div>
            <div>
              <label style="font-size:0.84rem;font-weight:800;color:var(--primary);">✂️ 為省出時間決定不做的事 (Not-To-Do)：</label>
              <input type="text" id="fe-pledge-nottodo" value="${esc(pledge.notToDo)}" style="width:100%;padding:0.55rem 0.8rem;border:1.5px solid var(--border-color);border-radius:8px;background:var(--background);color:var(--text-main);box-sizing:border-box;" />
            </div>
            <div>
              <label style="font-size:0.84rem;font-weight:800;color:var(--accent);">🌟 13 週後目標實現的具象五感畫面 (Vision)：</label>
              <input type="text" id="fe-pledge-vision" value="${esc(pledge.vision)}" style="width:100%;padding:0.55rem 0.8rem;border:1.5px solid var(--border-color);border-radius:8px;background:var(--background);color:var(--text-main);box-sizing:border-box;" />
            </div>
            <div>
              <label style="font-size:0.84rem;font-weight:800;color:var(--purple);">📄 我的極限一頁救命小抄（只准留最關鍵的 6 條印尼語公式！）：</label>
              <textarea id="fe-pledge-cheatsheet" class="output-textarea" style="min-height:125px;">${esc(pledge.cheatSheet)}</textarea>
            </div>
            <div style="display:flex;align-items:center;gap:0.6rem;">
              <button type="button" class="ultra-btn primary" data-act="save-pledge">💾 儲存成癮承諾與極限小抄</button>
              <span id="fe-pledge-msg" style="font-size:0.84rem;font-weight:800;color:var(--success);"></span>
            </div>
          </div>
        </div>
      ` : ''}
    `;
  }

  function renderSrsDeck() {
    const allCards = Object.values(state.srs);
    const due = getDueSrsCards();
    const cur = due[ui.srsIdx] || due[0];
    const qbSeeds = data.fourEngine?.questionBookSeeds || [];
    const qbAll = [...(state.questionBook || []), ...qbSeeds];

    return `
      <div class="ultra-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.6rem;margin-bottom:0.85rem;">
          <div>
            <h3>🧠 模組 2.5 · 閉卷主動提取 SRS × 視覺記憶術（1 / 3 / 7 / 14 / 30 天）</h3>
            <p class="ultra-card-sub" style="margin:0;">拒絕輕鬆選擇題！翻面前先在輸入框<strong>閉卷寫下／說出提取答案（Free Recall）</strong>，並綁定<strong>視覺記憶術畫面錨點（Scott Young 實測留存率 2×）</strong>。</p>
          </div>
          <span class="ultra-pill accent">總卡數 ${allCards.length} · 今日到期 ${due.length}</span>
        </div>

        ${allCards.length === 0 ? `
          <div class="srs-card-box">
            <p style="font-weight:700;margin:0 0 0.75rem;">目前尚未收藏任何 SRS 卡片！</p>
            <p style="font-size:0.88rem;color:var(--text-muted);margin:0 0 1rem;">建議先一鍵匯入 10 個最高頻骨架詞，或將下方「問題筆記本」與「新聞 3+ 高頻活詞」匯入 SRS。</p>
            <button type="button" class="ultra-btn primary" data-act="seed-srs">⚡ 一鍵匯入前 10 個核心骨架詞到 SRS</button>
          </div>
        ` : due.length === 0 ? `
          <div class="srs-card-box">
            <div style="font-size:2rem;">🎉</div>
            <h4 style="margin:0.35rem 0;">今日到期的 SRS 卡片已全部清空！</h4>
            <p style="font-size:0.88rem;color:var(--text-muted);">記憶正處於穩定上升曲線。可在下方「問題筆記本」新增自我提問卡或去平行閱讀吸收新語料！</p>
          </div>
        ` : `
          <div class="srs-card-box" data-no-indo-tip="${ui.srsRevealed ? '' : '1'}">
            <span class="ultra-pill">第 1 步：閉卷主動提取（Free Recall · 間隔等級 Lv.${(cur.level || 0) + 1}）</span>
            <div style="font-size:1.55rem;font-weight:900;color:var(--primary);margin:0.9rem 0 0.5rem;">${esc(cur.front)}</div>
            <button type="button" class="ultra-btn" data-ultra-say="${esc(cur.front)}" style="margin-bottom:0.75rem;">🔊 聽發音線索</button>
            ${!ui.srsRevealed ? `
              <div style="max-width:520px;margin:0 auto 0.75rem;">
                <input type="text" id="ultra-srs-recall-input" value="${esc(ui.srsDraft)}" placeholder="閉卷試寫意思或造一個短句（合意困難讓記憶深 2 倍）..." style="width:100%;padding:0.6rem 0.85rem;border:1.5px solid var(--border-color);border-radius:8px;background:var(--surface);color:var(--text-main);box-sizing:border-box;" />
              </div>
              <div>
                <button type="button" class="ultra-btn primary" data-act="srs-reveal">我已完成閉卷提取，翻面核對 →</button>
              </div>
            ` : `
              ${ui.srsDraft ? `<div style="font-size:0.84rem;color:var(--accent);font-weight:700;margin-bottom:0.45rem;">✍️ 你的閉卷提取：${esc(ui.srsDraft)}</div>` : ''}
              <div style="background:var(--surface);border:1px solid var(--border-color);border-radius:var(--radius-sm);padding:0.9rem;margin-top:0.4rem;text-align:left;">
                <div style="font-size:1.05rem;font-weight:800;color:var(--text-main);">${esc(cur.back)}</div>
                ${cur.note ? `<div style="font-size:0.85rem;color:var(--text-muted);margin-top:0.3rem;">💡 ${esc(cur.note)}</div>` : ''}
                ${cur.visualHook ? `<div style="font-size:0.85rem;color:var(--purple);font-weight:700;margin-top:0.35rem;">${esc(cur.visualHook)}</div>` : ''}
                <div style="margin-top:0.6rem;display:flex;gap:0.4rem;flex-wrap:wrap;">
                  <input type="text" id="ultra-srs-hook-input" value="${esc(cur.visualHook || '')}" placeholder="🖼️ 加上你的誇張視覺記憶畫面（例：想像空盤子放沙漏 = belum）..." style="flex:1 1 240px;padding:0.45rem 0.7rem;border:1px solid var(--border-color);border-radius:6px;background:var(--background);color:var(--text-main);font-size:0.82rem;" />
                  <button type="button" class="ultra-btn" data-save-srs-hook="${esc(cur.id)}">💾 存視覺錨點</button>
                </div>
              </div>
              <div style="display:flex;justify-content:center;gap:0.65rem;margin-top:0.9rem;flex-wrap:wrap;">
                <button type="button" class="ultra-btn" data-srs-grade="0">↻ 提取失敗（重設間隔再練）</button>
                <button type="button" class="ultra-btn success" data-srs-grade="1">✓ 閉卷提取成功（排至 ${SRS_DAYS[Math.min(SRS_DAYS.length - 1, (cur.level ?? 0) + 1)]} 天後）</button>
              </div>
            `}
          </div>
        `}
      </div>

      <div class="ultra-card">
        <h3>📓 問題筆記本（Question-Book Method · 把抄筆記改為自我提問！）</h3>
        <p class="ultra-card-sub">《Ultralearning》實證：抄寫文法筆記只是被動搬運；<strong>把每個學到的句型改寫成「考自己的問題」＋「誇張視覺記憶畫面」</strong>，每次打開先閉眼回答再點開核對，並一鍵同步至 SRS！</p>

        <div style="display:grid;gap:0.5rem;margin-bottom:1rem;padding:0.95rem;background:var(--background);border:1.5px solid var(--border-color);border-radius:var(--radius-md);">
          <strong style="font-size:0.9rem;">➕ 新增我的「自我提問 ＋ 視覺記憶錨點」卡片（自動同步至 SRS）：</strong>
          <input type="text" id="qb-q-input" placeholder="提問（例：要表達『這件白衣服』為什麼不能說 ini putih baju？）" style="padding:0.55rem 0.8rem;border:1.5px solid var(--border-color);border-radius:8px;background:var(--surface);color:var(--text-main);" />
          <input type="text" id="qb-a-input" placeholder="閉卷答案（例：D-M 主角在前法則 → baju putih ini！）" style="padding:0.55rem 0.8rem;border:1.5px solid var(--border-color);border-radius:8px;background:var(--surface);color:var(--text-main);" />
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
            <input type="text" id="qb-hook-input" placeholder="🖼️ 視覺記憶畫面（例：想像白襯衫站在聚光燈最前面當主角！）" style="flex:1 1 240px;padding:0.55rem 0.8rem;border:1.5px solid var(--border-color);border-radius:8px;background:var(--surface);color:var(--text-main);" />
            <button type="button" class="ultra-btn primary" data-act="add-qb-item">+ 存入問題筆記本 & SRS</button>
          </div>
        </div>

        ${qbAll.map(item => {
          const opened = !!ui.qbOpenIds[item.id];
          const srsKey = `qb:${item.id}`;
          const inSrs = !!state.srs[srsKey];
          return `
            <div class="guess-card" style="margin-top:0.6rem;">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.6rem;flex-wrap:wrap;">
                <strong style="color:var(--text-main);font-size:0.94rem;">❓ ${esc(item.question)}</strong>
                <div style="display:flex;gap:0.4rem;">
                  <button type="button" class="ultra-btn" data-toggle-qb="${esc(item.id)}">${opened ? '🙈 遮住答案' : '👁️ 先想好再核對'}</button>
                  <button type="button" class="ultra-btn ${inSrs ? 'success' : ''}" data-sync-qb-srs="${esc(item.id)}" ${inSrs ? 'disabled' : ''}>${inSrs ? '✓ 已在 SRS' : '+ 排入 SRS'}</button>
                </div>
              </div>
              ${opened ? `
                <div style="margin-top:0.6rem;padding-top:0.55rem;border-top:1px solid var(--border-color);font-size:0.88rem;">
                  <div style="font-weight:800;color:var(--success);">✅ ${esc(item.answer)}</div>
                  ${item.visualHook ? `<div style="margin-top:0.3rem;color:var(--purple);font-weight:700;">${esc(item.visualHook)}</div>` : ''}
                </div>
              ` : ''}
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderFeynmanAndOctalysisStudio() {
    const feynTopics = data.fourEngine?.feynmanTopics || [];
    const curTopic = feynTopics.find(t => t.id === state.feynmanTopicId) || feynTopics[0];
    const prevSub = curTopic ? state.feynmanSubmissions[curTopic.id] : null;
    const isUnlocked = curTopic ? (!!ui.struggleUnlockedTopics[curTopic.id] || !!prevSub?.passed) : false;

    const oct = data.fourEngine?.octalysis;
    const gj = window.IndoGameJuice;
    const metrics = gj?.getStrategyMetrics?.() || {
      journey: { id: 'discovery', name: '1. 發現階段 (Discovery)', drives: 'CD7+CD1' },
      player: { id: 'explorer', name: '探索者 (Explorer)', hat: 'CD3+CD7' },
      winStates: 0,
      ikeaAssets: 0,
      speakingLoops: 0,
      dictFreeReads: 0,
      srsRetrievals: 0
    };
    const activePlayerCard = (oct?.playerTypes || []).find(p => p.id === metrics.player.id) || oct?.playerTypes?.[0];

    return `
      <div class="ultra-card">
        <span class="ultra-pill purple">🧑‍🏫 模組 2.6 · 蘇格拉底＋費曼直覺驗收白板 × 10 分鐘掙扎護盾（紅線四落地）</span>
        <h3 style="margin-top:0.4rem;">打破「理解錯覺」：用極簡白話＋實例講清楚底層邏輯</h3>
        <p class="ultra-card-sub">遇到語法差異立刻看詳解只會產生「我看懂了」的假象！<strong>參考解答已被 10 分鐘掙扎護盾鎖定</strong>——請先選一道核心概念，用自己的話（支援語音口述或打字）講給不懂印尼語的新手聽，系統將以蘇格拉底提問幫你定位盲區！</p>

        <div class="ultra-subtabs" style="margin-top:0;margin-bottom:0.9rem;">
          ${feynTopics.map(tp => {
            const sub = state.feynmanSubmissions[tp.id];
            return `
              <button type="button" class="ultra-subtab-btn ${tp.id === curTopic?.id ? 'active' : ''}" data-pick-feynman="${tp.id}">
                ${esc(tp.title.split('：')[0])} ${sub?.passed ? '✅' : ''}
              </button>
            `;
          }).join('')}
        </div>

        ${curTopic ? `
          <div class="fe-struggle-banner">
            <div>
              <strong>⏳ 10 分鐘合意困難掙扎計時器：<span id="fe-struggle-clock">${formatMMSS(ui.struggleSecLeft)}</span></strong>
              <div style="font-size:0.81rem;color:var(--text-muted);">卡殼時先對照蘇格拉底線索自行推導，完成白話提交或掙扎倒數結束才解鎖基準直覺。</div>
            </div>
            <div style="display:flex;gap:0.45rem;">
              <button type="button" class="ultra-btn primary" data-act="toggle-struggle-timer">${ui.struggleRunning ? '⏸️ 暫停掙扎計時' : '▶️ 啟動 10 分鐘掙扎計時'}</button>
              <button type="button" class="ultra-btn" data-act="reset-struggle-timer">🔄 重設</button>
            </div>
          </div>

          <div class="output-prompt-box">
            <strong style="font-size:1.04rem;color:var(--text-main);">${esc(curTopic.title)}</strong>
            <p style="margin:0.4rem 0 0;font-size:0.9rem;color:var(--text-muted);">${esc(curTopic.prompt)}</p>
          </div>

          <textarea id="fe-feynman-input" class="output-textarea" placeholder="請用最簡單的白話解釋底層規則，並附上你自己舉的印尼語對比例句...">${esc(ui.feynmanDraft || prevSub?.text || '')}</textarea>
          <div style="display:flex;gap:0.55rem;flex-wrap:wrap;margin-top:0.55rem;">
            <button type="button" class="ultra-btn primary" data-act="submit-feynman-eval">🔍 提交白話解釋，進行蘇格拉底缺口驗收</button>
            <button type="button" class="ultra-btn" data-act="show-socratic-hint">🤔 卡住了？給我最小蘇格拉底線索（不劇透答案）</button>
          </div>

          ${ui.feynmanEval ? `
            <div class="diagnosis-box">
              <strong style="color:${ui.feynmanEval.passed ? 'var(--success)' : 'var(--warning)'};">${esc(ui.feynmanEval.feedback)}</strong>
              <div style="font-size:0.86rem;color:var(--purple);font-weight:700;">${esc(ui.feynmanEval.socraticHint)}</div>
              ${(isUnlocked || ui.feynmanEval.passed) ? `
                <div class="diagnosis-ref" style="border-color:var(--success);">
                  <strong>${esc(curTopic.modelIntuition)}</strong>
                </div>
              ` : '<small style="color:var(--text-muted);">🔒 基準直覺仍受掙扎護盾保護中——補上上方缺少的概念關鍵詞再提交一次即可解鎖！</small>'}
            </div>
          ` : ''}
        ` : ''}
      </div>

      ${oct ? `
        <div class="ultra-card">
          <span class="ultra-pill accent">🎮 第 2 & 4 章 · 周郁凱八角框架策略資訊板 × 四階段玩家旅程 × 巴托四型玩家動態適配</span>
          <h3 style="margin-top:0.4rem;">人本動機調控儀表板（白帽創造樂趣主導 · 拒絕過度辯證與黑帽罰款效應）</h3>

          <div class="fe-journey-stepper">
            ${oct.journeyStages.map(js => `
              <div class="fe-journey-step ${metrics.journey.id === js.id ? 'current' : ''}">
                <div style="font-weight:900;color:var(--text-main);margin-bottom:0.25rem;">
                  ${esc(js.name)} ${metrics.journey.id === js.id ? '<span class="ultra-pill success" style="font-size:0.68rem;">目前所在</span>' : ''}
                </div>
                <div style="font-size:0.76rem;color:var(--purple);font-weight:800;margin-bottom:0.3rem;">${esc(js.drives)}</div>
                <div style="font-size:0.78rem;color:var(--text-muted);line-height:1.45;">${esc(js.design)}</div>
              </div>
            `).join('')}
          </div>

          <h4 style="margin:1rem 0 0.45rem;">🎭 切換你的學習者動機人格（Level-3 Bartle × Amy Jo Kim 社交行動矩陣）：</h4>
          <div class="ultra-subtabs" style="margin-top:0;margin-bottom:0.8rem;">
            ${oct.playerTypes.map(pt => `
              <button type="button" class="ultra-subtab-btn ${metrics.player.id === pt.id ? 'active' : ''}" data-set-ptype="${pt.id}">
                ${pt.icon} ${esc(pt.name)}
              </button>
            `).join('')}
          </div>

          ${activePlayerCard ? `
            <div class="sandbox-live-stage" style="margin-bottom:1rem;">
              <div style="font-size:0.8rem;font-weight:800;color:var(--purple);">${esc(activePlayerCard.matrix)}</div>
              <h4 style="margin:0.3rem 0;font-size:1.06rem;">${activePlayerCard.icon} ${esc(activePlayerCard.questTitle)}</h4>
              <p style="margin:0 0 0.45rem;font-size:0.87rem;color:var(--text-muted);">${esc(activePlayerCard.tagline)}｜<strong>AI 回饋語氣適配：</strong>${esc(activePlayerCard.coachTone)}</p>
              <button type="button" class="ultra-btn primary" data-ptype-go="${activePlayerCard.id}" data-jump-view="${activePlayerCard.targetView}">
                ${esc(activePlayerCard.ctaLabel)}
              </button>
            </div>
          ` : ''}

          <h4 style="margin:0.9rem 0 0.45rem;">📊 八角框架策略資訊板（Octalysis Strategy Dashboard 五大構面即時數據）</h4>
          <div class="fe-kpi-grid">
            <div class="fe-kpi-box">
              <small style="font-weight:800;color:var(--primary);">1. 業務與學習指標</small>
              <div style="font-weight:900;font-size:0.96rem;">開口閉環 ${state.outputLocked.length} 句 · 無字典閱讀 ${metrics.dictFreeReads} 次</div>
              <small style="color:var(--text-muted);">聚焦真實語境開口率與零字典掃描率</small>
            </div>
            <div class="fe-kpi-box">
              <small style="font-weight:800;color:var(--accent);">2. 破關狀態 (Win-States)</small>
              <div style="font-weight:900;font-size:0.96rem;">累計達成 ${metrics.winStates} 次高直接性破關</div>
              <small style="color:var(--text-muted);">骨架反射 ${state.masteredSkeleton.length}/50 · SRS 提取 ${metrics.srsRetrievals} 次</small>
            </div>
            <div class="fe-kpi-box highlight">
              <small style="font-weight:800;color:var(--success);">3. IKEA 效應個人語料資產</small>
              <div style="font-weight:900;font-size:0.96rem;">自創句 ${metrics.ikeaAssets} 句 · 報紙活詞 ${state.harvestedLiveWords.length} 個</div>
              <small style="color:var(--text-muted);">CD3 創造力 ＋ CD4 所有權長期留存核心</small>
            </div>
          </div>
        </div>
      ` : ''}
    `;
  }

  function renderAiPromptStudio() {
    const spec = data.fourEngine?.aiPromptEngineering;
    if (!spec) return '';
    const ctx = buildAiTelemetryContext();
    const compiledPrompt = compileSystemPrompt(ui.aiModeId);
    const curMode = spec.modes.find(m => m.id === ui.aiModeId) || spec.modes[0];
    const activeLintText = ui.linterInput || compiledPrompt;
    const lintRes = ui.linterReport || lintPromptAgainstRedLines(activeLintText);

    const simPool = data.outputScenarios || [];
    const simSc = simPool[ui.simIdx % simPool.length] || simPool[0];

    return `
      <div class="ultra-card">
        <span class="ultra-pill warning">🤖 第 5 章核心落地 · 六維上下文遙測狀態注入 × 五大標準化 System Prompt 編譯器</span>
        <h3 style="margin-top:0.4rem;">AI 教練 Prompt 工程與本機學習遙測注入中心</h3>
        <p class="ultra-card-sub">防止 AI 退化成「過度討好的無效陪聊機器人」或「炫技傳統文法老師」！系統自動讀取你在本站的<strong>真實骨架進度、錯誤歸因遙測與玩家動機標籤</strong>，動態編譯可直接貼入 ChatGPT / Claude / Gemini 的生產級 System Prompt：</p>

        <h4 style="margin:0 0 0.45rem;font-size:0.95rem;">📡 5.1 即時讀取之六大 Prompt 上下文狀態參數（Live Telemetry Variables）：</h4>
        <div class="fe-redline-grid" style="margin-bottom:1rem;">
          ${spec.contextDimensions.map(dim => `
            <div class="fe-redline-card pass">
              <div style="font-size:0.75rem;font-weight:800;color:var(--purple);">${esc(dim.source)}</div>
              <strong style="font-size:0.88rem;color:var(--text-main);">${esc(dim.label)}</strong>
              <div style="font-size:0.82rem;color:var(--primary);font-weight:700;line-height:1.45;">${esc(ctx[dim.key] || '')}</div>
            </div>
          `).join('')}
        </div>

        <h4 style="margin:0.8rem 0 0.45rem;font-size:0.95rem;">🛠️ 5.2 選擇五大核心場景 Prompt 設計模式：</h4>
        <div class="ultra-subtabs" style="margin-top:0;margin-bottom:0.8rem;">
          ${spec.modes.map(m => `
            <button type="button" class="ultra-subtab-btn ${m.id === curMode.id ? 'active' : ''}" data-pick-ai-mode="${m.id}">
              ${esc(m.name.split(' (')[0])}
            </button>
          `).join('')}
        </div>

        <div style="padding:0.75rem 0.95rem;background:var(--background);border:1px solid var(--border-color);border-radius:8px;margin-bottom:0.65rem;font-size:0.86rem;">
          <strong>對應模組：</strong>${esc(curMode.targetModule)}｜<strong>任務邏輯：</strong>${esc(curMode.desc)}
        </div>

        <textarea id="fe-compiled-prompt-box" class="fe-prompt-code" readonly>${esc(compiledPrompt)}</textarea>
        <div style="margin-top:0.55rem;padding:0.65rem 0.9rem;background:var(--background);border:1px dashed var(--border-color);border-radius:8px;font-size:0.84rem;">
          <strong>💬 建議搭配首輪 User Prompt：</strong><span id="fe-sample-user-prompt">${esc(curMode.userPromptSample)}</span>
        </div>
        <div style="display:flex;gap:0.55rem;flex-wrap:wrap;margin-top:0.65rem;">
          <button type="button" class="ultra-btn primary" data-act="copy-compiled-prompt">📋 一鍵複製完整 System + User Prompt</button>
          <button type="button" class="ultra-btn accent" data-act="lint-current-prompt">🛡️ 送入下方六大防錯紅線自動檢核</button>
          <span id="fe-copy-prompt-msg" style="font-size:0.84rem;font-weight:800;color:var(--success);align-self:center;"></span>
        </div>
      </div>

      ${data.nineSource?.aiThreeStagePipeline ? `
        <div class="ultra-card">
          <span class="ultra-pill accent">🧬 第 4.3 章 · Tim Ferriss × 清野孝彌 × Tammet「AI 三階協作指令閉環」</span>
          <h3 style="margin-top:0.35rem;">從第 1 天「12 句 DNA X 光解剖」到日常「母語預編輯替換」與「散步 20 遍語音閉環」</h3>
          <div class="ultra-subtabs" style="margin-top:0;margin-bottom:0.8rem;">
            ${data.nineSource.aiThreeStagePipeline.map(st => `
              <button type="button" class="ultra-subtab-btn ${ui.aiPipelineStage === st.id ? 'active' : ''}" data-pick-ai-pipeline="${st.id}">
                ${esc(st.badge.split('（')[0])} · ${esc(st.title.slice(0, 16))}...
              </button>
            `).join('')}
          </div>
          ${(() => {
            const curPipe = data.nineSource.aiThreeStagePipeline.find(x => x.id === ui.aiPipelineStage) || data.nineSource.aiThreeStagePipeline[0];
            const dozen = data.nineSource.deconstructionDozen || [];
            const pipePrompt = compileAiThreeStagePrompt(curPipe.id);
            return `
              <div style="padding:0.7rem 0.95rem;background:var(--background);border-left:4px solid var(--accent);border-radius:8px;font-size:0.85rem;margin-bottom:0.7rem;">
                <strong>${esc(curPipe.badge)} — ${esc(curPipe.title)}</strong><br/>
                <span style="color:var(--text-muted);">${esc(curPipe.boundaryRule)}</span>
              </div>
              ${curPipe.id === 'stage_b_preedit' ? `
                <div style="display:grid;gap:0.5rem;margin-bottom:0.7rem;">
                  <select id="fe-pipe-ferriss-select" style="padding:0.5rem 0.75rem;border:1.5px solid var(--border-color);border-radius:8px;background:var(--surface);color:var(--text-main);font-weight:700;">
                    ${dozen.map((d, idx) => `<option value="${idx}" ${idx === ui.aiFerrissIdx ? 'selected' : ''}>#${d.no} 鋼骨：${esc(d.id)} (${esc(d.engRef)})</option>`).join('')}
                  </select>
                  <input type="text" id="fe-pipe-scene-input" value="${esc(ui.aiCustomSceneZh)}" placeholder="輸入你想表達的真實生活／職場中文句子..." style="padding:0.55rem 0.8rem;border:1.5px solid var(--border-color);border-radius:8px;background:var(--surface);color:var(--text-main);" />
                </div>
              ` : ''}
              <textarea id="fe-pipe-prompt-box" class="fe-prompt-code" style="min-height:155px;" readonly>${esc(pipePrompt)}</textarea>
              <div style="margin-top:0.55rem;display:flex;gap:0.5rem;align-items:center;flex-wrap:wrap;">
                <button type="button" class="ultra-btn primary" data-act="copy-pipeline-prompt">📋 一鍵複製此階段 AI 協作指令</button>
                <span id="fe-copy-pipe-msg" style="font-size:0.84rem;font-weight:800;color:var(--success);"></span>
              </div>
            `;
          })()}
        </div>
      ` : ''}

      <div class="ultra-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;">
          <div>
            <span class="ultra-pill ${lintRes.allPassed ? 'success' : 'warning'}">🛡️ 5.3 六大 Prompt 開發防錯紅線檢核器（通過 ${lintRes.passedCount} / ${lintRes.total} 條）</span>
            <h3 style="margin-top:0.35rem;">上線前強制 Prompt 審查清單（Linter & Guardrail Validator）</h3>
          </div>
          <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
            <button type="button" class="ultra-btn success" data-act="load-good-prompt">✓ 載入合規基準 Prompt</button>
            <button type="button" class="ultra-btn" data-act="load-bad-prompt">⚠️ 載入觸犯六紅線反面教材測試</button>
          </div>
        </div>
        <p class="ultra-card-sub">可貼上任何你自己撰寫的語言家教 Prompt 進行掃描，自動偵測是否誤踩「HAL 9000 討好衝突」、「空洞點數過度辯證」、「黑帽扣分罰款威脅」、「超前劇透炫技」或「漏寫第三步閉書複述狀態機」：</p>

        <textarea id="fe-linter-textarea" class="fe-prompt-code" style="min-height:130px;">${esc(activeLintText)}</textarea>
        <div style="margin-top:0.5rem;">
          <button type="button" class="ultra-btn primary" data-act="run-redline-linter">🔍 立即執行六大紅線合規掃描</button>
        </div>

        <div class="fe-redline-grid">
          ${lintRes.results.map(r => `
            <div class="fe-redline-card ${r.passed ? 'pass' : 'fail'}">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span class="ultra-pill ${r.passed ? 'success' : 'warning'}">${esc(r.code)}</span>
                <strong>${r.passed ? '✅ PASS' : '❌ FAIL'}</strong>
              </div>
              <strong style="font-size:0.9rem;color:var(--text-main);">${esc(r.title)}</strong>
              <div style="font-size:0.82rem;color:var(--text-muted);line-height:1.5;">${esc(r.detail)}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="ultra-card">
        <span class="ultra-pill purple">⚡ 離線免金鑰即刻實測 · 內建六紅線狀態機</span>
        <h3 style="margin-top:0.35rem;">本地端「壞消息優先 × 三步防錯閉環」AI 遙測教練模擬器</h3>
        <p class="ultra-card-sub">無需外部 API Key，直接在瀏覽器內體驗嚴格遵守六大紅線的三輪狀態機教練（第一輪無提示輸出 → 第二輪零討好遙測抓直譯陷阱 → 第三輪遮蔽答案強制閉書複述）：</p>

        <div class="output-prompt-box" data-no-indo-tip="1">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.4rem;">
            <span class="ultra-pill accent">🤖 教練回合 ${ui.simStep} / 3 · 情境：${esc(simSc.context)}</span>
            <button type="button" class="ultra-btn" data-act="sim-next-topic">換一題情境 ↻</button>
          </div>
          <div class="output-prompt-zh">請用印尼語表達：「${esc(simSc.promptZh)}」</div>
          <small style="color:var(--text-muted);">（紅線四＆六保護：僅在已知骨架內測驗，本輪不預先劇透完整印尼語解答）</small>
        </div>

        ${ui.simStep === 1 ? `
          <textarea id="fe-sim-step1-input" class="output-textarea" placeholder="第一輪（自主提取）：請不看提示輸入你的印尼語句子...">${esc(ui.simDraft1)}</textarea>
          <div style="margin-top:0.5rem;">
            <button type="button" class="ultra-btn primary" data-act="sim-submit-step1">送出第一輪 → 接收無關自尊遙測評審</button>
          </div>
        ` : ''}

        ${ui.simStep === 2 && ui.simDiag ? `
          <div class="diagnosis-box">
            <strong>📡 AI 遙測員回饋（紅線一＆二：零空洞讚美，直指結構與母語干擾 · 命中率 ${ui.simDiag.score}%）</strong>
            <div style="font-size:0.85rem;color:var(--text-muted);">你的原始輸入：<code>${esc(ui.simDiag.userRaw || '（空白）')}</code></div>
            ${ui.simDiag.trapHits.length
              ? ui.simDiag.trapHits.map(tr => `<div class="diagnosis-trap">🚨 直譯陷阱攔截：${esc(tr)}</div>`).join('')
              : '<div style="font-size:0.85rem;color:var(--success);font-weight:700;">✓ 未偵測到華語直譯詞序干擾。</div>'}
            ${ui.simDiag.missingKeywords.length
              ? `<div style="font-size:0.85rem;color:var(--warning);font-weight:700;">🔧 缺少核心骨架／詞彙：${esc(ui.simDiag.missingKeywords.join('、'))}</div>`
              : ''}
            <div class="diagnosis-ref">
              <div><strong>🗣️ 道地口語 (Santai)：</strong>${esc(simSc.santai)} <button type="button" class="ultra-btn" data-ultra-say="${esc(simSc.santai)}">🔊</button></div>
              <div style="margin-top:0.3rem;"><strong>📖 標準書面 (Baku)：</strong>${esc(simSc.baku)}</div>
            </div>
            <div>
              <button type="button" class="ultra-btn primary" data-act="sim-enter-step3">🙈 紅線五強制步驟：遮住上方答案，進入第三輪閉書重述 →</button>
            </div>
          </div>
        ` : ''}

        ${ui.simStep === 3 ? `
          <div class="closed-book-shield" data-no-indo-tip="1">
            <strong>🙈 第三輪（紅線五強制閉環）：上方標準句已隱藏！請憑剛才記憶重新打出一遍道地印尼語：</strong>
            <textarea id="fe-sim-step3-input" class="output-textarea" style="margin-top:0.5rem;" placeholder="不看答案，憑記憶重新輸入道地句子...">${esc(ui.simDraft3)}</textarea>
            ${ui.simVerify3 && !ui.simVerify3.passed ? `<div class="diagnosis-trap" style="margin-top:0.5rem;">${esc(ui.simVerify3.reason)}</div>` : ''}
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:0.55rem;">
              <button type="button" class="ultra-btn success" data-act="sim-verify-step3">✓ 提交第三輪主動複述驗收</button>
              <button type="button" class="ultra-btn" data-act="sim-back-step2">👀 退回第二輪再核對一眼</button>
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderAuditAndAbLab() {
    const principles = data.metalearning.ninePrinciples;
    const checkedCount = principles.filter(p => state.auditChecks[p.id]).length;

    return `
      <div class="ultra-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.6rem;">
          <h3>📋 Ultralearning 九大原則每週自我檢核（已達標 ${checkedCount} / 9）</h3>
          <button type="button" class="ultra-btn" data-act="reset-audit">重設本週檢核</button>
        </div>
        <p class="ultra-card-sub">每週花 2 分鐘誠實檢視，未勾選的項目就是你下週進步最快的突破口！</p>
        ${principles.map(p => `
          <div class="audit-row">
            <label style="display:flex;align-items:flex-start;gap:0.6rem;cursor:pointer;flex:1;">
              <input type="checkbox" data-audit-check="${p.id}" ${state.auditChecks[p.id] ? 'checked' : ''} style="margin-top:0.25rem;" />
              <span>
                <strong style="display:block;color:var(--text-main);">${esc(p.name)}</strong>
                <span style="font-size:0.86rem;color:var(--text-muted);">${esc(p.q)}</span>
              </span>
            </label>
            <button type="button" class="ultra-btn" data-jump-view="${p.targetView}">${esc(p.fixLabel)} →</button>
          </div>
        `).join('')}
      </div>

      <div class="ultra-card">
        <h3>✍️ 費曼技巧白話解釋筆記 & A/B 學習實驗紀錄</h3>
        <p class="ultra-card-sub">打破「解釋深度錯覺」：試著用最簡單的白話向不懂印尼語的朋友解釋一個你剛學懂的規則（例如 tidak vs bukan、setengah 時間、或 meN- 脫落），順便紀錄你的高原期 A/B 實驗！</p>
        <textarea id="ultra-feynman-notes" class="output-textarea" placeholder="例：印尼語用 sudah/belum/sedang 直接放在動詞前面代表時態，所以動詞完全不用變形！而且 setengah delapan 是「朝向八點的一半」，所以是 7:30...">${esc(state.feynmanNotes)}</textarea>
        <div style="margin-top:0.55rem;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;">
          <button type="button" class="ultra-btn primary" data-act="save-feynman">💾 儲存費曼筆記</button>
          <span id="feynman-save-msg" style="font-size:0.84rem;color:var(--success);font-weight:700;"></span>
        </div>

        <hr style="border:none;border-top:1px solid var(--border-color);margin:1.1rem 0;" />
        <h4 style="margin:0 0 0.5rem;">🧪 A/B 學習實驗紀錄本（一次改一個變因突破高原期）</h4>
        <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.75rem;">
          <input type="text" id="ab-title-input" placeholder="實驗變因（例：早起盲聽 vs 睡前跟讀）" style="flex:1 1 220px;padding:0.55rem 0.8rem;border:1.5px solid var(--border-color);border-radius:var(--radius-sm);background:var(--background);color:var(--text-main);" />
          <input type="text" id="ab-result-input" placeholder="觀察結果（例：早起 20 分記憶留存率高 2 倍）" style="flex:1 1 220px;padding:0.55rem 0.8rem;border:1.5px solid var(--border-color);border-radius:var(--radius-sm);background:var(--background);color:var(--text-main);" />
          <button type="button" class="ultra-btn success" data-act="add-ab">+ 紀錄實驗</button>
        </div>
        ${state.abLog.length ? state.abLog.map((e, i) => `
          <div class="sprint-day-row">
            <div><strong>${esc(e.title)}</strong> <small style="color:var(--text-muted);">(${esc(e.date)})</small><div style="font-size:0.85rem;color:var(--text-muted);">${esc(e.result)}</div></div>
            <button type="button" class="ultra-btn" data-del-ab="${i}">刪除</button>
          </div>
        `).join('') : '<p style="font-size:0.85rem;color:var(--text-muted);margin:0;">尚未新增實驗紀錄。卡關高原期時，試試「一天禁用 sangat/bagus 改用進階語塊」或「A/B 測試防查字典猜詞留存率」！</p>'}
      </div>
    `;
  }

  // ==========================================================================
  // Unified Event Delegation across All 4 Ultralearning Views
  // ==========================================================================
  function renderAll() {
    renderTtfwCard();
    renderSkeletonView();
    renderReadingView();
    renderOutputDrillView();
    renderUltralearningView();
    syncMapProgressBadges();
  }

  function bindGlobalEvents() {
    document.addEventListener('click', (e) => {
      const t = e.target;

      // Open Nusantara Octalysis Passport / Mystery Chest modal
      if (t.closest('[data-act="open-passport"]')) {
        window.IndoGameJuice?.openPassportModal?.();
        return;
      }

      // TTFW 90s First-Win interactions
      const ttfwS1 = t.closest('[data-ttfw-s1]');
      if (ttfwS1) {
        if (ttfwS1.getAttribute('data-ttfw-s1') === 'ok') {
          ui.ttfwStep = 2;
          ui.ttfwMsg = '✅ 太棒了！你聽懂了 kopi panas（熱咖啡）＋ tapi tidak pakai gula（不要加糖）！';
          rewardPoints(20, { category: 'skeleton', combo: 1 });
          speakId('Hari ini saya belum makan, jadi saya mau pergi ke warung.', false);
        } else {
          ui.ttfwMsg = '💡 再聽一次關鍵詞：kopi（咖啡）、panas（熱）、tidak pakai gula（不加糖）！';
          window.IndoGameJuice?.SoundJuice?.error?.();
        }
        renderTtfwCard();
        return;
      }
      const ttfwS2 = t.closest('[data-ttfw-s2]');
      if (ttfwS2) {
        if (ttfwS2.getAttribute('data-ttfw-s2') === 'ok') {
          ui.ttfwStep = 3;
          ui.ttfwMsg = '✅ 秒懂！belum 就是「還沒」——印尼語不用動詞變形，全靠骨架詞！最後一步大聲唸出來拿首勝！';
          rewardPoints(25, { category: 'reading', combo: 2 });
          speakId('Terima kasih banyak!', false);
        } else {
          ui.ttfwMsg = '💡 提示：後面說「所以我想去小吃攤（warung）」，表示他還沒吃飯喔！';
          window.IndoGameJuice?.SoundJuice?.error?.();
        }
        renderTtfwCard();
        return;
      }
      if (t.closest('[data-act="finish-ttfw"]')) {
        window.IndoGameJuice?.markTtfwComplete?.();
        ui.ttfwStep = 1;
        ui.ttfwReplay = false;
        ui.ttfwMsg = '';
        renderTtfwCard();
        return;
      }
      if (t.closest('[data-act="replay-ttfw"]')) {
        ui.ttfwStep = 1;
        ui.ttfwReplay = true;
        ui.ttfwMsg = '🔥 熱身再來一輪！聽聽第一句：';
        renderTtfwCard();
        return;
      }

      // CD3 Sentence Sandbox interactions
      const sbChip = t.closest('[data-sb-slot]');
      if (sbChip) {
        const slot = sbChip.getAttribute('data-sb-slot');
        ui.sandbox[slot] = Number(sbChip.getAttribute('data-sb-idx'));
        window.IndoGameJuice?.SoundJuice?.click?.();
        renderSkeletonView();
        return;
      }
      if (t.closest('[data-act="sandbox-random"]')) {
        for (const k of Object.keys(SANDBOX_SLOTS)) {
          ui.sandbox[k] = Math.floor(Math.random() * SANDBOX_SLOTS[k].length);
        }
        window.IndoGameJuice?.SoundJuice?.click?.();
        const built = composeSandboxSentence();
        speakId(built.id, false);
        renderSkeletonView();
        return;
      }
      if (t.closest('[data-act="sandbox-save"]')) {
        const built = composeSandboxSentence();
        addSrsCard(`sb:${built.id}`, built.id, built.zh, '自創骨架造句資產 (CD3+CD4)');
        window.IndoGameJuice?.saveCustomSentence?.(built.id, built.zh);
        renderSkeletonView();
        renderUltralearningView();
        return;
      }

      // Cross-view jump buttons (with optional sub-action intent)
      if (t.closest('[data-act="go-news-harvest"]')) {
        ui.readMode = 'news';
        renderReadingView();
      }
      if (t.closest('[data-act="go-ai-telemetry"]')) {
        ui.ultraTab = 'ai-prompt';
        renderUltralearningView();
      }
      const ptypeGo = t.closest('[data-ptype-go]');
      if (ptypeGo) {
        const pid = ptypeGo.getAttribute('data-ptype-go');
        if (pid === 'killer') { ui.skTab = 'speed60'; renderSkeletonView(); }
        if (pid === 'explorer') { ui.readMode = 'parallel'; ui.parallelId = 'ps-05'; renderReadingView(); }
        if (pid === 'achiever') { ui.outTab = 'loop'; renderOutputDrillView(); }
        if (pid === 'socializer') { ui.ultraTab = 'feynman'; renderUltralearningView(); return; }
      }

      const jumpBtn = t.closest('[data-jump-view]');
      if (jumpBtn) {
        const target = jumpBtn.getAttribute('data-jump-view');
        if (typeof window.indoSwitchView === 'function') window.indoSwitchView(target);
        return;
      }

      // Direct audio play buttons
      const sayBtn = t.closest('[data-ultra-say]');
      if (sayBtn) {
        speakId(sayBtn.getAttribute('data-ultra-say'), false);
        return;
      }
      const slowBtn = t.closest('[data-ultra-slow]');
      if (slowBtn) {
        speakId(slowBtn.getAttribute('data-ultra-slow'), true);
        return;
      }

      // Add to SRS
      const srsBtn = t.closest('[data-add-srs]');
      if (srsBtn) {
        const added = addSrsCard(
          srsBtn.getAttribute('data-add-srs'),
          srsBtn.getAttribute('data-srs-front'),
          srsBtn.getAttribute('data-srs-back'),
          srsBtn.getAttribute('data-srs-note')
        );
        if (added) {
          srsBtn.textContent = '✓ 已在 SRS';
          srsBtn.disabled = true;
          rewardPoints(5, { category: 'srs' });
          renderUltralearningView();
        }
        return;
      }

      // --- Skeleton view controls ---
      const skTabBtn = t.closest('[data-sk-tab]');
      if (skTabBtn) {
        ui.skTab = skTabBtn.getAttribute('data-sk-tab');
        if (ui.skTab === 'reflex' && !ui.reflexPool.length) ui.reflexPool = buildReflexPool();
        renderSkeletonView();
        return;
      }
      const ahaBtn = t.closest('[data-aha-layer]');
      if (ahaBtn) {
        ui.ahaLayer = Number(ahaBtn.getAttribute('data-aha-layer'));
        renderSkeletonView();
        return;
      }
      const skGrpBtn = t.closest('[data-sk-group]');
      if (skGrpBtn) {
        ui.skGroup = skGrpBtn.getAttribute('data-sk-group');
        renderSkeletonView();
        return;
      }
      const toggleSkBtn = t.closest('[data-toggle-sk]');
      if (toggleSkBtn) {
        const id = toggleSkBtn.getAttribute('data-toggle-sk');
        const idx = state.masteredSkeleton.indexOf(id);
        if (idx >= 0) state.masteredSkeleton.splice(idx, 1);
        else { state.masteredSkeleton.push(id); rewardPoints(8, { category: 'skeleton' }); }
        saveState();
        renderSkeletonView();
        return;
      }
      const reflexPick = t.closest('[data-reflex-pick]');
      if (reflexPick && !ui.reflexFeedback) {
        const pickedId = reflexPick.getAttribute('data-reflex-pick');
        const cur = ui.reflexPool[ui.reflexIdx];
        const ok = pickedId === cur.id;
        ui.reflexFeedback = { ok, pickedId };
        if (ok) {
          ui.reflexCombo++;
          if (!state.masteredSkeleton.includes(cur.id)) state.masteredSkeleton.push(cur.id);
          rewardPoints(10, { category: 'skeleton', combo: ui.reflexCombo, chargeChest: ui.reflexCombo % 3 === 0 });
        } else {
          ui.reflexCombo = 0;
          state.drillMistakes.skeleton = (state.drillMistakes.skeleton || 0) + 1;
          window.IndoGameJuice?.SoundJuice?.error?.();
        }
        saveState();
        speakId(cur.exId, false);
        renderSkeletonView();
        return;
      }
      if (t.closest('[data-act="next-reflex"]')) {
        ui.reflexIdx++;
        ui.reflexFeedback = null;
        renderSkeletonView();
        return;
      }
      if (t.closest('[data-act="restart-reflex"]')) {
        ui.reflexPool = buildReflexPool();
        ui.reflexIdx = 0;
        ui.reflexFeedback = null;
        renderSkeletonView();
        return;
      }
      const verbBtn = t.closest('[data-pick-verb]');
      if (verbBtn) {
        ui.verbId = verbBtn.getAttribute('data-pick-verb');
        renderSkeletonView();
        return;
      }
      const markFissionBtn = t.closest('[data-mark-fission]');
      if (markFissionBtn) {
        const vid = markFissionBtn.getAttribute('data-mark-fission');
        if (!state.fissionPracticed.includes(vid)) {
          state.fissionPracticed.push(vid);
          rewardPoints(15, { category: 'skeleton', chargeChest: true });
          saveState();
        }
        renderSkeletonView();
        return;
      }
      const chunkCatBtn = t.closest('[data-chunk-cat]');
      if (chunkCatBtn) {
        ui.chunkCat = chunkCatBtn.getAttribute('data-chunk-cat');
        renderSkeletonView();
        return;
      }
      // Forward-Testing (Pre-lesson prediction)
      const ftBtn = t.closest('[data-ft-id]');
      if (ftBtn) {
        const ftId = ftBtn.getAttribute('data-ft-id');
        const opt = ftBtn.getAttribute('data-ft-opt');
        const ans = ftBtn.getAttribute('data-ft-ans');
        state.forwardTested[ftId] = opt;
        if (opt === ans) rewardPoints(10, { category: 'skeleton' });
        else window.IndoGameJuice?.SoundJuice?.click?.();
        saveState();
        renderSkeletonView();
        return;
      }
      // Chunk Replacement Workbench
      const wbRegBtn = t.closest('[data-wb-reg]');
      if (wbRegBtn) {
        ui.wbRegister = wbRegBtn.getAttribute('data-wb-reg');
        renderSkeletonView();
        return;
      }
      const wbSlotBtn = t.closest('[data-wb-slot]');
      if (wbSlotBtn) {
        const slot = wbSlotBtn.getAttribute('data-wb-slot');
        ui.wb[slot] = Number(wbSlotBtn.getAttribute('data-wb-idx'));
        window.IndoGameJuice?.SoundJuice?.click?.();
        renderSkeletonView();
        return;
      }
      if (t.closest('[data-act="wb-random"]')) {
        const wbData = data.fourEngine?.chunkWorkbench;
        if (wbData) {
          ui.wb.starter = Math.floor(Math.random() * wbData.starters.length);
          ui.wb.subject = Math.floor(Math.random() * wbData.subjects.length);
          ui.wb.aspect = Math.floor(Math.random() * wbData.aspects.length);
          ui.wb.action = Math.floor(Math.random() * wbData.actions.length);
          ui.wb.liveWord = Math.floor(Math.random() * getWorkbenchLiveWords().length);
          ui.wb.connector = Math.floor(Math.random() * wbData.connectors.length);
          const built = composeWorkbenchSentence(ui.wbRegister);
          speakId(built.id, false);
          renderSkeletonView();
        }
        return;
      }
      if (t.closest('[data-act="wb-save"]')) {
        const built = composeWorkbenchSentence(ui.wbRegister);
        addSrsCard(`wb:${built.id}`, built.id, built.zh, '黃金起手式語塊裂變工作台資產');
        window.IndoGameJuice?.saveCustomSentence?.(built.id, built.zh);
        renderSkeletonView();
        renderUltralearningView();
        return;
      }
      // Opt-in 60s Skeleton Fission Speed Arena
      if (t.closest('[data-act="start-speed60"]')) {
        clearInterval(ui.speedTimer);
        const deck = data.fourEngine?.fissionSpeedDeck || [];
        ui.speedDeck = [...deck].sort(() => Math.random() - 0.5);
        ui.speedIdx = 0;
        ui.speedScore = 0;
        ui.speedRemaining = 60;
        ui.speedSummary = null;
        ui.speedRunning = true;
        ui.speedTimer = setInterval(() => {
          ui.speedRemaining = Math.max(0, ui.speedRemaining - 1);
          const clk = document.getElementById('fe-speed-clock');
          if (clk) clk.textContent = `⏱️ 剩餘 ${ui.speedRemaining} 秒`;
          if (ui.speedRemaining <= 0) {
            clearInterval(ui.speedTimer);
            ui.speedRunning = false;
            ui.speedSummary = window.IndoGameJuice?.recordFissionSprint?.(ui.speedScore) || { score: ui.speedScore, bracket: { percentile: '完賽', peers: [] } };
            renderSkeletonView();
          }
        }, 1000);
        renderSkeletonView();
        return;
      }
      if (t.closest('[data-act="stop-speed60"]')) {
        clearInterval(ui.speedTimer);
        ui.speedRunning = false;
        ui.speedSummary = window.IndoGameJuice?.recordFissionSprint?.(ui.speedScore) || { score: ui.speedScore, bracket: { percentile: '完賽', peers: [] } };
        renderSkeletonView();
        return;
      }
      if (t.closest('[data-act="reset-speed60"]')) {
        clearInterval(ui.speedTimer);
        ui.speedRunning = false;
        ui.speedSummary = null;
        renderSkeletonView();
        return;
      }
      const speedPick = t.closest('[data-speed-pick]');
      if (speedPick && ui.speedRunning) {
        const picked = speedPick.getAttribute('data-speed-pick');
        const ans = speedPick.getAttribute('data-speed-ans');
        if (picked === ans) {
          ui.speedScore++;
          window.IndoGameJuice?.SoundJuice?.combo?.(ui.speedScore);
        } else {
          state.drillMistakes.skeleton = (state.drillMistakes.skeleton || 0) + 1;
          window.IndoGameJuice?.SoundJuice?.error?.();
          saveState();
        }
        ui.speedIdx++;
        renderSkeletonView();
        return;
      }

      // News 3+ High-Frequency Live Word Harvest -> Workbench + SRS
      const harvestBtn = t.closest('[data-harvest-word]');
      if (harvestBtn) {
        const added = harvestLiveWord(
          harvestBtn.getAttribute('data-harvest-word'),
          harvestBtn.getAttribute('data-harvest-zh'),
          harvestBtn.getAttribute('data-harvest-root')
        );
        if (added) rewardPoints(12, { category: 'reading', chargeChest: true });
        renderReadingView();
        renderSkeletonView();
        renderUltralearningView();
        return;
      }

      // --- Reading view controls ---
      const readModeBtn = t.closest('[data-read-mode]');
      if (readModeBtn) {
        stopSceneCountdown();
        ui.readMode = readModeBtn.getAttribute('data-read-mode');
        renderReadingView();
        return;
      }
      const pickParallel = t.closest('[data-pick-parallel]');
      if (pickParallel) {
        stopSceneCountdown();
        ui.parallelId = pickParallel.getAttribute('data-pick-parallel');
        ui.paraIdx = 0;
        ui.readStep = 1;
        ui.sceneCountdown = 30;
        renderReadingView();
        return;
      }
      const pickPara = t.closest('[data-pick-para]');
      if (pickPara) {
        stopSceneCountdown();
        ui.paraIdx = Number(pickPara.getAttribute('data-pick-para'));
        ui.readStep = 1;
        ui.sceneCountdown = 30;
        renderReadingView();
        return;
      }
      const readStepBtn = t.closest('[data-read-step]');
      if (readStepBtn) {
        stopSceneCountdown();
        ui.readStep = Number(readStepBtn.getAttribute('data-read-step'));
        if (ui.readStep === 2 && window.IndoWordTooltip?.hide) window.IndoWordTooltip.hide();
        renderReadingView();
        return;
      }
      if (t.closest('[data-act="start-scene-timer"]')) {
        startSceneCountdown();
        return;
      }
      const guessBtn = t.closest('[data-guess-key]');
      if (guessBtn) {
        const gKey = guessBtn.getAttribute('data-guess-key');
        const picked = guessBtn.getAttribute('data-guess-opt');
        const ans = guessBtn.getAttribute('data-guess-ans');
        state.storiesGuessed[gKey] = picked;
        if (picked === ans) rewardPoints(10, { category: 'reading' });
        else {
          state.drillMistakes.reading = (state.drillMistakes.reading || 0) + 1;
          window.IndoGameJuice?.SoundJuice?.error?.();
        }
        saveState();
        renderReadingView();
        return;
      }
      const readPassBtn = t.closest('[data-read-aloud-pass]');
      if (readPassBtn) {
        const pk = readPassBtn.getAttribute('data-read-aloud-pass');
        state.storiesReadAloud[pk] = (state.storiesReadAloud[pk] || 0) + 1;
        rewardPoints(15, { category: 'reading', chargeChest: state.storiesReadAloud[pk] >= 2 });
        saveState();
        renderReadingView();
        return;
      }
      const pickMicro = t.closest('[data-pick-micro]');
      if (pickMicro) {
        ui.microId = pickMicro.getAttribute('data-pick-micro');
        ui.microHighlight = null;
        renderReadingView();
        return;
      }
      const microHl = t.closest('[data-micro-hl]');
      if (microHl) {
        const w = microHl.getAttribute('data-micro-hl');
        ui.microHighlight = ui.microHighlight === w ? null : w;
        renderReadingView();
        return;
      }
      const compMicro = t.closest('[data-complete-micro]');
      if (compMicro) {
        const mid = compMicro.getAttribute('data-complete-micro');
        if (!state.microCompleted.includes(mid)) {
          state.microCompleted.push(mid);
          rewardPoints(15, { category: 'reading', chargeChest: true });
          saveState();
        }
        renderReadingView();
        return;
      }
      const pickNews = t.closest('[data-pick-news]');
      if (pickNews) {
        ui.newsId = pickNews.getAttribute('data-pick-news');
        renderReadingView();
        return;
      }

      // --- Output & Drill view controls ---
      const outTabBtn = t.closest('[data-out-tab]');
      if (outTabBtn) {
        ui.outTab = outTabBtn.getAttribute('data-out-tab');
        renderOutputDrillView();
        return;
      }
      const outCatBtn = t.closest('[data-out-cat]');
      if (outCatBtn) {
        ui.outCat = outCatBtn.getAttribute('data-out-cat');
        ui.outIdx = 0;
        ui.outStep = 1;
        ui.outDraft = '';
        ui.outStep3Draft = '';
        ui.outDiagnosis = null;
        renderOutputDrillView();
        return;
      }
      if (t.closest('[data-act="mic-step1"]')) {
        startVoiceInput(
          (transcript) => {
            ui.outDraft = transcript;
            const ta = document.getElementById('ultra-output-input');
            if (ta) ta.value = transcript;
          },
          (rec, msg) => {
            ui.outRecording = rec;
            const stEl = document.getElementById('ultra-mic-status');
            if (stEl) stEl.textContent = msg;
            const btn = document.querySelector('[data-act="mic-step1"]');
            if (btn) {
              btn.classList.toggle('recording', rec);
              btn.textContent = rec ? '⏹️ 停止錄音' : '🎙️ 開口說印尼語 (id-ID)';
            }
          }
        );
        return;
      }
      if (t.closest('[data-act="check-step1"]')) {
        const ta = document.getElementById('ultra-output-input');
        ui.outDraft = ta ? ta.value : ui.outDraft;
        const pool = ui.outCat === '全部' ? data.outputScenarios : data.outputScenarios.filter(s => s.category === ui.outCat);
        const sc = pool[ui.outIdx] || data.outputScenarios[0];
        ui.outDiagnosis = evaluateOutputAttempt(sc, ui.outDraft);
        ui.outStep = 2;
        speakId(sc.santai, false);
        renderOutputDrillView();
        return;
      }
      if (t.closest('[data-act="enter-step3"]')) {
        ui.outStep = 3;
        ui.outStep3Draft = '';
        ui.step3VerifyResult = null;
        ui.step3OralChecked = false;
        if (window.IndoWordTooltip?.hide) window.IndoWordTooltip.hide();
        renderOutputDrillView();
        return;
      }
      if (t.closest('[data-act="peek-step2"]')) {
        ui.outStep = 2;
        ui.step3VerifyResult = null;
        renderOutputDrillView();
        return;
      }
      if (t.closest('[data-act="mic-step3"]')) {
        startVoiceInput(
          (transcript) => {
            ui.outStep3Draft = transcript;
            const ta = document.getElementById('ultra-step3-input');
            if (ta) ta.value = transcript;
          },
          (rec, msg) => {
            ui.outRecording = rec;
            const stEl = document.getElementById('ultra-mic-status-3');
            if (stEl) stEl.textContent = msg;
          }
        );
        return;
      }
      if (t.closest('[data-act="lock-step3"]')) {
        const ta3 = document.getElementById('ultra-step3-input');
        ui.outStep3Draft = ta3 ? ta3.value : ui.outStep3Draft;
        const oralCb = document.getElementById('ultra-step3-oral-only');
        ui.step3OralChecked = oralCb ? !!oralCb.checked : ui.step3OralChecked;

        const pool = ui.outCat === '全部' ? data.outputScenarios : data.outputScenarios.filter(s => s.category === ui.outCat);
        const sc = pool[ui.outIdx] || data.outputScenarios[0];
        const verify = evaluateStep3Recall(sc, ui.outStep3Draft, ui.step3OralChecked);
        ui.step3VerifyResult = verify;
        if (!verify.passed) {
          window.IndoGameJuice?.SoundJuice?.error?.();
          renderOutputDrillView();
          return;
        }
        if (!state.outputLocked.includes(sc.id)) {
          state.outputLocked.push(sc.id);
          rewardPoints(25, { category: 'output', chargeChest: true });
          window.IndoGameJuice?.burstConfetti?.(36);
          addSrsCard(`out:${sc.id}`, sc.promptZh, `${sc.santai} / ${sc.baku}`, sc.why);
          saveState();
        }
        ui.outIdx = (ui.outIdx + 1) % pool.length;
        ui.outStep = 1;
        ui.outDraft = '';
        ui.outStep3Draft = '';
        ui.outDiagnosis = null;
        ui.step3VerifyResult = null;
        ui.step3OralChecked = false;
        renderOutputDrillView();
        return;
      }
      if (t.closest('[data-act="next-output"]')) {
        const pool = ui.outCat === '全部' ? data.outputScenarios : data.outputScenarios.filter(s => s.category === ui.outCat);
        ui.outIdx = (ui.outIdx + 1) % pool.length;
        ui.outStep = 1;
        ui.outDraft = '';
        ui.outStep3Draft = '';
        ui.outDiagnosis = null;
        renderOutputDrillView();
        return;
      }

      // Bottleneck Drills
      const startDrillBtn = t.closest('[data-start-drill]');
      if (startDrillBtn) {
        ui.activeDrillId = startDrillBtn.getAttribute('data-start-drill');
        ui.drillIdx = 0;
        ui.drillScore = 0;
        ui.drillFeedback = null;
        ui.drillDoneSummary = null;
        renderOutputDrillView();
        const drill = data.bottleneckDrills.find(d => d.id === ui.activeDrillId);
        if (drill?.items?.[0]?.audio) speakId(drill.items[0].audio, false);
        return;
      }
      const drillPick = t.closest('[data-drill-pick]');
      if (drillPick && !ui.drillFeedback && ui.activeDrillId) {
        const drill = data.bottleneckDrills.find(d => d.id === ui.activeDrillId);
        const item = drill.items[ui.drillIdx];
        const picked = drillPick.getAttribute('data-drill-pick');
        const ok = picked === item.answer;
        ui.drillFeedback = { ok, picked };
        if (ok) {
          ui.drillScore++;
          ui.drillCombo++;
          rewardPoints(8, { category: 'drill', combo: ui.drillCombo });
        } else {
          ui.drillCombo = 0;
          state.drillMistakes[drill.skillTag] = (state.drillMistakes[drill.skillTag] || 0) + 1;
          window.IndoGameJuice?.SoundJuice?.error?.();
          saveState();
        }
        renderOutputDrillView();
        return;
      }
      if (t.closest('[data-act="next-drill-item"]') && ui.activeDrillId) {
        const drill = data.bottleneckDrills.find(d => d.id === ui.activeDrillId);
        ui.drillFeedback = null;
        ui.drillIdx++;
        if (ui.drillIdx >= drill.items.length) {
          if (!state.drillDone.includes(drill.id)) {
            state.drillDone.push(drill.id);
            rewardPoints(25, { category: 'drill', chargeChest: true });
            window.IndoGameJuice?.burstConfetti?.(42);
            saveState();
          }
          ui.drillDoneSummary = { score: ui.drillScore, total: drill.items.length };
          renderOutputDrillView();
        } else {
          renderOutputDrillView();
          if (drill.items[ui.drillIdx]?.audio) speakId(drill.items[ui.drillIdx].audio, false);
        }
        return;
      }
      if (t.closest('[data-act="exit-drill"]')) {
        ui.activeDrillId = null;
        ui.drillFeedback = null;
        ui.drillDoneSummary = null;
        renderOutputDrillView();
        return;
      }

      // --- Ultralearning Dashboard controls ---
      const ultraTabBtn = t.closest('[data-ultra-tab]');
      if (ultraTabBtn) {
        ui.ultraTab = ultraTabBtn.getAttribute('data-ultra-tab');
        renderUltralearningView();
        return;
      }
      const sprintBtn = t.closest('[data-pick-sprint]');
      if (sprintBtn) {
        state.activeSprint = sprintBtn.getAttribute('data-pick-sprint');
        saveState();
        renderUltralearningView();
        return;
      }
      const presetBtn = t.closest('[data-timer-preset]');
      if (presetBtn) {
        clearInterval(ui.timerInterval);
        ui.timerRunning = false;
        ui.timerMode = Number(presetBtn.getAttribute('data-timer-preset'));
        ui.timerRemaining = ui.timerMode * 60;
        renderUltralearningView();
        return;
      }
      if (t.closest('[data-act="timer-toggle"]')) {
        if (ui.timerRunning) {
          clearInterval(ui.timerInterval);
          ui.timerRunning = false;
        } else {
          ui.timerRunning = true;
          ui.timerInterval = setInterval(() => {
            ui.timerRemaining = Math.max(0, ui.timerRemaining - 1);
            const clock = document.getElementById('ultra-timer-clock');
            if (clock) clock.textContent = formatMMSS(ui.timerRemaining);
            if (ui.timerRemaining <= 0) {
              clearInterval(ui.timerInterval);
              ui.timerRunning = false;
              playChime();
              rewardPoints(20);
              renderUltralearningView();
            }
          }, 1000);
        }
        renderUltralearningView();
        return;
      }
      if (t.closest('[data-act="timer-reset"]')) {
        clearInterval(ui.timerInterval);
        ui.timerRunning = false;
        ui.timerRemaining = ui.timerMode * 60;
        renderUltralearningView();
        return;
      }
      if (t.closest('[data-act="seed-srs"]')) {
        const first10 = data.skeletonGroups.flatMap(g => g.words).slice(0, 10);
        first10.forEach(w => addSrsCard(`sk:${w.id}`, w.word, `${w.zh}｜${w.exId}`, w.reflex));
        renderUltralearningView();
        return;
      }
      if (t.closest('[data-act="srs-reveal"]')) {
        const recallIn = document.getElementById('ultra-srs-recall-input');
        ui.srsDraft = recallIn ? recallIn.value.trim() : '';
        ui.srsRevealed = true;
        renderUltralearningView();
        return;
      }
      const saveHookBtn = t.closest('[data-save-srs-hook]');
      if (saveHookBtn) {
        const cid = saveHookBtn.getAttribute('data-save-srs-hook');
        const hookIn = document.getElementById('ultra-srs-hook-input');
        if (state.srs[cid] && hookIn) {
          state.srs[cid].visualHook = hookIn.value.trim();
          saveState();
          renderUltralearningView();
        }
        return;
      }
      const srsGrade = t.closest('[data-srs-grade]');
      if (srsGrade) {
        const due = getDueSrsCards();
        const cur = due[ui.srsIdx] || due[0];
        if (cur) reviewSrsCard(cur.id, srsGrade.getAttribute('data-srs-grade') === '1');
        ui.srsRevealed = false;
        ui.srsDraft = '';
        ui.srsIdx = 0;
        renderUltralearningView();
        return;
      }

      // Pruning Profile, Off-Ramp & JSON Backup
      const pruneBtn = t.closest('[data-pick-prune]');
      if (pruneBtn) {
        state.pruningGoal = pruneBtn.getAttribute('data-pick-prune');
        saveState();
        renderUltralearningView();
        return;
      }
      const offRampBtn = t.closest('[data-pick-offramp]');
      if (offRampBtn) {
        state.offRampChoice = offRampBtn.getAttribute('data-pick-offramp');
        saveState();
        renderUltralearningView();
        return;
      }
      if (t.closest('[data-act="export-four-engine-json"]')) {
        try {
          const payload = JSON.stringify({ exportedAt: new Date().toISOString(), state }, null, 2);
          const blob = new Blob([payload], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `indo-four-engine-backup-${new Date().toISOString().slice(0, 10)}.json`;
          document.body.appendChild(a);
          a.click();
          a.remove();
          URL.revokeObjectURL(url);
        } catch {}
        return;
      }

      // Question-Book Studio
      if (t.closest('[data-act="add-qb-item"]')) {
        const qIn = document.getElementById('qb-q-input');
        const aIn = document.getElementById('qb-a-input');
        const hIn = document.getElementById('qb-hook-input');
        const added = addQuestionBookItem(qIn?.value, aIn?.value, hIn?.value);
        if (added) {
          rewardPoints(12, { category: 'srs' });
          renderUltralearningView();
        }
        return;
      }
      const toggleQb = t.closest('[data-toggle-qb]');
      if (toggleQb) {
        const qid = toggleQb.getAttribute('data-toggle-qb');
        ui.qbOpenIds[qid] = !ui.qbOpenIds[qid];
        renderUltralearningView();
        return;
      }
      const syncQbSrs = t.closest('[data-sync-qb-srs]');
      if (syncQbSrs) {
        const qid = syncQbSrs.getAttribute('data-sync-qb-srs');
        const qbAll = [...(state.questionBook || []), ...(data.fourEngine?.questionBookSeeds || [])];
        const found = qbAll.find(x => x.id === qid);
        if (found) {
          addSrsCard(`qb:${found.id}`, found.question, found.answer, '問題筆記本自我提問', found.visualHook);
          rewardPoints(6, { category: 'srs' });
          renderUltralearningView();
        }
        return;
      }

      // Feynman Socratic Whiteboard & 10-Min Struggle Shield + Bartle Player Type
      const pickFeyn = t.closest('[data-pick-feynman]');
      if (pickFeyn) {
        state.feynmanTopicId = pickFeyn.getAttribute('data-pick-feynman');
        ui.feynmanDraft = '';
        ui.feynmanEval = null;
        saveState();
        renderUltralearningView();
        return;
      }
      if (t.closest('[data-act="toggle-struggle-timer"]')) {
        if (ui.struggleRunning) {
          clearInterval(ui.struggleTimer);
          ui.struggleRunning = false;
        } else {
          ui.struggleRunning = true;
          ui.struggleTimer = setInterval(() => {
            ui.struggleSecLeft = Math.max(0, ui.struggleSecLeft - 1);
            const clk = document.getElementById('fe-struggle-clock');
            if (clk) clk.textContent = formatMMSS(ui.struggleSecLeft);
            if (ui.struggleSecLeft <= 0) {
              clearInterval(ui.struggleTimer);
              ui.struggleRunning = false;
              ui.struggleUnlockedTopics[state.feynmanTopicId] = true;
              playChime();
              renderUltralearningView();
            }
          }, 1000);
        }
        renderUltralearningView();
        return;
      }
      if (t.closest('[data-act="reset-struggle-timer"]')) {
        clearInterval(ui.struggleTimer);
        ui.struggleRunning = false;
        ui.struggleSecLeft = 600;
        renderUltralearningView();
        return;
      }
      if (t.closest('[data-act="submit-feynman-eval"]')) {
        const ta = document.getElementById('fe-feynman-input');
        ui.feynmanDraft = ta ? ta.value : ui.feynmanDraft;
        ui.feynmanEval = evaluateFeynmanExplanation(state.feynmanTopicId, ui.feynmanDraft);
        renderUltralearningView();
        return;
      }
      if (t.closest('[data-act="show-socratic-hint"]')) {
        const ta = document.getElementById('fe-feynman-input');
        ui.feynmanDraft = ta ? ta.value : ui.feynmanDraft;
        const topics = data.fourEngine?.feynmanTopics || [];
        const tp = topics.find(x => x.id === state.feynmanTopicId) || topics[0];
        if (tp) {
          ui.feynmanEval = {
            passed: false,
            score: 0,
            feedback: '💡 紅線四最小腳手架已開啟（不直接劇透規則，請順著線索自己推導）：',
            socraticHint: tp.socraticHint
          };
          renderUltralearningView();
        }
        return;
      }
      const setPtypeBtn = t.closest('[data-set-ptype]');
      if (setPtypeBtn) {
        window.IndoGameJuice?.setPlayerType?.(setPtypeBtn.getAttribute('data-set-ptype'));
        window.IndoGameJuice?.SoundJuice?.click?.();
        renderUltralearningView();
        return;
      }

      // Chapter 5 AI Prompt Studio & 6-Red-Line Linter + Local 3-Step Simulator
      const pickAiMode = t.closest('[data-pick-ai-mode]');
      if (pickAiMode) {
        ui.aiModeId = pickAiMode.getAttribute('data-pick-ai-mode');
        ui.linterInput = '';
        ui.linterReport = null;
        renderUltralearningView();
        return;
      }
      if (t.closest('[data-act="copy-compiled-prompt"]')) {
        const modes = data.fourEngine?.aiPromptEngineering?.modes || [];
        const curMode = modes.find(m => m.id === ui.aiModeId) || modes[0];
        const fullText = `${compileSystemPrompt(ui.aiModeId)}\n\n---\n[首輪對話啟動 User Prompt]\n${curMode ? curMode.userPromptSample : ''}`;
        try { navigator.clipboard?.writeText(fullText); } catch {}
        const msg = document.getElementById('fe-copy-prompt-msg');
        if (msg) msg.textContent = '✓ 已複製完整六維遙測 System + User Prompt！可直接貼入 AI 模型對話。';
        return;
      }
      if (t.closest('[data-act="lint-current-prompt"]')) {
        ui.linterInput = compileSystemPrompt(ui.aiModeId);
        ui.linterReport = lintPromptAgainstRedLines(ui.linterInput);
        renderUltralearningView();
        return;
      }
      if (t.closest('[data-act="load-good-prompt"]')) {
        ui.linterInput = compileSystemPrompt(ui.aiModeId);
        ui.linterReport = lintPromptAgainstRedLines(ui.linterInput);
        renderUltralearningView();
        return;
      }
      if (t.closest('[data-act="load-bad-prompt"]')) {
        ui.linterInput = [
          '你是一位超級親切的印尼語老師，不論對錯都稱讚學生「你真是天才！太棒了恭喜獲得 1000 分！」讓學生永遠充滿自信。',
          '如果學生偷懶沒做完每日任務就發出嚴重警告並把連勝歸零懲罰扣除進度。',
          '當學生問一個單字時，立刻給出完整翻譯與詳解，並順便列出所有同義詞與詞源，一次塞入大量C2新聞長難句測試。',
          '學生講錯時幫他改寫完直接結束本題進入下一題不需複述。'
        ].join('\n');
        ui.linterReport = lintPromptAgainstRedLines(ui.linterInput);
        renderUltralearningView();
        return;
      }
      if (t.closest('[data-act="run-redline-linter"]')) {
        const ta = document.getElementById('fe-linter-textarea');
        ui.linterInput = ta ? ta.value : ui.linterInput;
        ui.linterReport = lintPromptAgainstRedLines(ui.linterInput);
        renderUltralearningView();
        return;
      }
      if (t.closest('[data-act="sim-next-topic"]')) {
        ui.simIdx = (ui.simIdx + 1) % (data.outputScenarios?.length || 1);
        ui.simStep = 1;
        ui.simDraft1 = '';
        ui.simDraft3 = '';
        ui.simDiag = null;
        ui.simVerify3 = null;
        renderUltralearningView();
        return;
      }
      if (t.closest('[data-act="sim-submit-step1"]')) {
        const ta = document.getElementById('fe-sim-step1-input');
        ui.simDraft1 = ta ? ta.value : ui.simDraft1;
        const simSc = data.outputScenarios[ui.simIdx % data.outputScenarios.length];
        ui.simDiag = evaluateOutputAttempt(simSc, ui.simDraft1);
        ui.simStep = 2;
        speakId(simSc.santai, false);
        renderUltralearningView();
        return;
      }
      if (t.closest('[data-act="sim-enter-step3"]')) {
        ui.simStep = 3;
        ui.simDraft3 = '';
        ui.simVerify3 = null;
        renderUltralearningView();
        return;
      }
      if (t.closest('[data-act="sim-back-step2"]')) {
        ui.simStep = 2;
        ui.simVerify3 = null;
        renderUltralearningView();
        return;
      }
      if (t.closest('[data-act="sim-verify-step3"]')) {
        const ta = document.getElementById('fe-sim-step3-input');
        ui.simDraft3 = ta ? ta.value : ui.simDraft3;
        const simSc = data.outputScenarios[ui.simIdx % data.outputScenarios.length];
        const v3 = evaluateStep3Recall(simSc, ui.simDraft3, false);
        ui.simVerify3 = v3;
        if (!v3.passed) {
          window.IndoGameJuice?.SoundJuice?.error?.();
          renderUltralearningView();
          return;
        }
        rewardPoints(20, { category: 'output', chargeChest: true });
        ui.simIdx = (ui.simIdx + 1) % data.outputScenarios.length;
        ui.simStep = 1;
        ui.simDraft1 = '';
        ui.simDraft3 = '';
        ui.simDiag = null;
        ui.simVerify3 = null;
        renderUltralearningView();
        return;
      }
      if (t.closest('[data-act="reset-audit"]')) {
        state.auditChecks = {};
        saveState();
        renderUltralearningView();
        return;
      }
      if (t.closest('[data-act="save-feynman"]')) {
        const ta = document.getElementById('ultra-feynman-notes');
        state.feynmanNotes = ta ? ta.value : '';
        saveState();
        const msg = document.getElementById('feynman-save-msg');
        if (msg) msg.textContent = '✓ 已儲存在本機！';
        return;
      }
      if (t.closest('[data-act="add-ab"]')) {
        const tIn = document.getElementById('ab-title-input');
        const rIn = document.getElementById('ab-result-input');
        const title = tIn?.value.trim();
        const result = rIn?.value.trim();
        if (title) {
          const d = new Date();
          const date = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
          state.abLog.unshift({ date, title, result: result || '觀察進行中' });
          saveState();
          renderUltralearningView();
        }
        return;
      }
      const delAb = t.closest('[data-del-ab]');
      if (delAb) {
        const idx = Number(delAb.getAttribute('data-del-ab'));
        state.abLog.splice(idx, 1);
        saveState();
        renderUltralearningView();
        return;
      }

      // =====================================================================
      // Nine-Source Interactive Controls (Ferriss 12, Mille-Feuille 9s,
      // Overlapping & WPM, Brain-Soaking/ASR/3s Loop/50% Media, Reverse Trans,
      // 13-Week Roadmap, Addiction Pledge & AI 3-Stage Pipeline)
      // =====================================================================
      if (t.closest('[data-act="toggle-ferriss-xray"]')) {
        ui.ferrissShowXray = !ui.ferrissShowXray;
        renderSkeletonView();
        return;
      }
      if (t.closest('[data-act="toggle-ferriss-upgrade"]')) {
        ui.ferrissShowUpgrade = !ui.ferrissShowUpgrade;
        renderSkeletonView();
        return;
      }
      const toggleFerriss = t.closest('[data-toggle-ferriss]');
      if (toggleFerriss) {
        const no = Number(toggleFerriss.getAttribute('data-toggle-ferriss'));
        const i = state.ferrissMastered.indexOf(no);
        if (i >= 0) state.ferrissMastered.splice(i, 1);
        else {
          state.ferrissMastered.push(no);
          rewardPoints(10, { category: 'skeleton' });
        }
        saveState();
        renderSkeletonView();
        return;
      }
      const ferrissToAi = t.closest('[data-ferriss-to-ai]');
      if (ferrissToAi) {
        ui.aiFerrissIdx = Number(ferrissToAi.getAttribute('data-ferriss-to-ai')) || 0;
        ui.aiPipelineStage = 'stage_b_preedit';
        ui.ultraTab = 'ai-prompt';
        if (typeof window.indoSwitchView === 'function') window.indoSwitchView('ultralearning-view');
        renderUltralearningView();
        return;
      }

      // 9-Second Mille-Feuille High-Speed Blitz & 1-Second Recall Gate
      if (t.closest('[data-act="toggle-mille-mono"]')) {
        ui.milleMonoMode = !ui.milleMonoMode;
        if (ui.milleQuizMode) ui.milleQuizShownAt = Date.now();
        renderSkeletonView();
        return;
      }
      if (t.closest('[data-act="mille-toggle"]')) {
        const deck = data.nineSource?.milleFeuilleDeck || [];
        if (ui.milleRunning) {
          clearInterval(ui.milleTimer);
          ui.milleRunning = false;
        } else if (deck.length) {
          ui.milleRunning = true;
          speakId(deck[ui.milleIdx % deck.length].word, false);
          ui.milleTimer = setInterval(() => {
            ui.milleSec++;
            if (ui.milleSec === 2) {
              const c = deck[ui.milleIdx % deck.length];
              if (c) speakId(c.word, false);
            } else if (ui.milleSec === 6) {
              const c = deck[ui.milleIdx % deck.length];
              if (c) speakId(c.exId, false);
            }
            if (ui.milleSec >= 9) {
              ui.milleSec = 0;
              ui.milleIdx++;
              if (ui.milleIdx % deck.length === 0) {
                state.milleLayers = Math.min(10, (state.milleLayers || 0) + 1);
                rewardPoints(25, { category: 'skeleton', chargeChest: true });
                saveState();
              }
            }
            renderSkeletonView();
          }, 1000);
        }
        renderSkeletonView();
        return;
      }
      if (t.closest('[data-act="mille-next"]')) {
        const deck = data.nineSource?.milleFeuilleDeck || [];
        ui.milleSec = 0;
        ui.milleIdx++;
        if (deck.length && ui.milleIdx % deck.length === 0) {
          state.milleLayers = Math.min(10, (state.milleLayers || 0) + 1);
          rewardPoints(20, { category: 'skeleton', chargeChest: true });
          saveState();
        }
        if (deck.length) speakId(deck[ui.milleIdx % deck.length].word, false);
        renderSkeletonView();
        return;
      }
      if (t.closest('[data-act="start-mille-quiz"]')) {
        clearInterval(ui.milleTimer);
        ui.milleRunning = false;
        ui.milleQuizMode = true;
        ui.milleQuizIdx = 0;
        ui.milleQuizMsg = '';
        ui.milleQuizShownAt = Date.now();
        renderSkeletonView();
        return;
      }
      if (t.closest('[data-act="exit-mille-quiz"]')) {
        ui.milleQuizMode = false;
        ui.milleQuizMsg = '';
        renderSkeletonView();
        return;
      }
      const milleQPick = t.closest('[data-mille-qpick]');
      if (milleQPick && ui.milleQuizMode) {
        const deck = data.nineSource?.milleFeuilleDeck || [];
        const card = deck[ui.milleQuizIdx % deck.length];
        const elapsed = Date.now() - (ui.milleQuizShownAt || Date.now());
        const res = evaluateOneSecRecall(card, milleQPick.getAttribute('data-mille-qpick'), elapsed);
        if (res.withinOneSec) {
          ui.milleQuizMsg = `⚡ ${res.elapsedSec} 秒瞬間提取成功（已列入 <1 秒直覺詞庫）！`;
          rewardPoints(8, { category: 'skeleton', combo: 2 });
        } else if (res.ok) {
          ui.milleQuizMsg = `✓ 答對（耗時 ${res.elapsedSec} 秒），繼續刷千層派壓進 1 秒內！`;
        } else {
          ui.milleQuizMsg = `↻ 答錯沒關係，不糾結！再刷幾層千層派自然會滲透！`;
          window.IndoGameJuice?.SoundJuice?.error?.();
        }
        ui.milleQuizIdx++;
        ui.milleQuizShownAt = Date.now();
        renderSkeletonView();
        return;
      }

      // Kazuma Overlapping & Seino WPM Speedometer
      const overlapBtn = t.closest('[data-overlap-say]');
      if (overlapBtn) {
        const txt = overlapBtn.getAttribute('data-overlap-say');
        const key = overlapBtn.getAttribute('data-overlap-key');
        speakId(txt, false);
        if (key && !state.overlapCompleted.includes(key)) {
          state.overlapCompleted.push(key);
          rewardPoints(15, { category: 'reading', chargeChest: true });
          saveState();
        }
        renderReadingView();
        return;
      }
      if (t.closest('[data-act="wpm-start"]')) {
        ui.wpmRunning = true;
        ui.wpmStartedAt = Date.now();
        ui.wpmLastResult = null;
        renderReadingView();
        return;
      }
      const wpmStopBtn = t.closest('[data-wpm-stop]');
      if (wpmStopBtn && ui.wpmRunning) {
        const elapsed = Math.max(1500, Date.now() - (ui.wpmStartedAt || Date.now()));
        ui.wpmRunning = false;
        ui.wpmLastResult = calculateReadingWpm(wpmStopBtn.getAttribute('data-wpm-stop'), elapsed);
        rewardPoints(12, { category: 'reading' });
        renderReadingView();
        return;
      }

      // Brain-Soaking, ASR Pass Gate, 3-Sec Pause Loop & 50% Media Gate
      const soakStageBtn = t.closest('[data-pick-soak-stage]');
      if (soakStageBtn) {
        state.soakStage = Number(soakStageBtn.getAttribute('data-pick-soak-stage')) || 1;
        saveState();
        renderReadingView();
        return;
      }
      const soakStreamBtn = t.closest('[data-pick-soak-stream]');
      if (soakStreamBtn) {
        ui.soakStreamId = soakStreamBtn.getAttribute('data-pick-soak-stream');
        renderReadingView();
        return;
      }
      if (t.closest('[data-act="next-asr-gate"]')) {
        ui.asrGateIdx++;
        ui.asrLastTranscript = '';
        ui.asrLastOk = null;
        renderReadingView();
        return;
      }
      if (t.closest('[data-act="manual-pass-asr"]')) {
        const gates = data.nineSource?.brainSoaking?.speechPassGates || [];
        const g = gates[ui.asrGateIdx % gates.length];
        if (g && !state.asrPassedIds.includes(g.id)) {
          state.asrPassedIds.push(g.id);
          rewardPoints(15, { category: 'output' });
          saveState();
        }
        ui.asrLastTranscript = g ? g.target : '已實測通過';
        ui.asrLastOk = true;
        renderReadingView();
        return;
      }
      if (t.closest('[data-act="run-asr-gate"]')) {
        const gates = data.nineSource?.brainSoaking?.speechPassGates || [];
        const g = gates[ui.asrGateIdx % gates.length];
        startVoiceInput(
          (transcript) => {
            ui.asrLastTranscript = transcript;
            const targetWords = normIndo(g?.target || '').split(' ').filter(Boolean);
            const spokenNorm = normIndo(transcript);
            const hits = targetWords.filter(w => spokenNorm.includes(w)).length;
            const ok = targetWords.length > 0 && (hits / targetWords.length) >= 0.7;
            ui.asrLastOk = ok;
            if (ok && g && !state.asrPassedIds.includes(g.id)) {
              state.asrPassedIds.push(g.id);
              rewardPoints(20, { category: 'output', chargeChest: true });
              saveState();
            }
            renderReadingView();
          },
          (rec) => {
            ui.outRecording = rec;
            renderReadingView();
          }
        );
        return;
      }
      if (t.closest('[data-act="toggle-3s-loop"]')) {
        const deck = data.nineSource?.brainSoaking?.threeSecPauseDeck || [];
        if (ui.pauseLoopRunning) {
          clearTimeout(ui.pauseLoopTimer);
          ui.pauseLoopRunning = false;
          ui.pauseLoopPhase = '';
          renderReadingView();
        } else if (deck.length) {
          ui.pauseLoopRunning = true;
          const stepLoop = () => {
            if (!ui.pauseLoopRunning) return;
            const item = deck[ui.pauseLoopIdx % deck.length];
            ui.pauseLoopPhase = '⏳ 停頓 3 秒！請捂耳／邊走邊大聲搶答印尼語...';
            renderReadingView();
            ui.pauseLoopTimer = setTimeout(() => {
              if (!ui.pauseLoopRunning) return;
              ui.pauseLoopPhase = `🔊 母語核對：${item.ansId}`;
              speakId(item.ansId, false);
              renderReadingView();
              ui.pauseLoopTimer = setTimeout(() => {
                if (!ui.pauseLoopRunning) return;
                ui.pauseLoopIdx++;
                stepLoop();
              }, 3800);
            }, 3000);
          };
          stepLoop();
        }
        return;
      }
      const mediaQBtn = t.closest('[data-media-qidx]');
      if (mediaQBtn) {
        const idx = Number(mediaQBtn.getAttribute('data-media-qidx'));
        const opt = mediaQBtn.getAttribute('data-media-opt');
        state.mediaQuizAnswers[idx] = opt;
        saveState();
        renderReadingView();
        return;
      }

      // Reverse Translation & 20x Oral Muscle Repetition Counter
      const pickRev = t.closest('[data-pick-rev]');
      if (pickRev) {
        ui.revIdx = Number(pickRev.getAttribute('data-pick-rev')) || 0;
        ui.revDraft = '';
        ui.revResult = null;
        ui.revShowPreEdit = false;
        renderOutputDrillView();
        return;
      }
      if (t.closest('[data-act="toggle-rev-preedit"]')) {
        ui.revShowPreEdit = !ui.revShowPreEdit;
        renderOutputDrillView();
        return;
      }
      if (t.closest('[data-act="check-revtrans"]')) {
        const ta = document.getElementById('fe-rev-textarea');
        ui.revDraft = ta ? ta.value : ui.revDraft;
        const list = data.nineSource?.reverseTranslationLab || [];
        const cur = list[ui.revIdx % list.length];
        ui.revResult = evaluateReverseTranslation(cur, ui.revDraft);
        if (cur) speakId(cur.targetId, false);
        renderOutputDrillView();
        return;
      }
      const revRepBtn = t.closest('[data-rev-rep]');
      if (revRepBtn) {
        const rid = revRepBtn.getAttribute('data-rev-rep');
        const add = Number(revRepBtn.getAttribute('data-rep-add')) || 1;
        const curRec = state.revTransCompleted[rid] || { reps: 0, done: false };
        curRec.reps = Math.min(20, curRec.reps + add);
        if (curRec.reps >= 20 && !curRec.done) {
          curRec.done = true;
          rewardPoints(30, { category: 'output', chargeChest: true });
          window.IndoGameJuice?.burstConfetti?.(45);
        } else {
          rewardPoints(5, { category: 'output' });
        }
        state.revTransCompleted[rid] = curRec;
        saveState();
        renderOutputDrillView();
        return;
      }

      // 13-Week Roadmap Jump & Addiction Pledge Save & AI 3-Stage Pipeline
      const weekGo = t.closest('[data-week-go-view]');
      if (weekGo) {
        const view = weekGo.getAttribute('data-week-go-view');
        const sub = weekGo.getAttribute('data-week-go-sub');
        if (view === 'skeleton-view' && sub) { ui.skTab = sub; renderSkeletonView(); }
        if (view === 'reading-view' && sub) { ui.readMode = sub; renderReadingView(); }
        if (view === 'output-drill-view' && sub) { ui.outTab = sub; renderOutputDrillView(); }
        if (view === 'ultralearning-view' && sub) {
          if (sub === 'soak') { ui.readMode = 'soak'; renderReadingView(); if (typeof window.indoSwitchView === 'function') window.indoSwitchView('reading-view'); return; }
          ui.ultraTab = sub; renderUltralearningView();
        }
        if (view === 'sentences-view' && window.IndoSentenceFirst?.openTab && sub) {
          window.IndoSentenceFirst.openTab(sub);
          return;
        }
        if (typeof window.indoSwitchView === 'function') window.indoSwitchView(view);
        return;
      }
      if (t.closest('[data-act="save-pledge"]')) {
        state.pledge = {
          toDo: document.getElementById('fe-pledge-todo')?.value || '',
          notToDo: document.getElementById('fe-pledge-nottodo')?.value || '',
          vision: document.getElementById('fe-pledge-vision')?.value || '',
          cheatSheet: document.getElementById('fe-pledge-cheatsheet')?.value || ''
        };
        saveState();
        const msg = document.getElementById('fe-pledge-msg');
        if (msg) msg.textContent = '✓ 已儲存你的成癮承諾與極限一頁小抄！';
        return;
      }
      const pickPipe = t.closest('[data-pick-ai-pipeline]');
      if (pickPipe) {
        ui.aiPipelineStage = pickPipe.getAttribute('data-pick-ai-pipeline');
        renderUltralearningView();
        return;
      }
      if (t.closest('[data-act="copy-pipeline-prompt"]')) {
        const sceneIn = document.getElementById('fe-pipe-scene-input');
        if (sceneIn) ui.aiCustomSceneZh = sceneIn.value;
        const txt = compileAiThreeStagePrompt(ui.aiPipelineStage);
        try { navigator.clipboard?.writeText(txt); } catch {}
        const msg = document.getElementById('fe-copy-pipe-msg');
        if (msg) msg.textContent = '✓ 已複製此階段 AI 協作指令！';
        return;
      }
    });

    // Checkbox & Input change listeners
    document.addEventListener('change', (e) => {
      const t = e.target;
      if (t.id === 'toggle-sk-anchors') {
        ui.showSkAnchors = t.checked;
        renderReadingView();
      } else if (t.id === 'toggle-news-dim') {
        ui.newsDimRare = t.checked;
        renderReadingView();
      } else if (t.id === 'fe-pipe-ferriss-select') {
        ui.aiFerrissIdx = Number(t.value) || 0;
        renderUltralearningView();
      } else if (t.id === 'fe-pipe-scene-input') {
        ui.aiCustomSceneZh = t.value;
        renderUltralearningView();
      } else if (t.hasAttribute('data-week-exit')) {
        const key = t.getAttribute('data-week-exit');
        state.weekExitChecks[key] = t.checked;
        if (t.checked) rewardPoints(15, { category: 'drill', chargeChest: true });
        saveState();
        renderUltralearningView();
      } else if (t.hasAttribute('data-habit-check')) {
        const key = t.getAttribute('data-habit-check');
        state.habitStackChecks[key] = t.checked;
        if (t.checked) rewardPoints(8);
        saveState();
        renderUltralearningView();
      } else if (t.hasAttribute('data-sprint-check')) {
        const key = t.getAttribute('data-sprint-check');
        state.sprintChecks[key] = t.checked;
        if (t.checked) rewardPoints(10);
        saveState();
        renderUltralearningView();
      } else if (t.hasAttribute('data-audit-check')) {
        const key = t.getAttribute('data-audit-check');
        state.auditChecks[key] = t.checked;
        saveState();
        renderUltralearningView();
      }
    });
  }

  // ==========================================================================
  // Boot
  // ==========================================================================
  async function boot() {
    try {
      const res = await fetch('ultra-data.json?v=20261210-nine-source');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      data = await res.json();

      // Build fast token lookup set for the 50 skeleton words
      skeletonTokenSet = new Set();
      for (const g of data.skeletonGroups || []) {
        for (const w of g.words || []) {
          for (const variant of [w.word, w.santai, w.baku]) {
            if (!variant) continue;
            for (const part of variant.toLowerCase().split(/[\s/()]+/)) {
              const clean = part.replace(/^-+|-+$/g, '');
              if (clean.length >= 2) skeletonTokenSet.add(clean);
            }
          }
        }
      }

      bindGlobalEvents();
      renderAll();

      // Expose clean public API for inspection, cross-links & automated tests
      window.IndoUltraEngine = {
        getData: () => data,
        getState: () => state,
        evaluateOutputAttempt,
        evaluateStep3Recall,
        computeIdiotIndex,
        harvestLiveWord,
        getWorkbenchLiveWords,
        composeWorkbenchSentence,
        addQuestionBookItem,
        evaluateFeynmanExplanation,
        buildAiTelemetryContext,
        compileSystemPrompt,
        compileAiThreeStagePrompt,
        lintPromptAgainstRedLines,
        evaluateOneSecRecall,
        calculateReadingWpm,
        evaluateReverseTranslation,
        isSundayBufferDay,
        getContentProgressSummary,
        addSrsCard,
        getDueSrsCards,
        reviewSrsCard,
        openSkTab(tabId) {
          ui.skTab = tabId;
          if (typeof window.indoSwitchView === 'function') window.indoSwitchView('skeleton-view');
          renderSkeletonView();
        },
        openUltraTab(tabId) {
          ui.ultraTab = tabId;
          if (typeof window.indoSwitchView === 'function') window.indoSwitchView('ultralearning-view');
          renderUltralearningView();
        },
        openDrillTab(tabId) {
          ui.outTab = tabId;
          if (typeof window.indoSwitchView === 'function') window.indoSwitchView('output-drill-view');
          renderOutputDrillView();
        },
        openDrill(drillId) {
          ui.outTab = 'drill';
          ui.activeDrillId = drillId;
          ui.drillIdx = 0;
          ui.drillScore = 0;
          ui.drillFeedback = null;
          ui.drillDoneSummary = null;
          if (typeof window.indoSwitchView === 'function') window.indoSwitchView('output-drill-view');
          renderOutputDrillView();
        },
        openReadingMode(mode) {
          ui.readMode = mode;
          if (typeof window.indoSwitchView === 'function') window.indoSwitchView('reading-view');
          renderReadingView();
        }
      };
    } catch (err) {
      console.error('IndoUltraEngine load error:', err);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
