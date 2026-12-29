# Yegor Creative — Bespoke Mockup Generator

This folder generates fast, mobile-first, unlisted website proposals under `mockups/<slug>/`.
Each mockup is **100% self-contained** (relative links, local WebP images, local CSS & JS), so when a client signs, you can copy `mockups/<slug>/` straight into its own private GitHub Pages repo.

## Architecture (One Config + Reusable Theme Library)

- **`configs/<slug>.json`** — Single source of truth for each business's verified data: name, phone, address (or `isResidential: true` + `serviceArea`), verified hours (or `hoursVerified: false` -> "Call for hours"), services, verified review themes, booking link, stock photo keys, optional `heroHeadline` (supports `<em>` / `<br>`) & `heroBadges`, and `"theme": "<theme-id>"`.
- **`themes.mjs`** — Library of 25 bespoke, business-agnostic visual themes (unique hero layout, nav style, Google Font pairing, color tokens, section order, card/menu styles, and decorative motifs).
- **`styles.css` & `main.js`** — Mobile-first modular layout system (25 bespoke hero layouts, 5 nav styles, 5 services layouts, 4 review layouts, 3 story layouts, SVG wavy/scalloped dividers, infinite marquees, and giant wordmark footers) + subtle `prefers-reduced-motion`-safe scroll reveals.
- **`stock/`** — Free-license Pexels WebP stock photos only (never copy photos from a business's Google or social pages).
- **`build.mjs`** — Builds all configs (or a single `<slug>`) into `mockups/<slug>/`.

## Usage

```bash
# Build all mockups
node _mockup-template/build.mjs

# Build or update a single business
node _mockup-template/build.mjs <slug>
```

## Reusing a Declined Design for a New Lead

Because visual design lives in `themes.mjs` and business details live in `configs/<slug>.json`, reusing a declined mockup takes two minutes:

1. Create `_mockup-template/configs/<new-slug>.json` with the new lead's verified data and set `"theme": "<declined-theme-id>"`.
2. Delete the declined business's `configs/<old-slug>.json` and `mockups/<old-slug>/` folder (after Yegor's okay).
3. Run `node _mockup-template/build.mjs <new-slug>`.

Every detail of the first business is completely replaced while keeping the bespoke design.

## Turning a Signed Mockup into a Live Client Site

1. Copy `mockups/<slug>/` into a new private GitHub repo under Yegor's account.
2. Remove the `<div class="proposal-bar">...</div>` block and `<meta name="robots" content="noindex, nofollow">` from the 4 HTML files.
3. Connect the client's custom domain on GitHub Pages and log the launch in `LOG.md`.
