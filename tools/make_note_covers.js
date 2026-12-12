// Make 1200x630 cover images for Notes posts:  node tools/make_note_covers.js  (needs Playwright)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), SRC = path.join(ROOT, 'notes/src'), OUT = path.join(ROOT, 'notes/covers');
// Renders notes/covers/<slug>.png; convert to .jpg (quality ~86) before publishing.
const themes = [
  { bg: '#141414', fg: '#F4F0E8', acc: '#FF4D2E', logo: 'logo-white.svg' },
  { bg: '#E6DED0', fg: '#141414', acc: '#FF4D2E', logo: 'logo.svg' },
  { bg: '#F4F0E8', fg: '#141414', acc: '#FF4D2E', logo: 'logo.svg' },
];
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  const files = fs.readdirSync(SRC).filter(f => f.endsWith('.md')).sort();
  for (const [i, f] of files.entries()) {
    const raw = fs.readFileSync(path.join(SRC, f), 'utf8');
    const meta = Object.fromEntries(raw.split('---')[1].trim().split('\n').map(l => { const k = l.indexOf(':'); return [l.slice(0, k).trim(), l.slice(k + 1).trim().replace(/^"|"$/g, '')]; }));
    const t = themes[i % themes.length];
    const words = meta.cover_title.split(' '); const last = words.splice(-2).join(' ');
    const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
    await p.setContent(`<!DOCTYPE html><html><head><link href="https://fonts.googleapis.com/css2?family=Syne:wght@800&family=Instrument+Serif:ital@1&family=DM+Sans:wght@500;700&display=swap" rel="stylesheet">
<style>body{margin:0;width:1200px;height:630px;background:${t.bg};color:${t.fg};font-family:"DM Sans";position:relative;overflow:hidden}
.k{position:absolute;left:80px;top:72px;font:700 20px "DM Sans";letter-spacing:.14em;text-transform:uppercase;color:${t.acc}}
h1{position:absolute;left:80px;right:120px;top:130px;margin:0;font:800 86px/.95 Syne;letter-spacing:-.04em}
h1 em{font:italic 400 96px/1 "Instrument Serif";letter-spacing:-.01em;color:${t.acc}}
.l{position:absolute;left:80px;bottom:64px;height:46px}
.n{position:absolute;right:80px;bottom:70px;font:500 22px "DM Sans";opacity:.7}
.blob{position:absolute;right:-120px;top:-120px;width:380px;height:380px;border-radius:50%;background:${t.acc};opacity:.14}</style></head>
<body><div class="blob"></div><div class="k">Notes · ${esc(meta.cover_kicker)}</div><h1>${esc(words.join(' '))} <em>${esc(last)}</em></h1>
<img class="l" src="https://sibtenportfolio.in/assets/${t.logo}"><div class="n">sibtenportfolio.in/notes</div></body></html>`, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    const fit = await p.evaluate(() => { const h = document.querySelector('h1'); let s = 86; while (h.getBoundingClientRect().bottom > 470 && s > 50) { s -= 4; h.style.fontSize = s + 'px'; h.querySelector('em').style.fontSize = (s * 1.12) + 'px'; } return s; });
    const out = path.join(OUT, f.replace('.md', '.png'));
    await p.screenshot({ path: out });
    console.log(f, 'font', fit);
  }
  await b.close();
})();
