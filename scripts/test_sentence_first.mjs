#!/usr/bin/env node
/**
 * scripts/test_sentence_first.mjs
 * Comprehensive Unit, Integration, Curriculum QA, Security & Regression Test Suite
 * for the Kazu Languages Sentence-First Learning System (Indonesia).
 */

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  STORAGE_KEY,
  SCHEMA_VERSION,
  DAY_MS,
  createDefaultProgress,
  migrateProgress,
  recordStudyView,
  recordActiveRecall,
  recordShadowingPass,
  toggleFavorite,
  isSentenceMastered,
  isSentenceStudied,
  getDueQueue,
  computeDashboardStats
} from '../sentences/srs-core.mjs';
import { DAILY_PRESETS, buildAdaptivePlan, markPlanBlockDone } from '../sentences/planner.mjs';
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
} from '../sentences/practice-logic.mjs';
import { CORE_PATTERNS } from '../sentences/core30.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const read = rel => fs.readFileSync(path.join(rootDir, rel), 'utf8');

console.log('🧪 Running Kazu Sentence-First Learning System Verification...\n');

// ============================================================================
// 1. Curriculum Acceptance & Quality Verification (PDCA 2)
// ============================================================================
const data = JSON.parse(read('sentences/curriculum-data.json'));

assert.equal(data.project.targetLang, 'id', 'Target language must be Indonesian (id)');
assert.equal(data.project.instructionLang, 'zh-TW', 'Instruction language must be Traditional Chinese');
assert.ok(data.methodology.projectExtensionsDisclaimer.includes('並非 Kazu Languages 官方'), 'Must clearly distinguish original curriculum from official Kazu material');

// Level 1: Core 30
assert.equal(data.core30.length, 30, 'Must have exact 30 Core Patterns');
assert.equal(data.coreThemes.length, 9, 'Must cover all 9 required Core themes');
const coreIdSet = new Set();
const dailyById = new Map(data.daily300.map(d => [d.id, d]));

for (let i = 0; i < data.core30.length; i++) {
  const c = data.core30[i];
  const expectedId = `CORE-${String(i + 1).padStart(3, '0')}`;
  assert.equal(c.id, expectedId, `Core ID must be ${expectedId}`);
  assert.ok(!coreIdSet.has(c.id), `Duplicate core ID: ${c.id}`);
  coreIdSet.add(c.id);
  assert.ok(dailyById.has(c.linkedDailyId), `${c.id} linkedDailyId ${c.linkedDailyId} must exist in daily300`);
  assert.ok(c.extensions.length >= 5 && c.extensions.length <= 10, `${c.id} must have 5-10 natural extensions (got ${c.extensions.length})`);
  for (const field of ['zh', 'spoken', 'formal', 'informal', 'pronunciationHint', 'ipa', 'literalZh', 'grammar', 'patternFormula', 'situation', 'usageNote']) {
    assert.ok(c[field] && String(c[field]).trim().length > 0, `${c.id} missing required field ${field}`);
  }
  assert.ok(Array.isArray(c.tokens) && c.tokens.length >= 2, `${c.id} must have token breakdown`);
  assert.equal(c.source.isOfficialKazuContent, false, `${c.id} must not claim official Kazu content`);
}

// Level 2: Daily 300 (15 categories x 20)
assert.equal(data.categories.length, 15, 'Must have exact 15 categories');
assert.equal(data.daily300.length, 300, 'Must have exact 300 daily sentences');
const dailyIdSet = new Set();
const dailyTextSet = new Set();
const catCounts = new Map();

for (let i = 0; i < data.daily300.length; i++) {
  const d = data.daily300[i];
  const expectedId = `DAILY-${String(i + 1).padStart(3, '0')}`;
  assert.equal(d.id, expectedId, `Daily ID must be ${expectedId}`);
  assert.ok(!dailyIdSet.has(d.id), `Duplicate daily ID ${d.id}`);
  dailyIdSet.add(d.id);

  const normText = d.spoken.toLowerCase().trim();
  assert.ok(!dailyTextSet.has(normText), `Unexpected duplicate sentence in daily300: ${d.spoken}`);
  dailyTextSet.add(normText);

  catCounts.set(d.categoryId, (catCounts.get(d.categoryId) || 0) + 1);

  for (const field of ['zh', 'spoken', 'formal', 'informal', 'pronunciationHint', 'ipa', 'literalZh', 'grammar', 'situation', 'usageNote']) {
    const val = String(d[field] || '');
    assert.ok(val.trim().length > 0, `${d.id} missing ${field}`);
    assert.ok(!/[\u200B-\u200D\uFEFF]/.test(val), `${d.id}.${field} contains zero-width char`);
    assert.ok(!/\b(TODO|TBD|FIXME|placeholder|lorem ipsum)\b/i.test(val), `${d.id}.${field} contains placeholder text`);
  }
  assert.ok(d.tokens.length >= 1, `${d.id} missing tokens`);
  assert.ok(d.tokens.every(t => t.word && t.gloss), `${d.id} has incomplete token gloss`);
  assert.ok(d.difficulty >= 1 && d.difficulty <= 3, `${d.id} invalid difficulty`);
  assert.equal(d.source.isOfficialKazuContent, false);
}

for (const cat of data.categories) {
  assert.equal(catCounts.get(cat.id), 20, `Category ${cat.name} (${cat.id}) must have exact 20 sentences`);
}

// Level 3: 30 Patterns + 3,000+ Generative Capacity
assert.equal(data.patterns.length, 30, 'Must have 30 Level 3 patterns');
assert.ok(data.stats.totalGenerativeCapacity >= 3000, `Generative capacity must be >= 3000 (actual ${data.stats.totalGenerativeCapacity})`);
for (const c of CORE_PATTERNS) {
  const firstSel = Object.fromEntries(Object.entries(c.generator.slots).map(([k, s]) => [k, s.options[0]]));
  const f = c.generator.build(firstSel, 'formal');
  const inf = c.generator.build(firstSel, 'informal');
  assert.ok(f.id && f.zh && inf.id && inf.zh, `Pattern generator failed for ${c.patternId}`);
}

// Mode H: 8 Real-World Multi-Turn Conversations
assert.equal(data.conversations.length, 8, 'Must have 8 multi-turn conversations');
for (const cv of data.conversations) {
  assert.ok(cv.turns.length >= 4, `Conversation ${cv.id} must have >= 4 turns`);
  for (const t of cv.turns) {
    assert.ok(t.partnerId && t.partnerZh && t.goalZh && t.referenceId && t.coachTip);
    assert.ok(t.options.length === 3 && t.options.filter(o => o.quality === 'best').length === 1);
    const evalBest = evaluateConversationReply(t, t.referenceId);
    assert.ok(evalBest.passed && evalBest.score >= 85, `Conversation ${cv.id} reference failed evaluation`);
  }
}

console.log(`✅ PASS 1: Curriculum verified — 30 Core (${data.stats.coreExtensionsCount} extensions), 300 Daily (15×20, 0 duplicates, 0 placeholders), 30 Patterns + Matrix (${data.stats.totalGenerativeCapacity.toLocaleString()} capacity), 8 Conversations (${data.stats.conversationTurnCount} turns).`);

// ============================================================================
// 2. SRS, 5-Skill Mastery, Mistake Collector & Schema Migration (PDCA 4)
// ============================================================================
const t0 = new Date('2026-12-09T10:00:00+08:00').getTime();
let prog = createDefaultProgress();

// Viewing alone must NEVER grant mastery
recordStudyView(prog, 'CORE-001', t0);
assert.equal(isSentenceStudied(prog.records['CORE-001']), true, 'Viewed item counts as studied');
assert.equal(isSentenceMastered(prog.records['CORE-001']), false, 'Viewed-only item must NOT be mastered');

// Active recall SM-2 progression (Good -> 1d -> 6d -> mastered!)
recordActiveRecall(prog, { id: 'CORE-001', quality: 3, skill: 'zhToTarget', now: t0 });
assert.equal(prog.records['CORE-001'].intervalDays, 1);
assert.equal(isSentenceMastered(prog.records['CORE-001']), false, 'Single review not yet mastered');

recordActiveRecall(prog, { id: 'CORE-001', quality: 3, skill: 'listening', now: t0 + DAY_MS });
assert.equal(prog.records['CORE-001'].intervalDays, 6);
assert.equal(isSentenceMastered(prog.records['CORE-001']), true, '2 verified active recalls across skills should achieve mastery');

// Failing collects into mistakes and prioritizes at front of due queue
recordStudyView(prog, 'DAILY-121', t0);
recordActiveRecall(prog, { id: 'DAILY-121', quality: 1, skill: 'listening', now: t0 });
assert.ok(prog.mistakes['DAILY-121'], 'Failed item must be auto-collected into mistakes');
assert.equal(prog.records['DAILY-121'].lapses, 1);

const dueNow = getDueQueue(prog, ['CORE-001', 'DAILY-121'], t0 + 15 * 60 * 1000);
assert.equal(dueNow[0].id, 'DAILY-121', 'Mistake/lapsed item must have top priority in due queue');
assert.ok(!dueNow.some(x => x.id === 'CORE-001'), 'Mastered item scheduled 6d ahead must not crowd today queue');

// Mistake clears after 2 consecutive passes
recordActiveRecall(prog, { id: 'DAILY-121', quality: 3, skill: 'listening', now: t0 + DAY_MS });
assert.ok(prog.mistakes['DAILY-121'], 'Should require 2 consecutive passes to clear mistake');
recordActiveRecall(prog, { id: 'DAILY-121', quality: 4, skill: 'speaking', speakingScore: 92, now: t0 + 2 * DAY_MS });
assert.ok(!prog.mistakes['DAILY-121'], 'Mistake should clear after 2 consecutive passes');

// Favorite + Shadowing + Schema migration resilience
assert.equal(toggleFavorite(prog, 'DAILY-121'), true);
recordShadowingPass(prog, 'CORE-001', t0 + 2 * DAY_MS);
const migrated = migrateProgress({ xp: 150, favorites: ['DAILY-121', 'DAILY-121'], records: { 'CORE-001': { viewed: 2 } } });
assert.equal(migrated.schemaVersion, SCHEMA_VERSION);
assert.equal(migrated.favorites.length, 1, 'Migration deduplicates favorites');
assert.equal(migrated.records['CORE-001'].skills.listening.total, 0, 'Migration backfills missing skill maps');

// Dashboard 13-KPI verification (strict separation of completion vs mastery)
const stats = computeDashboardStats(prog, data, t0 + 2 * DAY_MS);
assert.equal(stats.core30.studied, 1);
assert.equal(stats.core30.mastered, 1);
assert.equal(stats.daily300.studied, 1);
assert.equal(stats.categoryStats.length, 15);
assert.equal(stats.trend7.length, 7);
assert.equal(stats.trend30.length, 30);
assert.ok(stats.listeningAccuracy !== null && stats.translateAccuracy !== null);
assert.equal(stats.speakingRecord.speakingCount, 1);
assert.equal(stats.speakingRecord.shadowingCount, 1);
assert.ok(stats.recommendations.length >= 1);

console.log('✅ PASS 2: SM-2 SRS, 5-skill mastery separation, mistake auto-collection, migration & 13 Dashboard metrics verified.');

// ============================================================================
// 3. Adaptive Daily Planner (5 / 10 / 15 / 30 / 60 min) (PDCA 4)
// ============================================================================
assert.equal(DAILY_PRESETS.length, 5);
for (const p of DAILY_PRESETS) {
  const plan = buildAdaptivePlan(prog, data, p.minutes, t0 + 2 * DAY_MS);
  assert.ok(plan.blocks.length >= 2, `${p.minutes}m plan must compose multiple blocks`);
}

// Simulate heavy review backlog -> planner must prioritize reviews & throttle new items
const heavyProg = createDefaultProgress();
for (let i = 1; i <= 18; i++) {
  const id = `CORE-${String(i).padStart(3, '0')}`;
  recordStudyView(heavyProg, id, t0 - 3 * DAY_MS);
  recordActiveRecall(heavyProg, { id, quality: 1, skill: 'zhToTarget', now: t0 - 2 * DAY_MS });
}
const throttledPlan = buildAdaptivePlan(heavyProg, data, 15, t0);
const reviewBlock = throttledPlan.blocks.find(b => b.type === 'review');
const newBlock = throttledPlan.blocks.find(b => b.type === 'new');
assert.ok(reviewBlock && reviewBlock.count >= 10, 'Heavy backlog must boost review block');
assert.ok(!newBlock || newBlock.count <= 2, 'Heavy backlog must throttle new sentences to prevent overload');
markPlanBlockDone(heavyProg, 'block-review', t0);
assert.equal(buildAdaptivePlan(heavyProg, data, 15, t0).completedCount, 1);

console.log('✅ PASS 3: Adaptive Daily Plan (5/10/15/30/60 min) & overload throttling verified.');

// ============================================================================
// 4. Practice Logic for Modes D, E, F, G, H (PDCA 3)
// ============================================================================
const cmpExact = compareIndonesianResponse('saya mau pesan nasi goreng', ['Saya mau pesan nasi goreng.']);
assert.equal(cmpExact.score, 100);
assert.equal(cmpExact.exact, true);
assert.ok(cmpExact.disclaimer.includes('非專業聲學發音評分'), 'Speaking comparison must include honest disclaimer');

const cmpPartial = compareIndonesianResponse('Saya mau nasi', ['Saya mau pesan nasi goreng.']);
assert.ok(cmpPartial.score > 40 && cmpPartial.score < 100);
assert.ok(cmpPartial.missingWords.includes('pesan'));

const chunks = splitIntoShadowingChunks('Saya sedang belajar bahasa Indonesia bersama teman di kampus.');
assert.ok(chunks.length >= 2 && chunks.every(c => c.length > 0), 'Shadowing chunk splitter must produce rhythmic chunks');

const lsOpts = buildListeningOptions(data.daily300[120], data.daily300, 1);
assert.equal(lsOpts.length, 4);
assert.equal(lsOpts.filter(o => o.correct).length, 1);
assert.equal(new Set(lsOpts.map(o => o.zh)).size, 4);

const scramble = buildWordScramble(data.daily300[20], 2);
assert.ok(scramble.tiles.length >= 3);
assert.notDeepEqual(scramble.tiles.map(t => t.text), scramble.words, 'Scramble tiles must be shuffled');

const cloze = buildFillBlank(data.daily300[62]); // Saya tidak tahu.
assert.ok(cloze.prompt.includes('____'));
assert.equal(cloze.choices.length, 4);
assert.ok(cloze.choices.includes(cloze.answer));

assert.equal(TRANSFORM_DRILLS.length, 10);

const diagTrap = diagnoseFreeSentence('Dia tidak dokter dan tinggal dirumah putih baju walaupun hujan tapi pergi');
assert.equal(diagTrap.ok, false);
assert.ok(diagTrap.warnings.length >= 3, 'Must detect Indonesian Chinese-interference traps');
const diagGood = diagnoseFreeSentence('Saya sudah makan siang di rumah.');
assert.equal(diagGood.ok, true);

const matNegSudah = generateMatrixSentence(data.level3Matrix, { subjectIdx: 0, aspectIdx: 1, verbIdx: 0, objectIdx: 0, timeIdx: 1, mode: 'negative' }, 'formal');
assert.ok(matNegSudah.id.includes('belum') && !matNegSudah.id.includes('tidak sudah'), 'Negative of sudah must transform naturally to belum');
const matInformalQ = generateMatrixSentence(data.level3Matrix, { subjectIdx: 0, aspectIdx: 5, verbIdx: 1, objectIdx: 0, timeIdx: 0, mode: 'question' }, 'informal');
assert.ok(matInformalQ.id.startsWith('Aku') && matInformalQ.id.endsWith('?'));

console.log('✅ PASS 4: All Mode D–H pure interactive logic (Listening, Speaking, Shadowing, Builder, Matrix, Conversations) verified.');

// ============================================================================
// 5. Security, Integration & Deploy Workflow Checks (PDCA 6)
// ============================================================================
const sfFiles = [
  'sentences/daily.mjs',
  'sentences/core30.mjs',
  'sentences/conversations.mjs',
  'sentences/srs-core.mjs',
  'sentences/planner.mjs',
  'sentences/practice-logic.mjs',
  'sentences/ui-app.mjs',
  'sentences/sentence-first.css'
];
for (const rel of sfFiles) {
  const src = read(rel);
  assert.ok(!/sk-[A-Za-z0-9]{20,}|AIza[0-9A-Za-z\-_]{35}|Bearer\s+[A-Za-z0-9._-]{20,}/i.test(src), `Potential secret found in ${rel}`);
  assert.ok(!/gtag\(|googletagmanager|analytics\.js|facebook\.net\/en_US\/fbevents/i.test(src), `Unauthorized tracking script found in ${rel}`);
}

const html = read('index.html');
assert.ok(html.includes('href="sentences/sentence-first.css"'), 'index.html must load sentence-first.css');
assert.ok(html.includes('src="sentences/ui-app.mjs"'), 'index.html must load ui-app.mjs module');
assert.ok(html.includes('id="sentence-first-root"'), 'index.html must mount #sentence-first-root');
assert.ok(html.includes('id="sf-legacy-sentences-wrap"'), 'index.html must preserve legacy sentences wrapper');
assert.ok(html.includes('id="sentences-list-container"'), 'index.html must preserve legacy sentences list container');
assert.ok(html.includes('id="kazu-sentence-first-banner"'), 'index.html must display Kazu quick-launch banner on map-view');

const deployYml = read('.github/workflows/deploy.yml');
assert.ok(deployYml.includes('node scripts/test_sentence_first.mjs'), 'deploy.yml must run test_sentence_first.mjs');
assert.ok(deployYml.includes('sentences _site/'), 'deploy.yml must publish sentences directory');

console.log('✅ PASS 5: Security hygiene, index.html integration, legacy preservation & GitHub Pages workflow verified.');
console.log('\n🎉 ALL KAZU SENTENCE-FIRST VERIFICATION SUITES PASSED!');
