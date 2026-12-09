# 短句優先語言學習系統技術規格與七輪 PDCA 紀錄（Indonesia）

## 1. 專案辨識與方法論聲明

- **專案名稱**：`Indo Learning Hub & Indo Quest`（`Indonesia`）
- **目標語言**：印尼文（`id` / Bahasa Indonesia）
- **教學輔助語言**：繁體中文（`zh-TW`），完整保留原有雙語介面與所有既有模組。
- **方法論來源區分**：
  - **原始核心理念**：Kazu Languages (Kazuma) 所提倡之「短句優先（約 30 句核心溝通短句起步）→ 直接模仿母語發音 → 從句子反向理解文法與單字 → 問答成對與主動反覆開口」理念（參考來源：SB Creative 官方 [note 專訪](https://note.com/sbcrwebbooks/n/n95797a0a5dff) 與 [YouTube 訪談](https://www.youtube.com/watch?v=Q5GDR7P39GE)）。
  - **本專案獨立延伸**：本站之 30 個核心句型（`CORE-001`～`CORE-030`）、181 句核心延伸例句、300 個生活實用短句（`DAILY-001`～`DAILY-300`）、30 組句型產生器與自由造句矩陣（總組合容量 40,644 句）及 8 大多輪情境對話（`CONV-001`～`CONV-008`），均依印尼語教學原則獨立編寫，**並非 Kazu Languages 官方出版教材或原著轉載**。

---

## 2. 標準化跨專案資料結構與維護方式

所有教材集中編譯於 `sentences/curriculum-data.json`（由 `scripts/build_sentence_first_data.mjs` 產生），與使用者學習進度（`localStorage` 獨立 key `indo_kazu_progress_v1`，含 `schemaVersion: 1` 遷移機制）完全分離：

| 層級 | 檔案來源 | 識別碼規範 | 數量統計 |
|---|---|---|---|
| Level 1 核心句型 | `sentences/core30.mjs` | `CORE-001` ～ `CORE-030`（關聯 `linkedDailyId`） | 30 句型（9 大主題）+ 181 句自然延伸 |
| Level 2 生活短句 | `sentences/daily.mjs` | `DAILY-001` ～ `DAILY-300`（`cat-01` ～ `cat-15`） | 300 句（15 大情境 × 20 句） |
| Level 3 句型延伸 | `sentences/core30.mjs` + `build_sentence_first_data.mjs` | `PATTERN-001` ～ `PATTERN-030` + `MATRIX-ID-UNIVERSAL` | 30 專屬產生器（2,628 句）+ 全自由矩陣（38,016 句） |
| Mode H 情境對話 | `sentences/conversations.mjs` | `CONV-001` ～ `CONV-008` | 8 大實境 × 4–5 輪（共 33 輪） |

### 維護規則
1. `sentences/daily.mjs` 中的分類與列位置即為永久 ID（`DAILY-001`～`DAILY-300`），請**原地修訂文字、切勿任意重排順序**。
2. 修改 `sentences/daily.mjs`、`sentences/core30.mjs` 或 `sentences/conversations.mjs` 後，執行：
   ```bash
   node scripts/build_sentence_first_data.mjs
   node scripts/test_sentence_first.mjs
   ```

---

## 3. 七輪 PDCA 持續改善紀錄

### PDCA 1：現有專案分析
- **發現的問題**：既有專案為純前端靜態站（21 個視圖＋`quest/`），`check_knowledge.cjs` 強制斷言 21 個視圖不可增減；同時專案目錄中已有未追蹤的 `sentences/daily.mjs`（300 句底稿），內含 2 處零寬字元（`ker\u200Bja`、`ke\u200Bmarin`）與 1 處英文混入（`every day`）；且後續實測發現既有 `app.js:947` 存在 `alphaModule.syllable_patterns.map is not a function` 初始化崩潰。
- **改善方案**：將短句優先中心無縫掛載於 `#sentences-view`（保留既有 21 視圖與原站 60 句語句庫於獨立分頁），在 `#map-view` 增設直達入口，沿用既有 `indoAudioEngine`、`indo-lexicon.json`、`IndoGameJuice` 與 4 主題 CSS 變數。
- **實際修改內容**：修正 `sentences/daily.mjs` 3 處字元／文字瑕疵；設計零破壞整合架構與 GitHub Pages 部署白名單更新。
- **驗證結果**：5 套既有自動化測試全數通過。
- **尚未解決的限制**：進度僅存於本機瀏覽器 `localStorage`，無雲端跨裝置同步（提供 JSON 匯出／匯入替代）。

### PDCA 2：教材品質
- **發現的問題**：初版編譯後自動與人工抽檢發現 `DAILY-001` 非正式語體開頭小寫（`pagi!`）、部分字詞 IPA 母音 `e` 辨識不精確（`goreng`/`tiket`/`sebentar`）、`DAILY-044/057` 正式語體缺 `ber-`/`meN-` 詞綴、`DAILY-275/279/280` 緊急句三語體完全相同，以及 1 個漏譯單字 `ganti`。
- **改善方案**：補齊 `ganti` 詞彙 gloss；修正 `FRONT_E_WORDS` 音標清單；加強 `toFormal`／`toInformal` 印尼語詞綴與緊急語體規則並逐一全量掃描所有 2,628 組 Pattern 組合。
- **實際修改內容**：更新 `scripts/build_sentence_first_data.mjs` 並重建 `sentences/curriculum-data.json`。
- **驗證結果**：30 核心句、300 生活句、15×20 分類、100% 單字拆解覆蓋率、0 重複句、0 Placeholder、0 相同語體、2,628 組 Pattern 全數通過。
- **尚未解決的限制**：IPA 屬印尼語廣義音位標示（未涵蓋爪哇／巴里／蘇門答臘地區腔調細分），實務仍以母語語音示範為準。

### PDCA 3：學習功能
- **發現的問題**：文字輸入框（即時回憶、聽寫、口說替代輸入、轉換、自由造句、情境對話）原本僅能點按鈕送出、不支援 Enter 鍵；Mode B 篩選結果僅支援跳記憶卡與聽力，缺少直達口說抽練；自造句收藏本缺少刪除單筆功能。
- **改善方案**：為全部 6 個輸入欄位補上 Enter 送出事件；Mode B 新增「口說抽練」快捷按鈕；Mode G 造句本新增刪除鈕。
- **實際修改內容**：修改 `sentences/ui-app.mjs`。
- **驗證結果**：單元測試與真實瀏覽器逐一實操全部 8 大模式（Mode A–H）全數通過。
- **尚未解決的限制**：Web Speech API (`id-ID`) 依賴瀏覽器與麥克風權限，不支援時自動呈現打字比對與口說自評替代流程。

### PDCA 4：教學效率
- **發現的問題**：Mode A 核心 30 句開啟「即時主動回憶」時，上方印尼文原句與正式／口語區塊仍直接露出，容易無意偷看削弱提取效果；聽力選擇題缺少鍵盤快捷鍵；Dashboard 需更清楚區分「完成度」與「熟練度」。
- **改善方案**：於 Mode A 主動回憶作答前啟用 `.sf-masked-recall` 模糊遮罩；為聽力模式補上 `1`–`4` 選答、`R` 重播、`Enter` 下一題快捷鍵；於 Dashboard 加入完成度 vs 熟練度圖例並驗證「純瀏覽不判定掌握」與「高積壓複習自動調降新句量」。
- **實際修改內容**：更新 `sentences/ui-app.mjs`、`sentences/sentence-first.css`，以 `scripts/test_sentence_first.mjs` 實測驗證。
- **驗證結果**：主動回憶遮罩、SM-2 間隔演算法、錯題連對 2 次移出、積壓降載自適應計畫全數通過。
- **尚未解決的限制**：SM-2 採確定性經典參數（尚未導入需長期個人化擬合參數的 FSRS-5 最佳化器）。

### PDCA 5：UI/UX
- **發現的問題**：真實瀏覽器 `390x844` 手機實測發現頂部 `.header-controls` 造成約 `844px` 橫向溢出、`.gj-hud-dock` 浮動膠囊遮擋左下角標題與按鈕、從首頁進入 `#sentences-view` 時捲動未歸零，以及深色模式中 `.sf-skill-label` 對比度偏暗；同時原本手機底部導覽列塞入 7 顆按鈕過擠。
- **改善方案**：在 `styles.css` 讓手機版 `header` 與 `.header-controls` 自然換行；精簡 `.mobile-bottom-nav` 為 6 顆寬裕按鈕；將 `.gj-hud-dock` 移至手機右下精簡顯示並為 `.sf-app` 加底部留白；在 `openTab()` 補 `window.scrollTo(0, 0)`；將 `.sf-skill-label` 文字明確設為 `var(--text-main)`。
- **實際修改內容**：修改 `styles.css`、`game-juice.css`、`index.html`、`sentences/sentence-first.css`、`sentences/ui-app.mjs`。
- **驗證結果**：瀏覽器複測確認 `390x844` 水平捲動距離為 `0`（無橫向捲軸）、四主題與深色模式正常切換且對比清晰、跳轉後視窗精準置頂。
- **尚未解決的限制**：既有主站 `.gj-hud-dock` 為全站固定浮動元素，捲動時仍會浮於右下角局部文字上方（點擊可開護照面板，未破壞既有功能）。

### PDCA 6：技術品質
- **發現的問題**：真實瀏覽器實測揭露既有 `app.js:947` 對物件型態 `alphaModule.syllable_patterns` 直接呼叫 `.map()` 造成 `TypeError`，中斷了 `initEverydaySentencesModule`（原站 60 句語句庫空白）與 `initHeaderControls`（深色主題失效）；另需防止切換視圖時跟讀循環計時器與麥克風資源殘留，並保護 `localStorage` 寫入失敗提示。
- **改善方案**：修正 `app.js` 支援 `{ patterns: [...] }` 與陣列雙格式，並為各模組初始化加上 `safeInit` 錯誤隔離；於 `ui-app.mjs` 加入 `MutationObserver` 離頁自動停止循環與麥克風、離線狀態橫幅及儲存配額警示。
- **實際修改內容**：修改 `app.js`、`sentences/ui-app.mjs`、`sentences/sentence-first.css`、`.github/workflows/deploy.yml`。
- **驗證結果**：瀏覽器複測確認 `0 Console Errors`、`0 PageErrors`、`0` 個本機請求失敗；全站安全掃描零私鑰與追蹤碼；6 套自動化測試全數通過。
- **尚未解決的限制**：目前無 Service Worker 快取層，離線使用需於頁面已載入狀態下進行（瀏覽器快取與 `localStorage` 可保存已載入資料與進度）。

### PDCA 7：整體驗收（初學者真實流程）
- **發現的問題**：首輪實機瀏覽器走查完整初學者路徑時，定位出上述 `app.js` 初始化崩潰、原站 60 句未渲染、深色主題無反應與手機溢出等真實問題。
- **改善方案**：修復上述全部根因後進行第二輪瀏覽器全流程複測。
- **實際修改內容**：綜合 PDCA 5 & 6 之修復並重新驗證。
- **驗證結果**：初學者從首頁 Banner → 今日計畫（5/30 分鐘自適應切換）→ 方法論來源確認 → 核心 30 句遮罩主動回憶 → 生活 300 句搜尋與收藏 → 記憶卡翻面 SM-2 評分 → 聽力選義與聽寫 → 口說文字比對與跟讀 → 3,000+ 造句矩陣與自由造句陷阱診斷 → 8 大情境對話 → 原站 60 句保留 → 重新整理持久化確認 → 深色模式與 390px 手機無溢出，**全數驗證通過**。
- **尚未解決的限制**：本機專案無 ESLint / TypeScript / 打包建置工具鏈（純靜態 ESM 專案），已以 Node 語法驗證與 6 套自動化測試替代驗證。
