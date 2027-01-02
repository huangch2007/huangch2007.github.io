# huangch2007.github.io

個人網站。`probability/` 是機率筆記，`photonlab/` 和 `cv-research/` 是舊網址的轉址頁。

簡歷內容放在 `content/cv.zh.json`，英文版可另加 `content/cv.en.json`。改完內容後執行：

```bash
node tools/build.mjs
```

這會更新簡歷頁和 PDF，需要 Node.js 和 Google Chrome。這個 repo 和網站都是公開的，私人資料不要寫進來。

首頁目前是空白頁。封存的版本在標籤 `homepage-2026-12-27`，執行 `node tools/build.mjs --home` 也能重新產生。
