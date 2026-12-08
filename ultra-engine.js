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
      srs: {}                    // { id: { id, front, back, note, level, due } }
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

  function addSrsCard(id, front, back, note = '') {
    if (!id || !front) return false;
    const exists = !!state.srs[id];
    if (!exists) {
      state.srs[id] = {
        id,
        front,
        back,
        note,
        level: 0,
        due: Date.now() // due immediately for first retrieval
      };
      saveState();
      return true;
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
    ultraTab: 'planner',     // 'planner' | 'timer' | 'srs' | 'audit'
    timerMode: 25,
    timerRemaining: 25 * 60,
    timerRunning: false,
    timerInterval: null,
    srsIdx: 0,
    srsRevealed: false,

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
    const tabs = [
      { id: 'aha', label: '💡 5 名詞頓悟實驗' },
      { id: 'skeleton50', label: `🦴 50 高頻骨架詞 (${masteredCount}/50)` },
      { id: 'reflex', label: '⚡ 條件反射閃電抽測' },
      { id: 'verbs20', label: '☢️ 20 核心動詞核裂變' },
      { id: 'sandbox', label: '🧩 自由造句沙盒 (CD3)' },
      { id: 'chunks', label: '🧱 24 黃金起手式語塊' }
    ];

    let body = '';
    if (ui.skTab === 'aha') {
      body = renderAhaExperiment();
    } else if (ui.skTab === 'skeleton50') {
      body = renderSkeleton50();
    } else if (ui.skTab === 'reflex') {
      body = renderReflexDrill();
    } else if (ui.skTab === 'verbs20') {
      body = renderVerbs20Fission();
    } else if (ui.skTab === 'sandbox') {
      body = renderSentenceSandbox();
    } else if (ui.skTab === 'chunks') {
      body = renderChunksLab();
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
      { id: 'parallel', label: '📘 動作 A：雙語平行神作（防查字典猜詞）' },
      { id: 'micro', label: '🌱 動作 B：降維微故事（高重複語序本能化）' },
      { id: 'news', label: '📰 動作 C：印尼新聞 3+ 高頻詞自動過濾器' }
    ];

    let body = '';
    if (ui.readMode === 'parallel') body = renderParallelReader();
    else if (ui.readMode === 'micro') body = renderMicroStories();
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
              <div style="font-size:1.25rem;margin-bottom:0.2rem;">${s.icon}</div>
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
                <strong>🗣️ 步驟 4：大聲朗讀兩遍驗收（已完成 ${readPasses} / 2 遍）</strong>
                <div style="font-size:0.84rem;color:var(--text-muted);">第 1 遍跟著語音唸出節奏，第 2 遍看著原文流暢盲讀！</div>
              </div>
              <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
                <button type="button" class="ultra-btn success" data-read-aloud-pass="${passKey}">
                  ${readPasses >= 2 ? '🎉 本段已完成 2 遍朗讀 (+1)' : `✓ 完成第 ${readPasses + 1} 遍大聲朗讀`}
                </button>
                ${ui.paraIdx < story.paragraphs.length - 1 ? `
                  <button type="button" class="ultra-btn primary" data-pick-para="${ui.paraIdx + 1}">下一段（第 ${ui.paraIdx + 2} 段）→</button>
                ` : ''}
              </div>
            </div>
          </div>
        ` : ''}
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

        <h4 style="margin:1rem 0 0.4rem;font-size:1rem;">🔥 本篇自動篩出 ≥ 3 次高頻必學詞（共 ${hotWords.length} 個，一鍵入庫 SRS）</h4>
        <div class="news-hot-grid">
          ${hotWords.map(([w, count]) => {
            const meta = digest.wordMeta[w] || { zh: '高頻核心詞（點擊上方即指即譯看釋義）', root: w, note: '於本篇反覆出現。' };
            const srsId = `news:${w}`;
            const inSrs = !!state.srs[srsId];
            return `
              <div class="news-hot-card">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <strong style="font-size:1.05rem;color:var(--primary);">${esc(w)}</strong>
                  <span class="ultra-pill warning">出現 ${count} 次</span>
                </div>
                <div style="font-weight:800;font-size:0.92rem;">${esc(meta.zh)}</div>
                <div style="font-size:0.8rem;color:var(--purple);">🧩 ${esc(meta.root)}</div>
                <div style="font-size:0.8rem;color:var(--text-muted);">${esc(meta.note)}</div>
                <div style="display:flex;gap:0.35rem;margin-top:0.35rem;">
                  <button type="button" class="ultra-btn" data-ultra-say="${esc(w)}">🔊</button>
                  <button type="button" class="ultra-btn ${inSrs ? 'success' : ''}" data-add-srs="${srsId}" data-srs-front="${esc(w)}" data-srs-back="${esc(meta.zh)}" data-srs-note="${esc(meta.root + ' · ' + meta.note)}" ${inSrs ? 'disabled' : ''}>
                    ${inSrs ? '✓ 已在 SRS' : '+ 加入 SRS'}
                  </button>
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
      saveState();
    }

    return {
      score,
      matchedKeywords,
      missingKeywords,
      trapHits,
      userRaw: rawInput.trim()
    };
  }

  function getTopBottleneckSkill() {
    const entries = Object.entries(state.drillMistakes || {});
    entries.sort((a, b) => b[1] - a[1]);
    return entries[0] && entries[0][1] > 0 ? entries[0][0] : 'register';
  }

  function renderOutputDrillView() {
    const mount = document.getElementById('output-drill-view-root');
    if (!mount || !data) return;

    const tabs = [
      { id: 'loop', label: `🎤 三步防錯口語閉環 (${state.outputLocked.length}/${data.outputScenarios.length})` },
      { id: 'drill', label: '🎯 直接—鑽研—直接（5 分鐘瓶頸鑽研庫）' }
    ];

    mount.innerHTML = `
      <div class="ultra-wrap">
        <div class="ultra-hero-card">
          <div class="ultra-hero-top">
            <div>
              <span class="ultra-pill purple">🎤 第 3–4 階段 · 拒絕「流暢錯覺」的真實溝通輸出引擎</span>
              <h2>三步防錯主動輸出閉環 × 五大速率瓶頸微型鑽研</h2>
              <p>從現成詞庫點單字會製造「我會了」的錯覺！在這裡必須先<strong>不看答案開口說或打字（提取練習）</strong> → 獲取<strong>中式干擾糾正回饋</strong> → <strong>蓋掉答案閉書重說</strong>，再針對最弱瓶頸進行 5 分鐘單點鑽研！</p>
            </div>
            <button type="button" class="ultra-btn accent" data-jump-view="ultralearning-view">查看專注排程 & SRS →</button>
          </div>
          <div class="ultra-subtabs" role="tablist">
            ${tabs.map(t => `
              <button type="button" role="tab" aria-selected="${ui.outTab === t.id}" class="ultra-subtab-btn ${ui.outTab === t.id ? 'active' : ''}" data-out-tab="${t.id}">
                ${t.label}
              </button>
            `).join('')}
          </div>
        </div>
        ${ui.outTab === 'loop' ? renderClosedLoopTrainer() : renderBottleneckDrills()}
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
              <strong>🔍 步驟 2 權威核對與中式干擾診斷（核心骨架命中率：${ui.outDiagnosis.score}%）</strong>
              <span class="ultra-pill ${ui.outDiagnosis.score >= 70 && !ui.outDiagnosis.trapHits.length ? 'success' : 'warning'}">
                你的輸出：${esc(ui.outDiagnosis.userRaw || '（口頭嘗試）')}
              </span>
            </div>

            ${ui.outDiagnosis.trapHits.map(t => `<div class="diagnosis-trap">${esc(t)}</div>`).join('')}

            ${ui.outDiagnosis.missingKeywords.length ? `
              <div style="font-size:0.86rem;color:var(--warning);font-weight:700;">
                🔑 可補強的關鍵骨架／核心詞：${ui.outDiagnosis.missingKeywords.map(k => `<code>${esc(k)}</code>`).join('、')}
              </div>
            ` : '<div style="font-size:0.88rem;color:var(--success);font-weight:800;">✅ 關鍵骨架與核心動詞全部到位！</div>'}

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

            <p style="margin:0;font-size:0.86rem;color:var(--text-muted);">💡 ${esc(sc.why)}</p>

            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:0.35rem;">
              <button type="button" class="ultra-btn primary" data-act="enter-step3">🙈 蓋掉答案 → 進入步驟 3 閉書重說</button>
              <button type="button" class="ultra-btn" data-add-srs="out:${sc.id}" data-srs-front="${esc(sc.promptZh)}" data-srs-back="${esc(sc.santai + ' / ' + sc.baku)}" data-srs-note="${esc(sc.why)}">+ 存進 SRS 複習</button>
            </div>
          </div>
        ` : ''}

        ${ui.outStep === 3 ? `
          <div class="closed-book-shield" data-no-indo-tip="1">
            <h4 style="margin:0 0 0.4rem;color:var(--purple);">🙈 步驟 3：答案已隱藏！請憑記憶「大聲重說一遍」或重新盲打</h4>
            <p style="margin:0 0 0.75rem;font-size:0.88rem;color:var(--text-muted);">這是整套防錯閉環最關鍵的一步——關掉提示憑記憶正確輸出，口腔肌肉與大腦迴路才會真正覆蓋掉中式直譯！</p>
            <textarea id="ultra-step3-input" class="output-textarea" lang="id" placeholder="不看解答，憑記憶重新說出或輸入剛才正確的印尼語...">${esc(ui.outStep3Draft)}</textarea>
            <div id="ultra-mic-status-3" style="font-size:0.83rem;color:var(--accent);margin:0.4rem 0;min-height:1.2em;"></div>
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:0.4rem;">
              <button type="button" class="ultra-btn accent mic-btn ${ui.outRecording ? 'recording' : ''}" data-act="mic-step3">
                ${ui.outRecording ? '⏹️ 停止錄音' : '🎙️ 閉書開口重說驗證'}
              </button>
              <button type="button" class="ultra-btn success" data-act="lock-step3">✓ 我已憑記憶大聲重說正確，鎖定過關 (+15 XP)</button>
              <button type="button" class="ultra-btn" data-act="peek-step2">👀 再核對一次答案</button>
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
    const tabs = [
      { id: 'planner', label: '🗺️ 第 0 階三欄分析＆衝刺／維護排程' },
      { id: 'timer', label: '⏱️ 專注區塊＆費曼計時器' },
      { id: 'srs', label: `🧠 科學抗遺忘 SRS (${dueCount} 張到期)` },
      { id: 'audit', label: '📋 九大原則週檢核＆A/B 實驗室' }
    ];

    let body = '';
    if (ui.ultraTab === 'planner') body = renderMetalearningPlanner();
    else if (ui.ultraTab === 'timer') body = renderFocusTimer();
    else if (ui.ultraTab === 'srs') body = renderSrsDeck();
    else body = renderAuditAndAbLab();

    mount.innerHTML = `
      <div class="ultra-wrap">
        <div class="ultra-hero-card">
          <div class="ultra-hero-top">
            <div>
              <span class="ultra-pill success">🧭 第 0 階段（後設學習）＋ 第 4–5 章長期留存與維護系統</span>
              <h2>Ultralearning 印尼語專案駕駛艙</h2>
              <p>先花 10% 時間畫出印尼語的「概念／事實／程序」三欄地圖與衝刺排程，再用 50 分鐘專注區塊、SRS 抗遺忘卡片與九大原則每週校準，讓每一次投入都精準長在聽說讀實力上！</p>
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

    return `
      <div class="ultra-card">
        <h3>📐 印尼語三欄分析法（Why / What / How · 鎖定真正瓶頸）</h3>
        <p class="ultra-card-sub">一眼看清印尼語中哪些要「理解」、哪些靠「SRS 事實記憶」、哪些必須靠「開口與掃讀程序化」——避免拿錯工具事倍功半！</p>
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
        <h3>🗓️ 專案排程與結業後低成本維護路徑</h3>
        <p class="ultra-card-sub">依照你的時間選擇「7 天極限解碼營」、「30 天溝通與閱讀衝刺」或「結業後維護路徑」，勾選每日進度自動保存！</p>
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
      </div>
    `;
  }

  function renderFocusTimer() {
    const presets = [
      { min: 5, label: '🚀 5 分鐘啟動法則', desc: '對抗拖延！告訴自己只練 5 分鐘就好，輕鬆跨過啟動阻力。' },
      { min: 10, label: '🧠 10 分鐘費曼掙扎計時', desc: '遇到長難句或語法卡關時，強迫自己先推敲 10 分鐘不偷看答案！' },
      { min: 25, label: '🍅 25 分鐘番茄鐘', desc: '高度專注 25 分鐘（關閉手機與通知），休息 5 分鐘。' },
      { min: 50, label: '🔥 50 分鐘深度區塊', desc: 'Ultralearning 黃金區塊：前 20 分閱讀輸入、後 30 分開口輸出與鑽研！' }
    ];
    return `
      <div class="ultra-card" style="text-align:center;">
        <h3 style="justify-content:center;">⏱️ Ultralearning 專注力區塊計時器</h3>
        <p class="ultra-card-sub">建議學習高難度平行閱讀解碼或三步造句時選擇安靜環境；做機械式跟讀或 SRS 閃卡時可在微吵咖啡廳保持高喚醒度。</p>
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
            ${ui.timerRunning ? '⏸️ 暫停計時' : '▶️ 開始專注區塊'}
          </button>
          <button type="button" class="ultra-btn" data-act="timer-reset">🔄 重設</button>
        </div>
      </div>
    `;
  }

  function renderSrsDeck() {
    const allCards = Object.values(state.srs);
    const due = getDueSrsCards();
    const cur = due[ui.srsIdx] || due[0];

    return `
      <div class="ultra-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.6rem;margin-bottom:0.85rem;">
          <div>
            <h3>🧠 科學抗遺忘間隔重複系統（SRS · 1 / 3 / 7 / 14 / 30 天）</h3>
            <p class="ultra-card-sub" style="margin:0;">收集你在 50 骨架、24 語塊、新聞 3+ 高頻詞與三步閉環加入的卡片，在即將遺忘的臨界點主動提取！</p>
          </div>
          <span class="ultra-pill accent">總卡數 ${allCards.length} · 今日到期 ${due.length}</span>
        </div>

        ${allCards.length === 0 ? `
          <div class="srs-card-box">
            <p style="font-weight:700;margin:0 0 0.75rem;">目前尚未收藏任何 SRS 卡片！</p>
            <p style="font-size:0.88rem;color:var(--text-muted);margin:0 0 1rem;">建議先一鍵匯入 10 個最高頻骨架詞，或在「新聞 3+ 高頻詞過濾器」點擊「+ 加入 SRS」。</p>
            <button type="button" class="ultra-btn primary" data-act="seed-srs">⚡ 一鍵匯入前 10 個核心骨架詞到 SRS</button>
          </div>
        ` : due.length === 0 ? `
          <div class="srs-card-box">
            <div style="font-size:2rem;">🎉</div>
            <h4 style="margin:0.35rem 0;">今日到期的 SRS 卡片已全部清空！</h4>
            <p style="font-size:0.88rem;color:var(--text-muted);">記憶正處於穩定上升曲線。快去「平行閱讀」或「三步輸出」吸收新語料！</p>
          </div>
        ` : `
          <div class="srs-card-box" data-no-indo-tip="${ui.srsRevealed ? '' : '1'}">
            <span class="ultra-pill">第 1 步：先在腦中主動提取意思與例句再翻面（間隔等級 Lv.${(cur.level || 0) + 1}）</span>
            <div style="font-size:1.75rem;font-weight:900;color:var(--primary);margin:1rem 0 0.5rem;">${esc(cur.front)}</div>
            <button type="button" class="ultra-btn" data-ultra-say="${esc(cur.front)}" style="margin-bottom:0.9rem;">🔊 聽發音</button>
            ${!ui.srsRevealed ? `
              <div>
                <button type="button" class="ultra-btn primary" data-act="srs-reveal">我已在腦中提取，翻面核對 →</button>
              </div>
            ` : `
              <div style="background:var(--surface);border:1px solid var(--border-color);border-radius:var(--radius-sm);padding:0.9rem;margin-top:0.5rem;text-align:left;">
                <div style="font-size:1.05rem;font-weight:800;color:var(--text-main);">${esc(cur.back)}</div>
                ${cur.note ? `<div style="font-size:0.85rem;color:var(--text-muted);margin-top:0.3rem;">💡 ${esc(cur.note)}</div>` : ''}
              </div>
              <div style="display:flex;justify-content:center;gap:0.65rem;margin-top:0.9rem;flex-wrap:wrap;">
                <button type="button" class="ultra-btn" data-srs-grade="0">↻ 忘記了（重設間隔）</button>
                <button type="button" class="ultra-btn success" data-srs-grade="1">✓ 成功提取（排至 ${SRS_DAYS[Math.min(SRS_DAYS.length - 1, (cur.level ?? 0) + 1)]} 天後）</button>
              </div>
            `}
          </div>
        `}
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

      // Cross-view jump buttons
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
        if (window.IndoWordTooltip?.hide) window.IndoWordTooltip.hide();
        renderOutputDrillView();
        return;
      }
      if (t.closest('[data-act="peek-step2"]')) {
        ui.outStep = 2;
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
        const pool = ui.outCat === '全部' ? data.outputScenarios : data.outputScenarios.filter(s => s.category === ui.outCat);
        const sc = pool[ui.outIdx] || data.outputScenarios[0];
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
        ui.srsRevealed = true;
        renderUltralearningView();
        return;
      }
      const srsGrade = t.closest('[data-srs-grade]');
      if (srsGrade) {
        const due = getDueSrsCards();
        const cur = due[ui.srsIdx] || due[0];
        if (cur) reviewSrsCard(cur.id, srsGrade.getAttribute('data-srs-grade') === '1');
        ui.srsRevealed = false;
        ui.srsIdx = 0;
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
      const res = await fetch('ultra-data.json?v=20261208-ultra');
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
        addSrsCard,
        getDueSrsCards,
        reviewSrsCard,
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
