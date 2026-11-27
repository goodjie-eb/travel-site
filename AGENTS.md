# travel-site：協作 AI 指引

## 基本資訊與原則
- **用途**：分享旅行行程給同行親友（手機閱讀優先）。
- **Repo / 分支 / 網址**：`goodjie-eb/travel-site`（Public）／`main`／`https://goodjie-eb.github.io/travel-site/`
- **資料與風格原則**：絕不虛構日期、訂房、景點或交通；新增行程保留既有資料；只改當次要求，不順便改動其他頁面或配色；所有後續修改與更新一律沿用既有視覺風格、字樣與色票（詳見 `docs/style-guide.md`）。
- **溝通**：使用者不懂程式，一律用繁體中文白話、避免未解釋術語；需要她操作時一次只給一個具體步驟並寫明按鈕名稱；不要求安裝開發工具，檔案修改、檢查與發布由 AI 處理。
- **隱私與安全**：網站與原始碼皆公開。寫入訂房代號、證件、電話、地址等個資前必須先提醒並建議移除或遮蔽；`noindex` 僅請求搜尋引擎不收錄，不可宣稱私密；嚴禁將密碼、Token 或驗證碼放入檔案、提交記錄、Actions 或聊天。
- **接續協作**：若新對話無此 repo 權限，明確說明並逐步引導連接正確 GitHub 帳號，不可誤用其他帳號。

## 專案結構（原生靜態 HTML/CSS/JS，無框架或建置依賴）
- `site/index.html`：首頁、行前準備、住宿與行程容器（保留 `noindex, nofollow`）。
- `site/styles.css`：全站樣式（修改外觀、時間軸、照片或交通排版前，先讀 `docs/style-guide.md`）。
- `site/app.js`：選單、行前準備分頁切換、住宿與行程相簿放大預覽。
- `site/trips.js`：組合 `window.TRIP_DAYS` 並以安全的 `textContent` 渲染行程與清單勾選。
- `site/days/12-05.js` ～ `12-12.js`：每日行程資料（**新增或修改單日行程只需讀寫對應那一天**）。
- `site/assets/`：全站圖片與封面 SVG（使用簡短描述性檔名，例如 `1209-uji-1.png`）。
- `.github/workflows/pages.yml`：僅發布 `site/` 至 GitHub Pages（Source 須為 GitHub Actions，權限僅 `contents: read`、`pages: write`、`id-token: write`，保留 `workflow_dispatch`）。

## 開發與驗收規則
- **相對路徑**：站內資源一律用 `./styles.css`、`./assets/xxx.png`，禁止寫成 `/assets/...`（GitHub Pages 子路徑為 `/travel-site/`）。若有巢狀頁面須實測開啟與重新整理。
- **安全與 SEO**：每個 HTML 保留 `robots noindex, nofollow`（不用 `robots.txt` 全面封鎖）；行程文字一律用 `textContent`，不拼接 `innerHTML`。
- **分級驗收**：
  - 純文字或依既定格式增修 `site/days/*.js`：執行 `node --check` 與路徑/連結檢查，確認 Actions 成功即可。
  - 動到 CSS、版面或新增互動元件：另加手機（320–430px，無水平溢出、點擊區 ≥44px）與桌面預覽檢查，確認正式網址正常後才回報完成。無法檢查時須如實說明限制。

## 行程資料速查表（`site/days/12-XX.js`）
新增單日行程時直接套用下方結構，不需重讀 `site/trips.js`：
```js
(window.TRIP_DAYS ||= []).push({
  title: '12/9', subtitle: '宇治、奈良',
  // 分組行程改用 groups: [{ title: '組別', items: [...], reminders: [...] }]
  items: [
    {
      time: '08:00',            // 可加 highlightTime: true（紅底醒目時間）
      highlight: '大標',        // 黃色螢光筆粗體，獨立一行
      text: '單行一般說明',      // 可選
      photosBelowHeading: true, // 可選：把照片放在大標正下方
      photoMode: 'overlay',     // 多張照片必加；單張省略
      photos: [{ src: './assets/1209-spot-1.png', alt: '替代文字' }],
      notes: [
        '一般說明文字',
        { text: '地點名稱', href: 'https://maps.app.goo.gl/...' },
        { parts: ['前文 ', { text: '連結', href: 'https://...' }, { bold: '粗體' }] },
        { prefix: '預約時間：', emphasis: '18:30', suffix: '、5位' }, // 藍色重點時間
        { icon: '🚇', line: '搭 ', badge: '御堂筋線', badgeColor: 'brown|blue|purple|green|black', badgeSuffix: ' 普通車', route: 'A站→ B站', routeBelow: true, details: ['補充', { bold: '車費約 ¥240', suffix: ' (20分鐘)' }], followUp: { bold: '補充' } },
        { photoLabel: '插在段落間的相簿', photoMode: 'overlay', photos: [{ src: './assets/...', alt: '...' }] }
      ]
    }
  ],
  reminders: [
    '一般提醒',
    { prefix: '前往 ', text: '連結', href: 'https://...', suffix: ' 說明' },
    { bold: true, parts: ['前文', { highlight: '粉色螢光筆' }] },
    { prefix: '看時間 ', text: '請點', dialog: { title: '標題', items: [{ time: '13:40', text: '項目' }] } }
  ]
});
```
