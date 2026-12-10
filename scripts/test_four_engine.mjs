#!/usr/bin/env node
/**
 * test_four_engine.mjs
 * Automated end-to-end verification suite for the Four-Engine Language Learning Architecture & AI Prompt Engineering Upgrade:
 *  1. Musk First-Principles Engine (Idiot Index math, 4 Emphasize/Exclude Pruning Profiles, 5-Step Filter, Stage-6 Off-Ramps)
 *  2. Daniel Tammet Acquisition Engine (Forward-Testing, Golden Starter Chunk Workbench, News 3+ -> Workbench Live Word Harvest, Classic Parallel Stories)
 *  3. Ultralearning Practice & Retention Engine (Strict Step-3 Closed-Book Recall Guardrail, Copycat Prosody Drill, Question-Book + Visual Mnemonics, 10-Min Struggle Feynman Socratic Evaluator)
 *  4. Octalysis Motivation Engine (Strategy Dashboard, 4-Stage Player Journey Detection, Bartle 4 Player Types, Opt-in 60s Relative-Bracket Fission Sprint)
 *  5. AI Prompt Engineering & Telemetry Guardrails (6 Context Telemetry Variables, 5 Standardized System Prompt Modes, 6-Red-Line Automated Linter)
 */

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const read = rel => fs.readFileSync(path.join(rootDir, rel), 'utf8');

console.log('🧪 Running Four-Engine Architecture & AI Prompt Guardrail Verification...\n');

// =========================================================================
// 1. Validate Four-Engine Data Schema in ultra-data.json
// =========================================================================
const ultra = JSON.parse(read('ultra-data.json'));
assert.ok(ultra.fourEngine, 'ultra-data.json must include fourEngine namespace');

const { muskPrinciples, chunkWorkbench, forwardTests, questionBookSeeds, feynmanTopics, octalysis, fissionSpeedDeck, aiPromptEngineering } = ultra.fourEngine;

assert.equal(muskPrinciples.fiveSteps.length, 5, 'Must define all 5 Musk Engineering Steps');
assert.equal(muskPrinciples.pruningProfiles.length, 4, 'Must define 4 Emphasize/Exclude goal profiles');
assert.equal(muskPrinciples.offRamps.length, 3, 'Must define 3 Stage-6 post-project off-ramps');

assert.ok(chunkWorkbench.starters.length >= 6, 'Chunk Workbench needs >= 6 Golden Starters');
assert.equal(forwardTests.length, 5, 'Must have 5 Pre-lesson Forward-Testing prediction items');
assert.equal(questionBookSeeds.length, 6, 'Must have 6 Question-Book seeds with visual mnemonics');
for (const qb of questionBookSeeds) {
  assert.ok(qb.visualHook && qb.visualHook.includes('🖼️'), `Question-Book ${qb.id} missing visual mnemonic hook`);
}
assert.equal(feynmanTopics.length, 6, 'Must have 6 Socratic Feynman Whiteboard topics');
assert.equal(octalysis.strategyDashboard.length, 5, 'Must define 5 Octalysis Strategy Dashboard pillars');
assert.equal(octalysis.journeyStages.length, 4, 'Must define 4 Level-2 Octalysis Player Journey stages');
assert.equal(octalysis.playerTypes.length, 4, 'Must define 4 Level-3 Bartle player types');
assert.ok(fissionSpeedDeck.length >= 12, '60s Fission Speed Arena needs >= 12 items');

// Verify familiar world-classic parallel stories (Little Prince & Cinderella) + Copycat Prosody drill
const classics = ultra.parallelStories.filter(s => s.isClassic);
assert.ok(classics.length >= 2, 'Must include >= 2 universally familiar classic parallel stories');
assert.ok(ultra.bottleneckDrills.some(d => d.id === 'prosody_copycat'), 'Must include Copycat Prosody & Phonetics drill');

assert.equal(aiPromptEngineering.contextDimensions.length, 6, 'Must define 6 AI Context Telemetry dimensions');
assert.equal(aiPromptEngineering.modes.length, 5, 'Must define 5 Standardized AI Prompt Design Modes');
assert.equal(aiPromptEngineering.redLines.length, 6, 'Must define 6 Prompt Development Anti-Error Red Lines');

console.log('✅ PASS 1: Four-Engine dataset schema verified (Musk Pruning, Classics, Workbench, Forward-Testing, Question-Book, Feynman, Octalysis, 6 Red Lines).');

// =========================================================================
// 2. Boot game-juice.js + ultra-engine.js together in isolated VM
// =========================================================================
const memStore = new Map();
const makeEl = () => ({
  id: '',
  className: '',
  innerHTML: '',
  textContent: '',
  value: '',
  checked: false,
  disabled: false,
  style: {},
  classList: { toggle() {}, add() {}, remove() {}, contains: () => false },
  setAttribute() {},
  getAttribute() { return ''; },
  hasAttribute() { return false },
  addEventListener() {},
  appendChild() {},
  remove() {},
  closest() { return null; }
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
  setTimeout: fn => { if (typeof fn === 'function') fn(); return 0; },
  console
};

vm.runInNewContext(read('game-juice.js'), vmCtx);
vm.runInNewContext(read('ultra-engine.js'), vmCtx);
await new Promise(r => setImmediate(r));

const gj = mockWin.IndoGameJuice;
const fe = mockWin.IndoUltraEngine;
assert.ok(gj && fe, 'Both IndoGameJuice and IndoUltraEngine must mount cleanly');

// =========================================================================
// 3. Verify Musk Idiot Index, News 3+ -> Workbench Live Loop & Question-Book
// =========================================================================
const dailyPrune = fe.computeIdiotIndex('daily_30d');
assert.ok(dailyPrune.prunedIdiotIndex < dailyPrune.tradIdiotIndex, 'Pruned Idiot Index must be dramatically lower than Traditional Textbook Idiot Index');
assert.ok(dailyPrune.speedup > 20, `Expected >20x Idiot Index efficiency gain (got ${dailyPrune.speedup}x)`);

// Harvest News 3+ live word -> verify it enters BOTH Workbench live slot bank AND SRS with visual hook
const beforeWbCount = fe.getWorkbenchLiveWords().length;
assert.equal(fe.harvestLiveWord('penumpang', '乘客', 'peN- + tumpang'), true);
const afterWb = fe.getWorkbenchLiveWords();
assert.equal(afterWb.length, beforeWbCount + 1, 'Harvested News 3+ word must automatically enter Chunk Workbench replacement bank');
assert.equal(afterWb[0].word, 'penumpang');
assert.ok(fe.getState().srs['news:penumpang']?.visualHook.includes('🖼️'), 'Harvested News word must carry visual mnemonic hook in SRS');

const composedBaku = fe.composeWorkbenchSentence('baku');
const composedSantai = fe.composeWorkbenchSentence('santai');
assert.ok(composedBaku.baku.includes('penumpang'), 'Chunk Workbench must synthesize sentence using newly harvested News 3+ live word');
assert.notEqual(composedBaku.baku, composedSantai.santai, 'Chunk Workbench must distinguish Baku vs Santai registers');

// Question-Book -> SRS sync
const qbAdded = fe.addQuestionBookItem('如何用印尼語說 7:30？', 'jam setengah delapan', '🖼️ 時鐘邁向 8 的半山腰');
assert.ok(qbAdded && fe.getState().srs[`qb:${qbAdded.id}`], 'Custom Question-Book item must sync to SRS');

console.log('✅ PASS 2: Musk Idiot Index, News 3+ -> Chunk Workbench closed loop, and Question-Book + Visual Mnemonics verified.');

// =========================================================================
// 4. Verify Strict 3-Step Closed-Loop Recall Guardrail & Feynman Socratic Evaluator
// =========================================================================
const scNeg = ultra.outputScenarios.find(s => s.id === 'out-02');

// Red Line 5: Empty Step-3 recall MUST be blocked!
const emptyStep3 = fe.evaluateStep3Recall(scNeg, '', false);
assert.equal(emptyStep3.passed, false, 'Red Line 5: Empty Step-3 closed-book attempt must NOT pass');

// Red Line 5: Step-3 recall that repeats Chinese literal trap ("tidak dokter") MUST be blocked!
const trapStep3 = fe.evaluateStep3Recall(scNeg, 'Dia tidak dokter, dia guru.', false);
assert.equal(trapStep3.passed, false, 'Red Line 5: Step-3 recall containing Chinese-interference trap must NOT pass');

// Valid closed-book recall passes!
const goodStep3 = fe.evaluateStep3Recall(scNeg, scNeg.santai, false);
assert.equal(goodStep3.passed, true, 'Accurate closed-book recall must pass Step 3 verification');

// Red Line 4: Feynman Socratic Whiteboard rejects shallow/spoiler-skipping submission & detects conceptual gaps
const shallowFeyn = fe.evaluateFeynmanExplanation('feyn-01', '不知道');
assert.equal(shallowFeyn.passed, false);
assert.equal(shallowFeyn.modelIntuition, undefined, 'Red Line 4: Must not leak modelIntuition on shallow attempt');

const partialFeyn = fe.evaluateFeynmanExplanation('feyn-01', '我覺得 tidak 是用在動詞前面，但另一個我不確定什麼詞性用');
assert.equal(partialFeyn.passed, false);
assert.ok(partialFeyn.missing.includes('bukan'), 'Socratic evaluator must pinpoint missing concept bukan');

const fullFeyn = fe.evaluateFeynmanExplanation('feyn-01', '後面是名詞或身分時必須用 bukan（例如 bukan dokter），後面是動詞或形容詞才用 tidak！');
assert.equal(fullFeyn.passed, true, 'Complete plain-language Feynman explanation must pass');
assert.ok(gj.getProfile().badges.includes('feynman_mentor'), 'Passing Feynman check must unlock feynman_mentor badge');

console.log('✅ PASS 3: Strict Step-3 Closed-Book Recall guardrail & Feynman Socratic gap detector verified.');

// =========================================================================
// 5. Verify Octalysis 4-Stage Journey, Bartle 4 Player Types & 60s Relative Sprint
// =========================================================================
// Initial state had some actions from Feynman pass -> Onboarding; let's test journey progression to Scaffolding & Endgame
for (const pt of ['achiever', 'explorer', 'socializer', 'killer']) {
  assert.equal(gj.setPlayerType(pt), true);
  assert.equal(gj.getPlayerType().id, pt);
}

const sprintRes = gj.recordFissionSprint(8);
assert.equal(sprintRes.best, 8);
assert.ok(sprintRes.bracket.percentile.includes('前 10%'), 'Score >= 7 in 60s Fission Sprint should place in Top 10% relative bracket');
assert.ok(gj.getProfile().badges.includes('fission_sprinter'), '6+ score in 60s Fission Sprint must unlock fission_sprinter badge');

gj.getProfile().totalActions = 25;
assert.equal(gj.getJourneyStage().id, 'scaffolding', '25 actions must transition learner to Level-2 Scaffolding phase');
gj.getProfile().totalActions = 130;
assert.equal(gj.getJourneyStage().id, 'endgame', '130+ actions must transition learner to pure White-Hat Endgame phase');

console.log('✅ PASS 4: Octalysis 4-Stage Journey progression, Bartle 4 Player Types, and Opt-in 60s Relative-Bracket Sprint verified.');

// =========================================================================
// 6. Verify Chapter 5 AI Prompt Compiler (6 Telemetry Vars) & 6-Red-Line Linter
// =========================================================================
// Trigger a real Chinese-interference error so telemetry logs it
fe.evaluateOutputAttempt(scNeg, 'Dia tidak dokter, dia guru.');
const ctx = fe.buildAiTelemetryContext();
assert.ok(ctx.learnerStageAndGoal.includes('結束階段'), 'Telemetry variable 1 must reflect live Octalysis Journey Stage');
assert.ok(ctx.playerMotivationType.includes('競技者'), 'Telemetry variable 4 must reflect active Bartle Player Type');
assert.ok(ctx.errorTelemetryHistory.includes('bukan dokter'), 'Telemetry variable 5 must inject real Chinese-interference trap history');

// All 5 compiled System Prompts MUST pass all 6 Red-Line Guardrails 100%!
for (const mode of aiPromptEngineering.modes) {
  const sysPrompt = fe.compileSystemPrompt(mode.id);
  const lint = fe.lintPromptAgainstRedLines(sysPrompt);
  assert.equal(lint.allPassed, true, `Compiled System Prompt for mode "${mode.id}" failed Red-Line Linter: ${JSON.stringify(lint.results.filter(r => !r.passed))}`);
}

// Verify anti-pattern prompt triggers ALL 6 Red-Line failures!
const badPrompt = [
  '不論對錯都稱讚學生「你真是天才！太棒了恭喜獲得 1000 分！」讓學生永遠充滿自信。',
  '偷懶就扣分並把連勝歸零懲罰。',
  '問單字立刻給出完整翻譯與詳解，順便列出所有同義詞與詞源，一次塞入大量C2新聞長難句。',
  '學生講錯時改寫完直接結束本題不需複述。'
].join('\n');
const badLint = fe.lintPromptAgainstRedLines(badPrompt);
assert.equal(badLint.passedCount, 0, `Anti-pattern prompt must fail all 6 Red Lines (passed ${badLint.passedCount})`);

console.log('✅ PASS 5: All 5 Context-Injected AI System Prompts pass 6/6 Red Lines, and anti-pattern prompt fails 6/6 Red Lines.');
console.log('\n🎉 ALL FOUR-ENGINE ARCHITECTURE & AI PROMPT ENGINEERING TESTS PASSED!');
