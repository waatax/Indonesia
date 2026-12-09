/**
 * sentences/practice-logic.mjs
 * Deterministic pure logic for Listening, Speaking/Text Comparison, Shadowing Chunks,
 * Sentence Builder (Scramble / Cloze / Transform / Free Composition / 3000+ Matrix),
 * and Conversation turn evaluation.
 */

export function normalizeIndonesian(text) {
  return String(text ?? '')
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[.,!?;:"'()[\]…—–]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function tokenizeNormalized(text) {
  const n = normalizeIndonesian(text);
  return n ? n.split(' ') : [];
}

/**
 * Compares user's spoken/typed Indonesian text against reference(s).
 * Explicitly returns text-matching metrics (NOT professional acoustic pronunciation scoring).
 */
export function compareIndonesianResponse(userText, references) {
  const refList = (Array.isArray(references) ? references : [references]).filter(Boolean);
  const uNorm = normalizeIndonesian(userText);
  const uTokens = tokenizeNormalized(userText);

  if (!uNorm || refList.length === 0) {
    return {
      score: 0,
      exact: false,
      passed: false,
      bestReference: refList[0] || '',
      matchedWords: [],
      missingWords: tokenizeNormalized(refList[0] || ''),
      extraWords: [],
      feedback: '尚未偵測到內容，請再試一次或切換打字練習。',
      disclaimer: '此結果為語音轉文字／文字比對參考，並非專業聲學發音評分。'
    };
  }

  let best = null;
  for (const ref of refList) {
    const rNorm = normalizeIndonesian(ref);
    const rTokens = tokenizeNormalized(ref);
    if (uNorm === rNorm) {
      best = {
        score: 100,
        exact: true,
        passed: true,
        bestReference: ref,
        matchedWords: rTokens,
        missingWords: [],
        extraWords: []
      };
      break;
    }

    const rBag = [...rTokens];
    const matched = [];
    const extra = [];
    for (const ut of uTokens) {
      const idx = rBag.indexOf(ut);
      if (idx >= 0) {
        matched.push(ut);
        rBag.splice(idx, 1);
      } else {
        extra.push(ut);
      }
    }
    const missing = rBag;
    const recall = rTokens.length ? matched.length / rTokens.length : 0;
    const precision = uTokens.length ? matched.length / uTokens.length : 0;
    const f1 = (recall + precision) > 0 ? (2 * recall * precision) / (recall + precision) : 0;
    const score = Math.round(f1 * 100);

    if (!best || score > best.score) {
      best = {
        score,
        exact: false,
        passed: score >= 72,
        bestReference: ref,
        matchedWords: matched,
        missingWords: missing,
        extraWords: extra
      };
    }
  }

  let feedback = '';
  if (best.exact) {
    feedback = '完全吻合參考句！語序與用詞都很自然清晰。';
  } else if (best.score >= 85) {
    feedback = '非常接近參考句！主要語塊都正確命中，可微調缺少的小詞。';
  } else if (best.score >= 72) {
    feedback = '核心意思已傳達成功！可對照參考句補足漏掉的單字再練一次。';
  } else if (best.score >= 40) {
    feedback = '已說出部分關鍵詞，建議先聽 0.75x 慢速示範再重新嘗試。';
  } else {
    feedback = '與參考句差異較大，建議先聽母語示範並分段跟讀，再來挑戰！';
  }

  return {
    ...best,
    feedback,
    disclaimer: '此結果為語音轉文字／文字比對參考，並非專業聲學發音評分。'
  };
}

/**
 * Splits an Indonesian sentence into rhythmic 2–4 word Shadowing chunks.
 */
export function splitIntoShadowingChunks(sentence) {
  const words = String(sentence || '').trim().split(/\s+/).filter(Boolean);
  if (words.length <= 3) return [words.join(' ')];

  const chunks = [];
  let buf = [];
  const breakBefore = new Set(['di', 'ke', 'dari', 'untuk', 'dengan', 'karena', 'kalau', 'jika', 'tapi', 'tetapi', 'dan', 'atau', 'yang', 'sampai', 'sejak', 'sebelum', 'setelah', 'agar', 'supaya']);

  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    const clean = w.toLowerCase().replace(/[^a-z]/g, '');
    if (buf.length >= 2 && (breakBefore.has(clean) || buf.length >= 3)) {
      chunks.push(buf.join(' '));
      buf = [w];
    } else {
      buf.push(w);
    }
    if (/[,;]$/.test(w) && buf.length >= 2) {
      chunks.push(buf.join(' '));
      buf = [];
    }
  }
  if (buf.length) {
    if (buf.length === 1 && chunks.length > 0) {
      chunks[chunks.length - 1] += ' ' + buf[0];
    } else {
      chunks.push(buf.join(' '));
    }
  }
  return chunks;
}

/**
 * Builds 4-choice listening comprehension options (1 correct + 3 plausible distractors).
 */
export function buildListeningOptions(targetItem, pool, seed = 0) {
  const sameCat = pool.filter(x => x.id !== targetItem.id && x.categoryId === targetItem.categoryId);
  const otherCat = pool.filter(x => x.id !== targetItem.id && x.categoryId !== targetItem.categoryId);
  const candidates = [...sameCat, ...otherCat];
  const distractors = [];
  const usedZh = new Set([targetItem.zh]);

  let idx = Math.abs(seed * 7 + targetItem.order * 3) % Math.max(1, candidates.length);
  let guard = 0;
  while (distractors.length < 3 && guard < candidates.length * 2) {
    const c = candidates[idx % candidates.length];
    if (c && !usedZh.has(c.zh)) {
      usedZh.add(c.zh);
      distractors.push({ id: c.id, zh: c.zh, correct: false });
    }
    idx += 5;
    guard++;
  }

  const options = [{ id: targetItem.id, zh: targetItem.zh, correct: true }, ...distractors];
  // Deterministic shuffle based on item order + seed
  for (let i = options.length - 1; i > 0; i--) {
    const j = Math.abs((seed + targetItem.order * 13 + i * 7)) % (i + 1);
    [options[i], options[j]] = [options[j], options[i]];
  }
  return options;
}

/**
 * Mode G1: Word Scramble exercise builder.
 */
export function buildWordScramble(item, seed = 1) {
  const words = item.spoken.replace(/[.?!]+$/, '').split(/\s+/).filter(Boolean);
  const indexed = words.map((w, i) => ({ key: `${i}:${w}`, text: w, origIdx: i }));
  const shuffled = [...indexed];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.abs(seed * 11 + item.order * 5 + i * 3) % (i + 1);
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  // Ensure at least one swap if length >= 2
  if (shuffled.length >= 2 && shuffled.every((x, i) => x.origIdx === i)) {
    [shuffled[0], shuffled[1]] = [shuffled[1], shuffled[0]];
  }
  return {
    id: item.id,
    zh: item.zh,
    answer: item.spoken,
    words,
    tiles: shuffled
  };
}

/**
 * Mode G2: Grammar/Skeleton Fill-in-the-Blank exercise builder.
 */
const CLOZE_TARGET_WORDS = new Set([
  'tidak', 'bukan', 'belum', 'sudah', 'sedang', 'akan', 'masih', 'jangan',
  'di', 'ke', 'dari', 'untuk', 'dengan', 'yang', 'karena', 'kalau',
  'apa', 'siapa', 'mana', 'kapan', 'kenapa', 'bagaimana', 'berapa',
  'mau', 'ingin', 'bisa', 'boleh', 'harus', 'perlu', 'suka', 'tolong', 'ada'
]);

const CLOZE_CONFUSABLES = {
  tidak: ['bukan', 'belum', 'jangan'],
  bukan: ['tidak', 'belum', 'sudah'],
  belum: ['sudah', 'tidak', 'sedang'],
  sudah: ['belum', 'akan', 'sedang'],
  sedang: ['sudah', 'akan', 'belum'],
  akan: ['sudah', 'sedang', 'belum'],
  masih: ['sudah', 'belum', 'tidak'],
  jangan: ['tidak', 'bukan', 'tolong'],
  di: ['ke', 'dari', 'untuk'],
  ke: ['di', 'dari', 'dengan'],
  dari: ['di', 'ke', 'untuk'],
  untuk: ['dengan', 'dari', 'di'],
  dengan: ['untuk', 'dari', 'yang'],
  yang: ['dan', 'untuk', 'dengan'],
  karena: ['kalau', 'tapi', 'untuk'],
  kalau: ['karena', 'tapi', 'sampai'],
  apa: ['siapa', 'kapan', 'berapa'],
  siapa: ['apa', 'kapan', 'di mana'],
  kapan: ['siapa', 'apa', 'berapa'],
  kenapa: ['kapan', 'bagaimana', 'berapa'],
  bagaimana: ['kenapa', 'berapa', 'kapan'],
  berapa: ['kapan', 'apa', 'bagaimana'],
  mau: ['sudah', 'belum', 'tidak'],
  ingin: ['sudah', 'belum', 'bukan'],
  bisa: ['harus', 'belum', 'bukan'],
  boleh: ['harus', 'tidak', 'jangan'],
  harus: ['boleh', 'belum', 'tidak'],
  perlu: ['belum', 'bukan', 'sudah'],
  suka: ['tahu', 'bisa', 'mau'],
  tolong: ['jangan', 'silakan', 'sudah'],
  ada: ['tidak', 'bukan', 'sudah']
};

export function buildFillBlank(item) {
  const words = item.spoken.split(/\s+/).filter(Boolean);
  let targetIdx = words.findIndex(w => CLOZE_TARGET_WORDS.has(w.toLowerCase().replace(/[^a-z]/g, '')));
  if (targetIdx < 0) targetIdx = Math.min(words.length - 1, Math.floor(words.length / 2));

  const rawTarget = words[targetIdx];
  const cleanTarget = rawTarget.replace(/^[^A-Za-z-]+|[^A-Za-z-]+$/g, '');
  const lower = cleanTarget.toLowerCase();
  const distractors = CLOZE_CONFUSABLES[lower] || ['tidak', 'sudah', 'untuk'];

  const promptWords = words.map((w, i) => (i === targetIdx ? w.replace(cleanTarget, '____') : w));
  const choices = [cleanTarget, ...distractors.filter(d => d !== lower).slice(0, 3)];
  // Deterministic shuffle
  for (let i = choices.length - 1; i > 0; i--) {
    const j = (item.order * 7 + i * 5) % (i + 1);
    [choices[i], choices[j]] = [choices[j], choices[i]];
  }

  return {
    id: item.id,
    zh: item.zh,
    prompt: promptWords.join(' '),
    answer: cleanTarget,
    fullSentence: item.spoken,
    grammarHint: item.grammar,
    choices
  };
}

/**
 * Mode G4: Affirmative / Negative / Question / Register Transformation Drills.
 */
export const TRANSFORM_DRILLS = [
  { id: 'TR-01', type: '否定轉換（tidak）', base: 'Saya tahu alamatnya.', baseZh: '我知道地址。', task: '改為否定句：「我不知道地址。」', answer: 'Saya tidak tahu alamatnya.', alts: ['Aku nggak tahu alamatnya.', 'Saya tidak tahu.'], tip: '動詞 tahu 用 tidak（不可用 bukan）否定。' },
  { id: 'TR-02', type: '名詞否定（bukan）', base: 'Dia dokter.', baseZh: '他是醫生。', task: '改為否定句：「他不是醫生。」', answer: 'Dia bukan dokter.', alts: ['Dia bukan seorang dokter.'], tip: '否定職業／名詞身分務必用 bukan，不是 tidak！' },
  { id: 'TR-03', type: '尚未體貌（belum）', base: 'Saya sudah makan siang.', baseZh: '我已經吃過午餐了。', task: '改為「還沒吃午餐」', answer: 'Saya belum makan siang.', alts: ['Aku belum makan siang.'], tip: 'sudah（已經）的否定對應詞是 belum（還沒）。' },
  { id: 'TR-04', type: '疑問句轉換', base: 'Kamarnya sudah siap.', baseZh: '房間已經準備好了。', task: '改為正式疑問句：「房間準備好了嗎？」', answer: 'Apakah kamarnya sudah siap?', alts: ['Kamarnya sudah siap?'], tip: '句首加 Apakah 即可形成清楚的是非問句。' },
  { id: 'TR-05', type: '正式→口語語體', base: 'Saya tidak mengerti.', baseZh: '我不明白。', task: '轉為熟人間自然口語（Santai）', answer: 'Aku nggak ngerti.', alts: ['Aku enggak ngerti.', 'Aku gak ngerti.'], tip: 'Saya → Aku、tidak → nggak/enggak、mengerti → ngerti。' },
  { id: 'TR-06', type: '口語→正式語體', base: 'Mau makan bareng nanti?', baseZh: '待會要一起吃飯嗎？', task: '轉為較正式禮貌的問法（Baku）', answer: 'Maukah Anda makan bersama nanti?', alts: ['Apakah Anda ingin makan bersama nanti?'], tip: 'bareng → bersama；加 Maukah Anda 或 Apakah Anda ingin 提升正式度。' },
  { id: 'TR-07', type: '禁止句轉換', base: 'Ini terlalu pedas.', baseZh: '這太辣了。', task: '改為提醒店員：「請不要太辣。」', answer: 'Jangan terlalu pedas, ya.', alts: ['Jangan terlalu pedas.'], tip: '用 jangan 表示「請不要／禁止」，句尾加 ya 更柔和。' },
  { id: 'TR-08', type: '主詞含義切換', base: 'Kami dari Taiwan.', baseZh: '我們來自台灣（不含聽者）。', task: '改為「我們一起開始吧（包含聽者）」', answer: 'Mari kita mulai.', alts: ['Ayo kita mulai.', 'Kapan kita mulai?'], tip: '包含對方時必須改用 kita（不能用 kami）。' },
  { id: 'TR-09', type: '時間體貌切換', base: 'Saya sedang belajar bahasa Indonesia.', baseZh: '我正在學印尼語。', task: '改為將來式：「我明天會學印尼語。」', answer: 'Saya akan belajar bahasa Indonesia besok.', alts: ['Besok saya akan belajar bahasa Indonesia.'], tip: '印尼語動詞不變形，將 sedang 換成 akan 並加 besok 即可。' },
  { id: 'TR-10', type: '禮貌許可疑問', base: 'Saya melihat menunya.', baseZh: '我看菜單。', task: '改為禮貌徵求許可：「可以看一下菜單嗎？」', answer: 'Boleh lihat menunya?', alts: ['Boleh saya lihat menunya?', 'Apakah saya boleh melihat menunya?'], tip: '句首加 Boleh (saya) 立即變身自然有禮的許可請求句。' }
];

/**
 * Mode G5: Free Composition Checker with Indonesian Chinese-interference diagnostics.
 */
export function diagnoseFreeSentence(text) {
  const raw = String(text || '').trim();
  const warnings = [];
  const praises = [];

  if (!raw) {
    return { ok: false, warnings: ['請先輸入一個印尼文句子再檢查！'], praises: [] };
  }
  const words = raw.split(/\s+/).filter(Boolean);
  if (words.length < 2) {
    warnings.push('建議至少組合 2 個以上的字詞成為完整短句（例如主詞＋動詞／述語）。');
  }

  // Classic Chinese-speaker Indonesian traps
  if (/\btidak\s+(dokter|guru|orang|teman|mahasiswa|bos|turis|buku|tas|masalah|hari)\b/i.test(raw)) {
    warnings.push('⚠️ 名詞身分否定陷阱：名詞前應用 bukan（例如 bukan dokter、bukan masalah），而非 tidak。');
  }
  if (/\b(didepan|dibelakang|disamping|disebelah|didekat|dirumah|dikantor|disini|disana)\b/i.test(raw)) {
    warnings.push('⚠️ 介詞空格規則：表位置的 di 需與後面名詞分寫（如 di rumah, di depan, di sini）；只有被動動詞（如 ditulis）才連寫。');
  }
  if (/\b(putih baju|merah baju|besar rumah|baru hobi|panas air|dingin air|enak makanan)\b/i.test(raw)) {
    warnings.push('⚠️ D-M 語序提醒：印尼語中心名詞在前、形容詞在後（應為 baju putih, rumah besar, air panas）。');
  }
  if (/\b(walaupun|meskipun)\b.+\b(tapi|tetapi)\b/i.test(raw)) {
    warnings.push('⚠️ 連詞疊加提醒：印尼語使用 walaupun/meskipun（雖然）時，後句不需再加 tapi（但是）。');
  }
  if (/\bsudah\b.*\btidak\b|\btidak\b.*\bsudah\b/i.test(raw)) {
    warnings.push('💡 若想表達「還沒……」，直接用 belum 取代 tidak + sudah 最自然。');
  }

  // Positive reinforcement for authentic Indonesian structures
  if (/\b(sudah|belum|sedang|akan|masih)\b/i.test(raw)) praises.push('✅ 善用印尼語時間體貌詞，自然表達動作狀態！');
  if (/\b(tolong|boleh|silakan|terima kasih|permisi|maaf|mohon)\b/i.test(raw)) praises.push('✅ 加上了禮貌標記，符合印尼重視客氣得體的溝通文化！');
  if (/\b(saya|aku|kita|kami|anda|kamu)\b/i.test(raw)) praises.push('✅ 人稱主詞清楚明確！');
  if (/\b(di |ke |dari |untuk |dengan )\b/i.test(raw)) praises.push('✅ 介詞分寫與空間／關係連接自然！');

  if (warnings.length === 0 && praises.length === 0) {
    praises.push('✅ 句型結構乾淨，未檢出常見華語直譯陷阱！建議點擊朗讀聆聽節奏。');
  }
  return { ok: warnings.length === 0, warnings, praises };
}

/**
 * Generates an Indonesian sentence from the Level 3 Universal Free-Combiner Matrix.
 */
export function generateMatrixSentence(matrix, sel, register = 'formal') {
  const subj = matrix.subjects[sel.subjectIdx ?? 0];
  const aspect = matrix.aspects[sel.aspectIdx ?? 0];
  const verb = matrix.verbs[sel.verbIdx ?? 0];
  const obj = verb.objects[sel.objectIdx ?? 0] || verb.objects[0];
  const time = matrix.times[sel.timeIdx ?? 0];
  const mode = sel.mode || 'affirmative'; // affirmative | negative | question

  const sId = register === 'informal' ? subj.informal : subj.id;
  const vId = register === 'informal' ? verb.informal : verb.id;
  const negWord = register === 'informal' ? 'nggak' : 'tidak';

  let aspectId = register === 'informal' ? aspect.informal : aspect.id;
  let aspectZh = aspect.zh;

  // Natural Indonesian negation interaction with sudah -> belum
  let negPart = '';
  let negZh = '';
  if (mode === 'negative') {
    if (aspect.id === 'sudah') {
      aspectId = 'belum';
      aspectZh = '還沒';
    } else if (aspect.id === 'belum') {
      aspectId = 'belum';
      aspectZh = '還沒';
    } else {
      negPart = negWord;
      negZh = '不';
    }
  }

  const partsId = [];
  if (mode === 'question' && register === 'formal') partsId.push('Apakah');
  partsId.push(mode === 'question' && register === 'formal' ? sId.toLowerCase() : sId);
  if (negPart) partsId.push(negPart);
  if (aspectId) partsId.push(aspectId);
  partsId.push(vId);
  partsId.push(obj.id);
  if (time.id) partsId.push(time.id);

  let sentence = partsId.join(' ');
  sentence = sentence[0].toUpperCase() + sentence.slice(1);
  sentence += mode === 'question' ? (register === 'informal' ? ', ya?' : '?') : '.';

  const zhBody = `${subj.zh}${time.zh}${negZh}${aspectZh}${verb.zh}${obj.zh}`;
  const zh = mode === 'question' ? `${zhBody}嗎？` : `${zhBody}。`;

  return {
    id: sentence,
    zh,
    grammarNote: mode === 'negative' && aspect.id === 'sudah'
      ? '注意：「已經（sudah）」的否定自然轉為「還沒（belum）」。'
      : mode === 'question'
        ? (register === 'formal' ? '正式疑問句以 Apakah 開頭。' : '口語疑問句可維持原語序＋上揚語調（或句尾加 ya?）。')
        : (register === 'formal' ? '正式語體（Baku）：使用完整主詞與 meN- 動詞詞綴。' : '非正式口語（Santai）：省略前綴並搭配日常助詞，適合朋友與日常交流。')
  };
}

/**
 * Generates an Indonesian sentence from any of PATTERN-001 ~ PATTERN-030 declarative slot configs.
 * Re-uses deterministic build rules matching core30.mjs.
 */
export function evaluateConversationReply(turn, userText) {
  const candidates = [turn.referenceId, ...(turn.altResponses || [])];
  const cmp = compareIndonesianResponse(userText, candidates);

  // Also check keyword hits for free expression tolerance
  const norm = normalizeIndonesian(userText);
  const kwList = turn.keywords || [];
  const kwHits = kwList.filter(kw => norm.includes(normalizeIndonesian(kw)));
  const kwRatio = kwList.length ? Math.round((kwHits.length / kwList.length) * 100) : cmp.score;

  const finalScore = Math.max(cmp.score, kwRatio);
  const passed = finalScore >= 60;

  return {
    score: finalScore,
    passed,
    kwHits,
    kwMissing: kwList.filter(kw => !norm.includes(normalizeIndonesian(kw))),
    referenceId: turn.referenceId,
    coachTip: turn.coachTip,
    feedback: passed
      ? (finalScore >= 85 ? '回應非常自然到位！對方立刻理解你的意思。' : '核心意圖清楚傳達！對照參考表達會更道地。')
      : `建議包含關鍵詞：${kwList.join(' / ')}，可參考「${turn.referenceId}」。`
  };
}
