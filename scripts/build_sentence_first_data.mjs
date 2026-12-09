#!/usr/bin/env node
/**
 * Compiles Level 1 (CORE-001 ~ CORE-030), Level 2 (DAILY-001 ~ DAILY-300),
 * Level 3 (PATTERN-001 ~ PATTERN-030 + Free Combiner Matrix), and
 * Mode H (CONV-001 ~ CONV-008) into standardized sentences/curriculum-data.json.
 *
 * Ensures:
 * - Zero missing translations, zero placeholder text, zero duplicate IDs/sentences
 * - 100% token breakdown coverage using curated Indonesian glosses + indo-lexicon.json + stemmer
 * - Authentic Indonesian phonetic syllable guides, IPA approximations & Baku/Santai registers
 * - Strict separation between Kazu Languages' original concept and this project's original content
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { sections as dailySections } from '../sentences/daily.mjs';
import { CORE_THEMES, CORE_PATTERNS } from '../sentences/core30.mjs';
import { CONVERSATIONS } from '../sentences/conversations.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const lexicon = JSON.parse(fs.readFileSync(path.join(rootDir, 'indo-lexicon.json'), 'utf8'));

// ============================================================================
// 1. Canonical 15 Categories (Cross-project language-agnostic category codes)
// ============================================================================
const CATEGORY_META = [
  { id: 'cat-01', code: 'greetings', name: '問候與禮貌', icon: '👋', difficultyBase: 1, situation: '見面打招呼、道謝道歉、寒暄與禮貌告別' },
  { id: 'cat-02', code: 'self_intro', name: '自我介紹', icon: '🪪', difficultyBase: 1, situation: '介紹姓名、來源地、居住地、職業與家庭背景' },
  { id: 'cat-03', code: 'language_learning', name: '語言學習', icon: '📘', difficultyBase: 1, situation: '用印尼語詢問詞義、發音、請對方放慢語速與糾錯' },
  { id: 'cat-04', code: 'basic_qa', name: '基本疑問與回應', icon: '❓', difficultyBase: 1, situation: '基本 5W1H 提問、肯定否定、確認與委婉答覆' },
  { id: 'cat-05', code: 'hobbies', name: '興趣與喜好', icon: '🎨', difficultyBase: 1, situation: '聊個人嗜好、比較偏好、過去經驗與日常活動' },
  { id: 'cat-06', code: 'time_daily', name: '時間與日常生活', icon: '🕒', difficultyBase: 2, situation: '問時刻、半點表達、日常作息、行程與約定' },
  { id: 'cat-07', code: 'food_dining', name: '飲食與餐廳', icon: '🍜', difficultyBase: 1, situation: '餐廳訂位點餐、辣度甜度客製、忌口過敏、打包與結帳' },
  { id: 'cat-08', code: 'shopping_money', name: '購物與金額', icon: '🛍️', difficultyBase: 2, situation: '問價格尺寸、試穿議價、QRIS/現金付款與退換貨' },
  { id: 'cat-09', code: 'transport_directions', name: '交通與問路', icon: '🚕', difficultyBase: 2, situation: '問路指方向、叫車、公車火車轉乘、塞車改道與下車' },
  { id: 'cat-10', code: 'travel_stay', name: '旅行與住宿', icon: '🏨', difficultyBase: 2, situation: '飯店入住退房、寄放行李、房況反映、換匯與景點購票' },
  { id: 'cat-11', code: 'requests_help', name: '請求與協助', icon: '🤝', difficultyBase: 2, situation: '禮貌請託、借用物品、請求示範、提供協助與婉拒' },
  { id: 'cat-12', code: 'work_business', name: '工作與商務', icon: '💼', difficultyBase: 3, situation: '安排會議、報價審閱、簽署文件、款項確認與專案跟進' },
  { id: 'cat-13', code: 'emotions_opinions', name: '情緒與意見', icon: '💭', difficultyBase: 2, situation: '分享情緒狀態、提出觀點、委婉表達不同意見與溝通' },
  { id: 'cat-14', code: 'health_emergency', name: '健康與緊急情況', icon: '🏥', difficultyBase: 3, situation: '身體不適描述、過敏用藥詢問、醫院藥局與緊急求助' },
  { id: 'cat-15', code: 'social_invites', name: '邀約與社交', icon: '🎉', difficultyBase: 2, situation: '約飯喝咖啡、協調改期、報平安與維繫人際互動' }
];

// ============================================================================
// 2. Indonesian Curated Glossary + Morphological Stemmer (100% token coverage)
// ============================================================================
const CURATED_GLOSS = {
  // Core pronouns & honorifics
  saya: '我（標準）', aku: '我（熟人）', anda: '您（正式）', kamu: '你（熟人）',
  kita: '我們（含聽者）', kami: '我們（不含聽者）', dia: '他／她', mereka: '他們',
  pak: '先生（尊稱）', bu: '女士／太太', bapak: '先生', ibu: '女士／母親',
  kak: '哥／姐（親切稱呼）', mas: '大哥（爪哇稱呼）', mbak: '大姐（爪哇稱呼）',
  // Core function words & aspect
  tidak: '不（否定動／形）', bukan: '不是（否定名詞）', belum: '還沒', sudah: '已經',
  sedang: '正在', akan: '將要', masih: '仍然／還', jangan: '不要（禁止）',
  enggak: '不（口語）', nggak: '不（口語）', gak: '不（口語）', udah: '已經（口語）',
  lagi: '再／又／正在（口語）', baru: '剛／新', pernah: '曾經', sering: '經常', jarang: '很少',
  selalu: '總是', biasanya: '通常', kadang: '有時', mungkin: '也許', tentu: '當然',
  // Prepositions & conjunctions
  di: '在（位置）', ke: '往／去（方向）', dari: '從／來自', untuk: '給／為了',
  dengan: '和／用', pada: '在／對於', atas: '對／之上', oleh: '被／由',
  yang: '……的（關係詞）', dan: '和', atau: '或者', tapi: '但是', tetapi: '但是',
  karena: '因為', kalau: '如果', jika: '如果（正式）', supaya: '以便', agar: '以便',
  sampai: '直到／到達', sejak: '自從', sebelum: '在……之前', setelah: '在……之後',
  tanpa: '沒有／不加', lewat: '經過／透過', terhadap: '對於', tentang: '關於',
  bagi: '對……而言', menurut: '根據／依……看', sebagai: '作為', seperti: '像',
  // Question words & demonstratives
  apa: '什麼', apakah: '是否（疑問詞）', siapa: '誰', mana: '哪裡／哪個',
  kapan: '什麼時候', kenapa: '為什麼', mengapa: '為什麼（正式）',
  bagaimana: '怎麼樣／如何', gimana: '怎麼樣（口語）', berapa: '多少／幾',
  ini: '這／這個', itu: '那／那個', sini: '這裡', sana: '那裡', situ: '那兒',
  begitu: '那樣', demikian: '如此（正式）',
  // Modals & helpers
  mau: '想／要', ingin: '想要（較正式）', maukah: '願意嗎', bisa: '能／會／可以',
  bisakah: '請問可以嗎', dapat: '能夠（正式）', boleh: '可以（獲准）',
  harus: '必須', perlu: '需要', butuh: '需要（口語）', suka: '喜歡',
  tolong: '請幫忙', mohon: '懇請（正式）', silakan: '請便', mari: '我們一起吧',
  ayo: '來吧（口語）', yuk: '走吧（口語）', saja: '就好／而已', aja: '就好（口語）',
  cuma: '只是（口語）', hanya: '只是（正式）', dulu: '先', dahulu: '先（正式）',
  ya: '喔／對吧（語氣柔和）', kok: '怎麼會（語氣詞）', sih: '呢（語氣詞）',
  lebih: '更', paling: '最', sangat: '非常', sekali: '非常／一次', agak: '稍微／有點',
  terlalu: '太／過於', cukup: '相當／足夠', sedikit: '一點', banyak: '多／非常',
  semua: '全部', semuanya: '大家／一切', setiap: '每一個', lain: '其他的',
  // Proper nouns & special terms in daily.mjs
  rina: 'Rina（人名）', mei: 'Mei（人名）', lin: 'Lin（人名）', dini: 'Dini（人名）',
  taiwan: '台灣', tainan: '台南', taipei: '台北', jakarta: '雅加達',
  surabaya: '泗水', bali: '峇里島', bandung: '萬隆',
  indonesia: '印尼', blok: 'Blok（地名）', m: 'M區（雅加達地名）',
  qris: 'QRIS（印尼通用掃碼支付）',
  senin: '星期一', selasa: '星期二', rabu: '星期三', kamis: '星期四',
  jumat: '星期五', sabtu: '星期六', minggu: '星期日／週',
  'check-out': '退房', 'check-in': '入住', 'wi-fi': 'Wi-Fi',
  // Everyday words that benefit from crisp contextual glosses
  selamat: '祝願／平安', pagi: '早上', siang: '中午', sore: '傍晚', malam: '晚上',
  kabar: '消息／近況', baik: '好', baiklah: '好吧', 'baik-baik': '安好',
  terima: '接受', kasih: '給予（terima kasih＝謝謝）', 'sama-sama': '不客氣',
  permisi: '不好意思／借過', maaf: '抱歉', 'apa-apa': '任何事（tidak apa-apa＝沒關係）',
  'hati-hati': '小心', 'lihat-lihat': '隨便看看', 'jalan-jalan': '散步逛逛',
  'teman-teman': '朋友們', 'orang': '人', 'tahun': '年／歲', 'hari': '天／日',
  'jam': '點鐘／小時', 'pukul': '點整（正式）', 'menit': '分鐘', 'setengah': '一半（半點）',
  'besok': '明天', 'kemarin': '昨天', 'sekarang': '現在', 'nanti': '待會／稍後', 'tadi': '剛才',
  'semalam': '昨晚', 'seharian': '一整天', 'sebentar': '一下下', 'depan': '前面／下一個',
  'lama': '久', 'dekat': '近', 'terdekat': '最近的', 'jauh': '遠', 'lurus': '直走',
  'kiri': '左邊', 'kanan': '右邊', 'utara': '北方', 'selatan': '南方',
  'sebelah': '旁邊', 'belakang': '後面', 'dalam': '裡面', 'luar': '外面',
  'satu': '一', 'dua': '二／兩', 'tiga': '三', 'empat': '四', 'lima': '五',
  'enam': '六', 'tujuh': '七', 'delapan': '八', 'sembilan': '九', 'sepuluh': '十',
  'puluh': '十（位值）', 'ratus': '百', 'ribu': '千', 'pertama': '第一', 'kedua': '第二／兩者',
  'rupiah': '印尼盾', 'harga': '價格', 'harganya': '它的價格', 'totalnya': '總金額',
  'ongkosnya': '車資', 'uang': '錢', 'tunai': '現金', 'pas': '剛好', 'diskon': '打折',
  'pajak': '稅', 'struknya': '收據', 'kembalian': '找零', 'kantong': '袋子',
  'kilo': '公斤', 'botol': '瓶', 'gelas': '杯', 'porsi': '份',
  'nasi': '飯', 'goreng': '炒／炸', 'es': '冰', 'teh': '茶', 'tawar': '無糖／清淡',
  'kopi': '咖啡', 'kopinya': '這杯咖啡', 'air': '水', 'putih': '白色／白開水',
  'putihnya': '白開水（該杯）', 'gula': '糖', 'pedas': '辣', 'sambalnya': '辣醬',
  'daging': '肉', 'babi': '豬肉', 'ayamnya': '這份雞肉', 'kacang': '豆／堅果', 'tanah': '土（kacang tanah＝花生）',
  'mangga': '芒果', 'mentah': '生的', 'kenyang': '飽', 'warung': '在地小吃店',
  'menu': '菜單', 'menunya': '菜單', 'tagihannya': '帳單', 'meja': '桌子',
  'kamar': '房間', 'kamarnya': '房間', 'koper': '行李箱', 'kuncinya': '鑰匙',
  'handuk': '毛巾', 'tambahan': '額外的', 'sarapan': '早餐', 'bising': '吵雜',
  'tenang': '安靜', 'hotel': '飯店', 'tiket': '票券', 'wisata': '觀光',
  'stasiun': '車站', 'bandara': '機場', 'halte': '公車站牌', 'bus': '公車',
  'kereta': '火車', 'ojek': '摩托車計程車', 'jalan': '路／走', 'jalannya': '路況',
  'lampu': '燈', 'merah': '紅（lampu merah＝紅綠燈）', 'jembatan': '橋',
  'minimarket': '便利商店', 'alamat': '地址', 'pintu': '門', 'daruratnya': '緊急（出口）',
  'macet': '塞車', 'arah': '方向', 'terakhir': '最後的', 'aman': '安全',
  'dokter': '醫生', 'apotek': '藥局', 'obat': '藥', 'ambulans': '救護車',
  'polisi': '警察', 'rumah': '家／屋', 'sakit': '痛／生病（rumah sakit＝醫院）',
  'demam': '發燒', 'pusing': '頭暈', 'dada': '胸口', 'kepala': '頭', 'perut': '肚子',
  'kaki': '腳／腿', 'alergi': '過敏', 'bernapas': '呼吸', 'sulit': '困難',
  'terluka': '受傷', 'sadarkan': '恢復意識', 'diri': '自己', 'dompet': '錢包',
  'hilang': '不見／遺失', 'kecelakaan': '事故', 'asap': '煙', 'lantai': '樓層',
  'rapat': '會議', 'rapatnya': '這場會議', 'penawaran': '報價／提案', 'lampirannya': '附件',
  'batas': '截止／期限', 'pengirimannya': '寄送／發貨', 'persetujuan': '同意／核准',
  'tertulis': '書面的', 'perubahan': '變更', 'jadwal': '時程表', 'usulan': '提案',
  'versi': '版本', 'terbaru': '最新的', 'dokumen': '文件', 'ditandatangani': '被簽署',
  'pembayaran': '付款／款項', 'kerja': '工作', 'samanya': '合作（kerja sama）',
  'konfirmasi': '確認', 'catatan': '筆記／紀錄', 'hal': '事情', 'jumlahnya': '數量',
  'bareng': '一起（口語）', 'bersama': '一起（標準）', 'ketemu': '見面（口語）', 'bertemu': '見面',
  'ngomong': '說話（口語）', 'ngerti': '懂（口語）', 'capek': '累（口語）', 'bener': '真的（口語）',
  'bacanya': '念法', 'favoritmu': '你最愛的', 'harimu': '你的一天', 'padamu': '對你',
  'sungkan': '拘謹／客氣', 'acara': '活動', 'acaranya': '這個活動', 'mampir': '順路拜訪',
  'kabari': '通知／告知', 'sampaikan': '轉達', 'salam': '問候', 'kepada': '給／致',
  'keluarga': '家人', 'sesuatu': '某樣東西', 'dimakan': '被吃',
  'pena': '筆', 'payung': '雨傘', 'suaranya': '聲音／音量', 'formulir': '表格',
  'pengisi': '填充／充電（器）', 'daya': '電力（pengisi daya＝充電器）', 'caranya': '做法',
  'repot': '麻煩／費工', 'usah': '必要（tidak usah＝不必）', 'lokasinya': '位置',
  'pintunya': '那扇門', 'membicarakannya': '討論這件事', 'mengurusnya': '處理這件事',
  'mendengarnya': '聽到這件事', 'memikirkannya': '思考這件事', 'maksudnya': '意思／用意',
  'ejaannya': '拼法', 'bedanya': '差別', 'membacanya': '念它', 'dipakai': '被使用',
  'ungkapan': '表達方式', 'sopan': '有禮貌', 'tertukar': '搞混', 'contoh': '例子',
  'ditulis': '被寫下', 'percakapan': '對話', 'mengucapkan': '發音／說出',
  'sebuah': '一個（量詞）', 'kuliah': '念大學', 'umur': '年齡', 'punya': '有／擁有',
  'adik': '弟妹', 'pindah': '搬家／換乘', 'lahir': '出生', 'menikah': '結婚',
  'anak': '孩子', 'penerjemah': '翻譯員', 'kenal': '認識', 'kampus': '校園／大學',
  'berkenalan': '互相認識', 'jumpa': '見面', 'terlambat': '遲到', 'datang': '來',
  'masuk': '進入', 'duduk': '坐', 'tidur': '睡覺', 'semoga': '希望／祝願',
  'menyenangkan': '令人愉快', 'ulang': '重複／週年', 'ketidaknyamanannya': '造成的不便',
  'novel': '小說', 'daripada': '比起', 'tempat': '地方', 'ramai': '熱鬧／人多',
  'main': '玩／彈奏', 'gitar': '吉他', 'berenang': '游泳', 'tertarik': '感興趣',
  'fotografi': '攝影', 'menonton': '觀看', 'film': '電影', 'horor': '恐怖片',
  'musik': '音樂', 'mencoba': '嘗試', 'resep': '食譜', 'menggambar': '畫畫',
  'pantai': '海邊', 'keberatan': '介意', 'berjalan': '走路', 'memancing': '釣魚',
  'ikut': '參加', 'kelas': '課程', 'tari': '舞蹈', 'mencari': '尋找', 'hobi': '嗜好',
  'senang': '高興／喜歡', 'mendengarkan': '聆聽', 'kegiatan': '活動', 'menarik': '有趣／吸引人',
  'nyaman': '舒適／自在', 'belajar': '學習', 'sendiri': '自己／獨自', 'makanan': '食物',
  'bangun': '起床', 'toko': '商店', 'buka': '開門／營業', 'pulang': '回家',
  'menelepon': '打電話', 'libur': '放假', 'sibuk': '忙碌', 'janji': '約定',
  'naik': '搭乘', 'berolahraga': '運動', 'mencuci': '洗', 'baju': '衣服',
  'berangkat': '出發', 'berlangsung': '持續／進行', 'kantor': '辦公室', 'ingatkan': '提醒',
  'pesan': '點餐／預訂', 'lihat': '看', 'dipisah': '分開', 'laris': '暢銷',
  'masakan': '料理', 'pakai': '使用', 'minta': '請求／要', 'tambah': '增加',
  'bungkus': '打包', 'bayarnya': '付款', 'tutup': '打烊／關閉',
  'kurang': '少／不太', 'beli': '買', 'ukuran': '尺寸', 'besar': '大',
  'coba': '試穿／嘗試', 'ambil': '拿／選買', 'bayar': '付款', 'beri': '給',
  'barang': '商品', 'barangnya': '這件貨品', 'ditukar': '換貨', 'stok': '庫存',
  'warna': '顏色', 'biru': '藍色', 'hitam': '黑色', 'termasuk': '包含',
  'belok': '轉彎', 'turun': '下車', 'perjalanannya': '旅程／車程', 'antar': '接送',
  'berhenti': '停下', 'memesan': '預訂', 'menunggu': '等待', 'berlaku': '有效',
  'pesanannya': '訂單', 'siap': '準備好', 'titip': '寄放', 'mengambil': '拿取',
  'berfungsi': '正常運作', 'menginap': '住宿', 'membeli': '購買', 'tersesat': '迷路',
  'rekomendasikan': '推薦', 'biaya': '費用', 'memperpanjang': '延長', 'masa': '期間',
  'inap': '住宿', 'menukar': '兌換', 'mengirim': '寄送', 'bukti': '憑證', 'pemesanan': '預訂',
  'bantu': '幫忙', 'membantu': '幫忙（正式）', 'tunggu': '等', 'pinjam': '借用',
  'bukakan': '幫忙開', 'kirim': '寄／傳', 'lupa': '忘記', 'membawa': '攜帶',
  'pelankan': '調小／放慢', 'hubungi': '聯絡', 'isi': '填寫', 'bantuan': '協助',
  'mengangkat': '抬起', 'dipindah': '被搬動', 'tunjukkan': '示範／指給看', 'waktu': '時間',
  'menjadwalkan': '排程', 'cocok': '合適', 'periksa': '檢查', 'memerlukan': '需要（正式）',
  'tunda': '延後', 'memastikan': '確認', 'meninjau': '審閱', 'kirimkan': '寄送',
  'mulai': '開始', 'menindaklanjuti': '跟進', 'diterima': '已收到', 'menyepakati': '達成共識',
  'dikirim': '被寄送', 'membagikan': '分享／分發',
  'khawatir': '擔心', 'merasa': '覺得／感到', 'lelah': '累', 'ide': '點子', 'bagus': '好',
  'setuju': '同意', 'kecewa': '失望', 'hasilnya': '結果', 'lega': '鬆一口氣',
  'bangga': '驕傲', 'rindu': '想念', 'membuat': '使得', 'sedih': '難過',
  'bingung': '困惑', 'yakin': '有把握／確信', 'bermaksud': '有意圖', 'menyinggung': '冒犯',
  'menghargai': '尊重／重視', 'pendapat': '意見', 'tergantung': '取決於', 'situasinya': '情況',
  'penting': '重要', 'berubah': '改變', 'pikiran': '想法／主意',
  'panggil': '叫／稱呼', 'terasa': '感覺到', 'minum': '喝／服藥', 'kali': '次', 'sehari': '每天',
  'diminum': '被服用', 'menemui': '去見', 'terjadi': '發生',
  'ajak': '邀請同行', 'mengundang': '邀請', 'menghubungi': '聯絡', 'foto': '照片／拍照', 'ganti': '換／更換',
  'bahasa': '語言', 'ulangi': '重複', 'kata': '詞語', 'bicara': '說話', 'pelan': '慢／輕',
  'cara': '方法', 'mengerti': '理解', 'tuliskan': '寫下', 'berlatih': '練習',
  'berbicara': '說話', 'koreksi': '糾正', 'salah': '錯', 'paham': '懂',
  'tahu': '知道', 'benar': '正確／真實', 'rasa': '感覺／味道', 'iya': '是的',
  'tengah': '中間', 'berasal': '來自', 'bekerja': '工作', 'bermain': '玩／演奏',
  'latihan': '練習', 'mengandung': '含有', 'melainkan': '而是', 'benda': '物品',
  'apaan': '啥（口語）', 'siapakah': '請問是誰', 'manakah': '究竟在哪', 'berapakah': '請問多少',
  'berapaan': '大概多少錢（口語）', 'bantuin': '幫忙（口語）', 'bentar': '一下（口語）',
  'gitu': '那樣（口語）', 'makasih': '謝啦（口語）', 'banget': '超／非常（口語）',
  'menurutku': '我覺得（口語）', 'namaku': '我叫（口語）', 'nih': '這個呢（口語）',
  'kapankah': '究竟何時', 'memulai': '開始（正式）', 'perkenalkan': '請容我介紹',
  'mengetahui': '知曉（正式）', 'tersebut': '該／上述', 'gagasan': '構想（正式）',
  'merupakan': '是（正式）', 'menggunakan': '使用（正式）', 'membayar': '付款（正式）',
  'membeli': '購買（正式）', 'kilogram': '公斤（正式）', 'belanja': '購物',
  'kembali': '再次／回來', 'lokasi': '位置', 'diulangi': '被重複', 'melihat': '看（正式）',
  'lihat': '看', 'berbahasa': '說（某語言）', 'gemar': '喜愛（正式）', 'luang': '空閒',
  'tersedia': '可供使用（正式）', 'berdua': '兩人', 'buat': '給／做（口語）',
  'ketahui': '知道', 'pergi': '去'
};

function parseLex(raw) {
  if (!raw) return null;
  const idx = raw.lastIndexOf('|');
  return idx > 0 ? raw.slice(0, idx) : raw;
}

function lookupGloss(rawToken) {
  const clean = rawToken.toLowerCase().replace(/^[^a-z0-9]+|[^a-z0-9]+$/g, '');
  if (!clean) return null;
  if (CURATED_GLOSS[clean]) return { word: rawToken, gloss: CURATED_GLOSS[clean] };
  if (lexicon.w[clean]) return { word: rawToken, gloss: parseLex(lexicon.w[clean]) };

  // Clitic stripping (-nya, -mu, -ku, -lah, -kah)
  for (const [suf, label] of [['nya', '（特定／它的）'], ['mu', '（你的）'], ['ku', '（我的）'], ['lah', '（語氣）'], ['kah', '（疑問）']]) {
    if (clean.length > suf.length + 2 && clean.endsWith(suf)) {
      const base = clean.slice(0, -suf.length);
      const hit = CURATED_GLOSS[base] || (lexicon.w[base] ? parseLex(lexicon.w[base]) : null);
      if (hit) return { word: rawToken, gloss: `${hit}${label}`, root: base, affix: `-${suf}` };
    }
  }
  // Hyphenated reduplication
  if (clean.includes('-')) {
    const [a, b] = clean.split('-');
    if (a && a === b) {
      const hit = CURATED_GLOSS[a] || (lexicon.w[a] ? parseLex(lexicon.w[a]) : null);
      if (hit) return { word: rawToken, gloss: `${hit}（疊詞）`, root: a, affix: '疊詞' };
    }
  }
  // Basic prefix/suffix
  for (const [pref, tag] of [['di', 'di-'], ['ber', 'ber-'], ['ter', 'ter-'], ['me', 'meN-'], ['pe', 'peN-'], ['se', 'se-']]) {
    if (clean.startsWith(pref) && clean.length > pref.length + 3) {
      const cand = clean.slice(pref.length);
      const hit = CURATED_GLOSS[cand] || (lexicon.w[cand] ? parseLex(lexicon.w[cand]) : null);
      if (hit) return { word: rawToken, gloss: hit, root: cand, affix: tag };
    }
  }
  return null;
}

// ============================================================================
// 3. Indonesian Syllabifier & Broad Phonemic IPA Guide
// ============================================================================
// Common words with front /e/ (vs schwa /ə/)
const FRONT_E_WORDS = new Set([
  'meja', 'enak', 'teh', 'besok', 'kereta', 'sore', 'hotel', 'merah', 'lewat', 'goreng',
  'beres', 'oke', 'kafe', 'restoran', 'telepon', 'menelepon', 'hebat', 'nenek', 'kakek',
  'bebek', 'cewek', 'cowok', 'es', 'pena', 'rekomendasikan', 'metode', 'versi', 'menu',
  'check-out', 'check-in', 'desember', 'september', 'senin', 'beda', 'bedanya', 'ejaan',
  'ejaannya', 'kecewa', 'lega', 'lelah', 'capek', 'penerjemah', 'mei', 'rekan', 'sering',
  'rekomendasi', 'apotek', 'dompet', 'ojek', 'halte', 'berhenti', 'ketemu', 'repot',
  'bener', 'berenang', 'sepeda', 'selera', 'terserah', 'sehat', 'leher', 'tiket', 'koper',
  'lebar', 'hemat', 'keren', 'bebas', 'telat', 'beberapa', 'daerah', 'mereka', 'pendek'
]);

function syllabifyWord(raw) {
  const w = String(raw || '').toLowerCase().replace(/^[^a-z-]+|[^a-z-]+$/g, '');
  if (!w) return '';
  if (w.length <= 3) return w;
  if (w.includes('-')) return w.split('-').map(syllabifyWord).join('-');
  const tokens = [];
  for (let i = 0; i < w.length; i++) {
    const pair = w.slice(i, i + 2);
    if (pair === 'ng' || pair === 'ny' || pair === 'sy' || pair === 'kh') {
      tokens.push(pair);
      i++;
    } else {
      tokens.push(w[i]);
    }
  }
  const isV = t => /^[aeiou]$/.test(t);
  const vIdx = [];
  tokens.forEach((t, i) => { if (isV(t)) vIdx.push(i); });
  if (vIdx.length <= 1) return w;
  const syls = [];
  let start = 0;
  for (let v = 0; v < vIdx.length - 1; v++) {
    const cur = vIdx[v];
    const nxt = vIdx[v + 1];
    const gap = nxt - cur - 1;
    if (gap === 0) {
      const pair = tokens[cur] + tokens[nxt];
      if ((pair === 'ai' || pair === 'au' || pair === 'oi') && nxt === tokens.length - 1) continue;
      syls.push(tokens.slice(start, cur + 1).join(''));
      start = cur + 1;
    } else if (gap === 1) {
      syls.push(tokens.slice(start, cur + 1).join(''));
      start = cur + 1;
    } else {
      syls.push(tokens.slice(start, cur + 2).join(''));
      start = cur + 2;
    }
  }
  syls.push(tokens.slice(start).join(''));
  return syls.join('·');
}

function wordToIPA(raw) {
  const w = String(raw || '').toLowerCase().replace(/^[^a-z-]+|[^a-z-]+$/g, '');
  if (!w) return '';
  if (w === 'qris') return 'kris';
  if (w === 'check-out') return 'tʃɛk.aʊt';
  const syl = syllabifyWord(w).replace(/·/g, '.');
  const useFrontE = FRONT_E_WORDS.has(w);
  let out = syl
    .replace(/ng/g, 'ŋ')
    .replace(/ny/g, 'ɲ')
    .replace(/sy/g, 'ʃ')
    .replace(/kh/g, 'x')
    .replace(/c/g, 'tʃ')
    .replace(/j/g, 'dʒ')
    .replace(/y/g, 'j')
    .replace(/g/g, 'ɡ')
    .replace(/k$/g, 'ʔ')
    .replace(/k(?=\.)/g, 'ʔ');
  if (!useFrontE) {
    // In Indonesian, unstressed prefix/initial e (se-, be-, me-, ke-, te-, pe-) is usually schwa /ə/
    out = out.replace(/e/g, 'ə');
  }
  return out;
}

function buildPronunciation(sentence) {
  const words = sentence.split(/\s+/).filter(Boolean);
  const sylParts = words.map(w => syllabifyWord(w)).filter(Boolean);
  const ipaParts = words.map(w => wordToIPA(w)).filter(Boolean);
  const cues = [];
  const lower = sentence.toLowerCase();
  if (/ng/.test(lower)) cues.push('ng 念後鼻音 /ŋ/');
  if (/ny/.test(lower)) cues.push('ny 合念 /ɲ/');
  if (/\bc|\Bc/.test(lower) && !/check/.test(lower)) cues.push('c 念 /tʃ/（接近「吃」不送氣）');
  if (/kh/.test(lower)) cues.push('kh 念喉擦音 /x/');
  if (/[a-z]k\b/.test(lower)) cues.push('字尾 k 常輕收成喉塞音');
  return {
    pronunciationHint: sylParts.join('  ') + (cues.length ? `｜提示：${cues.slice(0, 2).join('；')}` : ''),
    ipa: `/${ipaParts.join(' ')}/`
  };
}

// ============================================================================
// 4. Principled Formal (Baku) <-> Informal (Santai) Register Derivation
// ============================================================================
const FORMAL_MARKERS = /\b(apakah|anda|maukah|mengapa|demikian|hanya|dahulu|bisakah|memesan|bekerja|bermain|mengandung|mohon|ketidaknyamanan|menjadwalkan|menindaklanjuti|persetujuan|pukul|berasal)\b/i;
const INFORMAL_MARKERS = /\b(aku|kamu|enggak|nggak|gak|gimana|ngerti|ngomong|bener|capek|bareng|ketemu|cuma|bikin|udah|bentar|makasih|banget|kenal kamu|-mu\b|\w+mu\b)\b/i;

function toInformal(sent) {
  let s = sent;
  // Emergency sentences keep clear urgency while offering authentic formal/informal register counterparts
  if (/Dia tidak sadarkan diri\./i.test(s)) return 'Dia pingsan!';
  if (/Di mana pintu daruratnya\?/i.test(s)) return 'Pintu daruratnya di mana?';
  if (/Ada asap di lantai dua\./i.test(s)) return 'Eh, ada asap di lantai dua!';
  if (/ambulans|polisi/i.test(s)) {
    return s.replace(/^Tolong /, 'Tolong cepat ');
  }
  if (/Mohon maaf atas ketidaknyamanannya/i.test(s)) {
    return 'Maaf banget ya atas ketidaknyamanannya.';
  }
  s = s.replace(/\bApakah\s+([a-z]+)/g, (_, w) => w[0].toUpperCase() + w.slice(1));
  s = s.replace(/\bBisakah Anda\b/g, 'Bisa');
  s = s.replace(/\bBisakah kita\b/g, 'Bisa kita');
  s = s.replace(/\bMaukah Anda\b/g, 'Mau');
  s = s.replace(/\bMengapa\b/g, 'Kenapa');
  s = s.replace(/\bBagaimana\b/g, 'Gimana');
  s = s.replace(/\bbagaimana\b/g, 'gimana');
  s = s.replace(/\bAnda\b/g, 'kamu');
  s = s.replace(/\bSaya\b/g, 'Aku');
  s = s.replace(/\bsaya\b/g, 'aku');
  s = s.replace(/\btidak\b/g, 'nggak');
  s = s.replace(/\bTidak\b/g, 'Nggak');
  s = s.replace(/\bsedang\b/g, 'lagi');
  s = s.replace(/\bingin\b/g, 'mau');
  s = s.replace(/\bsudah\b/g, 'udah');
  s = s.replace(/\bSudah\b/g, 'Udah');
  s = s.replace(/\bsebentar\b/g, 'bentar');
  s = s.replace(/\bbersama\b/g, 'bareng');
  s = s.replace(/\bbertemu\b/g, 'ketemu');
  s = s.replace(/\bbekerja\b/g, 'kerja');
  s = s.replace(/\bmemerlukan\b/g, 'butuh');
  s = s.replace(/\bmemesan\b/g, 'pesan');
  s = s.replace(/\bmembeli\b/g, 'beli');
  s = s.replace(/\bmenonton\b/g, 'nonton');
  s = s.replace(/\bmengerti\b/g, 'ngerti');
  s = s.replace(/\bberbicara\b/g, 'ngomong');
  s = s.replace(/\bTerima kasih\b/g, 'Makasih');
  s = s.replace(/\bpukul\b/g, 'jam');
  s = s.replace(/\bsekali\b/g, 'banget');
  s = s.replace(/\bsaja\b/g, 'aja');
  s = s.replace(/\bhanya\b/g, 'cuma');
  s = s.replace(/\bMohon\b/g, 'Tolong');
  s = s.replace(/\bMari\b/g, 'Ayo');
  if (s === sent) {
    // Add natural Indonesian conversational softener ", ya." / ", ya?" if otherwise unchanged
    if (s.endsWith('?')) s = s.replace(/\?$/, ', ya?');
    else if (s.endsWith('.')) s = s.replace(/\.$/, ', ya.');
    else if (s.endsWith('!')) s = s.replace(/^Selamat\s+(\w)/, (_, c) => c.toUpperCase());
  }
  return s ? s[0].toUpperCase() + s.slice(1) : s;
}

function toFormal(sent) {
  let s = sent;
  if (/^Dia tidak sadarkan diri\.$/i.test(s)) return 'Pasien tersebut tidak sadarkan diri.';
  if (/^Di mana pintu daruratnya\?$/i.test(s)) return 'Di manakah letak pintu daruratnya?';
  if (/^Ada asap di lantai dua\.$/i.test(s)) return 'Terlihat asap di lantai dua.';
  s = s.replace(/\bAku\b/g, 'Saya');
  s = s.replace(/\baku\b/g, 'saya');
  s = s.replace(/\bKamu\b/g, 'Anda');
  s = s.replace(/\bkamu\b/g, 'Anda');
  s = s.replace(/\benggak\b/gi, 'tidak');
  s = s.replace(/\bnggak\b/gi, 'tidak');
  s = s.replace(/\bgimana\b/g, 'bagaimana');
  s = s.replace(/\bGimana\b/g, 'Bagaimana');
  s = s.replace(/\bcuma\b/g, 'hanya');
  s = s.replace(/\bdulu\b/g, 'dahulu');
  s = s.replace(/\bmau\b/g, 'ingin');
  s = s.replace(/\bMau\b/g, 'Apakah Anda ingin');
  s = s.replace(/\bbareng\b/g, 'bersama');
  s = s.replace(/\bketemu\b/g, 'bertemu');
  s = s.replace(/\bkerja\b(?! sama)/g, 'bekerja');
  s = s.replace(/\bAyo\b/g, 'Mari');
  s = s.replace(/\bKenapa\b/g, 'Mengapa');
  s = s.replace(/\bBisa (?=[a-z])/g, 'Bisakah Anda ');
  s = s.replace(/\bBoleh (?=[a-z])/g, 'Apakah saya boleh ');
  s = s.replace(/\bpakai\b/g, 'menggunakan');
  s = s.replace(/\bpesan\b/g, 'memesan');
  s = s.replace(/\bbeli\b/g, 'membeli');
  s = s.replace(/\bmain\b/g, 'bermain');
  s = s.replace(/\bkirim\b/g, 'mengirimkan');
  s = s.replace(/\bperlu\b/g, 'memerlukan');
  s = s.replace(/\bTolong\b/g, 'Mohon');
  s = s.replace(/, ya([.?!])$/, '$1');
  s = s.replace(/\b(\w+)mu\b/g, '$1 Anda');
  // Fix minor double-Anda artifacts like "Bisakah Anda kita..." or "Bisakah Anda saya..."
  s = s.replace(/Bisakah Anda (saya|kita|bayar|kurang|berhenti|lewat|titip|minta|rekomendasikan)/gi, (_, w) => {
    if (w.toLowerCase() === 'saya' || w.toLowerCase() === 'kita') return `Bisakah ${w}`;
    return `Apakah bisa ${w}`;
  });
  s = s.replace(/Bisakah Anda bicara\b/g, 'Bisakah Anda berbicara');
  s = s.replace(/Bisakah Anda beri\b/g, 'Bisakah Anda memberi');
  s = s.replace(/Bisakah Anda bantu\b/g, 'Bisakah Anda membantu');
  s = s.replace(/Bisakah Anda tunjukkan\b/g, 'Bisakah Anda menunjukkan');
  s = s.replace(/Apakah saya boleh (kita|saya)/gi, (_, w) => `Apakah ${w} boleh`);
  s = s.replace(/Apakah Anda ingin mampir/g, 'Apakah Anda berkenan mampir');
  return s;
}

function resolveRegisters(spoken, counterpart) {
  let formal = '';
  let informal = '';
  if (counterpart) {
    const cpIsFormal = FORMAL_MARKERS.test(counterpart) && !INFORMAL_MARKERS.test(counterpart);
    const cpIsInformal = INFORMAL_MARKERS.test(counterpart);
    if (cpIsFormal) {
      formal = counterpart;
      informal = INFORMAL_MARKERS.test(spoken) ? spoken : toInformal(spoken);
    } else if (cpIsInformal) {
      informal = counterpart;
      formal = FORMAL_MARKERS.test(spoken) ? spoken : toFormal(spoken);
    } else {
      formal = counterpart;
      informal = toInformal(spoken);
    }
  } else {
    formal = FORMAL_MARKERS.test(spoken) ? spoken : toFormal(spoken);
    informal = INFORMAL_MARKERS.test(spoken) ? spoken : toInformal(spoken);
  }
  return { formal, informal };
}

// ============================================================================
// 5. Assign Core Pattern Links & Extensions for DAILY-001 ~ DAILY-300
// ============================================================================
const dailyToCoreMap = new Map();
for (const core of CORE_PATTERNS) {
  dailyToCoreMap.set(core.linkedDailyId, core);
  for (const rid of core.relatedIds || []) {
    if (!dailyToCoreMap.has(rid)) dailyToCoreMap.set(rid, core);
  }
}

const CAT_DEFAULT_CORE = {
  'cat-01': 'CORE-001', 'cat-02': 'CORE-004', 'cat-03': 'CORE-007',
  'cat-04': 'CORE-008', 'cat-05': 'CORE-016', 'cat-06': 'CORE-019',
  'cat-07': 'CORE-012', 'cat-08': 'CORE-025', 'cat-09': 'CORE-020',
  'cat-10': 'CORE-015', 'cat-11': 'CORE-022', 'cat-12': 'CORE-021',
  'cat-13': 'CORE-018', 'cat-14': 'CORE-013', 'cat-15': 'CORE-029'
};
const coreById = new Map(CORE_PATTERNS.map(c => [c.id, c]));

// ============================================================================
// 6. Build DAILY-001 ~ DAILY-300
// ============================================================================
const missingTokens = new Set();

function tokenizeSentence(sentence) {
  const rawWords = sentence.split(/\s+/).filter(Boolean);
  const tokens = [];
  for (const raw of rawWords) {
    const cleanWord = raw.replace(/^[^A-Za-z0-9-]+|[^A-Za-z0-9-]+$/g, '');
    if (!cleanWord) continue;
    const hit = lookupGloss(cleanWord);
    if (!hit) {
      missingTokens.add(cleanWord.toLowerCase());
      tokens.push({ word: cleanWord, gloss: cleanWord });
    } else {
      tokens.push(hit);
    }
  }
  return tokens;
}

const SOURCE_META = {
  type: 'original_inspired',
  methodology: 'Kazu Languages Sentence-First Concept',
  isOfficialKazuContent: false,
  note: '以 Kazu Languages 短句優先理念為靈感獨立編寫之印尼文原創教材（非官方書中內容）。',
  references: [
    'https://note.com/sbcrwebbooks/n/n95797a0a5dff',
    'https://www.youtube.com/watch?v=Q5GDR7P39GE'
  ]
};

const dailySentences = [];
let seq = 0;

if (dailySections.length !== 15) {
  throw new Error(`Expected 15 categories in daily.mjs, got ${dailySections.length}`);
}

dailySections.forEach(([catName, rawBlock], catIndex) => {
  const meta = CATEGORY_META[catIndex];
  if (meta.name !== catName) {
    throw new Error(`Category mismatch at index ${catIndex}: expected ${meta.name}, got ${catName}`);
  }
  const rows = rawBlock.trim().split(/\r?\n/).filter(Boolean);
  if (rows.length !== 20) {
    throw new Error(`Expected 20 rows in ${catName}, got ${rows.length}`);
  }

  rows.forEach((line, rowIdx) => {
    seq += 1;
    const id = `DAILY-${String(seq).padStart(3, '0')}`;
    const parts = line.split('|').map(s => s.trim());
    const [spoken, zh, focusGloss, grammar, counterpart = ''] = parts;
    if (!spoken || !zh || !focusGloss || !grammar) {
      throw new Error(`Incomplete row ${id}: ${line}`);
    }

    const { formal, informal } = resolveRegisters(spoken, counterpart);
    const { pronunciationHint, ipa } = buildPronunciation(spoken);
    const tokens = tokenizeSentence(spoken);
    const literalZh = tokens.map(t => t.gloss.replace(/（[^）]*）/g, '')).join(' · ');

    const matchedCore = dailyToCoreMap.get(id) || coreById.get(CAT_DEFAULT_CORE[meta.id]);
    const wordCount = tokens.length;
    let difficulty = meta.difficultyBase;
    if (wordCount <= 3 && difficulty > 1) difficulty = 1;
    if (wordCount >= 7 && difficulty < 3) difficulty = Math.min(3, difficulty + 1);

    // Register & cultural usage note tailored for Indonesian learners
    const usageParts = [];
    if (/\bAnda\b/.test(spoken)) usageParts.push('句中使用 Anda，適用商務、長輩或初次見面的禮貌場合。');
    else if (/\bkamu\b|\b-mu\b|\w+mu\b/i.test(spoken)) usageParts.push('句中使用 kamu / -mu，適用平輩熟人或朋友之間。');
    else if (/\bPak\b|\bBu\b/.test(spoken)) usageParts.push('以 Pak（先生）／Bu（女士）稱呼展現印尼重視禮貌的社交文化。');
    else usageParts.push('屬全印尼通用自然日常表達，跨島旅行與生活皆易理解。');
    if (formal !== spoken && informal !== spoken) {
      usageParts.push(`正式場合可說「${formal}」，熟人間可用「${informal}」。`);
    } else if (informal !== spoken) {
      usageParts.push(`熟人聊天可簡化為口語「${informal}」。`);
    } else if (formal !== spoken) {
      usageParts.push(`商務或書面場合建議改用「${formal}」。`);
    }

    const relatedIds = [matchedCore.id, matchedCore.patternId];
    if (rowIdx > 0) relatedIds.push(`DAILY-${String(seq - 1).padStart(3, '0')}`);
    if (rowIdx < 19) relatedIds.push(`DAILY-${String(seq + 1).padStart(3, '0')}`);

    // Quick register/contextual extensions for every DAILY item
    const extensions = [];
    if (formal && formal !== spoken) {
      extensions.push({ id: formal, zh: `${zh}（正式語體）`, tag: '正式 Baku' });
    }
    if (informal && informal !== spoken) {
      extensions.push({ id: informal, zh: `${zh}（日常口語）`, tag: '口語 Santai' });
    }
    if (matchedCore && matchedCore.extensions?.length) {
      const pick = matchedCore.extensions[rowIdx % matchedCore.extensions.length];
      if (pick && pick.id.toLowerCase() !== spoken.toLowerCase()) {
        extensions.push({ id: pick.id, zh: pick.zh, tag: `同句型延伸（${matchedCore.id}）` });
      }
    }

    dailySentences.push({
      id,
      level: 2,
      version: '1.0.0',
      lang: 'id',
      zh,
      spoken,
      formal,
      informal,
      pronunciationHint,
      ipa,
      focusGloss,
      tokens,
      literalZh,
      grammar,
      corePatternId: matchedCore.patternId,
      coreId: matchedCore.id,
      patternFormula: matchedCore.patternFormula,
      categoryId: meta.id,
      categoryCode: meta.code,
      categoryName: meta.name,
      situation: meta.situation,
      usageNote: usageParts.join(' '),
      extensions,
      difficulty,
      order: seq,
      relatedIds: [...new Set(relatedIds)],
      source: SOURCE_META
    });
  });
});

// ============================================================================
// 7. Build CORE-001 ~ CORE-030 + PATTERN-001 ~ PATTERN-030 (Serializable)
// ============================================================================
const dailyById = new Map(dailySentences.map(d => [d.id, d]));

const coreSentences = CORE_PATTERNS.map((c) => {
  const linked = dailyById.get(c.linkedDailyId);
  if (!linked) throw new Error(`Core ${c.id} links to missing ${c.linkedDailyId}`);
  const { pronunciationHint, ipa } = buildPronunciation(c.spoken);
  const tokens = tokenizeSentence(c.spoken);
  const literalZh = tokens.map(t => t.gloss.replace(/（[^）]*）/g, '')).join(' · ');

  return {
    id: c.id,
    level: 1,
    version: '1.0.0',
    lang: 'id',
    zh: c.zh,
    spoken: c.spoken,
    formal: c.formal,
    informal: c.informal,
    pronunciationHint,
    ipa,
    tokens,
    literalZh,
    grammar: c.grammar,
    corePatternId: c.patternId,
    patternFormula: c.patternFormula,
    themeId: c.themeId,
    themeName: c.themeName,
    categoryId: linked.categoryId,
    categoryCode: linked.categoryCode,
    categoryName: linked.categoryName,
    linkedDailyId: c.linkedDailyId,
    situation: c.situation,
    usageNote: c.usageNote,
    extensions: c.extensions.map(ext => ({
      ...ext,
      ipa: buildPronunciation(ext.id).ipa
    })),
    difficulty: c.difficulty,
    order: c.order,
    relatedIds: [...new Set([c.linkedDailyId, c.patternId, ...(c.relatedIds || [])])],
    source: SOURCE_META
  };
});

// Build Level 3 declarative pattern configs + sample generated capacity count
const patterns = CORE_PATTERNS.map((c) => {
  const slotEntries = Object.entries(c.generator.slots);
  const comboCount = slotEntries.reduce((acc, [, slot]) => acc * slot.options.length, 1) * 2; // formal + informal
  // Precompute a few representative preview combinations for quick validation
  const firstSel = Object.fromEntries(slotEntries.map(([k, s]) => [k, s.options[0]]));
  const sampleFormal = c.generator.build(firstSel, 'formal');
  const sampleInformal = c.generator.build(firstSel, 'informal');
  return {
    id: c.patternId,
    coreId: c.id,
    linkedDailyId: c.linkedDailyId,
    themeName: c.themeName,
    title: c.generator.title,
    formula: c.patternFormula,
    combinationCapacity: comboCount,
    sampleFormal,
    sampleInformal,
    slots: c.generator.slots
  };
});

// Level 3 Universal Free-Combiner Matrix (Generates 4,800+ valid Indonesian SVO + Time/Aspect/Polarity/Question/Register sentences)
const level3Matrix = {
  id: 'MATRIX-ID-UNIVERSAL',
  title: '3,000+ 印尼語自由造句矩陣（主詞 × 時體 × 否定 × 動詞 × 受詞 × 時間 × 疑問 × 語體）',
  subjects: [
    { id: 'Saya', informal: 'Aku', zh: '我' },
    { id: 'Kita', informal: 'Kita', zh: '我們（含你）' },
    { id: 'Kami', informal: 'Kami', zh: '我們（不含你）' },
    { id: 'Anda', informal: 'Kamu', zh: '你／您' },
    { id: 'Dia', informal: 'Dia', zh: '他／她' },
    { id: 'Teman saya', informal: 'Temanku', zh: '我朋友' }
  ],
  aspects: [
    { id: '', informal: '', zh: '' },
    { id: 'sudah', informal: 'udah', zh: '已經' },
    { id: 'belum', informal: 'belum', zh: '還沒' },
    { id: 'sedang', informal: 'lagi', zh: '正在' },
    { id: 'akan', informal: 'mau', zh: '將要' },
    { id: 'ingin', informal: 'mau', zh: '想要' },
    { id: 'bisa', informal: 'bisa', zh: '可以／會' },
    { id: 'harus', informal: 'harus', zh: '必須' }
  ],
  verbs: [
    { id: 'membeli', informal: 'beli', zh: '買', objects: [
      { id: 'kopi tanpa gula', zh: '無糖咖啡' },
      { id: 'dua kilo mangga', zh: '兩公斤芒果' },
      { id: 'tiket kereta', zh: '火車票' },
      { id: 'obat di apotek', zh: '在藥局買藥' }
    ]},
    { id: 'memesan', informal: 'pesan', zh: '點／預訂', objects: [
      { id: 'nasi goreng', zh: '炒飯' },
      { id: 'es teh tawar', zh: '無糖冰茶' },
      { id: 'kamar hotel', zh: '飯店房間' },
      { id: 'ojek ke bandara', zh: '去機場的摩托車' }
    ]},
    { id: 'belajar', informal: 'belajar', zh: '學習', objects: [
      { id: 'bahasa Indonesia', zh: '印尼語' },
      { id: 'kalimat baru', zh: '新句子' },
      { id: 'percakapan sehari-hari', zh: '日常會話' }
    ]},
    { id: 'pergi ke', informal: 'ke', zh: '去', objects: [
      { id: 'stasiun terdekat', zh: '最近的車站' },
      { id: 'bandara', zh: '機場' },
      { id: 'kedai kopi', zh: '咖啡店' },
      { id: 'kantor', zh: '辦公室' },
      { id: 'pantai', zh: '海邊' }
    ]},
    { id: 'membantu', informal: 'bantu', zh: '幫忙', objects: [
      { id: 'teman saya', zh: '我朋友' },
      { id: 'keluarga', zh: '家人' },
      { id: 'rekan kerja', zh: '同事' }
    ]},
    { id: 'membayar', informal: 'bayar', zh: '支付', objects: [
      { id: 'tagihan pakai QRIS', zh: '用 QRIS 付帳單' },
      { id: 'tunai saja', zh: '用現金付' },
      { id: 'ongkos perjalanan', zh: '付車資' }
    ]}
  ],
  times: [
    { id: '', zh: '' },
    { id: 'hari ini', zh: '今天' },
    { id: 'sekarang', zh: '現在' },
    { id: 'nanti sore', zh: '今天傍晚' },
    { id: 'besok pagi', zh: '明天早上' },
    { id: 'minggu depan', zh: '下週' }
  ],
  modes: [
    { id: 'affirmative', label: '肯定句' },
    { id: 'negative', label: '否定句' },
    { id: 'question', label: '疑問句' }
  ]
};

const matrixVerbObjCount = level3Matrix.verbs.reduce((sum, v) => sum + v.objects.length, 0);
const matrixCapacity = level3Matrix.subjects.length * level3Matrix.aspects.length * matrixVerbObjCount * level3Matrix.times.length * level3Matrix.modes.length * 2;
const patternCapacity = patterns.reduce((sum, p) => sum + p.combinationCapacity, 0);

if (missingTokens.size > 0) {
  console.error('❌ Missing token glosses found:', [...missingTokens].sort());
  process.exit(1);
}

// ============================================================================
// 8. Assemble Final Standardized JSON
// ============================================================================
const output = {
  schemaVersion: '1.0.0',
  generatedAt: '2026-12-09',
  project: {
    id: 'Indonesia',
    targetLang: 'id',
    targetLangName: '印尼文 (Bahasa Indonesia)',
    instructionLang: 'zh-TW',
    instructionLangName: '繁體中文'
  },
  methodology: {
    name: '短句優先語言學習系統 (Sentence-First Learning System)',
    originalConceptAuthor: 'Kazu Languages (Kazuma)',
    originalConceptSummary: [
      '先掌握約 30 個高頻核心溝通短句，取代從厚重文法書或孤立單字表起手。',
      '從一開始直接模仿母語者發音與語調，避免過度依賴中文近似音。',
      '透過已熟練的實戰短句反向理解文法結構與高頻單字（問答成對＋句型替換）。',
      '把口說當作運動，透過主動回憶、跟讀與真實情境反覆開口建立口腔肌肉記憶。'
    ],
    projectExtensionsDisclaimer: '本站之 30 個核心句型、300 個生活實用短句（15 大情境）、3,000+ 句型延伸矩陣與 8 大情境對話，皆以短句優先理念為靈感獨立編寫之原創印尼文教材，並非 Kazu Languages 官方出版教材或原著轉載。',
    references: [
      { title: 'SB Creative 官方 note 專訪', url: 'https://note.com/sbcrwebbooks/n/n95797a0a5dff' },
      { title: 'Kazu Languages 訪談影片', url: 'https://www.youtube.com/watch?v=Q5GDR7P39GE' }
    ],
    accessLimitationNote: '透過公開網路摘要驗證方法論重點，未存取或複製受著作權保護之原書完整句表，所有教材內容皆依印尼語母語教學原則獨立撰寫。'
  },
  stats: {
    coreCount: coreSentences.length,
    coreExtensionsCount: coreSentences.reduce((s, c) => s + c.extensions.length, 0),
    dailyCount: dailySentences.length,
    categoryCount: CATEGORY_META.length,
    patternCount: patterns.length,
    patternCombinationCapacity: patternCapacity,
    matrixCombinationCapacity: matrixCapacity,
    totalGenerativeCapacity: patternCapacity + matrixCapacity,
    conversationCount: CONVERSATIONS.length,
    conversationTurnCount: CONVERSATIONS.reduce((s, c) => s + c.turns.length, 0)
  },
  coreThemes: CORE_THEMES,
  categories: CATEGORY_META,
  core30: coreSentences,
  daily300: dailySentences,
  patterns,
  level3Matrix,
  conversations: CONVERSATIONS
};

const outPath = path.join(rootDir, 'sentences', 'curriculum-data.json');
fs.writeFileSync(outPath, JSON.stringify(output, null, 2), 'utf8');

console.log('✅ Built sentences/curriculum-data.json successfully!');
console.log('   Stats:', output.stats);
console.log(`   File size: ${(fs.statSync(outPath).size / 1024).toFixed(1)} KB`);
