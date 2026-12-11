# sibtenportfolio.in

Portfolio site for Sibten Bhorgamdawala. Plain HTML and CSS, hosted free on GitHub Pages.

## Before going live
1. In `index.html`, replace `your@email.com` (3 places) and the LinkedIn link.
2. Add images to the `images` folder with these names. Each one appears on its own:
   - `work-1.jpg` to `work-6.jpg` (packaging grid; then edit each "Project title" and the line under it)
   - `myntra.jpg`, `oryn.jpg`, `nuclr.jpg` (case studies)
   - `sibten.jpg` (your photo in About)
   Keep each image under about 500 KB (export at 1600px wide, JPG quality 75–80).

## Put it on GitHub Pages
1. Create a free account at github.com.
2. Click **New repository**. Name it `sibtenportfolio`, set it to **Public**, and click **Create**.
3. Click **uploading an existing file**, drag in everything in this folder (index.html, style.css, CNAME, README.md and the images folder), then click **Commit changes**.
4. Open **Settings → Pages**. Under *Source*, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
5. Under *Custom domain*, check that it says `sibtenportfolio.in` (the CNAME file sets this).

## Point your domain to GitHub
At the company you bought the domain from, open its DNS settings and add:

| Type  | Host / Name | Value                     |
|-------|-------------|---------------------------|
| A     | @           | 185.199.108.153           |
| A     | @           | 185.199.109.153           |
| A     | @           | 185.199.110.153           |
| A     | @           | 185.199.111.153           |
| CNAME | www         | YOUR-GITHUB-USERNAME.github.io |

Delete any other A or CNAME records on `@` or `www` (often a "parked" page from the registrar).

Wait from a few minutes up to 24 hours. Then go back to **Settings → Pages** and tick **Enforce HTTPS**.

## Updating later
Open the file on GitHub, click the pencil icon, edit and commit. The site updates in about a minute.
