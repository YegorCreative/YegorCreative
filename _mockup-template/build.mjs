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

function escHeadline(str) {
  return esc(str || "")
    .replace(/&lt;em&gt;/g, "<em>")
    .replace(/&lt;\/em&gt;/g, "</em>")
    .replace(/&lt;br\s*\/?&gt;/g, "<br>");
}

function renderDivider(theme) {
  if (!theme.divider) return "";
  if (theme.divider === "wave-raspberry") {
    return `<div class="section-divider divider-wave" aria-hidden="true">
  <svg viewBox="0 0 1440 72" preserveAspectRatio="none"><path fill="#B84765" d="M0,36 C180,72 360,0 540,36 C720,72 900,0 1080,36 C1260,72 1350,18 1440,36 L1440,72 L0,72 Z"/></svg>
</div>`;
  }
  if (theme.divider === "wave-lavender") {
    return `<div class="section-divider divider-wave" aria-hidden="true">
  <svg viewBox="0 0 1440 72" preserveAspectRatio="none"><path fill="#E2D5F5" d="M0,28 C240,72 480,0 720,38 C960,72 1200,4 1440,34 L1440,72 L0,72 Z"/></svg>
</div>`;
  }
  if (theme.divider === "scallop-orange") {
    return `<div class="section-divider divider-scallop" style="--scallop-bg:#E85D2A;--scallop-fg:#F7E6D0;" aria-hidden="true"></div>`;
  }
  if (theme.divider === "scallop-berry") {
    return `<div class="section-divider divider-scallop" style="--scallop-bg:#FBF4F6;--scallop-fg:#5A1838;" aria-hidden="true"></div>`;
  }
  return "";
}

function renderMarquee(items, extraClass = "") {
  const chunk = items.map((t) => `<span>${esc(t)}</span><span class="mq-dot" aria-hidden="true">✦</span>`).join("");
  return `<div class="marquee-band ${extraClass}" aria-hidden="true"><div class="marquee-track">${chunk}${chunk}${chunk}${chunk}</div></div>`;
}

function renderHero(cfg, theme) {
  const heroImg = "img/" + cfg.photos.hero + ".webp";
  const secImg = "img/" + cfg.photos.secondary + ".webp";
  const loc = displayLocation(cfg);
  const hoursLine = cfg.hoursVerified ? cfg.hoursShort : "Call for hours";
  const ratingText = `${cfg.rating} ★ (${cfg.reviewCount} Google reviews)`;
  const headline = escHeadline(cfg.heroHeadline || cfg.tagline);
  const badges = cfg.heroBadges || [ratingText, cfg.area + ", NY"];
  const topServices = (cfg.services || []).slice(0, 4);
  const icon = renderMotifIcon(theme.motif);

  if (theme.renderHero) return theme.renderHero(cfg, { heroImg, secImg, loc, hoursLine, ratingText, headline, badges, topServices, primaryCta, renderMarquee });

  switch (theme.heroLayout) {
    /* 1. LEON'S QUALITY CUTS — Razor & Rogue floating dark editorial panel over blurred warm backdrop */
    case "razor-panel":
      return `<section class="hero hero-razor">
  <img class="hero-razor-bg" src="${heroImg}" alt="" aria-hidden="true" width="1200" height="800">
  <div class="container">
    <div class="razor-panel">
      <svg class="razor-arc" viewBox="0 0 600 320" aria-hidden="true"><path d="M-40,300 Q280,20 640,180" fill="none" stroke="rgba(194,162,129,0.22)" stroke-width="1"/></svg>
      <div class="razor-top-row">
        <div class="razor-intro">
          <span class="eyebrow" style="color:#C2A281;">${esc(cfg.category)} · ${esc(cfg.area)}, NY</span>
          <p class="razor-sub">${esc(cfg.heroSubtitle)}</p>
          <div class="btn-group">
            ${primaryCta(cfg, "btn-accent")}
            <a class="btn btn-outline-light" href="${esc(cfg.phoneHref)}">Call ${esc(cfg.phone)}</a>
          </div>
        </div>
        <div class="razor-photo-wrap">
          <img src="${heroImg}" alt="${esc(cfg.photos.altHero)}" width="800" height="520">
        </div>
      </div>
      <div class="razor-headline-wrap">
        <h1 class="hero-title razor-title">${headline}</h1>
      </div>
      <div class="razor-foot-strip">
        <span><strong>${esc(cfg.rating)} ★</strong> (${esc(cfg.reviewCount)} reviews)</span>
        <span><strong>Hours:</strong> ${esc(hoursLine)}</span>
        <span><strong>Shop:</strong> ${esc(loc)}</span>
      </div>
    </div>
  </div>
</section>`;

    /* 2. ZOOL BARBERSHOP — The Gentleman's Club dark slate hero with service menu + Booksy right in hero */
    case "gentleman-menu":
      return `<section class="hero hero-gentleman">
  <div class="container">
    <div class="gentleman-top-type" aria-hidden="true">${esc((cfg.logoText || cfg.name).toUpperCase())}</div>
    <div class="gentleman-grid">
      <div class="gentleman-left">
        <span class="eyebrow" style="color:#C98A4B;">${esc(cfg.category)} · ${esc(cfg.area)}, NY</span>
        <h1 class="hero-title gentleman-title">${headline}</h1>
        <p class="hero-sub">${esc(cfg.heroSubtitle)}</p>
        <div class="btn-group">
          ${primaryCta(cfg, "btn-accent")}
          <a class="btn btn-outline-light" href="${esc(cfg.phoneHref)}">Call ${esc(cfg.phone)}</a>
        </div>
        <div class="gentleman-meta">
          <span><strong>${esc(cfg.rating)} ★</strong> (${esc(cfg.reviewCount)} reviews)</span>
          <span>${esc(hoursLine)}</span>
          <span>${esc(loc)}</span>
        </div>
      </div>
      <div class="gentleman-portrait">
        <img src="${heroImg}" alt="${esc(cfg.photos.altHero)}" width="640" height="800">
      </div>
      <div class="gentleman-menu-col">
        <span class="eyebrow" style="color:#C98A4B;margin-bottom:10px;">Popular Cuts &amp; Grooming</span>
        <ul class="gentleman-list">
          ${topServices.map((s) => `<li>
            <span>${esc(s.title)}</span>
            <a class="gentleman-book-pill" href="${esc(cfg.bookingUrl || "contact.html")}"${cfg.bookingUrl ? ' target="_blank" rel="noopener"' : ""}>Book</a>
          </li>`).join("")}
        </ul>
      </div>
    </div>
  </div>
</section>`;

    /* 3. VISIONS BARBERSHOP — Peno Lab asymmetric split with rotated Polaroid + animated marquee */
    case "peno-polaroid":
      return `<section class="hero hero-peno">
  <div class="container">
    <div class="peno-grid">
      <div class="peno-left">
        <span class="peno-pill">${esc(badges[0])}</span>
        <h1 class="hero-title peno-title">${headline}</h1>
        <div class="peno-lower-row">
          <figure class="peno-polaroid">
            <img src="${secImg}" alt="${esc(cfg.photos.altSecondary)}" width="360" height="360">
            <figcaption>${esc(cfg.area)} · 19th Ward</figcaption>
          </figure>
          <div class="peno-copy">
            <p class="hero-sub">${esc(cfg.heroSubtitle)}</p>
            <div class="btn-group">
              ${primaryCta(cfg, "btn-primary")}
              <a class="btn btn-outline" href="${esc(cfg.phoneHref)}">Call ${esc(cfg.phone)}</a>
            </div>
            <p class="peno-meta">${esc(loc)} · ${esc(hoursLine)}</p>
          </div>
        </div>
      </div>
      <div class="peno-right">
        <div class="peno-main-photo">
          <img src="${heroImg}" alt="${esc(cfg.photos.altHero)}" width="720" height="860">
          <div class="peno-stat-float">
            <strong>${esc(cfg.rating)}★</strong>
            <span>${esc(cfg.reviewCount)} reviews</span>
          </div>
        </div>
      </div>
    </div>
  </div>
  ${renderMarquee([cfg.logoText || cfg.name, cfg.area.toUpperCase() + " NY", cfg.rating + "★ RATED", cfg.phone, "WALK-INS & APPOINTMENTS"], "marquee-dark")}
</section>`;

    /* 4. ROCK'S HAIR DESIGN — Honin IT B&W fashion-magazine staggered portraits */
    case "fashion-bw":
      return `<section class="hero hero-fashion-bw">
  <div class="container">
    <div class="fashion-top-bar">
      <span>${esc(cfg.category.toUpperCase())} / ${esc(cfg.area.toUpperCase())}, NY</span>
      <span>${esc(ratingText)}</span>
      <span>${esc(hoursLine)}</span>
    </div>
    <div class="fashion-grid">
      <div class="fashion-left">
        <h1 class="hero-title fashion-title">${headline}</h1>
        <p class="hero-sub fashion-sub">${esc(cfg.heroSubtitle)}</p>
        <div class="btn-group">
          ${primaryCta(cfg, "btn-light-solid")}
          <a class="btn btn-outline-light" href="${esc(cfg.phoneHref)}">Call ${esc(cfg.phone)}</a>
        </div>
        <p class="fashion-addr">${esc(loc)}</p>
      </div>
      <div class="fashion-portraits">
        <figure class="fashion-p1">
          <img src="${heroImg}" alt="${esc(cfg.photos.altHero)}" width="640" height="760">
          <figcaption>01 / CUT &amp; STYLE</figcaption>
        </figure>
        <figure class="fashion-p2">
          <img src="${secImg}" alt="${esc(cfg.photos.altSecondary)}" width="480" height="580">
          <figcaption>02 / COLOR &amp; FINISH</figcaption>
        </figure>
      </div>
    </div>
  </div>
</section>`;

    /* 5. INAMAGIC AFRICAN HAIR BRAIDING — SALONO black+gold with inline photo pill inside stacked headline */
    case "salono-inline":
      return `<section class="hero hero-salono">
  <div class="container">
    <div class="salono-grid">
      <div class="salono-left">
        <span class="eyebrow" style="color:#C5A367;">${esc(cfg.category)} · ${esc(cfg.area)}, NY</span>
        <h1 class="hero-title salono-title">
          <span class="salono-line">CROWNED</span>
          <span class="salono-line salono-mid">
            <span class="salono-inline-pill"><img src="${secImg}" alt="" aria-hidden="true" width="220" height="90"></span>
            <em>BRAID</em>
          </span>
          <span class="salono-line">ARTISTRY.</span>
        </h1>
        <p class="hero-sub salono-sub">${esc(cfg.heroSubtitle)}</p>
        <div class="btn-group">
          ${primaryCta(cfg, "btn-accent")}
          <a class="btn btn-outline-light" href="${esc(cfg.phoneHref)}">Call ${esc(cfg.phone)}</a>
        </div>
        <div class="salono-meta">
          <span><strong>${esc(cfg.rating)} ★</strong> (${esc(cfg.reviewCount)} reviews)</span>
          <span>${esc(hoursLine)}</span>
          <span>${esc(loc)}</span>
        </div>
      </div>
      <div class="salono-right">
        <div class="salono-arch">
          <img src="${heroImg}" alt="${esc(cfg.photos.altHero)}" width="680" height="820">
        </div>
      </div>
    </div>
  </div>
</section>`;

    /* 6. CC NAILS — Halo Nail Studio warm-stone editorial with dusty-rose word & floating mini price/service card */
    case "halo-editorial":
      return `<section class="hero hero-halo">
  <div class="container">
    <div class="halo-meta-top">
      <span>${esc(cfg.category.toUpperCase())}</span>
      <span>${esc(loc)}</span>
      <span>${esc(cfg.rating)} ★ (${esc(cfg.reviewCount)})</span>
    </div>
    <div class="halo-grid">
      <div class="halo-left">
        <h1 class="hero-title halo-title">${headline}</h1>
        <p class="hero-sub halo-sub">${esc(cfg.heroSubtitle)}</p>
        <div class="btn-group">
          ${primaryCta(cfg, "btn-primary")}
          <a class="btn btn-outline" href="${esc(cfg.phoneHref)}">Call ${esc(cfg.phone)}</a>
        </div>
      </div>
      <div class="halo-right">
        <div class="halo-photo">
          <img src="${heroImg}" alt="${esc(cfg.photos.altHero)}" width="720" height="720">
        </div>
        <div class="halo-float-card">
          <div class="halo-float-head">
            <span>Signature Menu</span>
            <span>${esc(hoursLine)}</span>
          </div>
          <ul>
            ${topServices.slice(0, 3).map((s) => `<li><span>${esc(s.title)}</span><a href="services.html">View →</a></li>`).join("")}
          </ul>
        </div>
      </div>
    </div>
  </div>
</section>`;

    /* 7. TY TY NAILS — Glam Nails cream collage with arched cutout, circular nail medallion, 3 quick tiles & wavy raspberry divider */
    case "glam-arch":
      return `<section class="hero hero-glam">
  <div class="container">
    <div class="glam-grid">
      <div class="glam-visual">
        <div class="glam-arch-frame">
          <img src="${heroImg}" alt="${esc(cfg.photos.altHero)}" width="640" height="780">
        </div>
        <div class="glam-circle-badge">
          <img src="${secImg}" alt="${esc(cfg.photos.altSecondary)}" width="220" height="220">
        </div>
      </div>
      <div class="glam-copy">
        <span class="glam-script-tag">${esc(cfg.area)}, NY · ${esc(cfg.rating)} ★ (${esc(cfg.reviewCount)} reviews)</span>
        <h1 class="hero-title glam-title">${headline}</h1>
        <p class="hero-sub">${esc(cfg.heroSubtitle)}</p>
        <div class="btn-group">
          ${primaryCta(cfg, "btn-primary")}
          <a class="btn btn-outline" href="${esc(cfg.phoneHref)}">Call ${esc(cfg.phone)}</a>
        </div>
        <div class="glam-quick-tiles">
          <a class="glam-tile" href="services.html"><strong>Services</strong><span>Nails &amp; Waxing →</span></a>
          <a class="glam-tile" href="contact.html"><strong>Hours</strong><span>${esc(hoursLine)}</span></a>
          <a class="glam-tile" href="${esc(cfg.phoneHref)}"><strong>Direct Line</strong><span>${esc(cfg.phone)}</span></a>
        </div>
      </div>
    </div>
  </div>
</section>`;

    /* 8. TT NAIL SPA — Lacquer serene sage-mist hero with floating glass review card */
    case "lacquer-float":
      return `<section class="hero hero-lacquer">
  <div class="container">
    <div class="lacquer-grid">
      <div class="lacquer-left">
        <span class="lacquer-pill">${icon}${esc(cfg.category)} · ${esc(cfg.area)}, NY</span>
        <h1 class="hero-title lacquer-title">${headline}</h1>
        <p class="hero-sub">${esc(cfg.heroSubtitle)}</p>
        <div class="btn-group">
          ${primaryCta(cfg, "btn-primary")}
          <a class="btn btn-outline" href="${esc(cfg.phoneHref)}">Call ${esc(cfg.phone)}</a>
        </div>
        <div class="lacquer-ribbon">
          <span><strong>Hours:</strong> ${esc(hoursLine)}</span>
          <span><strong>Visit:</strong> ${esc(loc)}</span>
        </div>
      </div>
      <div class="lacquer-right">
        <div class="lacquer-photo">
          <img src="${heroImg}" alt="${esc(cfg.photos.altHero)}" width="720" height="820">
        </div>
        <div class="lacquer-review-float">
          <div class="lacquer-stars" aria-hidden="true">★★★★★</div>
          <strong>${esc(cfg.rating)} Google Rating</strong>
          <span>${esc(cfg.reviewCount)} Brighton regulars</span>
        </div>
      </div>
    </div>
  </div>
</section>`;

    /* 9. VIBE NAILS — Deep plum-black centered editorial with twin arched nail photos & glass CTA bar */
    case "midnight-twin-arch":
      return `<section class="hero hero-midnight-twin">
  <div class="container">
    <div class="midnight-twin-grid">
      <div class="midnight-arch-side">
        <img src="${heroImg}" alt="${esc(cfg.photos.altHero)}" width="520" height="680">
      </div>
      <div class="midnight-center">
        <span class="eyebrow" style="color:#F4A6C1;">${esc(cfg.category)} · ${esc(cfg.area)}, NY</span>
        <h1 class="hero-title midnight-title">${headline}</h1>
        <p class="hero-sub">${esc(cfg.heroSubtitle)}</p>
        <div class="btn-group" style="justify-content:center;">
          ${primaryCta(cfg, "btn-accent")}
          <a class="btn btn-outline-light" href="${esc(cfg.phoneHref)}">Call ${esc(cfg.phone)}</a>
        </div>
        <div class="midnight-glass-bar">
          <span><strong>${esc(cfg.rating)} ★</strong> (${esc(cfg.reviewCount)})</span>
          <span>${esc(hoursLine)}</span>
          <span>${esc(loc)}</span>
        </div>
      </div>
      <div class="midnight-arch-side midnight-arch-alt">
        <img src="${secImg}" alt="${esc(cfg.photos.altSecondary)}" width="520" height="680">
      </div>
    </div>
  </div>
</section>`;

    /* 10. BORINQUEN BAKERY — Golden Crust Bakery orange poster hero with giant lettering, overlapping pastry & stickers */
    case "golden-poster":
      return `<section class="hero hero-golden-poster">
  <div class="container">
    <div class="golden-frame">
      <div class="golden-top-tags">
        <span>${esc(cfg.area.toUpperCase())}, NY · NORTH CLINTON AVE</span>
        <span>${esc(hoursLine)}</span>
      </div>
      <div class="golden-stage">
        <h1 class="hero-title golden-giant-title">${headline}</h1>
        <div class="golden-center-pastry">
          <img src="${heroImg}" alt="${esc(cfg.photos.altHero)}" width="520" height="520">
          <span class="golden-sticker sticker-left">${esc(cfg.rating)}★<br>${esc(cfg.reviewCount)} Reviews</span>
          <span class="golden-sticker sticker-right">Fresh<br>Daily</span>
        </div>
      </div>
      <div class="golden-bottom">
        <p class="golden-sub">${esc(cfg.heroSubtitle)}</p>
        <div class="btn-group" style="justify-content:center;">
          ${primaryCta(cfg, "btn-primary")}
          <a class="btn btn-accent" href="${esc(cfg.phoneHref)}">Call ${esc(cfg.phone)}</a>
        </div>
      </div>
    </div>
  </div>
</section>`;

    /* 11. SPECIAL T CAKES & DESSERTS — Maison d'Été centered luxury patisserie with trio of circular dessert medallions */
    case "maison-luxury":
      return `<section class="hero hero-maison">
  <div class="container">
    <div class="maison-center">
      <span class="eyebrow">${esc(cfg.category)} · ${esc(cfg.area)}, NY</span>
      <h1 class="hero-title maison-title">${headline}</h1>
      <p class="hero-sub maison-sub">${esc(cfg.heroSubtitle)}</p>
      <div class="btn-group" style="justify-content:center;">
        ${primaryCta(cfg, "btn-primary")}
        <a class="btn btn-outline" href="${esc(cfg.phoneHref)}">Call ${esc(cfg.phone)}</a>
      </div>
      <div class="maison-trio">
        <div class="maison-medallion m-side"><img src="${secImg}" alt="${esc(cfg.photos.altSecondary)}" width="300" height="300"></div>
        <div class="maison-medallion m-main"><img src="${heroImg}" alt="${esc(cfg.photos.altHero)}" width="420" height="420"></div>
        <div class="maison-note-wrap">
          <span class="maison-script">Handcrafted in Greece, NY</span>
          <span class="maison-stat"><strong>${esc(cfg.rating)} ★</strong> · ${esc(cfg.reviewCount)} reviews</span>
          <span class="maison-hours">${esc(hoursLine)}</span>
        </div>
      </div>
    </div>
  </div>
</section>`;

    /* 12. PASTRYMANCER — Atlas Bakery in celestial midnight & gold with breakout pastry photo & gold seal */
    case "atlas-breakout":
      return `<section class="hero hero-atlas">
  <div class="container">
    <div class="atlas-panel">
      <div class="atlas-left">
        <span class="eyebrow" style="color:#E9C46A;">✦ ${esc(cfg.category)} · ${esc(cfg.area)}, NY</span>
        <h1 class="hero-title atlas-title">${headline}</h1>
        <p class="hero-sub atlas-sub">${esc(cfg.heroSubtitle)}</p>
        <div class="btn-group">
          ${primaryCta(cfg, "btn-accent")}
          <a class="btn btn-outline-light" href="${esc(cfg.phoneHref)}">Call ${esc(cfg.phone)}</a>
        </div>
        <div class="atlas-chips">
          ${badges.map((b) => `<span class="atlas-chip">${esc(b)}</span>`).join("")}
        </div>
        <p class="atlas-meta">${esc(hoursLine)} · ${esc(loc)}</p>
      </div>
      <div class="atlas-right">
        <div class="atlas-breakout-img">
          <img src="${heroImg}" alt="${esc(cfg.photos.altHero)}" width="760" height="680">
        </div>
        <div class="atlas-seal" aria-hidden="true">
          <strong>${esc(cfg.rating)}★</strong>
          <span>${esc(cfg.reviewCount)} REVIEWS</span>
        </div>
      </div>
    </div>
  </div>
</section>`;

    /* 13. MR. BEENZ DINER — Hirana Yakitori x 1950s cherry-red retro print hero + angled Polaroid + marquee */
    case "hirana-diner":
      return `<section class="hero hero-hirana">
  <div class="container">
    <div class="hirana-grid">
      <div class="hirana-left">
        <span class="hirana-badge">${esc(cfg.area.toUpperCase())}, NY · ${esc(cfg.rating)}★ (${esc(cfg.reviewCount)} REVIEWS)</span>
        <h1 class="hero-title hirana-title">${headline}</h1>
        <p class="hero-sub hirana-sub">${esc(cfg.heroSubtitle)}</p>
        <div class="btn-group">
          ${primaryCta(cfg, "btn-accent")}
          <a class="btn btn-outline-light" href="${esc(cfg.phoneHref)}">Call ${esc(cfg.phone)}</a>
        </div>
        <p class="hirana-meta">${esc(loc)} · ${esc(hoursLine)}</p>
      </div>
      <div class="hirana-right">
        <div class="hirana-polaroid">
          <img src="${heroImg}" alt="${esc(cfg.photos.altHero)}" width="720" height="560">
        </div>
        <div class="hirana-round-sticker">
          <strong>GATES</strong>
          <span>BUFFALO RD</span>
        </div>
      </div>
    </div>
  </div>
  ${renderMarquee(["MR. BEENZ DINER", "HOT COFFEE", "FLUFFY OMELETS", "CLASSIC BURGERS", cfg.phone, "BUFFALO RD · GATES"], "marquee-cream")}
</section>`;

    /* 14. GRILL KINGZ — The Nocturne dark candlelit luxury with amber gradient headline & vertical dish list */
    case "nocturne-ember":
      return `<section class="hero hero-nocturne">
  <div class="container">
    <div class="nocturne-grid">
      <div class="nocturne-menu-col">
        <span class="eyebrow" style="color:#E69A35;">House Favorites</span>
        <ul class="nocturne-dishes">
          ${topServices.map((s, i) => `<li><span class="noct-idx">0${i + 1}</span><span>${esc(s.title)}</span></li>`).join("")}
        </ul>
        <div class="nocturne-info">
          <strong>${esc(cfg.rating)} ★ (${esc(cfg.reviewCount)} reviews)</strong>
          <span>${esc(hoursLine)}</span>
          <span>${esc(loc)}</span>
        </div>
      </div>
      <div class="nocturne-main">
        <span class="eyebrow" style="color:#E69A35;">${esc(cfg.category)} · ${esc(cfg.area)}, NY</span>
        <h1 class="hero-title nocturne-title">${headline}</h1>
        <p class="hero-sub nocturne-sub">${esc(cfg.heroSubtitle)}</p>
        <div class="nocturne-actions">
          <a class="nocturne-circle-cta" href="contact.html">${esc(cfg.ctaText || "Order Now")}</a>
          <a class="btn btn-outline-light" href="${esc(cfg.phoneHref)}">Call ${esc(cfg.phone)}</a>
        </div>
      </div>
      <div class="nocturne-photo">
        <img src="${heroImg}" alt="${esc(cfg.photos.altHero)}" width="680" height="760">
      </div>
    </div>
  </div>
</section>`;

    /* 15. ALPHA EUROPEAN GROCERY & DELI — Harvest Table brick-red overlapping food collage with staggered white serif */
    case "harvest-collage":
      return `<section class="hero hero-harvest">
  <div class="container">
    <div class="harvest-stage">
      <div class="harvest-photos">
        <div class="harvest-p1"><img src="${heroImg}" alt="${esc(cfg.photos.altHero)}" width="680" height="540"></div>
        <div class="harvest-p2"><img src="${secImg}" alt="${esc(cfg.photos.altSecondary)}" width="460" height="360"></div>
      </div>
      <div class="harvest-overlay">
        <span class="harvest-tag">${esc(cfg.category)} · ${esc(cfg.area)}, NY</span>
        <h1 class="hero-title harvest-title">${headline}</h1>
        <p class="harvest-sub">${esc(cfg.heroSubtitle)}</p>
        <div class="harvest-actions">
          <a class="harvest-circle-btn" href="contact.html">Weekly<br>Specials</a>
          <a class="btn btn-outline-light" href="${esc(cfg.phoneHref)}">Call ${esc(cfg.phone)}</a>
        </div>
      </div>
    </div>
    <div class="harvest-strip">
      <span><strong>${esc(cfg.rating)} ★</strong> (${esc(cfg.reviewCount)} Google reviews)</span>
      <span><strong>Hours:</strong> ${esc(hoursLine)}</span>
      <span><strong>Visit:</strong> ${esc(loc)}</span>
    </div>
  </div>
</section>`;

    /* 16. D & B AUTO SERVICE — Romanos Auto energetic red hero + 4 circular service badges + cream ticket info panel */
    case "romanos-ticket":
      return `<section class="hero hero-romanos">
  <div class="container">
    <div class="romanos-grid">
      <div class="romanos-left">
        <span class="eyebrow" style="color:#FFD4D6;">${esc(cfg.category)} · ${esc(cfg.area)}, NY</span>
        <h1 class="hero-title romanos-title">${headline}</h1>
        <p class="hero-sub romanos-sub">${esc(cfg.heroSubtitle)}</p>
        <div class="btn-group">
          ${primaryCta(cfg, "btn-light-solid")}
          <a class="btn btn-outline-light" href="${esc(cfg.phoneHref)}">Call ${esc(cfg.phone)}</a>
        </div>
        <div class="romanos-circles">
          ${topServices.map((s, i) => `<div class="romanos-circle-item"><span class="romanos-num">0${i + 1}</span><span>${esc(s.title.split(" ")[0])}</span></div>`).join("")}
        </div>
      </div>
      <div class="romanos-right">
        <div class="romanos-photo">
          <img src="${heroImg}" alt="${esc(cfg.photos.altHero)}" width="760" height="540">
        </div>
        <div class="romanos-ticket">
          <div><small>RATING</small><strong>${esc(cfg.rating)} ★ (${esc(cfg.reviewCount)})</strong></div>
          <div><small>HOURS</small><strong>${esc(hoursLine)}</strong></div>
          <div><small>SHOP</small><strong>${esc(loc)}</strong></div>
        </div>
      </div>
    </div>
  </div>
</section>`;

    /* 17. BRANDON'S AUTO DETAILING — Modern Car Repair dark rounded inset showroom panel + 3-col numeric stats */
    case "modern-showroom":
      return `<section class="hero hero-showroom">
  <div class="container">
    <div class="showroom-panel">
      <div class="showroom-grid">
        <div class="showroom-left">
          <span class="showroom-pill">${esc(badges[0])}</span>
          <h1 class="hero-title showroom-title">${headline}</h1>
          <p class="hero-sub showroom-sub">${esc(cfg.heroSubtitle)}</p>
          <div class="btn-group">
            ${primaryCta(cfg, "btn-accent")}
            <a class="btn btn-outline-light" href="${esc(cfg.phoneHref)}">Call ${esc(cfg.phone)}</a>
          </div>
        </div>
        <div class="showroom-photo">
          <img src="${heroImg}" alt="${esc(cfg.photos.altHero)}" width="780" height="540">
        </div>
      </div>
      <div class="showroom-stats">
        <div class="showroom-stat"><strong>${esc(cfg.rating)}★</strong><span>${esc(cfg.reviewCount)} Google Reviews</span></div>
        <div class="showroom-stat"><strong>Hours</strong><span>${esc(hoursLine)}</span></div>
        <div class="showroom-stat"><strong>Location</strong><span>${esc(loc)}</span></div>
      </div>
    </div>
  </div>
</section>`;

    /* 18. SAM'S TIRES — MontirQu pitch black + mustard-yellow radial glow + slanted italic headline + tilted service cards */
    case "montir-glow":
      return `<section class="hero hero-montir">
  <div class="container">
    <div class="montir-grid">
      <div class="montir-left">
        <span class="montir-badge">${esc(cfg.rating)} ★ · ${esc(cfg.reviewCount)} GOOGLE REVIEWS</span>
        <h1 class="hero-title montir-title">${headline}</h1>
        <p class="hero-sub montir-sub">${esc(cfg.heroSubtitle)}</p>
        <div class="btn-group">
          ${primaryCta(cfg, "btn-accent")}
          <a class="btn btn-outline-light" href="${esc(cfg.phoneHref)}">Call ${esc(cfg.phone)}</a>
        </div>
        <p class="montir-meta">${esc(loc)} · ${esc(hoursLine)}</p>
      </div>
      <div class="montir-right">
        <div class="montir-glow-ring" aria-hidden="true"></div>
        <div class="montir-photo">
          <img src="${heroImg}" alt="${esc(cfg.photos.altHero)}" width="720" height="540">
        </div>
        <div class="montir-tilted-cards">
          ${topServices.slice(0, 3).map((s, i) => `<div class="montir-card mc-${i}"><strong>0${i + 1}</strong><span>${esc(s.title)}</span></div>`).join("")}
        </div>
      </div>
    </div>
  </div>
  ${renderMarquee(["SAM'S TIRES", "NEW & USED TIRES", "FAST FLAT REPAIRS", "BRAKES & BALANCING", cfg.phone, "ST PAUL ST · ROCHESTER"], "marquee-yellow")}
</section>`;

    /* 19. WEBSTER AUTO CLINIC — Bright white & cobalt diagnostic hero with floating inspection checklist card */
    case "clinical-checklist":
      return `<section class="hero hero-clinical">
  <div class="container">
    <div class="clinical-grid">
      <div class="clinical-left">
        <div class="clinical-tags">
          ${badges.map((b) => `<span class="clinical-tag">${esc(b)}</span>`).join("")}
        </div>
        <h1 class="hero-title clinical-title">${headline}</h1>
        <p class="hero-sub">${esc(cfg.heroSubtitle)}</p>
        <div class="btn-group">
          ${primaryCta(cfg, "btn-primary")}
          <a class="btn btn-outline" href="${esc(cfg.phoneHref)}">Call ${esc(cfg.phone)}</a>
        </div>
        <p class="clinical-meta"><strong>Visit:</strong> ${esc(loc)} · <strong>Hours:</strong> ${esc(hoursLine)}</p>
      </div>
      <div class="clinical-right">
        <div class="clinical-photo">
          <img src="${heroImg}" alt="${esc(cfg.photos.altHero)}" width="740" height="580">
        </div>
        <div class="clinical-check-card">
          <span class="eyebrow" style="margin-bottom:8px;">Core Diagnostics</span>
          <ul>
            ${topServices.slice(0, 4).map((s) => `<li><span class="chk" aria-hidden="true">✓</span>${esc(s.title)}</li>`).join("")}
          </ul>
        </div>
      </div>
    </div>
  </div>
</section>`;

    /* 20. L&T AUTO REPAIR — Swiss Garage Poster with giant condensed headline & numbered 4-item service index */
    case "swiss-index":
      return `<section class="hero hero-swiss-idx">
  <div class="container">
    <div class="swiss-idx-box">
      <div class="swiss-idx-left">
        <div class="swiss-idx-top">
          <span>${esc(cfg.category.toUpperCase())}</span>
          <span>${esc(cfg.area.toUpperCase())}, NY</span>
        </div>
        <h1 class="hero-title swiss-idx-title">${headline}</h1>
        <p class="hero-sub">${esc(cfg.heroSubtitle)}</p>
        <div class="swiss-idx-list">
          ${topServices.map((s, i) => `<div class="swiss-idx-row"><span>0${i + 1}</span><strong>${esc(s.title)}</strong></div>`).join("")}
        </div>
        <div class="btn-group" style="margin-top:20px;">
          ${primaryCta(cfg, "btn-primary")}
          <a class="btn btn-accent" href="${esc(cfg.phoneHref)}">Call ${esc(cfg.phone)}</a>
        </div>
      </div>
      <div class="swiss-idx-right">
        <div class="swiss-idx-photo">
          <img src="${heroImg}" alt="${esc(cfg.photos.altHero)}" width="700" height="720">
          <div class="swiss-stamp"><strong>${esc(cfg.rating)}★</strong><span>${esc(cfg.reviewCount)} REVIEWS</span></div>
        </div>
        <div class="swiss-idx-foot">
          <span>${esc(loc)}</span>
          <span>${esc(hoursLine)}</span>
        </div>
      </div>
    </div>
  </div>
</section>`;

    /* 21. TYDINGS AUTOMOTIVE — Heritage Service Station with vintage circular emblem & counter-rotated Polaroid duo */
    case "vintage-emblem":
      return `<section class="hero hero-vintage">
  <div class="container">
    <div class="vintage-grid">
      <div class="vintage-left">
        <div class="vintage-emblem-row">
          <div class="vintage-seal"><strong>${esc(cfg.rating)}★</strong><span>IRONDEQUOIT</span></div>
          <div>
            <span class="eyebrow" style="margin-bottom:4px;">${esc(cfg.category)} · ${esc(cfg.area)}, NY</span>
            <p class="muted" style="font-size:0.88rem;margin:0;">${esc(cfg.reviewCount)} verified Google reviews</p>
          </div>
        </div>
        <h1 class="hero-title vintage-title">${headline}</h1>
        <p class="hero-sub">${esc(cfg.heroSubtitle)}</p>
        <div class="btn-group">
          ${primaryCta(cfg, "btn-primary")}
          <a class="btn btn-accent" href="${esc(cfg.phoneHref)}">Call ${esc(cfg.phone)}</a>
        </div>
        <div class="vintage-ticket-bar">
          <span><strong>Shop:</strong> ${esc(loc)}</span>
          <span><strong>Hours:</strong> ${esc(hoursLine)}</span>
        </div>
      </div>
      <div class="vintage-right">
        <div class="vintage-p1"><img src="${heroImg}" alt="${esc(cfg.photos.altHero)}" width="680" height="500"></div>
        <div class="vintage-p2"><img src="${secImg}" alt="${esc(cfg.photos.altSecondary)}" width="440" height="320"></div>
      </div>
    </div>
  </div>
</section>`;

    /* 22. BIG LANDSCAPING — Fondrill full-width lawn photo + left serif headline + floating white 3-step booking card */
    case "fondrill-booking":
      return `<section class="hero hero-fondrill">
  <img class="fondrill-bg" src="${heroImg}" alt="${esc(cfg.photos.altHero)}" width="1440" height="860">
  <div class="container">
    <div class="fondrill-grid">
      <div class="fondrill-left">
        <span class="fondrill-pill">${esc(cfg.area)}, NY · ${esc(cfg.rating)} ★ (${esc(cfg.reviewCount)} reviews)</span>
        <h1 class="hero-title fondrill-title">${headline}</h1>
        <p class="fondrill-sub">${esc(cfg.heroSubtitle)}</p>
        <div class="btn-group">
          <a class="btn btn-outline-light" href="${esc(cfg.phoneHref)}">Call ${esc(cfg.phone)}</a>
          <a class="btn btn-outline-light" href="services.html">Explore Services</a>
        </div>
      </div>
      <div class="fondrill-card">
        <span class="eyebrow" style="color:#176B3B;margin-bottom:8px;">Free Property Estimate</span>
        <h3>Simple 3-Step Care</h3>
        <ol class="fondrill-steps">
          <li><strong>01 · Call or Request</strong><span>Tell us your lawn or snow needs in ${esc(cfg.area)}.</span></li>
          <li><strong>02 · Fast On-Site Quote</strong><span>Clear, straightforward seasonal pricing.</span></li>
          <li><strong>03 · Four-Season Upkeep</strong><span>Reliable mowing, mulching &amp; winter plowing.</span></li>
        </ol>
        <a class="fondrill-cta" href="contact.html"><span>${esc(cfg.ctaText || "Request a Free Quote")}</span><span class="fondrill-arrow" aria-hidden="true">→</span></a>
        <p class="fondrill-card-meta">Serving ${esc(loc)} · ${esc(hoursLine)}</p>
      </div>
    </div>
  </div>
</section>`;

    /* 23. F&F PAINTING & SOLUTIONS — Lawnc x Paint Swatch Studio: terracotta rounded panel + offset paint swatches */
    case "lawnc-swatch":
      return `<section class="hero hero-lawnc">
  <div class="container">
    <div class="lawnc-grid">
      <div class="lawnc-panel">
        <span class="lawnc-pill">${esc(badges[0])} · ${esc(badges[1])}</span>
        <h1 class="hero-title lawnc-title">${headline}</h1>
        <p class="lawnc-sub">${esc(cfg.heroSubtitle)}</p>
        <div class="btn-group">
          ${primaryCta(cfg, "btn-light-solid")}
          <a class="btn btn-outline-light" href="${esc(cfg.phoneHref)}">Call ${esc(cfg.phone)}</a>
        </div>
        <div class="lawnc-meta">
          <span><strong>Service Area:</strong> ${esc(loc)}</span>
          <span><strong>Hours:</strong> ${esc(hoursLine)}</span>
        </div>
      </div>
      <div class="lawnc-visual">
        <div class="swatch-stack-bg swatch-c1" aria-hidden="true"><span>SAGE</span></div>
        <div class="swatch-stack-bg swatch-c2" aria-hidden="true"><span>SLATE</span></div>
        <div class="swatch-stack-bg swatch-c3" aria-hidden="true"><span>OCHRE</span></div>
        <div class="lawnc-photo">
          <img src="${heroImg}" alt="${esc(cfg.photos.altHero)}" width="700" height="720">
        </div>
      </div>
    </div>
  </div>
</section>`;

    /* 24. FAST FINISH — Architectural Blueprint Craftsman with drafting registration marks & floating Project Scope card */
    case "blueprint-spec":
      return `<section class="hero hero-blueprint-spec">
  <div class="container">
    <div class="bp-grid">
      <div class="bp-left">
        <span class="bp-tag">SPEC // ${esc(cfg.category.toUpperCase())} · ${esc(cfg.area.toUpperCase())}, NY</span>
        <h1 class="hero-title bp-title">${headline}</h1>
        <p class="hero-sub bp-sub">${esc(cfg.heroSubtitle)}</p>
        <div class="btn-group">
          ${primaryCta(cfg, "btn-accent")}
          <a class="btn btn-outline-light" href="${esc(cfg.phoneHref)}">Call ${esc(cfg.phone)}</a>
        </div>
        <div class="bp-meta">
          <span><strong>${esc(cfg.rating)} ★</strong> (${esc(cfg.reviewCount)} reviews)</span>
          <span>${esc(hoursLine)}</span>
          <span>${esc(loc)}</span>
        </div>
      </div>
      <div class="bp-right">
        <div class="bp-spec-card">
          <div class="bp-spec-photo">
            <img src="${heroImg}" alt="${esc(cfg.photos.altHero)}" width="680" height="380">
          </div>
          <div class="bp-spec-body">
            <span class="bp-spec-label">PROJECT SCOPE CHECKLIST</span>
            <ul class="bp-checks">
              ${topServices.map((s) => `<li><span>☑</span>${esc(s.title)}</li>`).join("")}
            </ul>
            <a class="btn btn-primary" style="width:100%;" href="contact.html">Request a Project Quote →</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>`;

    /* 25. CARE A LOT PET GROOMING — Wag & Whisker butter-yellow centered hero with circular Yorkie portrait & floating stickers */
    case "wag-butter":
      return `<section class="hero hero-wag">
  <div class="container">
    <div class="wag-center">
      <div class="wag-portrait-stage">
        <div class="wag-circle-photo">
          <img src="${heroImg}" alt="${esc(cfg.photos.altHero)}" width="440" height="440">
        </div>
        <span class="wag-sticker ws-1">Fresh &amp; Fluffy</span>
        <span class="wag-sticker ws-2">${esc(cfg.rating)} ★ · ${esc(cfg.reviewCount)} Reviews</span>
        <span class="wag-sticker ws-3">Gentle Care</span>
      </div>
      <span class="wag-loc-pill">🐾 ${esc(loc)} · ${esc(hoursLine)}</span>
      <h1 class="hero-title wag-title">${headline}</h1>
      <p class="hero-sub wag-sub">${esc(cfg.heroSubtitle)}</p>
      <div class="btn-group" style="justify-content:center;">
        ${primaryCta(cfg, "btn-accent")}
        <a class="btn btn-primary" href="${esc(cfg.phoneHref)}">Call ${esc(cfg.phone)}</a>
      </div>
    </div>
  </div>
</section>`;

    /* Fallback */
    default:
      return `<section class="hero hero-editorial-split">
  <div class="container">
    <div class="editorial-grid">
      <div>
        <span class="eyebrow">${icon}${esc(cfg.category)} — ${esc(cfg.area)}, NY</span>
        <h1 class="hero-title">${headline}</h1>
        <p class="hero-sub muted">${esc(cfg.heroSubtitle)}</p>
        <div class="btn-group">
          ${primaryCta(cfg, "btn-primary")}
          <a class="btn btn-outline" href="${esc(cfg.phoneHref)}">Call ${esc(cfg.phone)}</a>
        </div>
      </div>
      <div class="editorial-photo-wrap">
        <img src="${heroImg}" alt="${esc(cfg.photos.altHero)}" width="900" height="720">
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

function renderFooter(cfg, theme = {}) {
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
    ${theme.footerStyle === "giant-wordmark" ? `<div class="footer-giant-wordmark" aria-hidden="true">${esc((cfg.logoText || cfg.name).toUpperCase())}</div>` : ""}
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
  ${renderFooter(cfg, theme)}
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
    mainHtml: renderHero(cfg, theme) + "\n" + renderDivider(theme) + "\n" + sectionsHtml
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
