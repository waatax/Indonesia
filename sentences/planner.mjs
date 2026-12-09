/**
 * sentences/planner.mjs
 * Adaptive Daily Learning Plan Generator (5 / 10 / 15 / 30 / 60 min presets).
 * Always prioritizes overdue SRS reviews & mistakes, and dynamically tunes new sentence quota
 * based on recent accuracy and review backlog.
 */

import { getDueQueue, isSentenceStudied, getTrendSeries, dateKey } from './srs-core.mjs';

export const DAILY_PRESETS = [
  { minutes: 5, label: '5 分鐘', tag: '快速複習', desc: '清空高優先舊句複習＋輕量聽力暖身，零壓力維持手感。', baseReview: 6, baseNew: 1, listen: 3, speak: 2, builder: 0, conv: 0 },
  { minutes: 10, label: '10 分鐘', tag: '日常維持', desc: '舊句複習＋2 句新短句＋聽力與口說基本閉環。', baseReview: 8, baseNew: 2, listen: 4, speak: 3, builder: 2, conv: 0 },
  { minutes: 15, label: '15 分鐘', tag: '標準訓練', desc: '最推薦節奏：間隔複習、新句習得、聽說輸出與句型變化一次到位。', baseReview: 10, baseNew: 4, listen: 5, speak: 4, builder: 4, conv: 0 },
  { minutes: 30, label: '30 分鐘', tag: '完整學習', desc: '全面覆蓋 6 大訓練模組＋1 場真實多輪情境對話實戰。', baseReview: 15, baseNew: 7, listen: 7, speak: 6, builder: 6, conv: 1 },
  { minutes: 60, label: '60 分鐘', tag: '深度訓練', desc: '高強度全技能衝刺：大量複習、新句擴充、句型裂變與 2 場情境對話。', baseReview: 24, baseNew: 12, listen: 10, speak: 10, builder: 10, conv: 2 }
];

export function getPreset(minutes) {
  return DAILY_PRESETS.find(p => p.minutes === Number(minutes)) || DAILY_PRESETS[2];
}

/**
 * Generates today's adaptive task blocks tailored to user's actual SRS state and recent accuracy.
 */
export function buildAdaptivePlan(progress, curriculum, minutes = progress.dailyPlanMinutes || 15, now = Date.now()) {
  const preset = getPreset(minutes);
  const coreIds = curriculum.core30.map(c => c.id);
  const dailyIds = curriculum.daily300.map(d => d.id);
  const allIds = [...coreIds, ...dailyIds];

  const dueQueue = getDueQueue(progress, allIds, now);
  const trend7 = getTrendSeries(progress, 7, now);
  const accDays = trend7.filter(d => d.accuracy !== null);
  const recentAccuracy = accDays.length
    ? Math.round(accDays.reduce((s, d) => s + d.accuracy, 0) / accDays.length)
    : null;

  // Adaptive new-sentence throttling / boost
  let adjustedNew = preset.baseNew;
  let adjustedReview = Math.min(dueQueue.length, preset.baseReview);
  let adaptiveReason = '依標準節奏平衡舊句複習、新句習得與聽說應用。';

  if (dueQueue.length > preset.baseReview) {
    adjustedReview = Math.min(dueQueue.length, Math.round(preset.baseReview * 1.35));
    adjustedNew = Math.max(0, Math.floor(preset.baseNew * 0.5));
    adaptiveReason = `偵測到 ${dueQueue.length} 句到期複習，已自動優先安排複習並減少新句，避免記憶超載。`;
  } else if (recentAccuracy !== null && recentAccuracy < 65) {
    adjustedNew = Math.max(1, Math.floor(preset.baseNew * 0.5));
    adaptiveReason = `近 7 天平均正確率為 ${recentAccuracy}%，已自動調降新句量，先鞏固舊句與錯題以降低挫折感。`;
  } else if (recentAccuracy !== null && recentAccuracy >= 85 && dueQueue.length <= Math.floor(preset.baseReview * 0.5)) {
    adjustedNew = preset.baseNew + (preset.minutes >= 15 ? 2 : 1);
    adaptiveReason = `近 7 天正確率高達 ${recentAccuracy}% 且待複習輕鬆，已自動微幅增加新句推進速度！`;
  } else if (dueQueue.length === 0) {
    adaptiveReason = '目前無積壓複習！系統為你安排以核心短句出發的新句＋聽說應用循環。';
  }

  // Pick unstudied Core 30 first, then unstudied Daily 300 in recommended order
  const unstudiedCore = coreIds.filter(id => !isSentenceStudied(progress.records[id]));
  const unstudiedDaily = dailyIds.filter(id => !isSentenceStudied(progress.records[id]));
  const newCandidates = [...unstudiedCore, ...unstudiedDaily].slice(0, adjustedNew);

  const reviewIds = dueQueue.slice(0, adjustedReview).map(d => d.id);
  const practicePool = [...new Set([...reviewIds, ...newCandidates, ...coreIds.slice(0, 10)])];

  const today = dateKey(now);
  const doneIds = new Set(progress.planDoneToday?.[today] || []);

  const blocks = [];

  if (reviewIds.length > 0) {
    blocks.push({
      id: 'block-review',
      type: 'review',
      mode: 'flashcard',
      title: '到期舊句主動複習',
      icon: '🔁',
      count: reviewIds.length,
      unit: '句',
      itemIds: reviewIds,
      desc: '優先複習到期與易遺忘句子，鞏固長期記憶。',
      done: doneIds.has('block-review')
    });
  }

  if (newCandidates.length > 0) {
    const hasCore = newCandidates.some(id => id.startsWith('CORE-'));
    blocks.push({
      id: 'block-new',
      type: 'new',
      mode: hasCore ? 'core30' : 'daily300',
      title: hasCore ? '新學核心句型' : '新學生活高頻短句',
      icon: hasCore ? '⭐' : '📚',
      count: newCandidates.length,
      unit: '句',
      itemIds: newCandidates,
      desc: hasCore ? '循序掌握核心短句＋語音模仿＋延伸例句。' : '依情境學習自然實用的印尼語生活短句。',
      done: doneIds.has('block-new')
    });
  }

  if (preset.listen > 0) {
    blocks.push({
      id: 'block-listen',
      type: 'listening',
      mode: 'listening',
      title: '母語聽力辨義與聽寫',
      icon: '🎧',
      count: preset.listen,
      unit: '題',
      itemIds: practicePool.slice(0, preset.listen),
      desc: '直接從母語發音反射句意，支援慢速與重複播放。',
      done: doneIds.has('block-listen')
    });
  }

  if (preset.speak > 0) {
    blocks.push({
      id: 'block-speak',
      type: 'speaking',
      mode: 'speaking',
      title: '主動口說與跟讀模仿',
      icon: '🗣️',
      count: preset.speak,
      unit: '句',
      itemIds: practicePool.slice(0, preset.speak),
      desc: '看中文主動說出印尼文並跟讀模仿節奏，練出口腔反射。',
      done: doneIds.has('block-speak')
    });
  }

  if (preset.builder > 0) {
    blocks.push({
      id: 'block-builder',
      type: 'pattern',
      mode: 'builder',
      title: '句型組合與替換變化',
      icon: '🧩',
      count: preset.builder,
      unit: '題',
      itemIds: practicePool.slice(0, preset.builder),
      desc: '透過單字排序、填空、否定／疑問轉換練成自主造句力。',
      done: doneIds.has('block-builder')
    });
  }

  if (preset.conv > 0) {
    const unfinishedConvs = curriculum.conversations.filter(c => !(progress.completedConversations || []).includes(c.id));
    const chosenConvs = (unfinishedConvs.length ? unfinishedConvs : curriculum.conversations).slice(0, preset.conv);
    blocks.push({
      id: 'block-conv',
      type: 'conversation',
      mode: 'conversation',
      title: '真實多輪情境對話',
      icon: '💬',
      count: chosenConvs.length,
      unit: '場',
      itemIds: chosenConvs.map(c => c.id),
      desc: `實戰情境：${chosenConvs.map(c => c.title.split('：')[0]).join('、')}`,
      done: doneIds.has('block-conv')
    });
  }

  const completedCount = blocks.filter(b => b.done).length;
  return {
    date: today,
    preset,
    adaptiveReason,
    dueTotal: dueQueue.length,
    recentAccuracy,
    blocks,
    completedCount,
    totalBlocks: blocks.length,
    completionPct: blocks.length ? Math.round((completedCount / blocks.length) * 100) : 0
  };
}

export function markPlanBlockDone(progress, blockId, now = Date.now()) {
  const today = dateKey(now);
  if (!progress.planDoneToday) progress.planDoneToday = {};
  if (!Array.isArray(progress.planDoneToday[today])) progress.planDoneToday[today] = [];
  if (!progress.planDoneToday[today].includes(blockId)) {
    progress.planDoneToday[today].push(blockId);
  }
}
