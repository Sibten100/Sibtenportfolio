# sibtenportfolio.in

Portfolio site for Sibten Bhorgamdawala. Plain HTML, CSS and JavaScript, hosted on GitHub Pages.

## Pages
- `index.html` home · `work.html` all projects · `project.html?p=<slug>` one page per project
- `about.html` · `contact.html`
- A Marketing page link appears automatically once `campaigns` in `content.js` has entries.

## Editing
- **All text, projects, skills, jobs, links:** `content.js` (on GitHub: open it, click the pencil, edit, Commit). The site updates in about a minute.
- **Project images:** `images/<project>/01.jpg, 02.jpg…` (JPG, 1600px wide). Reference them in that project's `cover` and `gallery`.
- **Card thumbnails:** `images/thumbs/<slug>.jpg` (1200×800). Set the project's `thumb` to use one; without it the card shows the `cover`.
- **Logo:** `assets/logo.svg` (dark), `assets/logo-white.svg` (for dark backgrounds), `assets/logo-mark.svg` / `favicon.svg` (icon only).
- **Look:** `styles.css`. **Behaviour:** `script.js`.
- **Custom domain:** `CNAME` contains `sibtenportfolio.in`.

## Emailers

Emailer and interactive HTML files live in `emailers/`. A project with an `emailer` field in `content.js` shows a live preview (Phone / Desktop) on its page.

Before adding a new emailer, switch its links off so the portfolio never sends visitors to the brand's website:
- replace every `<a href="https://...">`, `mailto:` and merge tag (`{{...}}`, `[...]`) with `href="#"`,
- set any `productUrl` in its script to `"#"`,
- keep the small "links switched off" script just before `</body>` (copy it from an existing file).

The preview frame is also sandboxed (`sandbox="allow-scripts"`), so it cannot open new tabs or leave the page.

## Services, sharing and stats

- **Services** on the home page come from `services` and `steps` in `content.js`. A service's `cat` must match a project category; its "See the work" link opens Work filtered to it (e.g. `/work#Emailers`).
- **Share image** for WhatsApp/LinkedIn/X is `assets/og.jpg` (1200×630).
- **Google** reads `sitemap.xml` and `robots.txt`. Add new project slugs to `sitemap.xml`. The raw emailer files are kept out of search; their project pages are not.
- **Visitor stats:** paste a Google Analytics 4 Measurement ID into `analytics` in `content.js`. Email clicks and "Copy email" are tracked as events.

## Service pages

`packaging-design.html`, `brand-identity.html`, `amazon-listing-images.html`, `ad-creative.html` and `email-design.html` are landing pages for Google, linked from the home page, the Services menu item and the footer. Their text is plain HTML in each file (edit it there); the projects shown on each come from `content.js` by category. If you add a service page, also add it to `sitemap.xml`.

## Notes (blog)

Posts are Markdown files in `notes/src/` (see the header format in `tools/build_notes.py`). To publish one:
1. Add `notes/src/<slug>.md`. Use `draft: true` while it is being reviewed.
2. Make its cover: `node tools/make_note_covers.js`, then save the PNG as `notes/covers/<slug>.jpg`.
3. Build: `python3 tools/build_notes.py` (needs `pip install markdown`). This writes the post page, `notes.html`, the "From the notes" strip on the home page and the sitemap entries.

## Images (WebP)
The site serves WebP copies of every JPG in `images/`, plus 600px versions of the card thumbnails for phones.
After adding or replacing images, run `pip install pillow && python3 tools/make_webp.py`. Keep the JPGs: full-size links and share previews use them.

## Dark mode
The sun/moon button in the nav switches to an ink version of the site. The choice is saved per visitor; a one-line script in each page's head applies it before the page draws. Colours live in the `html[data-theme=dark]` block in `styles.css`.

## After editing content.js (important)
Pages ship with their content baked in, so they don't jump while loading and Google sees everything.
After changing `content.js`, or after `python3 tools/build_notes.py`, run:

    node tools/prerender.js

It needs Playwright with Chromium. If you forget, the site still shows the right content (script.js redraws it); the page just shifts a little while loading.

## Fonts
Syne, DM Sans and Instrument Serif are self-hosted in `assets/fonts/` (SIL Open Font License) and preloaded, instead of loading from Google Fonts.
