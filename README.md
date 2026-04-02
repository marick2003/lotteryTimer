# 🌍 全球開獎倒數計時器 (Global Lottery Timer)

這是一個基於 **Vue 3 (Composition API)** 與 **TypeScript** 開發的高效能全球彩券開獎倒數計時器。

## 🚀 核心特色與效能優化 (High Performance)

在傳統的實作中，如果畫面上同時有 50 個倒數計時器，開發者可能會在每個元件內各自建立一個 `setInterval` 或 `requestAnimationFrame`。這會導致瀏覽器負載過高、頻繁觸發重繪，並可能造成記憶體洩漏 (Memory Leak)。

**本專案採用的最佳實踐：**
* **單一全域時間源 (Single Source of Truth)：** 全站只在背後運行 **1 個**計時器（透過 `useGlobalTime` 實作），統一更新一個全域的 `currentTime` 響應式狀態 (Ref)。
* **資料驅動視圖 (Data-Driven)：** 畫面上的各個 `<CountdownBlock>` 元件只負責訂閱 (Subscribe) 這個全域 `currentTime`。透過 Vue 的 `computed` 自動計算時間差並更新畫面，大幅降低 CPU 運算成本。

## 🛠 技術堆疊

- **框架:** Vue 3 (Script Setup)
- **型別系統:** TypeScript
- **樣式:** SCSS (Scoped & Global)
- **時間處理:** 原生 `Date` API 與 `Intl.DateTimeFormat` (處理跨國時區)

## 📂 檔案目錄結構與職責

```text
app/
├── app.vue                 # 應用程式主進入點，管理彩券資料列表與狀態
├── CountdownBlock.vue      # 獨立的倒數計時器 UI 元件
├── useGlobalTime.ts        # 共用組合式函式 (Composable)，提供全域唯一的目前時間
└── types.ts                # TypeScript 型別定義檔
```

---

## 🧩 核心模組說明

### 1. `app.vue` (主元件)
- **職責：** 儲存全域的彩券資料狀態 (`lotteries`)，並負責產生網格狀的排版將資料傳遞給子元件。
- **資料更新流：** 負責監聽每個倒數計時器的 `on-end` 事件。當收到某個彩券倒數結束的通知時，觸發 `fetchNextDraw(id)` 模擬向後端 API 請求下一期的開獎資料，並更新該彩券的 `targetTimestamp`，從而無縫銜接下一次倒數。

### 2. `CountdownBlock.vue` (倒數計時器元件)
- **職責：** 顯示單一彩券的標題、當地時間以及剩餘倒數時間。
- **Props：** 接收 `title` (名稱)、`targetTimestamp` (目標開獎絕對時間戳)、`timezone` (目標時區)。
- **時間轉換：** 使用內建的 `Intl.DateTimeFormat` 配合 `timeZone` 屬性，不需依賴龐大的第三方套件 (如 moment.js) 即可準確將目標時間轉為當地時間字串。
- **事件觸發：** 內部使用 `watch` 監聽 `isEnded` 計算屬性。當 `currentTime >= targetTimestamp` 時，元件會立刻向父組件 `emit('on-end')`。

### 3. `useGlobalTime.ts` (全域時間狀態)
- **職責：** 建立並維護全站唯一的計時器。
- **運作原理：** 宣告一個全域範圍的 `ref`（例如 `currentTime`）。在其內部透過 `requestAnimationFrame` 或是單一的 `setInterval` 每秒精確更新該時間戳，然後 return 給所有需要的元件使用。

### 4. `types.ts` (型別定義)
- **職責：** 集中管理專案內共用的 TypeScript 介面 (Interfaces)。
- **內容：** 包含 `Lottery` (彩券資料模型) 以及 `CountdownProps` (元件 Props 型別)，確保父子元件間資料傳遞的安全與編輯器智能提示。

---

## 🔄 資料與事件生命週期 (Life Cycle)

1. **[初始化]** `app.vue` 掛載，讀取伺服器傳來的初始資料列表 `lotteries`。
2. **[渲染]** `v-for` 產生多個 `CountdownBlock`，每個區塊取得自己的 `targetTimestamp`。
3. **[倒數進行中]** `useGlobalTime` 每秒更新 `currentTime`，觸發所有 `CountdownBlock` 內的 `computed` 重新計算 `displayCountdown` (格式化為 HH:MM:SS)。
4. **[倒數結束]** 當 `currentTime` 超過 `targetTimestamp`，`CountdownBlock` 的 `isEnded` 變為 `true`。
5. **[觸發更新]** `CountdownBlock` 觸發 `on-end` 事件。
6. **[API 請求]** `app.vue` 收到事件，執行 `fetchNextDraw` 請求新資料。
7. **[重啟倒數]** 新的 `targetTimestamp` 賦值後，`CountdownBlock` 自動恢復倒數狀態。

---

## 💡 未來擴充建議

- **自動重試機制：** 當 `fetchNextDraw` 發生網路錯誤時，可實作 Retry 機制 (例如 Exponential Backoff) 以避免畫面卡在「已開獎」。
- **時間校準 (Time Sync)：** 前端時間可能與伺服器時間存在誤差，可實作定期與伺服器對時 (Sync API) 以確保開獎時間絕對準確。
- **效能進階：** 當清單數量來到上百筆且不在可視範圍 (Viewport) 時，可搭配 `IntersectionObserver` 暫停看不見的元件渲染，進一步節省效能。