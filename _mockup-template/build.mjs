#!/usr/bin/env node
/**
 * Yegor Creative — Bespoke Static Mockup Generator (v2)
 * Usage:
 *   node _mockup-template/build.mjs            # builds all configs
 *   node _mockup-template/build.mjs <slug>     # builds a single business
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { THEMES, SLUG_TO_THEME } from "./themes.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");
const CONFIGS_DIR = path.join(__dirname, "configs");
const STOCK_DIR = path.join(__dirname, "stock");
const MOCKUPS_DIR = path.join(REPO_ROOT, "mockups");
const BASE_CSS = fs.readFileSync(path.join(__dirname, "styles.css"), "utf8");
const BASE_JS = fs.readFileSync(path.join(__dirname, "main.js"), "utf8");
const HIRE_URL = "https://yegorcreative.com/contact.html";

function esc(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderStars(rating) {
  const full = Math.round(Number(rating) || 5);
  return "★".repeat(Math.min(5, Math.max(1, full))) + "☆".repeat(Math.max(0, 5 - full));
}

function displayLocation(cfg) {
  if (cfg.isResidential) {
    return cfg.serviceArea || (cfg.area + ", NY");
  }
  return cfg.address || (cfg.area + ", NY");
}

function primaryCta(cfg, extraClass = "btn-primary") {
  if (cfg.bookingUrl) {
    return `<a class="btn ${extraClass}" href="${esc(cfg.bookingUrl)}" target="_blank" rel="noopener">${esc(cfg.bookingLabel || "Book Now")}</a>`;
  }
  return `<a class="btn ${extraClass}" href="contact.html">${esc(cfg.bookingLabel || "Request Appointment")}</a>`;
}

function buildJsonLd(cfg) {
  const ld = {
    "@context": "https://schema.org",
    "@type": cfg.schemaType || "LocalBusiness",
    name: cfg.name,
    description: cfg.metaDescription,
    telephone: cfg.phone,
  };
  if (cfg.isResidential) {
    ld.areaServed = cfg.serviceArea || (cfg.area + ", NY");
  } else if (cfg.addressParts) {
    ld.address = {
      "@type": "PostalAddress",
      streetAddress: cfg.addressParts.street,
      addressLocality: cfg.addressParts.city,
      addressRegion: cfg.addressParts.state || "NY",
      postalCode: cfg.addressParts.zip,
      addressCountry: "US",
    };
  }
  if (cfg.rating && cfg.reviewCount) {
    ld.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: String(cfg.rating),
      reviewCount: String(cfg.reviewCount),
    };
  }
  if (cfg.hoursVerified && Array.isArray(cfg.openingHoursSchema) && cfg.openingHoursSchema.length > 0) {
    ld.openingHours = cfg.openingHoursSchema;
  }
  if (cfg.socialLink && cfg.socialLink.startsWith("http")) {
    ld.sameAs = [cfg.socialLink];
  }
  return JSON.stringify(ld, null, 2);
}

function buildThemeCss(theme) {
  const t = theme.tokens;
  const vars = `:root {
  --bg: ${t.bg};
  --bg-alt: ${t.bgAlt};
  --surface: ${t.surface};
  --surface-2: ${t.surface2};
  --ink: ${t.ink};
  --ink-muted: ${t.inkMuted};
  --primary: ${t.primary};
  --primary-ink: ${t.primaryInk};
  --accent: ${t.accent};
  --accent-ink: ${t.accentInk};
  --hero-bg: ${t.heroBg};
  --hero-ink: ${t.heroInk};
  --border: ${t.border};
  --radius: ${t.radius};
  --radius-lg: ${t.radiusLg};
  --shadow: ${t.shadow};
  --proposal-bg: ${t.proposalBg};
  --proposal-ink: ${t.proposalInk};
  --proposal-btn-bg: ${t.proposalBtnBg};
  --proposal-btn-ink: ${t.proposalBtnInk};
  --font-display: ${theme.fontDisplay};
  --font-body: ${theme.fontBody};
}`;
  return BASE_CSS + "\n/* --- Theme: " + theme.id + " --- */\n" + vars + "\n" + (theme.customCss || "") + "\n";
}

function renderMotifTop(motif) {
  const stripMotifs = new Set([
    "barber-stripe",
    "caribbean-tile",
    "diner-checker",
    "garage-stripe",
    "tire-tread",
    "paint-swatches",
    "bakery-scallop"
  ]);
  if (stripMotifs.has(motif)) {
    return `<div class="motif-strip motif-${motif}" aria-hidden="true"></div>`;
  }
  return "";
}

function renderMotifIcon(motif) {
  switch (motif) {
    case "celestial-gold":
      return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2z" fill="currentColor"/></svg>`;
    case "paw-playful":
      return `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="7" cy="9" r="2.2"/><circle cx="12" cy="6.5" r="2.2"/><circle cx="17" cy="9" r="2.2"/><path d="M12 11.5c-3.2 0-5.5 2.4-5.5 4.8 0 1.6 1.2 2.7 2.8 2.7 1.1 0 1.9-.5 2.7-.5s1.6.5 2.7.5c1.6 0 2.8-1.1 2.8-2.7 0-2.4-2.3-4.8-5.5-4.8z"/></svg>`;
    case "botanical-leaf":
    case "botanical-arch":
      return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 20C5 11 11 5 20 4c-1 9-7 15-15 16z"/><path d="M5 20l8-8"/></svg>`;
    case "ember-glow":
      return `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2c2.5 3.2 6 6.4 6 11a6 6 0 11-12 0c0-2.4 1-4.5 2.4-6.2.2 1.7 1.1 2.9 2.2 3.2-.5-2.8.4-5.6 1.4-8z"/></svg>`;
    case "woven-braid":
      return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 8l4-4 4 4-4 4-4-4zm8 0l4-4 4 4-4 4-4-4zM8 16l4-4 4 4-4 4-4-4z"/></svg>`;
    case "european-rule":
      return `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3l2 4h4l-3 3 1 4-4-2-4 2 1-4-3-3h4l2-4z"/></svg>`;
    default:
      return "";
  }
}

function renderHoursBlock(cfg) {
  if (cfg.hoursVerified && Array.isArray(cfg.hours) && cfg.hours.length > 0) {
    const rows = cfg.hours
      .map((h) => `<li><span class="day">${esc(h.day)}</span><span class="time">${esc(h.time)}</span></li>`)
      .join("");
    return `<ul class="hours-list">${rows}</ul>`;
  }
  return `<div class="hours-call">
    <p><strong>Call for hours</strong></p>
    <p class="muted">Hours can vary by day and season. Call <a href="${esc(cfg.phoneHref)}">${esc(cfg.phone)}</a> for current availability.</p>
  </div>`;
}

function renderMapEmbed(cfg) {
  const q = encodeURIComponent(cfg.mapQuery);
  const title = cfg.isResidential
    ? "Service area map for " + cfg.name + " in " + (cfg.serviceArea || cfg.area)
    : "Google Maps location for " + cfg.name;
  return `<div class="map-frame">
    <iframe title="${esc(title)}" src="https://www.google.com/maps?q=${q}&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
  </div>`;
}

function renderHeader(cfg, theme, activePage) {
  const servicesLabel = cfg.servicesNavLabel || "Services";
  const navItems = [
    { href: "index.html", label: "Home", id: "home" },
    { href: "services.html", label: servicesLabel, id: "services" },
    { href: "about.html", label: "About", id: "about" },
    { href: "contact.html", label: "Contact", id: "contact" }
  ];
  const linksHtml = navItems
    .map((n) => `<li><a href="${n.href}"${activePage === n.id ? ' aria-current="page"' : ""}>${esc(n.label)}</a></li>`)
    .join("");
  const icon = renderMotifIcon(theme.motif);
  const ctaLink = cfg.bookingUrl
    ? `<li><a class="nav-cta" href="${esc(cfg.bookingUrl)}" target="_blank" rel="noopener">${esc(cfg.bookingLabel || "Book Now")}</a></li>`
    : `<li><a class="nav-cta" href="${esc(cfg.phoneHref)}">${esc(cfg.phone)}</a></li>`;

  return `<div class="proposal-bar" role="region" aria-label="Website proposal notice">
  <div class="proposal-bar-inner">
    <p class="proposal-text">Website proposal for <strong>${esc(cfg.logoText || cfg.name)}</strong> by Yegor Creative</p>
    <a class="proposal-cta" href="${HIRE_URL}" target="_blank" rel="noopener">Hire me</a>
  </div>
</div>
${renderMotifTop(theme.motif)}
<header class="site-header nav-${theme.navStyle}">
  <div class="nav-inner">
    <a class="brand-mark" href="index.html">${icon}<span>${esc(cfg.logoText || cfg.name)}</span></a>
    <nav aria-label="Primary navigation">
      <ul class="nav-links">
        ${linksHtml}
        ${ctaLink}
      </ul>
    </nav>
    <button class="nav-toggle" type="button" data-nav-toggle aria-expanded="false" aria-controls="mobile-nav">Menu</button>
  </div>
  <div class="mobile-drawer" id="mobile-nav" data-mobile-drawer>
    <ul>
      ${linksHtml}
      <li><a href="${esc(cfg.phoneHref)}">Call ${esc(cfg.phone)}</a></li>
    </ul>
  </div>
</header>`;
}

function renderHero(cfg, theme) {
  const heroImg = "img/" + cfg.photos.hero + ".webp";
  const secImg = "img/" + cfg.photos.secondary + ".webp";
  const loc = displayLocation(cfg);
  const hoursLine = cfg.hoursVerified ? cfg.hoursShort : "Call for hours";
  const ratingText = `${cfg.rating} ★ (${cfg.reviewCount} Google reviews)`;
  const icon = renderMotifIcon(theme.motif);

  switch (theme.heroLayout) {
    case "fullbleed-cinema":
      return `<section class="hero hero-fullbleed-cinema">
  <img class="hero-bg-img" src="${heroImg}" alt="${esc(cfg.photos.altHero)}" width="1200" height="800">
  <div class="container">
    <div class="hero-cinema-box">
      <span class="eyebrow">${icon}${esc(cfg.category)} · ${esc(cfg.area)}, NY</span>
      <h1 class="hero-title">${esc(cfg.tagline)}</h1>
      <p class="hero-sub">${esc(cfg.heroSubtitle)}</p>
      <div class="btn-group">
        ${primaryCta(cfg, "btn-accent")}
        <a class="btn btn-outline" href="${esc(cfg.phoneHref)}">Call ${esc(cfg.phone)}</a>
      </div>
    </div>
    <div class="hero-cinema-stats">
      <div class="hero-cinema-stat"><strong>${esc(cfg.rating)} ★ Google Rating</strong><span>${esc(cfg.reviewCount)} local reviews</span></div>
      <div class="hero-cinema-stat"><strong>Hours</strong><span>${esc(hoursLine)}</span></div>
      <div class="hero-cinema-stat"><strong>${cfg.isResidential ? "Service Area" : "Location"}</strong><span>${esc(loc)}</span></div>
    </div>
  </div>
</section>`;

    case "streetwear-brutal":
      return `<section class="hero hero-streetwear-brutal">
  <div class="container">
    <div class="brutal-grid">
      <div>
        <span class="hero-sticker">${esc(ratingText)}</span>
        <h1 class="hero-title">${esc(cfg.tagline)}</h1>
        <p class="hero-sub">${esc(cfg.heroSubtitle)}</p>
        <div class="btn-group">
          ${primaryCta(cfg, "btn-primary")}
          <a class="btn ${theme.isDark ? "btn-outline" : "btn-accent"}" href="${esc(cfg.phoneHref)}">Call ${esc(cfg.phone)}</a>
        </div>
        <div class="hero-meta-strip">
          <span><strong>${cfg.isResidential ? "Area:" : "Shop:"}</strong> ${esc(loc)}</span>
          <span><strong>Hours:</strong> ${esc(hoursLine)}</span>
        </div>
      </div>
      <div class="brutal-photo-frame">
        <img src="${heroImg}" alt="${esc(cfg.photos.altHero)}" width="900" height="675">
      </div>
    </div>
  </div>
  <div class="ticker-band" aria-hidden="true">${esc(cfg.logoText)} • ${esc(cfg.area.toUpperCase())} NY • ${esc(cfg.rating)}★ RATED • ${esc(cfg.phone)} • ${esc(cfg.category.toUpperCase())}</div>
</section>`;

    case "bento":
      return `<section class="hero hero-bento">
  <div class="container">
    <div class="bento-hero-grid">
      <div class="bento-tile bento-tile-main">
        <div>
          <span class="eyebrow">${icon}${esc(cfg.category)} · ${esc(cfg.area)}, NY</span>
          <h1 class="hero-title">${esc(cfg.tagline)}</h1>
          <p class="hero-sub muted">${esc(cfg.heroSubtitle)}</p>
        </div>
        <div class="btn-group">
          ${primaryCta(cfg, "btn-primary")}
          <a class="btn btn-outline" href="${esc(cfg.phoneHref)}">Call ${esc(cfg.phone)}</a>
        </div>
      </div>
      <div class="bento-tile bento-tile-photo">
        <img src="${heroImg}" alt="${esc(cfg.photos.altHero)}" width="900" height="720">
      </div>
      <div class="bento-sub-row">
        <div class="bento-tile bento-tile-accent">
          <div class="bento-stat-num">${esc(cfg.rating)}★</div>
          <strong>${esc(cfg.reviewCount)} Google Reviews</strong>
          <p class="muted" style="font-size:0.88rem;margin-top:4px;">${cfg.area === "Rochester" ? "Trusted across Greater Rochester" : "Trusted across " + esc(cfg.area) + " &amp; Rochester"}</p>
        </div>
        <div class="bento-tile">
          <span class="eyebrow" style="margin-bottom:6px;">Hours</span>
          <p style="font-weight:700;margin-bottom:6px;">${esc(hoursLine)}</p>
          <p class="muted" style="font-size:0.86rem;">${esc(loc)}</p>
        </div>
      </div>
      <div class="bento-tile" style="display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;">
        <div>
          <span class="eyebrow" style="margin-bottom:4px;">Direct Line</span>
          <p style="font-weight:700;font-size:1.1rem;margin:0;"><a href="${esc(cfg.phoneHref)}" style="text-decoration:none;">${esc(cfg.phone)}</a></p>
        </div>
        <a class="btn btn-accent" href="services.html">Explore ${esc(cfg.servicesNavLabel || "Services")} →</a>
      </div>
    </div>
  </div>
</section>`;

    case "editorial-split":
      return `<section class="hero hero-editorial-split">
  <div class="container">
    <div class="editorial-grid">
      <div>
        <span class="eyebrow">${icon}${esc(cfg.category)} — ${esc(cfg.area)}, NY</span>
        <h1 class="hero-title">${esc(cfg.tagline)}</h1>
        <p class="hero-sub muted">${esc(cfg.heroSubtitle)}</p>
        <div class="btn-group">
          ${primaryCta(cfg, "btn-primary")}
          <a class="btn btn-outline" href="${esc(cfg.phoneHref)}">Call ${esc(cfg.phone)}</a>
        </div>
        <div class="hero-meta-strip muted">
          <span><strong class="stars">★★★★★</strong> ${esc(cfg.rating)} (${esc(cfg.reviewCount)} reviews)</span>
          <span>${esc(hoursLine)}</span>
          <span>${esc(loc)}</span>
        </div>
      </div>
      <div class="editorial-photo-wrap">
        <img src="${heroImg}" alt="${esc(cfg.photos.altHero)}" width="800" height="880">
        <div class="editorial-caption">
          <span>${esc(cfg.logoText)}</span>
          <span>${esc(cfg.area)}, NY</span>
        </div>
      </div>
    </div>
  </div>
</section>`;

    case "collage-magazine":
      return `<section class="hero hero-collage-magazine">
  <div class="container">
    <div class="collage-grid">
      <div>
        <div class="rating-pill" style="margin-bottom:16px;"><span class="stars">${renderStars(cfg.rating)}</span> ${esc(ratingText)}</div>
        <h1 class="hero-title">${esc(cfg.tagline)}</h1>
        <p class="hero-sub muted">${esc(cfg.heroSubtitle)}</p>
        <div class="btn-group">
          ${primaryCta(cfg, "btn-primary")}
          <a class="btn btn-accent" href="${esc(cfg.phoneHref)}">Call ${esc(cfg.phone)}</a>
        </div>
        <div class="hero-meta-strip muted">
          <span><strong>${cfg.isResidential ? "Serving:" : "Visit:"}</strong> ${esc(loc)}</span>
          <span><strong>Hours:</strong> ${esc(hoursLine)}</span>
        </div>
      </div>
      <div class="collage-stack">
        <div class="collage-primary">
          <img src="${heroImg}" alt="${esc(cfg.photos.altHero)}" width="900" height="720">
        </div>
        <div class="collage-secondary">
          <img src="${secImg}" alt="${esc(cfg.photos.altSecondary)}" width="600" height="450">
        </div>
      </div>
    </div>
  </div>
</section>`;

    case "luxe-center":
      return `<section class="hero hero-luxe-center">
  <div class="container">
    <div class="luxe-header">
      <span class="eyebrow">${icon}${esc(cfg.category)} · ${esc(cfg.area)}, NY</span>
      <h1 class="hero-title">${esc(cfg.tagline)}</h1>
      <p class="hero-sub muted">${esc(cfg.heroSubtitle)}</p>
      <div class="btn-group">
        ${primaryCta(cfg, "btn-primary")}
        <a class="btn btn-outline" href="${esc(cfg.phoneHref)}">Call ${esc(cfg.phone)}</a>
      </div>
    </div>
    <div class="luxe-arch-wrap">
      <div class="luxe-arch">
        <img src="${heroImg}" alt="${esc(cfg.photos.altHero)}" width="1100" height="620">
      </div>
      <div class="luxe-float-bar">
        <span><span class="stars">★</span> ${esc(ratingText)}</span>
        <span>${esc(hoursLine)}</span>
        <span>${esc(loc)}</span>
      </div>
    </div>
  </div>
</section>`;

    case "minimal-swiss":
      return `<section class="hero hero-minimal-swiss">
  <div class="container">
    <div class="swiss-top">
      <div>
        <span class="eyebrow">${esc(cfg.category)} / ${esc(cfg.area)}, NY</span>
        <h1 class="hero-title" style="margin-bottom:0;">${esc(cfg.tagline)}</h1>
      </div>
      <div>
        <p class="muted" style="margin-bottom:18px;">${esc(cfg.heroSubtitle)}</p>
        <div class="btn-group">
          ${primaryCta(cfg, "btn-primary")}
          <a class="btn btn-outline" href="${esc(cfg.phoneHref)}">${esc(cfg.phone)}</a>
        </div>
      </div>
    </div>
    <div class="swiss-photo">
      <img src="${heroImg}" alt="${esc(cfg.photos.altHero)}" width="1200" height="520">
    </div>
    <div class="hero-meta-strip muted" style="justify-content:space-between;">
      <span><strong>${esc(cfg.rating)} ★</strong> (${esc(cfg.reviewCount)} Google reviews)</span>
      <span>${esc(hoursLine)}</span>
      <span>${esc(loc)}</span>
    </div>
  </div>
</section>`;

    case "playful-organic":
      return `<section class="hero hero-playful-organic">
  <div class="container">
    <div class="organic-grid">
      <div>
        <span class="rating-pill" style="margin-bottom:14px;">${icon}<span class="stars">${renderStars(cfg.rating)}</span> ${esc(ratingText)}</span>
        <h1 class="hero-title">${esc(cfg.tagline)}</h1>
        <p class="hero-sub muted">${esc(cfg.heroSubtitle)}</p>
        <div class="btn-group">
          ${primaryCta(cfg, "btn-primary")}
          <a class="btn btn-outline" href="${esc(cfg.phoneHref)}">Call ${esc(cfg.phone)}</a>
        </div>
        <div class="hero-meta-strip muted">
          <span>${esc(hoursLine)}</span>
          <span>${esc(loc)}</span>
        </div>
      </div>
      <div class="organic-photo">
        <img src="${heroImg}" alt="${esc(cfg.photos.altHero)}" width="900" height="760">
      </div>
    </div>
  </div>
</section>`;

    case "dark-moody":
      return `<section class="hero hero-dark-moody">
  <div class="container">
    <div class="moody-grid">
      <div>
        <span class="eyebrow">${icon}${esc(cfg.category)} · ${esc(cfg.area)}, NY</span>
        <h1 class="hero-title">${esc(cfg.tagline)}</h1>
        <p class="hero-sub muted">${esc(cfg.heroSubtitle)}</p>
        <div class="btn-group">
          ${primaryCta(cfg, "btn-primary")}
          <a class="btn btn-outline" href="${esc(cfg.phoneHref)}">Call ${esc(cfg.phone)}</a>
        </div>
        <div class="hero-meta-strip muted">
          <span><strong class="stars">★</strong> ${esc(ratingText)}</span>
          <span>${esc(hoursLine)}</span>
          <span>${esc(loc)}</span>
        </div>
      </div>
      <div class="moody-photo">
        <img src="${heroImg}" alt="${esc(cfg.photos.altHero)}" width="900" height="760">
      </div>
    </div>
  </div>
</section>`;

    case "industrial-garage":
      return `<section class="hero hero-industrial-garage">
  <div class="container">
    <div class="garage-grid">
      <div>
        <span class="eyebrow">${esc(cfg.category)} · ${esc(cfg.area)}, NY</span>
        <h1 class="hero-title">${esc(cfg.tagline)}</h1>
        <p class="hero-sub" style="opacity:0.9;">${esc(cfg.heroSubtitle)}</p>
        <div class="btn-group">
          ${primaryCta(cfg, "btn-accent")}
          <a class="btn btn-outline" href="${esc(cfg.phoneHref)}">Call ${esc(cfg.phone)}</a>
        </div>
      </div>
      <div class="garage-photo">
        <img src="${heroImg}" alt="${esc(cfg.photos.altHero)}" width="900" height="675">
      </div>
    </div>
    <div class="spec-strip">
      <div class="spec-cell"><span class="spec-label">Google Rating</span><span class="spec-val">${esc(cfg.rating)} ★ (${esc(cfg.reviewCount)} reviews)</span></div>
      <div class="spec-cell"><span class="spec-label">Hours</span><span class="spec-val">${esc(hoursLine)}</span></div>
      <div class="spec-cell"><span class="spec-label">Phone</span><span class="spec-val">${esc(cfg.phone)}</span></div>
      <div class="spec-cell"><span class="spec-label">${cfg.isResidential ? "Service Area" : "Shop Address"}</span><span class="spec-val">${esc(loc)}</span></div>
    </div>
  </div>
</section>`;

    case "poster-grid":
      return `<section class="hero hero-poster-grid">
  <div class="container">
    <div class="poster-frame">
      <div class="poster-left">
        <span class="eyebrow">${esc(cfg.category)} · ${esc(cfg.area)}, NY</span>
        <h1 class="hero-title">${esc(cfg.tagline)}</h1>
        <p class="hero-sub muted">${esc(cfg.heroSubtitle)}</p>
        <div class="btn-group">
          ${primaryCta(cfg, "btn-primary")}
          <a class="btn btn-accent" href="${esc(cfg.phoneHref)}">Call ${esc(cfg.phone)}</a>
        </div>
      </div>
      <div class="poster-right">
        <div class="poster-photo">
          <img src="${heroImg}" alt="${esc(cfg.photos.altHero)}" width="850" height="640">
        </div>
        <div class="poster-footer">
          <span><span class="stars">★</span> ${esc(cfg.rating)} (${esc(cfg.reviewCount)} reviews)</span>
          <span>${esc(hoursLine)}</span>
        </div>
      </div>
    </div>
  </div>
</section>`;

    case "tile-cultural":
      return `<section class="hero hero-tile-cultural">
  <div class="container">
    <div class="cultural-grid">
      <div>
        <span class="rating-pill" style="margin-bottom:14px;"><span class="stars">${renderStars(cfg.rating)}</span> ${esc(ratingText)}</span>
        <h1 class="hero-title">${esc(cfg.tagline)}</h1>
        <p class="hero-sub muted">${esc(cfg.heroSubtitle)}</p>
        <div class="btn-group">
          ${primaryCta(cfg, "btn-accent")}
          <a class="btn btn-primary" href="${esc(cfg.phoneHref)}">Call ${esc(cfg.phone)}</a>
        </div>
        <div class="hero-meta-strip muted">
          <span><strong>Hours:</strong> ${esc(hoursLine)}</span>
          <span><strong>Visit:</strong> ${esc(loc)}</span>
        </div>
      </div>
      <div class="cultural-photo-card">
        <img src="${heroImg}" alt="${esc(cfg.photos.altHero)}" width="900" height="780">
      </div>
    </div>
  </div>
</section>`;

    case "diner-retro":
      return `<section class="hero hero-diner-retro">
  <div class="container">
    <div class="diner-marquee">
      <div>
        <span class="eyebrow" style="color:#F4B41A;">${esc(cfg.category)} · ${esc(cfg.area)}, NY · ${esc(cfg.rating)}★ (${esc(cfg.reviewCount)} Reviews)</span>
        <h1 class="hero-title">${esc(cfg.tagline)}</h1>
        <p class="hero-sub" style="opacity:0.95;">${esc(cfg.heroSubtitle)}</p>
        <div class="btn-group">
          <a class="btn btn-accent" href="${esc(cfg.phoneHref)}">Call ${esc(cfg.phone)}</a>
          ${primaryCta(cfg, "btn-outline")}
        </div>
        <div class="hero-meta-strip">
          <span><strong>Visit:</strong> ${esc(loc)}</span>
          <span><strong>Hours:</strong> ${esc(hoursLine)}</span>
        </div>
      </div>
      <div class="diner-photo">
        <img src="${heroImg}" alt="${esc(cfg.photos.altHero)}" width="900" height="675">
      </div>
    </div>
  </div>
</section>`;

    case "blueprint-craft":
    default:
      return `<section class="hero hero-blueprint-craft">
  <div class="container">
    <div class="blueprint-grid">
      <div>
        <span class="eyebrow">${esc(cfg.category)} · ${esc(cfg.area)}, NY</span>
        <h1 class="hero-title">${esc(cfg.tagline)}</h1>
        <p class="hero-sub" style="opacity:0.92;">${esc(cfg.heroSubtitle)}</p>
        <div class="btn-group">
          ${primaryCta(cfg, "btn-accent")}
          <a class="btn btn-outline" href="${esc(cfg.phoneHref)}">Call ${esc(cfg.phone)}</a>
        </div>
        <div class="hero-meta-strip">
          <span><strong class="stars">★</strong> ${esc(ratingText)}</span>
          <span>${esc(hoursLine)}</span>
        </div>
      </div>
      <div class="blueprint-card">
        <img src="${heroImg}" alt="${esc(cfg.photos.altHero)}" width="850" height="530">
        <div class="blueprint-card-body">
          <strong style="display:block;font-size:1.05rem;margin-bottom:4px;">${esc(cfg.formHeading || "Request an Estimate")}</strong>
          <p class="muted" style="font-size:0.9rem;margin-bottom:12px;">Serving ${esc(loc)} · ${esc(cfg.phone)}</p>
          <a class="btn btn-primary" style="width:100%;" href="contact.html">${esc(cfg.bookingLabel || "Get a Quote")} →</a>
        </div>
      </div>
    </div>
  </div>
</section>`;
  }
}

function renderServicesSection(cfg, theme, isSubpage = false) {
  const items = cfg.services || [];
  let body = "";
  const layout = theme.servicesLayout;

  if (layout === "menu-board") {
    body = `<div class="menu-board">
      ${items.map((s, i) => `<div class="menu-item">
        <div class="menu-item-top">
          <h3>${esc(s.title)}</h3>
          <span class="menu-tag">0${i + 1}</span>
        </div>
        <p>${esc(s.desc)}</p>
      </div>`).join("")}
    </div>`;
  } else if (layout === "numbered-rows") {
    const swatchColors = ["#C85A3A", "#4B7F62", "#2D5A88", "#D99B26", "#7A4988", "#2B6E75"];
    body = `<div class="numbered-rows">
      ${items.map((s, i) => `<div class="numbered-row">
        <span class="row-idx"${theme.motif === "paint-swatches" ? ` style="color:${swatchColors[i % swatchColors.length]}"` : ""}>0${i + 1}</span>
        <h3>${esc(s.title)}</h3>
        <p>${esc(s.desc)}</p>
      </div>`).join("")}
    </div>`;
  } else if (layout === "bento") {
    body = `<div class="services-bento-grid">
      ${items.map((s, i) => `<article class="card">
        <span class="card-num">0${i + 1}</span>
        <h3>${esc(s.title)}</h3>
        <p>${esc(s.desc)}</p>
      </article>`).join("")}
    </div>`;
  } else if (layout === "pills-grid") {
    body = `<div class="pills-grid">
      ${items.map((s) => `<article class="pill-tile">
        <h3>${esc(s.title)}</h3>
        <p>${esc(s.desc)}</p>
      </article>`).join("")}
    </div>`;
  } else {
    body = `<div class="services-cards-grid">
      ${items.map((s, i) => `<article class="card">
        <span class="card-num">0${i + 1}</span>
        <h3>${esc(s.title)}</h3>
        <p>${esc(s.desc)}</p>
      </article>`).join("")}
    </div>`;
  }

  return `<section class="section${isSubpage ? "" : " section-alt"} reveal">
  <div class="container">
    <div class="section-head">
      <span class="eyebrow">${esc(cfg.servicesNavLabel || "Services")}</span>
      <h2>${esc(cfg.servicesHeading || "What We Offer")}</h2>
      <p class="muted">${esc(cfg.servicesIntro || "")}</p>
    </div>
    ${body}
    ${isSubpage ? "" : `<div style="margin-top:28px;"><a class="btn btn-outline" href="services.html">View all ${esc((cfg.servicesNavLabel || "services").toLowerCase())} →</a></div>`}
  </div>
</section>`;
}

function renderReviewsSection(cfg, theme) {
  const themes = cfg.reviewThemes || [];
  const layout = theme.reviewsLayout;

  if (layout === "dark-band") {
    return `<section class="section reviews-dark-band reveal">
  <div class="container">
    <div class="section-head">
      <span class="eyebrow">Local Reputation</span>
      <h2>Rated ${esc(cfg.rating)} ★ across ${esc(cfg.reviewCount)} Google reviews</h2>
      <p class="muted">What ${esc(cfg.area)} regulars highlight most about ${esc(cfg.logoText || cfg.name)}.</p>
    </div>
    <div class="reviews-grid">
      ${themes.map((r) => `<article class="review-card">
        <span class="stars" aria-hidden="true">★★★★★</span>
        <h3>${esc(r.title)}</h3>
        <p>${esc(r.summary)}</p>
      </article>`).join("")}
    </div>
  </div>
</section>`;
  }

  if (layout === "stacked-cards") {
    return `<section class="section reveal">
  <div class="container">
    <div class="reviews-stacked-wrap">
      <div class="rating-trophy">
        <span class="eyebrow">Google Rating</span>
        <div class="trophy-score">${esc(cfg.rating)}</div>
        <div class="stars" style="font-size:1.25rem;margin:6px 0 8px;">${renderStars(cfg.rating)}</div>
        <p style="font-weight:700;margin-bottom:6px;">Based on ${esc(cfg.reviewCount)} local reviews</p>
        <p class="muted" style="font-size:0.9rem;">Verified community reputation in ${esc(cfg.area)}, NY.</p>
      </div>
      <div style="display:grid;gap:16px;">
        ${themes.map((r) => `<article class="review-card" style="border-left:4px solid var(--accent);">
          <h3>${esc(r.title)}</h3>
          <p>${esc(r.summary)}</p>
        </article>`).join("")}
      </div>
    </div>
  </div>
</section>`;
  }

  return `<section class="section reveal">
  <div class="container">
    <div class="section-head">
      <span class="eyebrow">Google Reviews · ${esc(cfg.rating)} ★ (${esc(cfg.reviewCount)})</span>
      <h2>Why ${esc(cfg.area)} customers come back</h2>
    </div>
    <div class="reviews-grid">
      ${themes.map((r) => `<article class="review-card">
        <span class="review-quote-mark" aria-hidden="true">“</span>
        <h3>${esc(r.title)}</h3>
        <p>${esc(r.summary)}</p>
      </article>`).join("")}
    </div>
  </div>
</section>`;
}

function renderStorySection(cfg, theme) {
  const secImg = "img/" + cfg.photos.secondary + ".webp";
  const photoHtml = `<div class="story-photo"><img src="${secImg}" alt="${esc(cfg.photos.altSecondary)}" width="900" height="675" loading="lazy"></div>`;
  const textHtml = `<div>
    <span class="eyebrow">About Us</span>
    <h2>${esc(cfg.aboutHeading || cfg.name)}</h2>
    <p class="muted">${esc((cfg.aboutParagraphs && cfg.aboutParagraphs[0]) || cfg.heroSubtitle)}</p>
    <ul class="highlights-list">
      ${(cfg.highlights || []).map((h) => `<li>${esc(h)}</li>`).join("")}
    </ul>
    <a class="btn btn-outline" href="about.html">More about ${esc(cfg.logoText || cfg.name)} →</a>
  </div>`;

  return `<section class="section${theme.storyLayout === "overlap" ? " section-alt" : ""} reveal">
  <div class="container">
    <div class="story-grid">
      ${theme.storyLayout === "split-left" ? photoHtml + textHtml : textHtml + photoHtml}
    </div>
  </div>
</section>`;
}

function renderVisitSection(cfg) {
  const loc = displayLocation(cfg);
  return `<section class="section section-alt reveal">
  <div class="container">
    <div class="section-head">
      <span class="eyebrow">${cfg.isResidential ? "Service Area & Hours" : "Visit & Hours"}</span>
      <h2>${cfg.isResidential ? "Serving " + esc(loc) : "Find us in " + esc(cfg.area)}</h2>
    </div>
    <div class="visit-grid">
      <div class="visit-card">
        <div>
          <p style="font-weight:700;font-size:1.05rem;margin-bottom:4px;">${esc(cfg.name)}</p>
          <p class="muted" style="margin-bottom:14px;">${esc(loc)}${cfg.locationNote ? " · " + esc(cfg.locationNote) : ""}</p>
          <p style="margin-bottom:18px;"><strong>Phone:</strong> <a href="${esc(cfg.phoneHref)}">${esc(cfg.phone)}</a></p>
          <h3 style="font-size:1.05rem;margin-bottom:10px;">Hours</h3>
          ${renderHoursBlock(cfg)}
        </div>
        <div class="btn-group">
          <a class="btn btn-primary" href="${esc(cfg.phoneHref)}">Call ${esc(cfg.phone)}</a>
          ${primaryCta(cfg, "btn-outline")}
        </div>
      </div>
      ${renderMapEmbed(cfg)}
    </div>
  </div>
</section>`;
}

function renderFooter(cfg) {
  const loc = displayLocation(cfg);
  const servicesLabel = cfg.servicesNavLabel || "Services";
  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div>
        <h3 style="font-size:1.25rem;margin-bottom:8px;">${esc(cfg.logoText || cfg.name)}</h3>
        <p style="opacity:0.86;font-size:0.93rem;">${esc(cfg.tagline)}</p>
      </div>
      <div>
        <h4 style="font-size:0.9rem;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:10px;">Pages</h4>
        <ul class="footer-links">
          <li><a href="index.html">Home</a></li>
          <li><a href="services.html">${esc(servicesLabel)}</a></li>
          <li><a href="about.html">About</a></li>
          <li><a href="contact.html">Contact</a></li>
        </ul>
      </div>
      <div>
        <h4 style="font-size:0.9rem;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:10px;">Contact</h4>
        <ul class="footer-links">
          <li><a href="${esc(cfg.phoneHref)}">${esc(cfg.phone)}</a></li>
          <li>${esc(loc)}</li>
          <li>${esc(cfg.hoursVerified ? cfg.hoursShort : "Call for hours")}</li>
          ${cfg.socialLink ? `<li><a href="${esc(cfg.socialLink)}" target="_blank" rel="noopener">${esc(cfg.socialLabel || "Social Page")}</a></li>` : ""}
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© ${new Date().getFullYear()} ${esc(cfg.name)}</span>
      <span>Mockup proposal by <a href="${HIRE_URL}" target="_blank" rel="noopener">Yegor Creative</a></span>
    </div>
  </div>
</footer>`;
}

function wrapPage(cfg, theme, { title, activePage, mainHtml }) {
  const fontsUrl = "https://fonts.googleapis.com/css2?family=" + theme.googleFonts + "&display=swap";
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(cfg.metaDescription)}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="${fontsUrl}">
  <link rel="stylesheet" href="styles.css">
  <script type="application/ld+json">
${buildJsonLd(cfg)}
  </script>
</head>
<body class="theme-${theme.id}">
  <a class="skip-link" href="#main-content">Skip to main content</a>
  ${renderHeader(cfg, theme, activePage)}
  <main id="main-content">
    ${mainHtml}
  </main>
  ${renderFooter(cfg)}
  <script src="main.js" defer></script>
</body>
</html>
`;
}

function buildHomePage(cfg, theme) {
  const sectionMap = {
    services: () => renderServicesSection(cfg, theme, false),
    reviews: () => renderReviewsSection(cfg, theme),
    story: () => renderStorySection(cfg, theme),
    visit: () => renderVisitSection(cfg)
  };
  const order = theme.sectionOrder || ["services", "reviews", "story", "visit"];
  const sectionsHtml = order.map((k) => sectionMap[k]()).join("\n");
  return wrapPage(cfg, theme, {
    title: `${cfg.name} | ${cfg.category} in ${cfg.area}, NY`,
    activePage: "home",
    mainHtml: renderHero(cfg, theme) + "\n" + sectionsHtml
  });
}

function buildServicesPage(cfg, theme) {
  const label = cfg.servicesNavLabel || "Services";
  const banner = `<section class="page-banner">
  <div class="container">
    <span class="eyebrow">${esc(cfg.logoText || cfg.name)} · ${esc(cfg.area)}, NY</span>
    <h1>${esc(cfg.servicesHeading || label)}</h1>
    <p class="muted" style="max-width:60ch;">${esc(cfg.servicesIntro || cfg.heroSubtitle)}</p>
    <div class="btn-group" style="margin-top:20px;">
      ${primaryCta(cfg, "btn-primary")}
      <a class="btn btn-outline" href="${esc(cfg.phoneHref)}">Call ${esc(cfg.phone)}</a>
    </div>
  </div>
</section>`;
  return wrapPage(cfg, theme, {
    title: `${label} | ${cfg.name}`,
    activePage: "services",
    mainHtml: banner + "\n" + renderServicesSection(cfg, theme, true) + "\n" + renderVisitSection(cfg)
  });
}

function buildAboutPage(cfg, theme) {
  const secImg = "img/" + cfg.photos.secondary + ".webp";
  const paras = (cfg.aboutParagraphs || [cfg.heroSubtitle]).map((p) => `<p>${esc(p)}</p>`).join("");
  const mainHtml = `<section class="page-banner">
  <div class="container">
    <span class="eyebrow">About ${esc(cfg.logoText || cfg.name)}</span>
    <h1>${esc(cfg.aboutHeading || cfg.name)}</h1>
    <p class="muted" style="max-width:60ch;">${esc(cfg.tagline)}</p>
  </div>
</section>
<section class="section">
  <div class="container">
    <div class="story-grid">
      <div>
        ${paras}
        <ul class="highlights-list">
          ${(cfg.highlights || []).map((h) => `<li>${esc(h)}</li>`).join("")}
        </ul>
        <div class="btn-group">
          ${primaryCta(cfg, "btn-primary")}
          <a class="btn btn-outline" href="${esc(cfg.phoneHref)}">Call ${esc(cfg.phone)}</a>
        </div>
      </div>
      <div class="story-photo">
        <img src="${secImg}" alt="${esc(cfg.photos.altSecondary)}" width="900" height="675">
      </div>
    </div>
  </div>
</section>
${renderReviewsSection(cfg, theme)}`;
  return wrapPage(cfg, theme, {
    title: `About | ${cfg.name}`,
    activePage: "about",
    mainHtml
  });
}

function buildContactPage(cfg, theme) {
  const loc = displayLocation(cfg);
  const serviceOptions = (cfg.services || [])
    .map((s) => `<option value="${esc(s.title)}">${esc(s.title)}</option>`)
    .join("");
  const mainHtml = `<section class="page-banner">
  <div class="container">
    <span class="eyebrow">Contact ${esc(cfg.logoText || cfg.name)}</span>
    <h1>${esc(cfg.formHeading || "Get in Touch")}</h1>
    <p class="muted" style="max-width:60ch;">Call <a href="${esc(cfg.phoneHref)}">${esc(cfg.phone)}</a> or send a quick request below.</p>
  </div>
</section>
<section class="section">
  <div class="container">
    <div class="contact-grid">
      <div class="form-card">
        <h2 style="font-size:1.5rem;margin-bottom:14px;">${esc(cfg.formHeading || "Send a Request")}</h2>
        ${cfg.bookingUrl ? `<p style="margin-bottom:18px;"><a class="btn btn-accent" href="${esc(cfg.bookingUrl)}" target="_blank" rel="noopener">${esc(cfg.bookingLabel || "Book Online")} →</a></p>` : ""}
        <form data-contact-form data-phone="${esc(cfg.phone)}">
          <div class="form-field">
            <label for="c-name">Your Name</label>
            <input id="c-name" name="name" type="text" required autocomplete="name" placeholder="Full name">
          </div>
          <div class="form-field">
            <label for="c-phone">Phone Number</label>
            <input id="c-phone" name="phone" type="tel" required autocomplete="tel" placeholder="(585) 555-0199">
          </div>
          <div class="form-field">
            <label for="c-service">Service Needed</label>
            <select id="c-service" name="service">
              ${serviceOptions}
              <option value="General Question">General Question</option>
            </select>
          </div>
          <div class="form-field">
            <label for="c-msg">Details / Preferred Time</label>
            <textarea id="c-msg" name="message" rows="4" placeholder="Tell us how we can help..."></textarea>
          </div>
          <button class="btn btn-primary" type="submit">${esc(cfg.bookingLabel || "Send Request")}</button>
          <p class="form-status" data-form-status role="status" aria-live="polite"></p>
        </form>
      </div>
      <div style="display:grid;gap:20px;">
        <div class="visit-card">
          <div>
            <h2 style="font-size:1.4rem;margin-bottom:8px;">Direct Info</h2>
            <p><strong>Phone:</strong> <a href="${esc(cfg.phoneHref)}">${esc(cfg.phone)}</a></p>
            <p><strong>${cfg.isResidential ? "Service Area" : "Address"}:</strong> ${esc(loc)}</p>
            ${cfg.locationNote ? `<p class="muted">${esc(cfg.locationNote)}</p>` : ""}
            <h3 style="font-size:1.05rem;margin:16px 0 8px;">Hours</h3>
            ${renderHoursBlock(cfg)}
          </div>
        </div>
        ${renderMapEmbed(cfg)}
      </div>
    </div>
  </div>
</section>`;
  return wrapPage(cfg, theme, {
    title: `Contact | ${cfg.name}`,
    activePage: "contact",
    mainHtml
  });
}

function buildOne(slug) {
  const cfgPath = path.join(CONFIGS_DIR, slug + ".json");
  const cfg = JSON.parse(fs.readFileSync(cfgPath, "utf8"));
  const themeId = cfg.theme || SLUG_TO_THEME[cfg.slug];
  const theme = THEMES[themeId];
  if (!theme) throw new Error("Unknown theme for " + slug + ": " + themeId);

  // Persist theme key into config if not yet set
  if (cfg.theme !== themeId) {
    cfg.theme = themeId;
    fs.writeFileSync(cfgPath, JSON.stringify(cfg, null, 2) + "\n");
  }

  const outDir = path.join(MOCKUPS_DIR, cfg.slug);
  const imgDir = path.join(outDir, "img");
  fs.mkdirSync(imgDir, { recursive: true });

  // Copy stock images into self-contained mockup folder
  for (const key of ["hero", "secondary"]) {
    const photoName = cfg.photos[key];
    const src = path.join(STOCK_DIR, photoName + ".webp");
    const dst = path.join(imgDir, photoName + ".webp");
    if (!fs.existsSync(src)) throw new Error("Missing stock photo: " + src);
    fs.copyFileSync(src, dst);
  }

  fs.writeFileSync(path.join(outDir, "styles.css"), buildThemeCss(theme));
  fs.writeFileSync(path.join(outDir, "main.js"), BASE_JS);
  fs.writeFileSync(path.join(outDir, "index.html"), buildHomePage(cfg, theme));
  fs.writeFileSync(path.join(outDir, "services.html"), buildServicesPage(cfg, theme));
  fs.writeFileSync(path.join(outDir, "about.html"), buildAboutPage(cfg, theme));
  fs.writeFileSync(path.join(outDir, "contact.html"), buildContactPage(cfg, theme));
  return { slug: cfg.slug, theme: theme.id };
}

const target = process.argv[2];
const slugs = target
  ? [target]
  : fs.readdirSync(CONFIGS_DIR)
      .filter((f) => f.endsWith(".json"))
      .map((f) => f.replace(/\.json$/, ""))
      .sort();

const built = slugs.map(buildOne);
console.log(`Built ${built.length} bespoke mockups (${built.length * 4} pages).`);
