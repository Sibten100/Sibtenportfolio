"""Build the Notes (blog) pages from notes/src/*.md.

Run from the repository root:  python3 tools/build_notes.py
Needs:  pip install markdown

Each post is a Markdown file with a header like:
---
title: Post title
description: One or two sentences for Google and link previews.
date: 2026-12-12
tag: Packaging
cover_kicker: Packaging
cover_title: Short title for the cover image
draft: true            (optional: built, but left out of the list, home page and sitemap)
---
Cover images live in notes/covers/<slug>.jpg (1200x630).
"""
import glob, html, json, math, os, re, datetime
import markdown

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
B = 'https://sibtenportfolio.in'
AUTHOR = 'Sibten Bhorgamdawala'
E = html.escape
V = 'v=28'


def read(p):
    return open(os.path.join(ROOT, p), encoding='utf-8').read()


def write(p, s):
    open(os.path.join(ROOT, p), 'w', encoding='utf-8').write(s)


def parse(path):
    raw = open(path, encoding='utf-8').read()
    m = re.match(r'---\n(.*?)\n---\n(.*)', raw, re.S)
    meta = {}
    for line in m.group(1).splitlines():
        k, _, v = line.partition(':')
        meta[k.strip()] = v.strip().strip('"')
    body = m.group(2)
    meta['slug'] = os.path.splitext(os.path.basename(path))[0]
    meta['html'] = markdown.markdown(body, extensions=['extra', 'sane_lists'])
    meta['mins'] = max(1, math.ceil(len(re.findall(r'\w+', body)) / 200))
    meta['draft'] = meta.get('draft', '').lower() == 'true'
    d = datetime.date.fromisoformat(meta['date'])
    meta['nice_date'] = f'{d.day} {d.strftime("%B %Y")}'
    meta['cover'] = f'/notes/covers/{meta["slug"]}.jpg'
    return meta


def head(title, desc, url, image, og_type='website', extra=''):
    t = read('about.html')
    h = t[:t.index('<body')]
    h = re.sub(r'<title>[^<]*</title>', '<title>' + E(title) + '</title>', h)
    for prop in ('og:title',):
        h = re.sub(r'(<meta property="%s" content=")[^"]*' % prop, lambda m: m.group(1) + E(title), h)
    h = re.sub(r'(<meta name="description" content=")[^"]*', lambda m: m.group(1) + E(desc), h)
    h = re.sub(r'(<meta property="og:description" content=")[^"]*', lambda m: m.group(1) + E(desc), h)
    h = re.sub(r'(<meta property="og:url" content=")[^"]*', lambda m: m.group(1) + url, h)
    h = re.sub(r'(<link rel="canonical" href=")[^"]*', lambda m: m.group(1) + url, h)
    h = re.sub(r'(<meta property="og:image" content=")[^"]*', lambda m: m.group(1) + image, h)
    h = re.sub(r'(<meta property="og:image:alt" content=")[^"]*', lambda m: m.group(1) + E(title), h)
    h = h.replace('<meta property="og:type" content="website">', f'<meta property="og:type" content="{og_type}">')
    for a in ['favicon.ico', 'favicon.svg', 'favicon-32.png', 'apple-touch-icon.png', 'styles.css']:
        h = h.replace(f'href="{a}', f'href="/{a}')
    h = re.sub(r'\?v=\d+"', '?' + V + '"', h)
    return h.replace('</head>', extra + '</head>')


NAV = '<header class="nav" id="nav"><a class="logo" href="/"><img src="/assets/logo.svg" alt="Sibten Studio" width="190" height="40"></a></header>'
CTA = '''  <section class="band contact">
    <h2>Got something that needs <em>designing?</em></h2>
    <p class="lede">A pack, a brand, a listing or an ad. Tell me what it is and when you need it.</p>
    <div class="cta"><a class="btn dark" href="/contact">Get in touch</a><a class="btn" href="/work">See all work</a></div>
  </section>'''
FOOT = f'''<footer class="foot band" id="foot"></footer>
<script src="/content.js?{V}"></script>
<script src="/script.js?{V}"></script>
</body>
</html>
'''


def webp(u):
    return u[:-4] + '.webp' if u.endswith('.jpg') and os.path.exists(os.path.join(ROOT, u.lstrip('/')[:-4] + '.webp')) else u


def note_card(n, cls='note rv', lazy=True):
    return (f'<a class="{cls}" href="/notes/{n["slug"]}"><div class="note-img"><img src="{webp(n["cover"])}" alt="" loading="{"lazy" if lazy else "eager"}" decoding="async" width="1200" height="630"></div>'
            f'<div class="note-body"><span class="cat">{E(n["tag"])}</span><h3>{E(n["title"])}</h3><p>{E(n["description"])}</p>'
            f'<span class="note-meta">{n["nice_date"]} · {n["mins"]} min read</span></div></a>')


def build():
    notes = sorted((parse(p) for p in glob.glob(os.path.join(ROOT, 'notes/src/*.md'))), key=lambda n: (n['date'], n['title']), reverse=True)
    live = [n for n in notes if not n['draft']]

    for n in notes:
        url = f'{B}/notes/{n["slug"]}'
        ld = {"@context": "https://schema.org", "@type": "BlogPosting", "headline": n['title'], "description": n['description'],
              "image": B + n['cover'], "datePublished": n['date'], "dateModified": n.get('updated', n['date']),
              "author": {"@type": "Person", "name": AUTHOR, "url": B + "/about"},
              "publisher": {"@type": "Organization", "name": "Sibten Studio", "logo": {"@type": "ImageObject", "url": B + "/apple-touch-icon.png"}},
              "mainEntityOfPage": url}
        extra = f'<meta property="article:published_time" content="{n["date"]}">\n<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>\n'
        if n['draft']:
            extra += '<meta name="robots" content="noindex">\n'
        more = [m for m in live if m['slug'] != n['slug']][:2]
        body = f'''<body data-page="notes">
{NAV}
<main>
  <article class="band post">
    <header class="post-head">
      <a class="backlink" href="/notes">← All notes</a>
      <span class="cat">{E(n["tag"])}</span>
      <h1>{E(n["title"])}</h1>
      <p class="post-lede">{E(n["description"])}</p>
      <p class="note-meta">By <a href="/about">{AUTHOR}</a> · {n["nice_date"]} · {n["mins"]} min read</p>
    </header>
    <figure class="post-cover"><img src="{webp(n["cover"])}" alt="" width="1200" height="630" fetchpriority="high"></figure>
    <div class="post-body">
{n["html"]}
    </div>
    <aside class="post-author">
      <img src="/favicon.svg" alt="" width="56" height="56">
      <div><p><b>{AUTHOR}</b> runs Sibten Studio in Bangalore, designing packaging, brand identities, e-commerce images, ad creative and emailers.</p>
      <p><a href="/work">See the work</a> · <a href="/contact">Start a project</a></p></div>
    </aside>
  </article>
''' + (f'''  <section class="band tint">
    <div class="head"><h2>More <em class="s">notes</em></h2><a class="btn" href="/notes">All notes →</a></div>
    <div class="notes-grid">{"".join(note_card(m) for m in more)}</div>
  </section>
''' if more else '') + CTA + '\n</main>\n' + FOOT
        write(f'notes/{n["slug"]}.html', head(f'{n["title"]} | Sibten Studio', n['description'], url, B + n['cover'], 'article', extra) + body)

    # list page
    lst = f'''<body data-page="notes">
{NAV}
<main>
  <section class="band phead">
    <div><h1>Notes from the <em>studio</em></h1><p class="lede">Practical guides on packaging, listings, ads and emailers, from the work itself.</p></div>
  </section>
  <section class="band">
    <h2 class="vh">All notes</h2>
    <div class="notes-grid">{"".join(note_card(n, lazy=k > 1) for k, n in enumerate(live))}</div>
  </section>
{CTA}
</main>
{FOOT}'''
    desc = 'Practical guides on packaging design, Amazon listing images, ad creative and emailers from Sibten Studio, Bangalore.'
    write('notes.html', head('Notes — Sibten Studio', desc, B + '/notes', B + '/assets/og.jpg') + lst)

    # home teaser between markers
    idx = read('index.html')
    a, b = '<!-- notes:start -->', '<!-- notes:end -->'
    if a in idx:
        block = ''
        if live:
            block = f'''
  <section class="band">
    <div class="head"><h2>From the <em class="s">notes</em></h2><a class="btn" href="/notes">All notes →</a></div>
    <div class="notes-grid">{"".join(note_card(n) for n in live[:3])}</div>
  </section>
  '''
        idx = idx[:idx.index(a) + len(a)] + block + idx[idx.index(b):]
        write('index.html', idx)

    # sitemap: replace the notes block
    sm = read('sitemap.xml')
    sm = re.sub(r'  <url><loc>[^<]*/notes[^<]*</loc>(?:<lastmod>[^<]*</lastmod>)?</url>\n', '', sm)
    add = ''
    if live:
        add += f'  <url><loc>{B}/notes</loc><lastmod>{live[0]["date"]}</lastmod></url>\n'
        add += ''.join(f'  <url><loc>{B}/notes/{n["slug"]}</loc><lastmod>{n.get("updated", n["date"])}</lastmod></url>\n' for n in live)
    sm = sm.replace('</urlset>', add + '</urlset>')
    write('sitemap.xml', sm)
    print(f'built {len(notes)} notes ({len(live)} live, {len(notes) - len(live)} draft)')


if __name__ == '__main__':
    build()
