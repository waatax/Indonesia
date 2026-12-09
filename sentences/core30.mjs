/**
 * Level 1: 30 Core Sentence Patterns (CORE-001 ~ CORE-030)
 * + Level 3: 30 Generative Pattern Matrices (PATTERN-001 ~ PATTERN-030)
 *
 * Independent original Indonesian curriculum inspired by Kazu Languages'
 * Sentence-First philosophy (NOT official Kazu book content).
 * Linked canonically to Level 2 DAILY-001 ~ DAILY-300 IDs to avoid duplication.
 */

export const CORE_THEMES = [
  { id: 'theme-01', name: '問候及自我介紹', icon: '👋', range: ['CORE-001', 'CORE-004'] },
  { id: 'theme-02', name: '基本疑問句', icon: '❓', range: ['CORE-005', 'CORE-008'] },
  { id: 'theme-03', name: '肯定及否定句', icon: '⚖️', range: ['CORE-009', 'CORE-011'] },
  { id: 'theme-04', name: '意願及需求', icon: '🎯', range: ['CORE-012', 'CORE-015'] },
  { id: 'theme-05', name: '喜好及能力', icon: '✨', range: ['CORE-016', 'CORE-018'] },
  { id: 'theme-06', name: '時間及地點', icon: '📍', range: ['CORE-019', 'CORE-021'] },
  { id: 'theme-07', name: '請求及協助', icon: '🤝', range: ['CORE-022', 'CORE-024'] },
  { id: 'theme-08', name: '價格及數量', icon: '💰', range: ['CORE-025', 'CORE-027'] },
  { id: 'theme-09', name: '基本社交互動', icon: '💬', range: ['CORE-028', 'CORE-030'] }
];

export const CORE_PATTERNS = [
  {
    id: 'CORE-001',
    patternId: 'PATTERN-001',
    linkedDailyId: 'DAILY-001',
    themeId: 'theme-01',
    themeName: '問候及自我介紹',
    order: 1,
    difficulty: 1,
    patternFormula: 'Selamat + [時段 / 祝賀對象]',
    spoken: 'Selamat pagi!',
    formal: 'Selamat pagi, Bapak/Ibu.',
    informal: 'Pagi!',
    zh: '早安！',
    situation: '早上見面、進店、開始上班或開啟訊息時打招呼',
    grammar: 'selamat 放在時段（pagi/siang/sore/malam）或節慶活動前，形成固定問候語。',
    usageNote: '對長輩、客戶或服務人員可加 Pak（先生）、Bu（女士）、Mas/Mbak 或 Kak；熟人常省略 selamat 直接說 Pagi!。',
    relatedIds: ['DAILY-001', 'DAILY-011', 'DAILY-015', 'DAILY-016', 'DAILY-019'],
    extensions: [
      { id: 'Selamat siang, Pak.', zh: '午安，先生。', tag: '時段替換' },
      { id: 'Selamat sore, Bu.', zh: '傍晚好，女士。', tag: '時段替換' },
      { id: 'Selamat malam semuanya.', zh: '大家晚上好。', tag: '對象延伸' },
      { id: 'Selamat datang di Jakarta!', zh: '歡迎來到雅加達！', tag: '祝賀句型' },
      { id: 'Selamat makan!', zh: '祝用餐愉快！（開動）', tag: '日常祝賀' },
      { id: 'Selamat berakhir pekan!', zh: '週末愉快！', tag: '社交祝賀' },
      { id: 'Pagi, Kak! Sudah sarapan?', zh: '早安！吃過早餐了嗎？（口語）', tag: '非正式延伸' }
    ],
    generator: {
      title: '時段與場合問候產生器',
      templateZh: '{greetingZh}{personZh}',
      slots: {
        greeting: {
          label: '問候／祝賀語',
          options: [
            { id: 'Selamat pagi', informal: 'Pagi', zh: '早安' },
            { id: 'Selamat siang', informal: 'Siang', zh: '午安（約 11–15 點）' },
            { id: 'Selamat sore', informal: 'Sore', zh: '下午／傍晚好（約 15–18 點）' },
            { id: 'Selamat malam', informal: 'Malam', zh: '晚上好（約 18 點後）' },
            { id: 'Selamat datang', informal: 'Selamat datang', zh: '歡迎光臨' },
            { id: 'Selamat makan', informal: 'Selamat makan', zh: '祝用餐愉快' },
            { id: 'Selamat istirahat', informal: 'Selamat istirahat', zh: '好好休息' }
          ]
        },
        person: {
          label: '稱謂對象',
          options: [
            { id: '!', informal: '!', zh: '！' },
            { id: ', Pak!', informal: ', Pak!', zh: '，先生！' },
            { id: ', Bu!', informal: ', Bu!', zh: '，女士！' },
            { id: ', Kak!', informal: ', Kak!', zh: '，哥／姐！' },
            { id: ', semuanya!', informal: ', semuanya!', zh: '，各位！' },
            { id: ', teman-teman!', informal: ', teman-teman!', zh: '，朋友們！' }
          ]
        }
      },
      build: (sel, reg) => ({
        id: `${reg === 'informal' ? sel.greeting.informal : sel.greeting.id}${sel.person.id}`,
        zh: `${sel.greeting.zh}${sel.person.zh}`
      })
    }
  },
  {
    id: 'CORE-002',
    patternId: 'PATTERN-002',
    linkedDailyId: 'DAILY-002',
    themeId: 'theme-01',
    themeName: '問候及自我介紹',
    order: 2,
    difficulty: 1,
    patternFormula: 'Apa kabar (+ 對象)? / [狀態], terima kasih.',
    spoken: 'Apa kabar?',
    formal: 'Bagaimana kabar Anda hari ini?',
    informal: 'Gimana kabarnya?',
    zh: '你好嗎？',
    situation: '見到朋友、同事或客戶時關心近況（問答成對練習）',
    grammar: 'apa kabar 字面是「什麼消息」，固定用來問近況；答句可用 Baik / Lumayan / Agak sibuk，常省略主詞。',
    usageNote: '搭配標準回應 Baik, terima kasih. Anda sendiri?（很好，謝謝，您呢？）一起記，建立 1 秒反射。',
    relatedIds: ['DAILY-002', 'DAILY-003', 'DAILY-014'],
    extensions: [
      { id: 'Baik, terima kasih. Kamu sendiri?', zh: '很好，謝謝。你自己呢？', tag: '標準回覆' },
      { id: 'Kabar saya baik-baik saja.', zh: '我一切都好。', tag: '完整回覆' },
      { id: 'Bagaimana kabar keluarga Anda?', zh: '您家人近來好嗎？', tag: '對象替換' },
      { id: 'Kabarnya gimana minggu ini?', zh: '這週過得怎麼樣？（口語）', tag: '時間延伸' },
      { id: 'Lumayan sibuk, tapi tetap semangat.', zh: '有點忙，但還是很有精神。', tag: '真實回應' },
      { id: 'Sudah lama tidak bertemu, apa kabar?', zh: '好久不見，你好嗎？', tag: '組合句' }
    ],
    generator: {
      title: '近況問候與關心產生器',
      slots: {
        opener: {
          label: '問法語體',
          options: [
            { id: 'Apa kabar', informal: 'Gimana kabar', zh: '近況如何' },
            { id: 'Bagaimana kabar', informal: 'Gimana kabar', zh: '最近好嗎' }
          ]
        },
        target: {
          label: '關心對象',
          options: [
            { id: 'Anda', informal: 'kamu', zh: '你' },
            { id: 'keluarga Anda', informal: 'keluargamu', zh: '你家人' },
            { id: 'orang tua Anda', informal: 'orang tuamu', zh: '你父母' },
            { id: 'pekerjaan Anda', informal: 'kerjaanmu', zh: '你的工作' },
            { id: 'teman-teman', informal: 'teman-teman', zh: '朋友們' }
          ]
        },
        time: {
          label: '時間點',
          options: [
            { id: 'hari ini', informal: 'hari ini', zh: '今天' },
            { id: 'minggu ini', informal: 'minggu ini', zh: '這週' },
            { id: 'sekarang', informal: 'sekarang', zh: '現在' },
            { id: 'akhir-akhir ini', informal: 'belakangan ini', zh: '最近' }
          ]
        }
      },
      build: (sel, reg) => {
        const op = reg === 'informal' ? sel.opener.informal : sel.opener.id;
        const tg = reg === 'informal' ? sel.target.informal : sel.target.id;
        const tm = reg === 'informal' ? sel.time.informal : sel.time.id;
        return { id: `${op} ${tg} ${tm}?`, zh: `${sel.target.zh}${sel.time.zh}${sel.opener.zh}？` };
      }
    }
  },
  {
    id: 'CORE-003',
    patternId: 'PATTERN-003',
    linkedDailyId: 'DAILY-021',
    themeId: 'theme-01',
    themeName: '問候及自我介紹',
    order: 3,
    difficulty: 1,
    patternFormula: 'Nama [主詞] + [名字]. / Panggil saya [暱稱] saja.',
    spoken: 'Nama saya Rina.',
    formal: 'Perkenalkan, nama saya Rina.',
    informal: 'Aku Rina.',
    zh: '我叫 Rina。',
    situation: '初次自我介紹、訂位報名字、商務寒暄',
    grammar: '印尼語所有格放名詞後面（nama saya＝我的名字），名詞述語不需要「是（adalah）」。',
    usageNote: '正式場合可加 Perkenalkan（容我自我介紹）與 Senang berkenalan dengan Anda；熟人直接說 Aku [名字]。',
    relatedIds: ['DAILY-021', 'DAILY-025', 'DAILY-026', 'DAILY-039', 'DAILY-040'],
    extensions: [
      { id: 'Nama saya Budi, salam kenal.', zh: '我叫 Budi，初次見面請多指教。', tag: '社交組合' },
      { id: 'Siapa nama Anda?', zh: '請問您叫什麼名字？', tag: '疑問反問' },
      { id: 'Siapa namamu?', zh: '你叫什麼名字？（口語）', tag: '非正式疑問' },
      { id: 'Panggil saya Lin saja.', zh: '叫我 Lin 就好。', tag: '稱呼延伸' },
      { id: 'Nama teman saya Dini.', zh: '我朋友的名字叫 Dini。', tag: '主詞替換' },
      { id: 'Perkenalkan, ini rekan kerja saya.', zh: '請容我介紹，這位是我的同事。', tag: '商務介紹' }
    ],
    generator: {
      title: '自我介紹與姓名句型產生器',
      slots: {
        role: {
          label: '介紹對象',
          options: [
            { id: 'Nama saya', informal: 'Namaku', zh: '我的名字是' },
            { id: 'Nama teman saya', informal: 'Nama temanku', zh: '我朋友的名字是' },
            { id: 'Nama rekan saya', informal: 'Nama rekanku', zh: '我同事的名字是' },
            { id: 'Nama adik saya', informal: 'Nama adikku', zh: '我弟妹的名字是' }
          ]
        },
        name: {
          label: '姓名',
          options: [
            { id: 'Rina', zh: 'Rina' },
            { id: 'Budi', zh: 'Budi' },
            { id: 'Mei Lin', zh: 'Mei Lin' },
            { id: 'Kevin', zh: 'Kevin' },
            { id: 'Sari', zh: 'Sari' }
          ]
        },
        closing: {
          label: '禮貌結尾',
          options: [
            { id: '.', informal: '.', zh: '。' },
            { id: ', salam kenal.', informal: ', salam kenal ya.', zh: '，請多指教。' },
            { id: '. Senang berkenalan dengan Anda.', informal: '. Senang kenal kamu.', zh: '。很高興認識你。' }
          ]
        }
      },
      build: (sel, reg) => ({
        id: `${reg === 'informal' ? sel.role.informal : sel.role.id} ${sel.name.id}${reg === 'informal' ? sel.closing.informal : sel.closing.id}`,
        zh: `${sel.role.zh} ${sel.name.zh}${sel.closing.zh}`
      })
    }
  },
  {
    id: 'CORE-004',
    patternId: 'PATTERN-004',
    linkedDailyId: 'DAILY-022',
    themeId: 'theme-01',
    themeName: '問候及自我介紹',
    order: 4,
    difficulty: 1,
    patternFormula: '[主詞] + dari / tinggal di / bekerja di + [地點]',
    spoken: 'Saya dari Taiwan.',
    formal: 'Saya berasal dari Taiwan.',
    informal: 'Aku dari Taiwan.',
    zh: '我來自台灣。',
    situation: '介紹國籍、家鄉、居住城市與工作地點',
    grammar: 'dari 表來源（從……來）、di 表靜態所在位置（在……）、ke 表移動方向（往……去），皆與地名分開書寫。',
    usageNote: '問別人來源用 Anda berasal dari mana?（正式）或 Kamu dari mana?（日常）。',
    relatedIds: ['DAILY-022', 'DAILY-023', 'DAILY-024', 'DAILY-027', 'DAILY-032', 'DAILY-038'],
    extensions: [
      { id: 'Saya tinggal di Taipei.', zh: '我住在台北。', tag: '動詞替換' },
      { id: 'Kami berasal dari Taiwan.', zh: '我們來自台灣（不含聽者）。', tag: '主詞替換' },
      { id: 'Dia bekerja di Jakarta.', zh: '他在雅加達工作。', tag: '第三人稱' },
      { id: 'Anda berasal dari kota mana?', zh: '您來自哪個城市？', tag: '疑問轉換' },
      { id: 'Saya baru datang dari Surabaya.', zh: '我剛從泗水過來。', tag: '時間副詞' },
      { id: 'Saya sudah dua tahun tinggal di sini.', zh: '我在這裡住兩年了。', tag: '時長延伸' }
    ],
    generator: {
      title: '來源、居住與工作地產生器',
      slots: {
        subject: {
          label: '主詞',
          options: [
            { id: 'Saya', informal: 'Aku', zh: '我' },
            { id: 'Kami', informal: 'Kami', zh: '我們（不含對方）' },
            { id: 'Teman saya', informal: 'Temanku', zh: '我朋友' },
            { id: 'Dia', informal: 'Dia', zh: '他／她' }
          ]
        },
        relation: {
          label: '關係／動作',
          options: [
            { id: 'berasal dari', informal: 'dari', zh: '來自' },
            { id: 'tinggal di', informal: 'tinggal di', zh: '住在' },
            { id: 'bekerja di', informal: 'kerja di', zh: '工作於' },
            { id: 'lahir di', informal: 'lahir di', zh: '出生在' },
            { id: 'sedang berlibur di', informal: 'lagi liburan di', zh: '正在度假於' }
          ]
        },
        place: {
          label: '地點',
          options: [
            { id: 'Taiwan', zh: '台灣' },
            { id: 'Taipei', zh: '台北' },
            { id: 'Jakarta', zh: '雅加達' },
            { id: 'Bali', zh: '峇里島' },
            { id: 'Surabaya', zh: '泗水' },
            { id: 'Bandung', zh: '萬隆' }
          ]
        }
      },
      build: (sel, reg) => ({
        id: `${reg === 'informal' ? sel.subject.informal : sel.subject.id} ${reg === 'informal' ? sel.relation.informal : sel.relation.id} ${sel.place.id}.`,
        zh: `${sel.subject.zh}${sel.relation.zh}${sel.place.zh}。`
      })
    }
  },
  {
    id: 'CORE-005',
    patternId: 'PATTERN-005',
    linkedDailyId: 'DAILY-061',
    themeId: 'theme-02',
    themeName: '基本疑問句',
    order: 5,
    difficulty: 1,
    patternFormula: 'Ini / Itu + apa? / Apa + [名詞] + ini?',
    spoken: 'Ini apa?',
    formal: 'Apakah nama benda ini?',
    informal: 'Ini apaan?',
    zh: '這是什麼？',
    situation: '在餐廳指菜單、在市場問商品或聊天時確認眼前的東西',
    grammar: 'ini（這）與 itu（那）單獨當主詞放句首；若修飾名詞則放名詞後面（makanan ini＝這道菜）。',
    usageNote: '在印尼點餐或逛街指著東西問 Ini apa? 或 Ini makanan apa? 最直接實用。',
    relatedIds: ['DAILY-061', 'DAILY-071', 'DAILY-078', 'DAILY-092'],
    extensions: [
      { id: 'Itu apa?', zh: '那是什麼？', tag: '指示詞替換' },
      { id: 'Ini makanan apa?', zh: '這是什麼食物？', tag: '名詞具體化' },
      { id: 'Ini bumbu apa?', zh: '這是什麼香料／調味料？', tag: '飲食實用' },
      { id: 'Apa nama buah ini?', zh: '這種水果叫什麼名字？', tag: '名詞問法' },
      { id: 'Apa yang terjadi?', zh: '發生什麼事了？', tag: '事件詢問' },
      { id: 'Ini untuk siapa?', zh: '這是給誰的？', tag: '介詞延伸' }
    ],
    generator: {
      title: '指物提問產生器',
      slots: {
        demo: {
          label: '指示詞',
          options: [
            { id: 'Ini', zh: '這' },
            { id: 'Itu', zh: '那' }
          ]
        },
        noun: {
          label: '事物類別',
          options: [
            { id: '', zh: '是' },
            { id: 'makanan ', zh: '是什麼食物' },
            { id: 'minuman ', zh: '是什麼飲料' },
            { id: 'buah ', zh: '是什麼水果' },
            { id: 'tempat ', zh: '是什麼地方' },
            { id: 'bunga ', zh: '是什麼花' }
          ]
        }
      },
      build: (sel, reg) => {
        if (!sel.noun.id) {
          return {
            id: reg === 'informal' ? `${sel.demo.id} apaan?` : `${sel.demo.id} apa?`,
            zh: `${sel.demo.zh}是什麼？`
          };
        }
        return {
          id: `${sel.demo.id} ${sel.noun.id}apa?`,
          zh: `${sel.demo.zh}${sel.noun.zh}？`
        };
      }
    }
  },
  {
    id: 'CORE-006',
    patternId: 'PATTERN-006',
    linkedDailyId: 'DAILY-062',
    themeId: 'theme-02',
    themeName: '基本疑問句',
    order: 6,
    difficulty: 1,
    patternFormula: 'Siapa + [名詞 / 動詞片語]?',
    spoken: 'Siapa orang itu?',
    formal: 'Siapakah orang itu?',
    informal: 'Orang itu siapa?',
    zh: '那個人是誰？',
    situation: '確認人物身分、打電話確認對方、問誰負責某件事',
    grammar: 'siapa 專門用來問「誰」；口語也常把 siapa 放句尾（Orang itu siapa?）。',
    usageNote: '問名字必須用 Siapa nama Anda?（不可用 Apa nama Anda?）。',
    relatedIds: ['DAILY-062', 'DAILY-026', 'DAILY-039'],
    extensions: [
      { id: 'Siapa nama Anda?', zh: '您叫什麼名字？', tag: '固定問名' },
      { id: 'Siapa yang datang hari ini?', zh: '今天誰會來？', tag: 'yang 疑問主語' },
      { id: 'Siapa yang bertanggung jawab?', zh: '這件事由誰負責？', tag: '商務實用' },
      { id: 'Kamu pergi dengan siapa?', zh: '你和誰一起去？', tag: '介詞組合' },
      { id: 'Telepon ini dari siapa?', zh: '這通電話是誰打來的？', tag: '來源提問' },
      { id: 'Siapa guru bahasa Indonesia kamu?', zh: '你的印尼語老師是誰？', tag: '名詞修飾' }
    ],
    generator: {
      title: '人物提問（Siapa）產生器',
      slots: {
        frame: {
          label: '問句骨架',
          options: [
            { id: 'Siapa yang', informal: 'Siapa yang', zh: '是誰' },
            { id: 'Dengan siapa', informal: 'Sama siapa', zh: '和誰' },
            { id: 'Untuk siapa', informal: 'Buat siapa', zh: '是給誰' }
          ]
        },
        action: {
          label: '動作／情境',
          options: [
            { id: 'datang besok', zh: '明天要來' },
            { id: 'memasak ini', zh: '煮了這道菜' },
            { id: 'mengirim pesan ini', zh: '傳了這則訊息' },
            { id: 'ikut rapat nanti', zh: '待會參加會議' },
            { id: 'membantu kita', zh: '幫忙我們' }
          ]
        }
      },
      build: (sel, reg) => {
        const f = reg === 'informal' ? sel.frame.informal : sel.frame.id;
        if (sel.frame.id === 'Siapa yang') {
          return { id: `${f} ${sel.action.id}?`, zh: `${sel.frame.zh}${sel.action.zh}？` };
        }
        return {
          id: `${f} kamu ${sel.action.id}?`,
          zh: `你${sel.frame.zh}${sel.action.zh}？`
        };
      }
    }
  },
  {
    id: 'CORE-007',
    patternId: 'PATTERN-007',
    linkedDailyId: 'DAILY-043',
    themeId: 'theme-02',
    themeName: '基本疑問句',
    order: 7,
    difficulty: 1,
    patternFormula: 'Apa arti + [詞彙]? / Bagaimana cara + [動作]?',
    spoken: 'Apa arti kata ini?',
    formal: 'Apakah arti kata ini dalam bahasa Indonesia?',
    informal: 'Kata ini artinya apa?',
    zh: '這個詞是什麼意思？',
    situation: 'Kazu 學習法核心必殺句！聽不懂或看到生字時直接用印尼語問母語者',
    grammar: 'kata ini（這個詞）遵守名詞在前的 D-M 順序；arti（意思）加 -nya 變成 artinya（它的意思）。',
    usageNote: '只要會這組元語言句型（問意思、問念法、請說慢一點），就能全程用印尼語學印尼語。',
    relatedIds: ['DAILY-041', 'DAILY-042', 'DAILY-043', 'DAILY-044', 'DAILY-045', 'DAILY-046', 'DAILY-054', 'DAILY-060'],
    extensions: [
      { id: 'Apa arti kalimat ini?', zh: '這句話是什麼意思？', tag: '名詞替換' },
      { id: 'Bagaimana cara membacanya?', zh: '這個要怎麼念？', tag: '發音詢問' },
      { id: 'Bagaimana cara mengatakannya dalam bahasa Indonesia?', zh: '這個用印尼語怎麼說？', tag: '反查表達' },
      { id: 'Bisa bicara lebih pelan?', zh: '可以說慢一點嗎？', tag: '語速請求' },
      { id: 'Saya belum mengerti, bisa dijelaskan lagi?', zh: '我還沒懂，可以再解釋一次嗎？', tag: '溝通修復' },
      { id: 'Tolong koreksi kalau saya salah.', zh: '如果我說錯，請糾正我。', tag: '互動學習' }
    ],
    generator: {
      title: '語言學習求問句產生器',
      slots: {
        question: {
          label: '提問類型',
          options: [
            { id: 'Apa arti', informal: 'Artinya apa', zh: '什麼意思' },
            { id: 'Bagaimana cara membaca', informal: 'Gimana cara baca', zh: '怎麼念' },
            { id: 'Bagaimana cara menulis', informal: 'Gimana cara nulis', zh: '怎麼寫' },
            { id: 'Bagaimana cara menggunakan', informal: 'Gimana cara pakai', zh: '怎麼用' },
            { id: 'Bagaimana cara mengucapkan', informal: 'Gimana cara ngucapin', zh: '怎麼發音' }
          ]
        },
        target: {
          label: '詢問對象',
          options: [
            { id: 'kata ini', zh: '這個詞' },
            { id: 'kalimat ini', zh: '這句話' },
            { id: 'ungkapan itu', zh: '那個表達' },
            { id: 'menu ini', zh: '這道菜單名' },
            { id: 'tulisan itu', zh: '那段字' }
          ]
        }
      },
      build: (sel, reg) => {
        if (reg === 'informal' && sel.question.id === 'Apa arti') {
          return { id: `${sel.target.id[0].toUpperCase() + sel.target.id.slice(1)} artinya apa?`, zh: `${sel.target.zh}是什麼意思？` };
        }
        const q = reg === 'informal' ? sel.question.informal : sel.question.id;
        return { id: `${q} ${sel.target.id}?`, zh: `${sel.target.zh}${sel.question.zh}？` };
      }
    }
  },
  {
    id: 'CORE-008',
    patternId: 'PATTERN-008',
    linkedDailyId: 'DAILY-066',
    themeId: 'theme-02',
    themeName: '基本疑問句',
    order: 8,
    difficulty: 2,
    patternFormula: 'Kenapa / Bagaimana + [主詞/事件]?',
    spoken: 'Kenapa begitu?',
    formal: 'Mengapa demikian?',
    informal: 'Kok gitu?',
    zh: '為什麼會那樣？',
    situation: '追問原因、了解狀況、詢問做法或提議替代方案',
    grammar: 'kenapa（日常為什麼）對應正式 mengapa；bagaimana（怎麼樣／如何）在口語常縮為 gimana。',
    usageNote: '雅加達口語常用 kok 表達帶點驚訝的「怎麼會……？」（例如 Kok mahal? 怎麼這麼貴？）。',
    relatedIds: ['DAILY-066', 'DAILY-067', 'DAILY-068', 'DAILY-163', 'DAILY-260'],
    extensions: [
      { id: 'Kenapa kamu terlambat?', zh: '你為什麼遲到了？', tag: '追問原因' },
      { id: 'Kenapa toko ini tutup hari ini?', zh: '這家店今天為什麼沒開？', tag: '生活情境' },
      { id: 'Bagaimana kalau kita makan di sini?', zh: '我們在這裡吃怎麼樣？', tag: '提議句型' },
      { id: 'Bagaimana cara ke bandara?', zh: '去機場怎麼走？', tag: '問方法' },
      { id: 'Bagaimana pendapat Anda?', zh: '您的看法如何？', tag: '問意見' },
      { id: 'Kok macet sekali hari ini?', zh: '今天怎麼這麼塞車啊？（口語）', tag: '口語語氣' }
    ],
    generator: {
      title: '原因與方法提問產生器',
      slots: {
        wh: {
          label: '疑問詞',
          options: [
            { id: 'Mengapa', informal: 'Kenapa', zh: '為什麼' },
            { id: 'Bagaimana kalau', informal: 'Gimana kalau', zh: '……怎麼樣' }
          ]
        },
        clause: {
          label: '情境內容',
          options: [
            { id: 'kita mulai sekarang', zh: '我們現在開始' },
            { id: 'kita ganti hari', zh: '我們改天' },
            { id: 'jalannya macet sekali', zh: '路這麼塞車' },
            { id: 'harganya berbeda', zh: '價格不一樣' },
            { id: 'dia belum datang', zh: '他還沒來' }
          ]
        }
      },
      build: (sel, reg) => {
        const w = reg === 'informal' ? sel.wh.informal : sel.wh.id;
        return {
          id: `${w} ${sel.clause.id}?`,
          zh: sel.wh.id === 'Mengapa' ? `為什麼${sel.clause.zh}？` : `${sel.clause.zh}怎麼樣？`
        };
      }
    }
  },
  {
    id: 'CORE-009',
    patternId: 'PATTERN-009',
    linkedDailyId: 'DAILY-063',
    themeId: 'theme-03',
    themeName: '肯定及否定句',
    order: 9,
    difficulty: 1,
    patternFormula: '[主詞] + tidak + [動詞 / 形容詞]',
    spoken: 'Saya tidak tahu.',
    formal: 'Maaf, saya tidak mengetahui hal tersebut.',
    informal: 'Aku nggak tahu.',
    zh: '我不知道。',
    situation: '否定動作、感受或形容詞狀態（最高頻否定骨架）',
    grammar: 'tidak 專門放在動詞或形容詞前面做否定；口語常用 nggak / enggak / gak，書面與商務務必保留 tidak。',
    usageNote: '切記：否定名詞身分（不是醫生／不是這個）要改用 bukan，不能用 tidak。',
    relatedIds: ['DAILY-063', 'DAILY-010', 'DAILY-084', 'DAILY-130', 'DAILY-285'],
    extensions: [
      { id: 'Saya tidak mengerti.', zh: '我不明白。', tag: '動詞替換' },
      { id: 'Saya tidak suka makanan terlalu pedas.', zh: '我不喜歡太辣的食物。', tag: '喜好否定' },
      { id: 'Hari ini tidak terlalu panas.', zh: '今天不太熱。', tag: '形容詞否定' },
      { id: 'Dia tidak bisa datang besok.', zh: '他明天不能來。', tag: '能力否定' },
      { id: 'Tidak masalah, santai saja.', zh: '沒問題，放輕鬆就好。', tag: '禮貌安撫' },
      { id: 'Aku nggak sempat sarapan tadi.', zh: '我剛才沒空吃早餐。（口語）', tag: '非正式口語' }
    ],
    generator: {
      title: '肯定／否定（tidak）轉換產生器',
      slots: {
        subject: {
          label: '主詞',
          options: [
            { id: 'Saya', informal: 'Aku', zh: '我' },
            { id: 'Kami', informal: 'Kami', zh: '我們' },
            { id: 'Dia', informal: 'Dia', zh: '他／她' },
            { id: 'Mereka', informal: 'Mereka', zh: '他們' }
          ]
        },
        polarity: {
          label: '肯定／否定',
          options: [
            { id: '', informal: '', zh: '' },
            { id: 'tidak ', informal: 'nggak ', zh: '不' },
            { id: 'tidak begitu ', informal: 'nggak terlalu ', zh: '不太' }
          ]
        },
        predicate: {
          label: '動詞／形容詞',
          options: [
            { id: 'tahu', zh: '知道' },
            { id: 'mengerti', informal: 'ngerti', zh: '明白' },
            { id: 'suka kopi pahit', zh: '喜歡苦咖啡' },
            { id: 'makan daging babi', zh: '吃豬肉' },
            { id: 'sibuk hari ini', zh: '今天忙' },
            { id: 'bisa ikut rapat', zh: '能參加會議' }
          ]
        }
      },
      build: (sel, reg) => {
        const s = reg === 'informal' ? sel.subject.informal : sel.subject.id;
        const p = reg === 'informal' ? sel.polarity.informal : sel.polarity.id;
        const v = reg === 'informal' && sel.predicate.informal ? sel.predicate.informal : sel.predicate.id;
        return { id: `${s} ${p}${v}.`, zh: `${sel.subject.zh}${sel.polarity.zh}${sel.predicate.zh}。` };
      }
    }
  },
  {
    id: 'CORE-010',
    patternId: 'PATTERN-010',
    linkedDailyId: 'DAILY-064',
    themeId: 'theme-03',
    themeName: '肯定及否定句',
    order: 10,
    difficulty: 1,
    patternFormula: '[主詞] + bukan + [名詞 / 代名詞 / 指認對象]',
    spoken: 'Bukan yang itu.',
    formal: 'Bukan barang yang itu, melainkan yang ini.',
    informal: 'Bukan yang itu, yang ini.',
    zh: '不是那個。',
    situation: '指正物件、否認職業或身分、更正誤會',
    grammar: 'bukan 用來否定名詞、身分或帶 yang 的名詞片語（如 bukan dokter、bukan milik saya、bukan yang itu）。',
    usageNote: '華語母語者最常誤說 *Dia tidak dokter*，正確必用 Dia bukan dokter.。',
    relatedIds: ['DAILY-064', 'DAILY-065', 'DAILY-079'],
    extensions: [
      { id: 'Saya bukan turis, saya bekerja di sini.', zh: '我不是觀光客，我在這裡工作。', tag: '身分澄清' },
      { id: 'Dia bukan dokter, dia guru.', zh: '他不是醫生，他是老師。', tag: '職業對比' },
      { id: 'Ini bukan tas saya.', zh: '這不是我的包包。', tag: '物品所有權' },
      { id: 'Itu bukan masalah besar.', zh: '那不是什麼大問題。', tag: '安慰語' },
      { id: 'Bukan begitu maksud saya.', zh: '我的意思不是那樣。', tag: '澄清誤會' },
      { id: 'Hari ini bukan hari libur.', zh: '今天不是假日。', tag: '時間名詞' }
    ],
    generator: {
      title: '名詞否定（bukan）與肯定對照產生器',
      slots: {
        subject: {
          label: '主詞',
          options: [
            { id: 'Ini', zh: '這' },
            { id: 'Itu', zh: '那' },
            { id: 'Saya', informal: 'Aku', zh: '我' },
            { id: 'Dia', zh: '他／她' }
          ]
        },
        mode: {
          label: '語態',
          options: [
            { id: 'bukan', zh: '不是' },
            { id: '', zh: '是' }
          ]
        },
        noun: {
          label: '名詞／身分',
          options: [
            { id: 'yang itu', zh: '那一個', forThing: true },
            { id: 'pesanan saya', zh: '我點的餐', forThing: true },
            { id: 'masalah besar', zh: '大問題', forThing: true },
            { id: 'dokter', zh: '醫生', forPerson: true },
            { id: 'orang Indonesia', zh: '印尼人', forPerson: true },
            { id: 'bos saya', zh: '我的老闆', forPerson: true }
          ]
        }
      },
      build: (sel, reg) => {
        const isPersonSubj = sel.subject.id === 'Saya' || sel.subject.id === 'Dia';
        const chosenNoun = isPersonSubj && sel.noun.forThing
          ? { id: 'dokter', zh: '醫生' }
          : (!isPersonSubj && sel.noun.forPerson ? { id: 'pesanan saya', zh: '我點的餐' } : sel.noun);
        const s = reg === 'informal' && sel.subject.informal ? sel.subject.informal : sel.subject.id;
        const mid = sel.mode.id ? ` ${sel.mode.id}` : '';
        return { id: `${s}${mid} ${chosenNoun.id}.`, zh: `${sel.subject.zh}${sel.mode.zh}${chosenNoun.zh}。` };
      }
    }
  },
  {
    id: 'CORE-011',
    patternId: 'PATTERN-011',
    linkedDailyId: 'DAILY-104',
    themeId: 'theme-03',
    themeName: '肯定及否定句',
    order: 11,
    difficulty: 1,
    patternFormula: '[主詞] + sudah / belum / sedang / akan / masih + [動詞]',
    spoken: 'Saya belum makan siang.',
    formal: 'Saya belum makan siang hari ini.',
    informal: 'Aku belum makan siang.',
    zh: '我還沒吃午餐。',
    situation: '表達已經、還沒、正在、將要、仍然——印尼語零動詞變形的時態核心',
    grammar: '印尼語動詞不隨過去／現在／未來變形，只需在動詞前放體貌詞：sudah（已經）、belum（還沒）、sedang（正在）、akan（將要）、masih（還在）。',
    usageNote: '回答 Sudah makan?（吃飯了嗎？）時，還沒吃一律回 Belum，不要回 Tidak。',
    relatedIds: ['DAILY-103', 'DAILY-104', 'DAILY-107', 'DAILY-113', 'DAILY-114', 'DAILY-117', 'DAILY-139'],
    extensions: [
      { id: 'Saya sudah sarapan tadi pagi.', zh: '我今天早上已經吃早餐了。', tag: '已完成 sudah' },
      { id: 'Saya sedang belajar bahasa Indonesia.', zh: '我正在學印尼語。', tag: '進行中 sedang' },
      { id: 'Saya akan menelepon Anda besok.', zh: '我明天會打電話給您。', tag: '將來 akan' },
      { id: 'Saya masih di kantor sekarang.', zh: '我現在還在辦公室。', tag: '持續 masih' },
      { id: 'Apakah Anda sudah pernah ke Bali?', zh: '您曾經去過峇里島嗎？', tag: '經驗 pernah' },
      { id: 'Saya belum pernah mencoba rendang.', zh: '我還沒吃過巴東牛肉。', tag: '未曾 belum pernah' }
    ],
    generator: {
      title: '五大時間體貌引擎產生器',
      slots: {
        subject: {
          label: '主詞',
          options: [
            { id: 'Saya', informal: 'Aku', zh: '我' },
            { id: 'Kita', informal: 'Kita', zh: '我們' },
            { id: 'Dia', informal: 'Dia', zh: '他／她' }
          ]
        },
        aspect: {
          label: '時間體貌',
          options: [
            { id: 'sudah', informal: 'udah', zh: '已經' },
            { id: 'belum', informal: 'belum', zh: '還沒' },
            { id: 'sedang', informal: 'lagi', zh: '正在' },
            { id: 'akan', informal: 'mau', zh: '將要' },
            { id: 'masih', informal: 'masih', zh: '還在' }
          ]
        },
        action: {
          label: '日常動作',
          options: [
            { id: 'makan siang', zh: '吃午餐' },
            { id: 'sarapan', zh: '吃早餐' },
            { id: 'belajar bahasa Indonesia', zh: '學印尼語' },
            { id: 'memesan kamar', informal: 'pesan kamar', zh: '訂房' },
            { id: 'berangkat ke kantor', zh: '出發去公司' },
            { id: 'membayar tagihan', informal: 'bayar tagihan', zh: '結帳' }
          ]
        }
      },
      build: (sel, reg) => {
        const s = reg === 'informal' ? sel.subject.informal : sel.subject.id;
        const a = reg === 'informal' ? sel.aspect.informal : sel.aspect.id;
        const v = reg === 'informal' && sel.action.informal ? sel.action.informal : sel.action.id;
        return { id: `${s} ${a} ${v}.`, zh: `${sel.subject.zh}${sel.aspect.zh}${sel.action.zh}。` };
      }
    }
  },
  {
    id: 'CORE-012',
    patternId: 'PATTERN-012',
    linkedDailyId: 'DAILY-121',
    themeId: 'theme-04',
    themeName: '意願及需求',
    order: 12,
    difficulty: 1,
    patternFormula: '[主詞] + mau / ingin + [動詞 / 餐點 / 行動]',
    spoken: 'Saya mau pesan nasi goreng.',
    formal: 'Saya ingin memesan nasi goreng.',
    informal: 'Aku mau pesan nasi goreng.',
    zh: '我想點炒飯。',
    situation: '點餐、表達想法、提出計畫或個人意願',
    grammar: 'mau 是日常最自然萬用的「想、要」；正式商務或書面改用 ingin 並搭配完整 meN- 動詞（memesan）。',
    usageNote: '在餐廳直接說 Saya mau pesan... 或 Mau satu es teh, ya. 非常自然道地。',
    relatedIds: ['DAILY-121', 'DAILY-124', 'DAILY-132', 'DAILY-143', 'DAILY-157', 'DAILY-192', 'DAILY-218'],
    extensions: [
      { id: 'Saya mau minum es teh tawar.', zh: '我想喝無糖冰茶。', tag: '點飲料' },
      { id: 'Saya ingin belajar memasak masakan Indonesia.', zh: '我想學做印尼菜。', tag: '正式意願' },
      { id: 'Kamu mau makan apa hari ini?', zh: '你今天想吃什麼？', tag: '疑問反問' },
      { id: 'Saya tidak mau terlalu pedas.', zh: '我不想太辣。', tag: '否定意願' },
      { id: 'Kami mau makan di sini.', zh: '我們要在這裡內用。', tag: '內用表達' },
      { id: 'Saya ingin memperpanjang masa inap.', zh: '我想延長住宿期間。', tag: '旅宿應用' }
    ],
    generator: {
      title: '意願與點餐行動產生器',
      slots: {
        subject: {
          label: '主詞',
          options: [
            { id: 'Saya', informal: 'Aku', zh: '我' },
            { id: 'Kami', informal: 'Kami', zh: '我們' },
            { id: 'Dia', informal: 'Dia', zh: '他／她' }
          ]
        },
        desire: {
          label: '意願語態',
          options: [
            { id: 'ingin', informal: 'mau', zh: '想要' },
            { id: 'tidak ingin', informal: 'nggak mau', zh: '不想要' }
          ]
        },
        verbObj: {
          label: '想做的事',
          options: [
            { id: 'memesan nasi goreng', informal: 'pesan nasi goreng', zh: '點炒飯' },
            { id: 'minum kopi tanpa gula', informal: 'minum kopi tanpa gula', zh: '喝無糖咖啡' },
            { id: 'membeli tiket kereta', informal: 'beli tiket kereta', zh: '買火車票' },
            { id: 'beristirahat sebentar', informal: 'istirahat sebentar', zh: '休息一下' },
            { id: 'berlatih berbicara', informal: 'latihan ngomong', zh: '練習口說' },
            { id: 'mencoba sate ayam', informal: 'coba sate ayam', zh: '試試雞肉沙嗲' }
          ]
        }
      },
      build: (sel, reg) => {
        const s = reg === 'informal' ? sel.subject.informal : sel.subject.id;
        const d = reg === 'informal' ? sel.desire.informal : sel.desire.id;
        const v = reg === 'informal' ? sel.verbObj.informal : sel.verbObj.id;
        return { id: `${s} ${d} ${v}.`, zh: `${sel.subject.zh}${sel.desire.zh}${sel.verbObj.zh}。` };
      }
    }
  },
  {
    id: 'CORE-013',
    patternId: 'PATTERN-013',
    linkedDailyId: 'DAILY-155',
    themeId: 'theme-04',
    themeName: '意願及需求',
    order: 13,
    difficulty: 2,
    patternFormula: '[主詞] + perlu / butuh / harus + [名詞 / 動詞]',
    spoken: 'Saya perlu satu kantong.',
    formal: 'Saya memerlukan satu kantong belanja.',
    informal: 'Aku butuh satu kantong.',
    zh: '我需要一個袋子。',
    situation: '表達實際需求（perlu/butuh）或必須做的事（harus）',
    grammar: 'perlu（需要）通用於正式與日常；正式商務常用 memerlukan；harus 表示「必須、不得不」。',
    usageNote: '表示「不用了／不必」常用 Tidak perlu 或日常口語 Tidak usah / Nggak usah。',
    relatedIds: ['DAILY-155', 'DAILY-211', 'DAILY-226', 'DAILY-237', 'DAILY-255', 'DAILY-262', 'DAILY-298'],
    extensions: [
      { id: 'Saya perlu bantuan sekarang.', zh: '我現在需要幫忙。', tag: '緊急需求' },
      { id: 'Saya perlu waktu untuk memikirkannya.', zh: '我需要時間想想這件事。', tag: '商務緩衝' },
      { id: 'Saya harus pulang dulu.', zh: '我得先回去了。', tag: '義務必須' },
      { id: 'Kita perlu menyepakati harga dulu.', zh: '我們需要先談妥價格。', tag: '商務協商' },
      { id: 'Tidak perlu repot, terima kasih.', zh: '不用麻煩了，謝謝。', tag: '禮貌婉拒' },
      { id: 'Jam berapa saya harus check-out?', zh: '我幾點必須退房？', tag: '疑問結合' }
    ],
    generator: {
      title: '需求與必須（perlu / harus）產生器',
      slots: {
        subject: {
          label: '主詞',
          options: [
            { id: 'Saya', informal: 'Aku', zh: '我' },
            { id: 'Kita', informal: 'Kita', zh: '我們（含對方）' },
            { id: 'Kami', informal: 'Kami', zh: '我們（不含對方）' }
          ]
        },
        modal: {
          label: '需求強度',
          options: [
            { id: 'perlu', informal: 'butuh', zh: '需要' },
            { id: 'tidak perlu', informal: 'nggak usah', zh: '不需要' },
            { id: 'harus', informal: 'harus', zh: '必須' }
          ]
        },
        target: {
          label: '對象／動作',
          options: [
            { id: 'satu kantong', zh: '一個袋子', isNoun: true },
            { id: 'bantuan sekarang', zh: '現在的協助', isNoun: true },
            { id: 'waktu sebentar', zh: '一點時間', isNoun: true },
            { id: 'berangkat sekarang', zh: '現在出發', isVerb: true },
            { id: 'konfirmasi hari ini', zh: '今天確認', isVerb: true },
            { id: 'istirahat cukup', zh: '充分休息', isVerb: true }
          ]
        }
      },
      build: (sel, reg) => {
        const s = reg === 'informal' ? sel.subject.informal : sel.subject.id;
        let m = reg === 'informal' ? sel.modal.informal : sel.modal.id;
        let t = sel.target;
        if (sel.modal.id === 'harus' && t.isNoun) {
          t = { id: 'berangkat sekarang', zh: '現在出發' };
        }
        return { id: `${s} ${m} ${t.id}.`, zh: `${sel.subject.zh}${sel.modal.zh}${t.zh}。` };
      }
    }
  },
  {
    id: 'CORE-014',
    patternId: 'PATTERN-014',
    linkedDailyId: 'DAILY-162',
    themeId: 'theme-04',
    themeName: '意願及需求',
    order: 14,
    difficulty: 1,
    patternFormula: '[主詞] + mau (pergi) ke + [目的地]',
    spoken: 'Saya mau ke bandara.',
    formal: 'Saya ingin pergi ke bandara.',
    informal: 'Aku mau ke bandara.',
    zh: '我想去機場。',
    situation: '搭計程車、叫 Gojek/Grab、告訴朋友目的地',
    grammar: 'ke 表示「前往某地」的方向介詞；日常口語在 mau ke 後面常直接省略動詞 pergi。',
    usageNote: '搭配 turun di sini（在這裡下車）與 tolong antar saya ke...（請載我到……），即可應付 80% 印尼搭車情境。',
    relatedIds: ['DAILY-162', 'DAILY-163', 'DAILY-166', 'DAILY-169', 'DAILY-171', 'DAILY-290'],
    extensions: [
      { id: 'Saya mau ke stasiun kereta.', zh: '我想去火車站。', tag: '交通地點' },
      { id: 'Tolong antar saya ke hotel ini.', zh: '請載我到這家飯店。', tag: '搭車指示' },
      { id: 'Kita mau pergi ke pantai besok.', zh: '我們明天要去海邊。', tag: '出遊計畫' },
      { id: 'Kamu mau ke mana?', zh: '你要去哪裡？', tag: '日常招呼' },
      { id: 'Saya baru pulang dari kantor.', zh: '我剛從辦公室回來。', tag: '反向介詞 dari' },
      { id: 'Mau mampir ke rumah saya?', zh: '要順路來我家坐坐嗎？', tag: '社交邀約' }
    ],
    generator: {
      title: '目的地與移動方向產生器',
      slots: {
        subject: {
          label: '主詞',
          options: [
            { id: 'Saya', informal: 'Aku', zh: '我' },
            { id: 'Kita', informal: 'Kita', zh: '我們' },
            { id: 'Kami', informal: 'Kami', zh: '我們' }
          ]
        },
        move: {
          label: '移動動詞',
          options: [
            { id: 'ingin pergi ke', informal: 'mau ke', zh: '想去' },
            { id: 'sedang menuju ke', informal: 'lagi jalan ke', zh: '正前往' },
            { id: 'akan berangkat ke', informal: 'mau berangkat ke', zh: '要出發去' }
          ]
        },
        dest: {
          label: '目的地',
          options: [
            { id: 'bandara', zh: '機場' },
            { id: 'stasiun terdekat', zh: '最近的車站' },
            { id: 'hotel ini', zh: '這家飯店' },
            { id: 'pusat kota', zh: '市中心' },
            { id: 'rumah sakit', zh: '醫院' },
            { id: 'kedai kopi', zh: '咖啡店' }
          ]
        },
        time: {
          label: '時間',
          options: [
            { id: ' sekarang', zh: '現在' },
            { id: ' nanti sore', zh: '今天傍晚' },
            { id: ' besok pagi', zh: '明天早上' },
            { id: '', zh: '' }
          ]
        }
      },
      build: (sel, reg) => ({
        id: `${reg === 'informal' ? sel.subject.informal : sel.subject.id} ${reg === 'informal' ? sel.move.informal : sel.move.id} ${sel.dest.id}${sel.time.id}.`,
        zh: `${sel.subject.zh}${sel.time.zh}${sel.move.zh}${sel.dest.zh}。`
      })
    }
  },
  {
    id: 'CORE-015',
    patternId: 'PATTERN-015',
    linkedDailyId: 'DAILY-122',
    themeId: 'theme-04',
    themeName: '意願及需求',
    order: 15,
    difficulty: 1,
    patternFormula: '(Apakah) Ada + [人／物／空位／服務]?',
    spoken: 'Ada meja untuk dua orang?',
    formal: 'Apakah tersedia meja untuk dua orang?',
    informal: 'Ada meja buat berdua?',
    zh: '有兩人座嗎？',
    situation: '餐廳候位、商店問尺寸庫存、飯店問空房或設施',
    grammar: 'ada 放在句首加上揚語調就是最自然的「有……嗎？」；正式可用 Apakah ada 或 tersedia。',
    usageNote: '回答「有」說 Ada，「沒有」說 Tidak ada（口語 Nggak ada / Kosong）。',
    relatedIds: ['DAILY-122', 'DAILY-070', 'DAILY-145', 'DAILY-151', 'DAILY-158', 'DAILY-194', 'DAILY-198'],
    extensions: [
      { id: 'Ada ukuran yang lebih besar?', zh: '有大一點的尺寸嗎？', tag: '購物尺寸' },
      { id: 'Ada stok warna hitam?', zh: '黑色有現貨嗎？', tag: '庫存查詢' },
      { id: 'Ada kamar yang lebih tenang?', zh: '有比較安靜的房間嗎？', tag: '飯店住宿' },
      { id: 'Ada uang kembalian?', zh: '有零錢可以找嗎？', tag: '付款找零' },
      { id: 'Apakah ada biaya tambahan?', zh: '有額外費用嗎？', tag: '正式確認' },
      { id: 'Ada yang lain?', zh: '還有別的嗎？', tag: '通用追問' }
    ],
    generator: {
      title: '詢問有無（Ada）情境產生器',
      slots: {
        opener: {
          label: '問法',
          options: [
            { id: 'Apakah ada', informal: 'Ada', zh: '請問有' },
            { id: 'Maaf, ada', informal: 'Kak, ada', zh: '不好意思，有' }
          ]
        },
        item: {
          label: '詢問項目',
          options: [
            { id: 'meja untuk dua orang', informal: 'meja buat berdua', zh: '兩人座' },
            { id: 'ukuran yang lebih besar', informal: 'ukuran lebih besar', zh: '更大的尺寸' },
            { id: 'menu vegetarian', informal: 'menu vegetarian', zh: '素食餐點' },
            { id: 'Wi-Fi gratis di sini', informal: 'Wi-Fi gratis di sini', zh: '這裡的免費 Wi-Fi' },
            { id: 'kamar kosong malam ini', informal: 'kamar kosong malam ini', zh: '今晚的空房' },
            { id: 'apotek dekat sini', informal: 'apotek dekat sini', zh: '附近的藥局' }
          ]
        }
      },
      build: (sel, reg) => ({
        id: `${reg === 'informal' ? sel.opener.informal : sel.opener.id} ${reg === 'informal' ? sel.item.informal : sel.item.id}?`,
        zh: `${sel.opener.zh}${sel.item.zh}嗎？`
      })
    }
  },
  {
    id: 'CORE-016',
    patternId: 'PATTERN-016',
    linkedDailyId: 'DAILY-082',
    themeId: 'theme-05',
    themeName: '喜好及能力',
    order: 16,
    difficulty: 1,
    patternFormula: '[主詞] + (lebih / paling) suka + [事物 / 動詞]',
    spoken: 'Saya suka membaca novel.',
    formal: 'Saya gemar membaca novel di waktu luang.',
    informal: 'Aku suka baca novel.',
    zh: '我喜歡讀小說。',
    situation: '聊興趣嗜好、點餐表達偏好、交朋友打開話題',
    grammar: 'suka 可直接接名詞或動詞不需介詞；加 lebih... daripada... 表「比較喜歡……勝過……」；加 paling 表「最喜歡」。',
    usageNote: '想委婉說不太喜歡時，用 tidak begitu suka（不太喜歡），比直接說 tidak suka 更溫和。',
    relatedIds: ['DAILY-081', 'DAILY-082', 'DAILY-083', 'DAILY-084', 'DAILY-092', 'DAILY-100'],
    extensions: [
      { id: 'Kamu suka makan apa?', zh: '你喜歡吃什麼？', tag: '疑問反問' },
      { id: 'Saya lebih suka teh daripada kopi.', zh: '比起咖啡我更喜歡茶。', tag: '比較句型' },
      { id: 'Saya paling suka pantai.', zh: '我最喜歡海邊。', tag: '最高級 paling' },
      { id: 'Saya tidak begitu suka tempat ramai.', zh: '我不太喜歡人多的地方。', tag: '委婉否定' },
      { id: 'Saya senang mendengarkan musik.', zh: '我很喜歡聽音樂。', tag: '同義詞替換' },
      { id: 'Makanan apa yang paling kamu suka?', zh: '你最喜歡什麼食物？', tag: '社交聊天' }
    ],
    generator: {
      title: '喜好與程度表達產生器',
      slots: {
        subject: {
          label: '主詞',
          options: [
            { id: 'Saya', informal: 'Aku', zh: '我' },
            { id: 'Dia', informal: 'Dia', zh: '他／她' },
            { id: 'Kami', informal: 'Kami', zh: '我們' }
          ]
        },
        degree: {
          label: '喜好程度',
          options: [
            { id: 'suka', informal: 'suka', zh: '喜歡' },
            { id: 'sangat suka', informal: 'suka banget', zh: '非常喜歡' },
            { id: 'paling suka', informal: 'paling suka', zh: '最喜歡' },
            { id: 'tidak begitu suka', informal: 'nggak terlalu suka', zh: '不太喜歡' }
          ]
        },
        hobby: {
          label: '興趣／事物',
          options: [
            { id: 'membaca novel', informal: 'baca novel', zh: '讀小說' },
            { id: 'minum kopi susu', informal: 'minum kopi susu', zh: '喝拿鐵／奶咖啡' },
            { id: 'berenang di pantai', informal: 'renang di pantai', zh: '在海邊游泳' },
            { id: 'memasak makanan pedas', informal: 'masak makanan pedas', zh: '煮辣的料理' },
            { id: 'jalan-jalan ke kota baru', informal: 'jalan-jalan ke kota baru', zh: '去新城市逛逛' },
            { id: 'menonton film', informal: 'nonton film', zh: '看電影' }
          ]
        }
      },
      build: (sel, reg) => ({
        id: `${reg === 'informal' ? sel.subject.informal : sel.subject.id} ${reg === 'informal' ? sel.degree.informal : sel.degree.id} ${reg === 'informal' ? sel.hobby.informal : sel.hobby.id}.`,
        zh: `${sel.subject.zh}${sel.degree.zh}${sel.hobby.zh}。`
      })
    }
  },
  {
    id: 'CORE-017',
    patternId: 'PATTERN-017',
    linkedDailyId: 'DAILY-047',
    themeId: 'theme-05',
    themeName: '喜好及能力',
    order: 17,
    difficulty: 1,
    patternFormula: '[主詞] + (tidak) bisa + [能力 / 動詞]',
    spoken: 'Saya bisa sedikit bahasa Indonesia.',
    formal: 'Saya dapat berbahasa Indonesia sedikit.',
    informal: 'Aku bisa sedikit bahasa Indonesia.',
    zh: '我會一點印尼語。',
    situation: '說明語言能力、技能、或婉拒無法出席',
    grammar: 'bisa 表示「能夠／會」或「可以」；正式書面常用 dapat。後面接語言時口語常可省略 berbicara（說）。',
    usageNote: '問對方能力用 Kamu bisa...?；婉拒邀約用 Maaf, saya tidak bisa ikut.。',
    relatedIds: ['DAILY-047', 'DAILY-085', 'DAILY-213', 'DAILY-253', 'DAILY-285'],
    extensions: [
      { id: 'Apakah Anda bisa berbahasa Inggris?', zh: '您會說英文嗎？', tag: '語言提問' },
      { id: 'Kamu bisa main gitar?', zh: '你會彈吉他嗎？', tag: '技能聊興趣' },
      { id: 'Saya bisa mengurusnya sendiri.', zh: '我可以自己處理。', tag: '獨立處理' },
      { id: 'Maaf, saya tidak bisa ikut hari ini.', zh: '抱歉，我今天沒辦法參加。', tag: '婉拒邀約' },
      { id: 'Saya yakin kita bisa.', zh: '我相信我們做得到。', tag: '鼓勵表達' },
      { id: 'Kapan kita bisa bertemu lagi?', zh: '我們什麼時候能再見面？', tag: '疑問結合' }
    ],
    generator: {
      title: '能力與可能性（bisa）產生器',
      slots: {
        subject: {
          label: '主詞',
          options: [
            { id: 'Saya', informal: 'Aku', zh: '我' },
            { id: 'Kita', informal: 'Kita', zh: '我們' },
            { id: 'Dia', informal: 'Dia', zh: '他／她' }
          ]
        },
        ability: {
          label: '能力語態',
          options: [
            { id: 'bisa', informal: 'bisa', zh: '可以／會' },
            { id: 'tidak bisa', informal: 'nggak bisa', zh: '沒辦法／不會' },
            { id: 'belum bisa', informal: 'belum bisa', zh: '還不會／暫時無法' }
          ]
        },
        skill: {
          label: '能力項目',
          options: [
            { id: 'berbahasa Indonesia sedikit', informal: 'bahasa Indonesia sedikit', zh: '說一點印尼語' },
            { id: 'datang tepat waktu', informal: 'datang tepat waktu', zh: '準時到達' },
            { id: 'memasak nasi goreng', informal: 'masak nasi goreng', zh: '炒飯' },
            { id: 'mengendarai motor', informal: 'naik motor', zh: '騎機車' },
            { id: 'ikut acara besok', informal: 'ikut acara besok', zh: '參加明天的活動' }
          ]
        }
      },
      build: (sel, reg) => ({
        id: `${reg === 'informal' ? sel.subject.informal : sel.subject.id} ${reg === 'informal' ? sel.ability.informal : sel.ability.id} ${reg === 'informal' ? sel.skill.informal : sel.skill.id}.`,
        zh: `${sel.subject.zh}${sel.ability.zh}${sel.skill.zh}。`
      })
    }
  },
  {
    id: 'CORE-018',
    patternId: 'PATTERN-018',
    linkedDailyId: 'DAILY-244',
    themeId: 'theme-05',
    themeName: '喜好及能力',
    order: 18,
    difficulty: 2,
    patternFormula: 'Menurut saya, ... / Saya merasa + [情緒／評價]',
    spoken: 'Menurut saya, ini ide bagus.',
    formal: 'Menurut pendapat saya, ini merupakan gagasan yang baik.',
    informal: 'Menurutku ini ide bagus banget.',
    zh: '我覺得這是個好主意。',
    situation: '表達個人看法、評價餐廳或提案、分享情緒感受',
    grammar: 'menurut saya（依我看）放句首引出觀點；merasa（覺得、感到）接情緒或身體狀態（lelah, senang, nyaman）。',
    usageNote: '想禮貌表達不同意時，用 Saya kurang setuju（我不太同意），比直接說 tidak setuju 更得體。',
    relatedIds: ['DAILY-241', 'DAILY-243', 'DAILY-244', 'DAILY-245', 'DAILY-258', 'DAILY-260'],
    extensions: [
      { id: 'Menurut saya, makanan di sini enak sekali.', zh: '我覺得這裡的菜非常好吃。', tag: '美食評價' },
      { id: 'Menurut kamu gimana?', zh: '你覺得怎麼樣？（口語）', tag: '反問意見' },
      { id: 'Saya kurang setuju dengan rencana itu.', zh: '我不太同意那個計畫。', tag: '委婉反對' },
      { id: 'Saya setuju dengan pendapat Anda.', zh: '我同意您的看法。', tag: '表達贊同' },
      { id: 'Hari ini saya merasa sangat lelah.', zh: '今天我覺得非常累。', tag: '情緒感受' },
      { id: 'Bagi saya, ini cukup penting.', zh: '對我來說，這相當重要。', tag: '立場強調' }
    ],
    generator: {
      title: '觀點與感受表達產生器',
      slots: {
        opener: {
          label: '起手語塊',
          options: [
            { id: 'Menurut saya,', informal: 'Menurutku,', zh: '我覺得，' },
            { id: 'Bagi saya,', informal: 'Buat aku,', zh: '對我來說，' },
            { id: 'Saya rasa,', informal: 'Kayaknya,', zh: '我感覺，' }
          ]
        },
        topic: {
          label: '討論對象',
          options: [
            { id: 'ide ini', zh: '這個點子' },
            { id: 'makanan ini', zh: '這道菜' },
            { id: 'harganya', zh: '這個價格' },
            { id: 'jadwal ini', zh: '這個行程' },
            { id: 'tempat ini', zh: '這個地方' }
          ]
        },
        evalAdj: {
          label: '評價',
          options: [
            { id: 'sangat bagus', informal: 'bagus banget', zh: '非常好' },
            { id: 'cukup menarik', informal: 'lumayan menarik', zh: '蠻有趣的' },
            { id: 'terlalu mahal', informal: 'kemahalan', zh: '太貴了' },
            { id: 'sangat nyaman', informal: 'nyaman banget', zh: '非常舒適' },
            { id: 'kurang cocok', informal: 'kurang cocok', zh: '不太適合' }
          ]
        }
      },
      build: (sel, reg) => ({
        id: `${reg === 'informal' ? sel.opener.informal : sel.opener.id} ${sel.topic.id} ${reg === 'informal' ? sel.evalAdj.informal : sel.evalAdj.id}.`,
        zh: `${sel.opener.zh}${sel.topic.zh}${sel.evalAdj.zh}。`
      })
    }
  },
  {
    id: 'CORE-019',
    patternId: 'PATTERN-019',
    linkedDailyId: 'DAILY-101',
    themeId: 'theme-06',
    themeName: '時間及地點',
    order: 19,
    difficulty: 1,
    patternFormula: 'Jam berapa + [事件]? / ... jam [點鐘]',
    spoken: 'Sekarang jam berapa?',
    formal: 'Pukul berapa sekarang?',
    informal: 'Sekarang jam berapa ya?',
    zh: '現在幾點？',
    situation: '問現在時間、營業時間、末班車、約會與退房時間',
    grammar: '日常用 jam + 數字（jam tujuh＝七點），正式用 pukul；特別注意半點 setengah delapan＝7:30（朝向 8 點的一半）。',
    usageNote: '分清時刻（jam dua＝兩點）與時長（dua jam＝兩小時），位置顛倒意思就完全不同。',
    relatedIds: ['DAILY-101', 'DAILY-102', 'DAILY-105', 'DAILY-110', 'DAILY-116', 'DAILY-140', 'DAILY-178', 'DAILY-189'],
    extensions: [
      { id: 'Toko buka jam setengah delapan.', zh: '店七點半開門。', tag: '半點陷阱' },
      { id: 'Warung ini tutup jam berapa?', zh: '這家小吃店幾點打烊？', tag: '營業時間' },
      { id: 'Saya bangun jam enam pagi.', zh: '我早上六點起床。', tag: '日常作息' },
      { id: 'Kereta terakhir berangkat jam berapa?', zh: '末班車幾點發車？', tag: '交通時刻' },
      { id: 'Kita bertemu jam dua siang, ya.', zh: '我們下午兩點見喔。', tag: '約定時間' },
      { id: 'Mohon konfirmasi sebelum pukul tiga.', zh: '請在三點前確認。', tag: '正式商務' }
    ],
    generator: {
      title: '時間與營業時刻產生器',
      slots: {
        event: {
          label: '事件',
          options: [
            { id: 'Toko ini buka', zh: '這家店開門' },
            { id: 'Restoran ini tutup', zh: '這家餐廳打烊' },
            { id: 'Rapat kita mulai', zh: '我們會議開始' },
            { id: 'Kereta berangkat', zh: '火車出發' },
            { id: 'Saya pulang', informal: 'Aku pulang', zh: '我回家' }
          ]
        },
        time: {
          label: '時間點',
          options: [
            { id: 'pukul tujuh pagi', informal: 'jam tujuh pagi', zh: '早上七點' },
            { id: 'pukul setengah delapan', informal: 'jam setengah delapan', zh: '七點半' },
            { id: 'pukul dua siang', informal: 'jam dua siang', zh: '下午兩點' },
            { id: 'pukul enam sore', informal: 'jam enam sore', zh: '傍晚六點' },
            { id: 'pukul sembilan malam', informal: 'jam sembilan malam', zh: '晚上九點' },
            { id: 'jam berapa', informal: 'jam berapa', zh: '幾點（疑問）', isQ: true }
          ]
        }
      },
      build: (sel, reg) => {
        const ev = reg === 'informal' && sel.event.informal ? sel.event.informal : sel.event.id;
        const tm = reg === 'informal' ? sel.time.informal : sel.time.id;
        return {
          id: `${ev} ${tm}${sel.time.isQ ? '?' : '.'}`,
          zh: sel.time.isQ ? `${sel.event.zh}是幾點？` : `${sel.event.zh}在${sel.time.zh}。`
        };
      }
    }
  },
  {
    id: 'CORE-020',
    patternId: 'PATTERN-020',
    linkedDailyId: 'DAILY-161',
    themeId: 'theme-06',
    themeName: '時間及地點',
    order: 20,
    difficulty: 1,
    patternFormula: 'Di mana + [地點]? / Di [方位] + [地標]',
    spoken: 'Di mana stasiun terdekat?',
    formal: 'Permisi, di manakah lokasi stasiun terdekat?',
    informal: 'Stasiun terdekat di mana ya?',
    zh: '最近的車站在哪裡？',
    situation: '問路、找車站、找廁所、找醫院藥局或約碰面地點',
    grammar: '介詞 di（在）與後面名詞必須分寫（di mana, di depan, di dekat）；ter- 加形容詞表最高級（terdekat＝最近的）。',
    usageNote: '搭配四個必學方位詞：di depan（前面）、di belakang（後面）、di sebelah（旁邊）、di dekat（附近）。',
    relatedIds: ['DAILY-161', 'DAILY-164', 'DAILY-165', 'DAILY-170', 'DAILY-187', 'DAILY-263', 'DAILY-279', 'DAILY-284'],
    extensions: [
      { id: 'Di mana toiletnya?', zh: '洗手間在哪裡？', tag: '必備生存' },
      { id: 'Di mana rumah sakit terdekat?', zh: '最近的醫院在哪裡？', tag: '緊急地點' },
      { id: 'Di mana pintu daruratnya?', zh: '緊急出口在哪裡？', tag: '安全必備' },
      { id: 'Saya menunggu di depan pintu masuk.', zh: '我在入口前面等。', tag: '約見方位' },
      { id: 'Kita ketemu di mana?', zh: '我們在哪裡碰面？', tag: '社交約會' },
      { id: 'Di mana saya bisa menukar uang?', zh: '我在哪裡可以換錢？', tag: '旅遊實用' }
    ],
    generator: {
      title: '問路與地點定位產生器',
      slots: {
        place: {
          label: '尋找地點',
          options: [
            { id: 'stasiun terdekat', zh: '最近的車站' },
            { id: 'halte bus', zh: '公車站' },
            { id: 'toiletnya', zh: '洗手間' },
            { id: 'rumah sakit terdekat', zh: '最近的醫院' },
            { id: 'ATM terdekat', zh: '最近的提款機' },
            { id: 'apotek terdekat', zh: '最近的藥局' },
            { id: 'pintu keluar', zh: '出口' }
          ]
        },
        style: {
          label: '句型風格',
          options: [
            { id: 'Di mana', informal: 'Di mana ya', zh: '在哪裡' },
            { id: 'Permisi, di mana', informal: 'Permisi Kak, di mana', zh: '不好意思，請問在哪裡' }
          ]
        }
      },
      build: (sel, reg) => ({
        id: `${reg === 'informal' ? sel.style.informal : sel.style.id} ${sel.place.id}?`,
        zh: `${sel.style.zh.includes('不好意思') ? '不好意思，請問' : ''}${sel.place.zh}在哪裡？`
      })
    }
  },
  {
    id: 'CORE-021',
    patternId: 'PATTERN-021',
    linkedDailyId: 'DAILY-069',
    themeId: 'theme-06',
    themeName: '時間及地點',
    order: 21,
    difficulty: 2,
    patternFormula: 'Kapan + [主詞] + [動作]? / [動作] + [時間詞]',
    spoken: 'Kapan kita mulai?',
    formal: 'Kapankah kita akan memulai rapat ini?',
    informal: 'Kapan nih kita mulai?',
    zh: '我們什麼時候開始？',
    situation: '確認行程、開會時間、出發日、截止日與下次見面',
    grammar: 'kapan 專門問「何時（日期／時機）」，放句首最自然；kita 包含聽者，kami 不包含聽者。',
    usageNote: '記住 4 個高頻時間詞：hari ini（今天）、besok（明天）、kemarin（昨天）、minggu depan（下週）。',
    relatedIds: ['DAILY-069', 'DAILY-108', 'DAILY-109', 'DAILY-120', 'DAILY-225', 'DAILY-292'],
    extensions: [
      { id: 'Kapan kita bisa bertemu lagi?', zh: '我們什麼時候能再見面？', tag: '社交延伸' },
      { id: 'Kapan kamu berangkat ke Bali?', zh: '你什麼時候出發去峇里島？', tag: '旅遊行程' },
      { id: 'Kapan batas pengirimannya?', zh: '最晚什麼時候要寄出？', tag: '商務截止日' },
      { id: 'Besok saya libur.', zh: '我明天休假。', tag: '回答時間' },
      { id: 'Kita bertemu minggu depan.', zh: '我們下週見。', tag: '下週約定' },
      { id: 'Saya berangkat lima menit lagi.', zh: '我再五分鐘出發。', tag: '倒數時間' }
    ],
    generator: {
      title: '何時與排程（Kapan）產生器',
      slots: {
        subject: {
          label: '主詞',
          options: [
            { id: 'kita', zh: '我們' },
            { id: 'Anda', informal: 'kamu', zh: '你' },
            { id: 'acara ini', zh: '這個活動' },
            { id: 'pesanan saya', informal: 'pesananku', zh: '我的訂單' }
          ]
        },
        action: {
          label: '動作',
          options: [
            { id: 'mulai', zh: '開始' },
            { id: 'berangkat', zh: '出發' },
            { id: 'bertemu lagi', informal: 'ketemu lagi', zh: '再見面' },
            { id: 'sampai', zh: '到達' },
            { id: 'selesai', zh: '結束' }
          ]
        }
      },
      build: (sel, reg) => {
        const s = reg === 'informal' && sel.subject.informal ? sel.subject.informal : sel.subject.id;
        const a = reg === 'informal' && sel.action.informal ? sel.action.informal : sel.action.id;
        return { id: `Kapan ${s} ${a}?`, zh: `${sel.subject.zh}什麼時候${sel.action.zh}？` };
      }
    }
  },
  {
    id: 'CORE-022',
    patternId: 'PATTERN-022',
    linkedDailyId: 'DAILY-201',
    themeId: 'theme-07',
    themeName: '請求及協助',
    order: 22,
    difficulty: 1,
    patternFormula: 'Bisa(kah) + [動作] + [對象]?',
    spoken: 'Bisa bantu saya sebentar?',
    formal: 'Bisakah Anda membantu saya sebentar?',
    informal: 'Bisa bantuin aku bentar nggak?',
    zh: '能幫我一下嗎？',
    situation: '禮貌請人幫忙、請對方確認、詢問能否調整做法',
    grammar: 'bisa 放句首構成客氣的請求問句；加 -kah（Bisakah Anda...）提升為商務正式語氣。',
    usageNote: '日常在句尾加一下 sebentar（一下下）能讓請求聽起來柔和不唐突。',
    relatedIds: ['DAILY-201', 'DAILY-044', 'DAILY-057', 'DAILY-131', 'DAILY-205', 'DAILY-212', 'DAILY-216', 'DAILY-220'],
    extensions: [
      { id: 'Bisa kirim lokasinya?', zh: '可以傳位置給我嗎？', tag: '數位聯絡' },
      { id: 'Bisa tunjukkan caranya?', zh: '可以示範給我怎麼做嗎？', tag: '請求指導' },
      { id: 'Bisa berhenti di depan minimarket itu?', zh: '可以在那家便利店前面停嗎？', tag: '搭車請求' },
      { id: 'Bisa rekomendasikan tempat makan dekat sini?', zh: '可以推薦附近好吃的地方嗎？', tag: '旅遊詢問' },
      { id: 'Bisa kita tunda sampai Jumat?', zh: '我們可以延到星期五嗎？', tag: '商務協調' },
      { id: 'Bisa saya bantu?', zh: '需要我幫忙嗎？（主動提供）', tag: '角色互換' }
    ],
    generator: {
      title: '委婉請求（Bisa）產生器',
      slots: {
        opener: {
          label: '禮貌程度',
          options: [
            { id: 'Bisakah Anda', informal: 'Bisa', zh: '請問可以' },
            { id: 'Maaf, apakah Anda bisa', informal: 'Maaf Kak, bisa', zh: '不好意思，可以' }
          ]
        },
        action: {
          label: '請求動作',
          options: [
            { id: 'membantu saya sebentar', informal: 'bantu saya sebentar', zh: '幫我一下' },
            { id: 'berbicara lebih pelan', informal: 'bicara lebih pelan', zh: '說慢一點' },
            { id: 'mengirim lokasinya', informal: 'kirim lokasinya', zh: '傳位置給我' },
            { id: 'menunjukkan caranya', informal: 'tunjukkan caranya', zh: '示範怎麼做' },
            { id: 'mengambil foto kami', informal: 'fotoin kami', zh: '幫我們拍張照' },
            { id: 'merekomendasikan menu favorit', informal: 'rekomendasiin menu favorit', zh: '推薦招牌菜' }
          ]
        }
      },
      build: (sel, reg) => ({
        id: `${reg === 'informal' ? sel.opener.informal : sel.opener.id} ${reg === 'informal' ? sel.action.informal : sel.action.id}?`,
        zh: `${sel.opener.zh}${sel.action.zh}嗎？`
      })
    }
  },
  {
    id: 'CORE-023',
    patternId: 'PATTERN-023',
    linkedDailyId: 'DAILY-042',
    themeId: 'theme-07',
    themeName: '請求及協助',
    order: 23,
    difficulty: 1,
    patternFormula: 'Tolong + [字根動詞 / -kan / -i] (+ 對象)',
    spoken: 'Tolong ulangi sekali lagi.',
    formal: 'Mohon diulangi sekali lagi.',
    informal: 'Tolong ulangi lagi ya.',
    zh: '請再說一遍。',
    situation: '拜託別人做事、打包、載去某地、查看文件或緊急呼救',
    grammar: 'tolong 放動詞前表「請幫忙……」；在服務或商務場合，用 mohon 更正式客氣。後面常接字根或 -kan/-i 祈使形。',
    usageNote: '分清 tolong（請幫我做）與 silakan（請您自便，如請進、請坐），兩者方向相反！',
    relatedIds: ['DAILY-042', 'DAILY-050', 'DAILY-119', 'DAILY-133', 'DAILY-152', 'DAILY-169', 'DAILY-202', 'DAILY-204', 'DAILY-261', 'DAILY-276'],
    extensions: [
      { id: 'Tolong tuliskan di sini.', zh: '請寫在這裡。', tag: '學習溝通' },
      { id: 'Tolong bungkus yang ini.', zh: '這份請幫我打包。', tag: '餐廳外帶' },
      { id: 'Tolong beri saya struknya.', zh: '請給我收據。', tag: '購物結帳' },
      { id: 'Tolong tunggu sebentar di sini.', zh: '請在這裡稍等一下。', tag: '日常拜託' },
      { id: 'Tolong periksa lampirannya.', zh: '請檢查附件。', tag: '商務郵件' },
      { id: 'Tolong panggil ambulans!', zh: '請叫救護車！', tag: '緊急求助' }
    ],
    generator: {
      title: '禮貌拜託（Tolong / Mohon）產生器',
      slots: {
        polite: {
          label: '禮貌開頭',
          options: [
            { id: 'Tolong', informal: 'Tolong', zh: '請幫忙' },
            { id: 'Mohon', informal: 'Tolong', zh: '懇請' }
          ]
        },
        action: {
          label: '動作內容',
          options: [
            { id: 'ulangi sekali lagi', zh: '再說一次' },
            { id: 'tuliskan alamatnya di sini', zh: '把地址寫在這裡' },
            { id: 'bungkus makanan ini', zh: '打包這份餐點' },
            { id: 'tunggu sebentar', zh: '稍等一下' },
            { id: 'periksa dokumen ini', zh: '檢查這份文件' },
            { id: 'hubungi saya nanti', zh: '稍後聯絡我' }
          ]
        },
        softener: {
          label: '語氣緩和',
          options: [
            { id: '.', informal: ', ya.', zh: '。' },
            { id: ', terima kasih.', informal: ', makasih ya.', zh: '，謝謝。' }
          ]
        }
      },
      build: (sel, reg) => ({
        id: `${reg === 'informal' ? sel.polite.informal : sel.polite.id} ${sel.action.id}${reg === 'informal' ? sel.softener.informal : sel.softener.id}`,
        zh: `${sel.polite.zh}${sel.action.zh}${sel.softener.zh}`
      })
    }
  },
  {
    id: 'CORE-024',
    patternId: 'PATTERN-024',
    linkedDailyId: 'DAILY-123',
    themeId: 'theme-07',
    themeName: '請求及協助',
    order: 24,
    difficulty: 1,
    patternFormula: 'Boleh (saya) + [動詞 / 請求]?',
    spoken: 'Boleh lihat menunya?',
    formal: 'Apakah saya boleh melihat menunya?',
    informal: 'Boleh lihat menunya, Kak?',
    zh: '可以看一下菜單嗎？',
    situation: '禮貌徵求許可：看菜單、結帳、試穿、借東西、借過或合照',
    grammar: 'boleh 表示「獲得許可（可以嗎）」，比直接問句更有禮貌；回答「可以」說 Boleh / Silakan。',
    usageNote: '點餐結帳說 Boleh minta tagihannya?（可以給我帳單嗎？）是最自然不失禮的用法。',
    relatedIds: ['DAILY-123', 'DAILY-039', 'DAILY-134', 'DAILY-146', 'DAILY-203', 'DAILY-208', 'DAILY-215', 'DAILY-288', 'DAILY-296'],
    extensions: [
      { id: 'Boleh minta tagihannya?', zh: '可以請您結帳（給我帳單）嗎？', tag: '餐廳結帳' },
      { id: 'Boleh saya coba yang ini?', zh: '我可以試穿這件嗎？', tag: '商店試穿' },
      { id: 'Boleh saya pinjam pena Anda?', zh: '我可以借用您的筆嗎？', tag: '借用物品' },
      { id: 'Boleh saya lewat?', zh: '可以讓我借過一下嗎？', tag: '人潮借過' },
      { id: 'Boleh kita foto bersama?', zh: '我們可以一起合照嗎？', tag: '社交禮貌' },
      { id: 'Boleh saya ajak teman?', zh: '我可以帶朋友一起來嗎？', tag: '邀約確認' }
    ],
    generator: {
      title: '徵求許可（Boleh）產生器',
      slots: {
        opener: {
          label: '主詞組合',
          options: [
            { id: 'Apakah saya boleh', informal: 'Boleh aku', zh: '請問我可以' },
            { id: 'Boleh saya', informal: 'Boleh', zh: '我可以' },
            { id: 'Boleh kita', informal: 'Boleh kita', zh: '我們可以' }
          ]
        },
        action: {
          label: '許可請求',
          options: [
            { id: 'melihat menunya', informal: 'lihat menunya', zh: '看一下菜單' },
            { id: 'minta tagihannya', informal: 'minta bill-nya', zh: '結帳' },
            { id: 'mencoba yang ini', informal: 'coba yang ini', zh: '試穿／試試這個' },
            { id: 'duduk di sini', informal: 'duduk di sini', zh: '坐這裡' },
            { id: 'lewat sebentar', informal: 'lewat bentar', zh: '借過一下' },
            { id: 'foto bersama', informal: 'foto bareng', zh: '一起合照' }
          ]
        }
      },
      build: (sel, reg) => ({
        id: `${reg === 'informal' ? sel.opener.informal : sel.opener.id} ${reg === 'informal' ? sel.action.informal : sel.action.id}?`,
        zh: `${sel.opener.zh}${sel.action.zh}嗎？`
      })
    }
  },
  {
    id: 'CORE-025',
    patternId: 'PATTERN-025',
    linkedDailyId: 'DAILY-141',
    themeId: 'theme-08',
    themeName: '價格及數量',
    order: 25,
    difficulty: 1,
    patternFormula: 'Berapa harga + [商品]? / Harganya + [金額] rupiah.',
    spoken: 'Berapa harga yang ini?',
    formal: 'Berapakah harga barang ini?',
    informal: 'Yang ini berapaan?',
    zh: '這個多少錢？',
    situation: '問商品價格、總金額、車資、門票或報價',
    grammar: 'berapa 專門詢問數字、價格與數量；harganya＝它的價格。印尼盾常以 ribu（千）為單位報價。',
    usageNote: '在市場聽到「lima puluh」通常省略了 ribu（五萬印尼盾 Rp50.000），付款前務必確認千位數！',
    relatedIds: ['DAILY-141', 'DAILY-144', 'DAILY-154', 'DAILY-160', 'DAILY-173'],
    extensions: [
      { id: 'Berapa totalnya?', zh: '總共多少錢？', tag: '結帳總額' },
      { id: 'Berapa ongkosnya sampai sana?', zh: '到那裡車資多少？', tag: '交通費用' },
      { id: 'Harganya lima puluh ribu rupiah.', zh: '價格是五萬印尼盾。', tag: '金額回覆' },
      { id: 'Harga ini sudah termasuk pajak?', zh: '這個價格已含稅嗎？', tag: '確認含稅' },
      { id: 'Berapa harga tiket masuknya?', zh: '門票多少錢？', tag: '觀光購票' },
      { id: 'Berapa lama perjalanannya?', zh: '車程要多久？（berapa + 時間）', tag: '時間延伸' }
    ],
    generator: {
      title: '詢價與金額報價產生器',
      slots: {
        mode: {
          label: '問價／報價',
          options: [
            { id: 'ask', zh: '詢價' },
            { id: 'answer', zh: '報價' }
          ]
        },
        item: {
          label: '品項',
          options: [
            { id: 'yang ini', zh: '這個' },
            { id: 'kopi ini', zh: '這杯咖啡' },
            { id: 'baju ini', zh: '這件衣服' },
            { id: 'tiket masuknya', zh: '門票' },
            { id: 'ongkos ke bandara', zh: '去機場的車資' }
          ]
        },
        amount: {
          label: '印尼盾金額（報價時生效）',
          options: [
            { id: 'dua puluh ribu rupiah', zh: '兩萬印尼盾 (Rp20.000)' },
            { id: 'lima puluh ribu rupiah', zh: '五萬印尼盾 (Rp50.000)' },
            { id: 'seratus ribu rupiah', zh: '十萬印尼盾 (Rp100.000)' },
            { id: 'dua ratus lima puluh ribu rupiah', zh: '二十五萬印尼盾 (Rp250.000)' }
          ]
        }
      },
      build: (sel, reg) => {
        if (sel.mode.id === 'ask') {
          return reg === 'informal'
            ? { id: `Harga ${sel.item.id} berapa?`, zh: `${sel.item.zh}多少錢？` }
            : { id: `Berapa harga ${sel.item.id}?`, zh: `${sel.item.zh}的價格是多少？` };
        }
        return {
          id: `Harga ${sel.item.id} ${sel.amount.id}.`,
          zh: `${sel.item.zh}的價格是${sel.amount.zh}。`
        };
      }
    }
  },
  {
    id: 'CORE-026',
    patternId: 'PATTERN-026',
    linkedDailyId: 'DAILY-143',
    themeId: 'theme-08',
    themeName: '價格及數量',
    order: 26,
    difficulty: 1,
    patternFormula: '[數字] + [量詞／單位] + [名詞]',
    spoken: 'Saya mau beli dua kilo mangga.',
    formal: 'Saya ingin membeli dua kilogram mangga.',
    informal: 'Mau beli mangga dua kilo, Bu.',
    zh: '我想買兩公斤芒果。',
    situation: '買水果、點餐指定份數、訂房晚數、報人數或年齡',
    grammar: '數字放在單位與名詞前面（dua kilo mangga＝兩公斤芒果、tiga botol air＝三瓶水）；有了數字後名詞不需重疊。',
    usageNote: '常用單位：orang（人）、gelas/cangkir（杯）、porsi（份）、botol（瓶）、kilo（公斤）、malam（晚）。',
    relatedIds: ['DAILY-143', 'DAILY-030', 'DAILY-124', 'DAILY-136', 'DAILY-157', 'DAILY-192', 'DAILY-272'],
    extensions: [
      { id: 'Saya pesan tiga botol air.', zh: '我要三瓶水。', tag: '瓶裝單位' },
      { id: 'Satu es teh tawar, ya.', zh: '請來一杯無糖冰茶。', tag: '點飲料份數' },
      { id: 'Saya mau menginap dua malam.', zh: '我想住兩晚。', tag: '住宿晚數' },
      { id: 'Ada meja untuk empat orang?', zh: '有四人座嗎？', tag: '人數單位' },
      { id: 'Air putihnya satu lagi, ya.', zh: '再來一杯白開水。', tag: '追加份數' },
      { id: 'Berapa kali sehari obat ini diminum?', zh: '這個藥一天吃幾次？', tag: '次數詢問' }
    ],
    generator: {
      title: '數字與量詞點買產生器',
      slots: {
        num: {
          label: '數量',
          options: [
            { id: 'satu', zh: '一' },
            { id: 'dua', zh: '兩' },
            { id: 'tiga', zh: '三' },
            { id: 'lima', zh: '五' }
          ]
        },
        unitItem: {
          label: '單位＋物品',
          options: [
            { id: 'kilo mangga', zh: '公斤芒果' },
            { id: 'botol air putih', zh: '瓶礦泉水' },
            { id: 'gelas es teh tawar', zh: '杯無糖冰茶' },
            { id: 'porsi nasi goreng', zh: '份炒飯' },
            { id: 'tiket masuk', zh: '張門票' }
          ]
        }
      },
      build: (sel, reg) => ({
        id: reg === 'informal'
          ? `Mau beli ${sel.num.id} ${sel.unitItem.id}, ya.`
          : `Saya ingin membeli ${sel.num.id} ${sel.unitItem.id}.`,
        zh: `我想買${sel.num.zh}${sel.unitItem.zh}。`
      })
    }
  },
  {
    id: 'CORE-027',
    patternId: 'PATTERN-027',
    linkedDailyId: 'DAILY-149',
    themeId: 'theme-08',
    themeName: '價格及數量',
    order: 27,
    difficulty: 2,
    patternFormula: 'Bisa bayar pakai [支付方式]? / Bisa kurang sedikit?',
    spoken: 'Bisa bayar pakai QRIS?',
    formal: 'Apakah bisa membayar menggunakan QRIS?',
    informal: 'Bisa pakai QRIS, Kak?',
    zh: '可以用 QRIS 付款嗎？',
    situation: '在印尼掃碼支付、刷卡、付現、拆帳或傳統市場溫和議價',
    grammar: 'pakai（用）是日常萬用動詞，正式改用 menggunakan；QRIS 是全印尼通用二維碼支付系統。',
    usageNote: '傳統市場可禮貌問 Bisa kurang sedikit, Bu?（老闆娘能便宜一點嗎？），但百貨商場與便利店為定價不議價。',
    relatedIds: ['DAILY-142', 'DAILY-149', 'DAILY-150', 'DAILY-151', 'DAILY-135', 'DAILY-159'],
    extensions: [
      { id: 'Saya bayar tunai saja.', zh: '我付現金就好。', tag: '現金支付' },
      { id: 'Bisa bayar pakai kartu kredit?', zh: '可以刷信用卡嗎？', tag: '刷卡詢問' },
      { id: 'Bayarnya bisa dipisah?', zh: '可以分開結帳嗎？', tag: '拆帳實用' },
      { id: 'Bisa kurang sedikit, Bu?', zh: '可以便宜一點嗎，老闆娘？', tag: '市場議價' },
      { id: 'Uang saya pas.', zh: '我付的錢剛好（不用找）。', tag: '剛好金額' },
      { id: 'Barang ini bisa ditukar?', zh: '這件商品可以換貨嗎？', tag: '售後詢問' }
    ],
    generator: {
      title: '支付與交易溝通產生器',
      slots: {
        action: {
          label: '交易動作',
          options: [
            { id: 'Apakah bisa membayar menggunakan', informal: 'Bisa bayar pakai', zh: '可以用……付款嗎' },
            { id: 'Saya akan membayar menggunakan', informal: 'Aku bayar pakai', zh: '我用……付款' }
          ]
        },
        method: {
          label: '支付方式',
          options: [
            { id: 'QRIS', zh: 'QRIS 掃碼' },
            { id: 'uang tunai', informal: 'tunai', zh: '現金' },
            { id: 'kartu kredit', zh: '信用卡' },
            { id: 'kartu debit', zh: '金融卡' },
            { id: 'dompet digital', zh: '電子錢包' }
          ]
        }
      },
      build: (sel, reg) => {
        const isQ = sel.action.id.startsWith('Apakah');
        const a = reg === 'informal' ? sel.action.informal : sel.action.id;
        const m = reg === 'informal' && sel.method.informal ? sel.method.informal : sel.method.id;
        return {
          id: `${a} ${m}${isQ ? '?' : '.'}`,
          zh: isQ ? `可以用${sel.method.zh}付款嗎？` : `我用${sel.method.zh}付款。`
        };
      }
    }
  },
  {
    id: 'CORE-028',
    patternId: 'PATTERN-028',
    linkedDailyId: 'DAILY-006',
    themeId: 'theme-09',
    themeName: '基本社交互動',
    order: 28,
    difficulty: 1,
    patternFormula: 'Terima kasih (atas/sudah ...) / Sama-sama / Maaf ...',
    spoken: 'Terima kasih banyak.',
    formal: 'Terima kasih banyak atas bantuan Anda.',
    informal: 'Makasih banyak ya!',
    zh: '非常謝謝。',
    situation: '表達感謝、回應道謝、致歉與體諒對方',
    grammar: 'terima kasih 後面可加 banyak（非常）、atas + 名詞（因某事感謝）、或 sudah + 動詞（謝謝你做了某事）。',
    usageNote: '聽到謝謝自然回 Sama-sama（不客氣）；道歉說 Maaf，接受道歉說 Tidak apa-apa（口語 Enggak apa-apa）。',
    relatedIds: ['DAILY-006', 'DAILY-007', 'DAILY-008', 'DAILY-009', 'DAILY-010', 'DAILY-020', 'DAILY-236', 'DAILY-289'],
    extensions: [
      { id: 'Sama-sama, senang bisa membantu.', zh: '不客氣，很高興能幫上忙。', tag: '禮貌回應' },
      { id: 'Terima kasih atas kerja samanya.', zh: '謝謝您的合作。', tag: '商務道謝' },
      { id: 'Terima kasih sudah mengundang saya.', zh: '謝謝你邀請我。', tag: '感謝動作' },
      { id: 'Maaf, saya terlambat.', zh: '抱歉，我遲到了。', tag: '致歉延伸' },
      { id: 'Tidak apa-apa, jangan khawatir.', zh: '沒關係，別擔心。', tag: '溫和回應' },
      { id: 'Mohon maaf atas ketidaknyamanannya.', zh: '對造成的不便深感抱歉。', tag: '正式致歉' }
    ],
    generator: {
      title: '道謝與致歉禮貌句產生器',
      slots: {
        intent: {
          label: '道謝／道歉',
          options: [
            { id: 'Terima kasih banyak atas', informal: 'Makasih banyak buat', zh: '非常感謝你的' },
            { id: 'Terima kasih sudah', informal: 'Makasih udah', zh: '謝謝你' },
            { id: 'Mohon maaf atas', informal: 'Maaf banget soal', zh: '非常抱歉關於' }
          ]
        },
        reason: {
          label: '事由',
          options: [
            { id: 'bantuan Anda', informal: 'bantuannya', zh: '幫忙', noun: true },
            { id: 'waktunya', informal: 'waktunya', zh: '抽空／時間', noun: true },
            { id: 'kerja samanya', informal: 'kerja samanya', zh: '合作', noun: true },
            { id: 'membantu saya', informal: 'bantuin aku', zh: '幫我', verb: true },
            { id: 'menunggu saya', informal: 'nungguin aku', zh: '等我', verb: true },
            { id: 'mengundang saya', informal: 'ngundang aku', zh: '邀請我', verb: true }
          ]
        }
      },
      build: (sel, reg) => {
        const needsVerb = sel.intent.id.includes('sudah');
        const r = needsVerb && sel.reason.noun
          ? { id: 'membantu saya', informal: 'bantuin aku', zh: '幫我' }
          : (!needsVerb && sel.reason.verb ? { id: 'bantuan Anda', informal: 'bantuannya', zh: '幫忙' } : sel.reason);
        const i = reg === 'informal' ? sel.intent.informal : sel.intent.id;
        const rText = reg === 'informal' ? r.informal : r.id;
        return { id: `${i} ${rText}.`, zh: `${sel.intent.zh}${r.zh}。` };
      }
    }
  },
  {
    id: 'CORE-029',
    patternId: 'PATTERN-029',
    linkedDailyId: 'DAILY-281',
    themeId: 'theme-09',
    themeName: '基本社交互動',
    order: 29,
    difficulty: 2,
    patternFormula: 'Mau / Ayo / Mari + [共同活動] (+ 時間)?',
    spoken: 'Mau makan bareng nanti?',
    formal: 'Maukah Anda makan bersama nanti?',
    informal: 'Yuk makan bareng nanti!',
    zh: '待會要一起吃飯嗎？',
    situation: '約朋友喝咖啡、吃飯、開會或週末出遊',
    grammar: 'ayo / yuk 是輕鬆熱情的「來吧／一起吧」；mari 較正式禮貌（Mari kita mulai rapatnya）。bareng（口語）＝ bersama（正式）。',
    usageNote: '邀約前也常先確認對方時間：Kamu ada waktu malam ini?（你今晚有空嗎？）。',
    relatedIds: ['DAILY-281', 'DAILY-282', 'DAILY-283', 'DAILY-284', 'DAILY-286', 'DAILY-290', 'DAILY-013', 'DAILY-233'],
    extensions: [
      { id: 'Ayo kita minum kopi!', zh: '我們一起喝咖啡吧！', tag: '熱情提議' },
      { id: 'Mari kita mulai rapatnya.', zh: '我們開始開會吧。', tag: '商務正式' },
      { id: 'Kamu ada waktu malam ini?', zh: '你今晚有空嗎？', tag: '邀約前置' },
      { id: 'Bagaimana kalau kita ganti hari?', zh: '我們改天怎麼樣？', tag: '協調時間' },
      { id: 'Saya senang kamu bisa datang.', zh: '你能來我很開心。', tag: '熱情歡迎' },
      { id: 'Saya ikut kalau acaranya hari Sabtu.', zh: '如果活動在星期六我就參加。', tag: '條件答覆' }
    ],
    generator: {
      title: '邀約與共同活動產生器',
      slots: {
        lead: {
          label: '邀約方式',
          options: [
            { id: 'Maukah Anda', informal: 'Mau', zh: '要不要一起', q: true },
            { id: 'Mari kita', informal: 'Ayo kita', zh: '我們一起……吧', q: false }
          ]
        },
        activity: {
          label: '活動',
          options: [
            { id: 'makan bersama', informal: 'makan bareng', zh: '吃飯' },
            { id: 'minum kopi', informal: 'ngopi bareng', zh: '喝咖啡' },
            { id: 'belajar bahasa Indonesia', informal: 'belajar bahasa Indonesia bareng', zh: '學印尼語' },
            { id: 'jalan-jalan', informal: 'jalan-jalan', zh: '去逛逛' },
            { id: 'menonton film', informal: 'nonton film', zh: '看電影' }
          ]
        },
        time: {
          label: '時間',
          options: [
            { id: 'nanti sore', zh: '今天傍晚' },
            { id: 'malam ini', zh: '今晚' },
            { id: 'akhir pekan ini', zh: '這週末' },
            { id: 'besok', zh: '明天' }
          ]
        }
      },
      build: (sel, reg) => {
        const l = reg === 'informal' ? sel.lead.informal : sel.lead.id;
        const a = reg === 'informal' ? sel.activity.informal : sel.activity.id;
        return {
          id: `${l} ${a} ${sel.time.id}${sel.lead.q ? '?' : '!'}`,
          zh: sel.lead.q
            ? `${sel.time.zh}要不要一起${sel.activity.zh}？`
            : `${sel.time.zh}我們一起${sel.activity.zh}吧！`
        };
      }
    }
  },
  {
    id: 'CORE-030',
    patternId: 'PATTERN-030',
    linkedDailyId: 'DAILY-005',
    themeId: 'theme-09',
    themeName: '基本社交互動',
    order: 30,
    difficulty: 1,
    patternFormula: 'Sampai jumpa + [下次見面時間] / Hati-hati di jalan.',
    spoken: 'Sampai jumpa besok.',
    formal: 'Sampai jumpa kembali besok.',
    informal: 'Sampai ketemu besok ya!',
    zh: '明天見。',
    situation: '結束聚會、下班告別、送客提醒路上小心與保持聯絡',
    grammar: 'sampai jumpa（直到下次見面）後直接加時間詞（nanti, besok, minggu depan, lagi）；口語也常說 sampai ketemu。',
    usageNote: '告別時常搭配 Hati-hati di jalan（路上小心）或 Kabari saya kalau sudah sampai（到了跟我說一聲），非常親切。',
    relatedIds: ['DAILY-005', 'DAILY-017', 'DAILY-018', 'DAILY-292', 'DAILY-293', 'DAILY-295', 'DAILY-297', 'DAILY-300'],
    extensions: [
      { id: 'Sampai jumpa nanti!', zh: '待會見！', tag: '時間替換' },
      { id: 'Sampai jumpa minggu depan.', zh: '下週見。', tag: '時間替換' },
      { id: 'Hati-hati di jalan.', zh: '路上小心。', tag: '關懷叮嚀' },
      { id: 'Kabari saya kalau sudah sampai.', zh: '你到了跟我說一聲。', tag: '保持聯絡' },
      { id: 'Semoga harimu menyenangkan.', zh: '祝你今天過得愉快。', tag: '溫馨祝福' },
      { id: 'Jangan sungkan menghubungi saya.', zh: '隨時聯絡我，別客氣。', tag: '延續關係' }
    ],
    generator: {
      title: '道別與祝福關懷產生器',
      slots: {
        bye: {
          label: '告別語',
          options: [
            { id: 'Sampai jumpa', informal: 'Sampai ketemu', zh: '再見' },
            { id: 'Semoga kita bisa bertemu lagi', informal: 'Semoga ketemu lagi', zh: '希望再見面' }
          ]
        },
        when: {
          label: '時間',
          options: [
            { id: 'nanti', zh: '待會' },
            { id: 'besok', zh: '明天' },
            { id: 'minggu depan', zh: '下週' },
            { id: 'lain kali', zh: '下次' }
          ]
        },
        wish: {
          label: '附帶祝福',
          options: [
            { id: '.', informal: ' ya!', zh: '。' },
            { id: '. Hati-hati di jalan!', informal: ', hati-hati di jalan ya!', zh: '。路上小心！' },
            { id: '. Kabari saya kalau sudah sampai.', informal: ', kabari ya kalau udah sampai.', zh: '。到了跟我說一聲。' }
          ]
        }
      },
      build: (sel, reg) => {
        const b = reg === 'informal' ? sel.bye.informal : sel.bye.id;
        const w = reg === 'informal' ? sel.wish.informal : sel.wish.id;
        return {
          id: `${b} ${sel.when.id}${w}`,
          zh: `${sel.when.zh}${sel.bye.zh}${sel.wish.zh}`
        };
      }
    }
  }
];
