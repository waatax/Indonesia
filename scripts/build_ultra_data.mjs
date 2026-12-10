#!/usr/bin/env node
/**
 * build_ultra_data.mjs
 * Generates ultra-data.json for the High-Frequency Skeleton x Ultralearning LXD Engine
 * focused on maximum efficiency in Indonesian Communication (Listening & Speaking) and Reading.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const ultraData = {
  version: '2026-12-08.ultra.v1',
  meta: {
    title: '印尼語高頻骨架 × Ultralearning 超速習得引擎',
    subtitle: '先立 50 骨架詞與 20 核心動詞，再用平行閱讀、降維語料與三步防錯閉環攻克聽說讀！'
  },

  // =========================================================================
  // 1. 5-Noun Aha! Experiment (Day 1 Reversed Curriculum Proof)
  // =========================================================================
  fiveNounDemo: {
    nouns: [
      { id: 'kopi', zh: '咖啡' },
      { id: 'rumah', zh: '家' },
      { id: 'kantor', zh: '辦公室' },
      { id: 'teman', zh: '朋友' },
      { id: 'waktu', zh: '時間' }
    ],
    layers: [
      {
        level: 0,
        badge: '傳統模式：只背 5 個孤立名詞',
        added: [],
        desc: '腦袋裡只有 5 塊磚頭，沒有鋼筋與水泥，完全無法溝通。',
        sentences: [
          { id: 'Kopi... rumah... kantor... teman... waktu...', zh: '（只會一個個念名詞，說不出一句完整思想）' }
        ]
      },
      {
        level: 1,
        badge: '+ 人稱與核心動詞 (saya, mau, pergi, perlu, punya)',
        added: ['saya', 'mau', 'pergi', 'perlu', 'punya'],
        desc: '不增加任何新名詞！只加上 5 個骨架與動詞，立刻能表達需求與行動。',
        sentences: [
          { id: 'Saya mau kopi.', zh: '我想要咖啡。' },
          { id: 'Saya mau pergi ke kantor.', zh: '我要去辦公室。' },
          { id: 'Saya punya teman di kantor.', zh: '我在辦公室有朋友。' }
        ]
      },
      {
        level: 2,
        badge: '+ 時間體貌與否定 (hari ini, besok, sudah, belum, tidak)',
        added: ['hari ini', 'besok', 'sudah', 'belum', 'tidak'],
        desc: '印尼語動詞不變形！加上這組時間與否定骨架，馬上掌握過去、現在、未來。',
        sentences: [
          { id: 'Hari ini saya belum minum kopi.', zh: '今天我還沒喝咖啡。' },
          { id: 'Saya tidak punya waktu hari ini.', zh: '我今天沒有時間。' },
          { id: 'Besok saya mau pergi ke rumah teman.', zh: '明天我想去朋友家。' }
        ]
      },
      {
        level: 3,
        badge: '+ 邏輯連接詞 (tapi, karena, kalau, jadi)',
        added: ['tapi', 'karena', 'kalau', 'jadi'],
        desc: '加入邏輯鋼筋，破碎短句瞬間升級為有因果、轉折、假設的真實對話！',
        sentences: [
          { id: 'Saya mau pergi ke rumah teman, tapi saya tidak punya waktu.', zh: '我想去朋友家，但我沒有時間。' },
          { id: 'Saya perlu kopi sekarang karena saya masih di kantor.', zh: '我現在需要咖啡，因為我還在辦公室。' },
          { id: 'Kalau besok ada waktu, kita minum kopi di dekat kantor ya.', zh: '如果明天有時間，我們在辦公室附近喝咖啡吧。' }
        ]
      },
      {
        level: 4,
        badge: '🔥 零高級單字：流利長句與閱讀解碼',
        added: ['sudah', 'selesai', 'dan', 'di dekat', 'sambil'],
        desc: '同樣只用最基礎的日常詞，靠 50 個高頻骨架詞撐起完整流利敘事！',
        sentences: [
          {
            id: 'Walaupun hari ini saya sibuk di kantor, kalau nanti sudah ada waktu, saya mau ketemu teman untuk minum kopi sebelum pulang ke rumah.',
            zh: '雖然今天我在辦公室很忙，但如果待會有時間，我想在回家前找朋友喝杯咖啡。'
          }
        ]
      }
    ]
  },

  // =========================================================================
  // 2. 50 High-Frequency Function Skeleton Words (5 Groups x 10)
  // =========================================================================
  skeletonGroups: [
    {
      id: 'pronouns',
      no: 1,
      title: '1. 人物與指代詞',
      icon: '👤',
      mission: '界定「誰在說話」與「對象是誰」，瞬間鎖定句子的主體與受體。',
      reflexTip: '印尼語不靠動詞變位辨識人稱，也無他/她性別區分；重點在分清正式/熟人與 kita（含你）vs kami（不含你）。',
      words: [
        { id: 'sk01', word: 'saya', santai: 'aku', syllables: 'sa·ya', zh: '我（標準禮貌）', reflex: '對陌生人、客戶、長輩無腦用 saya，永遠安全得體。', exId: 'Saya mau pesan kopi panas.', exZh: '我想點一杯熱咖啡。', trap: '正式場合避免用 aku；熟人則用 aku 更親切。' },
        { id: 'sk02', word: 'aku', santai: 'gue (雅加達)', syllables: 'a·ku', zh: '我（親友熟人）', reflex: '和朋友聊天、聽播客與流行歌時，80% 的「我」都是 aku。', exId: 'Aku sudah sampai di depan stasiun.', exZh: '我已經到車站前面了。', trap: '寫正式信或對長輩應切回 saya。' },
        { id: 'sk03', word: 'kamu', santai: 'lu (雅加達)', syllables: 'ka·mu', zh: '你（平輩熟人）', reflex: '對同齡朋友用 kamu；對店員/長輩改叫 Kak / Mas / Mbak / Pak / Bu。', exId: 'Kamu sudah makan belum?', exZh: '你吃過飯了沒？', trap: '對長輩直呼 kamu 不禮貌，請直接用稱謂 Pak/Bu。' },
        { id: 'sk04', word: 'Anda', santai: 'Bapak / Ibu / Kak', syllables: 'an·da', zh: '您（書面/公告/客服）', reflex: '閱讀公告、App 介面、新聞與商務信件時，Anda 代表禮貌的「您」。', exId: 'Apakah Anda perlu bantuan?', exZh: '您需要協助嗎？', trap: '日常口語少用 Anda，對人稱呼 Pak/Bu/Kak 更自然。' },
        { id: 'sk05', word: 'dia', santai: 'dia', syllables: 'di·a', zh: '他 / 她（不分性別）', reflex: '看到 dia 不用煩惱男女，直接依上下文判斷即可。', exId: 'Dia teman kerja saya di Jakarta.', exZh: '他是我在雅加達的同事。', trap: '印尼語沒有 he/she 之分，閱讀時靠上下文確認對象。' },
        { id: 'sk06', word: 'kita', santai: 'kita', syllables: 'ki·ta', zh: '我們（包含聽者）', reflex: '一想到「咱們一起」，條件反射立刻吐出 kita！', exId: 'Yuk, kita pergi makan siang bareng.', exZh: '走吧，我們一起去吃午餐。', trap: '口訣：Ki-ta 是一體的（帶上對方）。' },
        { id: 'sk07', word: 'kami', santai: 'kami', syllables: 'ka·mi', zh: '我們（排除聽者）', reflex: '代表「我們這一方（不含你）」向對方說明時用 kami。', exId: 'Kami dari Taiwan, baru sampai kemarin.', exZh: '我們來自台灣，昨天剛到。', trap: '口訣：Ka-mi 不帶你（向外人介紹自己團體）。' },
        { id: 'sk08', word: 'mereka', santai: 'mereka', syllables: 'me·re·ka', zh: '他們 / 她們', reflex: '指稱多數第三人，動詞完全不需加 s 或變形。', exId: 'Mereka sedang rapat di kantor.', exZh: '他們正在辦公室開會。', trap: '後方名詞不需重複，直接接述語即可。' },
        { id: 'sk09', word: '-nya', santai: '-nya', syllables: 'nya', zh: '他/她的；那個（萬用尾綴）', reflex: '口語與閱讀最高頻神器！貼在名詞後表「它的/那個特定事物」。', exId: 'Harganya berapa? Orangnya sudah datang.', exZh: '它的價格多少？那個人已經來了。', trap: '連寫在字尾（harganya），絕不拆開寫。' },
        { id: 'sk10', word: 'sendiri', santai: 'sendirian', syllables: 'sen·di·ri', zh: '自己 / 獨自', reflex: '放在人稱後面表「親自/自己」，放在動詞後表「獨自一人」。', exId: 'Saya pergi ke Bali sendiri.', exZh: '我自己一個人去峇里島。', trap: 'sendiri 強調「自己」，sendirian 強調「孤單獨自一人」。' }
      ]
    },
    {
      id: 'time_aspect',
      no: 2,
      title: '2. 時間、體貌與頻率詞',
      icon: '⏳',
      mission: '印尼語沒有動詞時態變位！這 10 個骨架詞就是你完整的過去、現在、未來引擎。',
      reflexTip: '直接放在動詞前面即可切換時空（sudah makan 吃過了 / belum makan 還沒吃 / sedang makan 正在吃）。',
      words: [
        { id: 'sk11', word: 'sudah', santai: 'udah', syllables: 'su·dah', zh: '已經（完成標記）', reflex: '表達「做完了/過去已經發生」，直接放動詞前！', exId: 'Saya sudah bayar pakai QRIS.', exZh: '我已經用 QRIS 付完款了。', trap: '口語常念成 udah，聽力時要瞬間認出。' },
        { id: 'sk12', word: 'belum', santai: 'belom', syllables: 'be·lum', zh: '還沒（尚未，未來仍可能）', reflex: '凡是「還沒吃、還沒到、還沒結婚」，禁用 tidak，必用 belum！', exId: 'Maaf, pesanan saya belum datang.', exZh: '不好意思，我點的餐還沒來。', trap: '問「吃飯沒」回答 Belum，比說 Tidak 自然一百倍。' },
        { id: 'sk13', word: 'sedang', santai: 'lagi', syllables: 'se·dang', zh: '正在（進行標記）', reflex: '書面閱讀見 sedang，街頭口語聽 lagi，都代表「正在做某事」。', exId: 'Saya sedang mencari alamat ini. (口語: Lagi cari alamat ini)', exZh: '我正在找這個地址。', trap: '口語 lagi 也可表「再一次」（mau lagi），依位置判斷：動詞前=正在，動詞後=再一次。' },
        { id: 'sk14', word: 'akan', santai: 'mau / bakal', syllables: 'a·kan', zh: '將會（未來標記）', reflex: '新聞與正式敘述講未來用 akan，日常口語多用 mau 或 bakal。', exId: 'Kereta akan berangkat jam delapan.', exZh: '火車將於八點出發。', trap: '口語直接說 Saya mau pergi besok 就很自然。' },
        { id: 'sk15', word: 'masih', santai: 'masih', syllables: 'ma·sih', zh: '仍然 / 還在', reflex: '一看到 masih 就知道狀態「持續到現在還沒結束」。', exId: 'Apakah toko ini masih buka?', exZh: '這家店還開著嗎？', trap: '常與 belum 搭配對比：masih kerja（還在上班）。' },
        { id: 'sk16', word: 'sekarang', santai: 'sekarang', syllables: 'se·ka·rang', zh: '現在 / 立刻', reflex: '錨定當下時間點，可放句首或句尾。', exId: 'Sekarang saya di jalan menuju hotel.', exZh: '我現在正在前往飯店的路上。', trap: '搭配 sampai sekarang（直到現在）閱讀超常見。' },
        { id: 'sk17', word: 'nanti', santai: 'ntar', syllables: 'nan·ti', zh: '等一下 / 稍後', reflex: '「待會聯絡、晚點再說」的萬用時間錨點。', exId: 'Nanti saya hubungi kamu lagi ya.', exZh: '待會我再聯絡你喔。', trap: '口語常縮讀成 ntar，聽起來像「恩達」。' },
        { id: 'sk18', word: 'kemarin', santai: 'kemarin', syllables: 'ke·ma·rin', zh: '昨天（對照 hari ini 今天 / besok 明天）', reflex: '一放上 kemarin，整句自動變過去式，動詞零變形！', exId: 'Kemarin hujan deras di Jakarta.', exZh: '昨天雅加達下大雨。', trap: '記住黃金時間鐵三角：kemarin（昨）· hari ini（今）· besok（明）。' },
        { id: 'sk19', word: 'sebelum', santai: 'sebelum', syllables: 'se·be·lum', zh: '在……之前（對照 setelah/sesudah 之後）', reflex: '看到 sebelum 立刻抓「先後順序」，後可直接接動詞或子句。', exId: 'Sebelum makan, mari kita cuci tangan.', exZh: '吃飯之前，我們先洗手吧。', trap: '閱讀長句常以 Sebelum... / Setelah... 開頭切分事件軸。' },
        { id: 'sk20', word: 'biasanya', santai: 'biasanya', syllables: 'bi·a·sa·nya', zh: '通常 / 平常', reflex: '描述日常習慣與規律時，用 biasanya 起頭最道地。', exId: 'Biasanya saya minum kopi tanpa gula.', exZh: '平常我都喝無糖咖啡。', trap: '字根是 biasa（平常）+ -nya；對照 sering（常常）、jarang（很少）。' }
      ]
    },
    {
      id: 'connectors',
      no: 3,
      title: '3. 邏輯與連接詞',
      icon: '🔗',
      mission: '賦予句子靈魂！把破碎短語一秒升級成有因果、轉折、假設的成熟對話與長句閱讀。',
      reflexTip: '訓練條件反射：一聽到 tapi 準備反轉、聽到 karena 準備接理由、聽到 kalau 準備聽條件！',
      words: [
        { id: 'sk21', word: 'dan', santai: 'sama', syllables: 'dan', zh: '和 / 而且', reflex: '並列兩個詞或子句；口語連接兩件事物時常改說 sama。', exId: 'Saya pesan nasi goreng dan es teh tawar.', exZh: '我點一份炒飯和一杯無糖冰茶。', trap: '閱讀新聞幾乎全用 dan；口語點餐常聽 nasi sama ayam。' },
        { id: 'sk22', word: 'tapi', santai: 'tapi', baku: 'tetapi', syllables: 'ta·pi', zh: '但是 / 不過', reflex: '看到 tapi 立刻切換「轉折」：前面說 A，後面一定反轉 B！', exId: 'Makanannya enak, tapi agak terlalu pedas.', exZh: '食物很好吃，但稍微太辣了。', trap: '書面文章常見 tetapi 或 namun（然而），意思相通。' },
        { id: 'sk23', word: 'karena', santai: 'soalnya', syllables: 'ka·re·na', zh: '因為', reflex: '聽到 karena 或 soalnya，後面緊跟的就是「原因」！', exId: 'Jalanan macet karena hujan deras.', exZh: '路上塞車是因為下大雨。', trap: '口語解釋理由超常用 soalnya（問題在於/因為）。' },
        { id: 'sk24', word: 'jadi', santai: 'jadi / makanya', syllables: 'ja·di', zh: '所以 / 因此', reflex: '用來收尾「結果」或重新確認結論（所以我們兩點見？）。', exId: 'Hari ini libur, jadi kantor tutup.', exZh: '今天放假，所以辦公室沒開。', trap: '閱讀正式文章常見因此 oleh karena itu / sehingga。' },
        { id: 'sk25', word: 'kalau', santai: 'kalo', baku: 'jika / bila', syllables: 'ka·lau', zh: '如果 / 要是 / 至於……', reflex: '假設條件與切換話題萬用神詞！「如果沒下雨……」「至於我……」。', exId: 'Kalau tidak hujan, kita bisa jalan-jalan.', exZh: '如果沒下雨，我們可以去逛逛。', trap: '中文「如果……的話」只用一個 kalau 即可；閱讀常見 jika。' },
        { id: 'sk26', word: 'waktu', santai: 'pas', baku: 'ketika / saat', syllables: 'wak·tu', zh: '當……的時候', reflex: '講故事、描述「當時發生某事」必用！口語極常說 pas。', exId: 'Waktu saya sampai, rapat sudah mulai.', exZh: '當我到的時候，會議已經開始了。', trap: '閱讀新聞多用 saat 或 ketika，街頭聊天多用 pas。' },
        { id: 'sk27', word: 'walaupun', santai: 'walaupun', baku: 'meskipun', syllables: 'wa·lau·pun', zh: '雖然 / 儘管', reflex: '看到 walaupun / meskipun，切記後方子句「不需」再加 tapi！', exId: 'Walaupun jauh, tempat ini sangat nyaman.', exZh: '雖然很遠，這個地方非常舒服。', trap: '華語陷阱：不要寫成 Walaupun..., tapi...，標準印尼語二選一即可！' },
        { id: 'sk28', word: 'sambil', santai: 'sambil', syllables: 'sam·bil', zh: '一邊……一邊……', reflex: '同一主詞同時做兩個動作時，直接用 sambil 串起來。', exId: 'Saya suka kerja sambil minum kopi.', exZh: '我喜歡一邊工作一邊喝咖啡。', trap: '若兩個動作是不同人做的「同時」，改用 sementara / sedangkan。' },
        { id: 'sk29', word: 'supaya', santai: 'biar', baku: 'agar', syllables: 'su·pa·ya', zh: '為了 / 以便 / 讓……', reflex: '表達「目的」：做 A 是為了讓 B 發生。口語極常用 biar！', exId: 'Berangkat lebih pagi supaya tidak macet.', exZh: '早一點出門以免塞車。', trap: '聽力聽到 biar cepat（為了快一點）立刻對應 supaya。' },
        { id: 'sk30', word: 'atau', santai: 'atau', syllables: 'a·tau', zh: '或者 / 還是', reflex: '點餐、付款、二選一提問必聽到的選擇連接詞。', exId: 'Mau makan di sini atau dibungkus?', exZh: '要內用還是外帶？', trap: '結尾 au 發雙母音「奧」，聽起來流暢連讀。' }
      ]
    },
    {
      id: 'space_prep',
      no: 4,
      title: '4. 位置與方向介詞',
      icon: '🧭',
      mission: '建立空間畫面與動作流向，拒絕死背繁瑣規則，直接綁定生活畫面。',
      reflexTip: '鐵三角：di（在某地·靜止）、ke（往某地·去向）、dari（從某地·來源），全部與名詞分開寫！',
      words: [
        { id: 'sk31', word: 'di', santai: 'di', syllables: 'di', zh: '在……（靜態地點）', reflex: '接地點名詞時一律分寫（di rumah 在家），接動詞連寫才是被動（dibaca 被讀）。', exId: 'Saya menunggu di depan lobi.', exZh: '我在大廳前面等。', trap: '寫作/閱讀必分清：di kantor（分寫=在辦公室）vs ditulis（連寫=被寫）。' },
        { id: 'sk32', word: 'ke', santai: 'ke', syllables: 'ke', zh: '去 / 往……（方向）', reflex: '搭配 pergi（去）、jalan（走）、belok（轉彎）指引移動終點。', exId: 'Bus ini pergi ke bandara.', exZh: '這班公車開往機場。', trap: '地點介詞 ke 分寫（ke pasar），序數詞綴連寫（kedua 第二）。' },
        { id: 'sk33', word: 'dari', santai: 'dari', syllables: 'da·ri', zh: '從 / 來自 / 比……', reflex: '除了「來自某處」，也用於比較級 lebih murah dari（比……便宜）。', exId: 'Berapa lama dari sini ke stasiun?', exZh: '從這裡到車站要多久？', trap: '也用來標時間起點：dari jam sembilan sampai jam lima。' },
        { id: 'sk34', word: 'untuk', santai: 'buat', syllables: 'un·tuk', zh: '為了 / 給……', reflex: '表達用途或受惠對象；口語極常用 buat 代替 untuk！', exId: 'Kopi ini untuk saya, teh itu untuk kamu.', exZh: '這杯咖啡給我，那杯茶給你。', trap: '口語 buat 既是「製作」也是「為了/給」，依語境秒辨。' },
        { id: 'sk35', word: 'dengan', santai: 'sama / pakai', syllables: 'de·ngan', zh: '和……一起 / 用（工具）', reflex: '書面閱讀高頻詞！接人=和某人，接工具/方式=用某種方式。', exId: 'Saya datang dengan teman saya.', exZh: '我和我的朋友一起來。', trap: '口語「和某人」常說 sama，「用工具」常說 pakai。' },
        { id: 'sk36', word: 'tentang', santai: 'soal', syllables: 'ten·tang', zh: '關於……', reflex: '討論話題、閱讀新聞標題與文章主旨時的高頻路標詞。', exId: 'Kita perlu bicara tentang rencana besok.', exZh: '我們需要談談明天的計畫。', trap: '口語常說 ngobrol soal...（聊關於……的事）。' },
        { id: 'sk37', word: 'di depan', santai: 'di depan', syllables: 'di de·pan', zh: '在前面（對照 di belakang 在後面）', reflex: '叫車找司機、問路定地標最常說的空間骨架！', exId: 'Saya tunggu di depan pintu masuk ya.', exZh: '我在入口前面等喔。', trap: '記住成對方位：depan（前）/ belakang（後）/ samping（旁）/ seberang（對面）。' },
        { id: 'sk38', word: 'di dalam', santai: 'di dalam', syllables: 'di da·lam', zh: '在裡面（對照 di luar 在外面）', reflex: '描述物件位置或室內/室外場景。', exId: 'Kunci kamar ada di dalam tas.', exZh: '房間鑰匙在包包裡面。', trap: 'dalam 單獨作形容詞是「深」，作介詞片語 di dalam 是「在裡面」。' },
        { id: 'sk39', word: 'di atas', santai: 'di atas', syllables: 'di a·tas', zh: '在上面（對照 di bawah 在下面）', reflex: '描述桌面、樓層或高低位置關係。', exId: 'Paspornya ada di atas meja.', exZh: '護照在桌子上面。', trap: 'di bawah 表示在下方，也常讀作「低於某價格」。' },
        { id: 'sk40', word: 'antara', santai: 'di antara', syllables: 'an·ta·ra', zh: '在……之間（對照 di dekat 在附近）', reflex: '閱讀與定位必備：兩個地點、時間或選項之中。', exId: 'Hotelnya di antara bank dan kafe.', exZh: '飯店在銀行和咖啡廳之間。', trap: '常與 dan 連用：antara A dan B（在 A 與 B 之間）。' }
      ]
    },
    {
      id: 'questions_core',
      no: 5,
      title: '5. 疑問、指示與核心否定詞',
      icon: '❓',
      mission: '對話的發動機！隨時提問、指認眼前事物，並精準區分印尼語兩大否定詞。',
      reflexTip: '學會這 10 個詞，就能對世界提出任何問題，並避開 90% 初學者最常犯的 tidak/bukan 錯誤。',
      words: [
        { id: 'sk41', word: 'apa', santai: 'apa', syllables: 'a·pa', zh: '什麼（句首 apakah 表「是否」）', reflex: '問東西、問字義（Ini apa? 這是什麼？Artinya apa? 什麼意思？）。', exId: 'Ini makanan apa? Rasanya enak sekali!', exZh: '這是什麼食物？味道超好吃！', trap: 'apa 放句尾最自然（Kamu cari apa?），不必硬套英文倒裝。' },
        { id: 'sk42', word: 'siapa', santai: 'siapa', syllables: 'si·a·pa', zh: '誰', reflex: '問人名、問對方身分、問誰負責。', exId: 'Maaf, nama Bapak siapa?', exZh: '請問先生您貴姓大名？', trap: 'Siapa nama Anda?（正式）與 Nama kamu siapa?（日常）都正確。' },
        { id: 'sk43', word: 'di mana', santai: 'di mana', syllables: 'di ma·na', zh: '在哪裡（ke mana 去哪 / dari mana 從哪）', reflex: '問地點必備；一換前面介詞就能問「去哪」或「從哪來」。', exId: 'Permisi, stasiun MRT di mana ya?', exZh: '不好意思，請問 MRT 車站在哪裡？', trap: 'di mana 一定分開寫；放句首或句尾皆可。' },
        { id: 'sk44', word: 'kapan', santai: 'kapan', syllables: 'ka·pan', zh: '什麼時候', reflex: '約時間、問班次、問抵達日期。', exId: 'Kapan pesawatnya berangkat?', exZh: '班機什麼時候起飛？', trap: '問具體「幾點」要用 Jam berapa?，問日期/時機用 Kapan。' },
        { id: 'sk45', word: 'kenapa', santai: 'kenapa', baku: 'mengapa', syllables: 'ke·na·pa', zh: '為什麼', reflex: '日常對話 95% 用 kenapa；新聞書面則見 mengapa。', exId: 'Kenapa hari ini jalanan sepi sekali?', exZh: '為什麼今天路上這麼空曠？', trap: '搭配回答必接 karena / soalnya（因為）。' },
        { id: 'sk46', word: 'bagaimana', santai: 'gimana', syllables: 'ba·gai·ma·na', zh: '怎麼樣 / 如何', reflex: '問方法、問感想、提建議！口語必聽懂 gimana。', exId: 'Bagaimana cara bayar pakai QRIS? (口語: Gimana cara bayarnya?)', exZh: '要怎麼用 QRIS 付款？', trap: '口語幾乎都說 gimana，聽力反應一定要自動化！' },
        { id: 'sk47', word: 'ini', santai: 'ini', syllables: 'i·ni', zh: '這 / 這個', reflex: '遵循 D-M 後置法則！單獨放句首表主詞，修飾名詞時放「後面」：kopi ini。', exId: 'Berapa harga baju ini?', exZh: '這件衣服多少錢？', trap: '千萬不要說 ini baju（這衣服），必須說 baju ini！' },
        { id: 'sk48', word: 'itu', santai: 'itu', syllables: 'i·tu', zh: '那 / 那個', reflex: '與 ini 相同，修飾名詞時一律放名詞後方：meja itu（那張桌子）。', exId: 'Restoran itu sangat terkenal di Bandung.', exZh: '那家餐廳在萬隆非常有名。', trap: '閱讀長句常以 itu 收尾整個名詞片語（rumah besar yang baru itu）。' },
        { id: 'sk49', word: 'tidak', santai: 'nggak / gak', syllables: 'ti·dak', zh: '不（否定動詞/形容詞）', reflex: '看到動詞或形容詞要否定，立刻抓 tidak（口語 nggak/gak）！', exId: 'Saya tidak mengerti. (口語: Aku nggak ngerti.)', exZh: '我不明白。', trap: '絕對不能用 tidak 否定名詞！說「不是老師」要用 bukan。' },
        { id: 'sk50', word: 'bukan', santai: 'bukan', syllables: 'bu·kan', zh: '不是（否定名詞/身分）', reflex: '看到名詞、人名、職業身分要否定，條件反射只選 bukan！', exId: 'Dia bukan turis, dia tinggal di sini.', exZh: '他不是觀光客，他住在這裡。', trap: '也可用於反問確認：Enak, bukan?（很好吃，對吧？口語常用 kan?）。' }
      ]
    }
  ],

  // =========================================================================
  // 3. 20 Core High-Frequency Indonesian Verbs x Nuclear Fission Matrix
  // =========================================================================
  coreVerbs20: [
    {
      id: 'v01', root: 'pergi', santai: 'pergi', baku: 'pergi', zh: '去',
      seed: { id: 'Saya mau pergi.', zh: '我想去。' },
      fissions: [
        { tag: '+時間詞', id: 'Saya mau pergi besok pagi.', zh: '我想明天早上去。' },
        { tag: '+否定', id: 'Saya tidak mau pergi hari ini.', zh: '我今天不想去。' },
        { tag: '+轉折 tapi', id: 'Saya mau pergi, tapi tidak punya waktu.', zh: '我想去，但是沒有時間。' },
        { tag: '+因果 karena', id: 'Saya harus pergi sekarang karena ada rapat.', zh: '我現在必須走了，因為有會議。' },
        { tag: '+條件 kalau', id: 'Kalau kamu mau pergi, kita bisa pergi bersama.', zh: '如果你想去，我們可以一起去。' },
        { tag: '🗣️ 雅加達口語', id: 'Aku pengen pergi sih, tapi lagi nggak ada waktu.', zh: '我是滿想去的啦，但剛好沒時間。' }
      ]
    },
    {
      id: 'v02', root: 'datang', santai: 'datang / dateng', baku: 'datang', zh: '來 / 抵達',
      seed: { id: 'Dia mau datang.', zh: '他想來。' },
      fissions: [
        { tag: '+時間詞', id: 'Dia sudah datang kemarin sore.', zh: '他昨天傍晚就來了。' },
        { tag: '+否定', id: 'Teman saya belum datang sampai sekarang.', zh: '我朋友到現在還沒來。' },
        { tag: '+轉折 tapi', id: 'Dia mau datang, tapi jalannya macet sekali.', zh: '他想來，但是路上非常塞車。' },
        { tag: '+因果 karena', id: 'Saya datang lebih awal karena takut terlambat.', zh: '我提早來，因為怕遲到。' },
        { tag: '+條件 kalau', id: 'Kalau kamu bisa datang, kabari saya ya.', zh: '如果你能來，通知我一聲喔。' },
        { tag: '🗣️ 雅加達口語', id: 'Kok dia belum dateng juga ya?', zh: '他怎麼到現在還沒來啊？' }
      ]
    },
    {
      id: 'v03', root: 'mau', santai: 'mau / pengen', baku: 'ingin', zh: '想要 / 打算',
      seed: { id: 'Saya mau makan.', zh: '我想吃東西。' },
      fissions: [
        { tag: '+時間詞', id: 'Nanti malam saya mau makan sate ayam.', zh: '今晚我想吃雞肉沙嗲。' },
        { tag: '+否定', id: 'Saya tidak mau yang terlalu pedas.', zh: '我不要太辣的。' },
        { tag: '+轉折 tapi', id: 'Saya mau beli ini, tapi harganya terlalu mahal.', zh: '我想買這個，但價格太貴了。' },
        { tag: '+因果 karena', id: 'Saya mau istirahat karena capek sekali.', zh: '我想休息，因為非常累。' },
        { tag: '+條件 kalau', id: 'Kalau mau pesan sekarang, silakan scan QR ini.', zh: '如果想現在點餐，請掃這個 QR 碼。' },
        { tag: '🗣️ 雅加達口語', id: 'Aku lagi pengen es kopi susu aren deh.', zh: '我現在好想喝棕櫚糖拿鐵喔。' }
      ]
    },
    {
      id: 'v04', root: 'perlu', santai: 'perlu / butuh', baku: 'memerlukan', zh: '需要',
      seed: { id: 'Saya perlu bantuan.', zh: '我需要幫忙。' },
      fissions: [
        { tag: '+時間詞', id: 'Sekarang saya perlu istirahat sebentar.', zh: '我現在需要稍微休息一下。' },
        { tag: '+否定', id: 'Kamu tidak perlu khawatir, semuanya aman.', zh: '你不需要擔心，一切都很安全。' },
        { tag: '+轉折 tapi', id: 'Saya perlu uang tunai, tapi ATM-nya rusak.', zh: '我需要現金，但提款機壞了。' },
        { tag: '+因果 karena', id: 'Kita perlu payung karena langit sudah gelap.', zh: '我們需要雨傘，因為天已經黑了。' },
        { tag: '+條件 kalau', id: 'Kalau perlu sesuatu, langsung bilang saya ya.', zh: '如果需要什麼，直接跟我說喔。' },
        { tag: '📖 書面閱讀', id: 'Proyek ini memerlukan waktu sekitar dua minggu.', zh: '這個專案需要大約兩週時間。' }
      ]
    },
    {
      id: 'v05', root: 'bisa', santai: 'bisa', baku: 'dapat', zh: '能 / 會 / 可以',
      seed: { id: 'Saya bisa bicara bahasa Indonesia.', zh: '我會說印尼語。' },
      fissions: [
        { tag: '+時間詞', id: 'Sekarang saya sudah bisa membaca berita sederhana.', zh: '現在我已經能讀簡單的新聞了。' },
        { tag: '+否定', id: 'Maaf, saya tidak bisa ikut rapat besok.', zh: '抱歉，我明天無法參加會議。' },
        { tag: '+轉折 tapi', id: 'Saya bisa mengerti, tapi masih agak lambat bicara.', zh: '我聽得懂，但說話還是有點慢。' },
        { tag: '+因果 karena', id: 'Bisa bayar pakai QRIS karena dompet saya tertinggal.', zh: '可以用 QRIS 付嗎，因為我錢包忘記帶了。' },
        { tag: '+條件 kalau', id: 'Kalau bicara lebih pelan, saya bisa paham.', zh: '如果說慢一點，我就能聽懂。' },
        { tag: '📖 書面閱讀', id: 'Penumpang dapat membeli tiket melalui aplikasi.', zh: '乘客可以透過應用程式購票。' }
      ]
    },
    {
      id: 'v06', root: 'punya', santai: 'punya', baku: 'mempunyai / memiliki', zh: '有 / 擁有',
      seed: { id: 'Saya punya ide.', zh: '我有一個點子。' },
      fissions: [
        { tag: '+時間詞', id: 'Hari ini saya tidak punya jadwal sore.', zh: '我今天下午沒有行程。' },
        { tag: '+否定', id: 'Maaf, saya tidak punya uang kecil.', zh: '不好意思，我沒有零錢。' },
        { tag: '+轉折 tapi', id: 'Dia punya banyak buku, tapi belum sempat baca.', zh: '他有很多書，但還沒空看。' },
        { tag: '+因果 karena', id: 'Saya senang karena punya teman baru di Surabaya.', zh: '我很開心，因為在泗水有了新朋友。' },
        { tag: '+條件 kalau', id: 'Kalau kamu punya rekomendasi restoran, kasih tahu ya.', zh: '如果你有推薦的餐廳，告訴我喔。' },
        { tag: '📖 書面閱讀', id: 'Indonesia memiliki lebih dari tujuh belas ribu pulau.', zh: '印尼擁有超過一萬七千座島嶼。' }
      ]
    },
    {
      id: 'v07', root: 'tahu', santai: 'tahu', baku: 'mengetahui', zh: '知道 / 了解',
      seed: { id: 'Saya tahu tempat itu.', zh: '我知道那個地方。' },
      fissions: [
        { tag: '+時間詞', id: 'Saya baru tahu berita itu hari ini.', zh: '我今天才知道那個消息。' },
        { tag: '+否定', id: 'Maaf, saya tidak tahu jalan ke sana.', zh: '不好意思，我不知道去那裡的路。' },
        { tag: '+轉折 tapi', id: 'Saya tahu namanya, tapi lupa wajahnya.', zh: '我知道他的名字，但忘了他的長相。' },
        { tag: '+因果 karena', id: 'Saya tahu kafe ini karena teman saya sering ke sini.', zh: '我知道這家咖啡店，因為我朋友常來。' },
        { tag: '+條件 kalau', id: 'Kalau kamu tidak tahu artinya, coba tebak dulu dari konteksnya.', zh: '如果你不知道意思，先試著從語境猜猜看。' },
        { tag: '🗣️ 雅加達口語', id: 'Aku nggak tahu deh dia jadi ikut atau nggak.', zh: '我也不知道他到底會不會去欸。' }
      ]
    },
    {
      id: 'v08', root: 'pikir', santai: 'pikir / mikir', baku: 'berpikir', zh: '想 / 認為 / 思考',
      seed: { id: 'Saya pikir itu bagus.', zh: '我覺得那很好。' },
      fissions: [
        { tag: '+時間詞', id: 'Saya masih berpikir tentang tawaran itu.', zh: '我還在考慮那個提議。' },
        { tag: '+否定', id: 'Jangan terlalu banyak berpikir, coba bicara saja!', zh: '別想太多，直接開口說就對了！' },
        { tag: '+轉折 tapi', id: 'Awalnya saya pikir susah, tapi ternyata mudah.', zh: '一開始我以為很難，但其實很簡單。' },
        { tag: '+因果 karena', id: 'Saya pikir kita harus berangkat sekarang karena sudah sore.', zh: '我覺得我們現在得走了，因為已經傍晚了。' },
        { tag: '+條件 kalau', id: 'Kalau dipikir-pikir, metode ini jauh lebih cepat.', zh: '仔細想想，這個方法快多了。' },
        { tag: '📖 書面閱讀', id: 'Kita perlu berpikir secara tenang sebelum mengambil keputusan.', zh: '做決定前我們需要冷靜思考。' }
      ]
    },
    {
      id: 'v09', root: 'buat', santai: 'bikin', baku: 'membuat', zh: '做 / 製作 / 造成',
      seed: { id: 'Saya mau buat kopi.', zh: '我想泡咖啡。' },
      fissions: [
        { tag: '+時間詞', id: 'Kemarin saya membuat catatan belajar sendiri.', zh: '昨天我自己做了學習筆記。' },
        { tag: '+否定', id: 'Jangan buat masalah yang tidak perlu.', zh: '不要製造不必要的麻煩。' },
        { tag: '+轉折 tapi', id: 'Saya mau buat laporan, tapi Wi-Fi kantor mati.', zh: '我想做報告，但辦公室 Wi-Fi 斷了。' },
        { tag: '+因果 karena', id: 'Hujan ini membuat jalanan sangat licin.', zh: '這場雨讓路面變得非常滑。' },
        { tag: '+條件 kalau', id: 'Kalau kita membuat jadwal rutin, belajar jadi lebih ringan.', zh: '如果我們制定固定排程，學習會更輕鬆。' },
        { tag: '🗣️ 雅加達口語', id: 'Bikin penasaran banget sih ceritanya!', zh: '這個故事真的讓人超好奇的啦！' }
      ]
    },
    {
      id: 'v10', root: 'ambil', santai: 'ambil', baku: 'mengambil', zh: '拿 / 取 / 拍(照)',
      seed: { id: 'Saya mau ambil barang.', zh: '我想去拿東西。' },
      fissions: [
        { tag: '+時間詞', id: 'Nanti sore saya ambil paket di resepsionis.', zh: '今天傍晚我去櫃檯領包裹。' },
        { tag: '+否定', id: 'Saya belum mengambil uang di ATM.', zh: '我還沒去提款機領錢。' },
        { tag: '+轉折 tapi', id: 'Saya mau ambil foto, tapi baterai ponsel habis.', zh: '我想拍照，但手機沒電了。' },
        { tag: '+因果 karena', id: 'Dia mengambil payung karena mendung.', zh: '他拿了雨傘，因為陰天了。' },
        { tag: '+條件 kalau', id: 'Kalau kamu ke dapur, tolong ambilkan air minum ya.', zh: '如果你去廚房，幫我拿杯水好嗎？' },
        { tag: '📖 書面閱讀', id: 'Pemerintah mengambil langkah baru untuk mengurangi kemacetan.', zh: '政府採取新措施以減緩塞車。' }
      ]
    },
    {
      id: 'v11', root: 'bawa', santai: 'bawa', baku: 'membawa', zh: '攜帶 / 帶來',
      seed: { id: 'Saya bawa tas kecil.', zh: '我帶了一個小包包。' },
      fissions: [
        { tag: '+時間詞', id: 'Besok saya akan membawa oleh-oleh dari Bali.', zh: '明天我會帶峇里島的伴手禮。' },
        { tag: '+否定', id: 'Aduh, saya lupa tidak bawa jaket.', zh: '哎呀，我忘記帶外套了。' },
        { tag: '+轉折 tapi', id: 'Saya bawa laptop, tapi chargernya ketinggalan di rumah.', zh: '我帶了筆電，但充電器忘在家裡。' },
        { tag: '+因果 karena', id: 'Bawa botol minum sendiri supaya lebih hemat.', zh: '自己帶水壺比較省錢。' },
        { tag: '+條件 kalau', id: 'Kalau bawa koper besar, lebih nyaman naik taksi.', zh: '如果帶大行李箱，搭計程車比較舒服。' },
        { tag: '📖 書面閱讀', id: 'Perubahan ini membawa dampak positif bagi pelaku usaha kecil.', zh: '這項改變為小型商家帶來正面影響。' }
      ]
    },
    {
      id: 'v12', root: 'kasih', santai: 'kasih', baku: 'memberi / memberikan', zh: '給 / 告訴(kasih tahu)',
      seed: { id: 'Tolong kasih saya waktu.', zh: '請給我一點時間。' },
      fissions: [
        { tag: '+時間詞', id: 'Tadi sopir sudah kasih tahu lokasi parkirnya.', zh: '剛剛司機已經告訴我停車位置了。' },
        { tag: '+否定', id: 'Jangan kasih terlalu banyak gula ya.', zh: '不要加太多糖喔。' },
        { tag: '+轉折 tapi', id: 'Dia kasih alamat, tapi titiknya kurang jelas.', zh: '他給了地址，但定位點不太清楚。' },
        { tag: '+因果 karena', id: 'Saya kasih tip karena pelayanannya sangat ramah.', zh: '我給了小費，因為服務非常親切。' },
        { tag: '+條件 kalau', id: 'Kalau sudah sampai, tolong kasih kabar ya.', zh: '如果到了，請報個平安喔。' },
        { tag: '📖 書面閱讀', id: 'Aplikasi ini memberikan informasi jadwal kereta secara langsung.', zh: '這個應用程式即時提供火車時刻資訊。' }
      ]
    },
    {
      id: 'v13', root: 'pakai', santai: 'pakai / pake', baku: 'memakai', zh: '使用 / 穿戴',
      seed: { id: 'Saya pakai jaket biru.', zh: '我穿藍色外套。' },
      fissions: [
        { tag: '+時間詞', id: 'Sekarang banyak warung sudah pakai QRIS.', zh: '現在很多小吃攤都已經用 QRIS 了。' },
        { tag: '+否定', id: 'Saya pesan mie goreng tidak pakai udang ya.', zh: '我點炒麵不要加蝦喔。' },
        { tag: '+轉折 tapi', id: 'Saya mau pakai aplikasi ini, tapi sinyalnya lemah.', zh: '我想用這個 App，但訊號很弱。' },
        { tag: '+因果 karena', id: 'Saya pakai sepatu olahraga karena mau jalan jauh.', zh: '我穿運動鞋，因為要走很多路。' },
        { tag: '+條件 kalau', id: 'Kalau pakai MRT, dari sini hanya sepuluh menit.', zh: '如果搭 MRT，從這裡只要十分鐘。' },
        { tag: '🗣️ 雅加達口語', id: 'Bisa bayar pake QRIS nggak, Kak?', zh: '請問可以用 QRIS 付款嗎？' }
      ]
    },
    {
      id: 'v14', root: 'cari', santai: 'cari', baku: 'mencari', zh: '尋找',
      seed: { id: 'Saya sedang cari hotel.', zh: '我正在找飯店。' },
      fissions: [
        { tag: '+時間詞', id: 'Dari pagi saya mencari kunci motor.', zh: '從早上起我就在找機車鑰匙。' },
        { tag: '+否定', id: 'Kamu cari apa? Kenapa belum ketemu?', zh: '你在找什麼？怎麼還沒找到？' },
        { tag: '+轉折 tapi', id: 'Saya cari kopi tanpa gula, tapi semuanya manis.', zh: '我找無糖咖啡，但全部都是甜的。' },
        { tag: '+因果 karena', id: 'Kita cari tempat duduk dulu karena kafe ini ramai.', zh: '我們先找座位，因為這家咖啡廳很多人。' },
        { tag: '+條件 kalau', id: 'Kalau mencari makanan lokal, coba datang ke pasar malam.', zh: '如果想找在地美食，試試去夜市吧。' },
        { tag: '📖 書面閱讀', id: 'Banyak wisatawan mencari pengalaman budaya yang autentik.', zh: '許多旅客尋找原汁原味的文化體驗。' }
      ]
    },
    {
      id: 'v15', root: 'lihat', santai: 'lihat / liat', baku: 'melihat', zh: '看 / 瞧見',
      seed: { id: 'Boleh saya lihat menunya?', zh: '我可以看菜單嗎？' },
      fissions: [
        { tag: '+時間詞', id: 'Saya belum melihat pesan kamu di WhatsApp.', zh: '我還沒看到你的 WhatsApp 訊息。' },
        { tag: '+否定', id: 'Di sini gelap sekali, saya tidak bisa lihat jelas.', zh: '這裡好暗，我看不清楚。' },
        { tag: '+轉折 tapi', id: 'Saya sudah lihat peta, tapi masih bingung arahnya.', zh: '我已經看過地圖，但還是搞不清方向。' },
        { tag: '+因果 karena', id: 'Saya melihat jam terus karena takut ketinggalan kereta.', zh: '我一直看錶，因為怕錯過火車。' },
        { tag: '+條件 kalau', id: 'Kalau dilihat dari harganya, barang ini cukup murah.', zh: '從價格來看，這個商品相當便宜。' },
        { tag: '🗣️ 雅加達口語', id: 'Coba liat deh, pemandangannya keren banget!', zh: '你快看啦，這風景超帥的！' }
      ]
    },
    {
      id: 'v16', root: 'kerja', santai: 'kerja', baku: 'bekerja', zh: '工作 / 運作',
      seed: { id: 'Saya kerja di Jakarta.', zh: '我在雅加達工作。' },
      fissions: [
        { tag: '+時間詞', id: 'Hari ini saya kerja dari kafe saja.', zh: '今天我就在咖啡廳遠距工作。' },
        { tag: '+否定', id: 'Besok hari Minggu, saya tidak kerja.', zh: '明天星期天，我不用上班。' },
        { tag: '+轉折 tapi', id: 'Dia bekerja sangat keras, tapi selalu tetap santai.', zh: '他工作非常努力，但總是保持從容。' },
        { tag: '+因果 karena', id: 'Saya belajar bahasa Indonesia karena ingin bekerja sama dengan tim lokal.', zh: '我學印尼語是因為想和當地團隊合作。' },
        { tag: '+條件 kalau', id: 'Kalau sudah selesai kerja, kita makan malam yuk.', zh: '如果下班了，我們去吃晚餐吧。' },
        { tag: '📖 書面閱讀', id: 'Sistem pembayaran digital ini bekerja dengan cepat dan aman.', zh: '這套數位支付系統運作迅速且安全。' }
      ]
    },
    {
      id: 'v17', root: 'tunggu', santai: 'tunggu', baku: 'menunggu', zh: '等待',
      seed: { id: 'Tolong tunggu sebentar.', zh: '請稍等一下。' },
      fissions: [
        { tag: '+時間詞', id: 'Saya sudah menunggu dua puluh menit di sini.', zh: '我已經在這裡等了二十分鐘。' },
        { tag: '+否定', id: 'Jangan tunggu saya kalau kamu mau berangkat duluan.', zh: '如果你想先出發，別等我。' },
        { tag: '+轉折 tapi', id: 'Saya menunggu balasan, tapi belum ada kabar.', zh: '我在等回覆，但還沒有消息。' },
        { tag: '+因果 karena', id: 'Kita tunggu di dalam saja karena di luar panas sekali.', zh: '我們在裡面等吧，因為外面非常熱。' },
        { tag: '+條件 kalau', id: 'Kalau harus menunggu lama, saya pesan minum dulu ya.', zh: '如果要等很久，我先點杯飲料喔。' },
        { tag: '🗣️ 雅加達口語', id: 'Bentar ya, aku lagi nunggu ojol di depan.', zh: '等一下喔，我正在前面等摩的。' }
      ]
    },
    {
      id: 'v18', root: 'rasa', santai: 'rasa / ngerasa', baku: 'merasa', zh: '感覺 / 覺得 / 味道',
      seed: { id: 'Saya merasa lebih baik.', zh: '我感覺好多了。' },
      fissions: [
        { tag: '+時間詞', id: 'Hari ini saya merasa jauh lebih percaya diri.', zh: '今天我覺得更有自信了。' },
        { tag: '+否定', id: 'Saya merasa tempat ini tidak terlalu mahal.', zh: '我覺得這個地方不會太貴。' },
        { tag: '+轉折 tapi', id: 'Badan saya agak capek, tapi hati saya senang.', zh: '身體有點累，但心情很開心。' },
        { tag: '+因果 karena', id: 'Saya merasa lapar karena tadi pagi belum sarapan.', zh: '我覺得餓了，因為今天早上還沒吃早餐。' },
        { tag: '+條件 kalau', id: 'Kalau merasa kurang enak badan, segera istirahat ya.', zh: '如果覺得身體不舒服，趕快休息喔。' },
        { tag: '📖 書面閱讀', id: 'Banyak pembaca merasa cerita ini sangat dekat dengan kehidupan sehari-hari.', zh: '許多讀者覺得這個故事非常貼近日常生活。' }
      ]
    },
    {
      id: 'v19', root: 'bilang', santai: 'bilang', baku: 'mengatakan / berkata', zh: '說 / 告訴',
      seed: { id: 'Dia bilang begitu.', zh: '他是這麼說的。' },
      fissions: [
        { tag: '+時間詞', id: 'Tadi dokter bilang saya harus banyak minum air.', zh: '剛剛醫生說我必須多喝水。' },
        { tag: '+否定', id: 'Dia tidak bilang kapan akan pulang.', zh: '他沒說什麼時候回來。' },
        { tag: '+轉折 tapi', id: 'Sopir bilang dekat, tapi ternyata tiga puluh menit.', zh: '司機說很近，但其實要三十分鐘。' },
        { tag: '+因果 karena', id: 'Saya bilang terima kasih karena dia sangat membantu.', zh: '我跟他說謝謝，因為他幫了大忙。' },
        { tag: '+條件 kalau', id: 'Kalau ada yang kurang jelas, langsung bilang saja.', zh: '如果有不清楚的地方，直接說就好。' },
        { tag: '📖 書面閱讀', id: 'Kepala stasiun mengatakan bahwa layanan sudah kembali normal.', zh: '站長表示服務已恢復正常。' }
      ]
    },
    {
      id: 'v20', root: 'taruh', santai: 'taruh / taro', baku: 'meletakkan', zh: '放 / 放置',
      seed: { id: 'Taruh di sini saja.', zh: '放這裡就好。' },
      fissions: [
        { tag: '+時間詞', id: 'Tadi saya taruh kunci di atas meja.', zh: '剛剛我把鑰匙放在桌子上了。' },
        { tag: '+否定', id: 'Jangan taruh tas di lantai, nanti kotor.', zh: '不要把包包放地上，待會髒了。' },
        { tag: '+轉折 tapi', id: 'Saya ingat taruh di tas, tapi sekarang tidak ada.', zh: '我記得放包包裡了，但現在不見了。' },
        { tag: '+因果 karena', id: 'Taruh di kulkas supaya tetap dingin dan segar.', zh: '放進冰箱裡，好保持冰涼新鮮。' },
        { tag: '+條件 kalau', id: 'Kalau paket sudah datang, tolong taruh di lobi ya.', zh: '如果包裹到了，請放在大廳喔。' },
        { tag: '📖 書面閱讀', id: 'Silakan meletakkan barang bawaan di tempat yang disediakan.', zh: '請將隨身物品放置於指定位置。' }
      ]
    }
  ],

  // =========================================================================
  // 4. Golden Starters & 24 High-Frequency Communication/Reading Chunks
  // =========================================================================
  chunks: [
    // Category 1: 觀點黃金起手式
    {
      id: 'ch01', category: '觀點起手式', baku: 'Menurut saya, ...', santai: 'Menurutku sih, ...', zh: '我覺得……／依我看……',
      usage: '職場與聊天接過話語權的第一起手式，完全不卡詞！',
      subs: [
        { id: 'Menurut saya, ide itu sangat bagus.', zh: '我覺得那個點子非常好。' },
        { id: 'Menurut saya, kita sebaiknya tunggu sebentar.', zh: '依我看，我們最好先等一下。' },
        { id: 'Menurutku sih, makanan di warung itu lebih enak.', zh: '我覺得那家小攤的食物比較好吃。' }
      ]
    },
    {
      id: 'ch02', category: '觀點起手式', baku: 'Saya rasa ...', santai: 'Kayaknya ...', zh: '我感覺……／好像……',
      usage: '表達直覺判斷與委婉意見；口語 kayaknya（好像）出場率極高！',
      subs: [
        { id: 'Saya rasa harganya terlalu mahal.', zh: '我覺得價格太貴了。' },
        { id: 'Kayaknya hari ini bakal hujan deh.', zh: '今天好像會下雨欸。' },
        { id: 'Saya rasa kita perlu lebih banyak waktu.', zh: '我覺得我們需要更多時間。' }
      ]
    },
    {
      id: 'ch03', category: '觀點起手式', baku: 'Setahu saya, ...', santai: 'Setahu aku, ...', zh: '據我所知……',
      usage: '分享資訊時保留彈性，聽起來像受過良好教育的母語者。',
      subs: [
        { id: 'Setahu saya, toko itu tutup jam sembilan.', zh: '據我所知，那家店九點關門。' },
        { id: 'Setahu saya, mereka sudah pindah ke Bandung.', zh: '據我所知，他們已經搬去萬隆了。' },
        { id: 'Setahu saya, tiketnya bisa dibeli online.', zh: '據我所知，門票可以在網路上買。' }
      ]
    },
    {
      id: 'ch04', category: '觀點起手式', baku: 'Yang penting ...', santai: 'Yang penting ...', zh: '重要的是……',
      usage: '收斂討論焦點、安撫對方情緒的超高頻語塊。',
      subs: [
        { id: 'Yang penting kita sampai dengan selamat.', zh: '重要的是我們平安抵達。' },
        { id: 'Yang penting jangan takut salah saat bicara.', zh: '重要的是開口說時不要怕犯錯。' },
        { id: 'Yang penting harganya jelas sejak awal.', zh: '重要的是價格從一開始就講清楚。' }
      ]
    },
    {
      id: 'ch05', category: '觀點起手式', baku: 'Maksud saya ...', santai: 'Maksudku ...', zh: '我的意思是……',
      usage: '對方沒聽懂或你想補充澄清時的溝通救命語塊。',
      subs: [
        { id: 'Maksud saya, kita bertemu di pintu utara.', zh: '我的意思是，我們在北門見面。' },
        { id: 'Maksud saya bukan mahal, tapi porsinya kecil.', zh: '我的意思不是貴，而是份量太小。' },
        { id: 'Maksudku, kamu nggak perlu buru-buru.', zh: '我的意思是，你不用趕時間。' }
      ]
    },
    // Category 2: 條件與保留
    {
      id: 'ch06', category: '條件與保留', baku: 'Tergantung ...', santai: 'Tergantung ... sih', zh: '視……而定（It depends on...）',
      usage: '萬用緩衝回覆，直接接名詞或子句即可。',
      subs: [
        { id: 'Tergantung cuaca besok ya.', zh: '看明天的天氣喔。' },
        { id: 'Tergantung jadwal kerja saya minggu ini.', zh: '視我這週的工作行程而定。' },
        { id: 'Tergantung kamu mau makan pedas atau tidak.', zh: '看你想不想吃辣囉。' }
      ]
    },
    {
      id: 'ch07', category: '條件與保留', baku: 'Saya kurang yakin apakah ...', santai: 'Aku nggak yakin ...', zh: '我不確定是否……',
      usage: '比直接說「我不知道」更禮貌且具專業度！',
      subs: [
        { id: 'Saya kurang yakin apakah itu ide yang bagus.', zh: '我不太確定那是個好主意。' },
        { id: 'Saya kurang yakin apakah dia akan datang.', zh: '我不確定他會不會來。' },
        { id: 'Aku nggak yakin kita punya cukup waktu.', zh: '我不確定我們時間夠不夠。' }
      ]
    },
    {
      id: 'ch08', category: '條件與保留', baku: 'Sebenarnya saya mau ..., tetapi ...', santai: 'Sebenernya aku mau ..., tapi ...', zh: '其實我想……，但是……',
      usage: '委婉拒絕邀約或說明苦衷的黃金公式。',
      subs: [
        { id: 'Sebenarnya saya mau ikut, tetapi besok ada rapat pagi.', zh: '其實我想參加，但明天早上有會議。' },
        { id: 'Sebenernya aku mau beli, tapi uangnya belum cukup.', zh: '其實我想買，但錢還不夠。' },
        { id: 'Sebenarnya saya mau tinggal lebih lama, tetapi cuti sudah habis.', zh: '其實我想多待幾天，但特休用完了。' }
      ]
    },
    {
      id: 'ch09', category: '條件與保留', baku: 'Kalau tidak salah, ...', santai: 'Kalau nggak salah, ...', zh: '如果我沒記錯的話……',
      usage: '回憶資訊、路線、時間時超常用的自然起手式。',
      subs: [
        { id: 'Kalau tidak salah, stasiunnya di sebelah kanan.', zh: '沒記錯的話，車站在右邊。' },
        { id: 'Kalau nggak salah, harganya dua puluh lima ribu.', zh: '沒記錯的話，價格是兩萬五盾。' },
        { id: 'Kalau tidak salah, kita pernah bertemu di Jakarta.', zh: '如果我沒記錯，我們在雅加達見過。' }
      ]
    },
    // Category 3: 解釋與情緒推進
    {
      id: 'ch10', category: '解釋與推進', baku: 'Masalahnya adalah ...', santai: 'Masalahnya tuh ... / Soalnya ...', zh: '問題在於……／因為……',
      usage: '點出核心困難！口語 soalnya 幾乎每三句對話就會出現一次。',
      subs: [
        { id: 'Masalahnya adalah jalan menuju bandara sangat macet.', zh: '問題在於去機場的路非常塞。' },
        { id: 'Maaf telat, soalnya tadi hujan deras banget.', zh: '抱歉遲到了，因為剛剛雨超大。' },
        { id: 'Masalahnya, toko ini hanya menerima pembayaran QRIS.', zh: '問題是，這家店只接受 QRIS 付款。' }
      ]
    },
    {
      id: 'ch11', category: '解釋與推進', baku: 'Oleh karena itu, ...', santai: 'Makanya ...', zh: '因此……／難怪……',
      usage: '書面閱讀見 oleh karena itu，口語必聽懂 makanya！',
      subs: [
        { id: 'Hujan sangat deras; oleh karena itu, acara ditunda.', zh: '雨下得非常大，因此活動延期。' },
        { id: 'Oh, jalan ini ditutup! Makanya tadi macet banget.', zh: '喔這條路封閉了！難怪剛剛那麼塞。' },
        { id: 'Makanya, besok kita berangkat lebih pagi ya.', zh: '所以嘛，明天我們早點出門喔。' }
      ]
    },
    {
      id: 'ch12', category: '解釋與推進', baku: 'Untungnya ...', santai: 'Untungnya ...', zh: '幸好……',
      usage: '講生活經歷、旅遊小驚險時必備的轉折情緒詞。',
      subs: [
        { id: 'Untungnya saya bawa payung hari ini.', zh: '幸好我今天帶了雨傘。' },
        { id: 'Untungnya keretanya belum berangkat.', zh: '幸好火車還沒開。' },
        { id: 'Untungnya sopirnya sangat sabar dan ramah.', zh: '幸好司機非常有耐心又親切。' }
      ]
    },
    {
      id: 'ch13', category: '解釋與推進', baku: 'Sayangnya ...', santai: 'Sayangnya ...', zh: '可惜的是……',
      usage: '與 untungnya 成對，委婉帶出遺憾消息。',
      subs: [
        { id: 'Sayangnya tiket untuk hari Sabtu sudah habis.', zh: '可惜星期六的票已經賣完了。' },
        { id: 'Sayangnya saya tidak bisa hadir malam ini.', zh: '可惜我今晚無法出席。' },
        { id: 'Sayangnya menu favorit saya sedang kosong.', zh: '可惜我最愛的餐點剛好賣完。' }
      ]
    },
    // Category 4: 互動與溝通修復
    {
      id: 'ch14', category: '互動與修復', baku: 'Bagaimana kalau kita ...?', santai: 'Gimana kalau kita ...?', zh: '不如我們……怎麼樣？',
      usage: '提出具體方案、約吃飯、調整行程最強語塊。',
      subs: [
        { id: 'Bagaimana kalau kita makan siang di dekat sini?', zh: '不如我們在附近吃午餐怎麼樣？' },
        { id: 'Gimana kalau kita ketemu jam empat sore?', zh: '我們下午四點見怎麼樣？' },
        { id: 'Bagaimana kalau kita coba naik MRT saja?', zh: '我們直接試試搭 MRT 怎麼樣？' }
      ]
    },
    {
      id: 'ch15', category: '互動與修復', baku: 'Apakah boleh kalau ...?', santai: 'Boleh nggak kalau ...?', zh: '如果……可以嗎？',
      usage: '禮貌徵求同意（改口味、換座位、拍照、晚點結帳）。',
      subs: [
        { id: 'Apakah boleh kalau saya duduk di dekat jendela?', zh: '如果我坐窗邊可以嗎？' },
        { id: 'Boleh nggak kalau kopinya sedikit es saja?', zh: '咖啡只要少冰可以嗎？' },
        { id: 'Boleh nggak kalau kita bayar terpisah?', zh: '我們可以分開結帳嗎？' }
      ]
    },
    {
      id: 'ch16', category: '互動與修復', baku: 'Bisa diulangi lebih pelan?', santai: 'Boleh diulang pelan-pelan, Kak?', zh: '可以慢一點再說一次嗎？',
      usage: '真實聽力實戰第一救命句！千萬別假裝聽懂。',
      subs: [
        { id: 'Maaf, bisa diulangi lebih pelan?', zh: '不好意思，可以慢一點再說一次嗎？' },
        { id: 'Maaf, saya masih belajar bahasa Indonesia, bisa bicara lebih pelan?', zh: '不好意思，我還在學印尼語，可以說慢一點嗎？' },
        { id: 'Boleh diulang harganya berapa tadi, Mas?', zh: '請問剛才說價格是多少，可以再說一次嗎？' }
      ]
    },
    {
      id: 'ch17', category: '互動與修復', baku: 'Artinya apa ya?', santai: 'Itu artinya apa sih?', zh: '那是什麼意思啊？',
      usage: '把母語者直接變成你的免費老師！',
      subs: [
        { id: 'Kata "macet" artinya apa ya?', zh: '「macet」這個字是什麼意思？' },
        { id: 'Maaf, kalimat ini artinya apa ya?', zh: '不好意思，這句話是什麼意思？' },
        { id: 'Bahasa Indonesianya "receipt" apa ya?', zh: '「收據」的印尼文怎麼說？' }
      ]
    },
    {
      id: 'ch18', category: '互動與修復', baku: 'Jadi, kita sepakat ...?', santai: 'Jadi, fix ya ...?', zh: '所以我們說定了……對吧？',
      usage: '對話收尾前重述時間地點，避免誤會！口語 fix 超常見。',
      subs: [
        { id: 'Jadi, kita bertemu jam dua di depan stasiun ya?', zh: '所以我們兩點在車站前面見對吧？' },
        { id: 'Jadi, totalnya lima puluh ribu rupiah, benar?', zh: '所以總共是五萬印尼盾，對嗎？' },
        { id: 'Jadi, fix ya kita berangkat besok pagi?', zh: '那確定囉，我們明天早上出發？' }
      ]
    },
    // Category 5: 閱讀高頻邏輯框架
    {
      id: 'ch19', category: '閱讀邏輯框架', baku: 'Selain itu, ...', santai: 'Selain itu, ...', zh: '除此之外……',
      usage: '印尼新聞、文章與簡報最高頻的資訊疊加路標詞！',
      subs: [
        { id: 'MRT cepat dan bersih. Selain itu, harganya juga terjangkau.', zh: 'MRT 又快又乾淨。除此之外，票價也很親民。' },
        { id: 'Selain itu, pengunjung juga bisa mencoba kuliner khas daerah.', zh: '除此之外，遊客也可以品嘗在地特色美食。' },
        { id: 'Selain kopi, kafe ini juga menjual roti buatan sendiri.', zh: '除了咖啡之外，這家咖啡廳也賣手工麵包。' }
      ]
    },
    {
      id: 'ch20', category: '閱讀邏輯框架', baku: 'Meskipun demikian, ...', santai: 'Meski begitu, ...', zh: '儘管如此……',
      usage: '閱讀段落大轉折訊號：立刻預告作者要提出反面或補充觀點。',
      subs: [
        { id: 'Biayanya cukup tinggi. Meskipun demikian, kualitasnya sangat baik.', zh: '費用相當高。儘管如此，品質非常好。' },
        { id: 'Meskipun demikian, banyak warga tetap memilih transportasi umum.', zh: '儘管如此，許多市民仍選擇大眾運輸。' },
        { id: 'Meski begitu, kita tetap harus memeriksa jadwal terbaru.', zh: '話雖如此，我們仍必須確認最新時刻表。' }
      ]
    },
    {
      id: 'ch21', category: '閱讀邏輯框架', baku: 'Dengan kata lain, ...', santai: 'Intinya, ...', zh: '換句話說……／總之……',
      usage: '閱讀時看到這個框架，後面就是作者幫你整理好的白話大意！',
      subs: [
        { id: 'Dengan kata lain, kita harus mendaftar sebelum hari Jumat.', zh: '換句話說，我們必須在週五前報名。' },
        { id: 'Intinya, kita fokus dulu pada kata-kata yang paling sering muncul.', zh: '總之，我們先聚焦在最常出現的詞彙。' },
        { id: 'Dengan kata lain, metode ini menghemat banyak waktu.', zh: '換句話說，這個方法省下大量時間。' }
      ]
    },
    {
      id: 'ch22', category: '閱讀邏輯框架', baku: 'Pada akhirnya, ...', santai: 'Akhirnya, ...', zh: '最終……／最後終於……',
      usage: '故事與新聞報導收尾結論的核心標記。',
      subs: [
        { id: 'Pada akhirnya, mereka berhasil menyelesaikan proyek tepat waktu.', zh: '最終，他們成功準時完成了專案。' },
        { id: 'Akhirnya, setelah mencari setengah jam, kami menemukan warung itu.', zh: '最後找了半小時，我們終於找到那家小吃攤。' },
        { id: 'Pada akhirnya, kebiasaan harian lebih penting daripada bakat.', zh: '到頭來，每天的習慣比天賦更重要。' }
      ]
    },
    {
      id: 'ch23', category: '閱讀邏輯框架', baku: 'Berdasarkan ...', santai: 'Dari ...', zh: '根據……',
      usage: '新聞報導、公告與商務報告每篇必出現的引用開頭。',
      subs: [
        { id: 'Berdasarkan laporan cuaca, sore ini akan turun hujan.', zh: '根據天氣預報，今天傍晚將會下雨。' },
        { id: 'Berdasarkan pengalaman saya, belajar lewat cerita jauh lebih menyenangkan.', zh: '根據我的經驗，透過故事學習有趣得多。' },
        { id: 'Berdasarkan data terbaru, pengguna QRIS terus meningkat.', zh: '根據最新數據，QRIS 使用者持續成長。' }
      ]
    },
    {
      id: 'ch24', category: '閱讀邏輯框架', baku: 'Tidak hanya ..., tetapi juga ...', santai: 'Bukan cuma ..., tapi juga ...', zh: '不僅……而且也……',
      usage: '高階閱讀與口語最有說服力的對稱骨架！',
      subs: [
        { id: 'Bahasa Indonesia tidak hanya mudah dibaca, tetapi juga menyenangkan untuk dipelajari.', zh: '印尼語不僅好讀，學起來也很有趣。' },
        { id: 'Bukan cuma murah, tapi rasanya juga enak banget!', zh: '不只便宜，而且味道也超讚！' },
        { id: 'Aplikasi ini tidak hanya untuk pesan ojek, tetapi juga untuk pesan makanan.', zh: '這個 App 不只能叫摩的，還能叫外送美食。' }
      ]
    }
  ],

  // =========================================================================
  // 5. Parallel Bilingual Stories (Mode A: 防查字典平行對照神作閱讀)
  // =========================================================================
  parallelStories: [
    {
      id: 'ps-01',
      title: 'Pagi yang Kacau di Jakarta（雅加達混亂的早晨）',
      level: 'A1–A2 · 都市生活喜劇（呼應報告經典場景）',
      icon: '🚌',
      summary: '睡過頭、抓起毛衣衝出門卻在車上發現穿反，一路靠 Gojek、MRT 與熱心路人化解早晨危機！充滿超高頻日常對話與骨架詞。',
      paragraphs: [
        {
          no: 1,
          zh: '今天早上我睡過頭了，因為昨晚我看電影看到很晚。我看了一眼手機，已經七點半了！我的會議八點半在市中心開始，所以我立刻從床上跳起來，抓起一件藍色毛衣，也沒吃早餐就衝出門。',
          id: 'Pagi ini saya bangun kesiangan karena tadi malam saya menonton film sampai larut. Saya melihat ponsel, dan ternyata sudah jam setengah delapan! Rapat saya mulai jam setengah sembilan di pusat kota, jadi saya langsung melompat dari tempat tidur, mengambil sweter biru, lalu berlari keluar rumah tanpa sarapan.',
          sentences: [
            { id: 'Pagi ini saya bangun kesiangan karena tadi malam saya menonton film sampai larut.', zh: '今天早上我睡過頭了，因為昨晚我看電影看到很晚。' },
            { id: 'Saya melihat ponsel, dan ternyata sudah jam setengah delapan!', zh: '我看了一眼手機，結果已經七點半了！' },
            { id: 'Rapat saya mulai jam setengah sembilan di pusat kota, jadi saya langsung melompat dari tempat tidur, mengambil sweter biru, lalu berlari keluar rumah tanpa sarapan.', zh: '我的會議八點半在市中心開始，所以我立刻從床上跳起來，抓起一件藍色毛衣，也沒吃早餐就衝出門。' }
          ],
          guessTargets: [
            { phrase: 'bangun kesiangan', question: '結合「看手機已七點半、立刻跳下床」的畫面，bangun kesiangan 是什麼意思？', options: ['睡過頭（太晚起床）', '吃太多早餐', '提早出門散步'], answer: '睡過頭（太晚起床）', rootNote: 'bangun（起床）+ ke-siang-an（太晚/到白天了）' },
            { phrase: 'jam setengah delapan', question: '文中說會議在八點半（setengah sembilan），那 jam setengah delapan 是幾點？', options: ['7:30', '8:30', '8:15'], answer: '7:30', rootNote: 'setengah X = 差半小時到 X 點，所以 setengah delapan 是 7:30！' }
          ],
          affixNotes: [
            { form: 'kesiangan', breakdown: 'ke- + siang（白天）+ -an', meaning: '遭受/過度狀態 → 睡到天大亮（睡過頭）' },
            { form: 'menonton', breakdown: 'meN- + tonton（觀看，T 脫落）', meaning: '主動及物 → 觀看（電影/電視）' },
            { form: 'mengambil', breakdown: 'meN- + ambil（拿取）', meaning: '主動及物 → 抓起、拿取' }
          ]
        },
        {
          no: 2,
          zh: '外面正在下毛毛雨，而且大馬路已經開始塞車。我趕緊打開手機叫摩托車，幸好三分鐘後司機就到了。司機笑著問：「小姐，去哪裡？今天路上滿塞的喔。」我回答：「去 Sudirman 的 MRT 站，請快一點點喔大哥，因為我怕遲到！」',
          id: 'Di luar sedang hujan gerimis, dan jalan besar sudah mulai macet. Saya segera membuka ponsel untuk memesan ojek, dan untungnya tiga menit kemudian sopir sudah sampai. Sopir bertanya sambil tersenyum, "Ke mana, Kak? Hari ini jalannya cukup macet lho." Saya menjawab, "Ke stasiun MRT Sudirman ya, Mas, agak cepat sedikit karena saya takut terlambat!"',
          sentences: [
            { id: 'Di luar sedang hujan gerimis, dan jalan besar sudah mulai macet.', zh: '外面正在下毛毛雨，而且大馬路已經開始塞車。' },
            { id: 'Saya segera membuka ponsel untuk memesan ojek, dan untungnya tiga menit kemudian sopir sudah sampai.', zh: '我趕緊打開手機叫摩托車，幸好三分鐘後司機就到了。' },
            { id: 'Sopir bertanya sambil tersenyum, "Ke mana, Kak? Hari ini jalannya cukup macet lho."', zh: '司機笑著問：「小姐，去哪裡？今天路上滿塞的喔。」' },
            { id: 'Saya menjawab, "Ke stasiun MRT Sudirman ya, Mas, agak cepat sedikit karena saya takut terlambat!"', zh: '我回答：「去 Sudirman 的 MRT 站，請快一點點喔大哥，因為我怕遲到！」' }
          ],
          guessTargets: [
            { phrase: 'sambil tersenyum', question: '從司機親切問話的語氣判斷，sambil tersenyum 是什麼動作？', options: ['一邊微笑著', '一邊大喊著', '一邊看手機'], answer: '一邊微笑著', rootNote: 'sambil（一邊……一邊）+ ter-senyum（微笑）' },
            { phrase: 'takut terlambat', question: '她請司機騎快一點，takut terlambat 是怕什麼？', options: ['怕遲到', '怕迷路', '怕忘記帶錢'], answer: '怕遲到', rootNote: 'takut（害怕）+ ter-lambat（延誤/遲到）' }
          ],
          affixNotes: [
            { form: 'memesan', breakdown: 'meN- + pesan（預訂/點單，P 脫落）', meaning: '主動及物 → 預訂、叫車' },
            { form: 'bertanya', breakdown: 'ber- + tanya（問）', meaning: '自發動作 → 詢問' },
            { form: 'menjawab', breakdown: 'meN- + jawab（回答）', meaning: '主動及物 → 回答' }
          ]
        },
        {
          no: 3,
          zh: '上了 MRT 之後，我終於鬆了一口氣，因為車廂又涼快又準時。然而，當我往車窗玻璃的倒影一看，我才驚覺自己竟然把毛衣穿反了，標籤正掛在胸前！旁邊一位阿姨輕聲提醒我：「妹子，妳的毛衣穿反囉。」我的臉瞬間漲紅，但還是笑著跟她道謝。',
          id: 'Setelah naik MRT, saya akhirnya merasa lega karena gerbongnya sejuk dan tepat waktu. Namun, ketika saya melihat bayangan di kaca jendela, saya baru menyadari bahwa saya memakai sweter terbalik, dan labelnya tergantung di depan dada! Seorang ibu di sebelah saya berbisik pelan, "Mbak, sweternya terbalik ya." Wajah saya langsung memerah, tetapi saya tetap tersenyum dan mengucapkan terima kasih kepadanya.',
          sentences: [
            { id: 'Setelah naik MRT, saya akhirnya merasa lega karena gerbongnya sejuk dan tepat waktu.', zh: '上了 MRT 之後，我終於鬆了一口氣，因為車廂又涼快又準時。' },
            { id: 'Namun, ketika saya melihat bayangan di kaca jendela, saya baru menyadari bahwa saya memakai sweter terbalik, dan labelnya tergantung di depan dada!', zh: '然而，當我往車窗玻璃的倒影一看，我才驚覺自己竟然把毛衣穿反了，標籤正掛在胸前！' },
            { id: 'Seorang ibu di sebelah saya berbisik pelan, "Mbak, sweternya terbalik ya."', zh: '旁邊一位阿姨輕聲提醒我：「妹子，妳的毛衣穿反囉。」' },
            { id: 'Wajah saya langsung memerah, tetapi saya tetap tersenyum dan mengucapkan terima kasih kepadanya.', zh: '我的臉瞬間漲紅，但還是笑著跟她道謝。' }
          ],
          guessTargets: [
            { phrase: 'memakai sweter terbalik', question: '結合「標籤掛在胸前、臉漲紅」的畫面，terbalik 是什麼意思？', options: ['穿反了／顛倒了', '太小件了', '弄濕了'], answer: '穿反了／顛倒了', rootNote: 'ter-（狀態）+ balik（反面/轉回）→ 顛倒、反了' },
            { phrase: 'baru menyadari', question: '看到玻璃倒影後，baru menyadari 代表什麼？', options: ['才意識到／才發現', '剛買了新衣服', '準備要下車'], answer: '才意識到／才發現', rootNote: 'baru（剛剛/才）+ meN-sadar-i（S 脫落：意識到）' }
          ],
          affixNotes: [
            { form: 'menyadari', breakdown: 'meN- + sadar（清醒/覺察，S 脫落）+ -i', meaning: '意識到、察覺到' },
            { form: 'tergantung', breakdown: 'ter- + gantung（掛）', meaning: '懸掛著（狀態）；也可作「取決於」' },
            { form: 'mengucapkan', breakdown: 'meN- + ucap（說出）+ -kan', meaning: '說出、致意（常搭 terima kasih）' }
          ]
        },
        {
          no: 4,
          zh: '抵達車站後，我趕緊跑進洗手間把毛衣穿正，還順手在轉角買了一杯熱拿鐵。雖然早晨一開始一團混亂，但我竟然提早五分鐘到辦公室。我心想：幸好有 MRT 和那位好心的阿姨，今天一定會是順利的一天！',
          id: 'Sesampainya di stasiun, saya segera masuk ke toilet untuk membenarkan sweter saya, lalu sempat membeli segelas kopi susu hangat di sudut jalan. Walaupun pagi ini awalnya sangat kacau, ternyata saya tiba di kantor lima menit lebih awal. Saya berpikir dalam hati: untungnya ada MRT dan ibu yang baik hati itu, hari ini pasti akan menjadi hari yang lancar!',
          sentences: [
            { id: 'Sesampainya di stasiun, saya segera masuk ke toilet untuk membenarkan sweter saya, lalu sempat membeli segelas kopi susu hangat di sudut jalan.', zh: '抵達車站後，我趕緊跑進洗手間把毛衣穿正，還順手在轉角買了一杯熱拿鐵。' },
            { id: 'Walaupun pagi ini awalnya sangat kacau, ternyata saya tiba di kantor lima menit lebih awal.', zh: '雖然早晨一開始一團混亂，但我竟然提早五分鐘到辦公室。' },
            { id: 'Saya berpikir dalam hati: untungnya ada MRT dan ibu yang baik hati itu, hari ini pasti akan menjadi hari yang lancar!', zh: '我心想：幸好有 MRT 和那位好心的阿姨，今天一定會是順利的一天！' }
          ],
          guessTargets: [
            { phrase: 'lima menit lebih awal', question: '「雖然一開始混亂，但 ternyata（竟然）...」，lebih awal 是早到還是遲到？', options: ['提早五分鐘', '遲到五分鐘', '等了五分鐘'], answer: '提早五分鐘', rootNote: 'lebih（更）+ awal（早/開頭）→ 更早、提早' }
          ],
          affixNotes: [
            { form: 'membenarkan', breakdown: 'meN- + benar（正確）+ -kan', meaning: '整理好、改正' },
            { form: 'membeli', breakdown: 'meN- + beli（買）', meaning: '購買（B 為濁音不脫落）' }
          ]
        }
      ]
    },
    {
      id: 'ps-02',
      title: 'Rapat Pertama dan Kopi Susu Aren（辦公室第一次簡報與棕櫚糖拿鐵）',
      level: 'A2–B1 · 職場溝通 × 觀點骨架',
      icon: '☕',
      summary: '在雅加達與印尼同事開會討論新方案，實戰演練 Menurut saya、Tergantung、Masalahnya 等黃金起手式，以及會議正式語體與午休輕鬆口語的無縫切換。',
      paragraphs: [
        {
          no: 1,
          zh: '今天是我在雅加達新團隊的第一次會議。開始前我有點緊張，因為大家都要用印尼語討論。同事 Budi 端來兩杯冰棕櫚糖拿鐵說：「先放鬆一下啦，別太緊張，這裡的人都很隨和的。」',
          id: 'Hari ini adalah rapat pertama saya bersama tim baru di Jakarta. Sebelum mulai, saya agak gugup karena semua orang akan berdiskusi dalam bahasa Indonesia. Rekan kerja saya, Budi, membawa dua gelas es kopi susu aren sambil berkata, "Santai saja dulu, jangan terlalu tegang, orang-orang di sini ramah semua kok."',
          sentences: [
            { id: 'Hari ini adalah rapat pertama saya bersama tim baru di Jakarta.', zh: '今天是我在雅加達新團隊的第一次會議。' },
            { id: 'Sebelum mulai, saya agak gugup karena semua orang akan berdiskusi dalam bahasa Indonesia.', zh: '開始前我有點緊張，因為大家都要用印尼語討論。' },
            { id: 'Rekan kerja saya, Budi, membawa dua gelas es kopi susu aren sambil berkata, "Santai saja dulu, jangan terlalu tegang, orang-orang di sini ramah semua kok."', zh: '同事 Budi 端來兩杯冰棕櫚糖拿鐵說：「先放鬆一下啦，別太緊張，這裡的人都很隨和的。」' }
          ],
          guessTargets: [
            { phrase: 'agak gugup', question: '第一次用外語開會，同事勸你「別太緊繃（jangan terlalu tegang）」，agak gugup 是什麼情緒？', options: ['有點緊張', '非常生氣', '很想睡覺'], answer: '有點緊張', rootNote: 'agak（稍微/有點）+ gugup（緊張）' },
            { phrase: 'rekan kerja', question: '一起在團隊開會、端咖啡給你的 Budi 是什麼關係？', options: ['同事', '房東', '計程車司機'], answer: '同事', rootNote: 'rekan（夥伴）+ kerja（工作）→ 工作夥伴/同事' }
          ],
          affixNotes: [
            { form: 'berdiskusi', breakdown: 'ber- + diskusi（討論）', meaning: '進行討論' },
            { form: 'berkata', breakdown: 'ber- + kata（話語）', meaning: '說道（書面敘述常見，口語常說 bilang）' }
          ]
        },
        {
          no: 2,
          zh: '會議中，主管 Ibu Sari 問我對新時程的看法。我深吸一口氣，用準備好的起手式回答：「依我看，這個方向很好。不過問題在於，我們只剩兩週時間，所以也許可以先完成最重要的部分。」',
          id: 'Di tengah rapat, atasan kami, Ibu Sari, menanyakan pendapat saya tentang jadwal baru. Saya menarik napas dalam-dalam lalu menjawab dengan tenang, "Menurut saya, arah ini sudah sangat baik. Namun masalahnya adalah kita hanya punya waktu dua minggu, jadi mungkin kita bisa menyelesaikan bagian yang paling penting terlebih dahulu."',
          sentences: [
            { id: 'Di tengah rapat, atasan kami, Ibu Sari, menanyakan pendapat saya tentang jadwal baru.', zh: '會議中，主管 Ibu Sari 問我對新時程的看法。' },
            { id: 'Saya menarik napas dalam-dalam lalu menjawab dengan tenang, "Menurut saya, arah ini sudah sangat baik."', zh: '我深吸一口氣，平靜回答：「依我看，這個方向已經很好了。」' },
            { id: '"Namun masalahnya adalah kita hanya punya waktu dua minggu, jadi mungkin kita bisa menyelesaikan bagian yang paling penting terlebih dahulu."', zh: '「不過問題在於，我們只剩兩週時間，所以也許可以先完成最重要的部分。」' }
          ],
          guessTargets: [
            { phrase: 'menanyakan pendapat', question: '隨後主角用 Menurut saya（依我看）回答，menanyakan pendapat 是問什麼？', options: ['詢問意見／看法', '詢問薪水', '詢問地址'], answer: '詢問意見／看法', rootNote: 'meN-tanya-kan（T 脫落：詢問）+ pendapat（意見，字根 dapat）' },
            { phrase: 'menyelesaikan', question: '剩兩週時間，要先 menyelesaikan 最重要的部分，是什麼動作？', options: ['完成／解決', '取消／放棄', '影印／傳真'], answer: '完成／解決', rootNote: 'meN- + selesai（結束/完成，S 脫落）+ -kan → 使完成' }
          ],
          affixNotes: [
            { form: 'menarik', breakdown: 'meN- + tarik（拉/吸，T 脫落）', meaning: '拉、吸（menarik napas 深吸一口氣）' },
            { form: 'menyelesaikan', breakdown: 'meN- + selesai + -kan', meaning: '完成某項任務' }
          ]
        },
        {
          no: 3,
          zh: '聽完之後，Ibu Sari 點頭微笑說：「這個建議很務實！那我們就照這個計畫執行，細節等午休後再確認。」走出會議室，Budi 立刻切換成輕鬆口語對我說：「剛剛講得超順欸！中午想吃什麼？不如我們去後面那條街吃巴東飯吧？」',
          id: 'Setelah mendengar penjelasan itu, Ibu Sari mengangguk sambil tersenyum dan berkata, "Saran ini sangat praktis! Jadi, kita jalankan sesuai rencana ini ya, detailnya kita pastikan lagi setelah istirahat siang." Begitu keluar dari ruang rapat, Budi langsung beralih ke gaya santai dan bilang, "Tadi lancar banget ngomongnya! Siang ini mau makan apa? Gimana kalau kita makan nasi Padang di jalan belakang?"',
          sentences: [
            { id: 'Setelah mendengar penjelasan itu, Ibu Sari mengangguk sambil tersenyum dan berkata, "Saran ini sangat praktis!"', zh: '聽完解釋之後，Ibu Sari 點頭微笑說：「這個建議非常務實！」' },
            { id: '"Jadi, kita jalankan sesuai rencana ini ya, detailnya kita pastikan lagi setelah istirahat siang."', zh: '「那我們就照這個計畫執行，細節午休後再確認喔。」' },
            { id: 'Begitu keluar dari ruang rapat, Budi langsung beralih ke gaya santai dan bilang, "Tadi lancar banget ngomongnya! Siang ini mau makan apa? Gimana kalau kita makan nasi Padang di jalan belakang?"', zh: '一走出會議室，Budi 立刻切換輕鬆口語說：「剛剛講超順的欸！今天中午想吃什麼？不如我們去後面那條街吃巴東飯？」' }
          ],
          guessTargets: [
            { phrase: 'penjelasan', question: 'Ibu Sari 聽完主角的 penjelasan 後點頭稱讚，這個名詞字根是 jelas（清楚），意思是？', options: ['解釋／說明', '抱怨／批評', '電話留言'], answer: '解釋／說明', rootNote: 'peN- + jelas（清楚）+ -an → 解釋、說明' },
            { phrase: 'lancar banget ngomongnya', question: 'Budi 誇讚主角開會表現，lancar banget ngomongnya 是稱讚什麼？', options: ['說話非常流利順暢', '字寫得很漂亮', '咖啡泡得很好喝'], answer: '說話非常流利順暢', rootNote: 'lancar（流暢）+ banget（超/很，口語）+ ngomong（說話，口語）' }
          ],
          affixNotes: [
            { form: 'jalankan', breakdown: 'jalan（走/運行）+ -kan', meaning: '執行、推動（計畫）' },
            { form: 'pastikan', breakdown: 'pasti（確定）+ -kan', meaning: '確認、確保' }
          ]
        }
      ]
    },
    {
      id: 'ps-03',
      title: 'Salah Naik Kereta ke Bandung（搭錯車的萬隆小插曲）',
      level: 'A2 · 旅遊突發 × 問路與溝通修復',
      icon: '🚆',
      summary: '在車站上錯月台、靠「Bisa diulangi lebih pelan?」和站務員溝通改票，體會印尼人的熱情與實用交通閱讀字彙。',
      paragraphs: [
        {
          no: 1,
          zh: '星期六早上，我打算從雅加達搭火車去萬隆看朋友。車站非常熱鬧，廣播聲又很快，所以我沒聽清楚月台號碼。我跟著一群乘客走上二號月台，差點就搭上往萬丹的車！',
          id: 'Pada hari Sabtu pagi, saya berencana naik kereta dari Jakarta ke Bandung untuk mengunjungi teman. Stasiun sangat ramai dan pengumumannya cukup cepat, jadi saya tidak mendengar nomor peron dengan jelas. Saya mengikuti sekelompok penumpang ke peron dua, dan hampir saja naik kereta menuju Banten!',
          sentences: [
            { id: 'Pada hari Sabtu pagi, saya berencana naik kereta dari Jakarta ke Bandung untuk mengunjungi teman.', zh: '星期六早上，我打算從雅加達搭火車去萬隆拜訪朋友。' },
            { id: 'Stasiun sangat ramai dan pengumumannya cukup cepat, jadi saya tidak mendengar nomor peron dengan jelas.', zh: '車站非常熱鬧而且廣播相當快，所以我沒聽清楚月台號碼。' },
            { id: 'Saya mengikuti sekelompok penumpang ke peron dua, dan hampir saja naik kereta menuju Banten!', zh: '我跟著一群乘客走到二號月台，差點就搭上開往萬丹的火車！' }
          ],
          guessTargets: [
            { phrase: 'pengumumannya', question: '在熱鬧的車站裡語速很快、讓人沒聽清月台號碼的 pengumuman 是什麼？', options: ['廣播／公告', '咖啡機', '售票機'], answer: '廣播／公告', rootNote: 'peN- + umum（公共/公布）+ -an → 公告、廣播' },
            { phrase: 'hampir saja', question: '幸好後來沒搭錯，hampir saja naik kereta 是指？', options: ['差一點就搭上了', '已經搭了兩小時', '絕對不會搭'], answer: '差一點就搭上了', rootNote: 'hampir（幾乎/差點）+ saja（只是/就）' }
          ],
          affixNotes: [
            { form: 'mengunjungi', breakdown: 'meN- + kunjung（拜訪，K 脫落）+ -i', meaning: '拜訪、造訪' },
            { form: 'mengikuti', breakdown: 'meN- + ikut（跟隨）+ -i', meaning: '跟隨、參加' }
          ]
        },
        {
          no: 2,
          zh: '幸好我上車前先問了門口的站務員：「不好意思先生，這班車是去萬隆的嗎？」站務員立刻笑著搖頭：「不是喔，這班去萬丹。去萬隆的火車在四號月台，十分鐘後發車！」我因為太緊張沒聽清細節，便禮貌地問：「抱歉，可以慢一點再說一次嗎？」',
          id: 'Untungnya sebelum masuk kereta, saya bertanya dulu kepada petugas di dekat pintu, "Permisi Pak, apakah kereta ini ke Bandung?" Petugas langsung menggeleng sambil tersenyum, "Bukan, ini ke Banten. Kereta ke Bandung ada di peron empat, berangkat sepuluh menit lagi!" Karena agak panik saya kurang menangkap detailnya, jadi saya bertanya dengan sopan, "Maaf Pak, bisa diulangi lebih pelan?"',
          sentences: [
            { id: 'Untungnya sebelum masuk kereta, saya bertanya dulu kepada petugas di dekat pintu, "Permisi Pak, apakah kereta ini ke Bandung?"', zh: '幸好上車前，我先問了門口的站務員：「不好意思先生，這班車去萬隆嗎？」' },
            { id: 'Petugas langsung menggeleng sambil tersenyum, "Bukan, ini ke Banten. Kereta ke Bandung ada di peron empat, berangkat sepuluh menit lagi!"', zh: '站務員立刻笑著搖頭：「不是，這班去萬丹。去萬隆的車在四號月台，再十分鐘發車！」' },
            { id: 'Karena agak panik saya kurang menangkap detailnya, jadi saya bertanya dengan sopan, "Maaf Pak, bisa diulangi lebih pelan?"', zh: '因為有點慌我沒聽清細節，所以我禮貌地問：「抱歉先生，可以慢一點再說一次嗎？」' }
          ],
          guessTargets: [
            { phrase: 'petugas', question: '站在車門邊回答月台資訊並指引乘客的人，字根是 tugas（任務），petugas 是誰？', options: ['工作人員／站務員', '餐廳廚師', '路邊攤販'], answer: '工作人員／站務員', rootNote: 'pe-（人）+ tugas（任務）→ 執勤人員、站務員' },
            { phrase: 'sepuluh menit lagi', question: '站務員催你快去四號月台，sepuluh menit lagi 是指？', options: ['再過十分鐘', '已經過了十分鐘', '只要十分鐘車程'], answer: '再過十分鐘', rootNote: '時間長度 + lagi = 再過……時間' }
          ],
          affixNotes: [
            { form: 'menangkap', breakdown: 'meN- + tangkap（抓住，T 脫落）', meaning: '抓住、聽懂捕捉（資訊）' },
            { form: 'diulangi', breakdown: 'di-（被動）+ ulang（重複）+ -i', meaning: '被重說一次' }
          ]
        },
        {
          no: 3,
          zh: '站務員很有耐心地放慢語速指給我看：「直走過這座橋，然後右轉，四號月台就在那裡。」我一路快步走過去，果然準時坐上正確的座位。窗外風景慢慢從高樓變成翠綠的山丘，我心想：敢開口發問，比背再多單字都有用！',
          id: 'Petugas itu dengan sabar memelankan suaranya dan menunjuk arah, "Lurus saja lewat jembatan ini, lalu belok kanan, peron empat ada di sana." Saya berjalan cepat ke sana, dan akhirnya berhasil duduk di kursi yang benar tepat waktu. Di luar jendela, pemandangan pelan-pelan berubah dari gedung tinggi menjadi bukit hijau. Saya berpikir: berani bertanya ternyata jauh lebih berguna daripada hanya menghafal banyak kata!',
          sentences: [
            { id: 'Petugas itu dengan sabar memelankan suaranya dan menunjuk arah, "Lurus saja lewat jembatan ini, lalu belok kanan, peron empat ada di sana."', zh: '站務員耐心地放慢語速並指引方向：「直走過這座橋，然後右轉，四號月台就在那裡。」' },
            { id: 'Saya berjalan cepat ke sana, dan akhirnya berhasil duduk di kursi yang benar tepat waktu.', zh: '我快步走過去，最後終於準時坐上正確的座位。' },
            { id: 'Di luar jendela, pemandangan pelan-pelan berubah dari gedung tinggi menjadi bukit hijau. Saya berpikir: berani bertanya ternyata jauh lebih berguna daripada hanya menghafal banyak kata!', zh: '窗外風景慢慢從高樓變成翠綠山丘。我想：敢於開口發問，原來比只背一堆單字有用多了！' }
          ],
          guessTargets: [
            { phrase: 'pemandangan', question: '透過火車窗外看到從高樓變成綠山丘的 pemandangan 是什麼？', options: ['風景／景色', '火車票價', '天氣預報'], answer: '風景／景色', rootNote: 'peN- + pandang（望/看，P 脫落）+ -an → 風景' }
          ],
          affixNotes: [
            { form: 'berhasil', breakdown: 'ber- + hasil（結果/成果）', meaning: '成功達成' },
            { form: 'menghafal', breakdown: 'meN- + hafal（背誦）', meaning: '背誦記憶' }
          ]
        }
      ]
    },
    {
      id: 'ps-04',
      title: 'Makan Malam di Warung dan Salah Paham Harga（夜市小攤晚餐與價格小誤會）',
      level: 'A1–A2 · 美食點餐 × 數字與人情味',
      icon: '🍜',
      summary: '在日惹夜市小吃攤點沙嗲與冰茶、學會分辨 ribuan（千位）價格與 QRIS 結帳，化解一場可愛的數字誤會。',
      paragraphs: [
        {
          no: 1,
          zh: '傍晚在日惹逛完街後，我餓得肚子咕嚕叫，走進一家熱鬧的街邊小吃攤。老闆娘親切地招呼：「快請坐妹子，想點什麼？」我看著牆上的手寫菜單說：「我要一份雞肉炒飯、微辣就好，再加一杯無糖冰茶。」',
          id: 'Sore hari setelah jalan-jalan di Yogyakarta, perut saya sudah sangat lapar, jadi saya masuk ke sebuah warung kaki lima yang ramai. Ibu penjual menyapa dengan ramah, "Silakan duduk, Mbak, mau pesan apa?" Saya melihat menu tulisan tangan di dinding lalu berkata, "Saya mau nasi goreng ayam satu, sedikit pedas saja ya Bu, dan es teh tawar satu."',
          sentences: [
            { id: 'Sore hari setelah jalan-jalan di Yogyakarta, perut saya sudah sangat lapar, jadi saya masuk ke sebuah warung kaki lima yang ramai.', zh: '傍晚在日惹逛完街後，我肚子已經非常餓，便走進一家熱鬧的路邊小攤。' },
            { id: 'Ibu penjual menyapa dengan ramah, "Silakan duduk, Mbak, mau pesan apa?"', zh: '老闆娘親切招呼：「請坐妹子，想點什麼？」' },
            { id: 'Saya melihat menu tulisan tangan di dinding lalu berkata, "Saya mau nasi goreng ayam satu, sedikit pedas saja ya Bu, dan es teh tawar satu."', zh: '我看著牆上手寫菜單說：「我要一份雞肉炒飯，微辣就好喔阿姨，再一杯無糖冰茶。」' }
          ],
          guessTargets: [
            { phrase: 'es teh tawar', question: '點飲料時不想喝太甜，es teh tawar 的 tawar 是什麼意思？', options: ['無糖／原味淡的', '加雙倍糖', '去冰熱的'], answer: '無糖／原味淡的', rootNote: 'es（冰）+ teh（茶）+ tawar（無味/無糖），對照 manis（甜）' },
            { phrase: 'tulisan tangan', question: '掛在傳統小攤牆上的 menu tulisan tangan 是什麼菜單？', options: ['手寫菜單', '電子螢幕菜單', '外文菜單'], answer: '手寫菜單', rootNote: 'tulis（寫）+ -an（結果名詞：文字）+ tangan（手）→ 手寫' }
          ],
          affixNotes: [
            { form: 'penjual', breakdown: 'peN- + jual（賣）', meaning: '賣家、攤販老闆' },
            { form: 'menyapa', breakdown: 'meN- + sapa（問候，S 脫落）', meaning: '打招呼、寒暄' }
          ]
        },
        {
          no: 2,
          zh: '炒飯香氣撲鼻，我吃得非常滿足。結帳時我問：「阿姨，請問總共多少錢？」老闆娘回答：「Dua puluh tiga ribu（兩萬三千盾）。」我一開始聽成「兩千三」，嚇了一跳以為怎麼這麼便宜，還趕緊又確認一次：「是兩萬三千印尼盾，對嗎？」',
          id: 'Nasi gorengnya harum sekali dan saya makan dengan sangat puas. Saat membayar, saya bertanya, "Bu, total semuanya berapa ya?" Ibu itu menjawab, "Dua puluh tiga ribu." Awalnya saya salah dengar menjadi dua ribu tiga ratus, jadi saya kaget karena mengira terlalu murah, lalu cepat-cepat memastikan lagi, "Dua puluh tiga ribu rupiah, benar ya Bu?"',
          sentences: [
            { id: 'Nasi gorengnya harum sekali dan saya makan dengan sangat puas.', zh: '炒飯非常香，我吃得非常滿足。' },
            { id: 'Saat membayar, saya bertanya, "Bu, total semuanya berapa ya?" Ibu itu menjawab, "Dua puluh tiga ribu."', zh: '結帳時我問：「阿姨，全部總共多少錢？」老闆娘回答：「兩萬三千。」' },
            { id: 'Awalnya saya salah dengar menjadi dua ribu tiga ratus, jadi saya kaget karena mengira terlalu murah, lalu cepat-cepat memastikan lagi, "Dua puluh tiga ribu rupiah, benar ya Bu?"', zh: '一開始我聽錯成兩千三，嚇了一跳以為太便宜了，趕緊再確認：「是兩萬三千印尼盾，對吧阿姨？」' }
          ],
          guessTargets: [
            { phrase: 'salah dengar', question: '把兩萬三聽成兩千三，salah dengar 是指？', options: ['聽錯了', '說太快了', '忘記帶錢'], answer: '聽錯了', rootNote: 'salah（錯）+ dengar（聽）→ 聽錯（對照 salah paham 誤會）' },
            { phrase: 'memastikan lagi', question: '怕搞錯金額所以再問一次「benar ya Bu?」，memastikan lagi 是？', options: ['再次確認', '要求打折', '取消點餐'], answer: '再次確認', rootNote: 'meN- + pasti（確定，P 脫落）+ -kan → 確認' }
          ],
          affixNotes: [
            { form: 'membayar', breakdown: 'meN- + bayar（付款）', meaning: '付款、結帳' },
            { form: 'mengira', breakdown: 'meN- + kira（猜測/以為，K 脫落）', meaning: '以為、猜想' }
          ]
        },
        {
          no: 3,
          zh: '老闆娘哈哈大笑說：「對啦，兩萬三千，大概台幣四十五塊而已！可以掃這裡的 QRIS 喔。」我掃碼付款後，笑著把手機螢幕拿給她看確認完成。離開前她還塞給我一小包炸蝦餅：「送妳路上吃，路上小心喔！」',
          id: 'Ibu penjual tertawa ramah sambil berkata, "Iya benar, dua puluh tiga ribu! Bisa bayar pakai QRIS di sini kok." Setelah saya memindai kode dan membayar, saya menunjukkan layar ponsel untuk memastikan pembayaran sudah masuk. Sebelum saya pergi, beliau memberi sebungkus kecil kerupuk, "Ini buat camilan di jalan, hati-hati di jalan ya!"',
          sentences: [
            { id: 'Ibu penjual tertawa ramah sambil berkata, "Iya benar, dua puluh tiga ribu! Bisa bayar pakai QRIS di sini kok."', zh: '老闆娘親切大笑說：「對啦，兩萬三千！這裡可以用 QRIS 付喔。」' },
            { id: 'Setelah saya memindai kode dan membayar, saya menunjukkan layar ponsel untuk memastikan pembayaran sudah masuk.', zh: '我掃碼付款後，出示手機螢幕確認款項已入帳。' },
            { id: 'Sebelum saya pergi, beliau memberi sebungkus kecil kerupuk, "Ini buat camilan di jalan, hati-hati di jalan ya!"', zh: '離開前她給了我一小包蝦餅：「這給妳當路上零食，路上小心喔！」' }
          ],
          guessTargets: [
            { phrase: 'menunjukkan layar ponsel', question: '用 QRIS 付款完畢後，為了讓老闆確認入帳，menunjukkan layar ponsel 是什麼動作？', options: ['給她看手機螢幕', '把手機關機', '打電話給朋友'], answer: '給她看手機螢幕', rootNote: 'meN-tunjuk-kan（T 脫落：展示/出示）+ layar（螢幕）+ ponsel（手機）' }
          ],
          affixNotes: [
            { form: 'pembayaran', breakdown: 'peN- + bayar（付）+ -an', meaning: '付款（名詞）' },
            { form: 'sebungkus', breakdown: 'se-（一）+ bungkus（包）', meaning: '一包（量詞結構）' }
          ]
        }
      ]
    },
    {
      id: 'ps-05',
      isClassic: true,
      icon: '🦊',
      title: 'Pangeran Kecil dan Rahasia Rubah（經典熟悉劇情：《小王子與狐狸》）',
      level: 'A2–B1 · 經典名著平行猜詞',
      summary: '利用早已熟悉的《小王子》馴養狐狸經典場景，不查字典在 0.5 秒內將 menjinakkan（馴養）、unik（獨一無二）與 penting（重要）綁定情感畫面！',
      paragraphs: [
        {
          no: 1,
          zh: '那一天，小王子在草地上遇見了一隻小狐狸。小王子覺得有點孤單，便禮貌地說：「來陪我一起玩吧，我現在心情非常難過。」但狐狸搖搖頭回答：「我還不能跟你玩，因為我還沒有被你馴養。」小王子好奇地問：「『馴養』是什麼意思呢？」',
          id: 'Pada hari itu, Pangeran Kecil bertemu dengan seekor rubah kecil di padang rumput. Karena merasa agak kesepian, Pangeran Kecil berkata dengan sopan, "Ayo bermain bersamaku, sekarang hatiku sangat sedih." Namun rubah itu menggeleng dan menjawab, "Aku belum bisa bermain denganmu karena aku belum dijinakkan." Pangeran Kecil bertanya dengan penasaran, "Apa artinya menjinakkan itu?"',
          sentences: [
            { id: 'Pada hari itu, Pangeran Kecil bertemu dengan seekor rubah kecil di padang rumput.', zh: '那一天，小王子在草地上遇見了一隻小狐狸。' },
            { id: 'Karena merasa agak kesepian, Pangeran Kecil berkata dengan sopan, "Ayo bermain bersamaku, sekarang hatiku sangat sedih."', zh: '因為覺得有點孤單，小王子禮貌地說：「來陪我玩吧，現在我的心非常難過。」' },
            { id: 'Namun rubah itu menggeleng dan menjawab, "Aku belum bisa bermain denganmu karena aku belum dijinakkan." Pangeran Kecil bertanya dengan penasaran, "Apa artinya menjinakkan itu?"', zh: '然而那隻狐狸搖頭回答：「我還不能陪你玩，因為我還沒被馴養。」小王子好奇地問：「馴養是什麼意思呢？」' }
          ],
          guessTargets: [
            { phrase: 'belum dijinakkan', question: '憑藉《小王子》的經典劇情，狐狸說「Aku belum bisa bermain denganmu karena aku belum dijinakkan」，dijinakkan 是什麼意思？', options: ['被馴養（建立連結）', '吃飽晚餐', '學會飛翔'], answer: '被馴養（建立連結）', rootNote: 'di-（被動）+ jinak（溫馴）+ -kan → 被馴養；主動為 menjinakkan' },
            { phrase: 'merasa agak kesepian', question: '小王子獨自一人所以邀狐狸陪他玩，merasa agak kesepian 代表？', options: ['覺得有點孤單', '覺得非常炎熱', '覺得時間太晚'], answer: '覺得有點孤單', rootNote: 'ke- + sepi（安靜/寂寞）+ -an → 孤單寂寞的狀態' }
          ],
          affixNotes: [
            { form: 'bertemu', breakdown: 'ber- + temu（遇見）', meaning: '遇見、見面（口語常說 ketemu）' },
            { form: 'dijinakkan', breakdown: 'di- + jinak（溫馴）+ -kan', meaning: '被馴養、被建立信任關係' }
          ]
        },
        {
          no: 2,
          zh: '狐狸溫柔地解釋：「『馴養』的意思就是『建立關係』。對我來說，你現在還只是一個跟其他十萬個男孩一模一樣的小男孩，我不需要你，你也不需要我。但是，如果你馴養了我，我們就會互相需要；對我而言，你將成為全世界獨一無二的人！」',
          id: 'Rubah itu menjelaskan dengan lembut, "Menjinakkan artinya menciptakan ikatan. Bagiku sekarang, kamu masih sama saja seperti seratus ribu anak laki-laki lainnya; aku tidak membutuhkanmu, dan kamu juga tidak membutuhkanku. Tetapi kalau kamu menjinakkanku, kita akan saling membutuhkan. Bagiku, kamu akan menjadi satu-satunya yang unik di seluruh dunia!"',
          sentences: [
            { id: 'Rubah itu menjelaskan dengan lembut, "Menjinakkan artinya menciptakan ikatan."', zh: '狐狸溫柔地解釋：「馴養的意思就是創造羈絆連結。」' },
            { id: 'Bagiku sekarang, kamu masih sama saja seperti seratus ribu anak laki-laki lainnya; aku tidak membutuhkanmu, dan kamu juga tidak membutuhkanku.', zh: '對現在的我而言，你還跟其他十萬個小男孩一樣；我不需要你，你也不需要我。' },
            { id: 'Tetapi kalau kamu menjinakkanku, kita akan saling membutuhkan. Bagiku, kamu akan menjadi satu-satunya yang unik di seluruh dunia!', zh: '但如果你馴養了我，我們就會彼此需要。對我來說，你將成為全世界唯一且獨一無二的存在！' }
          ],
          guessTargets: [
            { phrase: 'menciptakan ikatan', question: '狐狸解釋馴養的真諦時說「Menjinakkan artinya menciptakan ikatan」，這代表什麼？', options: ['創造羈絆／建立關係', '綁住繩索限制自由', '忘記過去的回憶'], answer: '創造羈絆／建立關係', rootNote: 'meN-cipta-kan（創造）+ ikat-an（連結/羈絆）' },
            { phrase: 'saling membutuhkan', question: '馴養之後「kita akan saling membutuhkan」，saling 加在動詞前代表？', options: ['互相需要彼此', '永遠不再見面', '獨自一人生活'], answer: '互相需要彼此', rootNote: 'saling（互相）+ meN-butuh-kan（B 不脫落：需要）→ 互相需要' }
          ],
          affixNotes: [
            { form: 'menjelaskan', breakdown: 'meN- + jelas（清楚）+ -kan', meaning: '解釋、說明清楚' },
            { form: 'membutuhkan', breakdown: 'meN- + butuh（需要）+ -kan', meaning: '需要（後接人或事物，-ku/-mu 表我/你）' }
          ]
        },
        {
          no: 3,
          zh: '離別前，狐狸把牠一生最重要的秘密送給小王子：「只有用心才能看清楚；真正重要的東西，用眼睛是看不見的。正是因為你為你的玫瑰花費了那麼多時間，你的玫瑰才會變得如此珍貴。」小王子低聲重複了一遍，好讓自己永遠記在心裡。',
          id: 'Sebelum berpisah, rubah itu memberikan rahasia terpentingnya kepada Pangeran Kecil, "Orang hanya bisa melihat dengan jelas melalui hati; hal yang paling penting tidak terlihat oleh mata. Waktu yang kamu habiskan untuk mawarmu itulah yang membuat mawarmu menjadi begitu berharga." Pangeran Kecil mengulangi kalimat itu pelan-pelan supaya dia selalu mengingatnya.',
          sentences: [
            { id: 'Sebelum berpisah, rubah itu memberikan rahasia terpentingnya kepada Pangeran Kecil, "Orang hanya bisa melihat dengan jelas melalui hati; hal yang paling penting tidak terlihat oleh mata."', zh: '離別前，狐狸將最重要的秘密送給小王子：「人們只有透過心才能看清楚；最重要的東西用眼睛是看不見的。」' },
            { id: 'Waktu yang kamu habiskan untuk mawarmu itulah yang membuat mawarmu menjadi begitu berharga.', zh: '正是你為你的玫瑰所花費的時間，使你的玫瑰變得如此珍貴。' },
            { id: 'Pangeran Kecil mengulangi kalimat itu pelan-pelan supaya dia selalu mengingatnya.', zh: '小王子輕聲重複那句話，以便自己永遠記住它。' }
          ],
          guessTargets: [
            { phrase: 'tidak terlihat oleh mata', question: '《小王子》最著名的金句「hal yang paling penting tidak terlihat oleh mata」意思是？', options: ['用眼睛是看不見的', '價格非常昂貴', '每個人都早就知道'], answer: '用眼睛是看不見的', rootNote: 'tidak（不）+ ter-lihat（可被看見）+ oleh（被/由）+ mata（眼睛）' }
          ],
          affixNotes: [
            { form: 'terpenting', breakdown: 'ter-（最高級）+ penting（重要）', meaning: '最重要的（= paling penting）' },
            { form: 'mengulangi', breakdown: 'meN- + ulang（重複）+ -i', meaning: '重複、複誦' }
          ]
        }
      ]
    },
    {
      id: 'ps-06',
      isClassic: true,
      icon: '👠',
      title: 'Sepatu Kaca pada Tengah Malam（經典熟悉劇情：《灰姑娘午夜鐘聲》）',
      level: 'A2 · 經典童話平行猜詞',
      summary: '藉由家喻戶曉的午夜十二點魔法消失與遺落玻璃鞋劇情，零字典秒懂 lonceng berbunyi（鐘聲響起）與 tertinggal di tangga（遺落在階梯上）！',
      paragraphs: [
        {
          no: 1,
          zh: '舞會當晚，王宮大廳裡燈火輝煌。當身穿藍色禮服的灰姑娘走進大廳時，所有賓客都安靜下來看著她，因為沒有人知道這位優雅的女孩是誰。王子立刻走上前邀請她跳舞，兩人開心地聊了一整晚，完全忘了時間正在流逝。',
          id: 'Pada malam pesta dansa, aula istana tampak sangat terang dan indah. Ketika Cinderella masuk ke dalam aula dengan gaun biru, semua tamu langsung terdiam melihatnya karena tidak ada seorang pun yang tahu siapa gadis anggun itu. Sang pangeran segera mendekat untuk mengajaknya berdansa, lalu mereka mengobrol dengan gembira sepanjang malam sampai lupa bahwa waktu terus berjalan.',
          sentences: [
            { id: 'Pada malam pesta dansa, aula istana tampak sangat terang dan indah.', zh: '在舞會之夜，王宮大廳顯得非常明亮華美。' },
            { id: 'Ketika Cinderella masuk ke dalam aula dengan gaun biru, semua tamu langsung terdiam melihatnya karena tidak ada seorang pun yang tahu siapa gadis anggun itu.', zh: '當灰姑娘穿著藍色禮服走進大廳，所有賓客立刻安靜看著她，因為沒人知道這位優雅女孩是誰。' },
            { id: 'Sang pangeran segera mendekat untuk mengajaknya berdansa, lalu mereka mengobrol dengan gembira sepanjang malam sampai lupa bahwa waktu terus berjalan.', zh: '王子立刻走近邀她共舞，接著他們整晚開心交談，直到忘記時間一直在流逝。' }
          ],
          guessTargets: [
            { phrase: 'semua tamu langsung terdiam', question: '灰姑娘走進大廳驚豔全場時，「semua tamu langsung terdiam」是什麼畫面？', options: ['所有賓客頓時安靜下來', '所有賓客大聲抗議', '所有賓客立刻回家'], answer: '所有賓客頓時安靜下來', rootNote: 'ter-（不由自主的瞬間狀態）+ diam（安靜）→ 頓時鴉雀無聲' }
          ],
          affixNotes: [
            { form: 'mendekat', breakdown: 'meN- + dekat（近）', meaning: '靠近、走上前' },
            { form: 'mengajaknya', breakdown: 'meN- + ajak（邀請）+ -nya（她）', meaning: '邀請她' }
          ]
        },
        {
          no: 2,
          zh: '突然間，王宮高塔上的大鐘敲響了午夜十二點的第一聲！灰姑娘猛然想起仙女的叮囑：午夜一過，禮服與馬車都會變回原本的模樣。她急忙對王子說：「對不起，我現在必須馬上離開！」還沒等王子追問原因，她就轉身往宮門外飛奔而去。',
          id: 'Tiba-tiba, lonceng besar di menara istana mulai berbunyi menandakan pukul dua belas tengah malam! Cinderella langsung teringat pesan ibu peri bahwa setelah tengah malam, gaun indah dan keretanya akan berubah kembali seperti semula. Dengan panik dia berkata kepada pangeran, "Maafkan saya, sekarang saya harus segera pergi!" Sebelum pangeran sempat bertanya kenapa, dia sudah berlari cepat keluar dari pintu istana.',
          sentences: [
            { id: 'Tiba-tiba, lonceng besar di menara istana mulai berbunyi menandakan pukul dua belas tengah malam!', zh: '突然間，王宮高塔的大鐘開始響起，宣告午夜十二點到來！' },
            { id: 'Cinderella langsung teringat pesan ibu peri bahwa setelah tengah malam, gaun indah dan keretanya akan berubah kembali seperti semula.', zh: '灰姑娘立刻想起仙女教母的叮嚀：午夜過後，美麗禮服和馬車都會變回原狀。' },
            { id: 'Dengan panik dia berkata kepada pangeran, "Maafkan saya, sekarang saya harus segera pergi!" Sebelum pangeran sempat bertanya kenapa, dia sudah berlari cepat keluar dari pintu istana.', zh: '她慌張地對王子說：「請原諒我，現在我必須立刻離開！」王子還來不及問為什麼，她已飛奔衝出宮門。' }
          ],
          guessTargets: [
            { phrase: 'lonceng besar ... mulai berbunyi', question: '午夜十二點到了，高塔上的 lonceng besar mulai berbunyi 是發生什麼事？', options: ['大鐘開始敲響', '大門被鎖起來', '突然下起暴風雨'], answer: '大鐘開始敲響', rootNote: 'lonceng（鐘）+ ber-bunyi（發出聲音）→ 鐘聲響起' },
            { phrase: 'berubah kembali seperti semula', question: '午夜魔法失效後，禮服與馬車會 berubah kembali seperti semula，意思是？', options: ['變回原本的樣子', '變得更加昂貴', '飛上天空消失'], answer: '變回原本的樣子', rootNote: 'ber-ubah（改變）+ kembali（回）+ seperti semula（如起初原狀）' }
          ],
          affixNotes: [
            { form: 'berbunyi', breakdown: 'ber- + bunyi（聲音）', meaning: '發出聲響、響起' },
            { form: 'teringat', breakdown: 'ter-（突然閃現）+ ingat（記得）', meaning: '猛然想起' }
          ]
        },
        {
          no: 3,
          zh: '因為跑得太急，她左腳的一隻玻璃鞋不小心遺落在長長的石階上，但她已經沒有時間回頭去撿了。王子追到階梯上，小心翼翼地拾起那隻閃亮的玻璃鞋，並在心裡下定決心：「不管她住在哪裡，明天我一定要走遍全國找到這隻鞋的主人！」',
          id: 'Karena berlari terlalu terburu-buru, sebelah sepatu kaca di kaki kirinya tertinggal di tangga batu yang panjang, tetapi dia sudah tidak punya waktu untuk kembali mengambilnya. Pangeran mengejar sampai ke tangga, lalu mengambil sepatu kaca yang berkilau itu dengan hati-hati sambil berjanji dalam hati, "Di mana pun dia tinggal, besok saya pasti akan mencari pemilik sepatu ini di seluruh negeri!"',
          sentences: [
            { id: 'Karena berlari terlalu terburu-buru, sebelah sepatu kaca di kaki kirinya tertinggal di tangga batu yang panjang, tetapi dia sudah tidak punya waktu untuk kembali mengambilnya.', zh: '因為跑得太匆忙，她左腳的一隻玻璃鞋遺落在長石階上，但她已經沒時間回頭撿了。' },
            { id: 'Pangeran mengejar sampai ke tangga, lalu mengambil sepatu kaca yang berkilau itu dengan hati-hati sambil berjanji dalam hati.', zh: '王子追到階梯上，小心翼翼撿起那隻閃耀的玻璃鞋，並在心裡許下承諾。' },
            { id: '"Di mana pun dia tinggal, besok saya pasti akan mencari pemilik sepatu ini di seluruh negeri!"', zh: '「無論她住在哪裡，明天我一定會在全國找到這隻鞋的主人！」' }
          ],
          guessTargets: [
            { phrase: 'sebelah sepatu kaca ... tertinggal di tangga', question: '童話最高潮的一幕！sepatu kaca tertinggal di tangga 是什麼畫面？', options: ['一隻玻璃鞋遺落在階梯上', '玻璃鞋在舞池摔碎了', '把鞋子送給了仙女'], answer: '一隻玻璃鞋遺落在階梯上', rootNote: 'sebelah（成對物品的一隻）+ sepatu kaca（玻璃鞋）+ ter-tinggal（意外遺留）+ di tangga（在階梯）' }
          ],
          affixNotes: [
            { form: 'mengambilnya', breakdown: 'meN- + ambil（拿取）+ -nya（它）', meaning: '把它撿／拿起來' },
            { form: 'pemilik', breakdown: 'peN- + milik（擁有）', meaning: '擁有者、主人' }
          ]
        }
      ]
    }
  ],

  // =========================================================================
  // 6. High-Repetition Graded Micro-Stories (Mode B: 降維童書式語序內化)
  // =========================================================================
  microStories: [
    {
      id: 'ms-01',
      title: 'Budi Mau Kopi, Tapi Belum Punya Waktu',
      zhTitle: 'Budi 想喝咖啡，但一直沒時間',
      level: '極簡語序 Lv.1',
      targets: ['mau', 'tapi', 'belum', 'pergi', 'karena', 'di'],
      lines: [
        { id: 'Pagi ini Budi mau minum kopi di rumah.', zh: '今天早上 Budi 想在家喝咖啡。' },
        { id: 'Tapi kopi di rumah sudah habis, jadi dia belum minum kopi.', zh: '但家裡的咖啡喝完了，所以他還沒喝咖啡。' },
        { id: 'Budi mau pergi ke kafe dekat rumah.', zh: 'Budi 想去家附近的咖啡店。' },
        { id: 'Tapi Budi belum punya waktu karena dia harus pergi ke kantor.', zh: '但 Budi 還沒時間，因為他必須去辦公室。' },
        { id: 'Di kantor, Budi mau buat kopi lagi.', zh: '在辦公室裡，Budi 又想泡咖啡。' },
        { id: 'Tapi air panas di kantor belum siap karena mesinnya masih mati.', zh: '但辦公室的熱水還沒好，因為機器還沒開。' },
        { id: 'Siang ini teman Budi pergi ke warung kopi di depan kantor.', zh: '中午 Budi 的朋友去辦公室對面的咖啡攤。' },
        { id: 'Teman itu bertanya, "Budi, kamu mau kopi? Kamu belum minum kopi ya?"', zh: '朋友問：「Budi，你要咖啡嗎？你還沒喝咖啡對吧？」' },
        { id: 'Budi tersenyum lebar, "Mau banget! Dari pagi saya mau kopi, tapi belum sempat."', zh: 'Budi 開心大笑：「超想！從早上我就想喝咖啡，但一直沒空。」' },
        { id: 'Akhirnya Budi minum kopi panas di kantor, dan kerjanya jadi sangat lancar!', zh: '最後 Budi 終於在辦公室喝到熱咖啡，工作變得超順利！' }
      ]
    },
    {
      id: 'ms-02',
      title: 'Rina Cari Kamar Dekat Stasiun',
      zhTitle: 'Rina 在車站附近找房子',
      level: '極簡語序 Lv.1',
      targets: ['cari', 'di', 'ke', 'dari', 'kalau', 'tidak'],
      lines: [
        { id: 'Rina sedang cari kamar baru di Jakarta.', zh: 'Rina 正在雅加達找新房間。' },
        { id: 'Dia mau kamar yang dekat dari stasiun MRT.', zh: '她想要離 MRT 車站很近的房間。' },
        { id: 'Kalau kamar dekat dari stasiun, dia tidak perlu naik motor jauh ke kantor.', zh: '如果房間離車站近，她就不用騎車大老遠去辦公室。' },
        { id: 'Hari Senin Rina pergi ke daerah selatan untuk cari kamar.', zh: '星期一 Rina 去南區找房間。' },
        { id: 'Di sana kamarnya bagus, tapi terlalu mahal dan jauh dari pasar.', zh: '那裡的房間不錯，但太貴而且離市場太遠。' },
        { id: 'Hari Selasa Rina cari kamar lagi di dekat stasiun lain.', zh: '星期二 Rina 又在另一個車站附近找房間。' },
        { id: 'Kamar kedua murah, tapi tidak ada jendela dan tidak ada Wi-Fi.', zh: '第二間房很便宜，但沒有窗戶也沒有 Wi-Fi。' },
        { id: 'Kalau tidak ada Wi-Fi, Rina tidak bisa kerja dari kamar.', zh: '如果沒有 Wi-Fi，Rina 就不能在房間工作。' },
        { id: 'Hari Rabu teman Rina bilang ada kamar bersih di dekat stasiun tengah.', zh: '星期三 Rina 的朋友說中央車站附近有乾淨房間。' },
        { id: 'Rina langsung pergi ke sana, dan hari itu juga dia tidak perlu cari kamar lagi!', zh: 'Rina 立刻趕去那裡，當天起她就不用再找房子了！' }
      ]
    },
    {
      id: 'ms-03',
      title: 'Kita Pergi ke Pasar atau ke Pantai?',
      zhTitle: '我們去市場還是去海邊？',
      level: '極簡語序 Lv.2',
      targets: ['kita', 'bisa', 'kalau', 'atau', 'jadi', 'sambil'],
      lines: [
        { id: 'Hari Minggu pagi, Sari bertanya kepada teman-temannya, "Hari ini kita pergi ke mana?"', zh: '星期天早上，Sari 問朋友們：「今天我們要去哪裡？」' },
        { id: 'Andi berkata, "Kita bisa pergi ke pantai, atau kita bisa pergi ke pasar pagi."', zh: 'Andi 說：「我們可以去海邊，或者去早市。」' },
        { id: 'Kalau kita pergi ke pantai, kita bisa jalan-jalan sambil minum air kelapa.', zh: '如果我們去海邊，我們可以一邊散步一邊喝椰子水。' },
        { id: 'Kalau kita pergi ke pasar, kita bisa cari buah segar sambil sarapan bubur ayam.', zh: '如果我們去市場，我們可以一邊找新鮮水果一邊吃雞肉粥早餐。' },
        { id: 'Tiba-tiba langit mendung, jadi mungkin sebentar lagi hujan.', zh: '突然天空陰暗下來，所以等一下可能會下雨。' },
        { id: 'Andi bilang, "Kalau hujan, kita tidak bisa duduk lama di pantai."', zh: 'Andi 說：「如果下雨，我們不能在海邊久坐。」' },
        { id: 'Sari setuju, "Jadi lebih baik kita pergi ke pasar dulu sekarang!"', zh: 'Sari 同意：「所以我們現在先去市場比較好！」' },
        { id: 'Di pasar, mereka makan bubur ayam hangat sambil mengobrol seru.', zh: '在市場裡，他們一邊吃熱騰騰的雞肉粥一邊開心聊天。' },
        { id: 'Siang hari cuaca jadi cerah lagi, jadi sore nanti kita tetap bisa pergi ke pantai!', zh: '中午天氣又放晴了，所以傍晚我們還是可以去海邊！' }
      ]
    },
    {
      id: 'ms-04',
      title: 'Telepon dari Ibu di Surabaya',
      zhTitle: '來自泗水媽媽的電話',
      level: '極簡語序 Lv.2',
      targets: ['sudah', 'belum', 'masih', 'nanti', 'bilang', 'untuk'],
      lines: [
        { id: 'Malam ini ibu menelepon Dito dari Surabaya.', zh: '今晚媽媽從泗水打電話給 Dito。' },
        { id: 'Ibu langsung bertanya, "Dito, kamu sudah makan malam belum?"', zh: '媽媽直接問：「Dito，你吃晚餐了沒？」' },
        { id: 'Dito bilang, "Belum, Bu, saya masih di jalan pulang dari kantor."', zh: 'Dito 說：「還沒，媽，我還在下班回家的路上。」' },
        { id: 'Ibu bilang, "Nanti sesampainya di rumah, langsung makan ya, jangan lupa istirahat."', zh: '媽媽說：「待會回到家馬上吃飯喔，別忘了休息。」' },
        { id: 'Dito menjawab, "Iya Bu, nanti saya beli nasi ayam untuk makan malam."', zh: 'Dito 回答：「好喔媽，待會我去買雞肉飯當晚餐。」' },
        { id: 'Ibu bertanya lagi, "Tiket kereta untuk liburan bulan depan sudah dibeli belum?"', zh: '媽媽又問：「下個月放假的火車票買好了沒？」' },
        { id: 'Dito bilang, "Sudah, Bu! Kemarin saya sudah beli tiket untuk pulang ke Surabaya."', zh: 'Dito 說：「已經買了，媽！昨天我就買好回泗水的票了。」' },
        { id: 'Ibu sangat senang, "Bagus! Nanti Ibu masak soto ayam spesial untuk kamu."', zh: '媽媽超開心：「太好了！到時候媽媽煮特製雞湯麵給你吃。」' }
      ]
    }
  ],

  // =========================================================================
  // 7. Authentic News & Daily Briefs (Mode C: 報紙 3+ 次高頻詞自動過濾器)
  // =========================================================================
  newsDigests: [
    {
      id: 'news-01',
      category: '🚇 雅加達交通日報',
      title: 'Jumlah Penumpang MRT Jakarta Meningkat, Layanan Digital Diperluas',
      zhTitle: '雅加達 MRT 乘客數成長，數位服務全面擴張',
      date: 'Berita Harian · 交通與生活',
      paragraphs: [
        {
          id: 'Jumlah penumpang MRT Jakarta terus meningkat pada bulan ini karena banyak warga memilih transportasi umum untuk menghindari kemacetan. Di setiap stasiun, petugas membantu penumpang yang baru pertama kali mencoba layanan kereta modern ini.',
          zh: '本月雅加達 MRT 乘客數持續增加，因許多市民選擇大眾運輸以避開塞車。在每一座車站，工作人員都會協助初次體驗這項現代化列車服務的乘客。'
        },
        {
          id: 'Pengelola MRT juga memperbarui layanan pembayaran di pintu masuk stasiun. Sekarang, penumpang dapat menggunakan kartu elektronik maupun pembayaran QRIS melalui ponsel sehingga antrean di stasiun menjadi jauh lebih cepat.',
          zh: 'MRT 營運方也升級了車站入口的付款服務。現在，乘客可以使用電子票卡或手機 QRIS 付款，讓車站的排隊速度大幅加快。'
        },
        {
          id: 'Selain mempercepat pembayaran, pihak pengelola berencana menambah jadwal kereta pada jam sibuk pagi dan sore. Dengan layanan yang semakin nyaman dan stasiun yang bersih, jumlah penumpang diperkirakan akan terus bertambah.',
          zh: '除了加速付款，營運方也計畫在早晚尖峰時段增加列車班次。憑藉日益舒適的服務與整潔的車站，預估乘客人數將持續成長。'
        }
      ],
      wordMeta: {
        penumpang: { zh: '乘客', root: 'peN- + tumpang（搭乘）', note: '交通新聞最高頻詞！' },
        stasiun: { zh: '車站', root: '外來詞 station', note: '搭 MRT、KRL、長途火車必讀詞。' },
        layanan: { zh: '服務', root: 'layan（服務）+ -an', note: '新聞、銀行、App 公告極高頻名詞。' },
        pembayaran: { zh: '付款／支付', root: 'peN- + bayar（付）+ -an', note: '與數位經濟、QRIS 高度綁定。' },
        kereta: { zh: '火車／列車', root: 'kereta（車）', note: 'kereta api = 火車，kereta cepat = 高鐵。' },
        mrt: { zh: '雅加達捷運', root: '專名', note: 'Moda Raya Terpadu。' },
        jumlah: { zh: '數量／總數', root: 'jumlah', note: '新聞與結帳都極常見（jumlah pembayaran 付款總額）。' }
      }
    },
    {
      id: 'news-02',
      category: '💳 數位經濟簡報',
      title: 'Pedagang Pasar Tradisional Semakin Nyaman Menggunakan Pembayaran QRIS',
      zhTitle: '傳統市場攤商愈來愈習慣使用 QRIS 掃碼付款',
      date: 'Ekonomi Digital · 消費趨勢',
      paragraphs: [
        {
          id: 'Di berbagai pasar tradisional di Indonesia, semakin banyak pedagang mulai menyediakan kode QRIS di meja jualan mereka. Para pedagang merasa pembayaran digital ini sangat praktis karena mereka tidak lagi repot mencari uang kembalian untuk pembeli.',
          zh: '在印尼各地的傳統市場中，愈來愈多攤商開始在攤位桌上擺放 QRIS 掃碼牌。攤商們覺得這種數位支付非常方便，因為他們不再需要費心為買家找零錢。'
        },
        {
          id: 'Bagi pembeli, membayar di pasar dengan QRIS juga jauh lebih cepat dan aman. Pembeli cukup membuka aplikasi bank atau dompet digital, memindai kode pedagang, lalu memeriksa jumlah pembayaran sebelum menekan tombol konfirmasi.',
          zh: '對買家來說，在市場用 QRIS 付款也快得多且更安全。買家只需打開銀行 App 或電子錢包、掃描攤商的 QR 碼，並在按下確認鍵前核對付款金額即可。'
        },
        {
          id: 'Menurut laporan terbaru, jumlah transaksi QRIS di pasar rakyat meningkat tajam sepanjang tahun ini. Banyak pedagang berharap layanan pembayaran digital tetap mudah digunakan oleh pembeli dari segala usia.',
          zh: '根據最新報告，今年民間市場的 QRIS 交易量大幅上升。許多攤商希望數位支付服務能持續讓各年齡層的買家都輕鬆使用。'
        }
      ],
      wordMeta: {
        pedagang: { zh: '攤商／商家', root: 'pe- + dagang（做生意）', note: '市場與經濟新聞核心人物名詞。' },
        pasar: { zh: '市場', root: 'pasar（市場）', note: 'pasar tradisional 傳統市場、pasar malam 夜市。' },
        pembayaran: { zh: '付款／支付', root: 'peN- + bayar + -an', note: '高頻抽象名詞。' },
        pembeli: { zh: '買家／顧客', root: 'peN- + beli（買）', note: '與 penjual（賣家）成對記憶。' },
        qris: { zh: '印尼全國統一 QR 支付標準', root: '專名', note: '讀作「kris」或「Q-R-I-S」。' },
        digital: { zh: '數位的', root: '借詞', note: 'dompet digital = 電子錢包。' }
      }
    },
    {
      id: 'news-03',
      category: '🌦️ 天氣與咖啡生活',
      title: 'Musim Hujan Tiba, Kedai Kopi Lokal Ramai Pengunjung Saat Sore',
      zhTitle: '雨季來臨，在地咖啡店傍晚時段湧入人潮',
      date: 'Gaya Hidup · 城市生活',
      paragraphs: [
        {
          id: 'Memasuki musim hujan, cuaca di sejumlah kota besar sering berubah menjadi mendung dan turun hujan pada sore hari. Saat hujan mulai turun, banyak pekerja kantor memilih mampir ke kedai kopi terdekat sambil menunggu jalanan tidak terlalu macet.',
          zh: '進入雨季後，多座大城市的天氣經常在傍晚轉陰並下起雨。當雨開始下時，許多上班族選擇順道去最近的咖啡店，一邊等路上沒那麼塞車。'
        },
        {
          id: 'Pemilik kedai kopi mengatakan bahwa pesanan minuman hangat meningkat selama musim hujan. Selain kopi susu aren hangat, pengunjung juga sering memesan teh jahe dan pisang goreng hangat untuk dinikmati bersama teman.',
          zh: '咖啡店老闆表示，雨季期間熱飲訂單明顯增加。除了熱棕櫚糖拿鐵，顧客也常點熱薑茶與熱炸香蕉與朋友共享。'
        },
        {
          id: 'Meskipun cuaca sering hujan, suasana di kedai kopi lokal justru terasa semakin hangat dan akrab. Banyak pengunjung memanfaatkan waktu sore di kedai kopi untuk membaca buku, menyelesaikan pekerjaan, atau sekadar beristirahat.',
          zh: '儘管天氣常下雨，在地咖啡店的氣氛反而顯得更加溫暖親切。許多顧客善用傍晚在咖啡店的時間看書、完成工作，或單純休息片刻。'
        }
      ],
      wordMeta: {
        hujan: { zh: '雨／下雨', root: 'hujan', note: 'musim hujan 雨季、hujan deras 大雨。' },
        kopi: { zh: '咖啡', root: 'kopi', note: 'kedai kopi 咖啡店、kopi susu 拿鐵。' },
        kedai: { zh: '小店／咖啡館', root: 'kedai', note: '新聞與招牌高頻詞，比 kafe 更具在地感。' },
        hangat: { zh: '溫暖的／溫熱的', root: 'hangat', note: '可形容飲料（溫熱）也可形容氣氛（溫馨）。' },
        pengunjung: { zh: '訪客／顧客', root: 'peN- + kunjung（拜訪，K 脫落）', note: '觀光、店家、展覽新聞必讀高頻詞！' },
        sore: { zh: '傍晚／下午三點後', root: 'sore', note: '雅加達下班塞車與聚會關鍵時段。' },
        musim: { zh: '季節', root: 'musim', note: 'musim hujan 雨季、musim kemarau 乾季。' }
      }
    },
    {
      id: 'news-04',
      category: '🏝️ 峇里島觀光與環保',
      title: 'Desa Wisata di Bali Ajak Wisatawan Kurangi Sampah Plastik',
      zhTitle: '峇里島觀光村邀請旅客共同減少塑膠垃圾',
      date: 'Pariwisata · 永續旅遊',
      paragraphs: [
        {
          id: 'Beberapa desa wisata di Bali meluncurkan program ramah lingkungan untuk mengurangi sampah plastik di area pantai dan sawah. Melalui program ini, para wisatawan diajak membawa botol minum sendiri selama berkeliling desa.',
          zh: '峇里島多個觀光村推出友善環境計畫，以減少海灘與稻田區的塑膠垃圾。透過這項計畫，主辦單位邀請旅客在遊覽村莊期間自備水壺。'
        },
        {
          id: 'Warga desa juga menyediakan titik isi ulang air minum gratis bagi wisatawan di beberapa lokasi strategis. Dengan cara ini, wisatawan tetap mudah mendapatkan air bersih tanpa harus membeli botol plastik sekali pakai yang menambah sampah.',
          zh: '村莊居民也在數個重要地點為旅客提供免費飲水裝水站。藉此方式，旅客不必購買會增加垃圾的一次性塑膠瓶，依然能輕鬆取得乾淨飲水。'
        },
        {
          id: 'Banyak wisatawan menyambut baik program desa ini karena pantai terlihat jauh lebih bersih. Pengelola desa berharap kebiasaan mengurangi sampah plastik dapat terus dijaga oleh warga lokal maupun wisatawan.',
          zh: '許多旅客非常歡迎這座村莊的計畫，因為海灘看起來乾淨多了。村莊管理單位希望減塑習慣能由當地居民與旅客共同延續。'
        }
      ],
      wordMeta: {
        wisatawan: { zh: '觀光客／旅客', root: 'wisata（旅遊）+ -wan（人）', note: '旅遊報導必備高頻詞。' },
        desa: { zh: '村莊', root: 'desa', note: 'desa wisata = 觀光村。' },
        sampah: { zh: '垃圾', root: 'sampah', note: 'tempat sampah 垃圾桶、sampah plastik 塑膠垃圾。' },
        plastik: { zh: '塑膠', root: '借詞', note: 'kantong plastik 塑膠袋。' },
        program: { zh: '計畫／方案', root: '借詞', note: '政府與社區新聞極高頻詞。' }
      }
    }
  ],

  // =========================================================================
  // 8. 3-Step Closed-Loop Active Output Scenarios (自行輸出 → 權威核對 → 閉書重說)
  // =========================================================================
  outputScenarios: [
    {
      id: 'out-01', category: '日常骨架裂變', context: '☕ 咖啡廳點餐客製',
      promptZh: '我想點一杯冰拿鐵，但不要太甜喔。',
      starter: 'Saya mau pesan ..., tapi jangan terlalu ...',
      baku: 'Saya mau pesan satu es kopi susu, tetapi jangan terlalu manis.',
      santai: 'Saya mau pesan es kopi susu satu, tapi jangan terlalu manis ya.',
      keywords: ['mau', 'kopi', 'tapi', 'jangan', 'manis'],
      traps: [
        { pattern: 'tidak terlalu manis', msg: '「不要太甜」當作點餐叮囑時用 jangan terlalu manis（別太甜）比 tidak 更道地自然！' },
        { pattern: 'manis terlalu', msg: '注意詞序：程度副詞 terlalu（太）放在形容詞前面 → terlalu manis！' },
        { pattern: 'bukan', msg: 'manis 是形容詞，絕不用 bukan，請用 jangan 或 tidak。' }
      ],
      why: '利用骨架詞 mau + tapi + jangan terlalu 輕鬆客製任何餐點！'
    },
    {
      id: 'out-02', category: '日常骨架裂變', context: '❌ 否定身分 vs 動作',
      promptZh: '他不是醫生，他是一位老師，但他還沒到學校。',
      starter: 'Dia bukan ..., dia ..., tapi dia belum ...',
      baku: 'Dia bukan dokter, dia guru, tetapi dia belum sampai di sekolah.',
      santai: 'Dia bukan dokter, dia guru, tapi dia belum sampai di sekolah.',
      keywords: ['bukan', 'dokter', 'guru', 'tapi', 'belum'],
      traps: [
        { pattern: 'tidak dokter', msg: '⚠️ 中式/初學陷阱！dokter（醫生）是名詞身分，只能用 bukan dokter，禁用 tidak dokter！' },
        { pattern: 'tidak sampai', msg: '「還沒到」請用 belum sampai，保留「即將到達」的語意！' }
      ],
      why: '同時練熟印尼語最關鍵的兩大否定：身分用 bukan、尚未完成用 belum！'
    },
    {
      id: 'out-03', category: '日常骨架裂變', context: '⏰ 時間與因果',
      promptZh: '我今天沒有時間，因為晚上七點半我有會議。',
      starter: 'Hari ini saya tidak punya ..., karena jam ... ada rapat.',
      baku: 'Hari ini saya tidak punya waktu karena jam setengah delapan malam saya ada rapat.',
      santai: 'Hari ini aku nggak ada waktu soalnya jam setengah delapan malam ada rapat.',
      keywords: ['tidak|nggak|gak', 'waktu', 'karena|soalnya', 'setengah delapan|tujuh tiga puluh', 'rapat'],
      traps: [
        { pattern: 'setengah tujuh', msg: '⚠️ 時間陷阱！setengah tujuh 是 6:30！7:30 必須說 setengah delapan（朝向八點的一半）或 jam tujuh tiga puluh！' },
        { pattern: 'bukan punya', msg: 'punya（有）是動詞，否定請用 tidak punya 或 nggak ada！' }
      ],
      why: '用 hari ini + tidak punya + karena + setengah delapan 一次練熟時間、否定與因果骨架。'
    },
    {
      id: 'out-04', category: '溝通修復必備', context: '👂 聽不懂時救命',
      promptZh: '不好意思，我聽不太懂，可以慢一點再說一次嗎？',
      starter: 'Maaf, saya kurang ..., bisa diulangi ...?',
      baku: 'Maaf, saya kurang mengerti, bisa diulangi lebih pelan?',
      santai: 'Maaf, aku kurang ngerti, boleh diulang lebih pelan ya?',
      keywords: ['maaf', 'ngerti|mengerti|paham', 'ulang|diulangi', 'pelan'],
      traps: [
        { pattern: 'pelan lebih', msg: '比較級 lebih（更）放在形容詞前面：lebih pelan（更慢一點）！' }
      ],
      why: '真實對話聽不懂時千萬別微笑點頭，直接說出這句就能立刻掌控節奏！'
    },
    {
      id: 'out-05', category: '旅遊與交通', context: '🛵 Gojek 確認上車點',
      promptZh: '是的先生，我穿白衣服在入口前面等您。',
      starter: 'Iya Pak, saya pakai ... di depan ...',
      baku: 'Iya Pak, saya memakai baju putih dan menunggu di depan pintu masuk.',
      santai: 'Iya Pak, saya pakai baju putih, tunggu di depan pintu masuk ya.',
      keywords: ['pak', 'pakai|memakai', 'baju putih', 'di depan', 'pintu masuk'],
      traps: [
        { pattern: 'putih baju', msg: '⚠️ D-M 詞序陷阱！印尼語修飾詞放後面：「白衣服」必須說 baju putih，不是 putih baju！' },
        { pattern: 'didepan', msg: '介詞 di 與地點名詞必須分寫：di depan！' }
      ],
      why: '印尼叫車最高頻實戰句，同時驗證 D-M 後置（baju putih）與空間骨架（di depan）。'
    },
    {
      id: 'out-06', category: '旅遊與交通', context: '🚆 條件句約時間',
      promptZh: '如果明天沒下雨，我們早上一起去市場吧。',
      starter: 'Kalau besok tidak ..., kita pergi ... bersama.',
      baku: 'Kalau besok tidak hujan, kita pergi ke pasar bersama besok pagi.',
      santai: 'Kalau besok nggak hujan, kita pergi ke pasar bareng pagi-pagi yuk.',
      keywords: ['kalau|jika', 'besok', 'tidak|nggak|gak', 'hujan', 'kita', 'pasar'],
      traps: [
        { pattern: 'kami', msg: '邀約對方「咱們一起去」包含聽者，請用 kita，不是 kami！' }
      ],
      why: '練習 kalau 條件骨架 + 包含性 kita + 方向介詞 ke。'
    },
    {
      id: 'out-07', category: '職場與觀點', context: '💼 表達觀點起手式',
      promptZh: '我覺得這是個好主意，但我們需要更多時間。',
      starter: 'Menurut saya, ini ..., tapi kita perlu ...',
      baku: 'Menurut saya, ini ide yang bagus, tetapi kita memerlukan lebih banyak waktu.',
      santai: 'Menurut saya, ini ide bagus, tapi kita perlu waktu lebih banyak.',
      keywords: ['menurut saya|saya pikir|saya rasa', 'ide', 'bagus|baik', 'tapi|tetapi', 'perlu|butuh|memerlukan', 'waktu'],
      traps: [
        { pattern: 'bagus ide', msg: '⚠️ D-M 詞序：中心名詞 ide 在前，形容詞 bagus 在後 → ide bagus / ide yang bagus！' }
      ],
      why: '用黃金起手式 Menurut saya + 轉折 tapi + 核心動詞 perlu，職場會議立刻能開口！'
    },
    {
      id: 'out-08', category: '職場與觀點', context: '🤔 委婉保留態度',
      promptZh: '我不太確定他會不會來，視明天的天氣而定。',
      starter: 'Saya kurang yakin apakah ..., tergantung ...',
      baku: 'Saya kurang yakin apakah dia akan datang, tergantung cuaca besok.',
      santai: 'Aku nggak yakin dia bakal datang atau nggak, tergantung cuaca besok sih.',
      keywords: ['yakin', 'dia', 'datang', 'tergantung', 'cuaca'],
      traps: [
        { pattern: 'besok cuaca', msg: '中心名詞在前：「明天的天氣」說 cuaca besok，不是 besok cuaca！' }
      ],
      why: '兩個超高頻語塊（Saya kurang yakin... + tergantung...）組合出極自然的高階表達。'
    },
    {
      id: 'out-09', category: '美食與支付', context: '💳 QRIS 結帳拆帳',
      promptZh: '不好意思，這裡可以用 QRIS 付款嗎？可以分開結帳嗎？',
      starter: 'Permisi, bisa bayar pakai ...? Bisa bayar ...?',
      baku: 'Permisi, apakah di sini bisa membayar pakai QRIS? Apakah bisa bayar terpisah?',
      santai: 'Permisi Kak, bisa bayar pakai QRIS nggak? Bisa bayar terpisah juga nggak?',
      keywords: ['bayar|membayar', 'qris', 'terpisah|pisah'],
      traps: [
        { pattern: 'disini', msg: '位置介詞 di 與 sini 必須分開寫：di sini！' }
      ],
      why: '當代印尼生活出鏡率最高的結帳句型，掌握 pakai QRIS 與 bayar terpisah 暢行無阻。'
    },
    {
      id: 'out-10', category: '日常骨架裂變', context: '👍 非常喜歡（避開中式直譯）',
      promptZh: '我非常喜歡這道菜，因為它的味道不會太辣。',
      starter: 'Saya sangat suka ... ini, karena rasanya tidak ...',
      baku: 'Saya sangat menyukai makanan ini karena rasanya tidak terlalu pedas.',
      santai: 'Saya suka banget makanan ini, soalnya rasanya nggak terlalu pedas.',
      keywords: ['suka|menyukai', 'makanan|masakan', 'karena|soalnya', 'tidak|nggak|gak', 'pedas'],
      traps: [
        { pattern: 'ini makanan', msg: '⚠️ D-M 指示詞後置：「這道菜」要說 makanan ini（名詞 + ini），不是 ini makanan！' }
      ],
      why: '記住「非常喜歡」在口語說 suka banget、正式說 sangat suka / sangat menyukai！'
    },
    {
      id: 'out-11', category: '旅遊與交通', context: '🧭 問路與距離',
      promptZh: '請問從這裡去火車站要多久？走路可以到嗎？',
      starter: 'Permisi, berapa lama dari ... ke ...? Bisa jalan kaki?',
      baku: 'Permisi, berapa lama dari sini ke stasiun kereta? Apakah bisa jalan kaki?',
      santai: 'Permisi Mas, dari sini ke stasiun berapa lama ya? Bisa jalan kaki nggak?',
      keywords: ['berapa lama', 'dari sini', 'ke stasiun', 'jalan kaki'],
      traps: [
        { pattern: 'berapa jauh', msg: 'berapa jauh 問「多遠（距離）」，問「要多久（時間）」請用 berapa lama！' }
      ],
      why: '空間鐵三角 dari sini ke stasiun + 時間疑問 berapa lama。'
    },
    {
      id: 'out-12', category: '職場與觀點', context: '📅 委婉拒絕邀約',
      promptZh: '其實我很想去，但是我還得先完成這份工作。',
      starter: 'Sebenarnya saya mau ..., tapi saya masih harus ...',
      baku: 'Sebenarnya saya sangat ingin pergi, tetapi saya masih harus menyelesaikan pekerjaan ini dulu.',
      santai: 'Sebenernya aku mau banget ikut, tapi masih harus beresin kerjaan ini dulu.',
      keywords: ['sebenarnya|sebenernya', 'mau|ingin', 'tapi|tetapi', 'harus', 'kerja|pekerjaan|kerjaan'],
      traps: [
        { pattern: 'walaupun', msg: '若用 sebenarnya ... tapi ... 語氣最委婉自然；如果改用 walaupun 就不要再加 tapi。' }
      ],
      why: '職場與社交最優雅的拒絕公式：Sebenarnya... tapi masih harus...。'
    },
    {
      id: 'out-13', category: '日常骨架裂變', context: '🔄 雖然……（防中式雙連詞）',
      promptZh: '雖然外面正在下大雨，這家小攤還是很熱鬧。',
      starter: 'Walaupun di luar sedang ..., warung ini masih ...',
      baku: 'Walaupun di luar sedang hujan deras, warung ini tetap sangat ramai.',
      santai: 'Walaupun di luar lagi hujan deras, warung ini tetap ramai banget.',
      keywords: ['walaupun|meskipun', 'di luar', 'hujan', 'ramai|rame'],
      traps: [
        { pattern: 'tapi|tetapi', msg: '⚠️ 華語常見干擾！標準印尼語用了 walaupun/meskipun 後，後半句「不要」再加 tapi/tetapi，直接接子句（可用 tetap 仍然）！' }
      ],
      why: '根除華語者「雖然……但是……」疊用習慣的黃金練習題！'
    },
    {
      id: 'out-14', category: '美食與支付', context: '🛍️ 市場親切殺價',
      promptZh: '阿姨，這件衣服可以便宜一點嗎？我買兩件。',
      starter: 'Bu, baju ini bisa ... sedikit? Saya beli ...',
      baku: 'Bu, apakah baju ini bisa kurang sedikit harganya? Saya membeli dua potong.',
      santai: 'Bu, baju ini boleh kurang dikit nggak? Aku beli dua ya.',
      keywords: ['bu', 'baju ini', 'kurang|murah', 'dua'],
      traps: [
        { pattern: 'ini baju', msg: '「這件衣服」是 baju ini（名詞在前，ini 在後）！' }
      ],
      why: '市場殺價最受歡迎的道地說法是 boleh kurang sedikit（可以少一點嗎）！'
    },
    {
      id: 'out-15', category: '溝通修復必備', context: '☕ 咖啡廳找插座與 Wi-Fi',
      promptZh: '請問這裡的 Wi-Fi 密碼是什麼？那張桌子附近有插座嗎？',
      starter: 'Permisi, apa password Wi-Fi di sini? Apakah ada stopkontak di dekat ...?',
      baku: 'Permisi, apa kata sandi Wi-Fi di sini? Apakah ada stopkontak di dekat meja itu?',
      santai: 'Kak, password Wi-Fi di sini apa ya? Ada colokan di dekat meja itu nggak?',
      keywords: ['wi-fi|wifi', 'di sini', 'stopkontak|colokan', 'meja itu'],
      traps: [
        { pattern: 'itu meja', msg: '「那張桌子」必須說 meja itu（D-M 詞序）！' }
      ],
      why: '數位遊民在印尼咖啡館 Nongkrong 必備句！注意口語插座常叫 colokan，書面叫 stopkontak。'
    },
    {
      id: 'out-16', category: '職場與觀點', context: '💡 提出新方案',
      promptZh: '不如我們一邊吃午餐一邊討論明天的計畫吧？',
      starter: 'Bagaimana kalau kita ... sambil ...?',
      baku: 'Bagaimana kalau kita membahas rencana besok sambil makan siang?',
      santai: 'Gimana kalau kita ngobrolin rencana besok sambil makan siang?',
      keywords: ['bagaimana kalau|gimana kalau', 'kita', 'sambil', 'makan siang', 'rencana'],
      traps: [
        { pattern: 'besok rencana', msg: '「明天的計畫」是 rencana besok！' }
      ],
      why: '結合提案起手式 Bagaimana kalau kita + 同時骨架 sambil，一氣呵成！'
    }
  ],

  // =========================================================================
  // 9. Direct-Then-Drill 5-Minute Bottleneck Micro-Drill Banks
  // =========================================================================
  bottleneckDrills: [
    {
      id: 'time_slicing',
      tactic: '時間切片 (Time Slicing)',
      skillTag: 'listening',
      icon: '⏱️',
      title: '10 秒極速開場與救命聽答',
      desc: '切出真實對話最關鍵的前 3 秒瞬間反覆練到條件反射，不再腦袋空白！',
      items: [
        { audio: 'Mau makan di sini atau dibungkus, Kak?', prompt: '店員剛說了什麼？請在 5 秒內秒選正確回應：', options: ['Dibungkus saja ya, Mas.（外帶就好）', 'Jam setengah delapan.（七點半）', 'Saya dari Taiwan.（我來自台灣）'], answer: 'Dibungkus saja ya, Mas.（外帶就好）', explain: 'Makan di sini（內用）atau dibungkus（外帶）是印尼餐飲第一高頻問句！' },
        { audio: 'Halo Kak, penjemputan sesuai titik ya?', prompt: 'Gojek 司機發來語音，你在問什麼？如何秒回？', options: ['Iya Pak, sesuai titik di depan lobi.（對，照定位點在大廳前）', 'Sedikit pedas saja.（微辣就好）', 'Saya bukan dokter.（我不是醫生）'], answer: 'Iya Pak, sesuai titik di depan lobi.（對，照定位點在大廳前）', explain: 'Sesuai titik = 照地圖定位點！聽到這句立刻回報地標與衣著。' },
        { audio: 'Mau bayar tunai atau pakai QRIS?', prompt: '收銀台排長龍，店員問了這句，馬上接招：', options: ['Pakai QRIS ya, Kak.（用 QRIS 喔）', 'Kopi susu panas.（熱拿鐵）', 'Lurus lalu belok kiri.（直走再左轉）'], answer: 'Pakai QRIS ya, Kak.（用 QRIS 喔）', explain: 'Tunai（現金）atau pakai QRIS（掃碼）→ 結帳必聽黃金二選一。' },
        { audio: 'Kamu sudah makan belum?', prompt: '印尼朋友見面最常問的寒暄，還沒吃怎麼秒回？', options: ['Belum, baru mau cari makan.（還沒，正要找東西吃）', 'Tidak makan.（生硬直譯）', 'Bukan makan.（語法錯誤）'], answer: 'Belum, baru mau cari makan.（還沒，正要找東西吃）', explain: '「還沒」永遠用 Belum，不要用 Tidak 或 Bukan！' },
        { audio: 'Pedasnya mau level berapa, Kak?', prompt: '麵攤老闆問你辣度，只想微辣要秒說：', options: ['Sedikit pedas saja ya, Pak.（微辣就好）', 'Tidak manis.（不要甜）', 'Sudah cukup lama.（已經很久）'], answer: 'Sedikit pedas saja ya, Pak.（微辣就好）', explain: '印尼微辣說 sedikit pedas；中辣是 pedas sedang；不辣是 tidak pedas / jangan pedas。' },
        { audio: 'Maaf, ruang rapatnya di lantai berapa ya?', prompt: '同事問會議室在幾樓，請聽音秒懂關鍵詞：', options: ['詢問在幾樓（lantai berapa）', '詢問幾點開會', '詢問有幾個人'], answer: '詢問在幾樓（lantai berapa）', explain: 'Lantai = 樓層；lantai tiga = 三樓。' }
      ]
    },
    {
      id: 'audio_santai',
      tactic: '認知組件拆解 (Cognitive Components)',
      skillTag: 'register',
      icon: '🎧',
      title: 'Baku 書面 ↔ Santai 街頭速聽拆解',
      desc: '剝離書寫與複雜文法，單獨攻克「聽懂真實雅加達口語縮讀」與易混音辨識！',
      items: [
        { audio: 'Aku nggak ngerti maksudnya apa sih.', prompt: '盲聽街頭口語！這句對應的標準意思是什麼？', options: ['我不明白這是什麼意思（Saya tidak mengerti maksudnya apa）', '我已經懂了所有內容', '我現在很餓想吃飯'], answer: '我不明白這是什麼意思（Saya tidak mengerti maksudnya apa）', explain: '口語常將 tidak 變 nggak、mengerti 省去 me- 變 ngerti！' },
        { audio: 'Lagi ngapain kamu sekarang?', prompt: '朋友打電話開頭常講這句，他在問什麼？', options: ['你現在正在做什麼？（Sedang melakukan apa?）', '你去哪裡買的？', '你什麼時候回家？'], answer: '你現在正在做什麼？（Sedang melakukan apa?）', explain: 'lagi = sedang（正在），ngapain = melakukan apa（做什麼）！雅加達口語第一名問句。' },
        { audio: 'Gimana dong? Jalannya macet banget nih!', prompt: '聽出三個口語關鍵詞 gimana / banget / nih，整句意思是？', options: ['怎麼辦啊？路上超塞的欸！', '太棒了，路上非常順暢！', '請問這班公車去哪裡？'], answer: '怎麼辦啊？路上超塞的欸！', explain: 'gimana = bagaimana（怎麼辦）、banget = sangat（超/非常）、dong/nih 語氣助詞。' },
        { audio: 'Bentar ya, aku udah otw keluar nih.', prompt: 'Gojek 聊天與約朋友必聽這句，意思是？', options: ['等一下喔，我已經正在出來路上了', '抱歉我取消訂單了', '我昨天已經回家了'], answer: '等一下喔，我已經正在出來路上了', explain: 'bentar = sebentar（等一下）、udah = sudah（已經）、otw = on the way（在路上）。' },
        { audio: 'Kita ketemu jam setengah sembilan ya.', prompt: '精準耳辨時間！請問約在幾點？', options: ['08:30', '09:30', '09:15'], answer: '08:30', explain: 'Setengah sembilan = 朝向九點的一半 = 8:30！' },
        { audio: 'Nyanyi lagu baru dengan teman.', prompt: '分辨鼻音組合 ny 與 ng：句子中的 nyanyi 是什麼意思？', options: ['唱歌（ny 發 /ɲ/ 單一顎鼻音）', '睡覺', '買菜'], answer: '唱歌（ny 發 /ɲ/ 單一顎鼻音）', explain: 'ny 是單一子音 /ɲ/（nya-nyi），ng 是舌根鼻音 /ŋ/（de-ngan）。' },
        { audio: 'Gpp kok, santai aja dulu.', prompt: '對方聽到你道歉後回這句，意思是？', options: ['沒關係啦，先放輕鬆就好（Tidak apa-apa, santai saja）', '我很生氣，快道歉', '現在沒空理你'], answer: '沒關係啦，先放輕鬆就好（Tidak apa-apa, santai saja）', explain: 'gpp = nggak apa-apa（沒關係），aja = saja（就好）！' }
      ]
    },
    {
      id: 'copycat_connectors',
      tactic: '模仿者法 (Copycat Connectors)',
      skillTag: 'skeleton',
      icon: '🪞',
      title: '邏輯連接詞單點替換鑽研',
      desc: '固定同一段生活場景，只專注替換邏輯骨架詞（tapi / karena / kalau / walaupun / supaya / sambil），秒建立邏輯語感！',
      items: [
        { audio: 'Saya suka kafe ini, ___ harganya agak mahal.', prompt: '「我喜歡這家咖啡廳，___ 價格有點貴。」選入正確轉折骨架：', options: ['tapi（但是）', 'karena（因為）', 'supaya（為了）'], answer: 'tapi（但是）', explain: '前後語意反轉（喜歡 vs 有點貴）→ 必選 tapi！' },
        { audio: 'Kita berangkat lebih pagi ___ tidak kena macet.', prompt: '「我們早點出門 ___ 不要遇上塞車。」選入表達目的的骨架：', options: ['supaya（為了/以免）', 'walaupun（雖然）', 'atau（或者）'], answer: 'supaya（為了/以免）', explain: '做 A（早出門）目的是達成 B（不塞車）→ 選 supaya（口語 biar / 書面 agar）。' },
        { audio: '___ hujan deras, acara konser tetap berjalan lancar.', prompt: '「___ 下大雨，演唱會活動仍然順利進行。」選入讓步骨架：', options: ['Walaupun（雖然/儘管）', 'Jadi（所以）', 'Sambil（一邊）'], answer: 'Walaupun（雖然/儘管）', explain: '讓步關係且後半句已用 tetap（仍然）未加 tapi → 選 Walaupun / Meskipun！' },
        { audio: 'Dia suka belajar bahasa Indonesia ___ mendengarkan podcast.', prompt: '「他喜歡 ___ 聽 Podcast ___ 學印尼語。」（同一人同時做兩件事）：', options: ['sambil（一邊……一邊）', 'karena（因為）', 'bukan（不是）'], answer: 'sambil（一邊……一邊）', explain: '同一主詞同時進行兩動作 → 條件反射選 sambil！' },
        { audio: '___ kamu punya waktu besok sore, mari kita minum kopi.', prompt: '「___ 你明天傍晚有時間，我們一起喝咖啡吧。」選入假設條件骨架：', options: ['Kalau（如果）', 'Sudah（已經）', 'Dengan（用/和）'], answer: 'Kalau（如果）', explain: '建立條件假設 → 必選 Kalau（書面 Jika）。' },
        { audio: 'Jalanan sangat macet, ___ saya tiba terlambat sepuluh menit.', prompt: '「路上非常塞車，___ 我遲到了十分鐘。」選入結果骨架：', options: ['jadi（所以/因此）', 'sebelum（在之前）', 'tetapi（但是）'], answer: 'jadi（所以/因此）', explain: '前因（塞車）導出後果（遲到）→ 選 jadi（書面 sehingga / oleh karena itu）。' }
      ]
    },
    {
      id: 'affix_reading',
      tactic: '放大鏡法 (Magnifying Glass — 閱讀提速)',
      skillTag: 'reading',
      icon: '🔍',
      title: '閱讀核心：Imbuhan 詞綴秒剝字根鑽研',
      desc: '印尼語閱讀最大的提速密碼！把新聞與小說裡長長的衍生詞「1 秒剝出字根＋判斷詞性與語態」。',
      items: [
        { audio: 'pembayaran', prompt: '新聞超高頻詞「pembayaran」：剝掉環綴 peN-...-an 後字根與意思是？', options: ['字根 bayar（付）→ 付款／支付（名詞）', '字根 layar（螢幕）→ 螢幕', '字根 baru（新）→ 新聞'], answer: '字根 bayar（付）→ 付款／支付（名詞）', explain: 'peN-...-an 常表動作過程名詞：bayar（付）→ pembayaran（付款）。' },
        { audio: 'menyadari', prompt: '小說高頻詞「menyadari」：還原 K/T/S/P 鼻音同化後，字根是？', options: ['sadar（清醒/覺察）→ 意識到', 'nyata（真實）→ 實現', 'cari（找）→ 尋找'], answer: 'sadar（清醒/覺察）→ 意識到', explain: 'meny- 幾乎永遠對應 S 開頭字根！sadar → menyadari（意識到）。' },
        { audio: 'pengunjung', prompt: '觀光報導詞「pengunjung」：剝掉 peN-（K 脫落）後字根與意思是？', options: ['kunjung（拜訪）→ 訪客／顧客', 'tunggu（等待）→ 等待者', 'kunci（鑰匙）→ 鎖匠'], answer: 'kunjung（拜訪）→ 訪客／顧客', explain: 'peng- + K 脫落：kunjung（拜訪）→ pengunjung（訪客/遊客）。' },
        { audio: 'tertinggal', prompt: '旅遊突發詞「tertinggal」：前綴 ter- + tinggal（留）在語境中常代表？', options: ['不小心遺忘／落下了（意外態）', '刻意住在某地', '最貴的東西'], answer: '不小心遺忘／落下了（意外態）', explain: 'ter- 表示「非意圖的意外狀態」：Dompet saya tertinggal（我錢包不小心忘帶了）。' },
        { audio: 'perjalanan', prompt: '日常閱讀詞「perjalanan」：剝掉 per-...-an 後字根 jalan（走/路），意思是？', options: ['旅程／行程（名詞）', '走路的人', '被走過'], answer: '旅程／行程（名詞）', explain: 'per-...-an 對應 ber- 動詞（berjalan 走）→ perjalanan（旅程）。' },
        { audio: 'memakai', prompt: '高頻動詞「memakai」：還原 P 脫落同化後的字根是？', options: ['pakai（使用/穿戴）', 'makan（吃）', 'masuk（進入）'], answer: 'pakai（使用/穿戴）', explain: 'mem- + P 脫落：pakai → memakai！口語直接說 pakai，閱讀見 memakai。' },
        { audio: 'menuliskan', prompt: '看到「menuliskan」與「dituliskan」，兩者語態差異是？', options: ['menuliskan 主動（替人寫/寫下），dituliskan 被動（被寫下）', '前者是過去式，後者是未來式', '前者是名詞，後者是形容詞'], answer: 'menuliskan 主動（替人寫/寫下），dituliskan 被動（被寫下）', explain: 'meN- 表主動，di- 表被動！這是閱讀印尼報紙最核心的語態開關。' },
        { audio: 'keberhasilan', prompt: '長難詞拆解「keberhasilan」：別被長度嚇到！核心字根是？', options: ['hasil（成果）→ 成功（抽象名詞）', 'balik（返回）→ 返回', 'hari（日子）→ 每日'], answer: 'hasil（成果）→ 成功（抽象名詞）', explain: 'ke- + ber-hasil（成功）+ -an → keberhasilan（成功這個抽象概念）！一拆就懂！' }
      ]
    },
    {
      id: 'prereq_chaining',
      tactic: '前置連鎖 (Prerequisite Chaining)',
      skillTag: 'reading',
      icon: '⛓️',
      title: '真實印尼短訊解碼實戰（遇阻即補）',
      desc: '直接丟進真實的 WhatsApp 訊息、商店公告與行程確認，先嘗試破譯，卡住立刻補齊對應前置知識！',
      items: [
        { audio: 'Halo Kak, paket sudah saya taruh di satpam depan ya soalnya tadi nggak ada orang di rumah.', prompt: '📦 實戰破譯外送員 WhatsApp 訊息：你的包裹現在在哪裡？', options: ['放在前面警衛室（satpam），因為剛才家裡沒人', '外送員把包裹帶回倉庫了', '需要你下樓付現金'], answer: '放在前面警衛室（satpam），因為剛才家裡沒人', explain: '前置解碼：taruh（放）+ satpam（警衛）+ soalnya（因為）+ nggak ada orang（沒人）。' },
        { audio: 'Mohon maaf, hari ini kedai kami tutup lebih awal pukul 17.00 karena ada pemeliharaan listrik.', prompt: '🪧 實戰破譯咖啡廳門口公告：今天為何提早關門？', options: ['下午五點提早打烊，因電力維護（pemeliharaan listrik）', '今天全天免費請喝咖啡', '換到新地址營業'], answer: '下午五點提早打烊，因電力維護（pemeliharaan listrik）', explain: '前置解碼：tutup lebih awal（提早打烊）+ karena（因為）+ listrik（電力）。' },
        { audio: 'Teman-teman, rapat besok pagi dipindahkan ke jam setengah sepuluh di ruang lantai tiga ya.', prompt: '💼 實戰破譯公司群組通知：明天的會議改到幾點、在哪裡？', options: ['改到明早 9:30，在三樓會議室', '改到明早 10:30，在一樓大廳', '明天會議直接取消'], answer: '改到明早 9:30，在三樓會議室', explain: '前置解碼：di-pindah-kan（被移至）+ setengah sepuluh（9:30！）+ lantai tiga（三樓）。' },
        { audio: 'Promo khusus hari ini: beli dua es kopi susu, gratis satu roti panggang. Hanya berlaku untuk pembayaran QRIS.', prompt: '🧾 實戰破譯促銷海報：享有買二送一的條件是什麼？', options: ['限今天且必須使用 QRIS 付款', '必須外帶才打折', '只有早上七點前有效'], answer: '限今天且必須使用 QRIS 付款', explain: '前置解碼：gratis（免費）+ hanya berlaku untuk（僅適用於）+ pembayaran QRIS。' },
        { audio: 'Peringatan cuaca: sebagian wilayah Jakarta diperkirakan akan mengalami hujan deras disertai angin kencang sore ini.', prompt: '🌦️ 實戰破譯氣象推播：今天傍晚外出該做什麼準備？', options: ['帶雨具注意強風豪雨（hujan deras + angin kencang）', '天氣非常炎熱乾燥', '明天早上才會變天'], answer: '帶雨具注意強風豪雨（hujan deras + angin kencang）', explain: '前置解碼：diperkirakan（預估）+ hujan deras（大雨）+ angin kencang（強風）。' }
      ]
    },
    {
      id: 'prosody_copycat',
      tactic: '音調模仿對比法 (Copycat Prosody & Phonetics)',
      skillTag: 'output',
      icon: '🎙️',
      title: '口腔肌肉與語調對比模仿鑽研',
      desc: '拆解印尼語最關鍵的口腔程序記憶：倒數第二音節重音、句尾上揚問句、弱化 e /ə/ vs 前母音 /e/、字尾 -k 喉塞音與輕彈舌 r！',
      items: [
        { audio: 'Sudah makan? / Sudah makan.', prompt: '耳辨並模仿語調對比：印尼語口語不加 apakah 時，如何單靠「語調」把肯定句「Sudah makan.」變成問句？', options: ['句尾音調明顯上揚（makan↗），重音仍落在倒數第二音節 ma-', '把每個音節都改成中文四聲重讀', '必須把動詞放到句尾倒裝'], answer: '句尾音調明顯上揚（makan↗），重音仍落在倒數第二音節 ma-', explain: '印尼語無字彙聲調，但有「語句語調」：句尾上揚即為是非問句，句尾平降即為肯定回答！' },
        { audio: 'enam / enak', prompt: '模仿印尼語唯一一組「同字母雙母音 e」對比：enam（六）與 enak（好吃）的開頭 e 發音有何差異？', options: ['enam 發中央弱母音 /ə/（如英文 ago 的 a），enak 發清晰前母音 /e/（如英文 bed）', '兩個字開頭母音完全一模一樣', 'enam 的 e 不發音直接念 nam'], answer: 'enam 發中央弱母音 /ə/（如英文 ago 的 a），enak 發清晰前母音 /e/（如英文 bed）', explain: '80% 印尼前綴（se-, ke-, pe-, ber-, me-）與 enam/empat/beli 都發放鬆的 /ə/；enak/besok/merah 則發嘴角微張的 /e/！' },
        { audio: 'bapak / tidak / enak', prompt: '口腔煞車肌肉訓練：bapak、tidak、enak 字尾的「-k」道地發音應該怎麼收尾？', options: ['舌根輕頂軟顎立刻「喉塞急煞」（不吐氣爆破），絕不念成「克的氣音」', '用力噴氣念出「克！」', '完全省略連閉氣都不用'], answer: '舌根輕頂軟顎立刻「喉塞急煞」（不吐氣爆破），絕不念成「克的氣音」', explain: '字尾 -k 是喉塞音 /ʔ/（像台語「鴨 ah」急收音），一旦噴出「克」氣音就會聽起來濃濃外國腔！' },
        { audio: 'terima kasih / rumah baru', prompt: '彈舌 r 肌肉模仿：唸 terima 與 baru 時，印尼語的「r」口腔動作是什麼？', options: ['舌尖輕觸上齒齦靠氣流快速輕彈 1–2 下（/r/），不像美式英語捲舌向後縮', '舌頭往喉嚨深處捲成美式兒化音', '用嘴唇摩擦發 /v/ 的音'], answer: '舌尖輕觸上齒齦靠氣流快速輕彈 1–2 下（/r/），不像美式英語捲舌向後縮', explain: '放鬆舌尖輕拍上齒齦（類似日語 ra 或快速唸中文「得拉」的過渡拍擊），語流立刻清脆道地！' },
        { audio: 'dengan bunga / banyak nyamuk', prompt: '鼻音連讀對比：dengan（和/用）的 ng 與 banyak（很多）的 ny 發音部位差在哪裡？', options: ['ng 用舌根貼軟顎發 /ŋ/（連後面母音不拆開），ny 用舌面貼硬顎發單一鼻音 /ɲ/（像中文「娘」開頭）', 'ny 要拆成 n + y 兩個音節停頓念', '兩者都念成一般的 /n/'], answer: 'ng 用舌根貼軟顎發 /ŋ/（連後面母音不拆開），ny 用舌面貼硬顎發單一鼻音 /ɲ/（像中文「娘」開頭）', explain: '記住音節切分：de·ngan（ng 跟後母音連讀！）、ba·nyak（ny 跟後母音連讀！），跟讀兩遍建立口腔慣性！' }
      ]
    }
  ],

  // =========================================================================
  // 10. Stage 0 Metalearning, Sprints, and 9-Principle Weekly Self-Audit
  // =========================================================================
  metalearning: {
    threeColumns: [
      {
        type: '概念 (Concepts)',
        badge: '需理解邏輯，不用死背',
        color: 'accent',
        items: [
          'SVO 基礎語序（與中文同）＋ D-M 修飾後置法則（kopi panas、baju ini）',
          '無動詞時態變位：改用體貌骨架（sudah / belum / sedang / akan）控管時間',
          '雙語體意識：Baku（閱讀新聞/書面）vs Santai/Gaul（街頭聽說）',
          'Imbuhan 詞綴構詞系統（主被動 meN-/di-、意外 ter-、名詞化 peN-/ke-an）'
        ],
        tactic: '透過「平行雙語小說對照」與「費曼白話自我解釋」快速內化。'
      },
      {
        type: '事實 (Facts)',
        badge: '需精準提取記憶',
        color: 'warning',
        items: [
          '50 個高頻功能骨架詞（代詞、體貌、連接詞、介詞、疑問與否定）',
          '20 個核心動詞（兼記口語原型與書面 meN- 形式）',
          '24+ 高頻語塊（Menurut saya、Tergantung、Soalnya、Selain itu）',
          '報紙 3+ 次高頻實詞、稱謂（Pak/Bu/Mas/Mbak/Kak）與 setengah 半點規則'
        ],
        tactic: '先壓縮聚焦 50 骨架＋報紙 3+ 高頻詞，用 SRS（1/3/7/14/30天）科學抗遺忘。'
      },
      {
        type: '程序 (Procedures)',
        badge: '需反覆實作轉為肌肉反射',
        color: 'success',
        items: [
          '口腔節奏與關鍵音（c/j、ng/ny、e 雙音、輕彈 r）的大聲 2 遍朗讀',
          '不經中文逐字翻譯的「語塊替換裂變」與「三步防錯閉環」開口輸出',
          '盲聽雅加達自然語速（Baku ↔ Santai 縮讀即時解碼）',
          '閱讀時 1 秒剝除詞綴抓字根的視覺掃描本能'
        ],
        tactic: '用「三步防錯輸出器」＋「5 分鐘 Direct-Then-Drill 瓶頸鑽研」直接開練！'
      }
    ],
    sprints: [
      {
        id: '7day',
        title: '🔥 7 天極限解碼營（Daniel Tammet 骨架衝刺）',
        duration: '7 天 · 每天 1–2 個 50 分鐘深度區塊',
        goal: '零基礎或卡關者 7 天建立真實聽說讀底層骨架，能看懂日常短文並開口組織完整想法！',
        days: [
          { day: 'Day 1', title: '立起鋼筋：5 名詞頓悟 + 前 25 骨架詞（人稱/時間體貌）+ 10 核心動詞', targetView: 'skeleton-view' },
          { day: 'Day 2', title: '打通邏輯：後 25 骨架詞（連接詞/介詞/疑問否定）+ 20 動詞核裂變', targetView: 'skeleton-view' },
          { day: 'Day 3', title: '平行閱讀 I：《雅加達混亂早晨》防查字典猜詞 + 大聲朗讀 2 遍 + 微故事 1–2', targetView: 'reading-view' },
          { day: 'Day 4', title: '平行閱讀 II：《辦公室第一次簡報》+ 新聞 3+ 高頻詞過濾 + 加入 SRS', targetView: 'reading-view' },
          { day: 'Day 5', title: '主動口語閉環：24 黃金起手式語塊 + 三步防錯輸出 8 情境（強制閉書重說）', targetView: 'output-drill-view' },
          { day: 'Day 6', title: 'Direct-Then-Drill：攻克你的速率瓶頸（Baku↔Santai 速聽 + 詞綴剝根閱讀鑽研）', targetView: 'output-drill-view' },
          { day: 'Day 7', title: '實戰總驗收：平行閱讀《搭錯車》+ Indo Quest 聽說讀挑戰 + 3 分鐘印尼語自我訪談！', targetView: 'reading-view' }
        ]
      },
      {
        id: '30day',
        title: '🚀 30 天溝通與閱讀流利衝刺（兼職可複製）',
        duration: '4 週 · 每天 30–50 分鐘（含試跑週校準）',
        goal: '穩定掌握 A2–B1 日常聽說溝通、能獨立閱讀印尼生活新聞與短篇故事！',
        days: [
          { day: 'Week 1', title: '骨架自動化：50 骨架詞條件反射 100% + 20 動詞裂變 + 微故事 4 篇朗讀', targetView: 'skeleton-view' },
          { day: 'Week 2', title: '可理解輸入爆發：4 篇平行故事防查字典完成 + 4 篇新聞 3+ 高頻詞入庫 SRS', targetView: 'reading-view' },
          { day: 'Week 3', title: '高直接性口語：16 組三步防錯輸出閉環 + 30 大實境會話盲聽跟讀', targetView: 'output-drill-view' },
          { day: 'Week 4', title: '瓶頸殲滅與整合：五大微型鑽研全破 + Indo Quest S1–S8 聽力閱讀闖關', targetView: 'output-drill-view' }
        ]
      },
      {
        id: 'maintenance',
        title: '🌱 結業後低成本維護路徑（抗遺忘長青）',
        duration: '每週 2 次 × 20–30 分鐘（遞減式維護）',
        goal: '利用遺忘曲線長尾效應，用最少時間把高強度衝刺成果轉化為終身程序性本能！',
        days: [
          { day: '週三 20 分', title: '清空到期 SRS 複習卡 + 讀 1 篇新聞 3+ 高頻詞並大聲朗讀 2 遍', targetView: 'reading-view' },
          { day: '週日 30 分', title: '做 1 輪三步防錯口語輸出 + 1 個瓶頸微型鑽研（或線上母語導師 30 分鐘對話）', targetView: 'output-drill-view' },
          { day: '每月檢討', title: '檢視九大原則檢核表，若遇高原期啟動 1 個 A/B 學習實驗（如禁用簡單詞、盲聽播客）', targetView: 'ultralearning-view' }
        ]
      }
    ],
    ninePrinciples: [
      { id: 'p1', name: '1. 後設學習 (Metalearning)', q: '我是否已釐清自己學印尼語的核心瓶頸（口語聽辨／詞綴閱讀），而非盲目背單字表？', fixLabel: '看三欄瓶頸分析', targetView: 'ultralearning-view' },
      { id: 'p2', name: '2. 專注力 (Focus)', q: '每次練習是否維持 25–50 分鐘無分心區塊（沒滑手機、沒多工）？', fixLabel: '啟動專注計時器', targetView: 'ultralearning-view' },
      { id: 'p3', name: '3. 直接性 (Directness)', q: '我今天的練習（聽原音、讀連貫故事、獨立開口造句）與真實溝通閱讀場景一致嗎？', fixLabel: '進入三步口語輸出', targetView: 'output-drill-view' },
      { id: 'p4', name: '4. 鑽研 (Drill)', q: '我是否主動面對最弱的速率瓶頸（如 Baku↔Santai 速聽、詞綴剝根），而不是只刷簡單題？', fixLabel: '啟動 5 分鐘鑽研', targetView: 'output-drill-view' },
      { id: 'p5', name: '5. 提取練習 (Retrieval)', q: '閱讀與造句時，我是否先「不查字典猜詞 / 不看答案開口」，再核對解答？', fixLabel: '開啟防查字典閱讀', targetView: 'reading-view' },
      { id: 'p6', name: '6. 回饋 (Feedback)', q: '我是否接受即時的「糾正回饋」，並立刻蓋掉答案大聲重說一遍？', fixLabel: '練三步防錯閉環', targetView: 'output-drill-view' },
      { id: 'p7', name: '7. 記憶留存 (Retention)', q: '我是否透過間隔重複（SRS）與反覆造句，將 50 骨架詞轉化為不假思索的肌肉反射？', fixLabel: '複習 50 骨架反射', targetView: 'skeleton-view' },
      { id: 'p8', name: '8. 直覺 (Intuition)', q: '我能用簡單白話解釋為什麼用 tidak/bukan、D-M 詞序與詞綴邏輯，而不只是死記中文翻譯嗎？', fixLabel: '寫費曼白話筆記', targetView: 'ultralearning-view' },
      { id: 'p9', name: '9. 實驗精神 (Experimentation)', q: '當進步變慢撞上高原期時，我是否嘗試換新語料、調語速或設定新限制做 A/B 實驗？', fixLabel: '紀錄 A/B 實驗', targetView: 'ultralearning-view' }
    ]
  },

  // =========================================================================
  // 11. Four-Engine Architecture Blueprint Data (Tammet x Ultralearning x Musk x Octalysis + AI Prompt Specs)
  // =========================================================================
  fourEngine: {
    muskPrinciples: {
      utilityFormula: '總學習效用 ＝（真實開口與無字典閱讀場景數 × 平均理解流暢度）－（背誦孤立名詞摩擦 ＋ 過度文法消耗）',
      fiveSteps: [
        { step: 1, title: '1. 質疑學習要求', desc: '追問每個練習是否直接促成「真實印尼語聽說讀產出」——若只是為了背冷僻植物／動物單字表，一律視為冗餘。' },
        { step: 2, title: '2. 刪除低效步驟（10% 補回檢驗）', desc: '砍掉孤立名詞背誦與脫離語境的複雜環綴填空；若實戰中未發現有 10% 必須補回，代表刪得還不夠徹底！' },
        { step: 3, title: '3. 簡化與優化', desc: '確定「50 骨架＋平行閱讀＋三步閉環」不可缺少後，才極致簡化操作摩擦，絕不優化不該存在的功能。' },
        { step: 4, title: '4. 加速與並行（反帕金森死線）', desc: 'Day 1 學骨架詞的同時即並行開啟熟悉劇情的雙語閱讀，並設定緊迫但非災難性的 7 天／30 天衝刺期限。' },
        { step: 5, title: '5. 自動化與系統接管', desc: '在驗證有效的閉環上，才交由 SRS 間隔排程、報紙 3+ 詞頻過濾與 AI 六紅線遙測教練自動接管。' }
      ],
      pruningProfiles: [
        {
          id: 'travel_14d',
          title: '🏝️ 14 天峇里島／雅加達旅遊生存衝刺',
          badge: '極致減法 · 最快開口',
          deadlineDays: 14,
          preheatHours: 10,
          tradHours: 80,
          tradSentences: 25,
          prunedHours: 8,
          prunedSentences: 120,
          emphasizeList: [
            '50 個高頻骨架詞（重點鎖定 saya/kita、sudah/belum、mau/bisa、di/ke/dari、tidak/bukan）',
            '點餐辣度甜度（sedikit pedas / tanpa gula）、Gojek 定位（sesuai titik）、QRIS 掃碼與市場殺價',
            '尊稱系統（Pak / Bu / Mas / Mbak / Kak）與數字千位 ribu、半點 setengah 時間陷阱'
          ],
          excludeList: [
            '果斷延後：新聞抽象環綴（ke-...-an / peN-...-an / per-...-an）與正式公文書信變體',
            '果斷延後：文學成語俗諺（Peribahasa）與複雜被動句型二式',
            '果斷延後：超過 300 核心生活句以外的低頻名詞拼寫測驗'
          ],
          tenPercentRestoreNote: '實戰僅在「看機場／車站正式告示牌」時需補回約 10% 基礎被動詞綴 di-（如 ditutup 關閉、dilarang 禁止）。'
        },
        {
          id: 'daily_30d',
          title: '🗣️ 30 天印尼日常流利溝通（B1 聽說讀）',
          badge: '標準四引擎主力專案',
          deadlineDays: 30,
          preheatHours: 25,
          tradHours: 180,
          tradSentences: 45,
          prunedHours: 25,
          prunedSentences: 320,
          emphasizeList: [
            '100% 條件反射掌握 50 功能骨架詞 ＋ 20 核心動詞核裂變 ＋ 24 組黃金起手式 Chunks',
            'Baku（標準閱讀）↔ Santai（雅加達日常口語 nggak/udah/lagi/gimana）雙向秒切',
            '6 篇雙語平行故事防查字典掃描 ＋ 報紙 3+ 高頻活詞匯入造句工作台 ＋ 16 組三步防錯閉環'
          ],
          excludeList: [
            '果斷延後：冷門學術專有名詞、古典馬來文獻詞彙與罕見方言俚語',
            '果斷延後：死背 K/T/S/P 鼻音同化例外清單（改由閱讀高頻動詞自然眼熟剝根）'
          ],
          tenPercentRestoreNote: '進入第 3 週新聞閱讀時，精準補回 10% 高頻主被動詞綴（meN- / di- / ter-）剝根能力即可暢讀。'
        },
        {
          id: 'biz_90d',
          title: '💼 90 天台印商務駐點與跨文化協作',
          badge: '職場會議 · 正式得體',
          deadlineDays: 90,
          preheatHours: 35,
          tradHours: 320,
          tradSentences: 70,
          prunedHours: 60,
          prunedSentences: 600,
          emphasizeList: [
            '職場禮貌委婉語塊（Menurut saya... / Sebenarnya... tapi... / Bagaimana kalau kita...）',
            '會議時間異動（dipindahkan / setengah sepuluh）、報價付款（pembayaran / layanan）與 WA 商務溝通',
            '新聞 3+ 高頻商業與交通詞彙 ＋ 三步防錯攔截華語直譯（避免生硬冒犯長輩或客戶）'
          ],
          excludeList: [
            '果斷延後：過度隨便的街頭青少女流行迷因（如 bucin / salting 僅需聽懂不需主動用於商務）',
            '果斷延後：與業務無關的動植物、地理百科式生詞表'
          ],
          tenPercentRestoreNote: '商務簡報階段精準補回 10% 正式書面連接詞（namun / oleh karena itu / meskipun demikian）。'
        },
        {
          id: 'bipa_exam',
          title: '🎓 BIPA 進階檢定與深度閱讀精通',
          badge: '雙語體全開 · 詞綴解碼',
          deadlineDays: 90,
          preheatHours: 45,
          tradHours: 400,
          tradSentences: 90,
          prunedHours: 75,
          prunedSentences: 850,
          emphasizeList: [
            '完整 Imbuhan 構詞家族（meN-/-kan/-i、di-、ter-、ber-、peN-...-an、ke-...-an）1 秒剝根直覺',
            '書面正式語體（Baku）精準寫作與長難句邏輯骨架拆解（walaupun 不疊 tapi、D-M 多層 yang 修飾）',
            '費曼白板自我講解語法底層邏輯 ＋ 高頻 Peribahasa 文化隱喻理解'
          ],
          excludeList: [
            '果斷延後：無上下文的字典孤立背誦（所有進階詞一律從平行文本與報紙 3+ 活詞語境吸收）'
          ],
          tenPercentRestoreNote: '寫作衝刺期補回 10% 嚴格拼寫連分寫規範（di kantor 分寫 vs ditulis 連寫、-nya 連寫）。'
        }
      ],
      offRamps: [
        {
          id: 'relearn',
          icon: '🔖',
          title: '路徑 A：短期應急達標 →「未來快速重學錨點」',
          when: '適合旅遊或短期出差結束後暫不需每日使用印尼語者',
          action: '匯出保存你的「50 骨架詞 ＋ 核心 30 句 SRS JSON 備份包」。未來再次赴印尼前 3 天重跑一次條件反射抽測，即可喚醒 85% 記憶！'
        },
        {
          id: 'maintain',
          icon: '🌱',
          title: '路徑 B：通用語言掌握 →「每週 30 分鐘低強度維持模式」',
          when: '適合已達成日常溝通、希望終身保鮮不退化者（Scott Young 維護法）',
          action: '開啟護照「🛡️ 休養保護盾」卸除打卡焦慮；每週僅花 30 分鐘清空到期 SRS 卡＋朗讀 1 篇印尼新聞／與語伴對話 20 分鐘。'
        },
        {
          id: 'mastery',
          icon: '👑',
          title: '路徑 C：邁向母語級專業深度 →「下一輪專項超速專案」',
          when: '適合準備長駐雅加達、商務談判或挑戰高階專業閱讀者',
          action: '切換目標精靈至「90 天商務協作」或「BIPA 深度閱讀」，在費曼白板擔任導師解釋規則並建立專屬領域語塊庫！'
        }
      ]
    },

    chunkWorkbench: {
      starters: [
        { id: 'cw1', baku: 'Menurut saya,', santai: 'Menurutku,', zh: '依我看／我覺得，' },
        { id: 'cw2', baku: 'Saya kurang yakin apakah', santai: 'Aku kurang yakin apa', zh: '我不太確定是否' },
        { id: 'cw3', baku: 'Masalahnya adalah', santai: 'Soalnya,', zh: '問題在於／關鍵是' },
        { id: 'cw4', baku: 'Setahu saya,', santai: 'Setahuku,', zh: '據我所知，' },
        { id: 'cw5', baku: 'Hal itu tergantung pada', santai: 'Itu tergantung sama', zh: '那取決於（後接條件）', isNounFollower: true },
        { id: 'cw6', baku: 'Sebenarnya,', santai: 'Sebenernya,', zh: '老實說／其實，' }
      ],
      subjects: [
        { id: 'kita', zh: '我們（咱們）' },
        { id: 'saya', zh: '我' },
        { id: 'mereka', zh: '他們' },
        { id: 'penumpang', zh: '乘客們' }
      ],
      aspects: [
        { id: 'perlu', zh: '需要' },
        { id: 'belum bisa', zh: '還不能' },
        { id: 'sudah harus', zh: '已經必須' },
        { id: 'masih bisa', zh: '仍然可以' }
      ],
      actions: [
        { id: 'berangkat lebih awal ke', zh: '提早出發前往' },
        { id: 'memeriksa ulang', zh: '重新確認' },
        { id: 'membicarakan', zh: '討論關於' },
        { id: 'menggunakan', zh: '使用' }
      ],
      defaultLiveWords: [
        { word: 'stasiun MRT', zh: 'MRT 車站', source: '核心場景' },
        { word: 'pembayaran QRIS', zh: 'QRIS 數位支付', source: '新聞高頻' },
        { word: 'rencana besok', zh: '明天的計畫', source: '核心場景' },
        { word: 'layanan kereta', zh: '列車服務', source: '新聞高頻' },
        { word: 'kedai kopi lokal', zh: '在地咖啡館', source: '新聞高頻' }
      ],
      connectors: [
        { id: 'karena cuaca sedang hujan deras', zh: '，因為外頭正在下大雨' },
        { id: 'kalau ingin tiba tepat waktu', zh: '，如果想要準時抵達的話' },
        { id: 'tapi kita harus tanya jadwalnya dulu', zh: '，但我們得先問清楚時刻表' },
        { id: 'supaya perjalanan lebih nyaman', zh: '，好讓整趟行程更順暢舒適' }
      ]
    },

    forwardTests: [
      {
        id: 'ft-01',
        topic: '語序直覺預測（學前盲測：D-M 後置修飾）',
        question: '在還沒看規則前先猜猜看：如果 kopi 是「咖啡」、panas 是「熱的」、ini 是「這」，印尼語的「這杯熱咖啡」會怎麼排列？',
        options: ['kopi panas ini（咖啡 → 熱 → 這）', 'ini panas kopi（這 → 熱 → 咖啡）', 'panas kopi ini（熱 → 咖啡 → 這）'],
        answer: 'kopi panas ini（咖啡 → 熱 → 這）',
        insight: '🎯 學前預測激活大腦！印尼語鐵律是「主角永遠站最前面（D-M 法則）」：先講主角 kopi，再貼特徵 panas，最後指認 ini！'
      },
      {
        id: 'ft-02',
        topic: '時間體貌預測（學前盲測：免變位時態）',
        question: '印尼語動詞 makan（吃）永遠不變形。猜猜看當朋友問你吃飽沒，你想說「我還沒吃（等一下會去吃）」，該用哪個小詞放動詞前？',
        options: ['Saya belum makan.（未完成體貌 belum）', 'Saya tidak makan.（一般否定 tidak）', 'Saya bukan makan.（名詞否定 bukan）'],
        answer: 'Saya belum makan.（未完成體貌 belum）',
        insight: '🎯 猜過一次終身難忘！tidak makan 聽起來像「我絕食／不吃東西」，表達「尚未但未來會做」永遠用骨架詞 belum！'
      },
      {
        id: 'ft-03',
        topic: '否定雙軌預測（學前盲測：tidak vs bukan）',
        question: '已知 dokter 是名詞「醫生」、sibuk 是形容詞「忙碌」。猜猜「他不是醫生，他很忙」哪一句才合乎印尼語底層邏輯？',
        options: ['Dia bukan dokter, dia sibuk.', 'Dia tidak dokter, dia sibuk.', 'Dia bukan dokter, dia bukan sibuk.'],
        answer: 'Dia bukan dokter, dia sibuk.',
        insight: '🎯 名詞身分歸屬一律用 bukan 否定；動詞與形容詞一律用 tidak 否定（且形容詞前不需加動詞 is）！'
      },
      {
        id: 'ft-04',
        topic: '時間沙漏預測（學前盲測：setengah 半點邏輯）',
        question: '已知 tujuh 是 7、delapan 是 8、setengah 是「一半」。猜猜印尼人約「jam setengah delapan」是指幾點幾分？',
        options: ['07:30（邁向第 8 小時走了一半）', '08:30（8 點過後一半）', '04:00（8 的一半）'],
        answer: '07:30（邁向第 8 小時走了一半）',
        insight: '🎯 這是最多華人遲到或早到一小時的陷阱！印尼時間往前看下一個整點：setengah delapan ＝ 差半小時到八點 ＝ 7:30！'
      },
      {
        id: 'ft-05',
        topic: '主被動詞綴預測（學前盲測：meN- vs di-）',
        question: '新聞裡看到「Buku ini ditulis oleh Budi」（buku=書, tulis=寫）。猜猜連寫的前綴 di- 把 tulis 變成了什麼意思？',
        options: ['被寫（這本書是由 Budi 所寫的）', '正在寫（這本書正在寫 Budi）', '在寫字的地方（地點介詞）'],
        answer: '被寫（這本書是由 Budi 所寫的）',
        insight: '🎯 瞬間打通報紙閱讀任督二脈：連寫 di- + 動詞 ＝ 被動語態；分開寫 di + 地點（di kantor）＝ 在某地！'
      }
    ],

    questionBookSeeds: [
      {
        id: 'qb-01',
        question: '【自我提問】為什麼印尼人問「吃飽沒」不能回 Tidak makan，而必須回 Belum？',
        answer: '因為 tidak 否定意願或習慣（我不吃），belum 才代表「到目前為止尚未，但之後會吃」！例句：Saya belum makan siang.',
        visualHook: '🖼️ 視覺記憶畫面：想像面前有一個「空盤子上面擺著沙漏⏳」＝ BELUM（時間還沒到，等一下就有飯吃）！'
      },
      {
        id: 'qb-02',
        question: '【自我提問】跟印尼店員說「我們想點餐」該用 Kita 還是 Kami？邀朋友「我們走吧」呢？',
        answer: '對店員說話不包含店員一起吃，用 Kami（Kami mau pesan）；邀朋友一起行動包含對方，用 Kita（Yuk kita pergi）！',
        visualHook: '🖼️ 視覺記憶畫面：Ki-TA 結尾像「他也在圈圈裡擁抱🤗」；Ka-MI 結尾像「只有 Me 我方團隊舉手🙋」！'
      },
      {
        id: 'qb-03',
        question: '【自我提問】要怎麼在 1 秒內算準印尼語「jam setengah sembilan」是幾點？',
        answer: '直接把後面的數字「減 1 再加 30 分」！sembilan (9) - 1 = 8:30（朝向 9 點的一半）。',
        visualHook: '🖼️ 視覺記憶畫面：想像時鐘分針走到 6，正抬頭「仰望下一個整點 9 的山頂⛰️」＝ 8:30！'
      },
      {
        id: 'qb-04',
        question: '【自我提問】中文說「雖然很遠，但是很舒服」，翻成印尼語時最容易踩到什麼雙連詞地雷？',
        answer: '用了 Walaupun jauh 後，後半句「絕對不可再加 tapi」，應直接說 tempat ini sangat nyaman 或加 tetap（仍然）！',
        visualHook: '🖼️ 視覺記憶畫面：Walaupun 和 Tapi 是兩隻「王不見王的鬥雞🐓」，同一句裡只能留一隻！'
      },
      {
        id: 'qb-05',
        question: '【自我提問】閱讀看到 menyapu、memakai、menulis、mengambil 時，怎麼 1 秒還原被吃掉的字根首字母？',
        answer: '記住清音 K-T-S-P 鼻音同化鐵律：meng→K(ambil/kirim)、men→T(tulis)、meny→S(sapu)、mem→P(pakai)！',
        visualHook: '🖼️ 視覺記憶畫面：口訣「KTSP 碰到鼻音麵團就融化隱身🫠」，看到 meny- 99% 原形是 S 開頭！'
      },
      {
        id: 'qb-06',
        question: '【自我提問】在雅加達路邊聽到「Gue nggak ngerti gimana bayarnya」，對應哪 4 個標準書面詞？',
        answer: 'Gue = Saya/Aku（我），nggak = tidak（不），ngerti = mengerti（懂），gimana = bagaimana（如何）！',
        visualHook: '🖼️ 視覺記憶畫面：想像標準西裝（Baku）脫掉外套變夾腳拖T恤（Santai），頭尾音節被海風吹掉一半🌴！'
      }
    ],

    feynmanTopics: [
      {
        id: 'feyn-01',
        title: '1. 用一句白話向小學生解釋：tidak 與 bukan 到底差在哪？',
        prompt: '請不看講義，用最簡單的白話解釋「什麼時候必須用 bukan、什麼時候用 tidak」，並自己造出 1 個對比例句（例如：不是學生 vs 不累）。',
        socraticHint: '🤔 蘇格拉底線索（不直接給答案）：先想想看「醫生／咖啡」跟「喝／忙碌」在詞性上有什麼本質差別？如果把名詞貼上身分標籤，撕掉標籤要用哪一個詞？',
        checkpoints: ['名詞|身分', '動詞|形容詞', 'bukan', 'tidak'],
        modelIntuition: '✅ 費曼直覺基準：只要後面是「名詞或身分標籤」（誰／什麼東西），一律用 bukan（Dia bukan mahasiswa）；只要後面是「動作或狀態形容」（做什麼／怎麼樣），一律用 tidak（Dia tidak capek）！'
      },
      {
        id: 'feyn-02',
        title: '2. 解釋為什麼 jam setengah delapan 是 7:30 而不是 8:30？',
        prompt: '試著向剛到雅加達的朋友解釋印尼人看時鐘「半點（setengah）」的思維模型，並舉出「6:30」的正確印尼語說法。',
        socraticHint: '🤔 蘇格拉底線索：當你喝完「半杯第 8 杯水」時，你喝滿 8 杯了嗎？還是正從第 7 杯邁向第 8 杯的一半？那邁向 7 點的一半（6:30）該接哪個數字？',
        checkpoints: ['半|一半|前|差|邁向|朝向', '7:30|七點半', 'setengah tujuh'],
        modelIntuition: '✅ 費曼直覺基準：印尼語的 setengah X 是「邁向第 X 點鐘的路程走了一半（X - 0.5）」，所以 setengah delapan 是 7:30，而 6:30 就是 jam setengah tujuh！'
      },
      {
        id: 'feyn-03',
        title: '3. 解釋印尼語「D-M 後置修飾法則」為什麼跟中文剛好相反？',
        prompt: '請用「中心主角先出場」的概念，解釋為什麼中文說「這件白衣服」，印尼語卻要倒過來排，並寫出正確印尼語詞序。',
        socraticHint: '🤔 蘇格拉底線索：想像鏡頭先對準核心物品「衣服（baju）」，再補拍顏色「白（putih）」，最後手指出「這件（ini）」——排起來順序是什麼？',
        checkpoints: ['名詞|主角|中心|前面|先', 'baju putih ini'],
        modelIntuition: '✅ 費曼直覺基準：印尼語採 D-M（被修飾主角 D 在前，修飾特徵 M 在後）：先亮出主角 baju（衣服），再疊加屬性 putih（白色），最後鎖定指示詞 ini（這）→ baju putih ini！'
      },
      {
        id: 'feyn-04',
        title: '4. 解釋 kita 與 kami 兩個「我們」在社交場合用錯會發生什麼尷尬？',
        prompt: '想像你跟同事對餐廳服務生說「我們想點餐」，若誤用 kita 會變成什麼意思？請白話說明兩者界線並各造一短句。',
        socraticHint: '🤔 蘇格拉底線索：看聽你講話的那個人（服務生）有沒有要坐下來一起付錢吃這頓飯？包含聽者 vs 排除聽者各是哪一個字？',
        checkpoints: ['包含|一起|聽者|對方', '排除|不含', 'kita', 'kami'],
        modelIntuition: '✅ 費曼直覺基準：kita 包含聽話者（對服務生說 Kita mau pesan 會變成邀服務生坐下來一起點餐吃！）；對外人代表我方團隊必須用排除聽者的 kami（Kami mau pesan）！'
      },
      {
        id: 'feyn-05',
        title: '5. 解釋印尼語動詞不變形，如何精準表達過去、正在與未來？',
        prompt: '請以 minum kopi（喝咖啡）為例，用白話解釋印尼語如何只靠替換動詞前面的「時間體貌骨架詞」切換三種時態。',
        socraticHint: '🤔 蘇格拉底線索：動詞 minum 完全不動，像火車頭一樣在它前面掛上「已經／還沒／正在／將會」四節小車廂，分別對應哪幾個骨架詞？',
        checkpoints: ['sudah|udah', 'belum', 'sedang|lagi', 'akan|mau'],
        modelIntuition: '✅ 費曼直覺基準：印尼語把時態外包給動詞前的骨架標記：sudah minum（已喝過）、belum minum（還沒喝）、sedang/lagi minum（正在喝）、akan/mau minum（將要喝），動詞本身零變位！'
      },
      {
        id: 'feyn-06',
        title: '6. 解釋閱讀新聞的連寫 di- 與日常地點介詞 di 怎麼一秒分清？',
        prompt: '為什麼 di kantor 要空格分開寫，而 dibeli 卻要連在一起寫？兩者在語法功能上有什麼天壤之別？',
        socraticHint: '🤔 蘇格拉底線索：kantor（辦公室）是地點名詞，beli（買）是動作動詞——當 di 黏在動詞身上時，主詞是「買的人」還是「被買的東西」？',
        checkpoints: ['地點|名詞|分開|空格', '被動|動詞|連寫', 'di'],
        modelIntuition: '✅ 費曼直覺基準：空格分寫的「di + 地點名詞」（di kantor 在辦公室）表靜態空間位置；連寫的「di- + 動詞字根」（dibeli 被購買）則是被動語態詞綴！'
      }
    ],

    octalysis: {
      strategyDashboard: [
        { pillar: '1. 業務與學習指標（遊戲目標）', logic: '真實語境產出率', metricKey: 'outcomes', desc: '7 天／30 天真實語境無提示開口率、平行文本零字典閱讀完成率、SRS 長期留存率' },
        { pillar: '2. 目標使用者（Players）', logic: '四型動機光譜', metricKey: 'players', desc: '涵蓋成就者（精通認證）、探索者（語境解碼）、社交者（共學傳承）與殺手（極速裂變）' },
        { pillar: '3. 期望行動（破關狀態 Win-States）', logic: '四大高直接性動作', metricKey: 'winstates', desc: '完成 50 骨架反射測驗、完成雙語無字典猜詞朗讀、執行三步閉書重說、完成 SRS 閉卷提取' },
        { pillar: '4. 回饋機制（觸發 Triggers）', logic: '無關自尊數據遙測', metricKey: 'triggers', desc: '即時攔截中式直譯陷阱、五維速率瓶頸雷達圖、新聞 3+ 高頻金黃高亮、遺忘臨界提醒' },
        { pillar: '5. 誘因與獎勵（Rewards）', logic: '白帽賦能優先於點數', metricKey: 'rewards', desc: '解鎖經典平行故事與個人語塊資產庫（IKEA 效應）、透明保底寶箱、真實跨文化表達掌控感' }
      ],
      journeyStages: [
        {
          id: 'discovery',
          order: 1,
          name: '1. 發現階段 (Discovery)',
          risk: '好奇但懷疑：「我零基礎真的能在幾天內聽懂並開口說印尼語嗎？」',
          drives: 'CD7 好奇心（黑帽右腦）＋ CD1 跨文化重大使命（白帽）',
          design: '首頁「90 秒極速首勝 TTFW」與「5 名詞頓悟實驗」，不背新單字立刻見證長句裂變，打破背單字迷思。',
          recommendedView: 'skeleton-view'
        },
        {
          id: 'onboarding',
          order: 2,
          name: '2. 加入階段 (Onboarding)',
          risk: '容易因規則太繁瑣或詞綴太長感到愚蠢而退縮（反核心動力）',
          drives: 'CD2 發展與成就（白帽左腦）＋ 隱性遊戲化新手破關感',
          design: '透過「強調／排除法」先砍掉複雜環綴，15 分鐘內用 5 名詞＋核心骨架在自由沙盒成功造出 10 句道地印尼話！',
          recommendedView: 'skeleton-view'
        },
        {
          id: 'scaffolding',
          order: 3,
          name: '3. 攀登階段 (Scaffolding)',
          risk: '進入重複練習與聽力／詞綴高原期，易拖延或對外在點數麻木（過度辯證風險）',
          drives: 'CD3 賦予創造力（黃金角落白帽右腦）＋ CD5 社交共學 ＋ 自願開啟 CD6 週衝刺死線',
          design: '開放語塊替換裂變工作台、經典雙語平行選書、五維瓶頸雷達單點鑽研與費曼白板自我解釋。',
          recommendedView: 'output-drill-view'
        },
        {
          id: 'endgame',
          order: 4,
          name: '4. 結束階段 (Endgame)',
          risk: '達標後不知下一步，或厭倦被「中斷連勝即歸零」的黑帽沉沒成本綁架',
          drives: '純白帽轉向：CD1 導師使命傳承 ＋ CD3 創造精通 ＋ CD4 個人語料庫所有權（IKEA 效應）',
          design: '提供「🛡️ 休養保護盾」零懲罰保連勝、匯出專屬語塊與問題筆記本資產、擔任費曼教學者或轉入每週 30 分鐘輕鬆維持模式。',
          recommendedView: 'ultralearning-view'
        }
      ],
      playerTypes: [
        {
          id: 'achiever',
          icon: '🏆',
          name: '成就者 (Achiever)',
          matrix: '精通與破關（CD2 成就 ＋ CD4 所有權 ＋ 自願 CD6 挑戰）',
          tagline: '追求清晰進度條、徹底消滅弱點雷達紅區、收齊全套骨架與語塊圖鑑！',
          coachTone: '以精準掌握度百分比、五維瓶頸消除進度與階段里程碑達標作為核心回饋。',
          questTitle: '🎯 成就者專屬任務：消滅五維雷達最弱項 ＆ 收齊 50 骨架反射圖鑑',
          ctaLabel: '前往五維瓶頸雷達與三步閉環驗收 →',
          targetView: 'output-drill-view'
        },
        {
          id: 'explorer',
          icon: '🧭',
          name: '探索者 (Explorer)',
          matrix: '探索與發現（CD3 創造授權 ＋ CD7 未知驚喜）',
          tagline: '熱愛在經典故事與當地報紙中免查字典破譯新語境，並實驗不同學習法！',
          coachTone: '強調語源構詞奧秘、雙語文化彩蛋與 A/B 學習實驗發現的樂趣。',
          questTitle: '🔭 探索者專屬任務：破譯《小王子》平行故事 ＆ 獵捕新聞 3+ 高頻活詞匯入工作台',
          ctaLabel: '前往雙語平行書庫與報紙活詞獵場 →',
          targetView: 'reading-view'
        },
        {
          id: 'socializer',
          icon: '🤝',
          name: '社交者 (Socializer)',
          matrix: '合作與連結（CD5 社會影響與感恩經濟 ＋ CD1 傳承）',
          tagline: '透過模擬語伴對話、費曼教學講給朋友聽與共學戰報分享獲得最大動力！',
          coachTone: '聚焦跨文化人際得體度（Pak/Bu/Kak 溫度、kita 連結感）與師徒式費曼互評回饋。',
          questTitle: '💬 社交者專屬任務：用費曼白板寫下 1 則白話教學卡分享給共學夥伴',
          ctaLabel: '開啟費曼直覺白板與共學挑戰卡 →',
          targetView: 'ultralearning-view'
        },
        {
          id: 'killer',
          icon: '⚡',
          name: '殺手／競技者 (Killer)',
          matrix: '限時極速挑戰與實力展示（自願開啟 CD6 稀缺緊迫 ＋ CD2 實力突破）',
          tagline: '渴望高腎上腺素的限時反應對決，在相對前 10% 區間證明極速開口實力！',
          coachTone: '俐落直接、聚焦反應秒數與連擊效率；挑戰結束後立刻導回白帽真實溝通掌控感。',
          questTitle: '⏱️ 競技者自願挑戰：60 秒骨架詞裂變極速賽（挑戰鄰近前 10% 段位）',
          ctaLabel: '自願開啟 60 秒骨架裂變極速賽 →',
          targetView: 'skeleton-view'
        }
      ]
    },

    fissionSpeedDeck: [
      { q: '「我還沒吃午餐，因為還在辦公室開會。」缺哪組骨架？\nSaya ___ makan siang ___ masih rapat di kantor.', opts: ['belum ... karena', 'tidak ... tapi', 'bukan ... kalau'], ans: 'belum ... karena' },
      { q: '「他不是觀光客，他住在雅加達。」\nDia ___ turis, dia tinggal ___ Jakarta.', opts: ['bukan ... di', 'tidak ... ke', 'belum ... dari'], ans: 'bukan ... di' },
      { q: '「雖然外面下大雨，這家咖啡館仍然很熱鬧。」（防雙連詞陷阱！）\n___ di luar hujan deras, kafe ini ___ ramai.', opts: ['Walaupun ... tetap', 'Walaupun ... tapi', 'Karena ... jadi'], ans: 'Walaupun ... tetap' },
      { q: '「如果明天有時間，咱們（含你）一起去喝熱咖啡吧！」\n___ besok ada waktu, ___ minum kopi panas ya!', opts: ['Kalau ... kita', 'Kalau ... kami', 'Waktu ... mereka'], ans: 'Kalau ... kita' },
      { q: '「我喜歡一邊工作一邊聽印尼語播客。」\nSaya suka kerja ___ mendengarkan podcast.', opts: ['sambil', 'supaya', 'antara'], ans: 'sambil' },
      { q: '「我們早點出門，以免（為了不要）遇上塞車！」\nKita berangkat lebih pagi ___ tidak kena macet.', opts: ['supaya', 'walaupun', 'sebelum'], ans: 'supaya' },
      { q: '「這件白衣服多少錢？」（注意 D-M 後置法則！）\nBerapa harga ___?', opts: ['baju putih ini', 'ini putih baju', 'putih baju ini'], ans: 'baju putih ini' },
      { q: '「我們早上七點半（07:30）在車站前面見！」\nKita ketemu jam ___ di depan stasiun!', opts: ['setengah delapan', 'setengah tujuh', 'delapan setengah'], ans: 'setengah delapan' },
      { q: '「不好意思，我點的餐到現在還沒來。」\nMaaf, pesanan saya ___ datang sampai ___.', opts: ['belum ... sekarang', 'tidak ... kemarin', 'bukan ... nanti'], ans: 'belum ... sekarang' },
      { q: '「你要在這裡內用，還是打包外帶？」\nMau makan di sini ___ dibungkus?', opts: ['atau', 'dan', 'karena'], ans: 'atau' },
      { q: '「據我所知，那家店可以用 QRIS 付款。」\n___, toko ___ bisa bayar pakai QRIS.', opts: ['Setahu saya ... itu', 'Menurut ... ini toko', 'Masalahnya ... bukan'], ans: 'Setahu saya ... itu' },
      { q: '「吃飯之前，我們先洗手吧。」\n___ makan, mari ___ cuci tangan.', opts: ['Sebelum ... kita', 'Setelah ... kami', 'Sambil ... bukan'], ans: 'Sebelum ... kita' }
    ],

    aiPromptEngineering: {
      contextDimensions: [
        { key: 'learnerStageAndGoal', label: '1. 學習者階段與目標類型', source: '《Ultralearning》後設學習 ×《遊戲化》第二級架構', role: '標明處於「發現／加入／攀登／結束」哪一階段與目標（旅遊應急／日常流利／商務／檢定），決定強調／排除法嚴格度。' },
        { key: 'masteredSkeletonAndVerbs', label: '2. 已掌握骨架與動詞清單', source: '《7天學會全球最難語言》', role: '傳入用戶已熟練的 50 功能詞與 20 動詞真實子集，強制 AI 僅在已知骨架內進行 i+1 擴展，嚴禁超綱炫技。' },
        { key: 'knowledgeColumnTag', label: '3. 知識三欄標籤', source: '《Ultralearning》知識分類', role: '標註當前任務屬於「概念（規則理解）」、「事實（語塊記憶）」或「程序（發音／語流）」，自動切換引導策略。' },
        { key: 'playerMotivationType', label: '4. 玩家動機偏好標籤', source: '《遊戲化實戰全書》第三級架構', role: '標示用戶偏向「成就者／探索者／社交者／競技者」，動態調整挑戰提案與 CD3 賦能回饋語氣。' },
        { key: 'errorTelemetryHistory', label: '5. 錯誤歸因歷史（遙測數據）', source: '《馬斯克原理》反饋迴路', role: '傳入本機實測最常犯的瓶頸（如 tidak/bukan、D-M 詞序、setengah 半點、Baku/Santai），主動設計單點鑽研。' },
        { key: 'struggleSafetyMargin', label: '6. 容錯安全邊際設定', source: '《馬斯克原理》非災難性試錯', role: '設定 10 分鐘掙扎計時上限與單句生詞密度上限（≤ 1 個 i+1 新詞），防止超前劇透或認知過載崩潰。' }
      ],
      modes: [
        {
          id: 'pruner',
          name: '模式一：後設減法與白痴指數裁剪器 (Metalearning Pruner)',
          targetModule: '2.1 減法地圖與專案啟動大廳',
          columnTag: '概念 (Concept) × 系統減法',
          desc: '扮演「第一性原理課程工程師」，拆解印尼語三欄地圖、套用五步減法刪除冷門環綴與孤立名詞表，計算白痴指數並輸出明確延後清單（Exclude List）。',
          userPromptSample: '我的目標是「30 天內在雅加達能獨立搭車、點餐、跟同事日常聊天並看懂生活短訊」，每天可投入 35 分鐘。請幫我執行五步減法裁剪並計算白痴指數。'
        },
        {
          id: 'skeleton_drill',
          name: '模式二：骨架詞與 Chunks 裂變教練 (Skeleton & Chunk Forge)',
          targetModule: '2.2 骨架詞與語塊裂變引擎',
          columnTag: '程序 (Procedure) × 條件反射',
          desc: '嚴守「禁用孤立名詞教學」鐵律！每次僅鎖定 1 個黃金起手式或核心動詞，強制在我已掌握的 50 骨架詞內做時間、因果、轉折、條件高頻替換裂變。',
          userPromptSample: '請鎖定黃金起手式「Menurut saya... / Sebenarnya...」與核心動詞「pergi / bayar」，只用我已掌握的骨架詞帶我做 5 輪因果與轉折替換裂變（每輪請等我先造句）！'
        },
        {
          id: 'parallel_reader',
          name: '模式三：平行對照與不查字典引導師 (Parallel Reading Scaffold)',
          targetModule: '2.3 雙語平行沉浸閱讀器',
          columnTag: '概念＋事實 (i+1 語境解碼)',
          desc: '先給 2 句生動中文畫面摘要建立情境；當學習者問生詞時「嚴禁直接給字典翻譯」，必須引導回母語劇情與前後骨架詞自行猜義，並自動標記重複 ≥ 3 次的高頻活詞。',
          userPromptSample: '請用印尼語寫一段 5 句話的《小王子》或「雅加達雨天叫車」短篇場景，先給我 2 句中文畫面摘要，當我問裡面某個詞的意思時，請引導我猜詞不要直接劇透翻譯！'
        },
        {
          id: 'corrective_3step',
          name: '模式四：三步防錯與壞消息優先評審 (3-Step Telemetry Evaluator)',
          targetModule: '2.4 直接實戰與三步防錯閉環',
          columnTag: '程序 (Procedure) × 壞消息優先糾錯',
          desc: '設定為「無關自尊的數據遙測員」，奉行「好話是迷魂藥，壞話才救命」：1. 無提示要求輸出 → 2. 一針見血抓出中式直譯與 Baku/Santai 差異（零廉價讚美）→ 3. 強制要求遮住答案憑記憶重說一遍才准過關！',
          userPromptSample: '請考我一題容易犯「中式直譯錯誤」的印尼語生活情境題（先不要給我任何印尼語提示），等我回答後嚴格執行三步防錯閉環！'
        },
        {
          id: 'feynman_socratic',
          name: '模式五：費曼白板與掙扎計時導師 (Feynman & Struggle Mentor)',
          targetModule: '2.6 費曼直覺驗收區',
          columnTag: '概念 (Concept) × 合意困難',
          desc: '進入「蘇格拉底＋費曼驗收模式」：絕不長篇大論講文法，要求學習者用白話與生活實例解釋底層規律；卡關時僅給最小場景線索保護 10 分鐘掙扎空間。',
          userPromptSample: '我想確認自己是否真的搞懂印尼語「meN- 主動 vs di- 被動（以及 di 地點分寫）」的底層直覺，請用費曼蘇格拉底模式考我，在我自己推導出來前絕對不要直接告訴我完整規則！'
        }
      ],
      redLines: [
        {
          id: 'rl1',
          code: '紅線一',
          title: '嚴防「HAL 9000 式目標衝突」——追求真實勝過討好使用者',
          source: '《馬斯克原理》目標一致性',
          rule: '嚴禁同時要求 AI「永遠讓用戶自信開心」與「嚴格糾正中式直譯」。必須明確將「語言真實性與客觀遙測糾錯」置於情緒安撫之上。',
          badPattern: '永遠鼓勵|充滿自信|不論對錯都稱讚|always praise|make user feel great',
          goodMustHave: '客觀遙測|壞消息優先|語言真實性優先於情緒安撫'
        },
        {
          id: 'rl2',
          code: '紅線二',
          title: '嚴防「過度辯證效應」——禁止濫發空洞點數與廉價讚美',
          source: '《遊戲化實戰全書》內在動機保護',
          rule: '禁止每次回答都刷「太棒了！天才！+100分！」，回饋必須聚焦於 CD3 創造力與具體語法組合效果（如指出如何用 tapi 與 karena 串起觀點）。',
          badPattern: '你真是天才|太棒了恭喜獲得|獎勵你1000分|super genius',
          goodMustHave: '禁止廉價讚美|聚焦創造力與具體結構回饋|CD3'
        },
        {
          id: 'rl3',
          code: '紅線三',
          title: '禁止「白帽轉黑帽懲罰語氣」——避免 $3 托兒所罰款效應',
          source: '《遊戲化實戰全書》帽色倫理',
          rule: '嚴禁扮成冷酷監工威脅「沒完成就扣分歸零／警告懲罰」。任何限時黑帽緊迫挑戰必須由用戶自願開啟，且結算立刻導回白帽意義。',
          badPattern: '扣除進度|連勝歸零懲罰|發出嚴重警告|偷懶就扣分',
          goodMustHave: '禁止懲罰性黑帽威脅|自願開啟|白帽意義'
        },
        {
          id: 'rl4',
          code: '紅線四',
          title: '禁止「局部優化與超前劇透」——嚴守五步減法與 10 分鐘掙扎原則',
          source: '《馬斯克原理》五步減法 ×《Ultralearning》合意困難',
          rule: '禁止炫技列出 5 個罕見同義詞或歷史詞源；用戶卡住時嚴禁立刻貼出完整翻譯解答，必須先給場景／骨架線索保護掙扎空間。',
          badPattern: '順便列出所有同義詞與詞源|立刻給出完整翻譯與詳解|補充十種罕見用法',
          goodMustHave: '禁止超綱炫技與罕見同義詞|保護掙扎空間|先給場景線索不直接劇透'
        },
        {
          id: 'rl5',
          code: '紅線五',
          title: '強制執行「三步防錯閉環」——禁止在第一輪給完答案就結束',
          source: '《7天學會全球最難語言》× 主動提取科學',
          rule: '內建三步狀態機：只要給出修正後的道地印尼語，對話末尾必須要求學習者「不看剛才文字，憑記憶重新說或打出一遍」，確認完成第三步才算結案。',
          badPattern: '改寫完直接結束本題|直接進入下一題不需複述',
          goodMustHave: '三步防錯狀態機|遮住答案憑記憶重述|確認完成第三步主動複述'
        },
        {
          id: 'rl6',
          code: '紅線六',
          title: '守住「非災難性試錯」底線——嚴控 i+1 生詞密度保護長期留存',
          source: '《馬斯克原理》非災難性試錯 × Krashen i+1',
          rule: '鼓勵低風險大膽犯錯並將錯誤轉為遙測數據；嚴格限制單次輸入生詞密度（僅限已掌握骨架 ＋ ≤ 1 個新實詞），防止認知負荷過載崩潰。',
          badPattern: '一次塞入大量C2新聞長難句|測試越難越生僻越好',
          goodMustHave: '嚴控 i+1 生詞密度|非災難性試錯|將錯誤轉化為遙測數據'
        }
      ]
    }
  },

  // =========================================================================
  // 12. Nine-Source Cross-Domain Synthesis Engine
  //     (Tim Ferriss 12 Sentences x Seino 7 Rules/9s Mille-Feuille/State-First/WPM
  //      x Lonsdale Brain-Soaking/Brain-Box x Kazuma Overlapping/Reverse-Trans
  //      x Kumehara Addiction Hacks x 13-Week Spiral Roadmap & Conflict Matrix)
  // =========================================================================
  nineSource: {
    // 2.2 Layer 1: Tim Ferriss Deconstruction Dozen (Crash-Test Dummies: apel & Budi)
    deconstructionDozen: [
      {
        no: 1,
        pillar: '支柱 1：零 be 動詞狀態句 ＋ D-M 指示後置',
        engRef: 'The apple is red.',
        id: 'Apel itu merah.',
        santai: 'Apelnya merah.',
        wordByWord: 'Apel（蘋果）- itu（那顆）- merah（紅色的）',
        trap: '結構斷層：① 印尼語形容詞直接作謂語，完全不需要英文 is 或中文「是」（誤加 adalah 反而錯！）；② 定冠詞／指示詞 itu 必須放在名詞後面！',
        workplaceUpgrade: { id: 'Laporan kuartal ini sangat penting.', zh: '這份季度報告非常重要。（底層骨架完全相同：名詞＋指示詞＋形容詞！）' }
      },
      {
        no: 2,
        pillar: '支柱 2：名詞所有格後置（零 \'s 零「的」）',
        engRef: "It is John's apple.",
        id: 'Itu apel Budi.',
        santai: 'Itu apelnya Budi.',
        wordByWord: 'Itu（那是）- apel（蘋果）- Budi（布迪［的］）',
        trap: '結構斷層：中文說「布迪的蘋果」，印尼語永遠把「擁有者」直接貼在物品後面（apel Budi），中間不加任何「的」！',
        workplaceUpgrade: { id: 'Ini proposal klien baru kami.', zh: '這是我們新客戶的提案。（物品 proposal 在前，擁有者 klien baru kami 在後）' }
      },
      {
        no: 3,
        pillar: '支柱 3：雙賓語句型 I（受益者詞綴 meN-...-i）',
        engRef: 'I give John the apple.',
        id: 'Saya memberi Budi apel.',
        santai: 'Aku kasih Budi apel.',
        wordByWord: 'Saya（我）- memberi（給予）- Budi（布迪）- apel（蘋果）',
        trap: '結構斷層：直接把「接收人 Budi」緊接在 memberi（口語 kasih）後面時，不需要加介詞 kepada！',
        workplaceUpgrade: { id: 'Saya memberi tim desain jadwal baru.', zh: '我給了設計團隊新的時程表。' }
      },
      {
        no: 4,
        pillar: '支柱 3B：包含／排除雙軌「我們」與雙賓語',
        engRef: 'We give him the apple.',
        id: 'Kami memberi dia apel.',
        santai: 'Kami kasih dia apel.',
        wordByWord: 'Kami（我們［不含你］）- memberi（給）- dia（他／她）- apel（蘋果）',
        trap: '結構斷層：① 印尼語「我們」強制分 kami（不含聽者）與 kita（包含聽者）；② 主格「他」與受格「他」都是 dia（無 he/him 變格，也不分男女）！',
        workplaceUpgrade: { id: 'Kami memberi beliau informasi terbaru.', zh: '我們（我方團隊）向他／她（尊稱 beliau）提供了最新資訊。' }
      },
      {
        no: 5,
        pillar: '支柱 4：物品前置雙賓語（meN-...-kan ＋ kepada）',
        engRef: 'He gives it to John.',
        id: 'Dia memberikannya kepada Budi.',
        santai: 'Dia kasih itu ke Budi.',
        wordByWord: 'Dia（他）- memberikan（把某物交出）- nya（它）- kepada（給／向）- Budi（布迪）',
        trap: '結構斷層：中文用「把蘋果給布迪」把受詞提前，印尼語絕無「把」字句！而是動詞加後綴 -kan 緊貼代詞尾綴 -nya（memberikannya），再用 kepada 引出接收人！',
        workplaceUpgrade: { id: 'Manajer mengirimkan dokumen kontrak kepada mitra lokal.', zh: '經理把合約文件寄給了當地合作夥伴。' }
      },
      {
        no: 6,
        pillar: '支柱 4B：無性別第三人稱與被動視角切換（di-）',
        engRef: 'She gives it to him.',
        id: 'Dia memberikannya kepadanya. (自然口語常轉被動: Apel itu diberikan kepadanya.)',
        santai: 'Dia kasih itu ke dia.',
        wordByWord: 'Dia（她／他）- memberikan（給予）- nya（它）- kepada-nya（給-他）',
        trap: '結構斷層：印尼語無 she/he 性別分化，且當受詞是特定已知物品（那個蘋果）時，母語者極度偏好改用 di- 被動句（Apel itu diberikan...），比英文更常使用被動！',
        workplaceUpgrade: { id: 'Keputusan rapat sudah disampaikan kepada direktur.', zh: '會議決議已經轉達給董事了。' }
      },
      {
        no: 7,
        pillar: '支柱 5：是非疑問句零倒裝（句首 apakah 或句尾語調↗）',
        engRef: 'Is the apple red?',
        id: 'Apakah apel itu merah?',
        santai: 'Apelnya merah nggak? / Apel itu merah↗?',
        wordByWord: 'Apakah（是否）- apel（蘋果）- itu（那顆）- merah（紅的）？',
        trap: '結構斷層：千萬不要像英文把動詞搬到句首倒裝！印尼語只要保持肯定句原順序，正式句首放 Apakah，日常口語直接在句尾上揚或加 nggak? 即可！',
        workplaceUpgrade: { id: 'Apakah anggaran proyek ini sudah disetujui?', zh: '這項專案的預算已經核准了嗎？' }
      },
      {
        no: 8,
        pillar: '支柱 6：複數重疊詞 vs 數量詞免重疊鐵律',
        engRef: 'The apples are red.',
        id: 'Apel-apel itu merah. (若有數量詞則不重疊: Tiga apel itu merah.)',
        santai: 'Apel-apelnya merah.',
        wordByWord: 'Apel-apel（蘋果們）- itu（那些）- merah（紅的）',
        trap: '結構斷層：初學者常把所有複數都重疊！其實只有「強調多樣／未指明數量」才重疊（apel-apel）；一旦前面有數字或 banyak（很多），名詞絕對保持單形（banyak apel，嚴禁 banyak apel-apel）！',
        workplaceUpgrade: { id: 'Banyak pelanggan menyukai fitur pembayaran cepat ini.', zh: '許多顧客喜歡這項快速付款功能。（banyak 後接單形 pelanggan！）' }
      },
      {
        no: 9,
        pillar: '支柱 7A：義務情態詞 harus（零 to 零變形）',
        engRef: 'I must give it to him.',
        id: 'Saya harus memberikannya kepada dia.',
        santai: 'Aku harus kasih itu ke dia.',
        wordByWord: 'Saya（我）- harus（必須）- memberikan-nya（給-它）- kepada（向）- dia（他）',
        trap: '結構斷層：情態助詞 harus（必須）直接貼在動詞前面，中間不需要像英文 want to 加任何介詞，動詞也不因人稱變化！',
        workplaceUpgrade: { id: 'Kita harus menyelesaikan revisi presentasi sebelum pukul lima.', zh: '我們必須在五點前完成簡報修改。' }
      },
      {
        no: 10,
        pillar: '支柱 7B：意願情態詞 ingin / mau（書面 vs 口語分流）',
        engRef: 'I want to give it to him.',
        id: 'Saya ingin memberikannya kepada dia.',
        santai: 'Aku mau kasih itu ke dia.',
        wordByWord: 'Saya（我）- ingin（想要）- memberikan-nya（給-它）- kepada（向）- dia（他）',
        trap: '結構斷層：正式與商務場合表達「想要」用 ingin 最得體；街頭與朋友日常則 90% 用 mau（雅加達口語 pengen）。',
        workplaceUpgrade: { id: 'Saya ingin mendiskusikan kerja sama jangka panjang dengan tim Bapak.', zh: '我想與您（先生）的團隊討論長期合作。' }
      },
      {
        no: 11,
        pillar: '支柱 7C：未來時態標記 akan ＋ 時間詞自由落點',
        engRef: "I'm going to give it to him tomorrow.",
        id: 'Saya akan memberikannya kepada dia besok.',
        santai: 'Besok aku mau kasih itu ke dia.',
        wordByWord: 'Saya（我）- akan（將會）- memberikan-nya（給-它）- kepada（向）- dia（他）- besok（明天）',
        trap: '結構斷層：印尼語未來式只需放 akan（口語 mau/bakal）或甚至只放時間詞 besok（明天）即可，時間詞放句首或句尾都極自然！',
        workplaceUpgrade: { id: 'Saya akan mempresentasikan audit keuangan kuartal ini kepada pemangku kepentingan Senin depan.', zh: '我將在下週一向利害關係人簡報本季財務稽核。（Tim Ferriss 經典職場升級句！）' }
      },
      {
        no: 12,
        pillar: '支柱 7D：能力否定 tidak bisa（動作前綴脫落直覺）',
        engRef: "I can't eat the apple.",
        id: 'Saya tidak bisa memakan apel itu. (日常標準亦常直用根詞: makan apel itu)',
        santai: 'Aku nggak bisa makan apel itu.',
        wordByWord: 'Saya（我）- tidak（不）- bisa（能夠）- makan（吃）- apel（蘋果）- itu（那顆）',
        trap: '結構斷層：makan / minum / pergi / tidur 是印尼語少數「不加 meN- 前綴就已經是標準及物／完整動詞」的高頻根詞！否定能力一律用 tidak bisa（口語 nggak bisa）。',
        workplaceUpgrade: { id: 'Maaf, saya tidak bisa menghadiri rapat pagi karena jadwal penerbangan berubah.', zh: '抱歉，因為航班時間異動，我無法出席早上的會議。' }
      }
    ],

    // 2.2 Layer 3: Seino Takaya 1-Day Minimalist Grammar & State-Sentence First (A = B) + Mental Age Down-Shifter
    stateSentenceLab: {
      oneDayRules: [
        { title: '鐵則 ① 發音＝拼音（1 小時搞定）', keep: '拉丁字母一字一音、重音在倒數第二音節、注意弱 e /ə/ vs /e/ 與字尾 -k 喉塞急煞。', cut: '刪除：複雜音韻學變體與古爪哇借詞罕見讀音。' },
        { title: '鐵則 ② 語序：SVO ＋ D-M 主角永遠站最前', keep: '大句型跟中文一樣「誰＋做＋什麼」；名詞修飾則「主角名詞在前、形容詞與 ini/itu 在後」（kopi panas ini）。', cut: '刪除：多重關係代名詞嵌套長句文法分析。' },
        { title: '鐵則 ③ 三大基本時態＝動詞前貼 1 個小詞', keep: '過去完成貼 sudah（還沒貼 belum）、正在進行貼 sedang/lagi、未來貼 akan/mau，動詞本身永遠零變形！', cut: '刪除：12 種時態排列組合表格。' },
        { title: '鐵則 ④ 否定雙軌 ＆ 疑問零倒裝', keep: '否定動作／形容詞用 tidak，否定名詞身分用 bukan；疑問只需句尾上揚↗或句首加 Apakah。', cut: '刪除：假設語氣變位、複雜書面連接法與罕見環綴。' }
      ],
      conversions: [
        {
          complexZh: '（大人複雜動作思維）這本商業策略書的內容寫得讓我深受啟發、一直想讀下去。',
          mentalAgeZh: '（10歲精神年齡＋狀態句 A=B）這本書 ＝ 非常有趣！',
          stateId: 'Buku ini sangat menarik.',
          actionCompare: '無需苦想「啟發 menginspirasi」生詞，直接用【主詞 Buku ini ＋ 形容詞 sangat menarik】零動詞完成道地溝通！'
        },
        {
          complexZh: '（大人複雜動作思維）如果每天晚上都能提早就寢的話，對維持身體健康會產生很大的幫助。',
          mentalAgeZh: '（10歲精神年齡＋狀態句 A=B）早點睡覺 ＝ 對健康很重要！',
          stateId: 'Tidur lebih awal itu penting untuk kesehatan.',
          actionCompare: '用 itu 當作等號把動作片語「Tidur lebih awal」打包成主詞 A，後面直接貼形容詞 penting（重要）！'
        },
        {
          complexZh: '（大人複雜動作思維）我們團隊已經把明天要跟客戶提案的所有簡報資料都籌備妥當了。',
          mentalAgeZh: '（10歲精神年齡＋狀態句 A=B）明天的會議資料 ＝ 已經準備好了！',
          stateId: 'Materi rapat besok sudah siap.',
          actionCompare: '避開複雜主被動詞綴 mempersiapkan，直接用狀態形容詞 sudah siap（已經準備好）一秒過關！'
        },
        {
          complexZh: '（大人複雜動作思維）雅加達市區在上下班尖峰時段的交通狀況總是令人寸步難行。',
          mentalAgeZh: '（10歲精神年齡＋狀態句 A=B）雅加達早晚的馬路 ＝ 超級塞車！',
          stateId: 'Jalan di Jakarta pagi dan sore sangat macet.',
          actionCompare: '名詞片語 A（Jalan di Jakarta...）直接等於狀態 B（sangat macet），母語者天天這樣講！'
        },
        {
          complexZh: '（大人複雜動作思維）我目前對於這份合作方案的具體執行細節還抱持著不太確定的態度。',
          mentalAgeZh: '（10歲精神年齡＋狀態句 A=B）對於這個計畫，我 ＝ 還不確定。',
          stateId: 'Tentang rencana ini, saya belum yakin.',
          actionCompare: '用骨架介詞 Tentang（關於）開頭，接狀態句 saya belum yakin（我還沒確定），零卡頓表達立場！'
        }
      ]
    },

    // 3. Physiological & Subconscious Tuning (Lonsdale Brain-Soaking + Seino ASR Pass Gate + 3s Pause Q&A + 50% Media Gate)
    brainSoaking: {
      sixStages: [
        { stage: 1, title: '第 1 階：聽得模糊', desc: '聲音混成一團——放掉「聽懂每個字」的焦慮，只聽印尼語像鼓點般平穩的雙音節旋律與句尾起伏。' },
        { stage: 2, title: '第 2 階：開始聽清邊界', desc: '大腦聽覺過濾器調頻成功！模糊音流開始自動切出 sudah、tapi、karena、-nya 等清晰音節邊界。' },
        { stage: 3, title: '第 3 階：準確預測下一音', desc: '聽到 Walaupun... 大腦自動預判轉折語調；聽到 setengah... 自動預判整點數字即將出現。' },
        { stage: 4, title: '第 4 階：繞過母語直接懂意象', desc: '打破「大腦盒子」雙重轉譯！聽到 kopi panas 腦中直接冒出冒煙黑咖啡的嗅覺與畫面，不再閃過中文字。' },
        { stage: 5, title: '第 5 階：自然跟著哼唱／唸', desc: '像唱卡拉 OK 捕捉換氣與拉長音，聽到 Terima kasih banyak 或語塊時嘴巴自動同步跟上節奏。' },
        { stage: 6, title: '第 6 階：無意識脫口而出', desc: '大腦完成如清野孝彌「電車英文腦切換」般的潛意識迴路，遇到情境不經思考直接吐出印尼語區塊！' }
      ],
      soakStreams: [
        {
          id: 'soak-01',
          title: '☕ 雅加達早晨咖啡館音流（雙音節重音與鼻音節奏浸泡）',
          imageryBox: '🧠 大腦盒子五感意象（禁止看中文逐字翻譯！請閉眼想像畫面）：清晨陽光灑進木質咖啡店、研磨咖啡豆香氣、店員微笑遞上熱杯子、手機掃描 QR 碼「嗶」一聲的輕快感。',
          audioScript: 'Selamat pagi Kak, silakan masuk. Hari ini mau pesan kopi panas atau es kopi susu? Kalau mau duduk kerja, di sebelah jendela ada meja kosong dan colokan listrik. Pembayarannya bisa langsung pakai QRIS ya. Terima kasih banyak, selamat menikmati!'
        },
        {
          id: 'soak-02',
          title: '🚇 MRT 車站與通勤雨聲旋律（長句連讀與廣播語調浸泡）',
          imageryBox: '🧠 大腦盒子五感意象：午後突然落下熱帶陣雨的潮濕空氣、走進冷氣涼爽的捷運月台、列車滑入月台的提示音、人群井然有序上車的節奏。',
          audioScript: 'Perhatian bagi seluruh penumpang, kereta menuju Bundaran HI akan segera tiba di peron satu. Karena di luar sedang hujan deras, mohon berhati-hati saat melangkah karena lantai agak licin. Pastikan barang bawaan Anda tidak tertinggal di dalam kereta.'
        },
        {
          id: 'soak-03',
          title: '🌙 朋友下班路邊攤閒聊音流（Santai 口語語氣詞 sih / dong / kok 浸泡）',
          imageryBox: '🧠 大腦盒子五感意象：夜晚微風吹過熱鬧路邊攤、鐵鍋大火快炒的滋滋聲、兩個好友拿著冰茶輕鬆大笑吐槽塞車的溫暖氛圍。',
          audioScript: 'Eh, kamu udah sampai dari tadi ya? Maaf banget nih, tadi jalanan macet parah pas keluar kantor. Yuk kita pesan nasi goreng sama sate ayam aja, aku udah lapar banget soalnya belum sempat makan dari siang!'
        }
      ],
      speechPassGates: [
        { id: 'spg-1', target: 'Saya mau pesan kopi panas tanpa gula', zh: '我想點一杯無糖熱咖啡', focus: '清楚發出 tanpa（雙唇 m/p 過渡）與 panas 重音' },
        { id: 'spg-2', target: 'Maaf saya belum makan siang hari ini', zh: '不好意思我今天還沒吃午餐', focus: 'belum 弱母音 /ə/ 放鬆、makan siang 鼻音連讀' },
        { id: 'spg-3', target: 'Berapa harga baju putih ini Bu', zh: '阿姨請問這件白衣服多少錢', focus: '輕彈舌 r（berapa / harga）與 D-M 詞序流暢度' },
        { id: 'spg-4', target: 'Kita ketemu jam setengah delapan di depan stasiun', zh: '我們七點半在車站前面見', focus: 'setengah 舌根鼻音 ng 與 delapan 節奏' },
        { id: 'spg-5', target: 'Walaupun hujan deras mereka tetap datang tepat waktu', zh: '雖然下大雨他們仍然準時抵達', focus: '長句一口氣換氣節奏與字尾 -k/-t 喉塞收音' }
      ],
      threeSecPauseDeck: [
        { qZh: '問：你吃飽了沒？（還沒，正要去找吃的）', ansId: 'Belum, saya baru mau cari makan.' },
        { qZh: '問：這杯咖啡可以不要加糖嗎？', ansId: 'Bisa tanpa gula ya, Kak?' },
        { qZh: '問：我們明天早上七點半（07:30）見面好嗎？', ansId: 'Kita ketemu besok pagi jam setengah delapan ya.' },
        { qZh: '問：這裡可以用 QRIS 掃碼付款嗎？', ansId: 'Apakah di sini bisa bayar pakai QRIS?' },
        { qZh: '問：他不是觀光客，他在雅加達工作。', ansId: 'Dia bukan turis, dia kerja di Jakarta.' },
        { qZh: '問：雖然有點遠，但這家店非常舒服。', ansId: 'Walaupun agak jauh, tempat ini sangat nyaman.' }
      ],
      mediaUnlockQuiz: [
        { audio: 'Jujur aja, film ini ceritanya bagus banget dan bikin terharu.', q: '無字幕原聲測試 1：這位印尼 YouTuber 對這部電影的評價是？', opts: ['老實說劇情超讚而且很感人', '電影太長讓人想睡覺', '票價太貴不推薦去看'], ans: '老實說劇情超讚而且很感人' },
        { audio: 'Kalau ke Bandung akhir pekan, mending naik kereta cepat biar nggak terjebak macet.', q: '無字幕原聲測試 2：講者建議週末去萬隆怎麼搭車？', opts: ['搭高鐵比較好，以免塞在車陣裡', '自己開車最便宜划算', '週末火車全部停駛'], ans: '搭高鐵比較好，以免塞在車陣裡' },
        { audio: 'Jangan lupa bawa payung ya, soalnya belakangan ini tiap sore pasti turun hujan.', q: '無字幕原聲測試 3：講者提醒出門要記得什麼？', opts: ['別忘帶傘，因為最近每天傍晚必下雨', '記得擦防曬因為整天大太陽', '出門記得帶護照換錢'], ans: '別忘帶傘，因為最近每天傍晚必下雨' },
        { audio: 'Menurutku kerja dari rumah memang santai, tapi kadang susah fokus kalau banyak gangguan.', q: '無字幕原聲測試 4：講者對在家工作（WFH）的看法是？', opts: ['確實輕鬆，但干擾多時有時很難專心', '完全無法在家工作因為沒網路', '比去辦公室效率高十倍'], ans: '確實輕鬆，但干擾多時有時很難專心' }
      ]
    },

    // 4.2 Seino Takaya 9-Second Mille-Feuille High-Speed Blitz (1-to-1 Chunks + Monolingual Indonesian Definitions!)
    milleFeuilleDeck: [
      { id: 'mf01', type: '能動核心', word: 'tergantung pada', syl: 'ter·gan·tung pa·da', zh: '取決於……', monoId: 'dipengaruhi oleh suatu kondisi atau situasi', exId: 'Itu tergantung pada cuaca besok.', exZh: '那取決於明天的天氣。' },
      { id: 'mf02', type: '能動核心', word: 'sebenarnya', syl: 'se·be·nar·nya', zh: '其實／實際上', monoId: 'sesuai dengan kenyataan yang sesungguhnya', exId: 'Sebenarnya saya masih agak sibuk.', exZh: '其實我現在還有點忙。' },
      { id: 'mf03', type: '能動核心', word: 'memastikan', syl: 'me·mas·ti·kan', zh: '確認／確保', monoId: 'mengecek lagi supaya benar-benar yakin', exId: 'Saya mau memastikan jadwal kereta.', exZh: '我想確認火車時刻表。' },
      { id: 'mf04', type: '能動核心', word: 'berangkat', syl: 'be·rang·kat', zh: '出發／啟程', monoId: 'mulai pergi menuju suatu tempat', exId: 'Kita berangkat jam tujuh pagi.', exZh: '我們早上七點出發。' },
      { id: 'mf05', type: '受動提速', word: 'menghindari', syl: 'meng·hin·da·ri', zh: '避開／避免', monoId: 'menjauh supaya tidak terkena sesuatu', exId: 'Naik MRT untuk menghindari macet.', exZh: '搭捷運以避開塞車。' },
      { id: 'mf06', type: '能動核心', word: 'kesempatan', syl: 'ke·sem·pat·an', zh: '機會／空檔', monoId: 'waktu atau peluang untuk melakukan sesuatu', exId: 'Terima kasih atas kesempatan ini.', exZh: '感謝給予這次機會。' },
      { id: 'mf07', type: '能動核心', word: 'pengalaman', syl: 'peng·a·lam·an', zh: '經驗／體驗', monoId: 'hal yang pernah dialami sendiri', exId: 'Ini pengalaman pertama saya di Bali.', exZh: '這是我第一次在峇里島的體驗。' },
      { id: 'mf08', type: '受動提速', word: 'menyelesaikan', syl: 'me·nye·le·sai·kan', zh: '完成／解決', monoId: 'membuat pekerjaan menjadi tuntas atau beres', exId: 'Dia sudah menyelesaikan laporan itu.', exZh: '他已經完成那份報告了。' },
      { id: 'mf09', type: '能動核心', word: 'menurut saya', syl: 'me·nu·rut sa·ya', zh: '依我看／我認為', monoId: 'pada pendapat atau pikiran saya', exId: 'Menurut saya, ide ini sangat bagus.', exZh: '依我看，這個點子非常棒。' },
      { id: 'mf10', type: '能動核心', word: 'tepat waktu', syl: 'te·pat wak·tu', zh: '準時', monoId: 'datang sesuai jam yang ditentukan, tidak terlambat', exId: 'Kereta datang sangat tepat waktu.', exZh: '列車非常準時抵達。' },
      { id: 'mf11', type: '受動提速', word: 'pembayaran', syl: 'pem·ba·yar·an', zh: '付款／支付', monoId: 'proses memberikan uang untuk membeli sesuatu', exId: 'Pembayaran digital semakin mudah.', exZh: '數位支付愈來愈方便。' },
      { id: 'mf12', type: '能動核心', word: 'hubungi saya', syl: 'hu·bung·i sa·ya', zh: '聯絡我', monoId: 'kirim pesan atau telepon kepada saya', exId: 'Kalau sudah sampai, hubungi saya ya.', exZh: '如果到了，聯絡我喔。' },
      { id: 'mf13', type: '受動提速', word: 'diperkirakan', syl: 'di·per·ki·ra·kan', zh: '預估／預計', monoId: 'diduga atau dihitung sebelumnya akan terjadi', exId: 'Hujan diperkirakan turun sore ini.', exZh: '預計今天傍晚會下雨。' },
      { id: 'mf14', type: '能動核心', word: 'tidak masalah', syl: 'ti·dak ma·sa·lah', zh: '沒問題／不要緊', monoId: 'semuanya baik-baik saja, tidak apa-apa', exId: 'Terlambat lima menit tidak masalah.', exZh: '晚五分鐘沒問題的。' },
      { id: 'mf15', type: '能動核心', word: 'salah paham', syl: 'sa·lah pa·ham', zh: '誤會／誤解', monoId: 'mengerti secara keliru maksud orang lain', exId: 'Maaf, tadi saya agak salah paham.', exZh: '抱歉，剛才我有點誤會了。' },
      { id: 'mf16', type: '受動提速', word: 'keputusan', syl: 'ke·pu·tus·an', zh: '決定／決議', monoId: 'hasil pilihan akhir setelah berpikir', exId: 'Itu keputusan yang sangat bijak.', exZh: '那是非常明智的決定。' },
      { id: 'mf17', type: '能動核心', word: 'berhati-hati', syl: 'ber·ha·ti-ha·ti', zh: '小心注意', monoId: 'waspada dan teliti supaya aman', exId: 'Mohon berhati-hati di jalan.', exZh: '路上請小心注意安全。' },
      { id: 'mf18', type: '受動提速', word: 'menawarkan', syl: 'me·na·war·kan', zh: '提供／提議', monoId: 'memberi pilihan atau bantuan kepada orang lain', exId: 'Toko itu menawarkan diskon besar.', exZh: '那家店提供大幅折扣。' },
      { id: 'mf19', type: '能動核心', word: 'sejauh ini', syl: 'se·ja·uh i·ni', zh: '到目前為止', monoId: 'sampai pada saat sekarang ini', exId: 'Sejauh ini semuanya berjalan lancar.', exZh: '到目前為止一切進展順利。' },
      { id: 'mf20', type: '受動提速', word: 'pemerintah', syl: 'pe·me·rin·tah', zh: '政府當局', monoId: 'lembaga resmi yang mengatur negara', exId: 'Pemerintah membangun jalur kereta baru.', exZh: '政府興建新的鐵路路線。' },
      { id: 'mf21', type: '能動核心', word: 'langsung saja', syl: 'lang·sung sa·ja', zh: '直接來吧／馬上', monoId: 'tanpa menunggu lagi, segera mulai', exId: 'Mari kita langsung saja mulai rapat.', exZh: '我們直接開始開會吧。' },
      { id: 'mf22', type: '能動核心', word: 'masuk akal', syl: 'ma·suk a·kal', zh: '合理／說得通', monoId: 'logis dan bisa diterima oleh pikiran', exId: 'Alasan kamu sangat masuk akal.', exZh: '你的理由非常合理。' },
      { id: 'mf23', type: '受動提速', word: 'meningkatkan', syl: 'me·ning·kat·kan', zh: '提升／增加', monoId: 'membuat sesuatu menjadi lebih tinggi atau baik', exId: 'Kita perlu meningkatkan kecepatan baca.', exZh: '我們需要提升閱讀速度。' },
      { id: 'mf24', type: '能動核心', word: 'terburu-buru', syl: 'ter·bu·ru-bu·ru', zh: '匆匆忙忙', monoId: 'melakukan sesuatu dengan sangat tergesa-gesa', exId: 'Jangan makan terlalu terburu-buru.', exZh: '吃飯不要太匆忙。' }
    ],

    // 4.1 & 4.3 Kazuma Reverse Translation + Seino Oral-Note Pre-Editing + Tammet 20x Read-Aloud
    reverseTranslationLab: [
      {
        id: 'rt-01',
        title: '逆翻譯 1：婉拒聚餐並改約週末（口說筆記式寫作）',
        zhOriginal: '不好意思今晚沒辦法跟你們去吃晚餐，因為我手邊還有一份緊急報告得趕完；如果這禮拜六大家有空的話，我們再一起去那家新開的咖啡館聚聚吧！',
        preEditedZh: '【精神年齡降維預編輯】抱歉，今晚我不能一起吃晚餐，因為我還必須完成報告。如果週六有時間，我們一起去那家新咖啡館吧！',
        targetId: 'Maaf, malam ini saya belum bisa ikut makan malam karena masih harus menyelesaikan laporan. Kalau hari Sabtu ada waktu, mari kita pergi ke kafe baru itu bersama!',
        keywords: ['maaf', 'malam ini', 'karena', 'harus', 'laporan', 'kalau', 'sabtu', 'kita', 'kafe baru'],
        trapNote: '切記「那家新咖啡館」必排成 kafe baru itu（D-M 法則），且「我們一起（含聽者）」必用 kita！'
      },
      {
        id: 'rt-02',
        title: '逆翻譯 2：Gojek 司機溝通地標與避開塞車',
        zhOriginal: '司機大哥您好，我人現在已經站在購物中心正門口旁邊的便利商店前面了；因為前面那條大馬路好像大塞車，麻煩您待會走後面小巷子比較快喔。',
        preEditedZh: '【精神年齡降維預編輯】大哥您好，我已經在商場正門旁的超商前面了。因為前面馬路很塞，待會請走後面道路以便更快。',
        targetId: 'Halo Pak, sekarang saya sudah di depan minimarket di samping pintu utama mal. Karena jalan di depan sangat macet, nanti lewat jalan belakang saja supaya lebih cepat ya.',
        keywords: ['pak', 'sudah', 'di depan', 'karena', 'macet', 'jalan belakang', 'supaya|biar', 'cepat'],
        trapNote: '「以便更快」用骨架詞 supaya lebih cepat（口語 biar lebih cepat），空間方位由小到大排列！'
      },
      {
        id: 'rt-03',
        title: '逆翻譯 3：職場進度回報與請求確認（狀態句＋語塊堆疊）',
        zhOriginal: '據我所知，客戶昨天已經原則上同意了這份合作報價單，不過關於交貨日期的細節，我覺得我們還是先跟倉庫主管再次確認過會比較保險。',
        preEditedZh: '【精神年齡降維預編輯】據我所知，昨天客戶已經同意這份報價。但是關於交貨日期，我覺得我們需要先跟倉庫確認。',
        targetId: 'Setahu saya, kemarin klien sudah setuju dengan penawaran ini. Tetapi tentang tanggal pengiriman, menurut saya kita perlu memastikan lagi dengan bagian gudang dulu.',
        keywords: ['setahu saya', 'kemarin', 'sudah', 'setuju', 'tapi|tetapi', 'tentang|soal', 'menurut saya', 'kita', 'memastikan'],
        trapNote: '直接堆疊三個黃金語塊：Setahu saya（據我所知）＋ Tetapi tentang...（但關於）＋ Menurut saya kita perlu...（依我看我們需要），寫作瞬間流暢如母語者！'
      },
      {
        id: 'rt-04',
        title: '逆翻譯 4：旅遊突發狀況——錢包遺落求助（ter- 意外態）',
        zhOriginal: '不好意思打擾一下，我剛才搭計程車過來的時候太匆忙，錢包好像不小心掉在車子後座了；請問您可以幫我打電話聯絡車行客服嗎？',
        preEditedZh: '【精神年齡降維預編輯】不好意思，剛才我太匆忙，所以我的錢包不小心遺留在計程車裡了。請問您可以幫我打電話給客服嗎？',
        targetId: 'Permisi, tadi saya terlalu terburu-buru jadi dompet saya tidak sengaja tertinggal di dalam taksi. Apakah Anda bisa membantu saya menelepon layanan pelanggan?',
        keywords: ['permisi|maaf', 'tadi', 'dompet', 'tertinggal', 'di dalam', 'taksi', 'bisa', 'membantu|bantu'],
        trapNote: '「不小心遺落」必用意外前綴 ter-tinggal（而非主動動詞 meninggalkan）！'
      }
    ],

    // 5. Kumehara Keitaro Addiction Engagement Hacks
    addictionHacks: {
      habitAnchors: [
        { id: 'ha1', trigger: '⏰ 早晨鬧鐘響起後 1 分鐘', action: '不看社群訊息，先按「1 分鐘勞動興奮啟動」聽 1 句核心短句開口跟讀！' },
        { id: 'ha2', trigger: '🪥 刷牙與洗臉的 3 分鐘', action: '播放「泡腦子」雅加達早晨咖啡音流，建立雙音節重音過濾器。' },
        { id: 'ha3', trigger: '🚶 通勤走路／買咖啡路上', action: '啟動「3 秒暫停問答連播」，邊走邊小聲／嘴型搶答促進腦部供血！' },
        { id: 'ha4', trigger: '📱 每次滑開手機螢幕', action: '將手機系統副語言或常用 App 設為 Bahasa Indonesia，啟動街頭「彩色浴效應」！' },
        { id: 'ha5', trigger: '🍱 午休結束前 3 分鐘', action: '刷 1 輪「9 秒千層派極速流（24 詞僅需 3.5 分鐘）」，加厚受動詞彙滲透層。' },
        { id: 'ha6', trigger: '🚿 洗澡或睡前放鬆時', action: '當成卡拉 OK 唱出今天逆翻譯鎖定的那 1 句印尼語長句！' }
      ],
      defaultPledge: {
        toDo: '週一至週六每天完成「1 組內容型目標」（刷完 1 輪 9 秒千層派 ＋ 1 題逆翻譯／三步閉環），週日設為零罪惡感緩衝日！',
        notToDo: '決定不做：不再死背孤立字母順序單字表、不在閱讀時逐字查中文電子字典、早起前 15 分鐘不滑短影音。',
        vision: '13 週後實現畫面：抵達雅加達機場直接用流暢印尼語跟司機聊路況、看懂當地咖啡廳菜單與新聞重點，完全不用腦內中翻印！',
        cheatSheet: '【我的極限一頁濃縮救命小抄】\n1. 主角站最前 (D-M)：kopi panas ini\n2. 免變位時態：sudah(已) / belum(還沒) / sedang,lagi(正在) / akan,mau(將)\n3. 否定雙軌：bukan+名詞身分；tidak+動詞形容詞\n4. 半點減一：setengah delapan = 7:30\n5. 我們雙軌：kita(含你一起) / kami(我方不含你)\n6. 連寫 di-動詞=被動；分寫 di 地點=在某處'
      }
    },

    // 4.3 Standardized AI 3-Stage Collaboration Pipeline Prompts (Tim Ferriss x Seino x Tammet)
    aiThreeStagePipeline: [
      {
        id: 'stage_a_xray',
        badge: '階段 A（僅限第 1 天看透結構斷層）',
        title: 'Tim Ferriss 12 核心句「語法 DNA 字對字 X 光剖析」指令',
        boundaryRule: '⚠️ 衝突協調邊界：字對字直譯對齊僅限第 1 天解剖結構用（讓大腦看清中印沒有「把」字、沒有 is、D-M 後置而徹底對中式直譯死心）；第 3 週起開口與閱讀必須切斷中文仲介！'
      },
      {
        id: 'stage_b_preedit',
        badge: '階段 B（日常造句與寫作試金石）',
        title: '清野孝彌「母語預編輯降維」＋ Tim Ferriss 12 金句模塊替換陪練指令',
        boundaryRule: '💡 精神年齡鐵則：承認自己目前印尼語精神年齡約 10 歲，先讓 AI 把複雜中文念頭降維成清晰狀態句／短區塊，再標出固定鋼骨與可替換零件！'
      },
      {
        id: 'stage_c_voice20',
        badge: '階段 C（每日散步語音實戰閉環）',
        title: 'Tammet 三步防錯（強制閉書 20 遍肌肉朗讀）＋ 30 分鐘散步語音通話指令',
        boundaryRule: '🎙️ 生理迴路鐵則：AI 糾錯後嚴禁直接換題，必須遮蔽文字憑記憶大聲複誦並累計口腔肌肉記憶，把「知識」壓進潛意識反射！'
      }
    ],

    // 6.1 13-Week (3-Month) Spiral Action Roadmap & Exit Criteria
    thirteenWeekBlueprint: [
      {
        id: 'w1',
        weeks: '第 1 週',
        module: '發音地基與「泡腦子」聽覺調頻',
        methods: '掌握拉丁一字一音與 e/-k/r 口腔位置；每日泡腦子建立音節過濾器；跟讀 Kazuma 核心 30 短句並通過手機語音辨識及格測試（未穩前不排死板長計畫）。',
        exitCriteria: '瀏覽器／手機語音辨識 (id-ID) 能正確打出自己朗讀的 5 句核心短句，口腔肌肉適應輕彈 r 與喉塞 -k。',
        targetView: 'ultralearning-view',
        targetSub: 'soak'
      },
      {
        id: 'w2',
        weeks: '第 2 週',
        module: '1 天極簡文法 ＋ 12 句碰撞假人 DNA 解剖',
        methods: '執行馬斯克五步減法砍除複雜環綴；1 天搞懂 SVO+D-M、免變位三時態、tidak/bukan 與零倒裝疑問；解剖 Tim Ferriss 12 金句並立起 Tammet 50 功能骨架詞。',
        exitCriteria: '能不看筆記說出 12 金句結構斷層，並用清野孝彌「狀態句（A=B）」與 50 骨架詞自由組句。',
        targetView: 'skeleton-view',
        targetSub: 'ferriss12'
      },
      {
        id: 'w3',
        weeks: '第 3 週',
        module: '20 核心動詞裂變與高頻語文區塊（Chunks）封裝',
        methods: '在語塊替換工作台結合 20 動詞與黃金起手式；建立「週一至週六內容型推進、週日骨牌緩衝日」防崩潰節奏。',
        exitCriteria: '能反射輸出 30–50 個核心短句與起手式區塊，並啟動五維瓶頸雷達單點鑽研。',
        targetView: 'skeleton-view',
        targetSub: 'workbench'
      },
      {
        id: 'w4_5',
        weeks: '第 4–5 週',
        module: '逆翻譯寫作試金石與 AI 預編輯防錯閉環',
        methods: '啟動 Kazuma「逆翻譯」與清野孝彌「口說筆記式寫作」；每日透過 AI 階段 B 預編輯降維與 Tammet 三步防錯閉環（遮蔽朗讀 20 遍）。',
        exitCriteria: '能不依賴中式逐字直譯寫出 100–200 字印尼語生活短文／口說稿，主動攔截母語直譯陷阱。',
        targetView: 'output-drill-view',
        targetSub: 'revtrans'
      },
      {
        id: 'w6_7',
        weeks: '第 6–7 週',
        module: '高強度開口實戰、精神年齡迂迴與 3 秒問答流',
        methods: '執行 8 大多輪情境對話與每日散步「3 秒暫停問答音檔連播」；遇不會生詞善用 10 歲精神年齡與狀態句迂迴溝通不斷線。',
        exitCriteria: '能維持 15 分鐘日常情境對話不斷線，聽懂 Baku 與 Santai 常見口語切換。',
        targetView: 'sentences-view',
        targetSub: 'conversation'
      },
      {
        id: 'w8_9',
        weeks: '第 8–9 週',
        module: '9 秒千層派單字爆破與 1 秒提取／單語字典切換',
        methods: '連續 10 天一輪執行「9 秒四步極速刷詞流」；將新活詞替換進熟練短句，搭配閉卷視覺記憶 SRS 鎖定易忘詞。',
        exitCriteria: '核心詞彙達「1 秒內想起詞義」標準，並能開始看懂單語印尼文極簡釋義（Kamus Monolingual）。',
        targetView: 'skeleton-view',
        targetSub: 'mille9s'
      },
      {
        id: 'w10_11',
        weeks: '第 10–11 週',
        module: '熟悉劇情雙語平行閱讀、報紙 3+ 法則與重疊朗讀',
        methods: '進行《小王子》與都市故事零字典平行閱讀、報紙 3+ 高頻活詞獵捕，搭配 Kazuma「重疊練習（Overlapping）」同步跟音朗讀與 WPM 測速。',
        exitCriteria: '印尼語閱讀速度邁向 180–240+ WPM，無須腦內中譯即可直接掌握段落畫面與情緒。',
        targetView: 'reading-view',
        targetSub: 'parallel'
      },
      {
        id: 'w12_13',
        weeks: '第 12–13 週',
        module: '50% 無字幕原聲娛樂解鎖、費曼驗收與長青維護',
        methods: '通過「50% 原文理解度檢測」正式解鎖無字幕印尼影視／Vlog；完成費曼白板直覺驗收，轉入每週 30 分鐘低強度長青維護模式。',
        exitCriteria: '不靠中文字幕能聽懂半數以上原聲生活影音，建立終身不退化的印尼語程序記憶與專屬語料庫。',
        targetView: 'ultralearning-view',
        targetSub: 'feynman'
      }
    ],

    // 6.2 Cross-Source Methodology Conflict Resolution Matrix
    conflictMatrix: [
      {
        conflict: '1. 逐字對照解剖 vs. 嚴禁母語直譯',
        sides: 'Tim Ferriss 主張「嚴格字對字連字號直譯」解剖 12 句 ↔ Tammet、龍飛虎、清野孝彌皆嚴禁逐字直譯與中文仲介思考。',
        resolution: '【解剖階段用顯微鏡，輸出階段忘掉直譯】字對字對齊僅限第 1–2 天初學新結構時使用，目的是親眼看清中印結構斷層（如無 is、無「把」、D-M 後置）而對中式直譯徹底死心；進入第 3 週後閱讀與開口強制切斷中文仲介，直接綁定五感意象與聲音！'
      },
      {
        conflict: '2. 第 1 天就開口實戰 vs. 沉默期泡腦子',
        sides: 'Benny Lewis、Scott Young 主張第 1 天直接開口 ↔ 龍飛虎主張先泡腦子調頻、Kazuma 主張先背熟 30 核心短句。',
        resolution: '【短句為盾，聽覺為矛——雙軌並行】第 1 天開口絕非零準備瞎聊，而是像清野孝彌帶講稿當導覽志工一樣，帶著「30 核心短句＋狀態句 A=B」上場拿成就感，同時利用通勤刷牙零碎時間「泡腦子」調校聽覺過濾器！'
      },
      {
        conflict: '3. 極限高強度衝刺 vs. 允許失敗與膩了就換',
        sides: '《超速學習》《馬斯克原理》強調反帕金森死線與高強度鑽研 ↔ 清野孝彌強調「週日緩衝日」、粂原圭太郎強調「1 分鐘啟動、膩了就換」。',
        resolution: '【戰術區塊極度專注，戰略排程留安全邊際】單次 25–50 分鐘練習或 9 秒刷詞保持高專注與壞消息即時糾錯；但每週排程強制預留「週日骨牌緩衝日」與休養保護盾，防止單日中斷引發骨牌式全盤放棄！'
      },
      {
        conflict: '4. 看原聲影視學外語的時機之爭',
        sides: '大眾推崇看無字幕影集自然習得 ↔ 清野孝彌警告初學者看原聲劇高達 i+10 只會製造挫敗噪音。',
        resolution: '【50% 原文理解率雙軌切換線】初學期看印尼影視應開母語字幕，僅用來欣賞語調旋律與捕捉高頻短句；唯有透過骨架詞與 9 秒千層派累積 1,000–3,000 詞、並通過本站「50% 無字幕理解度檢測」後，才移除字幕作為主力聽力強化教材！'
      }
    ]
  }
};

const outPath = path.join(rootDir, 'ultra-data.json');
fs.writeFileSync(outPath, JSON.stringify(ultraData, null, 2), 'utf8');
const totalSkeleton = ultraData.skeletonGroups.reduce((s, g) => s + g.words.length, 0);
const totalDrills = ultraData.bottleneckDrills.reduce((s, d) => s + d.items.length, 0);
console.log(`✅ Generated ultra-data.json (${(fs.statSync(outPath).size / 1024).toFixed(1)} KB):`);
console.log(`   - ${totalSkeleton} Skeleton Words across ${ultraData.skeletonGroups.length} groups`);
console.log(`   - ${ultraData.coreVerbs20.length} Core Verbs x 6 Fission Steps = ${ultraData.coreVerbs20.length * 6} live fission sentences`);
console.log(`   - ${ultraData.chunks.length} Golden Starters & Chunks`);
console.log(`   - ${ultraData.parallelStories.length} Parallel Bilingual Stories, ${ultraData.microStories.length} High-Repetition Micro-Stories, ${ultraData.newsDigests.length} News Digests`);
console.log(`   - ${ultraData.outputScenarios.length} 3-Step Closed-Loop Output Scenarios, ${totalDrills} Direct-Then-Drill items across 5 tactics`);
