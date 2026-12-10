#!/usr/bin/env node
/**
 * test_nine_source.mjs
 * Comprehensive automated verification suite for the 9-Source Cross-Domain Synthesis Deep Optimization:
 *  1. Tim Ferriss 12 Deconstruction Dozen (word-by-word hyphenated X-ray, 7 grammar pillars, workplace upgrade)
 *  2. Seino Takaya 1-Day Minimalist Grammar, State-Sentence First (A=B), 9-Second Mille-Feuille Blitz,
 *     <1.0s Recall Gate, Monolingual Kamus ID definitions, Reading WPM Speedometer & Sunday Buffer Domino Gap
 *  3. Chris Lonsdale Brain-Soaking 6 Physiological Stages, Brain-Box 5-Sense Imagery, 3-Second Pause Q&A Deck & 50% Media Gate
 *  4. Kazuma Overlapping Sync Reader & Reverse Translation Oral-Note Lab + Tammet 20x Muscle Counter
 *  5. Kumehara Keitaro Addiction Engagement Hacks (1-Minute Starter, Habit Anchors, Do/Not-To-Do/Vision/Cheat-Sheet)
 *  6. 13-Week Spiral Action Roadmap (8 week-blocks + Exit Criteria), 4-Point Conflict Matrix & AI 3-Stage Prompt Pipeline
 */

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const read = rel => fs.readFileSync(path.join(rootDir, rel), 'utf8');

console.log('🧪 Running Nine-Source Cross-Domain Language Architecture Verification...\n');

// =========================================================================
// 1. Verify Nine-Source Dataset Completeness
// =========================================================================
const ultra = JSON.parse(read('ultra-data.json'));
assert.ok(ultra.nineSource, 'ultra-data.json must include nineSource namespace');

const ns = ultra.nineSource;
assert.equal(ns.deconstructionDozen.length, 12, 'Tim Ferriss Deconstruction Dozen must have exact 12 crash-test sentences');
for (const d of ns.deconstructionDozen) {
  assert.ok(d.id && d.santai && d.wordByWord.includes('-') && d.trap && d.workplaceUpgrade?.id, `Incomplete Ferriss sentence #${d.no}`);
}

assert.equal(ns.stateSentenceLab.oneDayRules.length, 4, 'Seino 1-Day Minimalist Grammar must have 4 core rules');
assert.ok(ns.stateSentenceLab.conversions.length >= 5, 'State-Sentence First lab needs >= 5 A=B mental-age conversions');

assert.equal(ns.brainSoaking.sixStages.length, 6, 'Lonsdale Brain-Soaking must define all 6 physiological stages');
assert.ok(ns.brainSoaking.soakStreams.length >= 3, 'Must include >= 3 pure Indonesian soaking streams with Brain-Box imagery');
assert.equal(ns.brainSoaking.speechPassGates.length, 5, 'Must include 5 ASR practical speech pass gates');
assert.ok(ns.brainSoaking.threeSecPauseDeck.length >= 6, 'Must include >= 6 3-Second Pause Q&A items');
assert.ok(ns.brainSoaking.mediaUnlockQuiz.length >= 4, 'Must include >= 4 50% subtitle-free unlock test items');

assert.ok(ns.milleFeuilleDeck.length >= 24, '9-Second Mille-Feuille deck needs >= 24 1-to-1 words/chunks');
for (const mf of ns.milleFeuilleDeck) {
  assert.ok(mf.word && mf.zh && mf.monoId && mf.exId, `Mille-Feuille card ${mf.id} missing monolingual Kamus ID or example`);
}

assert.ok(ns.reverseTranslationLab.length >= 4, 'Reverse Translation lab needs >= 4 paragraphs with pre-edited mental-age prompts');
assert.equal(ns.addictionHacks.habitAnchors.length, 6, 'Must have 6 Kumehara/Seino daily habit anchors');
assert.equal(ns.aiThreeStagePipeline.length, 3, 'Must define Stage A, Stage B, and Stage C AI collaboration pipeline');
assert.equal(ns.thirteenWeekBlueprint.length, 8, 'Must define all 8 week-blocks across Weeks 1-13');
assert.equal(ns.conflictMatrix.length, 4, 'Must resolve all 4 cross-source methodology conflicts');

console.log('✅ PASS 1: Nine-Source dataset verified (12 Ferriss sentences, State-First, 6-Stage Brain-Soaking, 24 Monolingual Mille-Feuille cards, Reverse Translation, 13-Week Roadmap & 4 Conflicts).');

// =========================================================================
// 2. Runtime Verification of Nine-Source Pure Engines & Sunday Buffer
// =========================================================================
const memStore = new Map();
const makeEl = () => ({
  id: '', className: '', innerHTML: '', textContent: '', value: '',
  checked: false, disabled: false, style: {},
  classList: { toggle() {}, add() {}, remove() {}, contains: () => false },
  setAttribute() {}, getAttribute() { return ''; }, hasAttribute() { return false; },
  addEventListener() {}, appendChild() {}, remove() {}, closest() { return null; }
});
const els = new Map();
const mockDoc = {
  readyState: 'complete',
  body: makeEl(),
  createElement: () => makeEl(),
  addEventListener() {},
  getElementById(id) {
    if (!els.has(id)) els.set(id, makeEl());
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
  innerWidth: 1280,
  innerHeight: 800,
  matchMedia: () => ({ matches: true }),
  indoSpeakWord() {},
  indoSpeakSlow() {},
  indoAddPoints() {}
};
const vmCtx = {
  window: mockWin,
  document: mockDoc,
  localStorage: mockWin.localStorage,
  fetch: async () => ({ ok: true, json: async () => ultra }),
  setInterval: () => 0,
  clearInterval() {},
  setTimeout: () => 0,
  clearTimeout() {},
  console
};

vm.runInNewContext(read('game-juice.js'), vmCtx);
vm.runInNewContext(read('ultra-engine.js'), vmCtx);
await new Promise(r => setImmediate(r));

const gj = mockWin.IndoGameJuice;
const fe = mockWin.IndoUltraEngine;

// Test 1-Second Lightning Recall Gate (< 1.5s motor-compensated cognitive recall)
const sampleMf = ns.milleFeuilleDeck[0];
const fastRecall = fe.evaluateOneSecRecall(sampleMf, sampleMf.zh, 780);
assert.equal(fastRecall.ok, true);
assert.equal(fastRecall.withinOneSec, true, '780ms recall must pass 1-second recall gate');
assert.ok(fe.getState().oneSecWords.includes(sampleMf.id), 'Sub-1s recall must persist into oneSecWords');

const slowRecall = fe.evaluateOneSecRecall(ns.milleFeuilleDeck[1], ns.milleFeuilleDeck[1].zh, 3200);
assert.equal(slowRecall.ok, true);
assert.equal(slowRecall.withinOneSec, false, '3.2s recall is correct but must NOT qualify as <1s reflex');

// Test Reading WPM Speedometer (120 -> 270+ WPM)
const sampleText = Array.from({ length: 60 }, () => 'kopi').join(' '); // 60 words
const wpmRes = fe.calculateReadingWpm(sampleText, 15000); // 60 words in 15s = 240 WPM
assert.equal(wpmRes.wpm, 240);
assert.equal(fe.getState().bestWpm, 240, 'Best WPM must persist');

// Test Reverse Translation Oral-Note Evaluator
const sampleRt = ns.reverseTranslationLab[0];
const goodRt = fe.evaluateReverseTranslation(sampleRt, sampleRt.targetId);
assert.equal(goodRt.passed, true);
assert.equal(goodRt.score, 100);
const partialRt = fe.evaluateReverseTranslation(sampleRt, 'Maaf malam ini saya harus laporan');
assert.ok(partialRt.missing.length > 0, 'Partial reverse translation must surface missing chunks');

// Test Content-Based Progress Bar & Sunday Buffer Domino Gap!
// 2026-12-05 was Saturday, 2026-12-06 was Sunday, 2026-12-07 was Monday
assert.equal(fe.isSundayBufferDay(new Date('2026-12-06T12:00:00').getTime()), true, 'Sunday must be detected as Sunday Buffer Day');
assert.equal(fe.isSundayBufferDay(new Date('2026-12-07T12:00:00').getTime()), false, 'Monday is active sprint day');

gj.updateSetting('restMode', false);
gj.getProfile().freezes = 1;
gj.getProfile().streak.current = 6;
gj.getProfile().streak.lastDay = '2026-12-05'; // Practiced Saturday
// Skip Sunday 2026-12-06 completely, practice on Monday 2026-12-07!
gj.rewardAction({ xp: 15, category: 'skeleton', now: new Date('2026-12-07T09:00:00').getTime() });
assert.equal(gj.getProfile().streak.current, 7, 'Sunday Buffer Domino Gap must advance Saturday->Monday streak 6->7 seamlessly!');
assert.equal(gj.getProfile().freezes, 1, 'Sunday Buffer Domino Gap must NOT consume any Streak Freeze!');

const cp = fe.getContentProgressSummary();
assert.equal(cp.oneSecWordCount, 1);
assert.equal(cp.bestWpm, 240);

// Test AI 3-Stage Collaboration Pipeline Prompts (Stages A, B, C)
const pStageA = fe.compileAiThreeStagePrompt('stage_a_xray');
const pStageB = fe.compileAiThreeStagePrompt('stage_b_preedit');
const pStageC = fe.compileAiThreeStagePrompt('stage_c_voice20');
assert.ok(pStageA.includes('12') && pStageA.includes('字對字對齊'), 'Stage A prompt must execute Tim Ferriss 12-sentence word-by-word X-ray');
assert.ok(pStageB.includes('母語預編輯') && pStageB.includes('10 歲精神年齡'), 'Stage B prompt must execute Seino mental-age pre-editing + Ferriss slot swap');
assert.ok(pStageC.includes('20 遍') && pStageC.includes('憑記憶'), 'Stage C prompt must enforce Tammet 3-step closed-book 20x oral loop');

console.log('✅ PASS 2: 1-Second Recall Gate, WPM Speedometer, Reverse Translation, Sunday Buffer Domino Protection & AI 3-Stage Prompts verified.');

// =========================================================================
// 3. Full 26-Subtab DOM Render & Zero-Undefined/NaN Leak Audit
// =========================================================================
const skTabs = ['ferriss12', 'statefirst', 'forward', 'aha', 'skeleton50', 'reflex', 'verbs20', 'workbench', 'mille9s', 'sandbox', 'chunks', 'speed60'];
for (const tab of skTabs) {
  fe.openSkTab(tab);
  const html = els.get('skeleton-view-root')?.innerHTML || '';
  assert.ok(html.length > 300, `Skeleton sub-tab "${tab}" failed to render content`);
  assert.ok(!html.includes('undefined') && !html.includes('NaN'), `Skeleton sub-tab "${tab}" leaked undefined/NaN into DOM`);
}

const readModes = ['parallel', 'micro', 'news', 'soak'];
for (const mode of readModes) {
  fe.openReadingMode(mode);
  const html = els.get('reading-view-root')?.innerHTML || '';
  assert.ok(html.length > 300, `Reading mode "${mode}" failed to render content`);
  assert.ok(!html.includes('undefined') && !html.includes('NaN'), `Reading mode "${mode}" leaked undefined/NaN into DOM`);
}

const drillTabs = ['loop', 'revtrans', 'drill'];
for (const tab of drillTabs) {
  fe.openDrillTab(tab);
  const html = els.get('output-drill-view-root')?.innerHTML || '';
  assert.ok(html.length > 300, `Output/Drill tab "${tab}" failed to render content`);
  assert.ok(!html.includes('undefined') && !html.includes('NaN'), `Output/Drill tab "${tab}" leaked undefined/NaN into DOM`);
}

const ultraTabs = ['roadmap13w', 'planner', 'timer', 'srs', 'feynman', 'ai-prompt', 'audit'];
for (const tab of ultraTabs) {
  fe.openUltraTab(tab);
  const html = els.get('ultralearning-view-root')?.innerHTML || '';
  assert.ok(html.length > 300, `Ultralearning tab "${tab}" failed to render content`);
  assert.ok(!html.includes('undefined') && !html.includes('NaN'), `Ultralearning tab "${tab}" leaked undefined/NaN into DOM`);
}

console.log('✅ PASS 3: All 26 interactive sub-tabs across Skeleton, Reading, Output/Drill & Ultralearning render cleanly with 0 undefined/NaN leaks.');

// =========================================================================
// 4. Cross-Subsystem Integration Audit (Indo Quest + Sentence-First 30->300)
// =========================================================================
const questViewSrc = read('quest/view.mjs');
assert.ok(questViewSrc.includes('quest-closed-book-input') && questViewSrc.includes('verify-closed-book'), 'Indo Quest must enforce active closed-book recall verification');
assert.ok(questViewSrc.includes('Tim Ferriss 12 句碰撞假人解剖'), 'Indo Quest library must include Tim Ferriss 12-sentence reference');
assert.ok(questViewSrc.includes('九大來源超速習得 × 跨站遙測聯動'), 'Indo Quest practice hub must link Nine-Source accelerators');

const sfUiSrc = read('sentences/ui-app.mjs');
assert.ok(sfUiSrc.includes('toggle-sh-overlap') && sfUiSrc.includes('重疊練習 Overlapping'), 'Sentence-First Mode F must include Kazuma Overlapping sync mode');
assert.ok(sfUiSrc.includes('toggle-p3s-loop') && sfUiSrc.includes('3 秒問答流'), 'Sentence-First Mode E/F must include 3-Second Pause Q&A commute loop');
assert.ok(sfUiSrc.includes('SentenceFirst:FreeCompose'), 'Sentence-First Mode G must sync free-compose traps to shared telemetry store');

console.log('✅ PASS 4: Indo Quest & Sentence-First 30->300 cross-subsystem Nine-Source integrations verified.');
console.log('\n🎉 ALL NINE-SOURCE CROSS-DOMAIN SYNTHESIS TESTS PASSED!');
