# ComicLand website

A single static page (`index.html` + `privacy.html` + `assets/`) — no build step, no dependencies.

**Live at: https://app.comicland.net/**

Published via GitHub Pages, deploying from the `main` branch's root — any push to `main` goes live within a minute or two. `CNAME` in the repo root points the custom domain at Pages; the `comiclandapp.github.io/comicland-site/` URL still works too.

## Publishing setup (already done for this repo — kept for reference)

1. Create a new **public** GitHub repo (e.g. `comicland-site`), or reuse an existing one.
2. Copy `index.html`, `privacy.html`, and the `assets/` folder into the repo root and push:
   ```bash
   git init
   git add index.html privacy.html assets
   git commit -m "ComicLand site"
   git branch -M main
   git remote add origin git@github.com:<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. On GitHub: repo → **Settings** → **Pages** → under "Build and deployment", set **Source** to "Deploy from a branch", branch **main**, folder **/ (root)** → **Save**.
4. GitHub gives you a URL like `https://<your-username>.github.io/<repo-name>/` within a minute or two.

### Custom domain (already set up for this repo)
`app.comicland.net` is configured via the `CNAME` file in the repo root plus DNS pointed at GitHub Pages. To point a different domain instead: change (or add) the `CNAME` file to contain just that domain, and point its DNS at GitHub Pages (an `A` record to GitHub's IPs, or a `CNAME` record to `<your-username>.github.io` for a subdomain) — GitHub's Pages docs walk through the exact DNS records.

## Editing

- All copy is plain HTML in `index.html` — no template system, just edit the text directly.
- The "ComicLand" wordmark and the display headings ("Features", "About ComicLand", "Privacy Policy") are live text in Giraud, the apps' brand face, so edit them like any other text.
- The navigation rail (desktop) / top bar (phone), the colours and the fonts come from the shared ComicLand brand in `assets/brand/`, vendored from `comicland-coord/brand` with its `BRAND.lock`. Never edit those copies: change the source there and run `brand/sync.sh <this repo> assets/brand`. The site's own layer is `assets/site.css`. Before pushing, run `scripts/check-brand.sh` (it checks the copies against the lock and the `?v=` links; after editing `assets/site.css`, set its `?v=` in both pages to the first 12 hex digits of its sha256).
- Screenshots (`assets/img/screenshot-*.jpg`) are from the current build; swap in new ones the same way if the UI changes significantly.
- The "Download on the App Store" button is a plain styled link, not Apple's official badge — swap in Apple's actual SVG/PNG from their [marketing resources page](https://developer.apple.com/app-store/marketing/guidelines/) if you'd rather use that.
