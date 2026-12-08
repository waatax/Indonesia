#!/usr/bin/env node
/**
 * enrich_quest_ultralearning.mjs
 * Idempotently enriches Indo Quest course data (s1..s8, stories, index)
 * with the High-Frequency Skeleton x Ultralearning architecture:
 *  - Infuses 50 Skeleton Words & 20 Core Verbs early (S1-S2)
 *  - Fixes the 0-listening gap in S5-S8 by adding authentic Listening across ALL 8 stages
 *  - Adds Parallel Reading Context-Guessing ('read') & Active Voice/Typing Recall ('recall') across ALL 8 stages
 *  - Tags EVERY item with a bottleneck `skill` for Direct-Then-Drill diagnostics
 *  - Expands stories.json from 5 to 8 rich Listening + Parallel Reading interactive stories
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const courseDir = path.resolve(__dirname, '..', 'quest', 'course');

function inferSkill(secId, item) {
  if (item.skill) return item.skill;
  if (item.type === 'listen') return 'listening';
  if (item.type === 'read') return 'reading';
  if (item.type === 'recall' || item.type === 'input') return 'output';
  const hay = `${item.id || ''} ${item.prompt || ''} ${item.why || ''} ${item.answer || ''}`.toLowerCase();
  if (hay.includes('tidak') || hay.includes('bukan') || hay.includes('belum') || hay.includes('karena') || hay.includes('kalau') || hay.includes('tapi') || hay.includes('kita') || hay.includes('kami')) {
    return 'skeleton';
  }
  if (secId === 's5' || secId === 's6' || hay.includes('men-') || hay.includes('ber-') || hay.includes('di-') || hay.includes('ter-') || hay.includes('ktsp')) {
    return 'affix';
  }
  if (secId === 's7' || hay.includes('gaul') || hay.includes('dong') || hay.includes('sih') || hay.includes('kok') || hay.includes('mager') || hay.includes('santai')) {
    return 'register';
  }
  if (secId === 's8') return 'reading';
  return 'skeleton';
}

// High-directness Ultralearning items per section (Listening + Parallel Reading + Active Recall)
const ULTRA_ITEMS = {
  s1: [
    // Unit u1-1: Skeleton Day 1 connectors, aspect & active recall
    {
      unit: 'u1-1', nodes: ['word', 'drill', 'boss'],
      id: 'ultra:s1:r:1', kind: 'drill', type: 'read', skill: 'reading',
      passage: 'Pagi ini saya mau pergi ke kantor, tapi saya belum minum kopi.',
      contextZh: '今天早上我想去辦公室，但是我還沒喝咖啡。',
      audio: 'Pagi ini saya mau pergi ke kantor, tapi saya belum minum kopi.',
      prompt: '【平行閱讀猜詞】抓住高頻骨架詞「mau / tapi / belum」，主角現在的狀態是什麼？',
      options: ['想去辦公室，但還沒喝咖啡', '已經喝完咖啡回家休息', '不想去辦公室只想睡覺'],
      answer: '想去辦公室，但還沒喝咖啡',
      hint: 'mau = 想，tapi = 但是，belum = 還沒。',
      why: '只要認得高頻骨架詞 mau、tapi、belum，零基礎也能 1 秒讀懂完整印尼長句！',
      level: 1
    },
    {
      unit: 'u1-1', nodes: ['build', 'drill', 'boss'],
      id: 'ultra:s1:o:1', kind: 'talk', type: 'recall', skill: 'output',
      starter: 'Saya belum ...',
      audio: 'Saya belum makan.',
      prompt: '【主動開口／盲打】不靠詞庫點選！請直接用印尼語說出或輸入：「我還沒吃飯。」',
      answer: 'Saya belum makan.',
      alternatives: ['Saya belum makan', 'Aku belum makan', 'Aku belum makan.', 'Belum makan', 'Saya belom makan', 'Aku belom makan'],
      hint: '「還沒」必用骨架詞 belum（禁用 tidak），吃 = makan。',
      why: '主動從大腦提取 Saya belum makan.，徹底避開點詞庫造成的流暢錯覺！',
      level: 1
    },
    {
      unit: 'u1-1', nodes: ['listen', 'boss'],
      id: 'ultra:s1:l:1', kind: 'talk', type: 'listen', skill: 'listening',
      audio: 'Saya mau kopi panas, tapi tidak pakai gula.',
      prompt: '【實戰盲聽】仔細聽語音中的骨架詞「tapi / tidak」，顧客點了什麼？',
      options: ['熱咖啡，不要加糖', '冰茶，加雙倍糖', '熱炒飯，要非常辣'],
      answer: '熱咖啡，不要加糖',
      hint: 'kopi panas = 熱咖啡，tidak pakai gula = 不加糖。',
      why: '注意 D-M 詞序 kopi panas（咖啡＋熱）與否定骨架 tidak pakai（不用/不加）。',
      level: 1
    },
    // Unit u1-2: Self-intro + skeleton pronouns & because/if
    {
      unit: 'u1-2', nodes: ['drill', 'boss'],
      id: 'ultra:s1:r:2', kind: 'drill', type: 'read', skill: 'reading',
      passage: 'Nama saya Budi. Saya bukan turis, saya bekerja di Jakarta karena tim saya ada di sini.',
      contextZh: '我叫 Budi。我不是觀光客，我在雅加達工作，因為我的團隊在這裡。',
      audio: 'Nama saya Budi. Saya bukan turis, saya bekerja di Jakarta karena tim saya ada di sini.',
      prompt: '【平行閱讀猜詞】靠「bukan / karena / di sini」解碼：Budi 為什麼在雅加達？',
      options: ['因為他的工作團隊在這裡（他不是觀光客）', '因為他剛來旅遊三天', '因為他迷路找不到飯店'],
      answer: '因為他的工作團隊在這裡（他不是觀光客）',
      hint: 'bukan = 不是（否定名詞），karena = 因為，di sini = 在這裡。',
      why: '看到 bukan 立刻知道否定身分，看到 karena 立刻抓後面原因！',
      level: 1
    },
    {
      unit: 'u1-2', nodes: ['build', 'drill', 'boss'],
      id: 'ultra:s1:o:2', kind: 'talk', type: 'recall', skill: 'output',
      starter: 'Saya dari ...',
      audio: 'Saya dari Taiwan.',
      prompt: '【主動開口／盲打】不看提示直接自我介紹：「我來自台灣。」',
      answer: 'Saya dari Taiwan.',
      alternatives: ['Saya dari Taiwan', 'Aku dari Taiwan', 'Aku dari Taiwan.', 'Saya berasal dari Taiwan', 'Saya berasal dari Taiwan.'],
      hint: '方向來源骨架詞「從／來自」= dari。',
      why: '印尼語不需要加英語的 am/is/are，直接「主詞 + dari + 地點」即可！',
      level: 1
    },
    // Unit u1-3: Sound & listening skeleton reflex
    {
      unit: 'u1-3', nodes: ['listen', 'drill', 'boss'],
      id: 'ultra:s1:l:2', kind: 'talk', type: 'listen', skill: 'listening',
      audio: 'Kalau besok tidak hujan, kita pergi ke pantai.',
      prompt: '【邏輯骨架聽辨】聽這句裡的「Kalau / tidak / kita」，講者提議什麼？',
      options: ['如果明天沒下雨，我們一起去海邊', '因為昨天下雨，我們沒去市場', '雖然現在晴天，他們在家休息'],
      answer: '如果明天沒下雨，我們一起去海邊',
      hint: 'Kalau = 如果，besok = 明天，kita = 我們（含你）。',
      why: 'Day 1–2 就把 kalau（如果）與 kita（我們）練成條件反射，聽力理解度立刻倍增！',
      level: 1
    },
    {
      unit: 'u1-3', nodes: ['build', 'boss'],
      id: 'ultra:s1:o:3', kind: 'talk', type: 'recall', skill: 'output',
      starter: 'Saya tidak ...',
      audio: 'Saya tidak mengerti.',
      prompt: '【溝通修復盲打／開口】沒聽懂時最重要的一句：「我不明白。」',
      answer: 'Saya tidak mengerti.',
      alternatives: ['Saya tidak mengerti', 'Aku tidak mengerti', 'Aku nggak ngerti', 'Saya tidak paham', 'Saya kurang mengerti', 'Aku gak ngerti'],
      hint: '否定動詞用 tidak（口語 nggak），明白 = mengerti / paham。',
      why: '標準語 Saya tidak mengerti 與口語 Aku nggak ngerti 都務必熟練！',
      level: 1
    }
  ],

  s2: [
    // Unit u2-1: Numbers + reading price
    {
      unit: 'u2-1', nodes: ['drill', 'boss'],
      id: 'ultra:s2:r:1', kind: 'drill', type: 'read', skill: 'reading',
      passage: 'Harga kopi ini dua puluh lima ribu rupiah. Kalau beli dua, totalnya jadi empat puluh ribu.',
      contextZh: '這杯咖啡價格兩萬五千盾。如果買兩杯，總共變成四萬盾。',
      audio: 'Harga kopi ini dua puluh lima ribu rupiah. Kalau beli dua, totalnya jadi empat puluh ribu.',
      prompt: '【閱讀理解】依這段店內促銷說明，買「兩杯」咖啡總共多少印尼盾？',
      options: ['Rp 40.000（四萬盾）', 'Rp 25.000（兩萬五盾）', 'Rp 50.000（五萬盾）'],
      answer: 'Rp 40.000（四萬盾）',
      hint: 'empat puluh ribu = 四十個千 = 40,000。',
      why: '同時驗證價格閱讀（ribu 千位）與條件骨架 kalau... jadi...！',
      level: 1
    },
    {
      unit: 'u2-1', nodes: ['build', 'drill', 'boss'],
      id: 'ultra:s2:o:1', kind: 'talk', type: 'recall', skill: 'output',
      starter: 'Berapa ...?',
      audio: 'Berapa harganya?',
      prompt: '【主動開口／盲打】在市場問價必備句：「這個多少錢？（它的價格是多少？）」',
      answer: 'Berapa harganya?',
      alternatives: ['Berapa harganya', 'Ini berapa harganya', 'Harganya berapa', 'Harganya berapa?', 'Berapa harga ini', 'Berapa harga ini?'],
      hint: 'Berapa = 多少，harga = 價格，加上 -nya 表「它的」。',
      why: '黏著代詞 -nya 放在名詞後（harganya）是印尼語最高頻的骨架結構！',
      level: 1
    },
    // Unit u2-2: Pronouns kita vs kami + reading
    {
      unit: 'u2-2', nodes: ['drill', 'boss'],
      id: 'ultra:s2:r:2', kind: 'drill', type: 'read', skill: 'reading',
      passage: 'Kami baru tiba dari Taipei kemarin malam. Besok pagi kita bisa bertemu di lobi hotel ya, Pak.',
      contextZh: '我們（不含您）昨晚剛從台北抵達。明天早上我們（含您）可以在飯店大廳見面喔，先生。',
      audio: 'Kami baru tiba dari Taipei kemarin malam. Besok pagi kita bisa bertemu di lobi hotel ya, Pak.',
      prompt: '【閱讀精準解碼】這則訊息中，第一句用「Kami」而第二句改用「kita」，原因是什麼？',
      options: ['從台北抵達的是發訊方（不含對方），但明天見面包含對方', '兩個詞意思完全一樣只是隨機換字', 'Kami 專指男性，kita 專指女性'],
      answer: '從台北抵達的是發訊方（不含對方），但明天見面包含對方',
      hint: '口訣：Ka-mi 不帶你，Ki-ta 是一體的！',
      why: '真實商務與旅遊訊息裡，一秒辨識 kami 與 kita 就不會搞錯對象範圍！',
      level: 1
    },
    {
      unit: 'u2-2', nodes: ['build', 'boss'],
      id: 'ultra:s2:o:2', kind: 'talk', type: 'recall', skill: 'output',
      starter: 'Kita pergi ...',
      audio: 'Kita pergi bersama.',
      prompt: '【主動開口／盲打】邀約對方「我們一起去。」（注意包含對方！）：',
      answer: 'Kita pergi bersama.',
      alternatives: ['Kita pergi bersama', 'Kita pergi bareng', 'Kita pergi bareng.', 'Mari kita pergi bersama', 'Yuk kita pergi bareng'],
      hint: '包含聽者的我們 = kita，去 = pergi，一起 = bersama / bareng。',
      why: '口語常說 bareng，標準語說 bersama，兩者都超級自然！',
      level: 1
    },
    // Unit u2-3: Time setengah listening & recall
    {
      unit: 'u2-3', nodes: ['listen', 'drill', 'boss'],
      id: 'ultra:s2:l:1', kind: 'talk', type: 'listen', skill: 'listening',
      audio: 'Rapat kita mulai jam setengah delapan pagi, jangan terlambat ya.',
      prompt: '【時間陷阱盲聽】同事提醒會議時間，請問幾點開始？',
      options: ['07:30（七點半）', '08:30（八點半）', '08:00（八點整）'],
      answer: '07:30（七點半）',
      hint: 'setengah delapan = 差半小時就八點！',
      why: '口訣：Setengah X = X 點減 30 分鐘！聽力必須練到條件反射才不會大遲到！',
      level: 1
    },
    {
      unit: 'u2-3', nodes: ['build', 'boss'],
      id: 'ultra:s2:o:3', kind: 'talk', type: 'recall', skill: 'output',
      starter: 'Sekarang saya sedang ...',
      audio: 'Sekarang saya sedang bekerja.',
      prompt: '【主動開口／盲打】用體貌骨架詞表達：「我現在正在工作。」',
      answer: 'Sekarang saya sedang bekerja.',
      alternatives: ['Sekarang saya sedang bekerja', 'Saya sedang bekerja sekarang', 'Saya sedang kerja', 'Aku lagi kerja', 'Sekarang aku lagi kerja', 'Saya sedang bekerja'],
      hint: '現在 = sekarang，正在 = sedang（口語 lagi），工作 = bekerja / kerja。',
      why: '印尼語沒有 -ing 變化，只要在動詞前放 sedang / lagi 就立刻變成現在進行式！',
      level: 1
    }
  ],

  s3: [
    // Unit u3-1: Street food reading & recall
    {
      unit: 'u3-1', nodes: ['drill', 'boss'],
      id: 'ultra:s3:r:1', kind: 'drill', type: 'read', skill: 'reading',
      passage: 'Warung Bu Rina: Nasi goreng ayam Rp 22.000, Es teh tawar Rp 5.000. Bisa makan di sini atau dibungkus.',
      contextZh: 'Rina 阿姨小吃攤：雞肉炒飯兩萬二盾、無糖冰茶五千盾。可內用或外帶。',
      audio: 'Nasi goreng ayam dua puluh dua ribu, es teh tawar lima ribu. Bisa makan di sini atau dibungkus.',
      prompt: '【真實菜單閱讀】看招牌資訊：這家店的冰茶有加糖嗎？可以外帶嗎？',
      options: ['無糖（tawar），且可以外帶（dibungkus）', '非常甜，且只能內用', '免費贈送，不能外帶'],
      answer: '無糖（tawar），且可以外帶（dibungkus）',
      hint: 'tawar = 無糖淡味，dibungkus = 打包外帶。',
      why: '看懂印尼菜單關鍵詞 tawar / manis / dibungkus，街頭點餐 100% 不踩雷！',
      level: 2
    },
    {
      unit: 'u3-1', nodes: ['build', 'drill', 'boss'],
      id: 'ultra:s3:o:1', kind: 'talk', type: 'recall', skill: 'output',
      starter: 'Sedikit pedas ...',
      audio: 'Sedikit pedas saja ya.',
      prompt: '【主動開口／盲打】跟炒飯老闆說：「微辣就好喔。」',
      answer: 'Sedikit pedas saja ya.',
      alternatives: ['Sedikit pedas saja ya', 'Sedikit pedas saja', 'Sedikit pedas', 'Pedas sedikit saja', 'Sedikit pedas ya'],
      hint: '一點點 = sedikit，辣 = pedas，就好 = saja。',
      why: '去印尼吃飯最救命的一句客製指令！',
      level: 2
    },
    // Unit u3-2: Gojek reading & recall
    {
      unit: 'u3-2', nodes: ['drill', 'boss'],
      id: 'ultra:s3:r:2', kind: 'drill', type: 'read', skill: 'reading',
      passage: 'Driver: Halo Kak, saya sudah di depan lobi utara pakai jaket hijau. Kakak di sebelah mana ya?',
      contextZh: '司機：哈囉小姐／先生，我已經穿綠外套在北大廳前了。請問您在哪一邊呢？',
      audio: 'Halo Kak, saya sudah di depan lobi utara pakai jaket hijau. Kakak di sebelah mana ya?',
      prompt: '【Gojek 聊天閱讀】司機現在在哪裡？他問你什麼？',
      options: ['他在北大廳前，問你在哪一邊', '他還沒出發，想取消訂單', '他在南門外等了三十分鐘'],
      answer: '他在北大廳前，問你在哪一邊',
      hint: 'di depan lobi utara = 在北大廳前面；di sebelah mana = 在哪一邊。',
      why: '印尼叫車 90% 都會收到類似短訊，學會直接快速掃讀地標與方位詞！',
      level: 2
    },
    {
      unit: 'u3-2', nodes: ['build', 'boss'],
      id: 'ultra:s3:o:2', kind: 'talk', type: 'recall', skill: 'output',
      starter: 'Saya di depan ...',
      audio: 'Saya di depan pintu masuk.',
      prompt: '【主動開口／盲打】回覆司機：「我在入口前面。」',
      answer: 'Saya di depan pintu masuk.',
      alternatives: ['Saya di depan pintu masuk', 'Aku di depan pintu masuk', 'Di depan pintu masuk', 'Saya menunggu di depan pintu masuk'],
      hint: '在前面 = di depan（分寫），入口 = pintu masuk。',
      why: '記得方位介詞 di 與名詞分寫（di depan），且修飾詞 masuk 放 pintu 後面！',
      level: 2
    },
    // Unit u3-3: Directions listening & recall
    {
      unit: 'u3-3', nodes: ['listen', 'drill', 'boss'],
      id: 'ultra:s3:l:1', kind: 'talk', type: 'listen', skill: 'listening',
      audio: 'Lurus saja sampai lampu merah kedua, lalu belok kiri.',
      prompt: '【問路盲聽】路人幫你指路，你應該怎麼走？',
      options: ['直走到第二個紅綠燈，然後左轉', '在第一個路口馬上右轉', '立刻迴轉往回走'],
      answer: '直走到第二個紅綠燈，然後左轉',
      hint: 'lurus = 直走，lampu merah kedua = 第二個紅綠燈，belok kiri = 左轉。',
      why: '抓住核心方位骨架 lurus + kedua + belok kiri，聽懂問路超輕鬆！',
      level: 2
    }
  ],

  s4: [
    // Unit u4-1: QRIS reading & recall
    {
      unit: 'u4-1', nodes: ['drill', 'boss'],
      id: 'ultra:s4:r:1', kind: 'drill', type: 'read', skill: 'reading',
      passage: 'Promo akhir pekan: Diskon dua puluh persen hanya berlaku untuk pembayaran pakai QRIS, tidak berlaku tunai.',
      contextZh: '週末優惠：八折（折扣 20%）僅適用於 QRIS 付款，現金不適用。',
      audio: 'Diskon dua puluh persen hanya berlaku untuk pembayaran pakai QRIS, tidak berlaku tunai.',
      prompt: '【招牌閱讀解碼】怎麼付款才能享有 20% 折扣？',
      options: ['必須使用 QRIS 掃碼付款（現金無折扣）', '只能付現金才有折扣', '任何付款方式都免費'],
      answer: '必須使用 QRIS 掃碼付款（現金無折扣）',
      hint: 'hanya berlaku untuk = 僅適用於；tunai = 現金。',
      why: '看懂 berlaku（有效/適用）與 pembayaran（付款），逛印尼商場折扣絕不錯過！',
      level: 2
    },
    {
      unit: 'u4-1', nodes: ['build', 'drill', 'boss'],
      id: 'ultra:s4:o:1', kind: 'talk', type: 'recall', skill: 'output',
      starter: 'Bisa bayar pakai ...?',
      audio: 'Bisa bayar pakai QRIS?',
      prompt: '【主動開口／盲打】在櫃檯結帳時直接問：「可以用 QRIS 付款嗎？」',
      answer: 'Bisa bayar pakai QRIS?',
      alternatives: ['Bisa bayar pakai QRIS', 'Bisa bayar pakai QRIS nggak', 'Apakah bisa bayar pakai QRIS', 'Bisa pakai QRIS', 'Bisa bayar pake QRIS'],
      hint: '可以 = bisa，付款 = bayar，使用 = pakai。',
      why: '印尼現代無現金生活出鏡率第一名的必背口語句！',
      level: 2
    },
    // Unit u4-2: Cafe social reading & recall
    {
      unit: 'u4-2', nodes: ['drill', 'boss'],
      id: 'ultra:s4:r:2', kind: 'drill', type: 'read', skill: 'reading',
      passage: 'Di lantai dua lebih tenang dan banyak stopkontak. Kata sandi Wi-Fi ada di bawah struk pembayaran.',
      contextZh: '二樓比較安靜而且有很多插座。Wi-Fi 密碼在結帳收據的下方。',
      audio: 'Di lantai dua lebih tenang dan banyak stopkontak. Kata sandi Wi-Fi ada di bawah struk pembayaran.',
      prompt: '【咖啡廳資訊閱讀】想用筆電安靜工作，應該去哪裡？Wi-Fi 密碼在哪？',
      options: ['去二樓（插座多且安靜），密碼在收據下方', '坐一樓門口，密碼寫在廁所門上', '店內沒有提供插座與 Wi-Fi'],
      answer: '去二樓（插座多且安靜），密碼在收據下方',
      hint: 'lantai dua = 二樓，stopkontak = 插座，struk = 收據。',
      why: '結合空間骨架 di lantai dua、di bawah 與真實生活詞彙！',
      level: 2
    },
    // Unit u4-3: Market bargaining recall
    {
      unit: 'u4-3', nodes: ['build', 'drill', 'boss'],
      id: 'ultra:s4:o:2', kind: 'talk', type: 'recall', skill: 'output',
      starter: 'Boleh kurang ...?',
      audio: 'Boleh kurang sedikit?',
      prompt: '【主動開口／盲打】在傳統市場微笑殺價：「可以便宜一點嗎？」',
      answer: 'Boleh kurang sedikit?',
      alternatives: ['Boleh kurang sedikit', 'Bisa kurang sedikit', 'Bisa kurang sedikit?', 'Boleh kurang dikit', 'Boleh kurang dikit nggak'],
      hint: '可以（徵求許可）= boleh，少一點 = kurang sedikit。',
      why: '用微笑加上 Boleh kurang sedikit? 是印尼市場最得體有效的議價句！',
      level: 2
    }
  ],

  s5: [
    // FIX 0-LISTENING GAP IN S5 + ADD READING & RECALL!
    {
      unit: 'u5-1', nodes: ['listen', 'drill', 'boss'],
      id: 'ultra:s5:l:1', kind: 'talk', type: 'listen', skill: 'listening',
      audio: 'Setiap pagi saya berolahraga di taman sebelum berangkat kerja.',
      prompt: '【S5 聽力補完 · ber- 狀態動詞】聽音辨意：講者每天早上上班前做什麼？',
      options: ['在公園運動（berolahraga）', '在辦公室開會（berdiskusi）', '在市場購物（berbelanja）'],
      answer: '在公園運動（berolahraga）',
      hint: 'olahraga = 運動，加上 ber- 變動詞「從事運動」；sebelum = 在……之前。',
      why: '補齊進階階段聽力！熟悉 ber- 動詞在自然語速中的節奏。',
      level: 3
    },
    {
      unit: 'u5-1', nodes: ['drill', 'boss'],
      id: 'ultra:s5:r:1', kind: 'drill', type: 'read', skill: 'reading',
      passage: 'Walaupun sudah lama bekerja di kota besar, dia tetap sering berbicara dengan keluarganya di desa setiap malam.',
      contextZh: '雖然已經在大城市工作很久，他每晚仍常和鄉下的家人通電話聊天。',
      audio: 'Walaupun sudah lama bekerja di kota besar, dia tetap sering berbicara dengan keluarganya di desa setiap malam.',
      prompt: '【詞綴閱讀解碼】文中「bekerja」與「berbicara」兩個 ber- 動詞分別對應什麼意思？',
      options: ['工作；交談說話', '買東西；寫信', '休息；睡覺'],
      answer: '工作；交談說話',
      hint: '字根 kerja（工作）→ bekerja（例外省 r）；bicara（說話）→ berbicara。',
      why: '在真實連貫長句裡同時運用讓步骨架 walaupun 與 ber- 動詞解碼！',
      level: 3
    },
    {
      unit: 'u5-2', nodes: ['listen', 'drill', 'boss'],
      id: 'ultra:s5:l:2', kind: 'talk', type: 'listen', skill: 'listening',
      audio: 'Saya sudah mengirim laporan dan menulis catatan penting untuk rapat besok.',
      prompt: '【S5 聽力補完 · meN- 鼻音同化】講者已經完成哪兩件事？',
      options: ['寄出報告（mengirim）並寫下重點筆記（menulis）', '刪除報告並取消會議', '買了咖啡並叫了摩托車'],
      answer: '寄出報告（mengirim）並寫下重點筆記（menulis）',
      hint: 'kirim → mengirim（K 脫落）；tulis → menulis（T 脫落）。',
      why: '聽力直接辨識鼻音同化後的動詞原型，是進階聽懂職場與新聞的關鍵！',
      level: 3
    },
    {
      unit: 'u5-2', nodes: ['build', 'drill', 'boss'],
      id: 'ultra:s5:o:1', kind: 'talk', type: 'recall', skill: 'output',
      starter: 'Saya menulis ...',
      audio: 'Saya menulis surat.',
      prompt: '【主動輸出 · KTSP 同化】請用正確的 meN- 變化輸入或說出：「我寫信。」（字根 tulis, 信 = surat）',
      answer: 'Saya menulis surat.',
      alternatives: ['Saya menulis surat', 'Aku menulis surat', 'Saya sedang menulis surat'],
      hint: 'T 遇 meN- 脫落同化：meN- + tulis = menulis（不是 mentulis！）。',
      why: '親手輸出一次 menulis，永久根治 mentulis 錯誤！',
      level: 3
    },
    {
      unit: 'u5-3', nodes: ['listen', 'drill', 'boss'],
      id: 'ultra:s5:l:3', kind: 'talk', type: 'listen', skill: 'listening',
      audio: 'Ini bukan kopi saya, karena saya tidak minum kopi manis.',
      prompt: '【S5 聽力補完 · bukan vs tidak】聽懂這兩句的邏輯：為什麼這不是他的咖啡？',
      options: ['因為他不喝甜咖啡（tidak minum kopi manis）', '因為他還沒付錢', '因為咖啡已經冷掉了'],
      answer: '因為他不喝甜咖啡（tidak minum kopi manis）',
      hint: 'bukan kopi（否定名詞），tidak minum（否定動詞），karena（因為）。',
      why: '一口氣把 bukan、tidak 與 karena 的真實聽覺反射鎖死！',
      level: 3
    },
    {
      unit: 'u5-3', nodes: ['build', 'drill', 'boss'],
      id: 'ultra:s5:o:2', kind: 'talk', type: 'recall', skill: 'output',
      starter: 'Dia bukan ...',
      audio: 'Dia bukan dokter.',
      prompt: '【主動輸出 · 否定反射】不看選項直接說出或輸入：「他不是醫生。」',
      answer: 'Dia bukan dokter.',
      alternatives: ['Dia bukan dokter', 'Dia bukan seorang dokter', 'Beliau bukan dokter'],
      hint: 'dokter 是名詞身分，必須用 bukan，禁用 tidak！',
      why: '口訣：否定名詞找 bukan，動詞形容交給 tidak！',
      level: 3
    }
  ],

  s6: [
    // FIX 0-LISTENING GAP IN S6 + ADD AFFIX READING & RECALL!
    {
      unit: 'u6-1', nodes: ['listen', 'drill', 'boss'],
      id: 'ultra:s6:l:1', kind: 'talk', type: 'listen', skill: 'listening',
      audio: 'Paket Anda sudah dikirim pagi ini dan akan diterima besok sore.',
      prompt: '【S6 聽力補完 · di- 被動語態】物流語音通知你包裹的狀態是什麼？',
      options: ['今天早上已寄出，明天傍晚將會送達（被簽收）', '包裹地址錯誤已退回寄件人', '需要親自去機場領取'],
      answer: '今天早上已寄出，明天傍晚將會送達（被簽收）',
      hint: 'dikirim = 被寄出（kirim）；diterima = 被收到（terima）。',
      why: '印尼語新聞與通知超愛用 di- 被動語態，聽懂 di- 就能秒懂官方訊息！',
      level: 3
    },
    {
      unit: 'u6-1', nodes: ['drill', 'boss'],
      id: 'ultra:s6:r:1', kind: 'drill', type: 'read', skill: 'reading',
      passage: 'Pintu masuk utama sedang diperbaiki, jadi penumpang diminta melewati pintu timur sampai hari Jumat.',
      contextZh: '主入口正在維修，因此請乘客在週五前改走東門。',
      audio: 'Pintu masuk utama sedang diperbaiki, jadi penumpang diminta melewati pintu timur sampai hari Jumat.',
      prompt: '【公告閱讀 · di- 被動】為什麼乘客被要求（diminta）改走東門？',
      options: ['因為主入口正在維修中（sedang diperbaiki）', '因為東門有免費咖啡', '因為週五全站關閉'],
      answer: '因為主入口正在維修中（sedang diperbaiki）',
      hint: 'diperbaiki（字根 baik 好 → 被修復），diminta（被請求）。',
      why: '剝出字根 baik（好）與 minta（請求），長句公告立刻一目了然！',
      level: 3
    },
    {
      unit: 'u6-2', nodes: ['listen', 'drill', 'boss'],
      id: 'ultra:s6:l:2', kind: 'talk', type: 'listen', skill: 'listening',
      audio: 'Aduh, dompet saya tertinggal di kafe yang terbaik di jalan itu!',
      prompt: '【S6 聽力補完 · ter- 雙重功能】句中「tertinggal」與「terbaik」分別表示什麼？',
      options: ['不小心遺忘（意外態）；最好的（最高級）', '故意放下；最貴的', '剛買到的；最遠的'],
      answer: '不小心遺忘（意外態）；最好的（最高級）',
      hint: 'ter- + 動詞常表意外無心（tertinggal）；ter- + 形容詞表最高級（terbaik）。',
      why: '一題聽懂 ter- 最關鍵的兩大功能！',
      level: 3
    },
    {
      unit: 'u6-2', nodes: ['build', 'drill', 'boss'],
      id: 'ultra:s6:o:1', kind: 'talk', type: 'recall', skill: 'output',
      starter: 'Buku ini dibaca ...',
      audio: 'Buku ini dibaca oleh saya.',
      prompt: '【主動輸出 · di- 被動】請將「這本書被我讀了 / 被讀了」用 di- 主動輸出：',
      answer: 'Buku ini dibaca oleh saya.',
      alternatives: ['Buku ini dibaca oleh saya', 'Buku ini saya baca', 'Buku ini dibaca saya', 'Buku ini sudah dibaca'],
      hint: '被讀 = dibaca（di- + baca 連寫！）。',
      why: '同時接受標準被動 Buku ini dibaca oleh saya 與道地代詞被動 Buku ini saya baca！',
      level: 3
    },
    {
      unit: 'u6-3', nodes: ['listen', 'drill', 'boss'],
      id: 'ultra:s6:l:3', kind: 'talk', type: 'listen', skill: 'listening',
      audio: 'Kami mohon maaf atas ketidaknyamanan selama perjalanan kereta hari ini.',
      prompt: '【S6 聽力補完 · 環綴名詞】車廂廣播最常聽到的「ketidaknyamanan」與「perjalanan」是指？',
      options: ['不便之處；旅程', '特價餐點；車票', '準時抵達；站長'],
      answer: '不便之處；旅程',
      hint: 'ke-tidak-nyaman-an（不舒適＝不便）；per-jalan-an（走→旅程）。',
      why: '聽懂這類長環綴名詞，就能聽懂雅加達機場、高鐵與 MRT 所有正式廣播！',
      level: 3
    },
    {
      unit: 'u6-3', nodes: ['drill', 'boss'],
      id: 'ultra:s6:r:2', kind: 'drill', type: 'read', skill: 'reading',
      passage: 'Keberhasilan proyek ini bergantung pada kerja sama yang baik antara penulis dan pembaca.',
      contextZh: '這個專案的成功取決於作者與讀者之間的良好合作。',
      audio: 'Keberhasilan proyek ini bergantung pada kerja sama yang baik antara penulis dan pembaca.',
      prompt: '【新聞閱讀 · 詞綴秒拆】句中「keberhasilan / penulis / pembaca」剝出字根後的意思是？',
      options: ['成功（hasil）；作者（tulis）；讀者（baca）', '失敗；老師；學生', '價格；司機；乘客'],
      answer: '成功（hasil）；作者（tulis）；讀者（baca）',
      hint: 'peN- 表施事人物（penulis 寫的人、pembaca 讀的人），ke-...-an 表抽象名詞。',
      why: '掌握詞綴剝根術，不用背三倍單字量，閱讀速度直接翻倍！',
      level: 3
    }
  ],

  s7: [
    // FIX 0-LISTENING GAP IN S7 (Bahasa Gaul Real Spoken Speed!)
    {
      unit: 'u7-1', nodes: ['listen', 'drill', 'boss'],
      id: 'ultra:s7:l:1', kind: 'talk', type: 'listen', skill: 'register',
      audio: 'Kok kamu belum sampai sih? Acaranya udah mau mulai nih!',
      prompt: '【S7 雅加達速聽 · 語氣助詞】朋友在語音裡語氣焦急地說了什麼？',
      options: ['你怎麼還沒到啊？活動都快開始了欸！', '你已經提早到了太棒了！', '活動改到下週不用來了。'],
      answer: '你怎麼還沒到啊？活動都快開始了欸！',
      hint: 'kok = 怎麼會（驚訝反問），udah = sudah，nih = 欸/你看。',
      why: '真實雅加達對話幾乎句句帶 kok / sih / nih / dong，盲聽熟練才不會一聽就當機！',
      level: 4
    },
    {
      unit: 'u7-1', nodes: ['build', 'drill', 'boss'],
      id: 'ultra:s7:o:1', kind: 'talk', type: 'recall', skill: 'output',
      starter: 'Bantu aku ...',
      audio: 'Bantu aku dong.',
      prompt: '【主動輸出 · Gaul 軟化請求】跟熟朋友撒嬌求助：「幫我一下嘛！」（用語氣詞 dong）：',
      answer: 'Bantu aku dong.',
      alternatives: ['Bantu aku dong', 'Tolong bantu aku dong', 'Bantu dong', 'Bantuin aku dong'],
      hint: '幫 = bantu，我（熟人）= aku，親切催促語氣詞 = dong。',
      why: '加上 dong 瞬間從生硬命令變成親切好朋友語氣！',
      level: 4
    },
    {
      unit: 'u7-2', nodes: ['listen', 'drill', 'boss'],
      id: 'ultra:s7:l:2', kind: 'talk', type: 'listen', skill: 'register',
      audio: 'Aduh, hari ini hujan terus jadi aku mager banget keluar, pesan makanan online aja deh.',
      prompt: '【S7 街頭速聽 · 流行縮寫】朋友為什麼提議叫外送（pesan online）？',
      options: ['因為一直下雨他超懶得出門（mager banget）', '因為餐廳今天公休', '因為他剛買了新機車'],
      answer: '因為一直下雨他超懶得出門（mager banget）',
      hint: 'mager = malas gerak（懶得動），banget = 超級，aja = saja。',
      why: '結合因果骨架 jadi + 流行口語 mager banget，完全聽懂印尼年輕人日常聊天！',
      level: 4
    },
    {
      unit: 'u7-2', nodes: ['drill', 'boss'],
      id: 'ultra:s7:r:1', kind: 'drill', type: 'read', skill: 'reading',
      passage: 'WA Chat: "Sori bgt telat bales, tadi rapat panjang. Gpp kan kalau kita ketemu jam 7 aja? Aku otw bentar lagi!"',
      contextZh: 'WhatsApp 聊天：「超抱歉晚回，剛剛開長會。我們改 7 點見沒關係吧？我待會就出發在路上了！」',
      audio: 'Maaf banget telat balas, tadi rapat panjang. Nggak apa-apa kan kalau kita ketemu jam tujuh saja?',
      prompt: '【真實 WA 短訊閱讀】對方傳來的「bgt / gpp / otw」代表什麼？你們改約幾點？',
      options: ['非常 / 沒關係 / 在路上；改約 7 點見', '明天 / 太貴 / 取消；改約 9 點見', '謝謝 / 好吃 / 到家；已經結束'],
      answer: '非常 / 沒關係 / 在路上；改約 7 點見',
      hint: 'bgt = banget，gpp = nggak apa-apa，otw = on the way。',
      why: '和印尼同事、朋友傳 WhatsApp 每天都會看到這三個高頻縮寫！',
      level: 4
    },
    {
      unit: 'u7-3', nodes: ['listen', 'drill', 'boss'],
      id: 'ultra:s7:l:3', kind: 'talk', type: 'listen', skill: 'register',
      audio: 'Gimana menurutmu soal rencana itu? Kalau aku sih setuju banget.',
      prompt: '【S7 雙語體聽辨 · Baku↔Santai】這句輕鬆口語對應的標準意思是什麼？',
      options: ['你對那個計畫怎麼看？如果是我的話非常同意。', '我不喜歡那個計畫所以想退出。', '請問這個計畫要花多少錢？'],
      answer: '你對那個計畫怎麼看？如果是我的話非常同意。',
      hint: 'gimana = bagaimana，soal = tentang（關於），setuju banget = 非常同意。',
      why: '訓練大腦在 0.5 秒內把口語 gimana / soal / banget 無痛映射回標準語意！',
      level: 4
    },
    {
      unit: 'u7-3', nodes: ['build', 'drill', 'boss'],
      id: 'ultra:s7:o:2', kind: 'talk', type: 'recall', skill: 'output',
      starter: 'Menurut saya, ...',
      audio: 'Menurut saya, ide ini bagus.',
      prompt: '【黃金起手式主動輸出】在會議中表達觀點：「依我看，這個點子很好。」',
      answer: 'Menurut saya, ide ini bagus.',
      alternatives: ['Menurut saya ide ini bagus', 'Menurut saya ini ide yang bagus', 'Menurut saya, ini ide yang bagus.', 'Menurutku ide ini bagus', 'Saya pikir ide ini bagus'],
      hint: '依我看 = Menurut saya，這個點子 = ide ini（D-M 詞序！），很好 = bagus。',
      why: '練熟黃金起手式 Menurut saya，開會發言永不冷場！',
      level: 4
    }
  ],

  s8: [
    // FIX 0-LISTENING GAP IN S8 + CULTURAL READING & RECALL!
    {
      unit: 'u8-1', nodes: ['listen', 'drill', 'boss'],
      id: 'ultra:s8:l:1', kind: 'talk', type: 'listen', skill: 'listening',
      audio: 'Seperti ilmu padi, kian berisi kian merunduk.',
      prompt: '【S8 文化聽辨】這句印尼國寶級格言用「飽滿低垂的稻穗」比喻哪種品格？',
      options: ['越有學識與成就，為人越謙虛低調', '賺越多錢就越要大方請客', '做事應該越快越好不要猶豫'],
      answer: '越有學識與成就，為人越謙虛低調',
      hint: 'ilmu padi = 稻穗哲學；berisi = 飽滿；merunduk = 低頭彎腰。',
      why: '無論在演講、新聞還是社群迷因（Tetap Ilmu Padi 🌾）都極常聽到！',
      level: 4
    },
    {
      unit: 'u8-1', nodes: ['drill', 'boss'],
      id: 'ultra:s8:r:1', kind: 'drill', type: 'read', skill: 'reading',
      passage: 'Dalam belajar bahasa baru, hasilnya tidak muncul dalam satu malam. Seperti pepatah, sedikit demi sedikit lama-lama menjadi bukit.',
      contextZh: '學習新語言的成果不會一夜出現。正如俗諺所說，一點一滴累積，久而久之便成為山丘（積沙成塔）。',
      audio: 'Dalam belajar bahasa baru, hasilnya tidak muncul dalam satu malam. Sedikit demi sedikit lama-lama menjadi bukit.',
      prompt: '【高階短文閱讀】文中引用的諺語「sedikit demi sedikit lama-lama menjadi bukit」想傳達什麼？',
      options: ['每天一點一滴持續累積，終將成大山（積少成多）', '爬山比學語言還困難', '必須一口氣背完一萬個字才有用'],
      answer: '每天一點一滴持續累積，終將成大山（積少成多）',
      hint: 'sedikit = 一點點，lama-lama = 久而久之，bukit = 山丘。',
      why: '與 Ultralearning「間隔重複＋長期低成本維護」理念完美呼應！',
      level: 4
    },
    {
      unit: 'u8-2', nodes: ['listen', 'drill', 'boss'],
      id: 'ultra:s8:l:2', kind: 'talk', type: 'listen', skill: 'listening',
      audio: 'Sambil menyelam minum air, belajar sambil mendengarkan cerita jauh lebih efisien.',
      prompt: '【S8 聽力補完 · 俗諺實戰應用】聽講者如何運用俗諺，他的核心建議是？',
      options: ['一舉兩得：一邊聽故事一邊學語言效率高得多', '不要一邊潛水一邊講話很危險', '學語言時絕對不能喝水'],
      answer: '一舉兩得：一邊聽故事一邊學語言效率高得多',
      hint: 'Sambil menyelam minum air = 一舉兩得；efisien = 有效率。',
      why: '聽懂母語者在現代演講與文章裡活用成語的語氣與上下文！',
      level: 4
    },
    {
      unit: 'u8-3', nodes: ['listen', 'drill', 'boss'],
      id: 'ultra:s8:l:3', kind: 'talk', type: 'listen', skill: 'listening',
      audio: 'Di Indonesia kita menjunjung semangat gotong royong: berat sama dipikul, ringan sama dijinjing.',
      prompt: '【S8 文化聽辨】講者提到的「Gotong Royong」精神代表什麼？',
      options: ['守望相助、同甘共苦的互助共榮文化', '個人主義與激烈競爭', '準時下班絕不加班的規定'],
      answer: '守望相助、同甘共苦的互助共榮文化',
      hint: 'berat sama dipikul（重物同扛），ringan sama dijinjing（輕物同提）。',
      why: '理解 Gotong Royong，就讀懂了印尼人際互動與職場協作的核心價值！',
      level: 4
    },
    {
      unit: 'u8-3', nodes: ['build', 'drill', 'boss'],
      id: 'ultra:s8:o:1', kind: 'talk', type: 'recall', skill: 'output',
      starter: 'Sedikit demi sedikit ...',
      audio: 'Sedikit demi sedikit lama-lama menjadi bukit.',
      prompt: '【C1–C2 主動輸出】請憑記憶輸入或說出印尼最經典的「積少成多」前半句或全句：',
      answer: 'Sedikit demi sedikit lama-lama menjadi bukit.',
      alternatives: ['Sedikit demi sedikit lama-lama menjadi bukit', 'Sedikit demi sedikit, lama-lama menjadi bukit.', 'Sedikit demi sedikit'],
      hint: '一點又一點 = Sedikit demi sedikit，久了變山丘 = lama-lama menjadi bukit。',
      why: '把這句變成你自己的座右銘，跟印尼朋友聊學習時說出來會驚豔全場！',
      level: 4
    }
  ]
};

// Enrich all 8 section files cleanly & idempotently
let totalItems = 0;
let totalListen = 0;
let totalRead = 0;
let totalRecall = 0;

for (const secId of ['s1', 's2', 's3', 's4', 's5', 's6', 's7', 's8']) {
  const fp = path.join(courseDir, `${secId}.json`);
  const secData = JSON.parse(fs.readFileSync(fp, 'utf8'));

  // 1. Clean any prior ultra: items so script is 100% idempotent
  for (const k of Object.keys(secData.items)) {
    if (k.startsWith('ultra:')) delete secData.items[k];
  }
  for (const u of Object.values(secData.units)) {
    for (const [nid, pool] of Object.entries(u.nodes)) {
      u.nodes[nid] = pool.filter(id => !id.startsWith('ultra:'));
    }
  }

  // 2. Ensure all existing items carry an accurate bottleneck skill tag
  for (const item of Object.values(secData.items)) {
    item.skill = inferSkill(secId, item);
  }

  // 3. Inject high-directness Ultralearning items into section & unit node pools
  for (const spec of ULTRA_ITEMS[secId] || []) {
    const { unit, nodes, ...itemBody } = spec;
    secData.items[itemBody.id] = itemBody;
    const uObj = secData.units[unit];
    if (uObj) {
      for (const nk of nodes) {
        const nodeId = `${unit}:${nk}`;
        if (uObj.nodes[nodeId] && !uObj.nodes[nodeId].includes(itemBody.id)) {
          // Place high-value items near front of pool so learners experience them reliably!
          uObj.nodes[nodeId].unshift(itemBody.id);
        }
      }
    }
  }

  // 4. Add concise Ultralearning tips to unit guides (idempotently)
  for (const [uid, uObj] of Object.entries(secData.units)) {
    if (uObj.guide && !uObj.guide.content.includes('【超速學習秘訣】')) {
      const tipBySec = {
        s1: '【超速學習秘訣】先鎖定 50 功能骨架詞（mau, belum, tidak, tapi, karena, kalau）並大聲朗讀 2 遍，立刻能造出真實長句！',
        s2: '【超速學習秘訣】分清 kita/kami、用 setengah X = X-0.5 建立時間反射，搭配主動開口輸出取代死背！',
        s3: '【超速學習秘訣】直接用真實點餐與 Gojek 短訊練「閱讀抓骨架＋盲聽反應」，卡住立刻做 5 分鐘單點鑽研！',
        s4: '【超速學習秘訣】掃讀 QRIS 促銷牌與咖啡館對話，對照標準書面 (Baku) 與街頭口語 (Santai)！',
        s5: '【超速學習秘訣】同時鍛鍊「聽覺辨識 meN-/ber-」與「閱讀秒剝字根」，別只做靜默選擇題！',
        s6: '【超速學習秘訣】新聞與廣播超高頻使用 di- 被動與 peN-/ke-an 名詞化，用「剝詞綴抓字根」閱讀速度翻倍！',
        s7: '【超速學習秘訣】盲聽雅加達自然語速，建立 gimana/nggak/udah/soalnya 的 0.5 秒口語對映直覺！',
        s8: '【超速學習秘訣】把文化俗諺當成完整「高階語塊」與閱讀畫面記憶，並套入費曼白話自我解釋！'
      };
      uObj.guide.content = `${uObj.guide.content}\n\n${tipBySec[secId]}`;
    }
  }

  fs.writeFileSync(fp, JSON.stringify(secData, null, 2), 'utf8');

  const items = Object.values(secData.items);
  totalItems += items.length;
  totalListen += items.filter(i => i.type === 'listen').length;
  totalRead += items.filter(i => i.type === 'read').length;
  totalRecall += items.filter(i => i.type === 'recall' || i.type === 'input').length;
  console.log(`✅ ${secId}.json enriched: ${items.length} items (listen:${items.filter(i=>i.type==='listen').length}, read:${items.filter(i=>i.type==='read').length}, recall/input:${items.filter(i=>i.type==='recall'||i.type==='input').length})`);
}

// =========================================================================
// Expand stories.json & index.json from 5 to 8 rich Listening + Parallel Reading Stories
// =========================================================================
const storiesPath = path.join(courseDir, 'stories.json');
const storiesData = JSON.parse(fs.readFileSync(storiesPath, 'utf8'));

storiesData.stories['story-06'] = {
  id: 'story-06',
  title: '平行閱讀實戰：雅加達混亂的早晨（防查字典猜詞）',
  icon: '🚌',
  steps: [
    {
      id: 'st6-1',
      type: 'read',
      kind: 'drill',
      skill: 'reading',
      passage: 'Pagi ini saya bangun kesiangan. Saya melihat ponsel, ternyata sudah jam setengah delapan! Rapat saya mulai jam setengah sembilan, jadi saya langsung lari keluar rumah.',
      contextZh: '今天早上我睡過頭了。看手機已經七點半，八點半就要開會，所以我直接衝出門。',
      audio: 'Pagi ini saya bangun kesiangan. Saya melihat ponsel, ternyata sudah jam setengah delapan! Rapat saya mulai jam setengah sembilan, jadi saya langsung lari keluar rumah.',
      prompt: '【防查字典猜詞】主角看手機時已經幾點？會議幾點開始？',
      options: ['現在 7:30，會議 8:30 開始', '現在 8:30，會議 9:30 開始', '現在 7:00，會議中午 12:00'],
      answer: '現在 7:30，會議 8:30 開始',
      hint: 'setengah delapan = 7:30；setengah sembilan = 8:30。',
      why: '把時間規則放在緊張的早晨故事畫面中，記憶比單獨背規則牢靠十倍！'
    },
    {
      id: 'st6-2',
      type: 'read',
      kind: 'drill',
      skill: 'reading',
      passage: 'Di dalam MRT, seorang ibu di sebelah saya berbisik pelan, "Mbak, sweternya terbalik ya." Wajah saya langsung memerah, tetapi saya tetap tersenyum dan mengucapkan terima kasih.',
      contextZh: '在 MRT 車廂裡，旁邊一位阿姨輕聲提醒：「妹子，妳毛衣穿反囉。」我臉瞬間紅了，但還是笑著道謝。',
      audio: 'Di dalam MRT, seorang ibu di sebelah saya berbisik pelan, Mbak, sweternya terbalik ya.',
      prompt: '【語境猜詞】阿姨輕聲提醒主角「sweternya terbalik」，發生了什麼糗事？',
      options: ['毛衣穿反了', '毛衣掉在月台上', '忘記刷卡進站'],
      answer: '毛衣穿反了',
      hint: 'ter-（狀態）+ balik（反面）→ terbalik（穿反/顛倒）。',
      why: '就像《BJ 單身日記》平行閱讀法，強烈的窘迫畫面讓 terbalik 0.5 秒永久刻進大腦！'
    },
    {
      id: 'st6-3',
      type: 'recall',
      kind: 'talk',
      skill: 'output',
      starter: 'Untungnya saya ...',
      audio: 'Terima kasih banyak, Bu!',
      prompt: '【主動輸出回應】主角笑著向好心阿姨誠摯道謝，請直接說出或輸入：「非常謝謝您，阿姨！」',
      answer: 'Terima kasih banyak, Bu!',
      alternatives: ['Terima kasih banyak, Bu', 'Terima kasih banyak Bu', 'Terima kasih Bu', 'Makasih banyak ya Bu', 'Terima kasih banyak'],
      hint: '非常謝謝 = Terima kasih banyak，對年長女性尊稱 = Bu / Ibu。',
      why: '完成閱讀理解後立刻接上主動口語輸出，打通輸入到輸出的最後一哩路！'
    }
  ]
};

storiesData.stories['story-07'] = {
  id: 'story-07',
  title: '新聞 3+ 高頻速讀：雅加達 MRT 數位升級',
  icon: '📰',
  steps: [
    {
      id: 'st7-1',
      type: 'read',
      kind: 'drill',
      skill: 'reading',
      passage: 'Jumlah penumpang MRT Jakarta terus meningkat karena warga memilih transportasi umum untuk menghindari kemacetan. Di setiap stasiun, layanan pembayaran QRIS mempercepat antrean penumpang.',
      contextZh: '雅加達 MRT 乘客數持續增加，因市民選擇大眾運輸避開塞車。各站的 QRIS 付款服務加速了乘客排隊。',
      audio: 'Jumlah penumpang MRT Jakarta terus meningkat karena warga memilih transportasi umum untuk menghindari kemacetan.',
      prompt: '【新聞高頻詞解碼】重複出現的「penumpang」與「pembayaran」剝除詞綴後是什麼意思？',
      options: ['乘客（tumpang）；付款（bayar）', '司機；食物', '建築；門票'],
      answer: '乘客（tumpang）；付款（bayar）',
      hint: 'peN- 表人（penumpang），peN-...-an 表動作名詞（pembayaran）。',
      why: '新聞報導只抓 3+ 次核心詞與詞綴結構，不必查冷僻生詞也能讀懂大意！'
    },
    {
      id: 'st7-2',
      type: 'listen',
      kind: 'talk',
      skill: 'listening',
      audio: 'Penumpang dapat menggunakan kartu elektronik atau pembayaran QRIS di pintu masuk stasiun.',
      prompt: '【車站廣播盲聽】在車站入口可以使用哪兩種付款方式？',
      options: ['電子票卡或 QRIS 掃碼付款', '只能用美金現金', '必須先打電話預約'],
      answer: '電子票卡或 QRIS 掃碼付款',
      hint: 'kartu elektronik = 電子卡，atau = 或者，pembayaran QRIS = QRIS 付款。',
      why: '把新聞閱讀轉換為實際車站廣播聽力，讀聽雙向強化！'
    },
    {
      id: 'st7-3',
      type: 'recall',
      kind: 'talk',
      skill: 'output',
      starter: 'Permisi, stasiun MRT ...?',
      audio: 'Permisi, stasiun MRT di mana ya?',
      prompt: '【主動輸出提問】你想找捷運站，不看詞庫直接問路人：「不好意思，請問 MRT 車站在哪裡？」',
      answer: 'Permisi, stasiun MRT di mana ya?',
      alternatives: ['Permisi, stasiun MRT di mana ya', 'Permisi, stasiun MRT di mana', 'Permisi stasiun MRT di mana', 'Di mana stasiun MRT', 'Stasiun MRT di mana'],
      hint: '不好意思 = Permisi，在哪裡 = di mana（分寫）。',
      why: '讀完新聞立刻能開口問路，達成最高直接性遷移！'
    }
  ]
};

storiesData.stories['story-08'] = {
  id: 'story-08',
  title: '旅遊突發溝通修復：搭錯往萬隆的火車',
  icon: '🚆',
  steps: [
    {
      id: 'st8-1',
      type: 'listen',
      kind: 'talk',
      skill: 'listening',
      audio: 'Bukan, kereta ini ke Banten. Kereta ke Bandung ada di peron empat, berangkat sepuluh menit lagi!',
      prompt: '【緊急盲聽】站務員急著提醒你什麼關鍵資訊？',
      options: ['這班去萬丹不是萬隆！去萬隆的車在四號月台，十分鐘後開', '這班就是去萬隆的，安心坐著', '去萬隆的車今天全部停駛'],
      answer: '這班去萬丹不是萬隆！去萬隆的車在四號月台，十分鐘後開',
      hint: 'Bukan = 不是，peron empat = 四號月台，sepuluh menit lagi = 再十分鐘。',
      why: '真實旅遊突發狀況最考驗聽力抓關鍵字的能力！'
    },
    {
      id: 'st8-2',
      type: 'recall',
      kind: 'talk',
      skill: 'output',
      starter: 'Maaf, bisa diulangi ...?',
      audio: 'Maaf, bisa diulangi lebih pelan?',
      prompt: '【救命溝通修復盲打／開口】站務員說太快沒聽清，請禮貌地說：「抱歉，可以慢一點再說一次嗎？」',
      answer: 'Maaf, bisa diulangi lebih pelan?',
      alternatives: ['Maaf, bisa diulangi lebih pelan', 'Bisa diulangi lebih pelan', 'Bisa diulangi lebih pelan?', 'Maaf Pak, bisa diulangi lebih pelan', 'Tolong diulangi lebih pelan'],
      hint: '被重複 = diulangi，更慢一點 = lebih pelan。',
      why: '這是出國實戰最值錢的一句「溝通修復語塊」，請務必背成反射動作！'
    },
    {
      id: 'st8-3',
      type: 'read',
      kind: 'drill',
      skill: 'reading',
      passage: 'Petugas menunjuk arah, "Lurus saja lewat jembatan ini, lalu belok kanan, peron empat ada di sana." Akhirnya saya berhasil naik kereta tepat waktu.',
      contextZh: '站務員指著方向說：「直走過這座橋，然後右轉，四號月台就在那裡。」最後我終於準時搭上火車。',
      audio: 'Lurus saja lewat jembatan ini, lalu belok kanan, peron empat ada di sana.',
      prompt: '【閱讀結尾確認】過橋之後要往哪邊轉？最後有趕上火車嗎？',
      options: ['右轉（belok kanan），而且成功準時搭上車（berhasil tepat waktu）', '左轉，但還是遲到錯過火車', '原地等待接駁車'],
      answer: '右轉（belok kanan），而且成功準時搭上車（berhasil tepat waktu）',
      hint: 'belok kanan = 右轉；berhasil = 成功；tepat waktu = 準時。',
      why: '用完整情節串起方位詞、ber- 動詞與時間表達！'
    }
  ]
};

fs.writeFileSync(storiesPath, JSON.stringify(storiesData, null, 2), 'utf8');

// Update index.json stories manifest & version
const indexPath = path.join(courseDir, 'index.json');
const indexData = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
indexData.version = '2026-12-08.indo.v3-ultra';

const extraManifestStories = [
  { id: 'story-06', title: '平行閱讀實戰：雅加達混亂的早晨', icon: '🚌', level: 'A1–A2 · 平行閱讀', section: 's2' },
  { id: 'story-07', title: '新聞 3+ 高頻速讀：雅加達 MRT 數位升級', icon: '📰', level: 'A2–B1 · 新聞閱讀', section: 's5' },
  { id: 'story-08', title: '旅遊突發溝通修復：搭錯往萬隆的火車', icon: '🚆', level: 'A2 · 聽說讀整合', section: 's3' }
];
const existingStoryIds = new Set(indexData.stories.map(s => s.id));
for (const st of extraManifestStories) {
  if (!existingStoryIds.has(st.id)) indexData.stories.push(st);
}
fs.writeFileSync(indexPath, JSON.stringify(indexData, null, 2), 'utf8');

console.log(`\n🎉 Indo Quest Ultralearning Enrichment Complete!`);
console.log(`   Total Stage Items: ${totalItems} (Listen: ${totalListen}, Parallel Read: ${totalRead}, Active Recall/Input: ${totalRecall})`);
console.log(`   Total Stories: ${indexData.stories.length}`);
