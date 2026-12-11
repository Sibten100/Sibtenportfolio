# sibtenportfolio.in

Portfolio site for Sibten Bhorgamdawala. Plain HTML, CSS and JavaScript, hosted on GitHub Pages.

## Pages
- `index.html` home · `work.html` all projects · `project.html?p=<slug>` one page per project
- `about.html` · `experience.html` · `contact.html`
- A Marketing page link appears automatically once `campaigns` in `content.js` has entries.

## Editing
- **All text, projects, skills, jobs, links:** `content.js` (on GitHub: open it, click the pencil, edit, Commit). The site updates in about a minute.
- **Project images:** `images/<project>/01.jpg, 02.jpg…` (JPG, 1600px wide). Reference them in that project's `cover` and `gallery`.
- **Card thumbnails:** `images/thumbs/<slug>.jpg` (1200×800). Set the project's `thumb` to use one; without it the card shows the `cover`.
- **Logo:** `assets/logo.svg` (dark), `assets/logo-white.svg` (for dark backgrounds), `assets/logo-mark.svg` / `favicon.svg` (icon only).
- **Look:** `styles.css`. **Behaviour:** `script.js`.
- **Custom domain:** `CNAME` contains `sibtenportfolio.in`.
