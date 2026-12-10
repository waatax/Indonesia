// engine.mjs
// Indonesia Quest core game engine. Pure logic: state machine, SRS, streaks, hearts, and mastery queue.

export const KEY = 'indonesia-quest-game-v1';
export const DAY = 86400000;
export const GOALS = { casual: 10, regular: 20, serious: 30, intense: 50 };
export const XP = {
  lesson: 10,
  replay: 5,
  perfect: 5,
  boss: 25,
  story: 15,
  review: 10,
  practice: 5
};
export const REVIEW_DAYS = [1, 3, 7, 14, 30];
export const FREEZE_COST = 80;
export const MAX_FREEZES = 2;
export const QUEST_GEMS = 10;
export const QUEST_BONUS = 20;
export const CROWN_GEMS = 15;
export const BADGE_GEMS = 25;
export const LESSON_SIZE = 8;
export const BOSS_SIZE = 10;
export const HEARTS = 3;

const SCORED = new Set(['choice', 'listen', 'read', 'build', 'input', 'recall', 'match']);
export const isScored = it => SCORED.has(it?.type);

export const SKILL_META = {
  listening: { id: 'listening', icon: '👂', label: '全階盲聽與語音辨識', desc: '專攻真實語速聽辨、關鍵詞抓取與時間／方位陷阱。' },
  reading:   { id: 'reading',   icon: '📖', label: '平行閱讀與語境猜詞', desc: '強化防查字典掃描、新聞高頻詞與實境短訊閱讀。' },
  output:    { id: 'output',    icon: '🎤', label: '主動開口／盲打提取', desc: '拒絕詞庫錯覺！直接從大腦提取完整印尼語句子。' },
  skeleton:  { id: 'skeleton',  icon: '🦴', label: '50 骨架與否定反射', desc: '死磕 tidak/bukan/belum、kita/kami 與邏輯連接詞。' },
  affix:     { id: 'affix',     icon: '🧩', label: '詞綴剝根與主被動', desc: '速拆 meN- 鼻音同化、di- 被動、ter- 與名詞化。' },
  register:  { id: 'register',  icon: '🔥', label: 'Baku↔Santai 雅加達口語', desc: '零秒切換書面標準語與街頭助詞／縮寫速聽。' }
};

// Normalize text for forgiving comparison
export const normalize = s =>
  String(s ?? '')
    .normalize('NFKC')
    .replace(/[’‘`]/g, "'")
    .replace(/[“”]/g, '"')
    .toLowerCase()
    .replace(/[.,!?;:"()\[\]…—–-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

export function accepts(item, value) {
  if (!item) return false;
  if (item.type === 'match') return value === 'matched';
  if (item.type === 'choice' || item.type === 'listen' || item.type === 'read') return value === item.answer;
  return [item.answer, ...(item.alternatives || [])].some(a => normalize(a) === normalize(value));
}

export function localDay(time = Date.now()) {
  const d = new Date(time);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

const dayNum = s => {
  const [y, m, d] = s.split('-').map(Number);
  return Date.UTC(y, m - 1, d) / DAY;
};

const dayStr = n => {
  const d = new Date(n * DAY);
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}-${String(d.getUTCDate()).padStart(2, '0')}`;
};

export function streakOf(days, frozen, now) {
  const active = new Set(days);
  const cover = new Set(frozen);
  let n = dayNum(localDay(now));
  let count = 0;
  if (!active.has(dayStr(n))) n--; // today is still open
  while (active.has(dayStr(n)) || cover.has(dayStr(n))) {
    if (active.has(dayStr(n))) count++;
    n--;
  }
  return count;
}

const hash = s => {
  let h = 2166136261;
  for (const c of String(s)) {
    h ^= c.codePointAt(0);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

export function shuffle(list, seed = 'seed') {
  const arr = [...list];
  let x = hash(seed) || 1;
  for (let i = arr.length - 1; i > 0; i--) {
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    const j = x % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Course registry
export function createCourse(index) {
  const sections = new Map();
  const units = new Map();
  const nodes = new Map();
  const items = new Map();
  const files = new Set();
  const guides = new Map();
  const stories = new Map();
  const vocab = new Map();

  for (const s of index.sections || []) {
    sections.set(s.id, s);
    (s.units || []).forEach((u, ui) => {
      units.set(u.id, { ...u, section: s.id, order: ui });
      (u.nodes || []).forEach((n, ni) => {
        nodes.set(n.id, { ...n, unit: u.id, section: s.id, order: ni, pool: null });
      });
    });
  }

  for (const st of index.stories || []) {
    stories.set(st.id, { ...st, steps: null });
  }

  const course = {
    index,
    sections,
    units,
    nodes,
    items,
    guides,
    stories,
    vocab,
    section: id => sections.get(id),
    loaded: id => files.has(id),
    item: id => items.get(id),
    register(file) {
      if (file.stories) {
        for (const [sid, st] of Object.entries(file.stories)) {
          stories.set(sid, { ...stories.get(sid), ...st });
          for (const step of st.steps || []) {
            items.set(step.id, { ...step, f: 'stories', story: sid });
          }
        }
        files.add('stories');
        return;
      }
      if (file.sets) {
        for (const set of file.sets) {
          vocab.set(set.id, set);
        }
        files.add('vocab');
        return;
      }
      for (const [id, it] of Object.entries(file.items || {})) {
        items.set(id, { ...it, f: file.id });
      }
      for (const [uid, u] of Object.entries(file.units || {})) {
        if (u.guide) guides.set(uid, u.guide);
        for (const [nid, pool] of Object.entries(u.nodes || {})) {
          if (nodes.has(nid)) nodes.get(nid).pool = pool;
        }
      }
      files.add(file.id);
    },
    path(sectionId) {
      const s = sections.get(sectionId);
      if (!s) return [];
      return (s.units || []).flatMap(u => (u.nodes || []).map(n => n.id));
    },
    unitOfNode: id => nodes.get(id)?.unit
  };

  return course;
}

// Daily Quests Definition
export const QUEST_POOL = [
  { id: 'xp', label: '獲得每日經驗值', icon: '⚡', target: goal => goal },
  { id: 'lessons', label: '完成 2 次闖關練習', icon: '📚', target: () => 2 },
  { id: 'listen', label: '完成 3 題印尼語聽力', icon: '👂', target: () => 3 },
  { id: 'combo', label: '達成 5 連對不中斷', icon: '🔥', target: () => 5 }
];

export const BADGES = [
  { id: 'first-step', title: '印尼啟程', desc: '完成第一堂印尼語闖關練習', icon: '🌱', test: s => s.stats.lessons >= 1 },
  { id: 'streak-3', title: '小試身手', desc: '連續學習達到 3 天', icon: '🔥', test: (s, ctx) => ctx.streak >= 3 },
  { id: 'streak-7', title: 'Menyala Abangku 🔥', desc: '連續學習達到 7 天，雅加達最炸火焰', icon: '⚡', test: (s, ctx) => ctx.streak >= 7 },
  { id: 'perfect-master', title: '完美通關', desc: '獲得 3 次零失誤完美過關', icon: '⭐', test: s => s.stats.perfect >= 3 },
  { id: 'crown-collector', title: '金色王冠', desc: '成功通過第一個單元魔王挑戰獲得金冠', icon: '👑', test: s => Object.keys(s.crowns || {}).length >= 1 },
  { id: 'vocab-explorer', title: '萬字探索者', desc: '學習累積超過 30 個單字與句型', icon: '📖', test: s => Object.keys(s.items || {}).length >= 30 }
];

const fresh = now => ({
  schema: 1,
  created: now,
  profile: {
    goal: 'regular',
    sound: true,
    autoplay: true,
    rate: 0.95
  },
  nodes: {},
  crowns: {},
  review: {},
  items: {},
  skills: {},
  mistakes: [],
  xp: { total: 0, days: {} },
  days: [],
  frozen: [],
  freezes: 1, // Start with 1 free freeze card!
  gems: 50,  // Start with 50 welcome gems!
  quests: null,
  achievements: {},
  stories: {},
  stats: {
    lessons: 0,
    perfect: 0,
    combo: 0,
    listen: 0,
    read: 0,
    recall: 0,
    drills: 0,
    remediated: 0
  },
  session: null
});

export function createGame({ storage, now = () => Date.now(), course }) {
  let state = fresh(now());
  let warning = '';
  let pending = [];

  try {
    const raw = storage?.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      state = { ...fresh(now()), ...parsed, profile: { ...fresh(now()).profile, ...parsed.profile } };
      if (state.session) {
        for (const key of ['mistakes', 'remediated']) {
          state.session[key] = new Set(Array.isArray(parsed.session[key]) ? parsed.session[key] : []);
        }
      }
    }
  } catch {
    warning = '無法讀取本機紀錄，已開啟新進度。';
  }

  function save() {
    try {
      if (storage) {
        storage.setItem(KEY, JSON.stringify(state, (_, value) => value instanceof Set ? [...value] : value));
      }
    } catch {
      warning = '無法儲存：請確認瀏覽器支援 LocalStorage。';
    }
  }

  const dueItems = () => Object.keys(state.review).filter(id => course.item(id) && state.review[id].due <= now());

  const today = () => localDay(now());
  const goalXp = () => GOALS[state.profile?.goal] || GOALS.regular;

  function applyFreezes() {
    const last = state.days.at(-1);
    if (!last) return false;
    let changed = false;
    const yesterday = dayNum(today()) - 1;
    for (let n = dayNum(last) + 1; n <= yesterday; n++) {
      const d = dayStr(n);
      if (state.frozen.includes(d)) continue;
      if (state.freezes > 0) {
        state.freezes--;
        state.frozen.push(d);
        changed = true;
      } else break;
    }
    if (changed) state.frozen.sort();
    return changed;
  }

  function ensureQuests() {
    const day = today();
    if (state.quests?.day === day) return;
    const picks = shuffle(QUEST_POOL.slice(1), 'quest' + day).slice(0, 2);
    state.quests = {
      day,
      bonus: false,
      list: [QUEST_POOL[0], ...picks].map(q => ({
        id: q.id,
        target: q.target(goalXp()),
        n: 0,
        done: false
      }))
    };
  }

  function bumpQuest(id, by = 1) {
    ensureQuests();
    const q = state.quests.list.find(x => x.id === id);
    if (!q || q.done) return;
    q.n = Math.min(q.target, q.n + by);
    if (q.n >= q.target) {
      q.done = true;
      state.gems += QUEST_GEMS;
      pending.push({ type: 'quest', id });
    }
    if (!state.quests.bonus && state.quests.list.every(x => x.done)) {
      state.quests.bonus = true;
      state.gems += QUEST_BONUS;
      pending.push({ type: 'chest' });
    }
  }

  const streak = () => streakOf(state.days, state.frozen, now());
  const nodeDone = id => !!(state.nodes[id]?.n);

  function sectionUnlocked(secId) {
    const s = course.section(secId);
    if (!s) return false;
    if (s.no <= 2) return true; // first 2 sections unlocked by default
    const prevSec = course.index.sections.find(x => x.no === s.no - 1);
    if (!prevSec) return true;
    const prevNodes = course.path(prevSec.id).filter(id => course.nodes.get(id)?.kind !== 'boss');
    return prevNodes.length > 0 && prevNodes.some(id => nodeDone(id));
  }

  function nodeStatus(nodeId) {
    const n = course.nodes.get(nodeId);
    if (!n) return 'locked';
    const done = state.nodes[nodeId];
    if (n.kind === 'boss') {
      if (state.crowns[n.unit]) return 'crowned';
      const u = course.units.get(n.unit);
      if (!u) return 'available';
      const unitLessons = (u.nodes || []).filter(x => x.kind !== 'boss');
      return unitLessons.every(x => nodeDone(x.id)) ? 'available' : (done?.n ? 'done' : 'locked');
    }
    if (done?.n) return 'done';
    if (!sectionUnlocked(n.section)) return 'locked';
    const path = course.path(n.section).filter(id => course.nodes.get(id)?.kind !== 'boss');
    const idx = path.indexOf(nodeId);
    return idx <= 0 || nodeDone(path[idx - 1]) ? 'available' : 'locked';
  }

  function checkBadges() {
    const ctx = { streak: streak() };
    for (const b of BADGES) {
      if (!state.achievements[b.id] && b.test(state, ctx)) {
        state.achievements[b.id] = now();
        state.gems += BADGE_GEMS;
        pending.push({ type: 'badge', id: b.id });
      }
    }
  }

  applyFreezes();
  ensureQuests();

  // Session composition
  function composeLesson(nodeId) {
    const n = course.nodes.get(nodeId);
    if (!n?.pool || !n.pool.length) return null;
    const pool = [...n.pool];
    const isBoss = n.kind === 'boss';
    const count = isBoss ? BOSS_SIZE : Math.min(LESSON_SIZE, pool.length);
    const chosen = shuffle(pool, nodeId + Date.now()).slice(0, count);
    return {
      nodeId,
      mode: isBoss ? 'boss' : 'lesson',
      queue: chosen,
      originalCount: chosen.length,
      current: 0,
      hearts: isBoss ? HEARTS : null,
      maxHearts: isBoss ? HEARTS : null,
      mistakes: new Set(),
      remediated: new Set(),
      streak: 0,
      xpEarned: 0
    };
  }

  function composePractice(type = 'mistakes') {
    let pool = [];
    if (type === 'mistakes') {
      pool = [...state.mistakes];
    }
    if (type === 'due') pool = dueItems();
    if (type === 'due' && !pool.length) return null;
    if (!pool.length) {
      // Fallback to random learned items
      pool = Object.keys(state.items);
    }
    if (!pool.length) {
      // Fallback to S1 items
      const s1 = course.section('s1');
      const firstNode = s1?.units?.[0]?.nodes?.[0];
      if (firstNode?.pool) pool = [...firstNode.pool];
    }
    const chosen = shuffle(pool, 'practice' + Date.now()).slice(0, 8);
    return {
      mode: 'practice',
      queue: chosen,
      originalCount: chosen.length,
      current: 0,
      hearts: null,
      mistakes: new Set(),
      remediated: new Set(),
      streak: 0,
      xpEarned: 0
    };
  }

  function composeStory(storyId) {
    const st = course.stories.get(storyId);
    if (!st || !st.steps) return null;
    return {
      mode: 'story',
      storyId,
      queue: st.steps.map(s => s.id),
      originalCount: st.steps.length,
      current: 0,
      hearts: null,
      mistakes: new Set(),
      remediated: new Set(),
      streak: 0,
      xpEarned: 0
    };
  }

  function composeDrill(skill = 'listening') {
    const all = [...course.items.values()].filter(it => it && isScored(it) && it.f !== 'stories');
    let pool = [];
    if (skill === 'listening') {
      pool = all.filter(it => it.type === 'listen' || it.skill === 'listening').map(it => it.id);
    } else if (skill === 'reading') {
      pool = all.filter(it => it.type === 'read' || it.skill === 'reading').map(it => it.id);
    } else if (skill === 'output') {
      pool = all.filter(it => it.type === 'recall' || it.type === 'input').map(it => it.id);
      if (pool.length < 6) {
        pool.push(...all.filter(it => it.type === 'build').map(it => it.id));
      }
    } else {
      pool = all.filter(it => it.skill === skill).map(it => it.id);
    }
    if (!pool.length) pool = all.map(it => it.id);
    if (!pool.length) return null;

    // Prioritize items with prior mistakes or ultra: high-directness items
    const missedSet = new Set(state.mistakes);
    const prioritized = [
      ...shuffle(pool.filter(id => missedSet.has(id)), 'drill-m-' + skill + now()),
      ...shuffle(pool.filter(id => !missedSet.has(id) && id.startsWith('ultra:')), 'drill-u-' + skill + now()),
      ...shuffle(pool.filter(id => !missedSet.has(id) && !id.startsWith('ultra:')), 'drill-r-' + skill + now())
    ];
    const chosen = [...new Set(prioritized)].slice(0, 6);
    return {
      mode: 'drill',
      drillSkill: skill,
      queue: chosen,
      originalCount: chosen.length,
      current: 0,
      hearts: null,
      mistakes: new Set(),
      remediated: new Set(),
      streak: 0,
      xpEarned: 0
    };
  }

  function diagnoseBottleneck() {
    const skills = state.skills || {};
    return Object.values(SKILL_META)
      .map(meta => {
        const rec = skills[meta.id] || { s: 0, m: 0 };
        const rate = rec.s > 0 ? Math.round((rec.m / rec.s) * 100) : 0;
        return { ...meta, seen: rec.s, mistakes: rec.m, errorRate: rate };
      })
      .sort((a, b) => (b.mistakes - a.mistakes) || (b.errorRate - a.errorRate));
  }

  const game = {
    state,
    streak,
    today,
    goalXp,
    dueItems,
    get warning() { return warning || (!storage ? '目前無法儲存進度，關閉頁面後紀錄將消失。' : ''); },
    setGoal(goal) {
      if (!GOALS[goal]) return;
      state.profile.goal = goal;
      const q = state.quests.list.find(q => q.id === 'xp');
      if (q && !q.done) q.target = GOALS[goal];
      save();
    },
    nodeStatus,
    sectionUnlocked,
    drainPending: () => {
      const p = pending;
      pending = [];
      return p;
    },
    save,

    // Buy Shop Items
    buy(item) {
      if (item === 'freeze') {
        if (state.gems >= FREEZE_COST && state.freezes < MAX_FREEZES) {
          state.gems -= FREEZE_COST;
          state.freezes++;
          save();
          return true;
        }
      }
      return false;
    },

    // Session lifecycle
    startLesson(nodeId) {
      if (nodeStatus(nodeId) === 'locked') return null;
      state.session = composeLesson(nodeId);
      save();
      return state.session;
    },
    startPractice(type) {
      state.session = composePractice(type);
      save();
      return state.session;
    },
    startStory(storyId) {
      state.session = composeStory(storyId);
      save();
      return state.session;
    },
    startDrill(skill) {
      state.session = composeDrill(skill);
      save();
      return state.session;
    },
    diagnoseBottleneck,
    currentSession() {
      return state.session;
    },
    currentItem() {
      const s = state.session;
      if (!s || s.current >= s.queue.length) return null;
      return course.item(s.queue[s.current]);
    },

    // Submit answer with "使其學會" mastery queue
    submit(value) {
      const s = state.session;
      if (!s || s.feedback || s.hearts === 0) return s?.feedback || null;
      const itemId = s.queue[s.current];
      const item = course.item(itemId);
      if (!item) return null;

      const ok = accepts(item, value);
      const isRemediating = s.mistakes.has(itemId);

      // Record to global item statistics
      const rec = (state.items[itemId] ||= { s: 0, c: 0, m: 0, at: 0 });
      rec.s++;
      rec.at = now();

      // Track bottleneck skill stats for Direct-Then-Drill diagnostics
      const skillKey = (s.mode === 'drill' && s.drillSkill)
        ? s.drillSkill
        : (item.skill || (item.type === 'listen' ? 'listening' : item.type === 'read' ? 'reading' : (item.type === 'recall' || item.type === 'input') ? 'output' : 'skeleton'));
      state.skills ||= {};
      const sRec = (state.skills[skillKey] ||= { s: 0, m: 0 });
      sRec.s++;

      if (ok) {
        rec.c++;
        s.streak++;
        ensureQuests();
        const comboQuest = state.quests.list.find(q => q.id === 'combo');
        if (comboQuest && !comboQuest.done) comboQuest.n = Math.min(comboQuest.target, s.streak - 1);
        bumpQuest('combo', 1);
        if (item.type === 'listen') { bumpQuest('listen', 1); state.stats.listen++; }
        if (item.type === 'read') state.stats.read = (state.stats.read || 0) + 1;
        if (item.type === 'recall' || item.type === 'input') state.stats.recall = (state.stats.recall || 0) + 1;
        state.stats.combo = Math.max(state.stats.combo, s.streak);
        const review = state.review[itemId] || { level: -1 };
        if (!review.due || review.due <= now()) {
          review.level = Math.min(REVIEW_DAYS.length - 1, review.level + 1);
          review.due = now() + REVIEW_DAYS[review.level] * DAY;
        }
        state.review[itemId] = review;

        if (isRemediating) {
          s.remediated.add(itemId);
          state.stats.remediated++;
        }

        // Remove from mistake notebook if solved successfully
        const mIdx = state.mistakes.indexOf(itemId);
        if (mIdx >= 0) state.mistakes.splice(mIdx, 1);

        s.feedback = {
          correct: true,
          item,
          remediated: isRemediating,
          streak: s.streak
        };
        save();
        return s.feedback;
      } else {
        rec.m++;
        sRec.m++;
        s.streak = 0;
        const comboQuest = state.quests.list.find(q => q.id === 'combo');
        if (comboQuest && !comboQuest.done) comboQuest.n = 0;
        state.review[itemId] = { level: -1, due: now() };
        s.mistakes.add(itemId);

        // Add to permanent mistake notebook
        if (!state.mistakes.includes(itemId)) {
          state.mistakes.push(itemId);
        }

        if (s.hearts !== null) {
          s.hearts = Math.max(0, s.hearts - 1);
        }

        // === MASTERY LOOP: ENQUEUE MISSED ITEM TO THE END ===
        s.queue.push(itemId);

        s.feedback = {
          correct: false,
          item,
          hearts: s.hearts,
          heartsLeft: s.hearts !== null ? s.hearts : null
        };
        save();
        return s.feedback;
      }
    },

    next() {
      const s = state.session;
      if (!s || !s.feedback) return null;
      if (s.hearts === 0) {
        state.session = null;
        save();
        return { done: true, failed: true, xpEarned: 0, mistakesCount: s.mistakes.size, remediatedCount: s.remediated.size, accuracy: 0, streak: streak() };
      }
      delete s.feedback;
      s.current++;
      if (s.current >= s.queue.length) {
        return this.finishSession();
      }
      save();
      return { done: false, item: this.currentItem() };
    },

    finishSession() {
      const s = state.session;
      if (!s || s.current < s.queue.length || s.hearts === 0) return null;

      const t = today();
      if (!state.days.includes(t)) {
        state.days.push(t);
        state.days.sort();
      }

      let xpEarned = s.mode === 'boss' ? XP.boss : s.mode === 'story' ? XP.story : s.mode === 'drill' ? XP.review : XP.lesson;
      if (s.mode === 'drill') state.stats.drills = (state.stats.drills || 0) + 1;
      if (s.mistakes.size === 0) {
        xpEarned += XP.perfect;
        state.stats.perfect++;
      }

      state.xp.total += xpEarned;
      state.xp.days[t] = (state.xp.days[t] || 0) + xpEarned;
      state.stats.lessons++;

      bumpQuest('xp', xpEarned);
      bumpQuest('lessons', 1);

      // Node and Crown updates
      if (s.nodeId) {
        const nodeRec = (state.nodes[s.nodeId] ||= { n: 0, at: 0, best: 0 });
        nodeRec.n++;
        nodeRec.at = now();
        const n = course.nodes.get(s.nodeId);
        if (n?.kind === 'boss') {
          state.crowns[n.unit] = now();
          state.gems += CROWN_GEMS;
        }
      }

      if (s.storyId) {
        state.stories[s.storyId] = now();
      }

      checkBadges();
      save();

      const summary = {
        done: true,
        xpEarned,
        mistakesCount: s.mistakes.size,
        remediatedCount: s.remediated.size,
        totalItems: s.originalCount,
        accuracy: Math.round(((s.originalCount - s.mistakes.size) / Math.max(1, s.originalCount)) * 100),
        streak: streak()
      };

      state.session = null;
      save();
      return summary;
    },

    cancelSession() {
      state.session = null;
      save();
    }
  };

  return game;
}
