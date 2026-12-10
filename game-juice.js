/**
 * game-juice.js
 * ============================================================================
 * Shared Octalysis 70/30 White-Hat Gamification & 500ms Sensory Juice Engine
 * Integrated across BOTH Indo Learning Hub (/) and Indo Quest (/quest/).
 *
 * Built from C:\Users\User\OneDrive\文件\Antigravity\Game core theory:
 *  - Octalysis 8 Core Drives (70% White Hat: CD1/CD2/CD3/CD4/CD5 + 30% Ethical Black Hat: CD7/CD8)
 *  - 500ms Sensory Timeline: 0ms Haptics, 0-30ms Web Audio Synth, 16-50ms Spring, 50-450ms Floaties, 100-500ms Canvas Confetti
 *  - Dynamic Pitch-Scaling Combo Audio & SAPS Status Titles (Penjelajah Baru -> Legenda Bahasa)
 *  - Transparent-Odds Mystery Chest with Hard Pity (<= 5 rolls guaranteed Rare/Legendary)
 *  - 10-Point Ethical Safeguards: Opt-out Sensory/Cohort toggles, Rest Mode Streak Shield, Healthy Pace Reminder
 * ============================================================================
 */

(function initIndoGameJuice() {
  'use strict';
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (window.IndoGameJuice) return;

  const PROFILE_KEY = 'indo_game_profile_v1';
  const DAY_MS = 86400000;
  const CHEST_CHARGE_TARGET = 3;

  const RANKS = [
    { minLevel: 1, title: 'Penjelajah Baru（群島啟程者）', icon: '🌱' },
    { minLevel: 2, title: 'Arsitek Kerangka（骨架建築師）', icon: '🦴' },
    { minLevel: 3, title: 'Pembaca Cepat（語境破譯者）', icon: '📖' },
    { minLevel: 4, title: 'Pembicara Lancar（流利開口者）', icon: '🗣️' },
    { minLevel: 5, title: 'Sahabat Warung（雅加達生活通）', icon: '☕' },
    { minLevel: 6, title: 'Pengelana Nusantara（跨島旅人）', icon: '🚆' },
    { minLevel: 7, title: 'Master Gaul & Baku（雙語體大師）', icon: '🔥' },
    { minLevel: 8, title: 'Legenda Bahasa（印尼語傳奇導師）', icon: '👑' }
  ];

  const CULTURAL_EGGS = [
    { id: 'egg1', phrase: 'Tetap Ilmu Padi 🌾', zh: '稻穗越飽滿越低垂：越有實力越謙虛。' },
    { id: 'egg2', phrase: 'Menyala Abangku 🔥', zh: '太炸了大哥！雅加達年輕人最高等級讚美！' },
    { id: 'egg3', phrase: 'Alon-alon asal kelakon 🐢', zh: '爪哇古語：慢慢來，只要持續就能走完終點。' },
    { id: 'egg4', phrase: 'Gotong Royong 🤝', zh: '印尼互助共榮國魂：重物同扛、輕物同提。' },
    { id: 'egg5', phrase: 'Bhinneka Tunggal Ika 🇮🇩', zh: '多元一體：縱有千般相異，本質合為一體。' }
  ];

  const ACHIEVEMENTS = [
    { id: 'ttfw_hero', icon: '🚀', title: '90 秒極速首勝', desc: '完成新手 90 秒聽、讀、說三連首勝任務', rarity: 'Common', secret: false, test: p => !!p.ttfwDone },
    { id: 'sandbox_creator', icon: '🧩', title: '語境造句建築師', desc: '在自由骨架沙盒創造並收藏 3 句專屬句子 (CD3+CD4)', rarity: 'Common', secret: false, test: p => (p.customSentences?.length || 0) >= 3 },
    { id: 'skeleton_architect', icon: '🦴', title: '骨架鋼筋熟手', desc: '完成 15 次以上骨架／核心動詞熟練動作', rarity: 'Rare', secret: false, test: p => (p.counters.skeleton || 0) >= 15 },
    { id: 'parallel_reader', icon: '📘', title: '防查字典破譯者', desc: '完成 3 次以上平行閱讀猜詞或大聲朗讀', rarity: 'Rare', secret: false, test: p => (p.counters.reading || 0) >= 3 },
    { id: 'news_hunter', icon: '📰', title: '3+ 高頻詞獵人', desc: '累積收藏 5 張以上個人 SRS 抗遺忘卡片', rarity: 'Rare', secret: false, test: p => (p.counters.srs || 0) >= 5 },
    { id: 'closed_loop_speaker', icon: '🎤', title: '閉書重說達人', desc: '完成 5 次以上主動開口／三步防錯閉環鎖定', rarity: 'Epic', secret: false, test: p => (p.counters.output || 0) >= 5 },
    { id: 'bottleneck_slayer', icon: '🎯', title: '瓶頸殲滅專家', desc: '完成 3 次以上 Direct-Then-Drill 瓶頸單點鑽研', rarity: 'Epic', secret: false, test: p => (p.counters.drill || 0) >= 3 },
    { id: 'chest_explorer', icon: '🎁', title: '群島寶藏旅人', desc: '透過真實學習充能開啟 3 個驚喜寶箱 (CD7)', rarity: 'Rare', secret: false, test: p => (p.chestsOpened || 0) >= 3 },
    { id: 'streak_7_flame', icon: '🔥', title: 'Menyala 7 日火焰', desc: '連續學習打卡達到 7 天不中斷', rarity: 'Legendary', secret: false, test: p => (p.streak?.current || 0) >= 7 },
    { id: 'feynman_mentor', icon: '🧑‍🏫', title: '費曼白話導師', desc: '在費曼直覺白板完成至少 1 題底層語法白話講解驗收 (CD1+CD3)', rarity: 'Epic', secret: false, test: p => (p.feynmanPassed || 0) >= 1 },
    { id: 'fission_sprinter', icon: '⚡', title: '60 秒骨架裂變王', desc: '在自願開啟的 60 秒骨架極速賽單局達成 6 題以上正確裂變', rarity: 'Epic', secret: false, test: p => (p.fissionBestScore || 0) >= 6 },
    { id: 'night_decoder', icon: '🦉', title: '暗夜破譯者（隱藏彩蛋）', desc: '在深夜 23:00–04:00 完成一次印尼語練習', rarity: 'Epic', secret: true, test: (p, ctx) => { const h = ctx?.hour ?? new Date().getHours(); return (h >= 23 || h < 4) && p.totalActions >= 1; } }
  ];

  const PLAYER_TYPES = {
    achiever:   { id: 'achiever',   icon: '🏆', name: '成就者 (Achiever)',   hat: '白帽左腦 CD2+CD4', focus: '精通破關、消除五維瓶頸雷達紅區、收齊 50 骨架與語塊圖鑑' },
    explorer:   { id: 'explorer',   icon: '🧭', name: '探索者 (Explorer)',   hat: '黃金角落 CD3+CD7', focus: '雙語平行經典書庫免字典破譯、報紙 3+ 活詞彩蛋、A/B 學習實驗' },
    socializer: { id: 'socializer', icon: '🤝', name: '社交者 (Socializer)', hat: '白帽右腦 CD5+CD1', focus: '跨文化稱謂溫度、師徒制費曼白話教學卡與共學戰報分享' },
    killer:     { id: 'killer',     icon: '⚡', name: '競技者 (Killer)',     hat: '自願緊迫 CD6+CD2', focus: '自願開啟 60 秒骨架詞裂變極速賽，挑戰鄰近前 10% 反應段位' }
  };

  const JOURNEY_STAGES = [
    { id: 'discovery',   order: 1, icon: '🔭', name: '1. 發現階段 (Discovery)',   drives: 'CD7 好奇心 ＋ CD1 跨文化使命', tip: '先玩 90 秒極速首勝與 5 名詞頓悟實驗，親眼見證不背單字也能裂變長句！' },
    { id: 'onboarding',  order: 2, icon: '🌱', name: '2. 加入階段 (Onboarding)',  drives: 'CD2 發展成就 ＋ 隱性遊戲化首勝', tip: '用強調／排除法砍掉冷門環綴，在自由沙盒用 5 名詞＋骨架詞造出前 10 句道地印尼話！' },
    { id: 'scaffolding', order: 3, icon: '🧗', name: '3. 攀登階段 (Scaffolding)', drives: 'CD3 創造授權 ＋ CD5 共學 ＋ 自願 CD6 死線', tip: '進入語塊裂變工作台、平行閱讀猜詞與五維瓶頸雷達鑽研，避開過度外在點數疲乏！' },
    { id: 'endgame',     order: 4, icon: '👑', name: '4. 結束階段 (Endgame)',     drives: '純白帽：CD1 導師傳承 ＋ CD3/CD4 個人語料庫 (IKEA 效應)', tip: '拒絕連勝歸零黑帽綁架！用費曼白板傳承直覺、維護個人語塊資產或轉入每週 30 分鐘保鮮模式。' }
  ];

  // ==========================================================================
  // Gamification Math (from GamificationEngine.ts)
  // ==========================================================================
  const GamificationMath = {
    getLevel(xp) {
      if (!xp || xp <= 0) return 1;
      return Math.floor(Math.sqrt(xp / 100)) + 1;
    },
    getXPForLevel(level) {
      if (level <= 1) return 0;
      return Math.pow(level - 1, 2) * 100;
    },
    getRank(level) {
      let chosen = RANKS[0];
      for (const r of RANKS) {
        if (level >= r.minLevel) chosen = r;
      }
      return chosen;
    },
    getProgress(xp) {
      const safeXp = Math.max(0, Number(xp) || 0);
      const level = this.getLevel(safeXp);
      const currentLevelXP = this.getXPForLevel(level);
      const nextLevelXP = this.getXPForLevel(level + 1);
      const xpInLevel = safeXp - currentLevelXP;
      const xpNeededForNext = Math.max(1, nextLevelXP - currentLevelXP);
      const percent = Math.min(100, Math.max(0, Math.round((xpInLevel / xpNeededForNext) * 100)));
      const rank = this.getRank(level);
      return { level, rank, currentLevelXP, nextLevelXP, xpInLevel, xpNeededForNext, percent };
    }
  };

  // ==========================================================================
  // State Persistence
  // ==========================================================================
  function todayKey(now = Date.now()) {
    const d = new Date(now);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function defaultProfile() {
    return {
      xp: 0,
      weeklyXp: 0,
      weekKey: '',
      gems: 50,
      freezes: 1,
      totalActions: 0,
      ttfwDone: false,
      chestCharge: 0,
      chestsReady: 0,
      chestsOpened: 0,
      pityCounter: 0,
      doubleXpUntil: 0,
      eggsCollected: [],
      customSentences: [],
      badges: [],
      playerType: 'explorer',
      feynmanPassed: 0,
      fissionBestScore: 0,
      counters: { skeleton: 0, reading: 0, output: 0, drill: 0, srs: 0 },
      streak: { current: 0, highest: 0, lastDay: '' },
      sessionStartedAt: Date.now(),
      breakNudged: false,
      settings: {
        soundEnabled: true,
        effectsEnabled: true,
        hapticsEnabled: true,
        showCohort: true,
        restMode: false
      }
    };
  }

  function loadProfile() {
    try {
      const raw = localStorage.getItem(PROFILE_KEY);
      if (!raw) return defaultProfile();
      const parsed = JSON.parse(raw);
      return {
        ...defaultProfile(),
        ...parsed,
        counters: { ...defaultProfile().counters, ...(parsed.counters || {}) },
        streak: { ...defaultProfile().streak, ...(parsed.streak || {}) },
        settings: { ...defaultProfile().settings, ...(parsed.settings || {}) }
      };
    } catch {
      return defaultProfile();
    }
  }

  let profile = loadProfile();
  const listeners = new Set();

  function saveProfile() {
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    } catch {}
    syncHudDock();
    listeners.forEach(fn => { try { fn(profile); } catch {} });
  }

  function getWeekKey(now = Date.now()) {
    const d = new Date(now);
    const first = new Date(d.getFullYear(), 0, 1);
    const week = Math.ceil((((d - first) / DAY_MS) + first.getDay() + 1) / 7);
    return `${d.getFullYear()}-W${String(week).padStart(2, '0')}`;
  }

  function ensureWeek(now = Date.now()) {
    const wk = getWeekKey(now);
    if (profile.weekKey !== wk) {
      profile.weekKey = wk;
      profile.weeklyXp = 0;
    }
  }

  // ==========================================================================
  // 500ms Sensory Juice: SoundJuice (Web Audio API) + HapticJuice + VisualJuice
  // ==========================================================================
  let audioCtx = null;
  function getCtx() {
    if (!profile.settings.soundEnabled || typeof window === 'undefined') return null;
    try {
      if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) audioCtx = new AC();
      }
      if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
      return audioCtx;
    } catch {
      return null;
    }
  }

  function playTone(freq, startOffset, duration, type = 'sine', gainPeak = 0.14) {
    const ctx = getCtx();
    if (!ctx) return;
    try {
      const t = ctx.currentTime + startOffset;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(gainPeak, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
      osc.connect(g).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + duration + 0.02);
    } catch {}
  }

  const SoundJuice = {
    click()   { playTone(1150, 0, 0.035, 'sine', 0.045); },
    coin()    { playTone(987.77, 0, 0.12, 'sine', 0.14); playTone(1318.51, 0.075, 0.22, 'sine', 0.14); },
    success() { playTone(587.33, 0, 0.11, 'sine', 0.13); playTone(880.0, 0.085, 0.2, 'sine', 0.14); },
    combo(streak = 1) {
      // Pentatonic ascending pitch scaling for Flow Channel audio juice
      const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];
      const idx = Math.min(scale.length - 1, Math.max(0, (streak || 1) - 1));
      playTone(scale[idx], 0, 0.1, 'sine', 0.13);
      playTone(scale[Math.min(scale.length - 1, idx + 1)], 0.065, 0.18, 'triangle', 0.14);
    },
    levelUp() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => playTone(f, i * 0.08, 0.26, 'triangle', 0.17));
    },
    chest() {
      // Shimmering 3-note golden mystery arpeggio
      [659.25, 830.61, 987.77, 1318.51, 1567.98].forEach((f, i) => playTone(f, i * 0.065, 0.28, 'sine', 0.15));
    },
    fire() {
      const ctx = getCtx();
      if (!ctx) return;
      try {
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(240, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.18);
        g.gain.setValueAtTime(0.08, now);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
        osc.connect(g).connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.26);
      } catch {}
    },
    error() {
      playTone(170, 0, 0.12, 'triangle', 0.11);
      playTone(130, 0.08, 0.15, 'triangle', 0.1);
    }
  };

  const HapticJuice = {
    lightTap() { if (profile.settings.hapticsEnabled && typeof navigator !== 'undefined' && navigator.vibrate) { try { navigator.vibrate(15); } catch {} } },
    success()  { if (profile.settings.hapticsEnabled && typeof navigator !== 'undefined' && navigator.vibrate) { try { navigator.vibrate([20, 40, 20]); } catch {} } },
    warning()  { if (profile.settings.hapticsEnabled && typeof navigator !== 'undefined' && navigator.vibrate) { try { navigator.vibrate([45, 55, 45]); } catch {} } }
  };

  function prefersReducedMotion() {
    return typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  let lastPointer = { x: 0, y: 0 };
  if (typeof document !== 'undefined') {
    document.addEventListener('pointerdown', (e) => {
      lastPointer = { x: e.clientX || window.innerWidth / 2, y: e.clientY || window.innerHeight / 2 };
    }, { passive: true });
  }

  function spawnFloatie(text, variant = 'xp', coords = null) {
    if (!profile.settings.effectsEnabled || prefersReducedMotion() || !document.body) return;
    const el = document.createElement('div');
    el.className = `gj-floatie ${variant}`;
    el.textContent = text;
    const x = (coords?.x || lastPointer.x || window.innerWidth / 2) + (Math.random() * 28 - 14);
    const y = Math.max(80, (coords?.y || lastPointer.y || window.innerHeight / 2) - 12);
    el.style.left = `${Math.round(x)}px`;
    el.style.top = `${Math.round(y)}px`;
    document.body.appendChild(el);
    setTimeout(() => { try { el.remove(); } catch {} }, 950);
  }

  function burstConfetti(count = 48) {
    if (!profile.settings.effectsEnabled || prefersReducedMotion() || !document.body) return;
    try {
      const canvas = document.createElement('canvas');
      canvas.id = 'gj-confetti-canvas';
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      document.body.appendChild(canvas);
      const ctx = canvas.getContext('2d');
      if (!ctx) { canvas.remove(); return; }
      const colors = ['#2fb36b', '#f59e0b', '#0ea5e9', '#ec4899', '#8b5cf6', '#ef4444'];
      const particles = Array.from({ length: count }, (_, i) => ({
        x: canvas.width * (0.25 + Math.random() * 0.5),
        y: canvas.height * 0.38,
        vx: (Math.random() - 0.5) * 14,
        vy: -Math.random() * 12 - 4,
        size: 6 + Math.random() * 6,
        color: colors[i % colors.length],
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.25,
        life: 1
      }));
      let frame = 0;
      function step() {
        frame++;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        let alive = false;
        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.36;
          p.vx *= 0.99;
          p.rot += p.vrot;
          p.life -= 0.016;
          if (p.life > 0 && p.y < canvas.height + 20) {
            alive = true;
            ctx.save();
            ctx.globalAlpha = Math.max(0, p.life);
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
            ctx.restore();
          }
        }
        if (alive && frame < 110) window.requestAnimationFrame(step);
        else canvas.remove();
      }
      window.requestAnimationFrame(step);
    } catch {}
  }

  let toastStack = null;
  function showToast(title, body, icon = '✨', rarity = 'Common') {
    if (!document.body) return;
    if (!toastStack) {
      toastStack = document.createElement('div');
      toastStack.className = 'gj-toast-stack';
      toastStack.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastStack);
    }
    const el = document.createElement('div');
    el.className = `gj-toast rarity-${rarity}`;
    el.innerHTML = `
      <div class="gj-toast-icon">${icon}</div>
      <div>
        <div class="gj-toast-title">${esc(title)}</div>
        <div class="gj-toast-body">${esc(body)}</div>
      </div>
    `;
    toastStack.appendChild(el);
    setTimeout(() => { try { el.remove(); } catch {} }, 4200);
  }

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // ==========================================================================
  // Core Gamification Actions (XP, Streak with Rest Shield, Chest, Badges)
  // ==========================================================================
  function isDoubleXpActive(now = Date.now()) {
    return (profile.doubleXpUntil || 0) > now;
  }

  function recordDailyStreak(now = Date.now()) {
    const today = todayKey(now);
    const yesterday = todayKey(now - DAY_MS);
    if (profile.streak.lastDay === today) return { changed: false, current: profile.streak.current };

    const twoDaysAgo = todayKey(now - 2 * DAY_MS);
    const isMondayAfterSundayBuffer = new Date(now).getDay() === 1 && profile.streak.lastDay === twoDaysAgo;

    if (!profile.streak.lastDay || profile.streak.lastDay === yesterday) {
      profile.streak.current += 1;
    } else if (isMondayAfterSundayBuffer) {
      // Seino Takaya Rule 3: Built-in Sunday Buffer Domino Gap (zero freeze cost, zero streak break!)
      profile.streak.current += 1;
      showToast('🗓️ 週日骨牌緩衝日自動銜接！', `週六至週一完美銜接，不扣凍結卡，連勝推進至 ${profile.streak.current} 天！`, '🛡️', 'Rare');
    } else if (profile.settings.restMode) {
      // Ethical Rest Mode Shield: preserves streak guilt-free!
      profile.streak.current = Math.max(1, profile.streak.current);
      showToast('🛡️ 休養保護盾已為你守護連勝', `歡迎回來！你的 ${profile.streak.current} 天連勝完整保留。`, '🛡️', 'Rare');
    } else if (profile.freezes > 0) {
      profile.freezes -= 1;
      profile.streak.current += 1;
      showToast('❄️ 連勝凍結卡自動救援', `已消耗 1 張凍結卡保住你的 ${profile.streak.current} 天連勝！`, '❄️', 'Rare');
    } else {
      profile.streak.current = 1;
    }
    profile.streak.lastDay = today;
    profile.streak.highest = Math.max(profile.streak.highest, profile.streak.current);
    return { changed: true, current: profile.streak.current };
  }

  function checkHealthyPace(now = Date.now()) {
    if (profile.breakNudged) return;
    const elapsedMin = (now - (profile.sessionStartedAt || now)) / 60000;
    if (elapsedMin >= 45) {
      profile.breakNudged = true;
      showToast('🌿 專注達 45 分鐘！建議休息 5 分鐘', '大腦在間隔休息時才會把印尼語轉成長期記憶，喝口水伸展一下吧！', '☕', 'Common');
    }
  }

  function checkAchievements(ctx = {}) {
    const newly = [];
    for (const ach of ACHIEVEMENTS) {
      if (!profile.badges.includes(ach.id) && ach.test(profile, ctx)) {
        profile.badges.push(ach.id);
        profile.gems += ach.rarity === 'Legendary' ? 40 : ach.rarity === 'Epic' ? 25 : 15;
        newly.push(ach);
        SoundJuice.fire();
        showToast(`🏆 解鎖成就：${ach.title}`, `${ach.desc} (+💎)`, ach.icon, ach.rarity);
      }
    }
    return newly;
  }

  function rewardAction({ xp = 10, category = null, combo = 0, chargeChest = false, label = '', coords = null, now = Date.now() } = {}) {
    ensureWeek(now);
    const prevLvl = GamificationMath.getLevel(profile.xp);
    const mult = isDoubleXpActive(now) ? 2 : 1;
    const gainedXp = Math.max(1, Math.round(xp * mult));

    profile.xp += gainedXp;
    profile.weeklyXp += gainedXp;
    profile.totalActions += 1;
    if (category && profile.counters[category] !== undefined) {
      profile.counters[category] += 1;
    }

    recordDailyStreak(now);
    checkHealthyPace(now);

    const newLvl = GamificationMath.getLevel(profile.xp);
    const leveledUp = newLvl > prevLvl;

    let chestEarned = false;
    if (chargeChest) {
      profile.chestCharge += 1;
      if (profile.chestCharge >= CHEST_CHARGE_TARGET) {
        profile.chestCharge = 0;
        profile.chestsReady += 1;
        chestEarned = true;
      }
    }

    // Sensory Juice orchestration (500ms timeline)
    if (leveledUp) {
      const rank = GamificationMath.getRank(newLvl);
      SoundJuice.levelUp();
      HapticJuice.success();
      spawnFloatie(`👑 晉升 Lv.${newLvl}！`, 'levelup', coords);
      burstConfetti(60);
      showToast(`🎉 升級 Lv.${newLvl}：${rank.title}`, '你的真實印尼語聽說讀實力再上一階！', rank.icon, 'Legendary');
    } else if (combo >= 2) {
      SoundJuice.combo(combo);
      HapticJuice.lightTap();
      spawnFloatie(`+${gainedXp} XP 🔥x${combo}`, 'combo', coords);
    } else {
      SoundJuice.coin();
      HapticJuice.lightTap();
      spawnFloatie(`+${gainedXp} XP${mult > 1 ? ' (2×)' : ''} ⚡`, 'xp', coords);
    }

    if (chestEarned) {
      SoundJuice.chest();
      showToast('🎁 群島驚喜寶箱已充能完成！', '點擊左下角「護照／寶箱」即可開啟透明機率獎勵！', '🎁', 'Epic');
    }

    checkAchievements({ hour: new Date(now).getHours() });
    saveProfile();
    return { gainedXp, leveledUp, newLvl, chestEarned, mult };
  }

  /**
   * Open Mystery Chest with 100% Transparent Odds + Hard Pity (<= 5 guaranteed high-tier)
   * Odds: 55% Gems (+25), 25% 15-min 2x XP Potion, 15% Streak Freeze (+1), 5% Legendary Cultural Egg (+40 Gems)
   */
  function openChest(rng = Math.random, now = Date.now()) {
    if (profile.chestsReady <= 0) return null;
    profile.chestsReady -= 1;
    profile.chestsOpened += 1;

    let reward = null;
    const hitPity = profile.pityCounter >= 4;
    const roll = hitPity ? 0.85 : rng();

    if (roll < 0.55) {
      profile.pityCounter += 1;
      profile.gems += 25;
      reward = { type: 'gems', icon: '💎', title: '群島寶石袋 (+25 💎)', desc: '可用於兌換連勝凍結卡或寶箱鑰匙！', rarity: 'Common', pityTriggered: false };
    } else if (roll < 0.80 || (hitPity && roll < 0.90)) {
      profile.pityCounter = 0;
      profile.doubleXpUntil = Math.max(now, profile.doubleXpUntil || 0) + 15 * 60 * 1000;
      reward = { type: 'double_xp', icon: '⚡', title: '15 分鐘 2× XP 專注藥水', desc: '接下來 15 分鐘內所有聽說讀練習經驗值直接翻倍！', rarity: 'Rare', pityTriggered: hitPity };
    } else if (roll < 0.95 && !hitPity) {
      profile.pityCounter = 0;
      profile.freezes = Math.min(5, (profile.freezes || 0) + 1);
      reward = { type: 'freeze', icon: '❄️', title: '連勝凍結護盾 (+1 張)', desc: '偶爾忙碌漏練一天時自動保住你的學習連勝！', rarity: 'Epic', pityTriggered: false };
    } else {
      profile.pityCounter = 0;
      profile.gems += 40;
      const uncollected = CULTURAL_EGGS.filter(e => !profile.eggsCollected.includes(e.id));
      const egg = (uncollected.length ? uncollected : CULTURAL_EGGS)[profile.chestsOpened % (uncollected.length || CULTURAL_EGGS.length)];
      if (!profile.eggsCollected.includes(egg.id)) profile.eggsCollected.push(egg.id);
      reward = { type: 'legendary_egg', icon: '🌟', title: `傳奇文化彩蛋：${egg.phrase}`, desc: `${egg.zh}（額外獲得 +40 💎！）`, rarity: 'Legendary', egg, pityTriggered: hitPity };
    }

    SoundJuice.chest();
    HapticJuice.success();
    burstConfetti(reward.rarity === 'Legendary' ? 75 : 40);
    checkAchievements({ hour: new Date(now).getHours() });
    saveProfile();
    return reward;
  }

  function buyChestWithGems(cost = 60) {
    if (profile.gems < cost) {
      SoundJuice.error();
      HapticJuice.warning();
      return false;
    }
    profile.gems -= cost;
    profile.chestsReady += 1;
    SoundJuice.coin();
    saveProfile();
    return true;
  }

  function saveCustomSentence(idText, zhText) {
    const cleanId = String(idText || '').trim();
    if (!cleanId) return false;
    if (profile.customSentences.some(s => s.id === cleanId)) return false;
    profile.customSentences.unshift({ id: cleanId, zh: zhText || '', at: todayKey() });
    if (profile.customSentences.length > 40) profile.customSentences.length = 40;
    rewardAction({ xp: 15, category: 'skeleton', chargeChest: true, label: '自由造句收藏' });
    return true;
  }

  function markTtfwComplete() {
    if (profile.ttfwDone) return false;
    profile.ttfwDone = true;
    profile.chestsReady += 1; // Free welcome Mystery Chest upon 90s First Win!
    rewardAction({ xp: 60, category: 'output', chargeChest: false, label: '90 秒極速首勝' });
    burstConfetti(70);
    showToast('🎉 90 秒極速首勝達成！', '贈送 1 個免費群島驚喜寶箱＋解鎖「90 秒極速首勝」徽章！', '🚀', 'Epic');
    return true;
  }

  /**
   * Relative Local Weekly Cohort (AP2 Antidote: never show discouraging million-user global boards)
   */
  function getLocalCohort() {
    ensureWeek();
    const myXp = profile.weeklyXp || 0;
    const base = Math.max(40, Math.floor(myXp / 30) * 30);
    const peers = [
      { name: 'Rina (萬隆自學者)', xp: base + 95, icon: '☕' },
      { name: 'Kenji (雅加達商務)', xp: base + 45, icon: '🚆' },
      { name: '你（目前進度）', xp: myXp, icon: GamificationMath.getProgress(profile.xp).rank.icon, isMe: true },
      { name: 'Mei (峇里島旅人)', xp: Math.max(10, myXp - 20), icon: '🏝️' },
      { name: 'Dito (新手啟程)', xp: Math.max(0, myXp - 50), icon: '🌱' }
    ].sort((a, b) => b.xp - a.xp);
    return peers;
  }

  function buildShareReport() {
    const prog = GamificationMath.getProgress(profile.xp);
    return [
      `🇮🇩 我的印尼語超速習得護照（Indo Hub × Quest）`,
      `${prog.rank.icon} Lv.${prog.level} ${prog.rank.title}｜⚡ ${profile.xp} XP｜🔥 連勝 ${profile.streak.current} 天`,
      `🦴 骨架練習 ${profile.counters.skeleton} 次｜📖 平行閱讀 ${profile.counters.reading} 次｜🎤 主動開口 ${profile.counters.output} 次｜🎯 瓶頸鑽研 ${profile.counters.drill} 次`,
      `🏆 已解鎖 ${profile.badges.length} / ${ACHIEVEMENTS.length} 枚技能徽章`,
      `👉 https://waatax.github.io/Indonesia/`
    ].join('\n');
  }

  function updateSetting(key, val) {
    if (key in profile.settings) {
      profile.settings[key] = !!val;
      saveProfile();
    }
  }

  function getPlayerType() {
    return PLAYER_TYPES[profile.playerType] || PLAYER_TYPES.explorer;
  }

  function setPlayerType(typeId) {
    if (!PLAYER_TYPES[typeId]) return false;
    profile.playerType = typeId;
    saveProfile();
    return true;
  }

  function getJourneyStage() {
    const lvl = GamificationMath.getLevel(profile.xp);
    const acts = profile.totalActions || 0;
    if (lvl >= 6 || acts >= 120) return JOURNEY_STAGES[3]; // Endgame
    if (acts >= 20 || (profile.counters.reading >= 2 && profile.counters.output >= 2)) return JOURNEY_STAGES[2]; // Scaffolding
    if (profile.ttfwDone || acts >= 3) return JOURNEY_STAGES[1]; // Onboarding
    return JOURNEY_STAGES[0]; // Discovery
  }

  function recordFeynmanPass() {
    profile.feynmanPassed = (profile.feynmanPassed || 0) + 1;
    rewardAction({ xp: 25, category: 'output', chargeChest: true, label: '費曼直覺驗收通過' });
    return profile.feynmanPassed;
  }

  function recordFissionSprint(score) {
    const clean = Math.max(0, Number(score) || 0);
    const isNewBest = clean > (profile.fissionBestScore || 0);
    if (isNewBest) profile.fissionBestScore = clean;
    rewardAction({ xp: Math.max(10, clean * 4), category: 'skeleton', chargeChest: clean >= 4, label: '60 秒骨架裂變完賽' });
    return { score: clean, best: profile.fissionBestScore, isNewBest, bracket: getFissionBracket(clean) };
  }

  function getFissionBracket(score = profile.fissionBestScore || 0) {
    const s = Math.max(0, Number(score) || 0);
    const percentile = s >= 10 ? '前 5% 傳奇裂變段位' : s >= 7 ? '前 10% 菁英反射段位' : s >= 4 ? '前 25% 流利起步段位' : '鄰近熱身進步區間';
    const base = Math.max(3, s);
    return {
      percentile,
      peers: [
        { name: 'Ardi (泗水極速組)', score: base + 2, icon: '⚡' },
        { name: '你（本局／最佳紀錄）', score: s, icon: '🔥', isMe: true },
        { name: 'Lin (台北自學組)', score: Math.max(1, base - 1), icon: '🦴' },
        { name: 'Sinta (萬隆共學組)', score: Math.max(1, base - 2), icon: '🌱' }
      ].sort((a, b) => b.score - a.score)
    };
  }

  function getStrategyMetrics() {
    const winStates = (profile.counters.skeleton || 0) + (profile.counters.reading || 0) + (profile.counters.output || 0) + (profile.counters.srs || 0);
    return {
      journey: getJourneyStage(),
      player: getPlayerType(),
      winStates,
      ikeaAssets: (profile.customSentences?.length || 0),
      speakingLoops: profile.counters.output || 0,
      dictFreeReads: profile.counters.reading || 0,
      srsRetrievals: profile.counters.srs || 0
    };
  }

  // ==========================================================================
  // Global Compact HUD Dock + Nusantara Passport & Ethics Modal
  // ==========================================================================
  let dockEl = null;
  let modalEl = null;
  let lastChestReward = null;

  function syncHudDock() {
    if (!dockEl) return;
    const prog = GamificationMath.getProgress(profile.xp);
    const is2x = isDoubleXpActive();
    dockEl.innerHTML = `
      <span class="gj-hud-lvl">${prog.rank.icon} Lv.${prog.level}</span>
      <span class="gj-hud-meta">
        <span>⚡ ${profile.xp}</span>
        <span>🔥 ${profile.streak.current}</span>
        ${profile.settings.restMode ? '<span title="休養保護盾開啟中">🛡️</span>' : ''}
        ${is2x ? '<span class="gj-hud-2x-tag">2× XP</span>' : ''}
        ${profile.chestsReady > 0 ? `<span class="gj-hud-chest-dot">🎁 ${profile.chestsReady}</span>` : `<span style="opacity:0.65;font-size:0.74rem;">🎁 ${profile.chestCharge}/${CHEST_CHARGE_TARGET}</span>`}
      </span>
    `;
  }

  function renderPassportModal() {
    if (!modalEl) return;
    const prog = GamificationMath.getProgress(profile.xp);
    const cohort = getLocalCohort();
    const is2x = isDoubleXpActive();
    const rem2xMin = is2x ? Math.ceil((profile.doubleXpUntil - Date.now()) / 60000) : 0;

    modalEl.innerHTML = `
      <div class="gj-modal-card" role="dialog" aria-modal="true" aria-label="群島語言護照與遊戲化設定">
        <div class="gj-modal-head">
          <div>
            <div style="font-size:0.78rem;font-weight:800;color:#f59e0b;">OCTALYSIS 白帽賦能 × SAPS 地位護照</div>
            <h3 style="margin:2px 0 0;font-size:1.3rem;">${prog.rank.icon} Lv.${prog.level} · ${esc(prog.rank.title)}</h3>
          </div>
          <button type="button" class="gj-modal-close" data-gj-close="1" aria-label="關閉">✕</button>
        </div>

        <div style="display:flex;justify-content:space-between;font-size:0.84rem;font-weight:700;margin-bottom:6px;">
          <span>總經驗值 ⚡ ${profile.xp} XP（本週 +${profile.weeklyXp}）</span>
          <span>距下一級還需 ${prog.xpNeededForNext - prog.xpInLevel} XP</span>
        </div>
        <div class="gj-progress-bar"><div class="gj-progress-fill" style="width:${prog.percent}%"></div></div>

        <!-- Octalysis Level 2 Journey Stage + Level 3 Bartle Player Switcher -->
        <div class="gj-journey-banner">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
            <strong>${getJourneyStage().icon} 當前八角旅程：${esc(getJourneyStage().name)}</strong>
            <span class="gj-rarity-tag gj-rarity-Rare" style="margin:0;">${esc(getJourneyStage().drives)}</span>
          </div>
          <div style="font-size:0.8rem;opacity:0.88;margin-top:4px;">${esc(getJourneyStage().tip)}</div>
          <div style="margin-top:9px;font-size:0.8rem;font-weight:800;">🎭 切換你的學習動機人格（Level-3 Bartle 動態適配）：</div>
          <div class="gj-player-type-row">
            ${Object.values(PLAYER_TYPES).map(pt => `
              <button type="button" class="gj-ptype-btn ${profile.playerType === pt.id ? 'active' : ''}" data-gj-ptype="${pt.id}">
                <span>${pt.icon} ${esc(pt.name.split(' ')[0])}</span>
              </button>
            `).join('')}
          </div>
          <div style="font-size:0.78rem;color:var(--text-muted, #64748b);margin-top:5px;">
            ✨ 目前適配（${esc(getPlayerType().hat)}）：${esc(getPlayerType().focus)}
          </div>
        </div>

        <div class="passport-grid">
          <div class="passport-pillar"><strong>🦴 骨架與造句</strong><div style="font-size:1.2rem;font-weight:900;margin-top:4px;">${profile.counters.skeleton} 次 · ${profile.customSentences.length} 自創句</div></div>
          <div class="passport-pillar"><strong>📖 平行閱讀＆新聞</strong><div style="font-size:1.2rem;font-weight:900;margin-top:4px;">${profile.counters.reading} 次 · ${profile.counters.srs} SRS 卡</div></div>
          <div class="passport-pillar"><strong>🎤 主動開口閉環</strong><div style="font-size:1.2rem;font-weight:900;margin-top:4px;">${profile.counters.output} 次 · 🎯 ${profile.counters.drill} 鑽研</div></div>
        </div>

        <!-- CD7 Transparent-Odds Mystery Chest Vault -->
        <div class="chest-vault-box">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
            <div>
              <strong style="font-size:1rem;">🎁 群島驚喜寶箱（每完成 3 次真實學習充能 1 個）</strong>
              <div style="font-size:0.82rem;opacity:0.85;margin-top:2px;">
                待開啟：<strong>${profile.chestsReady}</strong> 個 · 目前充能：${profile.chestCharge}/${CHEST_CHARGE_TARGET} · 💎 持有 ${profile.gems} 寶石 · 保底進度：${profile.pityCounter}/4
                ${is2x ? ` · <strong style="color:#10b981;">⚡ 2× XP 剩餘 ${rem2xMin} 分鐘</strong>` : ''}
              </div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="ultra-btn primary" data-gj-open-chest="1" ${profile.chestsReady <= 0 ? 'disabled' : ''}>🎁 開啟寶箱 (${profile.chestsReady})</button>
              <button type="button" class="ultra-btn" data-gj-buy-chest="1" ${profile.gems < 60 ? 'disabled' : ''}>60 💎 兌換寶箱</button>
            </div>
          </div>
          <div style="font-size:0.76rem;margin-top:8px;opacity:0.8;">
            🔍 <strong>倫理機率公示（硬性保底 ≤ 5 抽必中稀有）：</strong> 55% 💎寶石(+25)｜25% ⚡15分 2× XP 藥水｜15% ❄️連勝凍結卡｜5% 🌟傳奇文化彩蛋(+40💎)
          </div>
          ${lastChestReward ? `
            <div style="margin-top:10px;padding:10px 12px;border-radius:10px;background:var(--surface, var(--card,#fff));border:2px solid #f59e0b;">
              <strong>${lastChestReward.icon} 剛開出：${esc(lastChestReward.title)}</strong> ${lastChestReward.pityTriggered ? '<span style="color:#8b5cf6;font-size:0.78rem;font-weight:800;">（保底觸發！）</span>' : ''}
              <div style="font-size:0.82rem;opacity:0.85;margin-top:2px;">${esc(lastChestReward.desc)}</div>
            </div>
          ` : ''}
        </div>

        <!-- CD5 Non-Intrusive Relative Local Cohort (AP2 Antidote) -->
        ${profile.settings.showCohort ? `
          <div style="margin:14px 0;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;flex-wrap:wrap;gap:6px;">
              <strong>🤝 本週鄰近同儕小圈（相對進度，非絕望總榜）</strong>
              <button type="button" class="ultra-btn" data-gj-copy-report="1">📋 複製我的戰報卡（可選分享）</button>
            </div>
            ${cohort.map((p, idx) => `
              <div class="cohort-row ${p.isMe ? 'me' : ''}">
                <span>#${idx + 1} ${p.icon} ${esc(p.name)}</span>
                <span>⚡ ${p.xp} XP</span>
              </div>
            `).join('')}
          </div>
        ` : ''}

        <!-- Skill-Gated Rarity Achievements -->
        <div style="margin:14px 0;">
          <strong>🏆 技能認證徽章（${profile.badges.length} / ${ACHIEVEMENTS.length} · 綁定真實聽說讀突破）</strong>
          <div class="gj-badge-grid">
            ${ACHIEVEMENTS.map(ach => {
              const unlocked = profile.badges.includes(ach.id);
              const hideSecret = ach.secret && !unlocked;
              return `
                <div class="gj-badge-card ${unlocked ? 'unlocked' : ''}">
                  <span class="gj-rarity-tag gj-rarity-${ach.rarity}">${ach.rarity}${ach.secret ? ' · 隱藏' : ''}</span>
                  <div style="font-weight:800;font-size:0.88rem;">${hideSecret ? '❓ 神秘彩蛋成就' : `${ach.icon} ${esc(ach.title)}`}</div>
                  <div style="font-size:0.76rem;opacity:0.8;margin-top:3px;">${hideSecret ? '在特別時段或探索中自動觸發解鎖...' : esc(ach.desc)}</div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- 10-Point Ethical Safeguards Controls -->
        <div style="margin-top:16px;">
          <strong style="display:block;margin-bottom:8px;">⚖️ 遊戲化倫理與感官自主設定（隨時一鍵開關，絕無黑帽綁架）</strong>
          <label class="ethics-toggle-row">
            <span>🛡️ <strong>休養保護盾 (Rest Mode)</strong>：生病／旅遊／考試期間暫停連勝歸零計算</span>
            <input type="checkbox" data-gj-setting="restMode" ${profile.settings.restMode ? 'checked' : ''} />
          </label>
          <label class="ethics-toggle-row">
            <span>🔊 <strong>8-bit 感官音效 (Sound Juice)</strong>：答對連擊升調、金幣與升級號角</span>
            <input type="checkbox" data-gj-setting="soundEnabled" ${profile.settings.soundEnabled ? 'checked' : ''} />
          </label>
          <label class="ethics-toggle-row">
            <span>✨ <strong>飄字 ＋ 彩花粒子特效 (Visual Juice)</strong>：+XP 浮動飄字與里程碑慶祝</span>
            <input type="checkbox" data-gj-setting="effectsEnabled" ${profile.settings.effectsEnabled ? 'checked' : ''} />
          </label>
          <label class="ethics-toggle-row">
            <span>🤝 <strong>顯示鄰近同儕小圈</strong>：喜歡完全純粹安靜自學者可隨時關閉</span>
            <input type="checkbox" data-gj-setting="showCohort" ${profile.settings.showCohort ? 'checked' : ''} />
          </label>
        </div>
      </div>
    `;
  }

  function openPassportModal() {
    if (!document.body) return;
    if (!modalEl) {
      modalEl = document.createElement('div');
      modalEl.className = 'gj-modal-backdrop';
      modalEl.addEventListener('click', (e) => {
        if (e.target === modalEl || e.target.closest('[data-gj-close]')) {
          closePassportModal();
          return;
        }
        if (e.target.closest('[data-gj-open-chest]')) {
          lastChestReward = openChest();
          renderPassportModal();
          return;
        }
        if (e.target.closest('[data-gj-buy-chest]')) {
          buyChestWithGems(60);
          renderPassportModal();
          return;
        }
        const ptBtn = e.target.closest('[data-gj-ptype]');
        if (ptBtn) {
          setPlayerType(ptBtn.getAttribute('data-gj-ptype'));
          SoundJuice.click();
          renderPassportModal();
          return;
        }
        if (e.target.closest('[data-gj-copy-report]')) {
          const text = buildShareReport();
          try { navigator.clipboard?.writeText(text); } catch {}
          showToast('📋 學習戰報已複製！', '可自由貼到筆記或與朋友分享你的印尼語進步！', '✨', 'Rare');
        }
      });
      modalEl.addEventListener('change', (e) => {
        const key = e.target.getAttribute('data-gj-setting');
        if (key) {
          updateSetting(key, e.target.checked);
          renderPassportModal();
        }
      });
      document.body.appendChild(modalEl);
    }
    renderPassportModal();
  }

  function closePassportModal() {
    if (modalEl) {
      modalEl.remove();
      modalEl = null;
    }
  }

  function mountHudDock() {
    if (!document.body || dockEl) return;
    dockEl = document.createElement('button');
    dockEl.type = 'button';
    dockEl.className = 'gj-hud-dock';
    dockEl.setAttribute('data-no-indo-tip', '1');
    dockEl.title = '開啟群島語言護照、驚喜寶箱與倫理感官設定';
    dockEl.addEventListener('click', () => {
      SoundJuice.click();
      openPassportModal();
    });
    document.body.appendChild(dockEl);
    syncHudDock();

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modalEl) closePassportModal();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountHudDock);
  } else {
    mountHudDock();
  }

  // Expose unified public API across Hub & Quest
  window.IndoGameJuice = {
    GamificationMath,
    SoundJuice,
    HapticJuice,
    ACHIEVEMENTS,
    RANKS,
    PLAYER_TYPES,
    JOURNEY_STAGES,
    getProfile: () => profile,
    subscribe: (fn) => { listeners.add(fn); return () => listeners.delete(fn); },
    rewardAction,
    openChest,
    buyChestWithGems,
    saveCustomSentence,
    markTtfwComplete,
    getLocalCohort,
    buildShareReport,
    updateSetting,
    getPlayerType,
    setPlayerType,
    getJourneyStage,
    recordFeynmanPass,
    recordFissionSprint,
    getFissionBracket,
    getStrategyMetrics,
    isDoubleXpActive,
    spawnFloatie,
    burstConfetti,
    showToast,
    openPassportModal,
    closePassportModal
  };
})();
