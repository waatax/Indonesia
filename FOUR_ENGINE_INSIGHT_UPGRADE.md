# 四引擎驅動之印尼語學習網站架構與 AI Prompt 工程落地報告

本文件記錄依據《四引擎驅動之語言學習網站架構與 Prompt 開發洞察報告》，對 `Indonesia` 專案（`Indo Learning Hub & Indo Quest`）所執行的完整系統工程升級、模組對映與自動化驗證規格。

---

## 1. 四大核心引擎與專案模組精準映射

| 引擎維度 | 理論來源 | 專案落地檔案與互動模組 |
|---|---|---|
| **語言習得引擎** | 《7天學會全球最難語言》（Daniel Tammet） | `ultra-engine.js` / `ultra-data.json`：50 高頻功能骨架詞、20 核心動詞核裂變、黃金起手式語塊替換裂變工作台、經典熟悉劇情（《小王子》《灰姑娘》）雙語零字典平行閱讀、報紙 3+ 次高頻活詞自動匯入工作台、三步防錯閉環 |
| **認知與練習引擎** | 《Ultralearning》（Scott Young） | 知識三欄分類器、學前預測盲測（Forward-Testing）、Direct-Then-Drill 五維 SVG 瓶頸雷達圖＋音調口腔模仿鑽研（Copycat Prosody）、閉卷主動提取 SRS＋視覺記憶術錨點、問題筆記本（Question-Book）、10 分鐘掙扎計時蘇格拉底費曼白板、雙週 A/B 實驗室、第 6 階結案三路徑分流 |
| **系統工程引擎** | 《馬斯克原理》（第一性原理 × 五步減法） | 馬斯克效用公式、五步工作法檢核、4 組真實用途「強調／排除法」（Emphasize/Exclude）目標精靈、學習「白痴指數」（投入小時 ÷ 可用句數）量化對比、10% 補回檢驗、反帕金森衝刺死線、無關自尊「壞消息優先」數據遙測（含 `Indo Quest` 跨站錯題遙測同步） |
| **人本動機引擎** | 《遊戲化實戰全書》（周郁凱 Octalysis） | `game-juice.js` / `ultra-engine.js`：八角框架策略資訊板（五大構面即時指標）、四階段玩家旅程自動偵測（發現→加入→攀登→結束）、巴托四型玩家（成就者／探索者／社交者／競技者）動態任務適配、自願開啟之「60 秒骨架詞裂變極速賽」（鄰近／前 10% 相對段位）、IKEA 效應個人語料資產與休養保護盾 |

---

## 2. 第 5 章 AI Prompt 工程與六大防錯紅線落地規格

位於 `#ultralearning-view` 之 **「🤖 AI Prompt 六紅線遙測艙」** 實作了完整的本機學習狀態注入與上線前防錯審查機制：

### 2.1 六大上下文遙測參數（Live Context Telemetry Variables）
1. `learnerStageAndGoal`：即時讀取八角四階段旅程位置與當前選定的減法裁剪目標、目標白痴指數。
2. `masteredSkeletonAndVerbs`：即時讀取本機已掌握的 50 骨架詞與已裂變 20 核心動詞子集，強制 AI 僅在已知骨架內做 `i+1` 擴展。
3. `knowledgeColumnTag`：標註當前模式屬於「概念／事實／程序」，自動切換引導策略。
4. `playerMotivationType`：注入學習者選定的巴托玩家類型（成就／探索／社交／競技）與對應白黑帽回饋語氣。
5. `errorTelemetryHistory`：自動彙整主站與 `Indo Quest` 累積的五維速率瓶頸與近期觸發的華語直譯陷阱（如 `bukan dokter`、`setengah` 半點、`D-M 詞序`）。
6. `struggleSafetyMargin`：鎖定 10 分鐘掙扎計時保護與單句生詞密度上限（`≤ 1` 個新實詞）。

### 2.2 五大核心場景標準化 Prompt 編譯器
- **模式一**：後設減法與白痴指數裁剪器（`pruner`）
- **模式二**：骨架詞與 Chunks 裂變教練（`skeleton_drill`）
- **模式三**：平行對照與不查字典引導師（`parallel_reader`）
- **模式四**：三步防錯與壞消息優先評審（`corrective_3step`）
- **模式五**：費曼白板與掙扎計時導師（`feynman_socratic`）

### 2.3 六大防錯紅線自動 Linter（`lintPromptAgainstRedLines`）
- **紅線一**：嚴防 HAL 9000 式目標衝突（語言真實性與壞消息遙測優先於討好安撫）
- **紅線二**：嚴防過度辯證效應（禁止空洞虛擬高分與廉價誇張讚美，聚焦 CD3 結構組合回饋）
- **紅線三**：禁止白帽轉黑帽懲罰語氣（禁止扣分／連勝歸零威脅，黑帽挑戰須由使用者自願開啟）
- **紅線四**：禁止局部優化與超前劇透（禁止炫技堆砌罕見同義詞，卡關先給場景線索保護掙扎空間）
- **紅線五**：強制執行三步防錯狀態機（修正後強制遮蔽答案並驗證閉書主動複述，禁止第一輪結束）
- **紅線六**：守住非災難性試錯底線（嚴控 `i+1` 生詞密度，將錯誤轉化為遙測數據）

---

## 3. 七套自動化驗證清單

每次推送 `main` 分支部署 GitHub Pages 前，GitHub Actions 均自動執行以下 7 套零回歸測試：

1. `node scripts/check_knowledge.cjs` — 全站 21 個視圖知識覆蓋、無障礙 SVG 圖解與語法檢查
2. `node scripts/test_quest.cjs` — Indo Quest 8 階段 120 關卡 447 題語音與教練診斷確效
3. `node scripts/test_quest_regressions.mjs` — 進度持久化、愛心、SRS 與全關卡無死路回歸驗證
4. `node scripts/test_tooltip.mjs` — 10,881 詞繁中即指即譯詞庫與印尼語詞綴還原引擎驗證
5. `node scripts/test_ultra.mjs` — 50 骨架、20 動詞、平行閱讀、報紙 3+ 過濾與遊戲化果汁驗證
6. `node scripts/test_sentence_first.mjs` — 短句優先 30/300/3,000+ 課綱、SM-2 SRS 與 8 大模式驗證
7. `node scripts/test_four_engine.mjs` — 四引擎白痴指數、報紙活詞匯入工作台閉環、嚴格三步閉書驗證、費曼蘇格拉底白板、八角四階段旅程、巴托四型玩家與 AI 六紅線 Linter 全量驗證
8. `node scripts/test_nine_source.mjs` — 九大來源大一統驗證（Tim Ferriss 12 句碰撞假人解剖、清野孝彌狀態句 A=B 與 9 秒千層派 `<1 秒` 提取、單語 Kamus ID、龍飛虎泡腦子六階段與 50% 無字幕門檻、Kazuma 重疊朗讀 WPM 與逆翻譯 20 遍朗讀、週日骨牌緩衝日免扣卡連勝銜接、粂原圭太郎 1 分鐘啟動與極限小抄、13 週螺旋藍圖與四大衝突協調矩陣、AI 三階協作指令閉環）
