#!/usr/bin/env node
/**
 * enrich_lexicon_ultra.mjs
 * Adds essential high-frequency Indonesian skeleton words, colloquial Santai variants,
 * core verbs, Golden Starter chunks, and news/reading vocabulary to indo-lexicon.json.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const lexPath = path.resolve(__dirname, '..', 'indo-lexicon.json');
const lex = JSON.parse(fs.readFileSync(lexPath, 'utf8'));

const EXTRA_WORDS = {
  bakal: '將會 / 打算 (口語 = akan)|副',
  menuju: '前往 / 朝向|動',
  ntar: '等一下 / 稍後 (口語 = nanti)|副',
  soalnya: '因為 / 問題在於 (口語 = karena)|連',
  kalo: '如果 / 要是 (口語 = kalau)|連',
  ketika: '當……的時候 (書面 = waktu)|連',
  tempat: '地方 / 地點 / 場所|名',
  biar: '為了 / 讓 (口語 = supaya)|連',
  soal: '關於 / 問題 (口語 = tentang)|介',
  cara: '方法 / 方式|名',
  ngerti: '明白 / 懂 (口語 = mengerti)|動',
  turis: '觀光客 / 遊客|名',
  dateng: '來 / 到達 (口語 = datang)|動',
  memiliki: '擁有 / 具有 (正式 = punya)|動',
  mengetahui: '知道 / 了解 (正式 = tahu)|動',
  pikir: '想 / 認為 / 思考|動',
  mikir: '想 / 思考 (口語 = berpikir)|動',
  berpikir: '思考 / 認為|動',
  memberi: '給 / 贈予|動',
  memberikan: '給予 / 提供|動',
  pake: '使用 / 穿戴 (口語 = pakai)|動',
  liat: '看 / 瞧見 (口語 = lihat)|動',
  ngerasa: '感覺 / 覺得 (口語 = merasa)|動',
  taro: '放 / 放置 (口語 = taruh)|動',
  meletakkan: '放置 / 擺放 (正式 = taruh)|動',
  menurut: '根據 / 依……看|介',
  menurutku: '依我看 / 我覺得 (口語)|片',
  kayaknya: '好像 / 感覺似乎 (口語)|副',
  maksud: '意思 / 意圖|名',
  maksudku: '我的意思是 (口語)|片',
  maksudnya: '意思是 / 它的意思|名',
  yakin: '確定 / 有把握 / 相信|形',
  sebenernya: '其實 / 實際上 (口語 = sebenarnya)|副',
  untungnya: '幸好 / 還好|副',
  sepakat: '達成共識 / 同意|動',
  demikian: '如此 / 這樣|副',
  meski: '雖然 / 儘管 (= meskipun)|連',
  begitu: '那樣 / 如此|副',
  intinya: '總之 / 核心重點是|副',
  kacau: '混亂 / 一團糟|形',
  telepon: '電話 / 打電話|名',
  jumlah: '數量 / 總額|名',
  penumpang: '乘客 / 旅客|名',
  meningkat: '上升 / 成長 / 增加|動',
  layanan: '服務|名',
  digital: '數位的|形',
  diperluas: '被擴大 / 被擴張|動',
  semakin: '愈來愈|副',
  musim: '季節|名',
  kedai: '小店 / 咖啡館|名',
  lokal: '在地的 / 當地的|形',
  wisatawan: '觀光客 / 旅客|名',
  sampah: '垃圾|名',
  sekolah: '學校|名',
  ide: '點子 / 主意|名',
  banyak: '很多 / 許多|形',
  cuaca: '天氣|名',
  terpisah: '分開的 / 分離的|形',
  beresin: '整理好 / 搞定完成 (口語)|動',
  sedikit: '一點點 / 少量|副',
  dikit: '一點點 (口語 = sedikit)|副',
  sandi: '密碼 / 暗號 (kata sandi)|名',
  ngobrolin: '聊關於……的事 (口語)|動',
  ruang: '房間 / 空間|名',
  ngapain: '做什麼 (口語 = melakukan apa)|動',
  bentar: '等一下 / 片刻 (口語 = sebentar)|副',
  ketemu: '見面 / 找到 (口語 = bertemu)|動',
  lagu: '歌曲|名',
  kena: '碰到 / 遇上 / 中了|動',
  acara: '活動 / 節目|名',
  konser: '演唱會 / 音樂會|名',
  lancar: '流暢 / 順利|形',
  imbuhan: '詞綴 (前綴/後綴/環綴)|名',
  awal: '初期 / 早 / 開頭|名',
  pukul: '點鐘 (正式時刻) / 敲打|名',
  promo: '促銷 / 優惠活動|名',
  panggang: '烤 / 烘烤 (roti panggang 烤土司)|動',
  berlaku: '有效 / 適用|動',
  wilayah: '區域 / 地區|名',
  diperkirakan: '預估 / 預計|動',
  mengalami: '經歷 / 遭遇|動',
  disertai: '伴隨著 / 附帶|動',
  kencang: '強勁的 / 快速的 (angin kencang 強風)|形',
  sweter: '毛衣|名',
  gerbong: '車廂 (列車)|名',
  peron: '月台 (車站)|名',
  antrean: '排隊隊伍|名',
  satpam: '警衛 / 保全|名',
  colokan: '插座 (口語 = stopkontak)|名',
  stopkontak: '插座 (標準語)|名',
  terbalik: '顛倒 / 穿反了|形',
  kesiangan: '睡過頭 / 太晚起床|動',
  menyadari: '意識到 / 察覺|動',
  pembayaran: '付款 / 支付|名',
  pengunjung: '訪客 / 顧客|名',
  pedagang: '攤商 / 商家|名',
  pembeli: '買家 / 顧客|名',
  berhasil: '成功 / 達成|動',
  petugas: '工作人員 / 站務員|名',
  pengumuman: '廣播 / 公告|名',
  pemandangan: '風景 / 景色|名',
  penjelasan: '解釋 / 說明|名',
  berdiskusi: '討論|動',
  menyelesaikan: '完成 / 解決|動',
  menunjukkan: '展示 / 出示|動',
  memastikan: '確認 / 確保|動',
  keberhasilan: '成功 (抽象名詞)|名',
  ketidaknyamanan: '不便之處 / 不舒適|名',
  perjalanan: '旅程 / 行程|名',
  penulis: '作者 / 作家|名',
  pembaca: '讀者|名',
  tulisan: '文字 / 作品|名'
};

const EXTRA_PHRASES = {
  'menurut saya': '依我看 / 我覺得',
  'setahu saya': '據我所知',
  'yang penting': '重要的是',
  'maksud saya': '我的意思是',
  'kalau tidak salah': '如果我沒記錯的話',
  'oleh karena itu': '因此 / 所以',
  'selain itu': '除此之外',
  'meskipun demikian': '儘管如此',
  'dengan kata lain': '換句話說',
  'pada akhirnya': '最終 / 最後',
  'bisa diulangi': '可以再說一次嗎',
  'sedikit pedas': '微辣',
  'bayar terpisah': '分開結帳',
  'bangun kesiangan': '睡過頭',
  'salah dengar': '聽錯了',
  'salah paham': '誤會',
  'kata sandi': '密碼',
  'kedai kopi': '咖啡店',
  'musim hujan': '雨季',
  'sampah plastik': '塑膠垃圾',
  'tepat waktu': '準時'
};

let addedW = 0;
for (const [k, v] of Object.entries(EXTRA_WORDS)) {
  if (!lex.w[k]) { lex.w[k] = v; addedW++; }
}
let addedP = 0;
for (const [k, v] of Object.entries(EXTRA_PHRASES)) {
  if (!lex.p[k]) { lex.p[k] = v; addedP++; }
}

fs.writeFileSync(lexPath, JSON.stringify(lex), 'utf8');
const sizeKB = (fs.statSync(lexPath).size / 1024).toFixed(1);
console.log(`✅ Enriched indo-lexicon.json (+${addedW} words, +${addedP} phrases) -> total ${Object.keys(lex.w).length} words, ${Object.keys(lex.p).length} phrases, ${sizeKB} KB`);
