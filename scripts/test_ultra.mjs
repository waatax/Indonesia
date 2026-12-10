#!/usr/bin/env node
/**
 * test_ultra.mjs
 * Comprehensive automated verification for the High-Frequency Skeleton x Ultralearning LXD upgrade
 * across both Indo Learning Hub (ultra-data/ultra-engine) and Indo Quest 3.0.
 */

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { createCourse, createGame, SKILL_META, accepts } from '../quest/engine.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const read = rel => fs.readFileSync(path.join(rootDir, rel), 'utf8');

console.log('🧪 Running High-Frequency Skeleton × Ultralearning Full Verification...\n');

// =========================================================================
// 1. Validate ultra-data.json completeness & cognitive specs
// =========================================================================
const ultra = JSON.parse(read('ultra-data.json'));
assert.equal(ultra.fiveNounDemo.nouns.length, 5, '5-Noun Aha demo must have 5 nouns');
assert.equal(ultra.fiveNounDemo.layers.length, 5, '5-Noun Aha demo must have 5 progressive layers');

assert.equal(ultra.skeletonGroups.length, 5, 'Must have 5 functional skeleton groups');
const allSkeleton = ultra.skeletonGroups.flatMap(g => g.words);
assert.equal(allSkeleton.length, 50, 'Must have exact 50 high-frequency function skeleton words');
for (const w of allSkeleton) {
  assert.ok(w.id && w.word && w.zh && w.reflex && w.exId && w.exZh, `Incomplete skeleton word: ${w.id}`);
}

assert.equal(ultra.coreVerbs20.length, 20, 'Must have exact 20 core verbs');
for (const v of ultra.coreVerbs20) {
  assert.ok(v.root && v.santai && v.baku && v.seed?.id && v.fissions.length === 6, `Incomplete core verb: ${v.id}`);
}

assert.ok(ultra.chunks.length >= 24, 'Must have >= 24 Golden Starter & Communication/Reading chunks');
for (const ch of ultra.chunks) {
  assert.ok(ch.baku && ch.santai && ch.zh && ch.subs.length >= 3, `Incomplete chunk: ${ch.id}`);
}

assert.ok(ultra.parallelStories.length >= 6, 'Must have >= 6 Parallel Bilingual Stories (modern + familiar classics)');
for (const ps of ultra.parallelStories) {
  assert.ok(ps.paragraphs.length >= 3, `Parallel story ${ps.id} needs >= 3 paragraphs`);
  for (const p of ps.paragraphs) {
    assert.ok(p.zh && p.id && p.sentences.length >= 2 && p.guessTargets.length >= 1 && p.affixNotes.length >= 1);
  }
}

assert.equal(ultra.microStories.length, 4, 'Must have 4 High-Repetition Micro-Stories');
for (const ms of ultra.microStories) {
  const txt = ms.lines.map(l => l.id).join(' ').toLowerCase();
  const hits = ms.targets.reduce((sum, t) => {
    const m = txt.match(new RegExp(`\\b${t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'g'));
    return sum + (m ? m.length : 0);
  }, 0);
  assert.ok(hits >= 15, `Micro-story ${ms.id} should repeat targets >= 15 times (actual ${hits})`);
}

assert.equal(ultra.newsDigests.length, 4, 'Must have 4 News Digests');
assert.ok(ultra.outputScenarios.length >= 16, 'Must have >= 16 3-step closed-loop output scenarios');
assert.ok(ultra.bottleneckDrills.length >= 6, 'Must have >= 6 Direct-Then-Drill tactics (including Copycat Prosody)');
assert.equal(ultra.metalearning.threeColumns.length, 3, 'Must have 3-column metalearning analysis');
assert.equal(ultra.metalearning.sprints.length, 3, 'Must have 7-day, 30-day & maintenance sprints');
assert.equal(ultra.metalearning.ninePrinciples.length, 9, 'Must have 9 Ultralearning weekly audit principles');

console.log('✅ PASS 1: ultra-data.json validated (50 skeleton, 20 verbs x 6 fissions, 24 chunks, 4 parallel + 4 micro + 4 news, 16 3-step outputs, 5 drill tactics, 9 principles).');

// =========================================================================
// 2. Runtime VM test of ultra-engine.js (Chinese trap diagnosis & SRS)
// =========================================================================
const engineSrc = read('ultra-engine.js');
const memStore = new Map();
const makeDummyEl = () => ({
  innerHTML: '',
  textContent: '',
  value: '',
  checked: false,
  disabled: false,
  classList: { toggle() {}, add() {}, remove() {}, contains: () => false },
  addEventListener() {},
  getAttribute() { return ''; },
  hasAttribute() { return false; },
  closest() { return null; }
});
const els = new Map();
const mockDoc = {
  readyState: 'complete',
  addEventListener() {},
  getElementById(id) {
    if (!els.has(id)) els.set(id, makeDummyEl());
    return els.get(id);
  },
  querySelector: () => null
};
const mockWin = {
  document: mockDoc,
  localStorage: {
    getItem: k => memStore.get(k) || null,
    setItem: (k, v) => memStore.set(k, String(v))
  },
  addEventListener() {},
  indoSpeakWord() {},
  indoSpeakSlow() {},
  indoAddPoints() {}
};
const sandbox = {
  window: mockWin,
  document: mockDoc,
  localStorage: mockWin.localStorage,
  fetch: async () => ({ ok: true, json: async () => ultra }),
  setInterval: () => 0,
  clearInterval() {},
  setTimeout: fn => { fn(); return 0; },
  console
};
vm.runInNewContext(engineSrc, sandbox);
// Allow async boot promise to settle
await new Promise(r => setImmediate(r));

const api = mockWin.IndoUltraEngine;
assert.ok(api && typeof api.evaluateOutputAttempt === 'function', 'IndoUltraEngine API must mount');

// Test Chinese-interference trap detection
const scNeg = ultra.outputScenarios.find(s => s.id === 'out-02');
const diagBad = api.evaluateOutputAttempt(scNeg, 'Dia tidak dokter, dia guru.');
assert.ok(diagBad.trapHits.some(m => m.includes('bukan dokter')), 'Must catch tidak dokter Chinese/beginner trap');

const scTime = ultra.outputScenarios.find(s => s.id === 'out-03');
const diagTime = api.evaluateOutputAttempt(scTime, 'Hari ini saya tidak punya waktu karena jam setengah tujuh rapat');
assert.ok(diagTime.trapHits.some(m => m.includes('setengah delapan')), 'Must catch setengah tujuh 6:30 vs 7:30 trap');

const scDm = ultra.outputScenarios.find(s => s.id === 'out-05');
const diagDm = api.evaluateOutputAttempt(scDm, 'Iya Pak saya pakai putih baju didepan pintu masuk');
assert.ok(diagDm.trapHits.some(m => m.includes('baju putih')), 'Must catch D-M word order trap putih baju');
assert.ok(diagDm.trapHits.some(m => m.includes('di depan')), 'Must catch di depan spacing trap');

// Test SRS scheduling
assert.equal(api.addSrsCard('test:sk1', 'belum', '還沒', 'aspect'), true);
assert.equal(api.getDueSrsCards().length, 1);
api.reviewSrsCard('test:sk1', true);
assert.equal(api.getDueSrsCards().length, 0, 'Reviewed SRS card should be scheduled in future');

console.log('✅ PASS 2: ultra-engine.js boots cleanly, catches Chinese-interference traps, and schedules SRS correctly.');

// =========================================================================
// 3. Validate Indo Quest 3.0 Listening/Reading/Recall across ALL 8 stages & Direct-Then-Drill
// =========================================================================
const readCourse = f => JSON.parse(read(`quest/course/${f}.json`));
const indexData = readCourse('index');
const course = createCourse(indexData);
for (const sec of ['s1', 's2', 's3', 's4', 's5', 's6', 's7', 's8']) {
  const secData = readCourse(sec);
  course.register(secData);
  const items = Object.values(secData.items);
  const listenN = items.filter(i => i.type === 'listen').length;
  const readN = items.filter(i => i.type === 'read').length;
  const recallN = items.filter(i => i.type === 'recall' || i.type === 'input').length;
  assert.ok(listenN >= 3, `Stage ${sec} must have >= 3 listening items (actual ${listenN})`);
  assert.ok(readN >= 1, `Stage ${sec} must have >= 1 parallel reading item (actual ${readN})`);
  assert.ok(recallN >= 1, `Stage ${sec} must have >= 1 active recall/input item (actual ${recallN})`);
  for (const it of items) {
    assert.ok(it.skill, `Item ${it.id} missing bottleneck skill tag`);
  }
}
const storiesData = readCourse('stories');
course.register(storiesData);
assert.equal(Object.keys(storiesData.stories).length, 8, 'Must have 8 interactive stories');
assert.equal(indexData.stories.length, 8, 'index.json must list all 8 stories');

// Test new item acceptance ('read' and 'recall' with Baku/Santai alternatives)
const sampleRecall = course.item('ultra:s1:o:1');
assert.ok(accepts(sampleRecall, 'Saya belum makan.'), 'Recall accepts standard Baku answer');
assert.ok(accepts(sampleRecall, 'aku belom makan'), 'Recall accepts natural Santai alternative');
assert.ok(!accepts(sampleRecall, 'Saya tidak makan'), 'Recall rejects wrong aspect tidak instead of belum');

const sampleRead = course.item('ultra:s1:r:1');
assert.ok(accepts(sampleRead, sampleRead.answer), 'Read item accepts exact option answer');

// Test Bottleneck Diagnostics & Direct-Then-Drill sessions for all 6 skills
const qStore = new Map();
const game = createGame({
  course,
  storage: { getItem: k => qStore.get(k), setItem: (k, v) => qStore.set(k, v) }
});
for (const skillId of Object.keys(SKILL_META)) {
  const sess = game.startDrill(skillId);
  assert.ok(sess && sess.mode === 'drill' && sess.queue.length >= 4, `Drill ${skillId} must compose >= 4 items`);
  // Intentionally miss first item on listening to verify bottleneck tracking
  if (skillId === 'listening') {
    game.submit('WRONG_LISTENING');
    game.next();
  }
  while (game.currentSession()) {
    const it = game.currentItem();
    game.submit(it.type === 'match' ? 'matched' : it.answer);
    game.next();
  }
}
const ranked = game.diagnoseBottleneck();
assert.equal(ranked[0].id, 'listening', 'Bottleneck radar must surface skill with highest mistakes first');
assert.ok(game.state.stats.drills >= 6, 'Completed drills must increment stats.drills');

console.log('✅ PASS 3: Indo Quest 3.0 verified (all 8 stages have Listen + Read + Recall, 8 stories, Direct-Then-Drill diagnostics & drills).');

// =========================================================================
// 4. Validate Shared Octalysis & 500ms Sensory Juice Engine (game-juice.js)
// =========================================================================
const juiceSrc = read('game-juice.js');
const gjStore = new Map();
const gjDummyEl = () => ({
  id: '', className: '', innerHTML: '', textContent: '', style: {},
  setAttribute() {}, addEventListener() {}, appendChild() {}, remove() {},
  closest() { return null; }
});
const gjDoc = {
  readyState: 'complete',
  body: gjDummyEl(),
  createElement: () => gjDummyEl(),
  addEventListener() {}
};
const gjWin = {
  document: gjDoc,
  localStorage: { getItem: k => gjStore.get(k) || null, setItem: (k, v) => gjStore.set(k, String(v)) },
  addEventListener() {},
  innerWidth: 1280,
  innerHeight: 800,
  matchMedia: () => ({ matches: true }) // reduced motion safe in VM
};
vm.runInNewContext(juiceSrc, { window: gjWin, document: gjDoc, localStorage: gjWin.localStorage, setTimeout: () => 0, console });
const gj = gjWin.IndoGameJuice;
assert.ok(gj && gj.GamificationMath && gj.SoundJuice, 'IndoGameJuice API must mount');

// Level math & SAPS rank progression
assert.equal(gj.GamificationMath.getLevel(0), 1);
assert.equal(gj.GamificationMath.getLevel(100), 2);
assert.equal(gj.GamificationMath.getLevel(400), 3);
assert.ok(gj.GamificationMath.getRank(2).title.includes('Arsitek Kerangka'), 'Lv.2 SAPS rank should be Arsitek Kerangka');

// TTFW 90s First-Win awards free chest & unlocks badge
assert.equal(gj.markTtfwComplete(), true);
assert.ok(gj.getProfile().badges.includes('ttfw_hero'), 'TTFW completion must unlock ttfw_hero badge');
assert.equal(gj.getProfile().chestsReady, 1, 'TTFW completion must award 1 free Mystery Chest');

// Test Transparent-Odds Mystery Chest + Hard Pity (<= 5 rolls guaranteed high tier!)
gj.getProfile().chestsReady = 5;
gj.getProfile().pityCounter = 0;
let gotHighTier = false;
for (let i = 0; i < 5; i++) {
  // Always feed worst possible RNG (0.01) to prove Hard Pity triggers on roll #5!
  const r = gj.openChest(() => 0.01);
  assert.ok(r && r.title, 'Chest must return structured reward');
  if (i === 4) {
    assert.equal(r.pityTriggered, true, '5th consecutive Common roll MUST trigger Hard Pity');
    assert.notEqual(r.type, 'gems', 'Hard Pity must guarantee Rare/Legendary reward');
    gotHighTier = true;
  }
}
assert.ok(gotHighTier, 'Hard Pity protection verified');

// Test CD3+CD4 Custom Sentence ownership & badge
gj.saveCustomSentence('Saya hari ini mau minum kopi panas.', '我今天想喝熱咖啡。');
gj.saveCustomSentence('Kita besok perlu pergi ke stasiun MRT.', '我們明天需要去 MRT 車站。');
gj.saveCustomSentence('Dia belum makan nasi goreng.', '他還沒吃印尼炒飯。');
assert.ok(gj.getProfile().badges.includes('sandbox_creator'), '3 custom sentences must unlock sandbox_creator badge');

// Test Ethical Rest Mode Shield preserves streak across missed days!
gj.updateSetting('restMode', true);
gj.getProfile().streak.current = 6;
gj.getProfile().streak.lastDay = '2026-10-01';
gj.rewardAction({ xp: 10, category: 'reading', now: new Date('2026-10-10T10:00:00Z').getTime() });
assert.equal(gj.getProfile().streak.current, 6, 'Rest Mode Shield must preserve streak across missed days');

// Test Relative Local Weekly Cohort (AP2 antidote: <= 5 nearby peers including self)
const cohort = gj.getLocalCohort();
assert.equal(cohort.length, 5);
assert.ok(cohort.some(p => p.isMe), 'Local cohort must include current learner');

console.log('✅ PASS 4: game-juice.js verified (SAPS Level math, TTFW, Hard-Pity Chest, CD3+CD4 Sandbox, Rest Mode Shield, Local Cohort).');

// =========================================================================
// 5. Verify HTML & GitHub Pages Deploy Integration
// =========================================================================
const indexHtml = read('index.html');
const questHtml = read('quest/index.html');
const deployYml = read('.github/workflows/deploy.yml');
for (const viewId of ['skeleton-view', 'reading-view', 'output-drill-view', 'ultralearning-view']) {
  assert.ok(indexHtml.includes(`id="${viewId}"`), `index.html missing ${viewId}`);
}
assert.ok(indexHtml.includes('ttfw-first-win-root'), 'index.html missing TTFW 90s First-Win container');
assert.ok(indexHtml.includes('ultra-engine.css') && indexHtml.includes('ultra-engine.js'), 'index.html missing ultra-engine assets');
assert.ok(indexHtml.includes('game-juice.css') && indexHtml.includes('game-juice.js'), 'index.html missing game-juice assets');
assert.ok(questHtml.includes('../game-juice.css') && questHtml.includes('../game-juice.js'), 'quest/index.html missing game-juice assets');
assert.ok(deployYml.includes('ultra-data.json') && deployYml.includes('ultra-engine.js') && deployYml.includes('ultra-engine.css'), 'deploy.yml missing ultra-engine files');
assert.ok(deployYml.includes('game-juice.js') && deployYml.includes('game-juice.css'), 'deploy.yml missing game-juice files');
assert.ok(deployYml.includes('test_ultra.mjs'), 'deploy.yml missing test_ultra.mjs step');

console.log('✅ PASS 5: index.html, quest/index.html and GitHub Pages deploy workflow integration verified.');
console.log('\n🎉 ALL ULTRALEARNING & OCTALYSIS GAMIFICATION TESTS PASSED!');
