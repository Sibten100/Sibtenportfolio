// Bake the content that script.js draws (nav, footer, project cards, services, steps, skills...)
// into the HTML files, so pages don't jump while loading and search engines see the full page.
// script.js still redraws everything from content.js, so the site stays correct even if you forget
// to re-run this; it only makes the first paint match.
//
// Run from the repository root after changing content.js or rebuilding notes:
//   node tools/prerender.js          (needs Playwright with Chromium)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), http = require('http');
const ROOT = path.join(__dirname, '..');

const SELECTORS = ['#nav', '#foot', '#featured', '#projects', '#filters', '#count', '#svcs', '#steps', '#process',
  '#skills', '#aboutText', '#social', '#track', '#stackIn', 'div.grid[data-cat]'];
const SKIP = new Set(['project.html', 'experience.html']); // project.html depends on ?p=, experience.html is a redirect

const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.ico': 'image/x-icon' };
const server = http.createServer((q, s) => {
  let p = decodeURIComponent(new URL(q.url, 'http://x').pathname), f = path.join(ROOT, p);
  if (p.endsWith('/')) f = path.join(f, 'index.html'); else if (!path.extname(f) && fs.existsSync(f + '.html')) f += '.html';
  fs.readFile(f, (e, d) => { if (e) { s.writeHead(404); return s.end(); } s.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); s.end(d); });
});

// Find the element in the source text that opens with `openRe`, and replace what is between its tags.
function replaceInner(src, openRe, inner) {
  const m = openRe.exec(src); if (!m) return null;
  const tag = m[1], start = m.index + m[0].length;
  const re = new RegExp(`<${tag}[\\s>]|</${tag}>`, 'g'); re.lastIndex = start;
  let depth = 1, x;
  while ((x = re.exec(src))) { depth += x[0].startsWith('</') ? -1 : 1; if (!depth) return src.slice(0, start) + inner + src.slice(x.index); }
  return null;
}

(async () => {
  await new Promise(r => server.listen(0, r));
  const base = `http://127.0.0.1:${server.address().port}`;
  const files = [...fs.readdirSync(ROOT).filter(f => f.endsWith('.html') && !SKIP.has(f)),
    ...fs.readdirSync(path.join(ROOT, 'notes')).filter(f => f.endsWith('.html')).map(f => 'notes/' + f)];
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1366, height: 900 } });
  await page.route(/googletagmanager|google-analytics/, r => r.abort());
  for (const file of files) {
    const url = base + '/' + file.replace(/(index)?\.html$/, '');
    await page.goto(url, { waitUntil: 'load' });
    await page.waitForTimeout(300);
    const snap = await page.evaluate(sels => {
      const out = [];
      document.querySelectorAll('.rv.in').forEach(el => el.classList.remove('in'));
      for (const sel of sels) document.querySelectorAll(sel).forEach((el, i) => {
        const c = el.cloneNode(true);
        c.querySelectorAll('[style*="view-transition-name"]').forEach(n => n.style.viewTransitionName = '');
        out.push({ sel, i, id: el.id, cat: el.dataset.cat || '', tag: el.tagName.toLowerCase(), html: c.innerHTML });
      });
      const texts = [...document.querySelectorAll('[data-f]')].map(el => ({ f: el.dataset.f, t: el.textContent }));
      return { out, texts };
    }, SELECTORS);
    let src = fs.readFileSync(path.join(ROOT, file), 'utf8'), n = 0;
    for (const s of snap.out) {
      const open = s.id ? new RegExp(`<(${s.tag})\\b[^>]*\\bid="${s.id}"[^>]*>`)
        : new RegExp(`<(${s.tag})\\b[^>]*\\bdata-cat="${s.cat.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"[^>]*>`);
      const next = replaceInner(src, open, s.html);
      if (next !== null) { src = next; n++; }
    }
    for (const t of snap.texts) {
      src = src.replace(new RegExp(`(<[a-z]+\\b[^>]*\\bdata-f="${t.f}"[^>]*>)[^<]*(</)`), (m, a, b) => a + t.t.replace(/&/g, '&amp;').replace(/</g, '&lt;') + b);
    }
    fs.writeFileSync(path.join(ROOT, file), src);
    console.log(`${file}: ${n} blocks`);
  }
  await browser.close(); server.close();
})();
