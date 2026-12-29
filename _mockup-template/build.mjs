#!/usr/bin/env node
/**
 * Yegor Creative — Static Mockup Generator
 * Usage:
 *   node _mockup-template/build.mjs            # builds all configs
 *   node _mockup-template/build.mjs <slug>     # builds a single business
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PRESETS } from "./presets.mjs";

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

function renderHoursBlock(cfg) {
  if (cfg.hoursVerified && Array.isArray(cfg.hours) && cfg.hours.length > 0) {
    const rows = cfg.hours
      .map(
        (h) =>
          '<li><span class="day">' +
          esc(h.day) +
          '</span><span class="time">' +
          esc(h.time) +
          "</span></li>"
      )
      .join("");
    return '<ul class="hours-list">' + rows + "</ul>";
  }
  return (
    '<div class="hours-call">' +
    "<p><strong>Call for hours</strong></p>" +
    '<p class="muted">Hours can vary by day and season. Call <a href="' +
    esc(cfg.phoneHref) +
    '">' +
    esc(cfg.phone) +
    "</a> for current availability.</p>" +
    "</div>"
  );
}

function renderMapEmbed(cfg) {
  const q = encodeURIComponent(cfg.mapQuery);
  const title = cfg.isResidential
    ? "Service area map for " + cfg.name + " in " + (cfg.serviceArea || cfg.area)
    : "Google Maps location for " + cfg.name;
  return (
    '<div class="map-frame">' +
    '<iframe title="' +
    esc(title) +
    '" src="https://www.google.com/maps?q=' +
    q +
    '&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>' +
    "</div>"
  );
}

function renderCtaButton(cfg, extraClass = "btn-primary") {
  if (cfg.bookingUrl) {
    return (
      '<a class="btn ' +
      extraClass +
      '" href="' +
      esc(cfg.bookingUrl) +
      '" target="_blank" rel="noopener noreferrer">' +
      esc(cfg.bookingLabel || "Book Online") +
      "</a>"
    );
  }
  return (
    '<a class="btn ' +
    extraClass +
    '" href="contact.html">' +
    esc(cfg.bookingLabel || "Request an Appointment") +
    "</a>"
  );
}

function renderLayout(cfg, pageKey, pageTitle, bodyHtml) {
  const navItems = [
    { key: "home", href: "index.html", label: "Home" },
    { key: "services", href: "services.html", label: cfg.servicesNavLabel || "Services" },
    { key: "about", href: "about.html", label: "About" },
    { key: "contact", href: "contact.html", label: "Contact" },
  ];

  const navLinks = navItems
    .map(
      (n) =>
        '<a href="' +
        n.href +
        '"' +
        (n.key === pageKey ? ' class="active" aria-current="page"' : "") +
        ">" +
        esc(n.label) +
        "</a>"
    )
    .join("");

  const locationLine = cfg.isResidential
    ? "Serving " + (cfg.serviceArea || cfg.area + ", NY")
    : cfg.address;

  return [
    "<!DOCTYPE html>",
    '<html lang="en">',
    "<head>",
    '  <meta charset="utf-8">',
    '  <meta name="viewport" content="width=device-width, initial-scale=1">',
    '  <meta name="robots" content="noindex, nofollow">',
    "  <title>" + esc(pageTitle) + "</title>",
    '  <meta name="description" content="' + esc(cfg.metaDescription) + '">',
    '  <link rel="stylesheet" href="assets/styles.css">',
    '  <script type="application/ld+json">',
    buildJsonLd(cfg),
    "  </script>",
    "</head>",
    '<body class="preset-' + esc(cfg.preset) + '">',
    '  <a class="skip-link" href="#main-content">Skip to main content</a>',
    '  <div class="proposal-bar" role="region" aria-label="Website proposal notice">',
    '    <div class="proposal-bar__inner">',
    '      <span class="proposal-bar__text">Website proposal for <strong>' + esc(cfg.name) + '</strong> by Yegor Creative</span>',
    '      <a class="proposal-bar__cta" href="' + HIRE_URL + '" target="_blank" rel="noopener noreferrer">Hire me</a>',
    "    </div>",
    "  </div>",
    '  <header class="site-header">',
    '    <div class="container header-inner">',
    '      <a class="brand" href="index.html">',
    '        <span class="brand-name">' + esc(cfg.logoText || cfg.name) + "</span>",
    '        <span class="brand-sub">' + esc(cfg.category) + " · " + esc(cfg.area) + ", NY</span>",
    "      </a>",
    '      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Toggle navigation">',
    "        <span></span><span></span><span></span>",
    "      </button>",
    '      <nav id="site-nav" class="site-nav" aria-label="Primary">',
    "        " + navLinks,
    '        <a class="nav-phone" href="' + esc(cfg.phoneHref) + '">' + esc(cfg.phone) + "</a>",
    "      </nav>",
    "    </div>",
    "  </header>",
    '  <main id="main-content">',
    bodyHtml,
    "  </main>",
    '  <footer class="site-footer">',
    '    <div class="container footer-grid">',
    "      <div>",
    '        <p class="footer-brand">' + esc(cfg.name) + "</p>",
    '        <p class="footer-note">' + esc(locationLine) + "</p>",
    '        <p class="footer-note"><a href="' + esc(cfg.phoneHref) + '">' + esc(cfg.phone) + "</a></p>",
    cfg.socialLink && cfg.socialLink.startsWith("http")
      ? '        <p class="footer-note"><a href="' + esc(cfg.socialLink) + '" target="_blank" rel="noopener noreferrer">' + esc(cfg.socialLabel || "Follow on Social") + "</a></p>"
      : "",
    "      </div>",
    "      <div>",
    '        <p class="footer-heading">Pages</p>',
    '        <ul class="footer-links">',
    '          <li><a href="index.html">Home</a></li>',
    '          <li><a href="services.html">' + esc(cfg.servicesNavLabel || "Services") + "</a></li>",
    '          <li><a href="about.html">About</a></li>',
    '          <li><a href="contact.html">Contact</a></li>',
    "        </ul>",
    "      </div>",
    "      <div>",
    '        <p class="footer-heading">Hours</p>',
    '        <p class="footer-note">' + (cfg.hoursVerified && cfg.hoursSummary ? esc(cfg.hoursSummary) : "Call for hours") + "</p>",
    '        <p class="footer-note">Google Rating: ' + esc(cfg.rating) + " ★ (" + esc(cfg.reviewCount) + " reviews)</p>",
    "      </div>",
    "    </div>",
    '    <div class="container footer-bottom">',
    "      <p>&copy; 2026 " + esc(cfg.name) + ". All rights reserved.</p>",
    "    </div>",
    "  </footer>",
    '  <script src="assets/main.js" defer></script>',
    "</body>",
    "</html>",
    "",
  ]
    .filter((line) => line !== "")
    .join("\n");
}

function renderHero(cfg, heroStyle) {
  const locationBadge = cfg.isResidential
    ? "Serving " + (cfg.serviceArea || cfg.area + ", NY")
    : cfg.area + ", NY · " + cfg.category;

  const actions =
    '<div class="hero-actions">' +
    renderCtaButton(cfg, "btn-primary") +
    '<a class="btn btn-secondary" href="' + esc(cfg.phoneHref) + '">Call ' + esc(cfg.phone) + "</a>" +
    "</div>";

  const ratingPill =
    '<div class="rating-pill" aria-label="Google rating ' + esc(cfg.rating) + " out of 5 from " + esc(cfg.reviewCount) + ' reviews">' +
    '<span class="stars" aria-hidden="true">' + renderStars(cfg.rating) + "</span> " +
    "<strong>" + esc(cfg.rating) + "</strong> on Google (" + esc(cfg.reviewCount) + " reviews)" +
    "</div>";

  if (heroStyle === "split") {
    return [
      '<section class="hero hero--split">',
      '  <div class="container hero-split-grid">',
      '    <div class="hero-copy">',
      '      <p class="eyebrow">' + esc(locationBadge) + "</p>",
      "      <h1>" + esc(cfg.tagline) + "</h1>",
      '      <p class="lead">' + esc(cfg.heroSubtitle) + "</p>",
      "      " + actions,
      "      " + ratingPill,
      "    </div>",
      '    <div class="hero-media">',
      '      <img src="assets/hero.webp" alt="' + esc(cfg.photos.altHero) + '" width="1200" height="750">',
      "    </div>",
      "  </div>",
      "</section>",
    ].join("\n");
  }

  if (heroStyle === "framed") {
    return [
      '<section class="hero hero--framed">',
      '  <div class="container">',
      '    <div class="hero-frame">',
      '      <div class="hero-frame-copy">',
      '        <p class="eyebrow">' + esc(locationBadge) + "</p>",
      "        <h1>" + esc(cfg.tagline) + "</h1>",
      '        <p class="lead">' + esc(cfg.heroSubtitle) + "</p>",
      "        " + actions,
      "        " + ratingPill,
      "      </div>",
      '      <div class="hero-frame-img">',
      '        <img src="assets/hero.webp" alt="' + esc(cfg.photos.altHero) + '" width="1200" height="750">',
      "      </div>",
      "    </div>",
      "  </div>",
      "</section>",
    ].join("\n");
  }

  return [
    '<section class="hero hero--full">',
    '  <img class="hero-bg" src="assets/hero.webp" alt="' + esc(cfg.photos.altHero) + '" width="1200" height="750">',
    '  <div class="hero-overlay"></div>',
    '  <div class="container hero-full-content">',
    '    <p class="eyebrow">' + esc(locationBadge) + "</p>",
    "    <h1>" + esc(cfg.tagline) + "</h1>",
    '    <p class="lead">' + esc(cfg.heroSubtitle) + "</p>",
    "    " + actions,
    "    " + ratingPill,
    "  </div>",
    "</section>",
  ].join("\n");
}

function renderHome(cfg, heroStyle) {
  const serviceCards = cfg.services
    .slice(0, 6)
    .map(
      (s) =>
        '<article class="card service-card"><div class="service-head"><h3>' +
        esc(s.title) +
        "</h3>" +
        (s.price ? '<span class="service-price">' + esc(s.price) + "</span>" : "") +
        "</div><p>" +
        esc(s.desc) +
        "</p></article>"
    )
    .join("");

  const highlightsHtml = cfg.highlights
    .map((h) => '<li><span class="check" aria-hidden="true">✓</span> ' + esc(h) + "</li>")
    .join("");

  const reviewsSection =
    cfg.reviewThemes && cfg.reviewThemes.length > 0
      ? [
          '<section class="section section-alt">',
          '  <div class="container">',
          '    <div class="section-head">',
          '      <p class="eyebrow">Customer Feedback</p>',
          "      <h2>Rated " + esc(cfg.rating) + " ★ across " + esc(cfg.reviewCount) + " Google Reviews</h2>",
          "    </div>",
          '    <div class="grid-3">',
          cfg.reviewThemes
            .map(
              (t) =>
                '<article class="card review-card"><p class="review-stars" aria-hidden="true">' +
                renderStars(cfg.rating) +
                "</p><h3>" +
                esc(t.title) +
                "</h3><p>" +
                esc(t.summary) +
                "</p></article>"
            )
            .join(""),
          "    </div>",
          "  </div>",
          "</section>",
        ].join("\n")
      : [
          '<section class="section section-alt">',
          '  <div class="container rating-banner">',
          "    <div>",
          '      <p class="eyebrow">Trusted Locally</p>',
          "      <h2>" + esc(cfg.rating) + " ★ Rating from " + esc(cfg.reviewCount) + " Google Reviews</h2>",
          '      <p class="muted">Serving ' + esc(cfg.isResidential ? cfg.serviceArea : cfg.area + " and Greater Rochester, NY") + ".</p>",
          "    </div>",
          "    <div>" + renderCtaButton(cfg, "btn-primary") + "</div>",
          "  </div>",
          "</section>",
        ].join("\n");

  const locationLabel = cfg.isResidential ? "Service Area" : "Address";
  const locationValue = cfg.isResidential ? cfg.serviceArea : cfg.address;

  return [
    renderHero(cfg, heroStyle),
    '<section class="trust-strip">',
    '  <div class="container trust-grid">',
    '    <div><span class="trust-label">Google Rating</span><strong>' + esc(cfg.rating) + " ★ (" + esc(cfg.reviewCount) + " reviews)</strong></div>",
    '    <div><span class="trust-label">' + locationLabel + "</span><strong>" + esc(locationValue) + "</strong></div>",
    '    <div><span class="trust-label">Phone</span><strong><a href="' + esc(cfg.phoneHref) + '">' + esc(cfg.phone) + "</a></strong></div>",
    '    <div><span class="trust-label">Hours</span><strong>' + (cfg.hoursVerified && cfg.hoursShort ? esc(cfg.hoursShort) : "Call for hours") + "</strong></div>",
    "  </div>",
    "</section>",
    '<section class="section">',
    '  <div class="container">',
    '    <div class="section-head section-head--row">',
    "      <div>",
    '        <p class="eyebrow">What We Offer</p>',
    "        <h2>" + esc(cfg.servicesHeading || "Popular Services") + "</h2>",
    "      </div>",
    '      <a class="text-link" href="services.html">View all ' + esc((cfg.servicesNavLabel || "services").toLowerCase()) + " →</a>",
    "    </div>",
    '    <div class="grid-3">' + serviceCards + "</div>",
    "  </div>",
    "</section>",
    '<section class="section">',
    '  <div class="container split-feature">',
    '    <div class="feature-media">',
    '      <img src="assets/feature.webp" alt="' + esc(cfg.photos.altSecondary) + '" width="900" height="640" loading="lazy">',
    "    </div>",
    '    <div class="feature-copy">',
    '      <p class="eyebrow">About ' + esc(cfg.name) + "</p>",
    "      <h2>" + esc(cfg.aboutHeading) + "</h2>",
    "      <p>" + esc(cfg.aboutParagraphs[0]) + "</p>",
    '      <ul class="highlights-list">' + highlightsHtml + "</ul>",
    '      <a class="btn btn-outline" href="about.html">Learn more about us</a>',
    "    </div>",
    "  </div>",
    "</section>",
    reviewsSection,
    '<section class="section">',
    '  <div class="container contact-preview">',
    '    <div class="card hours-card">',
    '      <p class="eyebrow">Visit or Call</p>',
    "      <h2>Hours &amp; Location</h2>",
    '      <p class="info-row"><strong>' + locationLabel + ":</strong> " + esc(locationValue) + "</p>",
    '      <p class="info-row"><strong>Phone:</strong> <a href="' + esc(cfg.phoneHref) + '">' + esc(cfg.phone) + "</a></p>",
    cfg.locationNote ? '      <p class="info-note">' + esc(cfg.locationNote) + "</p>" : "",
    "      <h3>Hours</h3>",
    "      " + renderHoursBlock(cfg),
    '      <div class="cta-row">' + renderCtaButton(cfg, "btn-primary") + '<a class="btn btn-outline" href="' + esc(cfg.phoneHref) + '">Tap to Call</a></div>',
    "    </div>",
    "    " + renderMapEmbed(cfg),
    "  </div>",
    "</section>",
  ]
    .filter(Boolean)
    .join("\n");
}

function renderServices(cfg) {
  const allCards = cfg.services
    .map(
      (s) =>
        '<article class="card service-card"><div class="service-head"><h2>' +
        esc(s.title) +
        "</h2>" +
        (s.price ? '<span class="service-price">' + esc(s.price) + "</span>" : "") +
        "</div><p>" +
        esc(s.desc) +
        "</p></article>"
    )
    .join("");

  return [
    '<section class="page-banner">',
    '  <div class="container">',
    '    <p class="eyebrow">' + esc(cfg.name) + " · " + esc(cfg.area) + ", NY</p>",
    "    <h1>" + esc(cfg.servicesHeading || "Our Services") + "</h1>",
    '    <p class="lead">' + esc(cfg.servicesIntro || ("Explore what " + cfg.name + " offers. Call us anytime with questions or to schedule.")) + "</p>",
    "  </div>",
    "</section>",
    '<section class="section">',
    '  <div class="container">',
    '    <div class="grid-2">' + allCards + "</div>",
    '    <div class="cta-box">',
    "      <div>",
    "        <h2>Ready to get started?</h2>",
    '        <p class="muted">Call <a href="' + esc(cfg.phoneHref) + '">' + esc(cfg.phone) + "</a> or reach out online to check availability.</p>",
    "      </div>",
    '      <div class="cta-row">' + renderCtaButton(cfg, "btn-primary") + '<a class="btn btn-outline" href="' + esc(cfg.phoneHref) + '">Call ' + esc(cfg.phone) + "</a></div>",
    "    </div>",
    "  </div>",
    "</section>",
  ].join("\n");
}

function renderAbout(cfg) {
  const paras = cfg.aboutParagraphs.map((p) => "<p>" + esc(p) + "</p>").join("\n");
  const highlights = cfg.highlights
    .map((h) => '<li><span class="check" aria-hidden="true">✓</span> ' + esc(h) + "</li>")
    .join("");

  return [
    '<section class="page-banner">',
    '  <div class="container">',
    '    <p class="eyebrow">About Us</p>',
    "    <h1>" + esc(cfg.aboutHeading) + "</h1>",
    '    <p class="lead">' + esc(cfg.tagline) + "</p>",
    "  </div>",
    "</section>",
    '<section class="section">',
    '  <div class="container split-feature">',
    '    <div class="feature-copy">',
    "      " + paras,
    "      <h3>Why Local Customers Choose Us</h3>",
    '      <ul class="highlights-list">' + highlights + "</ul>",
    '      <div class="cta-row">' + renderCtaButton(cfg, "btn-primary") + '<a class="btn btn-outline" href="' + esc(cfg.phoneHref) + '">Call ' + esc(cfg.phone) + "</a></div>",
    "    </div>",
    '    <div class="feature-media">',
    '      <img src="assets/feature.webp" alt="' + esc(cfg.photos.altSecondary) + '" width="900" height="640">',
    '      <div class="stat-card">',
    '        <span class="stat-num">' + esc(cfg.rating) + " ★</span>",
    '        <span class="stat-label">' + esc(cfg.reviewCount) + " Google Reviews</span>",
    "      </div>",
    "    </div>",
    "  </div>",
    "</section>",
  ].join("\n");
}

function renderContact(cfg) {
  const locationLabel = cfg.isResidential ? "Service Area" : "Address";
  const locationValue = cfg.isResidential ? cfg.serviceArea : cfg.address;

  return [
    '<section class="page-banner">',
    '  <div class="container">',
    '    <p class="eyebrow">Get in Touch</p>',
    "    <h1>Contact " + esc(cfg.name) + "</h1>",
    '    <p class="lead">Call <a href="' + esc(cfg.phoneHref) + '">' + esc(cfg.phone) + "</a> or send an inquiry below.</p>",
    "  </div>",
    "</section>",
    '<section class="section">',
    '  <div class="container contact-grid">',
    '    <div class="card">',
    "      <h2>Direct Contact</h2>",
    '      <p class="info-row"><strong>Phone:</strong> <a class="phone-big" href="' + esc(cfg.phoneHref) + '">' + esc(cfg.phone) + "</a></p>",
    '      <p class="info-row"><strong>' + locationLabel + ":</strong> " + esc(locationValue) + "</p>",
    cfg.locationNote ? '      <p class="info-note">' + esc(cfg.locationNote) + "</p>" : "",
    cfg.socialLink && cfg.socialLink.startsWith("http")
      ? '      <p class="info-row"><strong>Social:</strong> <a href="' + esc(cfg.socialLink) + '" target="_blank" rel="noopener noreferrer">' + esc(cfg.socialLabel || "Visit page") + "</a></p>"
      : "",
    cfg.bookingUrl
      ? '      <p class="info-row"><strong>Online Booking:</strong> <a href="' + esc(cfg.bookingUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(cfg.bookingLabel || "Book Online") + "</a></p>"
      : "",
    "      <h3>Hours</h3>",
    "      " + renderHoursBlock(cfg),
    "    </div>",
    '    <div class="card">',
    "      <h2>" + esc(cfg.formHeading || "Send a Request") + "</h2>",
    '      <form class="contact-form" data-demo-form novalidate>',
    '        <label>Your Name<input type="text" name="name" required placeholder="Full name"></label>',
    '        <label>Phone Number<input type="tel" name="phone" required placeholder="(585) 555-0199"></label>',
    '        <label>Service Needed<input type="text" name="service" placeholder="' + esc(cfg.services[0]?.title || "General inquiry") + '"></label>',
    '        <label>Message or Preferred Time<textarea name="message" rows="4" placeholder="Tell us how we can help..."></textarea></label>',
    '        <button class="btn btn-primary" type="submit">' + esc(cfg.bookingLabel || "Send Request") + "</button>",
    '        <p class="form-status" role="status" aria-live="polite"></p>',
    "      </form>",
    "    </div>",
    "  </div>",
    '  <div class="container map-section">',
    "    " + renderMapEmbed(cfg),
    "  </div>",
    "</section>",
  ]
    .filter(Boolean)
    .join("\n");
}

function buildVarsCss(preset, palette) {
  return [
    ":root {",
    "  --bg: " + palette.bg + ";",
    "  --surface: " + palette.surface + ";",
    "  --surface-alt: " + palette.surfaceAlt + ";",
    "  --ink: " + palette.ink + ";",
    "  --muted: " + palette.muted + ";",
    "  --primary: " + palette.primary + ";",
    "  --primary-ink: " + palette.primaryInk + ";",
    "  --accent: " + palette.accent + ";",
    "  --accent-soft: " + palette.accentSoft + ";",
    "  --hero-bg: " + palette.heroBg + ";",
    "  --font-display: " + preset.fontDisplay + ";",
    "  --font-body: " + preset.fontBody + ";",
    "  --radius: " + preset.radius + ";",
    "  --card-border: " + preset.cardBorder + ";",
    "}",
    "",
  ].join("\n");
}

function buildOne(configFile) {
  const cfg = JSON.parse(fs.readFileSync(configFile, "utf8"));
  const preset = PRESETS[cfg.preset];
  if (!preset) throw new Error("Unknown preset: " + cfg.preset + " in " + configFile);
  const palette = { ...preset.palette, ...(cfg.palette || {}) };
  const heroStyle = cfg.heroStyle || preset.defaultHeroStyle;

  const outDir = path.join(MOCKUPS_DIR, cfg.slug);
  const assetsDir = path.join(outDir, "assets");
  fs.mkdirSync(assetsDir, { recursive: true });

  const heroSrc = path.join(STOCK_DIR, cfg.photos.hero + ".webp");
  const featSrc = path.join(STOCK_DIR, cfg.photos.secondary + ".webp");
  if (!fs.existsSync(heroSrc)) throw new Error("Missing stock hero image: " + heroSrc);
  if (!fs.existsSync(featSrc)) throw new Error("Missing stock secondary image: " + featSrc);
  fs.copyFileSync(heroSrc, path.join(assetsDir, "hero.webp"));
  fs.copyFileSync(featSrc, path.join(assetsDir, "feature.webp"));

  fs.writeFileSync(path.join(assetsDir, "styles.css"), buildVarsCss(preset, palette) + BASE_CSS, "utf8");
  fs.writeFileSync(path.join(assetsDir, "main.js"), BASE_JS, "utf8");

  fs.writeFileSync(
    path.join(outDir, "index.html"),
    renderLayout(cfg, "home", cfg.name + " | " + cfg.category + " in " + cfg.area + ", NY", renderHome(cfg, heroStyle)),
    "utf8"
  );
  fs.writeFileSync(
    path.join(outDir, "services.html"),
    renderLayout(cfg, "services", (cfg.servicesNavLabel || "Services") + " | " + cfg.name, renderServices(cfg)),
    "utf8"
  );
  fs.writeFileSync(
    path.join(outDir, "about.html"),
    renderLayout(cfg, "about", "About " + cfg.name + " | " + cfg.area + ", NY", renderAbout(cfg)),
    "utf8"
  );
  fs.writeFileSync(
    path.join(outDir, "contact.html"),
    renderLayout(cfg, "contact", "Contact " + cfg.name + " | " + cfg.area + ", NY", renderContact(cfg)),
    "utf8"
  );

  return cfg.slug;
}

const targetSlug = process.argv[2];
const files = fs
  .readdirSync(CONFIGS_DIR)
  .filter((f) => f.endsWith(".json"))
  .sort();

const selected = targetSlug ? files.filter((f) => f === targetSlug + ".json") : files;
if (selected.length === 0) {
  console.error("No matching config files found.");
  process.exit(1);
}

const built = selected.map((f) => buildOne(path.join(CONFIGS_DIR, f)));
console.log("Built " + built.length + " mockup(s): " + built.join(", "));
