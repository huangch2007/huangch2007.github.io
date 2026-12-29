// 用法：node tools/build.mjs [--home] [--cv-dir content] [--out .]
// 讀取 cv.zh.json（必要時加 cv.en.json），產生簡歷頁和 PDF。加 --home 才會覆寫首頁。
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';

const here = dirname(fileURLToPath(import.meta.url));
const arg = (name, fallback) => {
  const i = process.argv.indexOf(name);
  return resolve(i < 0 ? fallback : process.argv[i + 1]);
};
const cvDir = arg('--cv-dir', join(here, '../content'));
const out = arg('--out', join(here, '..'));
const chrome = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const css = readFileSync(join(here, 'style.css'), 'utf8');

const esc = (s = '') => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const link = (url, text) => {
  if (!/^(https?:|mailto:|\/)/.test(url)) throw new Error(`連結格式不對：${url}`);
  return `<a href="${esc(url)}">${esc(text)}</a>`;
};
const page = (lang, title, body) => `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<link rel="icon" href="data:,">
<style>
${css}</style>
</head>
<body>
<main>
${body}
</main>
</body>
</html>
`;

// 網站是公開的，疑似私人資料要先由本人同意，再把該段文字列入 publicOk。
const PRIVATE = [/09\d{2}[-\s]?\d{3}[-\s]?\d{3}/, /\+886[-\s\d]{8,}/, /[A-Z][12]\d{8}/, /生日|出生|身分證|學號|地址|電話|手機|birth|student id|address|phone/i];
function checkPrivate(cv, file) {
  const ok = cv.publicOk ?? [];
  const walk = v => typeof v === 'string' ? [v] : v && typeof v === 'object' ? Object.values(v).flatMap(walk) : [];
  const { publicOk, ...rest } = cv;
  const hits = walk(rest).filter(s => PRIVATE.some(r => r.test(s)) && !ok.includes(s));
  if (hits.length) throw new Error(`${file} 有疑似私人資料，先確認能不能公開：\n${hits.join('\n')}`);
}

const heading = cv => `<h1>${esc(cv.name)}${cv.nameAlt ? ` <small>${esc(cv.nameAlt)}</small>` : ''}</h1>
${cv.headline ? `<p class="headline">${esc(cv.headline)}</p>` : ''}`;
const contact = cv => cv.contact?.length
  ? `<div class="contact">${cv.contact.map(c => `<span>${c.url ? link(c.url, c.text) : esc(c.text)}</span>`).join('')}</div>` : '';
const item = i => `<div class="item">
<div class="row"><h3>${i.url ? link(i.url, i.title) : esc(i.title)}</h3>${i.date ? `<span class="date">${esc(i.date)}</span>` : ''}</div>
${i.org ? `<p class="org">${esc(i.org)}</p>` : ''}${i.text ? `<p>${esc(i.text)}</p>` : ''}${i.points?.length ? `<ul>${i.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}
</div>`;

const T = {
  zh: { html: 'zh-Hant', path: 'cv', title: '簡歷', home: '回首頁', pdf: '下載 PDF', other: 'English' },
  en: { html: 'en', path: 'cv/en', title: 'CV', home: 'Home', pdf: 'Download PDF', other: '中文' },
};
const cvs = {};
for (const lang of ['zh', 'en']) {
  const file = join(cvDir, `cv.${lang}.json`);
  if (!existsSync(file)) continue;
  const cv = JSON.parse(readFileSync(file, 'utf8'));
  if (!cv.name || !cv.sections?.length) throw new Error(`${file} 缺少 name 或 sections`);
  checkPrivate(cv, file);
  cvs[lang] = cv;
}

for (const [lang, cv] of Object.entries(cvs)) {
  const t = T[lang], other = lang === 'zh' ? 'en' : 'zh', dir = join(out, t.path);
  mkdirSync(dir, { recursive: true });
  const html = page(t.html, `${cv.name} · ${t.title}`, `<nav><a href="/">${t.home}</a></nav>
<header>
${heading(cv)}
${contact(cv)}
${cv.summary ? `<p>${esc(cv.summary)}</p>` : ''}
<div class="actions"><a class="button" href="cv.pdf">${t.pdf}</a>${cvs[other] ? `<a href="/${T[other].path}/">${t.other}</a>` : ''}</div>
</header>
${cv.sections.filter(s => s.items?.length).map(s => `<section${s.compact ? ' class="compact"' : ''}>
<h2>${esc(s.title)}</h2>
${s.note ? `<p class="note">${esc(s.note)}</p>` : ''}
${s.items.map(item).join('\n')}
</section>`).join('\n')}`);
  writeFileSync(join(dir, 'index.html'), html);
  execFileSync(chrome, ['--headless', '--disable-gpu', '--no-pdf-header-footer', `--print-to-pdf=${join(dir, 'cv.pdf')}`, pathToFileURL(join(dir, 'index.html')).href], { stdio: 'pipe', timeout: 60000 });
}

const me = cvs.zh ?? cvs.en ?? { name: 'Chung-Hsuan Huang' };
const entry = (url, title, text) => item({ url, title, text });
const withHome = process.argv.includes('--home');
if (withHome) writeFileSync(join(out, 'index.html'), page('zh-Hant', me.name, `<header>
${heading(me)}
${me.summary ? `<p>${esc(me.summary)}</p>` : ''}
<div class="contact"><span>${link('https://github.com/huangch2007', 'GitHub')}</span></div>
${Object.keys(cvs).length ? `<div class="actions"><a class="button" href="/${T[cvs.zh ? 'zh' : 'en'].path}/">看簡歷</a><a href="/${T[cvs.zh ? 'zh' : 'en'].path}/cv.pdf">下載 PDF</a></div>` : ''}
</header>
<section>
<h2>專案</h2>
${entry('/cv-research/', '電腦視覺專案總覽', '六個專案的介紹與入口，包含互動教材、實驗和工具。')}
</section>
<section>
<h2>教材與筆記</h2>
${entry('/cv-from-zero/', 'CV 從零開始', '電腦視覺零基礎互動教學，共十二章。')}
${entry('/dl-playground/', '深度學習互動教材', '共十五章，從線性代數到 3D Gaussian Splatting。')}
${entry('/probability/', '機率筆記', '機率課第 8 到第 10 章的整理。')}
</section>`));
console.log(`完成：${[...(withHome ? ['首頁'] : []), ...Object.keys(cvs).map(l => `${T[l].path}/`)].join('、')}`);
