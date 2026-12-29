# Yegor Creative — Reusable Mockup Template

This folder holds the single reusable static mockup generator for Yegor Creative local business proposals. Because its name starts with `_`, GitHub Pages (Jekyll) ignores it so template source files and configs are never published as public pages.

## Folder Layout
- `presets.mjs` — 5 category-flavored visual presets (`grooming-barber`, `food-bakery`, `auto-shop`, `home-contractor`, `pet-care`).
- `styles.css` & `main.js` — Shared mobile-first CSS and minimal accessible JS (mobile nav + demo form confirmation).
- `stock/` — Curated free-license Pexels stock photos optimized to WebP. Never copy photos from a business's Google or social pages.
- `configs/<slug>.json` — One config file per business holding all copy, colors, photos, hours, address, services, and SEO data.
- `build.mjs` — Zero-dependency Node.js generator that outputs self-contained static sites into `mockups/<slug>/`.
- `LOG.md` — Running log of all mockups and their status/sources.

## Create a New Mockup in Minutes
1. Copy an existing config from `_mockup-template/configs/` that matches the business category and save it as `_mockup-template/configs/<new-slug>.json`.
2. Update the business details in that single JSON file (name, slug, category, schemaType, colors, heroStyle, photos, address/serviceArea, phone, verified hours or `hoursVerified: false`, services, highlights, and only verified review themes).
3. Run:
   ```bash
   node _mockup-template/build.mjs <new-slug>
   ```
4. Preview locally with `python3 -m http.server 8000` and open `http://localhost:8000/mockups/<new-slug>/`.
5. Add a row to `_mockup-template/LOG.md`.

## Reuse a Declined Mockup for Another Lead
1. Delete the old output folder `mockups/<old-slug>/` and rename `_mockup-template/configs/<old-slug>.json` to `<new-slug>.json`.
2. Swap out **every** detail of the first business (name, slug, address, phone, rating, review count, hours, services, about copy, social/booking links, meta description, and stock photo picks if needed).
3. Rebuild with `node _mockup-template/build.mjs <new-slug>` and update `LOG.md`.

## When a Client Signs
1. Copy `mockups/<slug>/` into its own new private GitHub repo (all links and assets are relative and self-contained inside that folder).
2. Remove the `.proposal-bar` block and `<meta name="robots" content="noindex, nofollow">` from `index.html`, `services.html`, `about.html`, and `contact.html`.
3. Connect the client's custom domain (CNAME) on GitHub Pages and wire the contact form if desired.
4. Update `_mockup-template/LOG.md` with repo, domain, launch date, and plan.
