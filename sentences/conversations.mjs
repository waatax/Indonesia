/**
 * Mode H: 8 Real-World Multi-Turn Indonesian Conversations (CONV-001 ~ CONV-008)
 * Supports 3 Progressive Scaffolding Levels:
 *   1. 模仿模式（全提示 + 選項／跟讀）
 *   2. 引導模式（關鍵詞骨架提示 + 填空／組句）
 *   3. 自由表達（無提示，自行打字或口說語意核對）
 * 100% offline-capable, zero paid API dependency.
 */

export const CONVERSATIONS = [
  {
    id: 'CONV-001',
    title: '餐廳點餐：雅加達小吃店',
    categoryCode: 'food_dining',
    categoryName: '飲食與餐廳',
    icon: '🍜',
    register: '日常禮貌 (Standard-Polite)',
    difficulty: 1,
    setting: '你和朋友走進一家雅加達在地餐廳（Warung / Restoran），要詢問座位、看菜單、客製辣度並結帳。',
    partnerRole: '店員 (Pelayan)',
    relatedIds: ['CORE-012', 'CORE-015', 'CORE-024', 'DAILY-121', 'DAILY-122', 'DAILY-123', 'DAILY-125', 'DAILY-134'],
    turns: [
      {
        partnerId: 'Selamat siang, Kak! Silakan masuk. Untuk berapa orang?',
        partnerZh: '午安！請進。請問幾位呢？',
        goalZh: '詢問有沒有兩人座',
        referenceId: 'Ada meja untuk dua orang?',
        altResponses: ['Untuk dua orang, Kak.', 'Kami berdua, ada meja?', 'Apakah ada meja untuk dua orang?'],
        keywords: ['meja', 'dua', 'orang'],
        chunks: ['Ada meja', 'untuk', 'dua orang?'],
        options: [
          { text: 'Ada meja untuk dua orang?', quality: 'best', feedback: '非常自然道地！用 ada 問座位，再加 untuk dua orang。' },
          { text: 'Boleh minta tagihannya?', quality: 'wrong', feedback: '這句是「可以結帳嗎？」，剛進門應先問座位。' },
          { text: 'Saya sudah kenyang.', quality: 'wrong', feedback: '這句是「我已經飽了」，不適合剛入座時使用。' }
        ],
        coachTip: '在印尼餐廳叫年輕店員用 Kak 或 Mas/Mbak 非常親切有禮。'
      },
      {
        partnerId: 'Ada, silakan duduk di sebelah sana. Mau langsung pesan?',
        partnerZh: '有的，請坐那邊。要現在直接點餐嗎？',
        goalZh: '禮貌請求先看一下菜單',
        referenceId: 'Boleh lihat menunya?',
        altResponses: ['Boleh saya lihat menunya?', 'Boleh minta menunya, Kak?', 'Lihat menunya dulu, ya.'],
        keywords: ['boleh', 'lihat', 'menu'],
        chunks: ['Boleh', 'lihat', 'menunya?'],
        options: [
          { text: 'Boleh lihat menunya?', quality: 'best', feedback: '滿分！boleh 徵詢許可，-nya 指這家店的菜單。' },
          { text: 'Tolong bungkus yang ini.', quality: 'wrong', feedback: '這句是「這份請打包」，還沒看菜單點餐呢。' },
          { text: 'Warung ini tutup jam berapa?', quality: 'wrong', feedback: '這句在問幾點打烊，還沒回應看菜單的需求。' }
        ],
        coachTip: '名詞後加 -nya（menunya＝那份菜單）在印尼語非常高頻，代表雙方都知道的特定物件。'
      },
      {
        partnerId: 'Ini menunya, Kak. Mau pesan makanan apa?',
        partnerZh: '這是菜單。請問想點什麼餐呢？',
        goalZh: '點一份炒飯，並提醒不要太辣',
        referenceId: 'Saya mau pesan nasi goreng. Jangan terlalu pedas, ya.',
        altResponses: ['Saya mau pesan nasi goreng, jangan terlalu pedas.', 'Mau nasi goreng satu, tidak pedas ya.', 'Saya ingin memesan nasi goreng, jangan terlalu pedas.'],
        keywords: ['pesan', 'nasi goreng', 'pedas'],
        chunks: ['Saya mau pesan', 'nasi goreng.', 'Jangan terlalu pedas, ya.'],
        options: [
          { text: 'Saya mau pesan nasi goreng. Jangan terlalu pedas, ya.', quality: 'best', feedback: '超道地！句尾加個 ya 會讓不要太辣的請求更柔和親切。' },
          { text: 'Saya tidak makan nasi goreng.', quality: 'wrong', feedback: '這句變成「我不吃炒飯」，跟點炒飯相反囉。' },
          { text: 'Berapa ongkosnya sampai sana?', quality: 'wrong', feedback: '這句是問搭車車資，不適用點餐。' }
        ],
        coachTip: '印尼料理辣度普遍偏高，記住 Jangan terlalu pedas, ya（別太辣）或 Sambalnya dipisah（辣醬分開放）超救命！'
      },
      {
        partnerId: 'Siap, satu nasi goreng tidak terlalu pedas. Ada lagi?',
        partnerZh: '好的，一份不要太辣的炒飯。還需要什麼嗎？',
        goalZh: '加點一杯無糖冰茶，並說明要在這裡內用',
        referenceId: 'Satu es teh tawar, ya. Saya mau makan di sini.',
        altResponses: ['Satu es teh tawar ya, makan di sini.', 'Tambah satu es teh tawar, saya makan di sini.'],
        keywords: ['es teh', 'tawar', 'makan di sini'],
        chunks: ['Satu es teh tawar, ya.', 'Saya mau', 'makan di sini.'],
        options: [
          { text: 'Satu es teh tawar, ya. Saya mau makan di sini.', quality: 'best', feedback: '太棒了！es teh tawar（無糖冰茶）是去印尼必點防甜救星。' },
          { text: 'Satu es teh manis, tolong bungkus.', quality: 'wrong', feedback: 'es teh manis 是含糖冰茶，bungkus 是外帶，跟目標不同喔。' },
          { text: 'Bayarnya bisa dipisah?', quality: 'wrong', feedback: '這句是問能否分開結帳，現在還在點餐。' }
        ],
        coachTip: '在印尼單說 es teh 預設往往很甜！想要無糖一定要加 tawar（無糖／清淡）。'
      },
      {
        partnerId: 'Baik, ditunggu sebentar ya, Kak. (用餐完畢後) Sudah selesai, Kak?',
        partnerZh: '好的請稍等。（用餐完畢後）請問用完餐了嗎？',
        goalZh: '請店員結帳並詢問能否用 QRIS 付款',
        referenceId: 'Boleh minta tagihannya? Bisa bayar pakai QRIS?',
        altResponses: ['Minta bill-nya, bisa bayar pakai QRIS?', 'Boleh minta tagihannya? Saya mau bayar pakai QRIS.'],
        keywords: ['tagihan', 'bayar', 'qris'],
        chunks: ['Boleh minta tagihannya?', 'Bisa bayar', 'pakai QRIS?'],
        options: [
          { text: 'Boleh minta tagihannya? Bisa bayar pakai QRIS?', quality: 'best', feedback: '完美通關！點餐到結帳一氣呵成！' },
          { text: 'Bisa minta tambah nasi?', quality: 'wrong', feedback: '這句是「可以再加飯嗎？」，用完餐該要帳單了。' },
          { text: 'Tolong panggil ambulans.', quality: 'wrong', feedback: '這句是緊急叫救護車，不要在結帳時說喔！' }
        ],
        coachTip: '雅加達與大城市多數店家都支援 QRIS，先問 Bisa bayar pakai QRIS? 再掃碼即可。'
      }
    ]
  },
  {
    id: 'CONV-002',
    title: '咖啡店：點杯印尼拿鐵與找座位',
    categoryCode: 'food_dining',
    categoryName: '飲食與餐廳',
    icon: '☕',
    register: '輕鬆日常 (Casual-Polite)',
    difficulty: 1,
    setting: '你在雅加達時尚咖啡店（Kedai Kopi）點咖啡，客製甜度並確認營業與付款方式。',
    partnerRole: '咖啡師 (Barista)',
    relatedIds: ['CORE-012', 'CORE-019', 'CORE-027', 'DAILY-127', 'DAILY-137', 'DAILY-140', 'DAILY-149'],
    turns: [
      {
        partnerId: 'Halo, selamat pagi! Mau pesan kopi apa hari ini?',
        partnerZh: '哈囉早安！今天想點什麼咖啡呢？',
        goalZh: '問這裡哪一款賣得最好（招牌）',
        referenceId: 'Apa yang paling laris di sini?',
        altResponses: ['Menu apa yang paling laris di sini?', 'Kopi apa yang paling enak di sini?'],
        keywords: ['paling', 'laris', 'di sini'],
        chunks: ['Apa yang', 'paling laris', 'di sini?'],
        options: [
          { text: 'Apa yang paling laris di sini?', quality: 'best', feedback: '非常道地！paling laris＝最暢銷／最受歡迎的。' },
          { text: 'Saya alergi kacang tanah.', quality: 'wrong', feedback: '這句是在說對花生過敏，沒有詢問招牌喔。' },
          { text: 'Di mana stasiun terdekat?', quality: 'wrong', feedback: '這句是在問最近的車站。' }
        ],
        coachTip: '不知道點什麼時，問 Apa yang paling laris di sini? 永遠最容易聊開！'
      },
      {
        partnerId: 'Es kopi susu gula aren paling laris di sini, Kak. Mau coba?',
        partnerZh: '棕櫚糖冰拿鐵是我們這裡最熱賣的，要試試看嗎？',
        goalZh: '說好，點一杯並且咖啡不要加糖（或少糖）',
        referenceId: 'Boleh, satu ya. Kopinya tanpa gula.',
        altResponses: ['Saya mau satu, kopinya tanpa gula.', 'Boleh, satu es kopi susu tanpa gula ya.'],
        keywords: ['satu', 'kopi', 'tanpa gula'],
        chunks: ['Boleh, satu ya.', 'Kopinya', 'tanpa gula.'],
        options: [
          { text: 'Boleh, satu ya. Kopinya tanpa gula.', quality: 'best', feedback: '精準表達！tanpa gula＝不加糖（少糖可說 sedikit gula / less sugar）。' },
          { text: 'Saya tidak suka tempat ramai.', quality: 'wrong', feedback: '這句在說不喜歡人多的地方，沒有點飲料。' },
          { text: 'Kamar ini terlalu bising.', quality: 'wrong', feedback: '這句是說飯店房間太吵。' }
        ],
        coachTip: 'tanpa 表示「不含／不要某配料」，非常萬用：tanpa es（去冰）、tanpa gula（無糖）、tanpa sambal（不加辣）。'
      },
      {
        partnerId: 'Siap, satu kopi tanpa gula. Totalnya tiga puluh lima ribu rupiah. Mau bayar pakai apa?',
        partnerZh: '好的，一杯無糖咖啡。總共三萬五千印尼盾。請問怎麼付款？',
        goalZh: '表示要付現金就好，並問有沒有收據',
        referenceId: 'Saya bayar tunai saja. Tolong beri saya struknya.',
        altResponses: ['Bayar tunai saja ya, boleh minta struknya?', 'Saya bayar tunai, tolong struknya.'],
        keywords: ['bayar', 'tunai', 'struk'],
        chunks: ['Saya bayar', 'tunai saja.', 'Tolong beri saya struknya.'],
        options: [
          { text: 'Saya bayar tunai saja. Tolong beri saya struknya.', quality: 'best', feedback: '完美！tunai＝現金，struk＝發票／小票收據。' },
          { text: 'Apakah ini sedang diskon?', quality: 'wrong', feedback: '這句在問有沒有打折，還沒回答付款方式。' },
          { text: 'Saya lupa kata untuk ini.', quality: 'wrong', feedback: '這句是說忘記某個詞怎麼說。' }
        ],
        coachTip: '付現若金額剛好可以說 Uang saya pas（錢剛好），店家會超開心！'
      },
      {
        partnerId: 'Ini struk dan kembaliannya, Kak. Silakan tunggu sebentar ya.',
        partnerZh: '這是您的收據和找零，請稍等一下喔。',
        goalZh: '謝謝對方，並順便問這家店幾點打烊',
        referenceId: 'Terima kasih. Toko ini tutup jam berapa?',
        altResponses: ['Terima kasih banyak. Kedai ini tutup jam berapa?', 'Makasih ya, tutup jam berapa hari ini?'],
        keywords: ['terima kasih', 'tutup', 'jam berapa'],
        chunks: ['Terima kasih.', 'Toko ini', 'tutup jam berapa?'],
        options: [
          { text: 'Terima kasih. Toko ini tutup jam berapa?', quality: 'best', feedback: '自然又有禮貌！先道謝再問打烊時間。' },
          { text: 'Maaf, saya terlambat.', quality: 'wrong', feedback: '這句是「抱歉我遲到了」，不符合情境。' },
          { text: 'Tolong hubungi polisi.', quality: 'wrong', feedback: '這句是緊急報警，不適合咖啡店。' }
        ],
        coachTip: '問營業時間用 buka jam berapa（幾點開門）與 tutup jam berapa（幾點打烊）。'
      }
    ]
  },
  {
    id: 'CONV-003',
    title: '商店購物：詢問尺寸、試穿與議價',
    categoryCode: 'shopping_money',
    categoryName: '購物與金額',
    icon: '🛍️',
    register: '日常互動 (Standard)',
    difficulty: 2,
    setting: '你在日惹／峇里島的服飾與伴手禮市集挑選蠟染襯衫（Batik），詢問價格、尺寸、試穿並結帳。',
    partnerRole: '老闆娘 (Ibu Penjual)',
    relatedIds: ['CORE-025', 'CORE-024', 'CORE-027', 'DAILY-141', 'DAILY-142', 'DAILY-145', 'DAILY-146', 'DAILY-148'],
    turns: [
      {
        partnerId: 'Silakan lihat-lihat, Kak! Cari baju apa?',
        partnerZh: '請隨便看喔！在找什麼衣服呢？',
        goalZh: '先禮貌說我先隨便看看就好',
        referenceId: 'Terima kasih, saya cuma lihat-lihat dulu.',
        altResponses: ['Saya cuma lihat-lihat dulu, Bu.', 'Saya hanya ingin melihat-lihat dahulu.'],
        keywords: ['lihat-lihat', 'dulu'],
        chunks: ['Terima kasih,', 'saya cuma', 'lihat-lihat dulu.'],
        options: [
          { text: 'Terima kasih, saya cuma lihat-lihat dulu.', quality: 'best', feedback: '非常道地的逛街防推銷金句！lihat-lihat 疊詞表輕鬆隨意地看。' },
          { text: 'Saya ambil yang warna biru.', quality: 'wrong', feedback: '這句表示決定買藍色那件了，跟先看看不同。' },
          { text: 'Saya sudah memesan ojek.', quality: 'wrong', feedback: '這句是「我已經叫了摩托車」。' }
        ],
        coachTip: 'cuma＝只是（口語），正式版是 hanya；dulu 放句尾表「先……一下」，語氣超溫和。'
      },
      {
        partnerId: 'Silakan, kalau butuh ukuran lain bilang saja ya.',
        partnerZh: '請便，如果需要其他尺寸跟我說就好。',
        goalZh: '問這一件多少錢，以及有沒有更大的尺寸',
        referenceId: 'Berapa harga yang ini? Ada ukuran yang lebih besar?',
        altResponses: ['Yang ini berapa, Bu? Ada ukuran lebih besar?', 'Berapa harganya? Ada ukuran yang lebih besar?'],
        keywords: ['berapa', 'harga', 'ukuran', 'besar'],
        chunks: ['Berapa harga yang ini?', 'Ada ukuran', 'yang lebih besar?'],
        options: [
          { text: 'Berapa harga yang ini? Ada ukuran yang lebih besar?', quality: 'best', feedback: '精準清楚！ukuran yang lebih besar＝更大的尺寸。' },
          { text: 'Ada stok warna hitam?', quality: 'wrong', feedback: '這句只問黑色庫存，漏掉詢價與問更大尺寸。' },
          { text: 'Berapa lama perjalanannya?', quality: 'wrong', feedback: '這句是問交通時間長度。' }
        ],
        coachTip: '形容詞比較級用 lebih + 形容詞：lebih besar（更大）、lebih kecil（更小）、lebih murah（更便宜）。'
      },
      {
        partnerId: 'Yang ini seratus lima puluh ribu rupiah. Ukuran L ada, warna biru.',
        partnerZh: '這件十五萬印尼盾。L 號有貨，是藍色的。',
        goalZh: '詢問可不可以試穿這件，並客氣問老闆娘能不能便宜一點',
        referenceId: 'Boleh saya coba yang ini? Bisa kurang sedikit, Bu?',
        altResponses: ['Boleh coba yang ini? Bisa kurang sedikit ya, Bu?', 'Boleh saya coba? Harganya bisa kurang sedikit?'],
        keywords: ['boleh', 'coba', 'kurang'],
        chunks: ['Boleh saya coba yang ini?', 'Bisa kurang sedikit, Bu?'],
        options: [
          { text: 'Boleh saya coba yang ini? Bisa kurang sedikit, Bu?', quality: 'best', feedback: '議價神句！加上稱謂 Bu 微笑詢問，在傳統市場最容易成功！' },
          { text: 'Bukan yang itu.', quality: 'wrong', feedback: '這句只說「不是那個」，沒有問試穿或議價。' },
          { text: 'Tolong bukakan pintunya.', quality: 'wrong', feedback: '這句是「請幫忙開門」。' }
        ],
        coachTip: '提醒：傳統市場／觀光市集適合 Bisa kurang sedikit, Bu?，但在百貨或便利店是固定售價喔！'
      },
      {
        partnerId: 'Boleh, silakan dicoba. Khusus Kakak, seratus dua puluh ribu saja deh.',
        partnerZh: '可以，請試穿。特別算你十二萬就好啦。',
        goalZh: '決定買藍色這件，並請對方給一個袋子',
        referenceId: 'Baik, saya ambil yang warna biru. Saya perlu satu kantong.',
        altResponses: ['Oke Bu, saya ambil yang warna biru, perlu satu kantong.', 'Saya ambil yang ini ya, boleh minta satu kantong?'],
        keywords: ['ambil', 'biru', 'kantong'],
        chunks: ['Baik, saya ambil', 'yang warna biru.', 'Saya perlu satu kantong.'],
        options: [
          { text: 'Baik, saya ambil yang warna biru. Saya perlu satu kantong.', quality: 'best', feedback: '大成功！買東西拍板說 saya ambil（我拿／買這件）非常自然。' },
          { text: 'Barang ini bisa ditukar?', quality: 'wrong', feedback: '這句是問能不能換貨，尚未確認購買藍色與要袋子。' },
          { text: 'Dompet saya hilang.', quality: 'wrong', feedback: '這句是「我的錢包不見了」喔！' }
        ],
        coachTip: '印尼許多城市提倡減塑，購物袋（kantong）通常需主動詢問或加購小額費用。'
      }
    ]
  },
  {
    id: 'CONV-004',
    title: '搭乘交通工具：叫車去機場與指路下車',
    categoryCode: 'transport_directions',
    categoryName: '交通與問路',
    icon: '🚕',
    register: '日常禮貌 (Standard-Polite)',
    difficulty: 2,
    setting: '你搭計程車／網約車前往機場與中途買水，需要確認目的地、車程時間、路況與下車點。',
    partnerRole: '司機大哥 (Pak Sopir)',
    relatedIds: ['CORE-014', 'CORE-020', 'CORE-023', 'DAILY-162', 'DAILY-166', 'DAILY-168', 'DAILY-169', 'DAILY-170', 'DAILY-176'],
    turns: [
      {
        partnerId: 'Selamat pagi, Pak/Bu! Mau ke mana hari ini?',
        partnerZh: '早安！請問今天要去哪裡呢？',
        goalZh: '告訴司機我想去機場，並請他送我到這個地址',
        referenceId: 'Saya mau ke bandara. Tolong antar saya ke alamat ini.',
        altResponses: ['Saya mau ke bandara, Pak. Tolong antar ke sini.', 'Ke bandara ya, Pak. Ini alamatnya.'],
        keywords: ['bandara', 'antar', 'alamat'],
        chunks: ['Saya mau ke bandara.', 'Tolong antar saya', 'ke alamat ini.'],
        options: [
          { text: 'Saya mau ke bandara. Tolong antar saya ke alamat ini.', quality: 'best', feedback: '清楚精準！mau ke + 地點＋tolong antar saya ke... 司機一聽就懂。' },
          { text: 'Saya baru pindah ke sini.', quality: 'wrong', feedback: '這句是「我剛搬來這裡」，沒告訴司機目的地。' },
          { text: 'Saya sedang mencuci baju.', quality: 'wrong', feedback: '這句是「我正在洗衣服」。' }
        ],
        coachTip: '稱呼男性司機用 Pak（先生）或 Mas（大哥）最禮貌親切。'
      },
      {
        partnerId: 'Siap, ke bandara. Pagi ini jalannya agak macet ya.',
        partnerZh: '沒問題，去機場。今天早上路上稍微有點塞車喔。',
        goalZh: '詢問車程大約要多久，以及可不可以走別條路',
        referenceId: 'Berapa lama perjalanannya? Bisa lewat jalan lain?',
        altResponses: ['Kira-kira berapa lama perjalanannya? Bisa lewat jalan lain, Pak?', 'Berapa lama sampai bandara? Bisa lewat jalan lain?'],
        keywords: ['berapa lama', 'perjalanan', 'jalan lain'],
        chunks: ['Berapa lama perjalanannya?', 'Bisa lewat', 'jalan lain?'],
        options: [
          { text: 'Berapa lama perjalanannya? Bisa lewat jalan lain?', quality: 'best', feedback: '超實戰！berapa lama 問時長，lewat jalan lain 問能不能改道。' },
          { text: 'Apakah jalan ini satu arah?', quality: 'wrong', feedback: '這句只問是不是單行道，沒有問車程時間與替代路線。' },
          { text: 'Kapan kita mulai?', quality: 'wrong', feedback: '這句是問「我們什麼時候開始」。' }
        ],
        coachTip: '雅加達塞車（macet）是日常，學會 berapa lama（多久）與 jalan lain（別條路）超級實用。'
      },
      {
        partnerId: 'Sekitar empat puluh menit lewat tol. Kita lewat jalan tol saja ya?',
        partnerZh: '走高速公路大概四十分鐘。我們走高速公路好嗎？',
        goalZh: '同意走高速公路，並問中途能否在那家便利店前面停一下',
        referenceId: 'Boleh, Pak. Bisa berhenti di depan minimarket itu?',
        altResponses: ['Ya, silakan. Bisa berhenti sebentar di depan minimarket itu?', 'Setuju Pak, bisa berhenti di depan minimarket itu?'],
        keywords: ['berhenti', 'depan', 'minimarket'],
        chunks: ['Boleh, Pak.', 'Bisa berhenti', 'di depan minimarket itu?'],
        options: [
          { text: 'Boleh, Pak. Bisa berhenti di depan minimarket itu?', quality: 'best', feedback: '超自然！注意方位詞 di depan 必須分開寫。' },
          { text: 'Saya harus pindah kereta di mana?', quality: 'wrong', feedback: '這句是問在哪裡轉火車，現在在搭汽車。' },
          { text: 'Kereta terakhir berangkat jam berapa?', quality: 'wrong', feedback: '這句在問末班火車時間。' }
        ],
        coachTip: '上車／下車動詞配對：naik（上車／搭乘）↔ turun（下車）；berhenti（停車）。'
      },
      {
        partnerId: 'Sudah sampai di pintu keberangkatan bandara, Pak/Bu.',
        partnerZh: '已經到機場出發大廳門口囉。',
        goalZh: '說在這裡下車就好，並詢問總車資多少',
        referenceId: 'Saya turun di sini saja. Berapa ongkosnya sampai sana?',
        altResponses: ['Saya turun di sini saja, Pak. Berapa total ongkosnya?', 'Turun di sini saja, berapa ongkosnya?'],
        keywords: ['turun', 'di sini', 'ongkos'],
        chunks: ['Saya turun', 'di sini saja.', 'Berapa ongkosnya?'],
        options: [
          { text: 'Saya turun di sini saja. Berapa ongkosnya?', quality: 'best', feedback: '太流暢了！turun di sini saja 是搭車必背金句！' },
          { text: 'Jalan lurus saja sampai lampu merah.', quality: 'wrong', feedback: '這句是在指路「直走到紅綠燈」，已經到目的地了。' },
          { text: 'Saya tersesat di dekat hotel.', quality: 'wrong', feedback: '這句是說在飯店附近迷路了。' }
        ],
        coachTip: 'ongkos 指交通車資或運費，和一般商品價格 harga 區分清楚更道地！'
      }
    ]
  },
  {
    id: 'CONV-005',
    title: '飯店入住：報到、寄放行李與確認早餐',
    categoryCode: 'travel_stay',
    categoryName: '旅行與住宿',
    icon: '🏨',
    register: '禮貌標準 (Polite Baku)',
    difficulty: 2,
    setting: '你提早抵達峇里島飯店櫃台辦理入住，確認訂單、寄放行李、早餐與退房時間。',
    partnerRole: '飯店櫃台 (Resepsionis)',
    relatedIds: ['CORE-015', 'CORE-019', 'DAILY-181', 'DAILY-182', 'DAILY-183', 'DAILY-184', 'DAILY-186', 'DAILY-187'],
    turns: [
      {
        partnerId: 'Selamat sore, selamat datang di Hotel Nusantara. Ada yang bisa saya bantu?',
        partnerZh: '下午好，歡迎蒞臨群島飯店。請問有什麼可以為您服務的？',
        goalZh: '告知已訂房，預訂姓名是 Mei Lin',
        referenceId: 'Saya sudah pesan kamar. Pesanannya atas nama Mei Lin.',
        altResponses: ['Saya sudah memesan kamar atas nama Mei Lin.', 'Halo, saya sudah pesan kamar, atas nama Mei Lin.'],
        keywords: ['pesan', 'kamar', 'atas nama'],
        chunks: ['Saya sudah pesan kamar.', 'Pesanannya', 'atas nama Mei Lin.'],
        options: [
          { text: 'Saya sudah pesan kamar. Pesanannya atas nama Mei Lin.', quality: 'best', feedback: '標準櫃台報到句！atas nama＝以……的名義。' },
          { text: 'Air panasnya tidak berfungsi.', quality: 'wrong', feedback: '這句是反映熱水故障，還沒辦理入住呢。' },
          { text: 'Saya ingin memperpanjang masa inap.', quality: 'wrong', feedback: '這句是「我想延長住宿」，剛抵達應先報到。' }
        ],
        coachTip: '訂房也可用正式動詞 memesan（字根 pesan）。'
      },
      {
        partnerId: 'Terima kasih, Ibu Mei Lin. Pemesanan untuk dua malam sudah kami temukan.',
        partnerZh: '謝謝 Mei Lin 女士，我們找到您兩晚的預訂紀錄了。',
        goalZh: '詢問房間準備好了嗎，如果還沒能否在這裡寄放行李箱',
        referenceId: 'Apakah kamarnya sudah siap? Bisa titip koper di sini?',
        altResponses: ['Kamarnya sudah siap? Kalau belum, bisa titip koper di sini?', 'Apakah kamar sudah siap? Saya mau titip koper dulu.'],
        keywords: ['kamar', 'siap', 'titip', 'koper'],
        chunks: ['Apakah kamarnya sudah siap?', 'Bisa titip koper', 'di sini?'],
        options: [
          { text: 'Apakah kamarnya sudah siap? Bisa titip koper di sini?', quality: 'best', feedback: '超實用！titip（寄放／託管）是旅行必學神詞。' },
          { text: 'Kamar ini terlalu bising.', quality: 'wrong', feedback: '還沒進房間就說太吵不合情境喔。' },
          { text: 'Di mana saya bisa menukar uang?', quality: 'wrong', feedback: '這句是在問哪裡可以換錢。' }
        ],
        coachTip: 'titip 除了寄放行李（titip koper），日常也常用於「託朋友順便買東西」。'
      },
      {
        partnerId: 'Kamarnya sudah siap, Ibu. Ini kartu kuncinya, di lantai lima.',
        partnerZh: '房間已經準備好了。這是您的房卡，在五樓。',
        goalZh: '確認有沒有包含早餐，以及最晚幾點要退房',
        referenceId: 'Apakah sarapan sudah termasuk? Jam berapa saya harus check-out?',
        altResponses: ['Sarapannya sudah termasuk? Check-out jam berapa ya?', 'Apakah sudah termasuk sarapan? Jam berapa harus check-out?'],
        keywords: ['sarapan', 'termasuk', 'check-out'],
        chunks: ['Apakah sarapan sudah termasuk?', 'Jam berapa', 'saya harus check-out?'],
        options: [
          { text: 'Apakah sarapan sudah termasuk? Jam berapa saya harus check-out?', quality: 'best', feedback: '滿分！sudah termasuk（已包含）在住宿與帳單確認都超好用。' },
          { text: 'Bisa minta handuk tambahan?', quality: 'wrong', feedback: '這句是「可以多給一條毛巾嗎？」，尚未確認早餐與退房時間。' },
          { text: 'Tempat wisata ini buka setiap hari?', quality: 'wrong', feedback: '這句是在問景點是否每天開放。' }
        ],
        coachTip: 'check-in / check-out 在印尼所有飯店櫃台都通用，與印尼語句型自然結合。'
      },
      {
        partnerId: 'Sudah termasuk sarapan dari jam enam sampai sepuluh, dan check-out paling lambat jam dua belas siang.',
        partnerZh: '包含早餐（早上六點到十點），最晚中午十二點退房。',
        goalZh: '道謝並請櫃台推薦附近好吃的餐廳',
        referenceId: 'Terima kasih banyak. Bisa rekomendasikan tempat makan dekat sini?',
        altResponses: ['Terima kasih. Ada rekomendasi tempat makan dekat sini?', 'Makasih banyak, bisa rekomendasikan tempat makan dekat hotel?'],
        keywords: ['terima kasih', 'rekomendasi', 'tempat makan'],
        chunks: ['Terima kasih banyak.', 'Bisa rekomendasikan', 'tempat makan dekat sini?'],
        options: [
          { text: 'Terima kasih banyak. Bisa rekomendasikan tempat makan dekat sini?', quality: 'best', feedback: '親切得體！tempat makan＝吃飯的地方／餐廳。' },
          { text: 'Apakah ada biaya tambahan?', quality: 'wrong', feedback: '這句是問有無額外費用，漏掉詢問美食推薦。' },
          { text: 'Saya harus pulang dulu.', quality: 'wrong', feedback: '這句是聚會告辭說「我得先回去了」。' }
        ],
        coachTip: 'tempat + 動詞 是超好用的印尼語造詞法：tempat makan（餐廳）、tempat tidur（床）、tempat duduk（座位）。'
      }
    ]
  },
  {
    id: 'CONV-006',
    title: '朋友聊天：週末邀約與興趣閒聊',
    categoryCode: 'social_invites',
    categoryName: '邀約與社交',
    icon: '🎉',
    register: '非正式口語 (Santai)',
    difficulty: 2,
    setting: '你和剛認識的印尼朋友 Dini 聊天，聊聊興趣並相約週末喝咖啡吃飯。',
    partnerRole: '印尼朋友 (Dini)',
    relatedIds: ['CORE-016', 'CORE-029', 'CORE-030', 'DAILY-081', 'DAILY-082', 'DAILY-281', 'DAILY-283', 'DAILY-284', 'DAILY-293'],
    turns: [
      {
        partnerId: 'Hai! Gimana kabarnya? Akhir pekan biasanya kamu suka ngapain?',
        partnerZh: '嗨！最近好嗎？你週末平常喜歡做什麼呀？',
        goalZh: '回應很好，並說我喜歡看小說和喝咖啡',
        referenceId: 'Baik! Aku suka membaca novel dan minum kopi.',
        altResponses: ['Baik, terima kasih. Saya suka membaca novel dan minum kopi.', 'Kabar baik! Aku suka baca novel sama ngopi.'],
        keywords: ['baik', 'suka', 'novel', 'kopi'],
        chunks: ['Baik!', 'Aku suka', 'membaca novel dan minum kopi.'],
        options: [
          { text: 'Baik! Aku suka membaca novel dan minum kopi.', quality: 'best', feedback: '超自然！跟同齡朋友聊可以用 aku / kamu 讓距離更親近。' },
          { text: 'Mohon konfirmasi sebelum pukul tiga.', quality: 'wrong', feedback: '這句太商務正式了（「請在三點前確認」），朋友聊天不適用。' },
          { text: 'Perut saya sakit sejak tadi pagi.', quality: 'wrong', feedback: '這句是「我早上開始肚子痛」。' }
        ],
        coachTip: '同齡朋友間用 aku/kamu、ngopi（喝咖啡）、bareng（一起）會瞬間變得很地道！'
      },
      {
        partnerId: 'Wah, sama dong! Kamu ada waktu malam ini atau hari Sabtu?',
        partnerZh: '哇，跟我一樣耶！你今晚還是星期六有空嗎？',
        goalZh: '提議星期六一起喝咖啡吃飯',
        referenceId: 'Ayo kita minum kopi dan makan bareng hari Sabtu!',
        altResponses: ['Hari Sabtu aku ada waktu, mau makan bareng?', 'Yuk minum kopi bareng hari Sabtu!'],
        keywords: ['minum kopi', 'makan', 'Sabtu'],
        chunks: ['Ayo kita', 'minum kopi dan makan bareng', 'hari Sabtu!'],
        options: [
          { text: 'Ayo kita minum kopi dan makan bareng hari Sabtu!', quality: 'best', feedback: '熱情自然！ayo kita + 動詞表「我們一起……吧！」' },
          { text: 'Dokumen ini belum ditandatangani.', quality: 'wrong', feedback: '這句是商務用語「文件還沒簽署」。' },
          { text: 'Saya alergi terhadap obat ini.', quality: 'wrong', feedback: '這句是醫療情境「我對這藥過敏」。' }
        ],
        coachTip: '星期名稱首字母在印尼文一律大寫：Senin, Selasa, Rabu, Kamis, Jumat, Sabtu, Minggu。'
      },
      {
        partnerId: 'Asyik! Boleh, hari Sabtu aku bebas. Kita ketemu di mana?',
        partnerZh: '太棒了！可以呀，我週六有空。我們在哪裡碰面？',
        goalZh: '問要不要約在車站附近的咖啡店，並說到了互相通知一聲',
        referenceId: 'Bagaimana kalau di kedai kopi dekat stasiun? Kabari saya kalau sudah sampai.',
        altResponses: ['Gimana kalau di kafe dekat stasiun? Kabari ya kalau udah sampai.', 'Ketemu di kedai kopi dekat stasiun ya, kabari kalau sudah sampai.'],
        keywords: ['kedai kopi', 'stasiun', 'kabari'],
        chunks: ['Bagaimana kalau', 'di kedai kopi dekat stasiun?', 'Kabari saya kalau sudah sampai.'],
        options: [
          { text: 'Bagaimana kalau di kedai kopi dekat stasiun? Kabari saya kalau sudah sampai.', quality: 'best', feedback: '超有印尼味！kabari kalau sudah sampai 是朋友約會必說的話。' },
          { text: 'Maaf, saya tidak bisa ikut.', quality: 'wrong', feedback: '剛剛才答應週六見面，這裡突然婉拒就矛盾囉。' },
          { text: 'Harga ini sudah termasuk pajak?', quality: 'wrong', feedback: '這句是問價格是否含稅。' }
        ],
        coachTip: 'bagaimana kalau（口語 gimana kalau）是提出建議時最柔和不強迫的起手式。'
      },
      {
        partnerId: 'Oke, beres! Sampai ketemu hari Sabtu ya!',
        partnerZh: '好，搞定！星期六見囉！',
        goalZh: '說星期六見，祝你今天過得愉快',
        referenceId: 'Sampai jumpa hari Sabtu! Semoga harimu menyenangkan.',
        altResponses: ['Sampai ketemu hari Sabtu ya! Semoga harimu menyenangkan.', 'Oke, sampai jumpa Sabtu! Hati-hati di jalan.'],
        keywords: ['sampai', 'Sabtu', 'semoga'],
        chunks: ['Sampai jumpa', 'hari Sabtu!', 'Semoga harimu menyenangkan.'],
        options: [
          { text: 'Sampai jumpa hari Sabtu! Semoga harimu menyenangkan.', quality: 'best', feedback: '溫暖又道地！完美收尾朋友邀約。' },
          { text: 'Saya belum mengerti.', quality: 'wrong', feedback: '對方已確認約會，應道別祝福。' },
          { text: 'Bisa kurang sedikit, Bu?', quality: 'wrong', feedback: '這句是市場議價，不適合對朋友說。' }
        ],
        coachTip: '對熟朋友可以用 -mu（harimu＝你的一天），對長輩或客戶則用 Anda（hari Anda）。'
      }
    ]
  },
  {
    id: 'CONV-007',
    title: '商務交流：安排會議與確認報價',
    categoryCode: 'work_business',
    categoryName: '工作與商務',
    icon: '💼',
    register: '正式商務 (Formal Baku)',
    difficulty: 3,
    setting: '你與印尼合作夥伴 Hendra 先生安排會議時間、討論報價與會議紀錄跟進。',
    partnerRole: '印尼客戶 (Pak Hendra)',
    relatedIds: ['CORE-021', 'CORE-028', 'DAILY-221', 'DAILY-222', 'DAILY-223', 'DAILY-224', 'DAILY-234', 'DAILY-236'],
    turns: [
      {
        partnerId: 'Selamat pagi. Terima kasih sudah menghubungi kami. Ada hal yang ingin kita bahas?',
        partnerZh: '早安。謝謝您聯絡我們。請問有什麼事項想一起討論呢？',
        goalZh: '正式表示想安排一場會議，詢問星期四是否方便',
        referenceId: 'Saya ingin menjadwalkan rapat. Apakah hari Kamis cocok untuk Anda?',
        altResponses: ['Saya ingin menjadwalkan rapat, apakah hari Kamis cocok?', 'Kami ingin menjadwalkan rapat hari Kamis, apakah cocok untuk Anda?'],
        keywords: ['menjadwalkan', 'rapat', 'Kamis', 'cocok'],
        chunks: ['Saya ingin menjadwalkan rapat.', 'Apakah hari Kamis', 'cocok untuk Anda?'],
        options: [
          { text: 'Saya ingin menjadwalkan rapat. Apakah hari Kamis cocok untuk Anda?', quality: 'best', feedback: '專業得體！使用 ingin + 完整 meN-kan 動詞 menjadwalkan，展現正式商務語體。' },
          { text: 'Mau nongkrong bareng Kamis nggak?', quality: 'wrong', feedback: '太過隨性口語（nongkrong 是閒逛鬼混），商務場合應保持正式。' },
          { text: 'Saya cuma lihat-lihat dulu.', quality: 'wrong', feedback: '這句是逛街用語，不適用商務約會。' }
        ],
        coachTip: '商務信件與正式會議一律用 saya / kami / Anda 與完整詞綴動詞（menjadwalkan, mengirimkan, memastikan）。'
      },
      {
        partnerId: 'Hari Kamis pukul dua siang cocok untuk saya. Apakah penawarannya sudah siap?',
        partnerZh: '星期四下午兩點我方便。請問報價單準備好了嗎？',
        goalZh: '回覆今天就會寄出報價單，請對方查看附件',
        referenceId: 'Saya akan kirim penawaran hari ini. Tolong periksa lampirannya.',
        altResponses: ['Ya, saya akan mengirim penawaran hari ini. Mohon periksa lampirannya.', 'Penawaran akan saya kirim hari ini, tolong periksa lampirannya.'],
        keywords: ['kirim', 'penawaran', 'lampiran'],
        chunks: ['Saya akan kirim penawaran', 'hari ini.', 'Tolong periksa lampirannya.'],
        options: [
          { text: 'Saya akan kirim penawaran hari ini. Tolong periksa lampirannya.', quality: 'best', feedback: '俐落清楚！penawaran＝報價提案，lampiran＝附件。' },
          { text: 'Barangnya belum siap dikirim.', quality: 'wrong', feedback: '這句是說「貨還沒準備好寄出」，對方問的是報價單喔。' },
          { text: 'Saya tidak tahu.', quality: 'wrong', feedback: '直接回「我不知道」在商務溝通上不夠專業。' }
        ],
        coachTip: '商務禮貌升級：把 Tolong 換成 Mohon（懇請），語氣更顯專業尊重。'
      },
      {
        partnerId: 'Baik, kami akan meninjau usulan itu sebelum rapat hari Kamis.',
        partnerZh: '好的，我們會在星期四開會前審閱那份提案。',
        goalZh: '表示會跟進這件事，並確認數量細節',
        referenceId: 'Saya akan menindaklanjuti hal ini dan memastikan jumlahnya.',
        altResponses: ['Baik, saya akan menindaklanjuti hal ini. Saya ingin memastikan jumlahnya juga.', 'Terima kasih, saya akan menindaklanjuti dan membagikan catatan rapat.'],
        keywords: ['menindaklanjuti', 'memastikan', 'jumlah'],
        chunks: ['Saya akan menindaklanjuti', 'hal ini dan', 'memastikan jumlahnya.'],
        options: [
          { text: 'Saya akan menindaklanjuti hal ini dan memastikan jumlahnya.', quality: 'best', feedback: '高階商務實力！menindaklanjuti（跟進）是印尼職場超高頻詞彙。' },
          { text: 'Saya berubah pikiran.', quality: 'wrong', feedback: '這句是「我改變主意了」，會嚇到客戶喔！' },
          { text: 'Bayarnya bisa dipisah?', quality: 'wrong', feedback: '這句是餐廳拆帳用語。' }
        ],
        coachTip: '複合詞 tindak lanjut 加詞綴 meN-i 後連寫成 menindaklanjuti；tanda tangan 加 di-i 連寫成 ditandatangani。'
      },
      {
        partnerId: 'Terima kasih banyak atas persiapannya. Sampai jumpa hari Kamis.',
        partnerZh: '非常感謝您的準備。星期四見。',
        goalZh: '感謝對方合作，並說星期四見',
        referenceId: 'Terima kasih atas kerja samanya. Sampai jumpa hari Kamis.',
        altResponses: ['Sama-sama, terima kasih atas kerja samanya. Sampai jumpa hari Kamis.', 'Terima kasih banyak atas kerja samanya, Pak.'],
        keywords: ['terima kasih', 'kerja sama', 'Kamis'],
        chunks: ['Terima kasih', 'atas kerja samanya.', 'Sampai jumpa hari Kamis.'],
        options: [
          { text: 'Terima kasih atas kerja samanya. Sampai jumpa hari Kamis.', quality: 'best', feedback: '商務結尾滿分！注意名詞 kerja sama 分開寫，-nya 接在末尾。' },
          { text: 'Tidak usah repot.', quality: 'wrong', feedback: '這句是婉拒好意「不用麻煩了」，這裡應感謝合作。' },
          { text: 'Saya masih bingung.', quality: 'wrong', feedback: '這句是「我還是很困惑」。' }
        ],
        coachTip: '記住拼寫規則：kerja sama（合作，分寫）vs bekerja sama（合作動詞，分寫）。'
      }
    ]
  },
  {
    id: 'CONV-008',
    title: '緊急情況：藥局描述症狀與求助',
    categoryCode: 'health_emergency',
    categoryName: '健康與緊急情況',
    icon: '🏥',
    register: '清晰直接 (Clear Standard)',
    difficulty: 2,
    setting: '你在旅途中突然發燒肚子痛，前往印尼藥局（Apotek）說明症狀、確認過敏並問最近醫院。',
    partnerRole: '藥師 (Apoteker)',
    relatedIds: ['CORE-013', 'CORE-020', 'DAILY-262', 'DAILY-263', 'DAILY-267', 'DAILY-268', 'DAILY-270', 'DAILY-272', 'DAILY-273'],
    turns: [
      {
        partnerId: 'Selamat malam. Ada keluhan apa, Kak? Bisa saya bantu?',
        partnerZh: '晚上好。請問哪裡不舒服呢？我可以幫您什麼？',
        goalZh: '說明我現在需要幫忙，從昨晚開始發燒且頭暈',
        referenceId: 'Saya perlu bantuan sekarang. Saya demam sejak semalam dan kepala saya terasa pusing.',
        altResponses: ['Saya demam sejak semalam, kepala saya pusing.', 'Saya perlu bantuan, saya demam sejak semalam.'],
        keywords: ['demam', 'semalam', 'pusing'],
        chunks: ['Saya perlu bantuan.', 'Saya demam sejak semalam', 'dan kepala saya terasa pusing.'],
        options: [
          { text: 'Saya perlu bantuan sekarang. Saya demam sejak semalam dan kepala saya terasa pusing.', quality: 'best', feedback: '描述非常清楚！sejak semalam（自昨晚起）能讓藥師迅速判斷病程。' },
          { text: 'Saya senang mendengarnya.', quality: 'wrong', feedback: '這句是「聽到這消息很高興」，不合看病情境。' },
          { text: 'Saya mau beli dua kilo mangga.', quality: 'wrong', feedback: '這句是在買芒果，藥局沒有賣喔。' }
        ],
        coachTip: '看診必背三詞：demam（發燒）、pusing（頭暈）、sakit perut（肚子痛），搭配 sejak（自從）。'
      },
      {
        partnerId: 'Apakah Anda punya alergi terhadap obat tertentu?',
        partnerZh: '請問您對特定藥物有過敏嗎？',
        goalZh: '告知我對這個藥過敏，並問有沒有其他藥',
        referenceId: 'Saya alergi terhadap obat ini. Ada yang lain?',
        altResponses: ['Ya, saya alergi terhadap obat ini, ada obat yang lain?', 'Saya alergi obat ini, ada yang lain?'],
        keywords: ['alergi', 'obat', 'lain'],
        chunks: ['Saya alergi', 'terhadap obat ini.', 'Ada yang lain?'],
        options: [
          { text: 'Saya alergi terhadap obat ini. Ada yang lain?', quality: 'best', feedback: '保護自己最重要的句型！alergi terhadap + 過敏原。' },
          { text: 'Saya sudah sarapan.', quality: 'wrong', feedback: '這句只說吃過早餐，沒回答藥物過敏問題。' },
          { text: 'Tentu saja.', quality: 'wrong', feedback: '單回「當然」會讓藥師不清楚對哪種藥過敏喔。' }
        ],
        coachTip: '若有明確過敏藥物或食物（例如 kacang tanah 花生），建議先存成手機備忘錄以備不時之需。'
      },
      {
        partnerId: 'Baik, kalau begitu saya siapkan obat yang aman. Ini obatnya.',
        partnerZh: '好的，那我幫您準備安全的藥。這是您的藥。',
        goalZh: '詢問這個藥一天服用幾次',
        referenceId: 'Berapa kali sehari obat ini diminum?',
        altResponses: ['Obat ini diminum berapa kali sehari?', 'Bagaimana cara minum obat ini? Berapa kali sehari?'],
        keywords: ['berapa kali', 'sehari', 'diminum'],
        chunks: ['Berapa kali sehari', 'obat ini', 'diminum?'],
        options: [
          { text: 'Berapa kali sehari obat ini diminum?', quality: 'best', feedback: '非常關鍵！在印尼語中吃藥用 minum obat（配水喝）。' },
          { text: 'Kapan kita bisa bertemu lagi?', quality: 'wrong', feedback: '這句是社交約會用語，不適用藥局問用法。' },
          { text: 'Bisa bayar terpisah?', quality: 'wrong', feedback: '這句是問拆帳，應先確認服藥劑量。' }
        ],
        coachTip: '用藥安全提醒：實際劑量與就醫決定務必依現場合格藥師與醫師指示為準。'
      },
      {
        partnerId: 'Diminum tiga kali sehari sesudah makan. Jika demam tidak turun, sebaiknya periksa ke dokter.',
        partnerZh: '飯後一天三次。如果退燒不了，建議去給醫生看診。',
        goalZh: '道謝，並詢問最近的醫院在哪裡（我想看醫生）',
        referenceId: 'Terima kasih. Di mana rumah sakit terdekat? Saya ingin menemui dokter.',
        altResponses: ['Terima kasih banyak. Di mana rumah sakit terdekat?', 'Baik, di mana rumah sakit terdekat? Saya mau ke dokter.'],
        keywords: ['rumah sakit', 'terdekat', 'dokter'],
        chunks: ['Terima kasih.', 'Di mana rumah sakit terdekat?', 'Saya ingin menemui dokter.'],
        options: [
          { text: 'Terima kasih. Di mana rumah sakit terdekat? Saya ingin menemui dokter.', quality: 'best', feedback: '安全冷靜！rumah sakit terdekat＝最近的醫院。' },
          { text: 'Saya cuma lihat-lihat dulu.', quality: 'wrong', feedback: '這句是逛街用語，無法問到最近醫院位置。' },
          { text: 'Semoga harimu menyenangkan.', quality: 'wrong', feedback: '漏掉詢問最近醫院與看醫生的關鍵需求。' }
        ],
        coachTip: '緊急求助專線提示：在印尼遇緊急事故可請當地人協助撥打 112（綜合緊急救助）或 118/119（救護車）、110（警察）。'
      }
    ]
  }
];
