export const THEMES = {
  "heritage-barber": {
    "id": "heritage-barber",
    "concept": "Razor & Rogue editorial barbershop — warm blurred backdrop, floating near-black panel, huge muted-gold high-contrast serif display type, and classic barber menu.",
    "isDark": false,
    "googleFonts": "Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,600&family=DM+Sans:wght@400;500;600;700",
    "fontDisplay": "'Cormorant Garamond', Georgia, serif",
    "fontBody": "'DM Sans', system-ui, sans-serif",
    "navStyle": "classic",
    "heroLayout": "razor-panel",
    "servicesLayout": "menu-board",
    "reviewsLayout": "dark-band",
    "storyLayout": "split-right",
    "sectionOrder": [
      "services",
      "story",
      "reviews",
      "visit"
    ],
    "motif": "barber-stripe",
    "tokens": {
      "bg": "#FAF6F0",
      "bgAlt": "#F1E9DD",
      "surface": "#FFFFFF",
      "surface2": "#F5EFE6",
      "ink": "#1A1410",
      "inkMuted": "#5C5046",
      "primary": "#1C1612",
      "primaryInk": "#FAF6F0",
      "accent": "#C2A281",
      "accentInk": "#FFFFFF",
      "heroBg": "#151513",
      "heroInk": "#FAF6F0",
      "border": "#E2D6C5",
      "radius": "6px",
      "radiusLg": "12px",
      "shadow": "0 12px 32px rgba(26,20,16,0.08)",
      "proposalBg": "#14100D",
      "proposalInk": "#FAF6F0",
      "proposalBtnBg": "#C2A281",
      "proposalBtnInk": "#14100D"
    },
    "customCss": "\n      .site-header { background: #14100D; color: #FAF6F0; border-bottom: 1px solid rgba(200,146,58,0.28); }\n      .site-header a { color: #FAF6F0; }\n      .site-header .nav-cta { background: #C8923A; color: #14100D; }\n      .brand-mark { letter-spacing: 0.02em; }\n    "
  },
  "streetwear-brutal": {
    "id": "streetwear-brutal",
    "concept": "Peno Lab asymmetric barber studio — warm blush-stone backdrop, massive condensed headline crossing into portrait, rotated Polaroid secondary photo, and animated marquee.",
    "isDark": false,
    "googleFonts": "Anton&family=Space+Grotesk:wght@400;500;600;700",
    "fontDisplay": "'Anton', system-ui, sans-serif",
    "fontBody": "'Space Grotesk', system-ui, sans-serif",
    "navStyle": "bold-block",
    "heroLayout": "peno-polaroid",
    "servicesLayout": "bento",
    "reviewsLayout": "ticker-grid",
    "storyLayout": "split-left",
    "sectionOrder": [
      "services",
      "reviews",
      "story",
      "visit"
    ],
    "motif": "ticker",
    "tokens": {
      "bg": "#F4ECE8",
      "bgAlt": "#E7DAD4",
      "surface": "#FFFFFF",
      "surface2": "#EFE4DE",
      "ink": "#242321",
      "inkMuted": "#5C5450",
      "primary": "#242321",
      "primaryInk": "#F4ECE8",
      "accent": "#B8405E",
      "accentInk": "#FFFFFF",
      "heroBg": "#E7DAD4",
      "heroInk": "#242321",
      "border": "#D5C3BA",
      "radius": "4px",
      "radiusLg": "8px",
      "shadow": "5px 5px 0 #0E0E0E",
      "proposalBg": "#242321",
      "proposalInk": "#F6F5EE",
      "proposalBtnBg": "#E7DAD4",
      "proposalBtnInk": "#242321"
    },
    "customCss": ".site-header { background: #242321; color: #F4ECE8; } .site-header a { color: #F4ECE8; } .site-header .nav-cta { background: #B8405E; color: #FFFFFF; }"
  },
  "dark-bento-lounge": {
    "id": "dark-bento-lounge",
    "concept": "The Gentleman's Club dark slate-emerald barbershop — oversized condensed display headline behind portrait, interactive service menu right in the hero with Booksy booking buttons.",
    "isDark": true,
    "googleFonts": "Oswald:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700",
    "fontDisplay": "'Oswald', system-ui, sans-serif",
    "fontBody": "'Inter', system-ui, sans-serif",
    "navStyle": "pill-bar",
    "heroLayout": "gentleman-menu",
    "servicesLayout": "numbered-rows",
    "reviewsLayout": "stacked-cards",
    "storyLayout": "split-right",
    "sectionOrder": [
      "services",
      "reviews",
      "story",
      "visit"
    ],
    "motif": "grid-glow",
    "tokens": {
      "bg": "#141B1A",
      "bgAlt": "#1B2423",
      "surface": "#1E2826",
      "surface2": "#263331",
      "ink": "#F1F5F9",
      "inkMuted": "#94A3B8",
      "primary": "#C98A4B",
      "primaryInk": "#141B1A",
      "accent": "#C98A4B",
      "accentInk": "#141B1A",
      "heroBg": "#1D2725",
      "heroInk": "#F1F5F9",
      "border": "#2F3E3B",
      "radius": "14px",
      "radiusLg": "22px",
      "shadow": "0 18px 40px rgba(0,0,0,0.45)",
      "proposalBg": "#141B1A",
      "proposalInk": "#E2E8F0",
      "proposalBtnBg": "#C98A4B",
      "proposalBtnInk": "#141B1A"
    },
    "customCss": "\n      .bento-tile-accent { background: linear-gradient(135deg, #0EA5E9 0%, #38BDF8 100%); color: #07131C; }\n      .bento-tile-accent .bento-stat-num { color: #07131C; }\n      .bento-tile-accent .muted { color: #0C2B3D; }\n    "
  },
  "editorial-hair-studio": {
    "id": "editorial-hair-studio",
    "concept": "Honin IT fashion-magazine B&W hair salon — alternating ink-black and warm ivory sections, oversized cropped condensed title, and staggered grayscale-to-color portraits.",
    "isDark": false,
    "googleFonts": "Barlow+Condensed:wght@700;800&family=Inter:wght@400;500;600;700",
    "fontDisplay": "'Barlow Condensed', system-ui, sans-serif",
    "fontBody": "'Plus Jakarta Sans', system-ui, sans-serif",
    "navStyle": "minimal-line",
    "heroLayout": "fashion-bw",
    "servicesLayout": "numbered-rows",
    "reviewsLayout": "editorial",
    "storyLayout": "split-left",
    "sectionOrder": [
      "story",
      "services",
      "reviews",
      "visit"
    ],
    "motif": "hairline",
    "tokens": {
      "bg": "#F3F1EB",
      "bgAlt": "#E6E2D8",
      "surface": "#FFFFFF",
      "surface2": "#F7F1EC",
      "ink": "#0D0D0D",
      "inkMuted": "#55524D",
      "primary": "#0D0D0D",
      "primaryInk": "#F3F1EB",
      "accent": "#0D0D0D",
      "accentInk": "#F3F1EB",
      "heroBg": "#0D0D0D",
      "heroInk": "#F3F1EB",
      "border": "#D4CFC4",
      "radius": "2px",
      "radiusLg": "4px",
      "shadow": "0 10px 30px rgba(38,28,36,0.06)",
      "proposalBg": "#0D0D0D",
      "proposalInk": "#FBF9F7",
      "proposalBtnBg": "#F3F1EB",
      "proposalBtnInk": "#0D0D0D"
    },
    "customCss": ".site-header { background: #0D0D0D; color: #F3F1EB; border-bottom: 1px solid rgba(243,241,235,0.14); } .site-header a { color: #F3F1EB; } .site-header .nav-cta { background: #F3F1EB; color: #0D0D0D; }\n.site-header .nav-links a.active { color: #FFFFFF !important; border-bottom: 1px solid #FFFFFF; }\n.site-header .nav-links a[aria-current=\"page\"] { color: #FFFFFF !important; border-bottom: 1px solid #FFFFFF; }"
  },
  "royal-braiding-atelier": {
    "id": "royal-braiding-atelier",
    "concept": "SALONO luxury braiding atelier — obsidian black & muted gold hero with inline horizontal hair-detail photo pill embedded in the stacked headline, cream sections, and giant gold footer wordmark.",
    "isDark": false,
    "googleFonts": "Cinzel:wght@600;700&family=Syne:wght@700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700",
    "fontDisplay": "'Syne', system-ui, sans-serif",
    "fontBody": "'Outfit', system-ui, sans-serif",
    "navStyle": "centered",
    "heroLayout": "salono-inline",
    "servicesLayout": "cards",
    "reviewsLayout": "dark-band",
    "storyLayout": "overlap",
    "sectionOrder": [
      "services",
      "reviews",
      "story",
      "visit"
    ],
    "motif": "woven-braid",
    "tokens": {
      "bg": "#F2EEE5",
      "bgAlt": "#E8E1D3",
      "surface": "#FFFFFF",
      "surface2": "#F7EDDD",
      "ink": "#10100F",
      "inkMuted": "#59554C",
      "primary": "#10100F",
      "primaryInk": "#F2EEE5",
      "accent": "#C5A367",
      "accentInk": "#10100F",
      "heroBg": "#10100F",
      "heroInk": "#F2EEE5",
      "border": "#DCD3C1",
      "radius": "12px",
      "radiusLg": "20px",
      "shadow": "0 14px 34px rgba(22,48,36,0.09)",
      "proposalBg": "#10100F",
      "proposalInk": "#FBF5EC",
      "proposalBtnBg": "#C5A367",
      "proposalBtnInk": "#10100F"
    },
    "footerStyle": "giant-wordmark",
    "customCss": ".site-header { background: #10100F; color: #F2EEE5; border-bottom: 1px solid rgba(197,163,103,0.28); } .site-header a { color: #F2EEE5; } .site-header .nav-cta { background: #C5A367; color: #10100F; }"
  },
  "botanical-nail-spa": {
    "id": "botanical-nail-spa",
    "concept": "Lacquer serene botanical nail spa — soft sage-mist canvas, floating pill nav, delicate serif headline, tall rounded portrait with floating glass review card, and clean hours ribbon.",
    "isDark": false,
    "googleFonts": "Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;1,9..144,500&family=Plus+Jakarta+Sans:wght@400;500;600;700",
    "fontDisplay": "'Fraunces', Georgia, serif",
    "fontBody": "'Lato', system-ui, sans-serif",
    "navStyle": "pill-bar",
    "heroLayout": "lacquer-float",
    "servicesLayout": "menu-board",
    "reviewsLayout": "editorial",
    "storyLayout": "split-right",
    "sectionOrder": [
      "services",
      "story",
      "reviews",
      "visit"
    ],
    "motif": "botanical-arch",
    "tokens": {
      "bg": "#ECF2EB",
      "bgAlt": "#DFE9DD",
      "surface": "#FFFFFF",
      "surface2": "#F4F8F3",
      "ink": "#183024",
      "inkMuted": "#4E6659",
      "primary": "#1B3B2B",
      "primaryInk": "#FFFFFF",
      "accent": "#9B7B47",
      "accentInk": "#FFFFFF",
      "heroBg": "#ECF2EB",
      "heroInk": "#183024",
      "border": "#CFDDD0",
      "radius": "14px",
      "radiusLg": "28px",
      "shadow": "0 14px 36px rgba(28,50,43,0.07)",
      "proposalBg": "#183024",
      "proposalInk": "#F2F5F1",
      "proposalBtnBg": "#C7A66B",
      "proposalBtnInk": "#183024"
    }
  },
  "parisian-swiss-nails": {
    "id": "parisian-swiss-nails",
    "concept": "Halo Nail Studio editorial — warm stone canvas, giant delicate high-contrast serif with dusty-rose accent word, square manicured-hands photo, and overlapping floating service-menu card.",
    "isDark": false,
    "googleFonts": "Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,600&family=DM+Sans:wght@400;500;600;700",
    "fontDisplay": "'Cormorant Garamond', Georgia, serif",
    "fontBody": "'DM Sans', system-ui, sans-serif",
    "navStyle": "minimal-line",
    "heroLayout": "halo-editorial",
    "servicesLayout": "numbered-rows",
    "reviewsLayout": "stacked-cards",
    "storyLayout": "split-left",
    "sectionOrder": [
      "services",
      "reviews",
      "story",
      "visit"
    ],
    "motif": "swiss-rules",
    "tokens": {
      "bg": "#E9E1D8",
      "bgAlt": "#DFD5C9",
      "surface": "#F7F3EE",
      "surface2": "#EFE9E1",
      "ink": "#292623",
      "inkMuted": "#615850",
      "primary": "#292623",
      "primaryInk": "#F7F3EE",
      "accent": "#B77F87",
      "accentInk": "#FFFFFF",
      "heroBg": "#E9E1D8",
      "heroInk": "#292623",
      "border": "#D5C8B9",
      "radius": "0px",
      "radiusLg": "2px",
      "shadow": "none",
      "proposalBg": "#292623",
      "proposalInk": "#FFFFFF",
      "proposalBtnBg": "#B77F87",
      "proposalBtnInk": "#FFFFFF"
    },
    "customCss": ".site-header { background: #E9E1D8; border-bottom: 1px solid #D5C8B9; } .site-header .nav-cta { background: #292623; color: #F7F3EE; }\n.site-header .nav-cta { background: #292623 !important; color: #F7F3EE !important; }"
  },
  "peach-organic-nails": {
    "id": "peach-organic-nails",
    "concept": "Glam Nails collage studio — warm cream canvas, large arched photo cutout, floating circular nail medallion, serif + script headline, 3 quick-link tiles, and wavy raspberry divider.",
    "isDark": false,
    "googleFonts": "Playfair+Display:ital,wght@0,600;0,700;1,600&family=Caveat:wght@600;700&family=DM+Sans:wght@400;500;600;700",
    "fontDisplay": "'Playfair Display', Georgia, serif",
    "fontBody": "'Nunito', system-ui, sans-serif",
    "navStyle": "pill-bar",
    "heroLayout": "glam-arch",
    "servicesLayout": "pills-grid",
    "reviewsLayout": "ticker-grid",
    "storyLayout": "split-right",
    "sectionOrder": [
      "services",
      "story",
      "reviews",
      "visit"
    ],
    "motif": "organic-wave",
    "tokens": {
      "bg": "#F6EEDC",
      "bgAlt": "#EDE2C8",
      "surface": "#FFFDF8",
      "surface2": "#F2E7CF",
      "ink": "#2E1C22",
      "inkMuted": "#685058",
      "primary": "#B84765",
      "primaryInk": "#FFFFFF",
      "accent": "#B84765",
      "accentInk": "#FFFFFF",
      "heroBg": "#F6EEDC",
      "heroInk": "#2E1C22",
      "border": "#DFD2B8",
      "radius": "18px",
      "radiusLg": "28px",
      "shadow": "0 12px 30px rgba(217,78,65,0.10)",
      "proposalBg": "#2E1C22",
      "proposalInk": "#FFF7F2",
      "proposalBtnBg": "#B84765",
      "proposalBtnInk": "#FFFFFF"
    },
    "divider": "wave-raspberry",
    "customCss": ".site-header { background: #F6EEDC; border-bottom: 1px solid #DFD2B8; } .site-header .nav-cta { background: #B84765; color: #FFFFFF; }"
  },
  "midnight-glam-nails": {
    "id": "midnight-glam-nails",
    "concept": "Midnight glam nail lounge — deep plum-black canvas with rose radial glow, centered oversized serif headline with italic rose accent, twin arched photos, and floating glass CTA bar.",
    "isDark": true,
    "googleFonts": "Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700",
    "fontDisplay": "'Cormorant Garamond', Georgia, serif",
    "fontBody": "'Manrope', system-ui, sans-serif",
    "navStyle": "classic",
    "heroLayout": "midnight-twin-arch",
    "servicesLayout": "bento",
    "reviewsLayout": "editorial",
    "storyLayout": "overlap",
    "sectionOrder": [
      "services",
      "reviews",
      "story",
      "visit"
    ],
    "motif": "neon-glow",
    "tokens": {
      "bg": "#120B16",
      "bgAlt": "#1B1121",
      "surface": "#1E1426",
      "surface2": "#281B33",
      "ink": "#F8F1F6",
      "inkMuted": "#C2AEC4",
      "primary": "#F4A6C1",
      "primaryInk": "#120B16",
      "accent": "#F4A6C1",
      "accentInk": "#120B16",
      "heroBg": "#120B16",
      "heroInk": "#F8F1F6",
      "border": "#352442",
      "radius": "14px",
      "radiusLg": "22px",
      "shadow": "0 16px 40px rgba(0,0,0,0.5)",
      "proposalBg": "#0C070F",
      "proposalInk": "#FAF2F6",
      "proposalBtnBg": "#F4A6C1",
      "proposalBtnInk": "#120B16"
    }
  },
  "industrial-garage": {
    "id": "industrial-garage",
    "concept": "Romanos Auto energetic garage — deep red & charcoal hero, bold geometric uppercase headline, row of 4 circular service icon badges, and cream ticket-style rounded info panel.",
    "isDark": false,
    "googleFonts": "Barlow+Condensed:wght@700;800&family=Inter:wght@400;500;600;700",
    "fontDisplay": "'Barlow Condensed', system-ui, sans-serif",
    "fontBody": "'IBM Plex Sans', system-ui, sans-serif",
    "navStyle": "bold-block",
    "heroLayout": "romanos-ticket",
    "servicesLayout": "cards",
    "reviewsLayout": "dark-band",
    "storyLayout": "split-left",
    "sectionOrder": [
      "services",
      "reviews",
      "story",
      "visit"
    ],
    "motif": "garage-stripe",
    "tokens": {
      "bg": "#F8F3EF",
      "bgAlt": "#EFE6DF",
      "surface": "#FFFFFF",
      "surface2": "#EFF3F8",
      "ink": "#171414",
      "inkMuted": "#594F4D",
      "primary": "#C81D25",
      "primaryInk": "#FFFFFF",
      "accent": "#C81D25",
      "accentInk": "#FFFFFF",
      "heroBg": "#7A0C12",
      "heroInk": "#FFFFFF",
      "border": "#E3D6CD",
      "radius": "6px",
      "radiusLg": "10px",
      "shadow": "0 10px 26px rgba(15,28,46,0.08)",
      "proposalBg": "#171414",
      "proposalInk": "#F8FAFC",
      "proposalBtnBg": "#EF232C",
      "proposalBtnInk": "#FFFFFF"
    },
    "customCss": ".site-header { background: #171414; color: #FFFFFF; border-bottom: 3px solid #C81D25; } .site-header a { color: #FFFFFF; } .site-header .nav-cta { background: #C81D25; color: #FFFFFF; }"
  },
  "showroom-detailing": {
    "id": "showroom-detailing",
    "concept": "Modern Car Repair dark showroom — charcoal rounded inset hero panel with electric crimson sheen, wide geometric uppercase headline, paired buttons, and 3-column numeric stat bar.",
    "isDark": true,
    "googleFonts": "Syne:wght@700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700",
    "fontDisplay": "'Syne', system-ui, sans-serif",
    "fontBody": "'Inter', system-ui, sans-serif",
    "navStyle": "pill-bar",
    "heroLayout": "modern-showroom",
    "servicesLayout": "bento",
    "reviewsLayout": "ticker-grid",
    "storyLayout": "split-right",
    "sectionOrder": [
      "services",
      "story",
      "reviews",
      "visit"
    ],
    "motif": "showroom-sheen",
    "tokens": {
      "bg": "#0D0E12",
      "bgAlt": "#14161D",
      "surface": "#171922",
      "surface2": "#202330",
      "ink": "#F3F4F8",
      "inkMuted": "#A2A7B8",
      "primary": "#E11D48",
      "primaryInk": "#FFFFFF",
      "accent": "#E11D48",
      "accentInk": "#FFFFFF",
      "heroBg": "#14161D",
      "heroInk": "#F3F4F8",
      "border": "#282C3C",
      "radius": "8px",
      "radiusLg": "14px",
      "shadow": "0 18px 42px rgba(0,0,0,0.55)",
      "proposalBg": "#08090C",
      "proposalInk": "#F4F6FA",
      "proposalBtnBg": "#E11D48",
      "proposalBtnInk": "#FFFFFF"
    },
    "customCss": "\n      .hero-title { text-transform: uppercase; letter-spacing: 0.01em; }\n    "
  },
  "swiss-garage-poster": {
    "id": "swiss-garage-poster",
    "concept": "Swiss Garage Poster — warm cream heavy-ruled editorial grid, giant condensed poster headline, numbered 4-item service index in the hero, and stamped rating badge.",
    "isDark": false,
    "googleFonts": "Anton&family=Space+Grotesk:wght@400;500;600;700",
    "fontDisplay": "'Anton', system-ui, sans-serif",
    "fontBody": "'Work Sans', system-ui, sans-serif",
    "navStyle": "minimal-line",
    "heroLayout": "swiss-index",
    "servicesLayout": "numbered-rows",
    "reviewsLayout": "stacked-cards",
    "storyLayout": "split-left",
    "sectionOrder": [
      "services",
      "reviews",
      "story",
      "visit"
    ],
    "motif": "poster-stamp",
    "tokens": {
      "bg": "#F4F1EA",
      "bgAlt": "#EAE5D9",
      "surface": "#FFFFFF",
      "surface2": "#ECEAE1",
      "ink": "#151513",
      "inkMuted": "#55524B",
      "primary": "#14452F",
      "primaryInk": "#FFFFFF",
      "accent": "#D9531E",
      "accentInk": "#FFFFFF",
      "heroBg": "#F4F1EA",
      "heroInk": "#151513",
      "border": "#151513",
      "radius": "2px",
      "radiusLg": "4px",
      "shadow": "none",
      "proposalBg": "#14452F",
      "proposalInk": "#F3F2EC",
      "proposalBtnBg": "#F5B700",
      "proposalBtnInk": "#151513"
    },
    "customCss": "\n      .hero-title { text-transform: uppercase; letter-spacing: 0.01em; font-weight: 400; }\n    "
  },
  "clinical-auto-bento": {
    "id": "clinical-auto-bento",
    "concept": "Precision clinical auto center — bright white & cobalt blue diagnostic hero with service pill tags, bold headline, and floating inspection checklist card overlapping the service bay photo.",
    "isDark": false,
    "googleFonts": "Plus+Jakarta+Sans:wght@500;600;700;800",
    "fontDisplay": "'Plus Jakarta Sans', system-ui, sans-serif",
    "fontBody": "'Inter', system-ui, sans-serif",
    "navStyle": "classic",
    "heroLayout": "clinical-checklist",
    "servicesLayout": "cards",
    "reviewsLayout": "editorial",
    "storyLayout": "split-right",
    "sectionOrder": [
      "services",
      "story",
      "reviews",
      "visit"
    ],
    "motif": "clinical-grid",
    "tokens": {
      "bg": "#F6F9FC",
      "bgAlt": "#EAF1F8",
      "surface": "#FFFFFF",
      "surface2": "#F1F5F9",
      "ink": "#0F172A",
      "inkMuted": "#475569",
      "primary": "#1D4ED8",
      "primaryInk": "#FFFFFF",
      "accent": "#1D4ED8",
      "accentInk": "#FFFFFF",
      "heroBg": "#FFFFFF",
      "heroInk": "#0F172A",
      "border": "#D7E2EE",
      "radius": "12px",
      "radiusLg": "20px",
      "shadow": "0 10px 28px rgba(15,23,42,0.06)",
      "proposalBg": "#0F172A",
      "proposalInk": "#F8FAFC",
      "proposalBtnBg": "#3B82F6",
      "proposalBtnInk": "#FFFFFF"
    }
  },
  "vintage-service-station": {
    "id": "vintage-service-station",
    "concept": "Heritage Irondequoit service station — cream, navy & crimson with circular vintage service emblem, counter-rotated dual-photo Polaroid collage, and garage-ticket hours strip.",
    "isDark": false,
    "googleFonts": "Fraunces:ital,opsz,wght@0,9..144,600;0,9..144,700;1,9..144,600&family=DM+Sans:wght@400;500;600;700",
    "fontDisplay": "'Fraunces', Georgia, serif",
    "fontBody": "'Source Sans 3', system-ui, sans-serif",
    "navStyle": "centered",
    "heroLayout": "vintage-emblem",
    "servicesLayout": "menu-board",
    "reviewsLayout": "dark-band",
    "storyLayout": "split-left",
    "sectionOrder": [
      "story",
      "services",
      "reviews",
      "visit"
    ],
    "motif": "vintage-badge",
    "tokens": {
      "bg": "#FAF6EE",
      "bgAlt": "#F0E9DA",
      "surface": "#FFFFFF",
      "surface2": "#F6F0E2",
      "ink": "#16263D",
      "inkMuted": "#546072",
      "primary": "#1B365D",
      "primaryInk": "#FFFFFF",
      "accent": "#B91C1C",
      "accentInk": "#FFFFFF",
      "heroBg": "#FAF6EE",
      "heroInk": "#16263D",
      "border": "#DDD2BE",
      "radius": "6px",
      "radiusLg": "10px",
      "shadow": "0 10px 24px rgba(27,42,65,0.08)",
      "proposalBg": "#1B365D",
      "proposalInk": "#FBF7EE",
      "proposalBtnBg": "#DC2626",
      "proposalBtnInk": "#FFFFFF"
    }
  },
  "pitstop-tires": {
    "id": "pitstop-tires",
    "concept": "MontirQu high-energy tire shop — pitch-black hero with mustard-yellow radial glow, slanted italic wide display headline, overlapping tilted service highlight cards, and animated pit-stop marquee.",
    "isDark": true,
    "googleFonts": "Exo+2:ital,wght@0,700;0,800;1,800;1,900&family=Inter:wght@400;500;600;700",
    "fontDisplay": "'Exo 2', system-ui, sans-serif",
    "fontBody": "'Roboto', system-ui, sans-serif",
    "navStyle": "bold-block",
    "heroLayout": "montir-glow",
    "servicesLayout": "pills-grid",
    "reviewsLayout": "ticker-grid",
    "storyLayout": "split-right",
    "sectionOrder": [
      "services",
      "reviews",
      "story",
      "visit"
    ],
    "motif": "tire-tread",
    "tokens": {
      "bg": "#121210",
      "bgAlt": "#1B1B17",
      "surface": "#1E1E19",
      "surface2": "#282821",
      "ink": "#F5F5F0",
      "inkMuted": "#B8B8AA",
      "primary": "#EAB308",
      "primaryInk": "#121210",
      "accent": "#EAB308",
      "accentInk": "#121210",
      "heroBg": "#121210",
      "heroInk": "#F5F5F0",
      "border": "#333329",
      "radius": "4px",
      "radiusLg": "8px",
      "shadow": "4px 4px 0 #FACC15",
      "proposalBg": "#0A0A08",
      "proposalInk": "#FAFAFA",
      "proposalBtnBg": "#EAB308",
      "proposalBtnInk": "#121210"
    },
    "customCss": "\n      .site-header { background: #09090B; color: #FAFAFA; border-bottom: 2px solid #FACC15; }\n      .site-header .nav-links a { color: #FAFAFA; }\n      .site-header .nav-links a:hover, .site-header .nav-links a[aria-current=\"page\"] { color: #FACC15; }\n      .site-header .nav-toggle { color: #FAFAFA; border-color: rgba(250,204,21,0.5); }\n      .card, .pill-tile, .review-card { border: 2px solid #3F3F46; }\n      .hero-sticker { background: #FACC15; color: #09090B; }\n    "
  },
  "puerto-rican-tile": {
    "id": "puerto-rican-tile",
    "concept": "Golden Crust Bakery poster x Puerto Rican warmth — terracotta-orange poster frame, enormous 2-line condensed lettering with circular pastry centerpiece overlapping the center, playful stickers, and scalloped tile band.",
    "isDark": false,
    "googleFonts": "Anton&family=Fraunces:ital,opsz,wght@0,9..144,600;0,9..144,700;1,9..144,600&family=DM+Sans:wght@400;500;600;700",
    "fontDisplay": "'Anton', system-ui, sans-serif",
    "fontBody": "'DM Sans', system-ui, sans-serif",
    "navStyle": "classic",
    "heroLayout": "golden-poster",
    "servicesLayout": "menu-board",
    "reviewsLayout": "dark-band",
    "storyLayout": "split-left",
    "sectionOrder": [
      "services",
      "reviews",
      "story",
      "visit"
    ],
    "motif": "caribbean-tile",
    "tokens": {
      "bg": "#FFF6EB",
      "bgAlt": "#F7E6D0",
      "surface": "#FFFFFF",
      "surface2": "#FFF2DF",
      "ink": "#241610",
      "inkMuted": "#644A3D",
      "primary": "#E85D2A",
      "primaryInk": "#FFFFFF",
      "accent": "#0F6B6E",
      "accentInk": "#FFFFFF",
      "heroBg": "#E85D2A",
      "heroInk": "#FFF6EB",
      "border": "#E9D4BC",
      "radius": "12px",
      "radiusLg": "22px",
      "shadow": "0 14px 32px rgba(14,107,110,0.09)",
      "proposalBg": "#0F6B6E",
      "proposalInk": "#FFF9F0",
      "proposalBtnBg": "#F7C948",
      "proposalBtnInk": "#241610"
    },
    "divider": "scallop-orange"
  },
  "diner-retro": {
    "id": "diner-retro",
    "concept": "Hirana Yakitori x 1950s American Diner — cherry-red retro print hero, huge stacked display headline, angled Polaroid diner photo, round vintage location sticker, checkerboard trim, and animated marquee.",
    "isDark": false,
    "googleFonts": "Lobster&family=Oswald:wght@600;700&family=DM+Sans:wght@400;500;600;700",
    "fontDisplay": "'Lobster', Georgia, serif",
    "fontBody": "'Nunito Sans', system-ui, sans-serif",
    "navStyle": "centered",
    "heroLayout": "hirana-diner",
    "servicesLayout": "menu-board",
    "reviewsLayout": "ticker-grid",
    "storyLayout": "split-right",
    "sectionOrder": [
      "services",
      "story",
      "reviews",
      "visit"
    ],
    "motif": "diner-checker",
    "tokens": {
      "bg": "#FFF8EB",
      "bgAlt": "#F5EAD4",
      "surface": "#FFFFFF",
      "surface2": "#FFF2DC",
      "ink": "#241612",
      "inkMuted": "#634B42",
      "primary": "#C41E2B",
      "primaryInk": "#FFFFFF",
      "accent": "#157A7A",
      "accentInk": "#FFFFFF",
      "heroBg": "#C41E2B",
      "heroInk": "#FFF8EB",
      "border": "#E5D3B3",
      "radius": "10px",
      "radiusLg": "18px",
      "shadow": "0 12px 28px rgba(194,30,46,0.10)",
      "proposalBg": "#1F1310",
      "proposalInk": "#FFF8EB",
      "proposalBtnBg": "#F7C948",
      "proposalBtnInk": "#1F1310"
    }
  },
  "pastel-patisserie": {
    "id": "pastel-patisserie",
    "concept": "Maison d'Été luxury patisserie — warm blush-ivory canvas, centered high-contrast serif with script italic flourish, overlapping trio of circular dessert medallions, and scalloped berry divider.",
    "isDark": false,
    "googleFonts": "Cormorant+Garamond:ital,wght@0,600;0,700;1,500;1,600&family=Caveat:wght@600&family=DM+Sans:wght@400;500;600;700",
    "fontDisplay": "'Cormorant Garamond', Georgia, serif",
    "fontBody": "'Poppins', system-ui, sans-serif",
    "navStyle": "centered",
    "heroLayout": "maison-luxury",
    "servicesLayout": "cards",
    "reviewsLayout": "editorial",
    "storyLayout": "overlap",
    "sectionOrder": [
      "services",
      "reviews",
      "story",
      "visit"
    ],
    "motif": "bakery-scallop",
    "tokens": {
      "bg": "#FBF4F6",
      "bgAlt": "#F3E4E9",
      "surface": "#FFFFFF",
      "surface2": "#FFF0F6",
      "ink": "#3A1326",
      "inkMuted": "#734B5D",
      "primary": "#5A1838",
      "primaryInk": "#FFFFFF",
      "accent": "#C93B6B",
      "accentInk": "#FFFFFF",
      "heroBg": "#FBF4F6",
      "heroInk": "#3A1326",
      "border": "#E8CFD8",
      "radius": "18px",
      "radiusLg": "28px",
      "shadow": "0 14px 32px rgba(92,29,66,0.09)",
      "proposalBg": "#3A1326",
      "proposalInk": "#FFF7FA",
      "proposalBtnBg": "#F3A4BF",
      "proposalBtnInk": "#3A1326"
    },
    "divider": "scallop-berry"
  },
  "enchanted-patisserie": {
    "id": "enchanted-patisserie",
    "concept": "Atlas Bakery in celestial midnight & gold — inset gold-ruled midnight panel, classic serif headline with circular pastry highlight chips, pastry photo breaking out of the right frame, and gold seal stamp.",
    "isDark": true,
    "googleFonts": "Cinzel:wght@600;700&family=Cormorant+Garamond:ital,wght@0,600;1,600&family=DM+Sans:wght@400;500;600;700",
    "fontDisplay": "'Cinzel', Georgia, serif",
    "fontBody": "'Inter', system-ui, sans-serif",
    "navStyle": "minimal-line",
    "heroLayout": "atlas-breakout",
    "servicesLayout": "menu-board",
    "reviewsLayout": "editorial",
    "storyLayout": "split-left",
    "sectionOrder": [
      "services",
      "story",
      "reviews",
      "visit"
    ],
    "motif": "celestial-gold",
    "tokens": {
      "bg": "#120E24",
      "bgAlt": "#1B1535",
      "surface": "#1E183A",
      "surface2": "#28204B",
      "ink": "#F7F2E8",
      "inkMuted": "#BEB6D1",
      "primary": "#E9C46A",
      "primaryInk": "#120E24",
      "accent": "#E9C46A",
      "accentInk": "#120E24",
      "heroBg": "#120E24",
      "heroInk": "#F7F2E8",
      "border": "#352C5C",
      "radius": "10px",
      "radiusLg": "18px",
      "shadow": "0 18px 44px rgba(0,0,0,0.5)",
      "proposalBg": "#0B0818",
      "proposalInk": "#F8F2E4",
      "proposalBtnBg": "#E9C46A",
      "proposalBtnInk": "#120E24"
    }
  },
  "smoky-soul-kitchen": {
    "id": "smoky-soul-kitchen",
    "concept": "The Nocturne dark candlelit restaurant — obsidian canvas, amber-to-gold gradient display headline, vertical signature-dish list, ember-lit food photography, and circular amber CTA.",
    "isDark": true,
    "googleFonts": "Cinzel:wght@600;700&family=Oswald:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700",
    "fontDisplay": "'Oswald', system-ui, sans-serif",
    "fontBody": "'Plus Jakarta Sans', system-ui, sans-serif",
    "navStyle": "bold-block",
    "heroLayout": "nocturne-ember",
    "servicesLayout": "bento",
    "reviewsLayout": "stacked-cards",
    "storyLayout": "split-right",
    "sectionOrder": [
      "services",
      "reviews",
      "story",
      "visit"
    ],
    "motif": "ember-glow",
    "tokens": {
      "bg": "#0D0B0A",
      "bgAlt": "#171210",
      "surface": "#1B1512",
      "surface2": "#261D18",
      "ink": "#F5ECE2",
      "inkMuted": "#BCAE9E",
      "primary": "#E69A35",
      "primaryInk": "#0D0B0A",
      "accent": "#E69A35",
      "accentInk": "#0D0B0A",
      "heroBg": "#0D0B0A",
      "heroInk": "#F5ECE2",
      "border": "#33261E",
      "radius": "8px",
      "radiusLg": "14px",
      "shadow": "0 18px 40px rgba(0,0,0,0.55)",
      "proposalBg": "#080605",
      "proposalInk": "#FFF6EE",
      "proposalBtnBg": "#E69A35",
      "proposalBtnInk": "#0D0B0A"
    },
    "customCss": "\n      .site-header { background: #1C1411; color: #FFF6EE; border-bottom: 2px solid #EA580C; }\n      .site-header .nav-links a { color: #FFF6EE; }\n      .site-header .nav-links a:hover, .site-header .nav-links a[aria-current=\"page\"] { color: #F59E0B; }\n      .site-header .nav-toggle { color: #FFF6EE; border-color: rgba(245,158,11,0.5); }\n      .hero-title { letter-spacing: 0.03em; font-weight: 400; }\n    "
  },
  "old-world-deli": {
    "id": "old-world-deli",
    "concept": "Harvest Table brick-red collage — deep burgundy-brick hero with overlapping dual deli photos, staggered white serif title crossing over the collage, and white circular CTA button.",
    "isDark": false,
    "googleFonts": "Playfair+Display:ital,wght@0,600;0,700;1,600&family=DM+Sans:wght@400;500;600;700",
    "fontDisplay": "'Playfair Display', Georgia, serif",
    "fontBody": "'Source Sans 3', system-ui, sans-serif",
    "navStyle": "centered",
    "heroLayout": "harvest-collage",
    "servicesLayout": "menu-board",
    "reviewsLayout": "editorial",
    "storyLayout": "split-left",
    "sectionOrder": [
      "story",
      "services",
      "reviews",
      "visit"
    ],
    "motif": "european-rule",
    "tokens": {
      "bg": "#F7F1E6",
      "bgAlt": "#EDE4D3",
      "surface": "#FFFFFF",
      "surface2": "#F4ECDC",
      "ink": "#221C18",
      "inkMuted": "#61544A",
      "primary": "#8F262F",
      "primaryInk": "#FFFFFF",
      "accent": "#3B5B3E",
      "accentInk": "#FFFFFF",
      "heroBg": "#8F262F",
      "heroInk": "#FFFFFF",
      "border": "#DDD0BC",
      "radius": "4px",
      "radiusLg": "8px",
      "shadow": "0 10px 26px rgba(35,26,22,0.07)",
      "proposalBg": "#5A161C",
      "proposalInk": "#FFFDF8",
      "proposalBtnBg": "#F3D38C",
      "proposalBtnInk": "#221C18"
    },
    "customCss": ".site-header { background: #8F262F; color: #FFFFFF; border-bottom: 1px solid rgba(255,255,255,0.16); } .site-header a { color: #FFFFFF; } .site-header .nav-cta { background: #FFFFFF; color: #8F262F; }\n.site-header .nav-cta { background: #FFFFFF !important; color: #8F262F !important; } .site-header .nav-links a.active { color: #F3D38C !important; border-bottom: 1px solid #F3D38C; }\n.site-header .nav-links a[aria-current=\"page\"] { color: #F3D38C !important; border-bottom: 1px solid #F3D38C; }"
  },
  "playful-pet-spa": {
    "id": "playful-pet-spa",
    "concept": "Wag & Whisker butter-yellow pet grooming — warm butter-yellow centered hero, circular Yorkie portrait with floating tilted stickers, deep purple & coral accents, and wavy lavender divider.",
    "isDark": false,
    "googleFonts": "Fredoka:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700",
    "fontDisplay": "'Fredoka', system-ui, sans-serif",
    "fontBody": "'Nunito', system-ui, sans-serif",
    "navStyle": "pill-bar",
    "heroLayout": "wag-butter",
    "servicesLayout": "pills-grid",
    "reviewsLayout": "stacked-cards",
    "storyLayout": "split-left",
    "sectionOrder": [
      "services",
      "reviews",
      "story",
      "visit"
    ],
    "motif": "paw-playful",
    "tokens": {
      "bg": "#FFFBF0",
      "bgAlt": "#E2D5F5",
      "surface": "#FFFFFF",
      "surface2": "#F6F0FD",
      "ink": "#3B2D60",
      "inkMuted": "#625387",
      "primary": "#493B72",
      "primaryInk": "#FFFFFF",
      "accent": "#E8634F",
      "accentInk": "#FFFFFF",
      "heroBg": "#FFE9A3",
      "heroInk": "#3B2D60",
      "border": "#E5D9F2",
      "radius": "20px",
      "radiusLg": "30px",
      "shadow": "0 14px 30px rgba(21,107,102,0.09)",
      "proposalBg": "#3B2D60",
      "proposalInk": "#F1FAF6",
      "proposalBtnBg": "#FFE9A3",
      "proposalBtnInk": "#3B2D60"
    },
    "divider": "wave-lavender",
    "customCss": ".site-header { background: #FFE9A3; border-bottom: 1px solid rgba(73,59,114,0.14); } .site-header .nav-pill-wrap { background: #FFFFFF; } .site-header .nav-cta { background: #E8634F; color: #FFFFFF; }"
  },
  "paint-swatch-poster": {
    "id": "paint-swatch-poster",
    "concept": "Lawnc x Paint Swatch Studio — saturated terracotta rounded text panel on the left, offset stacked paint-swatch color chips peeking behind the architectural paint-roller photo on the right.",
    "isDark": false,
    "googleFonts": "Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700",
    "fontDisplay": "'Space Grotesk', system-ui, sans-serif",
    "fontBody": "'Inter', system-ui, sans-serif",
    "navStyle": "minimal-line",
    "heroLayout": "lawnc-swatch",
    "servicesLayout": "numbered-rows",
    "reviewsLayout": "dark-band",
    "storyLayout": "split-right",
    "sectionOrder": [
      "services",
      "story",
      "reviews",
      "visit"
    ],
    "motif": "paint-swatches",
    "tokens": {
      "bg": "#FAF8F4",
      "bgAlt": "#F0ECE4",
      "surface": "#FFFFFF",
      "surface2": "#F6F5F0",
      "ink": "#1C1917",
      "inkMuted": "#57534E",
      "primary": "#C85A3A",
      "primaryInk": "#FFFFFF",
      "accent": "#2D5A88",
      "accentInk": "#FFFFFF",
      "heroBg": "#FAF8F4",
      "heroInk": "#1C1917",
      "border": "#E2DCD2",
      "radius": "6px",
      "radiusLg": "12px",
      "shadow": "0 10px 28px rgba(29,31,33,0.06)",
      "proposalBg": "#1C1917",
      "proposalInk": "#FCFCFA",
      "proposalBtnBg": "#C85A3A",
      "proposalBtnInk": "#FFFFFF"
    }
  },
  "blueprint-craftsman": {
    "id": "blueprint-craftsman",
    "concept": "Architectural Blueprint Craftsman — deep navy drafting grid with corner registration marks, bold orange accent, and floating white Project Scope spec-sheet card with service checkboxes.",
    "isDark": false,
    "googleFonts": "Space+Grotesk:wght@600;700&family=JetBrains+Mono:wght@500;600&family=Inter:wght@400;500;600;700",
    "fontDisplay": "'Space Grotesk', system-ui, sans-serif",
    "fontBody": "'IBM Plex Sans', system-ui, sans-serif",
    "navStyle": "bold-block",
    "heroLayout": "blueprint-spec",
    "servicesLayout": "cards",
    "reviewsLayout": "ticker-grid",
    "storyLayout": "split-left",
    "sectionOrder": [
      "services",
      "reviews",
      "story",
      "visit"
    ],
    "motif": "blueprint-grid",
    "tokens": {
      "bg": "#F4F7FB",
      "bgAlt": "#E7EEF6",
      "surface": "#FFFFFF",
      "surface2": "#EFF3F9",
      "ink": "#0F1F33",
      "inkMuted": "#475970",
      "primary": "#EA580C",
      "primaryInk": "#FFFFFF",
      "accent": "#EA580C",
      "accentInk": "#FFFFFF",
      "heroBg": "#0F1F33",
      "heroInk": "#F4F7FB",
      "border": "#CFDCEB",
      "radius": "6px",
      "radiusLg": "12px",
      "shadow": "0 12px 28px rgba(21,35,54,0.08)",
      "proposalBg": "#0B1624",
      "proposalInk": "#F6F8FB",
      "proposalBtnBg": "#EA580C",
      "proposalBtnInk": "#FFFFFF"
    },
    "customCss": "\n.site-header { background: #0B1624 !important; border-bottom: 2px solid #EA580C !important; } .site-header .brand, .site-header .nav-links a { color: #F4F7FB !important; } .site-header .nav-links a.active { color: #FB923C !important; } .site-header .nav-cta { background: #EA580C !important; color: #FFFFFF !important; } .site-header .nav-toggle { color: #F4F7FB !important; border-color: rgba(255,255,255,0.28) !important; }"
  },
  "botanical-grounds-bento": {
    "id": "botanical-grounds-bento",
    "concept": "Fondrill landscape design — full-width lush lawn photographic hero, large left-aligned elegant serif headline, and floating white 3-step booking/quote card on the right with forest-green capsule CTA.",
    "isDark": false,
    "googleFonts": "Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700",
    "fontDisplay": "'Cormorant Garamond', Georgia, serif",
    "fontBody": "'DM Sans', system-ui, sans-serif",
    "navStyle": "pill-bar",
    "heroLayout": "fondrill-booking",
    "servicesLayout": "cards",
    "reviewsLayout": "dark-band",
    "storyLayout": "overlap",
    "sectionOrder": [
      "services",
      "story",
      "reviews",
      "visit"
    ],
    "motif": "botanical-leaf",
    "tokens": {
      "bg": "#F1EFE6",
      "bgAlt": "#E5E2D4",
      "surface": "#FFFFFF",
      "surface2": "#EDF0E6",
      "ink": "#17201B",
      "inkMuted": "#4E5B52",
      "primary": "#176B3B",
      "primaryInk": "#FFFFFF",
      "accent": "#173324",
      "accentInk": "#FFFFFF",
      "heroBg": "#173324",
      "heroInk": "#FFFFFF",
      "border": "#D6D2C2",
      "radius": "14px",
      "radiusLg": "22px",
      "shadow": "0 12px 30px rgba(24,58,40,0.08)",
      "proposalBg": "#173324",
      "proposalInk": "#F4F5EE",
      "proposalBtnBg": "#6CC04A",
      "proposalBtnInk": "#17201B"
    }
  }
};

export const SLUG_TO_THEME = {
  "alpha-european-grocery-and-deli": "old-world-deli",
  "big-landscaping": "botanical-grounds-bento",
  "borinquen-bakery": "puerto-rican-tile",
  "brandons-auto-detailing": "showroom-detailing",
  "care-a-lot-pet-grooming": "playful-pet-spa",
  "cc-nails": "parisian-swiss-nails",
  "d-and-b-auto-service": "industrial-garage",
  "fast-finish": "blueprint-craftsman",
  "ff-painting-and-solutions": "paint-swatch-poster",
  "grill-kingz": "smoky-soul-kitchen",
  "inamagic-african-hair-braiding": "royal-braiding-atelier",
  "l-and-t-auto-repair": "swiss-garage-poster",
  "leons-quality-cuts": "heritage-barber",
  "mr-beenz-diner": "diner-retro",
  "pastrymancer": "enchanted-patisserie",
  "rocks-hair-design": "editorial-hair-studio",
  "sams-tires": "pitstop-tires",
  "special-t-cakes-and-desserts": "pastel-patisserie",
  "tt-nail-spa": "botanical-nail-spa",
  "ty-ty-nails": "peach-organic-nails",
  "tydings-automotive": "vintage-service-station",
  "vibe-nails": "midnight-glam-nails",
  "visions-barbershop": "streetwear-brutal",
  "webster-auto-clinic": "clinical-auto-bento",
  "zool-barbershop": "dark-bento-lounge"
};

/* ===== Batch 2 themes ===== */
const b2esc = (s = "") => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
function b2ctx(cfg, h) {
  const c = { ...h, cfg, esc: b2esc, e: b2esc };
  c.name = b2esc(cfg.name);
  c.phone = b2esc(cfg.phone);
  c.tel = b2esc(cfg.phoneHref);
  c.sub = b2esc(cfg.heroSubtitle);
  c.call = (cls = "btn-outline", label) => '<a class="btn ' + cls + '" href="' + c.tel + '">' + (label || "Call " + c.phone) + '</a>';
  c.telA = (cls = "") => '<a class="' + cls + '" href="' + c.tel + '">' + c.phone + '</a>';
  c.img = (cls = "", lazy = false) => '<img class="' + cls + '" src="' + h.heroImg + '" alt="' + b2esc(cfg.photos.altHero) + '" width="1200" height="800"' + (lazy ? ' loading="lazy"' : '') + '>';
  c.img2 = (cls = "", lazy = false) => '<img class="' + cls + '" src="' + h.secImg + '" alt="' + b2esc(cfg.photos.altSecondary) + '" width="900" height="675"' + (lazy ? ' loading="lazy"' : '') + '>';
  c.cta = (cls = "btn-primary") => h.primaryCta(cfg, cls);
  c.actions = (a = "btn-primary", b = "btn-outline") => '<div class="btn-group b2-actions">' + c.cta(a) + c.call(b) + '</div>';
  c.rating = b2esc(cfg.rating) + ' ★';
  c.reviews = b2esc(cfg.rating) + ' ★ · ' + b2esc(cfg.reviewCount) + ' Google reviews';
  c.chips = (cls = "b2-chips") => '<ul class="' + cls + '">' + h.badges.map(b => '<li>' + b2esc(b) + '</li>').join("") + '</ul>';
  c.svcs = (n, f) => (cfg.services || []).slice(0, n).map((s, i) => f(s, i)).join("");
  c.title = '<h1 class="hero-title b2-title">' + h.headline + '</h1>';
  c.place = b2esc(cfg.isResidential ? (cfg.serviceArea || cfg.area + ", NY") : cfg.addressParts.street);
  c.cat = b2esc(cfg.category);
  c.area = b2esc(cfg.area);
  c.hrs = b2esc(h.hoursLine);
  c.rev0 = cfg.reviewThemes[0];
  return c;
}
const B2_BASE = ".b2{background:var(--hero-bg);color:var(--hero-ink);}.b2-title{line-height:1.02;letter-spacing:-0.01em;}.b2-sub{max-width:52ch;margin-bottom:24px;font-size:1.05rem;}.b2-chips{list-style:none;margin:22px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:8px;}.b2-chips li{font-size:.8rem;font-weight:700;letter-spacing:.04em;padding:6px 12px;border:1px solid currentColor;border-radius:999px;}.b2 img.cover{width:100%;height:100%;object-fit:cover;}.site-footer{margin-top:0;}.eyebrow,.card-num,.row-idx,.menu-tag,.highlights-list li::before,.review-quote-mark,.trophy-score,.form-status{color:var(--b2-text-accent,var(--accent));}.reviews-dark-band .eyebrow{color:inherit;opacity:.85;}.nav-links a:hover,.nav-links a[aria-current=page]{color:var(--b2-nav-active,var(--b2-text-accent,var(--accent)));}.nav-bold-block .nav-links a:hover,.nav-bold-block .nav-links a[aria-current=page]{color:var(--b2-nav-active,var(--accent));}.nav-links a{opacity:1;}:focus-visible{outline:3px solid currentColor;outline-offset:3px;}@media(max-width:520px){.b2-actions .btn{flex:1 1 100%;}.brand-mark{font-size:1.08rem;}.proposal-text{white-space:normal;font-size:.74rem;overflow:visible;}.proposal-bar-inner{padding:6px 14px;}}@media(max-width:900px){.gs-photo{order:2;}.ib-oval{order:2;}}";

function b2theme(id, o) {
  const [bg, bgAlt, ink, inkMuted, primary, primaryInk, accent, accentInk, heroBg, heroInk] = o.c;
  const dark = !!o.dark;
  return {
    id, concept: o.concept, isDark: dark,
    googleFonts: o.g.replace(/\//g, "&family="),
    fontDisplay: o.fd, fontBody: o.fb,
    navStyle: o.nav || "classic", heroLayout: "b2-" + id,
    servicesLayout: o.s || "cards", reviewsLayout: o.r || "editorial", storyLayout: o.st || "split-right",
    sectionOrder: (o.order || "services,story,reviews,visit").split(","),
    motif: "b2-" + id,
    tokens: {
      bg, bgAlt, surface: o.surface || (dark ? bgAlt : "#FFFFFF"), surface2: o.surface2 || bgAlt,
      ink, inkMuted, primary, primaryInk, accent, accentInk, heroBg, heroInk,
      border: o.border || (dark ? "rgba(255,255,255,0.14)" : "rgba(0,0,0,0.12)"),
      radius: o.rad || "10px", radiusLg: o.radLg || "18px",
      shadow: o.shadow || (dark ? "0 16px 36px rgba(0,0,0,0.4)" : "0 10px 28px rgba(20,20,20,0.07)"),
      proposalBg: o.pb || (dark ? "#000000" : primary), proposalInk: o.pi || (dark ? "#FFFFFF" : primaryInk),
      proposalBtnBg: o.pbb || (accent === primary ? (o.pb ? primary : primaryInk) : accent), proposalBtnInk: o.pbi || (accent === primary ? (o.pb ? primaryInk : primary) : accentInk)
    },
    customCss: B2_BASE + (o.ta ? ":root{--b2-text-accent:" + o.ta + ";}" : "") + (o.na ? ":root{--b2-nav-active:" + o.na + ";}" : "") + (o.css || ""),
    renderHero: (cfg, h) => o.hero(b2ctx(cfg, h))
  };
}

const B2 = [];

B2.push(b2theme("golden-stitch-atelier", {
  concept: "Navy pinstripe tailor's workshop with a gold measuring-tape ruler and a stitched garment tag.",
  g: "Bodoni+Moda:ital,opsz,wght@0,6..96,500;0,6..96,700;1,6..96,500/Karla:wght@400;500;700",
  fd: "'Bodoni Moda', Georgia, serif", fb: "'Karla', system-ui, sans-serif",
  c: ["#F7F4EC","#EDE7D8","#14213D","#46506A","#14213D","#F7F4EC","#E3B23C","#14213D","#14213D","#F7F4EC"],
  ta:"#8A5F00", na:"#E3B23C", rad:"2px", radLg:"4px", nav:"bold-block", s:"menu-board", r:"stacked-cards", st:"split-left", order:"services,reviews,story,visit",
  css: ".b2-gs{padding:40px 0 70px;background-image:repeating-linear-gradient(90deg,rgba(255,255,255,.05) 0 1px,transparent 1px 14px);}.gs-grid{display:grid;gap:32px;align-items:center;}.gs-photo{position:relative;aspect-ratio:5/4;outline:2px dashed #E3B23C;outline-offset:8px;margin:10px;}.gs-tag{position:absolute;right:-6px;bottom:-18px;background:#F7F4EC;color:#14213D;padding:12px 18px 12px 28px;font-family:var(--font-display);font-style:italic;transform:rotate(-5deg);box-shadow:0 10px 20px rgba(0,0,0,.3);}.gs-tag::before{content:'';position:absolute;left:10px;top:50%;width:8px;height:8px;margin-top:-4px;border-radius:50%;background:#14213D;}.b2-gs .b2-title{font-size:clamp(2.8rem,6.6vw,5.6rem);font-weight:500;}.b2-gs .b2-title em{color:#E3B23C;}.gs-kicker{font-size:.78rem;letter-spacing:.24em;text-transform:uppercase;color:#E3B23C;font-weight:700;}.gs-tape{position:absolute;left:0;right:0;bottom:0;height:34px;background:#E3B23C;color:#14213D;background-image:repeating-linear-gradient(90deg,#14213D 0 1px,transparent 1px 10px),repeating-linear-gradient(90deg,#14213D 0 2px,transparent 2px 50px);background-size:100% 8px,100% 16px;background-repeat:no-repeat;display:flex;justify-content:space-around;align-items:flex-end;font-size:.7rem;font-weight:700;padding-bottom:3px;}.gs-meta{margin-top:20px;font-size:.92rem;opacity:.9;}@media(min-width:900px){.b2-gs{padding:64px 0 100px;}.gs-grid{grid-template-columns:1fr 1fr;gap:64px;}}.menu-board{border:2px dashed #C9A54A;background:#FFFDF7;}.section-head{border-left:4px solid #E3B23C;padding-left:18px;}.site-footer{border-top:8px solid #E3B23C;}.card,.review-card{border-radius:2px;}.section-head h2{font-weight:500;}",
  hero: c => `<section class="hero b2 b2-gs"><div class="container gs-grid"><div class="gs-photo">${c.img("cover")}<span class="gs-tag">${c.rating} on Google</span></div><div><p class="gs-kicker">${c.cat} · ${c.place}</p>${c.title}<p class="b2-sub">${c.sub}</p>${c.actions("btn-accent")}<p class="gs-meta">Hours: ${c.hrs}</p></div></div><div class="gs-tape" aria-hidden="true"><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span></div></section>`
}));

B2.push(b2theme("storybook-puppy-cottage", {
  concept: "Storybook cottage groomer: sky-blue sky, cloud puffs, a house-shaped photo window, and rounded bubbly type.",
  g: "Baloo+2:wght@600;700;800/Nunito:wght@400;600;700",
  fd: "'Baloo 2', system-ui, sans-serif", fb: "'Nunito', system-ui, sans-serif",
  c: ["#F3FAFF","#E1F1FB","#16324F","#3F5873","#1C5D99","#FFFFFF","#FF8A5B","#2A1306","#BFE3FA","#10304F"],
  ta:"#1C5D99", rad:"18px", radLg:"28px", nav:"pill-bar", s:"pills-grid", r:"editorial", order:"story,services,reviews,visit", border:"#C7E2F3",
  css: ".nav-pill-bar{background:#BFE3FA;}.section-head{text-align:center;margin-inline:auto;}.b2-pc{padding:36px 0 90px;}.pc-grid{display:grid;gap:28px;align-items:center;}.b2-pc .b2-title{font-size:clamp(2.7rem,6vw,5rem);font-weight:800;}.b2-pc .b2-title em{font-style:normal;color:#1C5D99;}.pc-hut{position:relative;background:#fff;padding:14px;clip-path:polygon(50% 0,100% 28%,100% 100%,0 100%,0 28%);max-width:520px;margin:0 auto;width:100%;}.pc-hut img{clip-path:polygon(50% 0,100% 27%,100% 100%,0 100%,0 27%);aspect-ratio:1/1;width:100%;object-fit:cover;object-position:62% 50%;}.pc-wrap{position:relative;}.pc-paw{position:absolute;right:0;bottom:-16px;background:#FF8A5B;color:#2A1306;border-radius:50%;width:112px;height:112px;display:grid;place-content:center;text-align:center;font-family:var(--font-display);font-weight:800;transform:rotate(-10deg);border:4px solid #fff;line-height:1.1;}.pc-paw b{font-size:1.7rem;}.pc-cloud{position:absolute;left:0;right:0;bottom:0;height:70px;background:var(--bg);-webkit-mask:radial-gradient(circle 45px at 45px 45px,#000 98%,transparent) 0 0/90px 100%,linear-gradient(#000 0 0) 0 45px/100% 100% no-repeat;mask:radial-gradient(circle 45px at 45px 45px,#000 98%,transparent) 0 0/90px 100%,linear-gradient(#000 0 0) 0 45px/100% 100% no-repeat;}.b2-pc .b2-chips li{background:#fff;border:0;}@media(min-width:900px){.pc-grid{grid-template-columns:1fr 1fr;gap:50px;}.b2-pc{padding:40px 0 110px;}.pc-hut{max-width:500px;}}.pill-tile{border-left:1.5px solid var(--border);border-radius:28px 28px 28px 6px;}.story-photo{border-radius:40% 40% 28px 28px;}",
  hero: c => `<section class="hero b2 b2-pc"><div class="container pc-grid"><div>${c.title}<p class="b2-sub">${c.sub}</p>${c.actions()}${c.chips()}</div><div class="pc-wrap"><div class="pc-hut">${c.img()}</div><div class="pc-paw"><b>${c.e(c.cfg.rating)}</b>★ stars</div></div></div><div class="pc-cloud" aria-hidden="true"></div></section>`
}));

B2.push(b2theme("service-desk-teal", {
  concept: "Clean instrument-panel auto shop: a diagonal teal cutaway photo and a dashboard-style info strip.",
  g: "Chivo:wght@700;900/IBM+Plex+Sans:wght@400;500;600",
  fd: "'Chivo', system-ui, sans-serif", fb: "'IBM Plex Sans', system-ui, sans-serif",
  c: ["#F4F7F6","#E6EEEC","#0E2421","#435856","#0B5C55","#FFFFFF","#F2A900","#1E1500","#FFFFFF","#0E2421"],
  ta:"#0B5C55", rad:"6px", radLg:"10px", nav:"classic", s:"numbered-rows", r:"dark-band", st:"split-left", order:"reviews,services,story,visit",
  css: ".b2-sd{display:grid;}.sd-copy{padding:36px 20px 32px;}.sd-copy h1{font-size:clamp(2.4rem,5.4vw,4.6rem);font-weight:900;letter-spacing:-.03em;}.sd-copy h1 em{font-style:normal;color:#0B5C55;}.sd-media{position:relative;min-height:280px;background:#0B5C55;}.sd-media img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;}.sd-dash{display:grid;grid-template-columns:1fr 1fr;background:#0E2421;color:#fff;border-top:4px solid #F2A900;}.sd-dash>div{padding:16px 20px;border-right:1px solid rgba(255,255,255,.2);}.sd-dash small{display:block;text-transform:uppercase;letter-spacing:.14em;font-size:.7rem;color:#FFD36A;font-weight:600;}.sd-dash b{font-weight:600;}.sd-tag{display:inline-block;background:#E6EEEC;color:#0B5C55;font-family:ui-monospace,monospace;font-size:.78rem;padding:5px 10px;margin-bottom:16px;}@media(min-width:900px){.b2-sd{grid-template-columns:1fr 1fr;}.sd-copy{padding:70px 50px 60px max(20px,calc((100vw - 1180px)/2 + 20px));}.sd-media{clip-path:polygon(14% 0,100% 0,100% 100%,0 100%);}.sd-dash{grid-column:1/-1;grid-template-columns:repeat(4,1fr);}}.numbered-row:hover{background:var(--surface);}.numbered-row h3{text-transform:uppercase;letter-spacing:.02em;}",
  hero: c => `<section class="hero b2 b2-sd"><div class="sd-copy"><span class="sd-tag">// ${c.cat} — ${c.area}</span>${c.title}<p class="b2-sub">${c.sub}</p>${c.actions()}</div><div class="sd-media">${c.img()}</div><div class="sd-dash"><div><small>Rating</small><b>${c.rating} / 5</b></div><div><small>Reviews</small><b>${c.cfg.reviewCount} on Google</b></div><div><small>Hours</small><b>${c.hrs}</b></div><div><small>Shop</small><b>${c.place}</b></div></div></section>`
}));

B2.push(b2theme("mint-control-panel", {
  concept: "Retro appliance control panel in mint and cherry with dial knobs and a rounded machine-window photo.",
  g: "Rubik:wght@500;700;800/Figtree:wght@400;600;700",
  fd: "'Rubik', system-ui, sans-serif", fb: "'Figtree', system-ui, sans-serif",
  c: ["#F2FBF8","#DDF3EC","#12312B","#3D5C55","#12312B","#FFFFFF","#C8102E","#FFFFFF","#B8E6D8","#12312B"],
  ta:"#B00E28", rad:"14px", radLg:"26px", nav:"classic", s:"bento", r:"stacked-cards", border:"#BFE0D6",
  css: ".b2-cp{padding:36px 0 48px;}.cp-panel{background:#FBFDFC;border-radius:30px;padding:20px;display:grid;gap:22px;box-shadow:0 12px 0 #7FC7B2,0 30px 50px rgba(18,49,43,.2);border:3px solid #12312B;}.cp-photo{border-radius:20px;overflow:hidden;aspect-ratio:4/3;border:3px solid #12312B;}.b2-cp h1{font-size:clamp(2.4rem,5vw,4.3rem);font-weight:800;}.b2-cp h1 em{font-style:normal;color:#C8102E;}.cp-knobs{display:flex;gap:18px;margin-bottom:18px;}.cp-knobs i{width:34px;height:34px;border-radius:50%;border:3px solid #12312B;position:relative;background:#DDF3EC;}.cp-knobs i::after{content:'';position:absolute;left:12px;top:3px;width:3px;height:10px;background:#C8102E;}.cp-knobs i:nth-child(2){transform:rotate(70deg);}.cp-knobs i:nth-child(3){transform:rotate(-60deg);}.cp-bar{display:grid;gap:8px;margin-top:28px;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));}.cp-bar div{background:#12312B;color:#fff;border-radius:14px;padding:14px 16px;font-weight:600;display:flex;gap:10px;align-items:center;}.cp-bar div::before{content:'';width:10px;height:10px;border-radius:50%;background:#7FE0BF;flex:none;}@media(min-width:900px){.cp-panel{grid-template-columns:1.05fr .95fr;padding:34px;gap:40px;align-items:center;}.b2-cp{padding:48px 0 60px;}}.services-bento-grid .card:first-child .card-num{color:#7FE0BF;}",
  hero: c => `<section class="hero b2 b2-cp"><div class="container"><div class="cp-panel"><div><div class="cp-knobs" aria-hidden="true"><i></i><i></i><i></i></div>${c.title}<p class="b2-sub">${c.sub}</p>${c.actions("btn-accent")}</div><div class="cp-photo">${c.img("cover")}</div></div><div class="cp-bar">${c.badges.slice(1,3).map(b=>"<div>"+c.e(b)+"</div>").join("")}<div>${c.reviews}</div><div>${c.hrs}</div></div></div></section>`
}));

B2.push(b2theme("denim-work-order", {
  concept: "Denim-and-tan workwear shop with a clipboard work order tucked beside a full-height garage photo.",
  g: "Zilla+Slab:ital,wght@0,600;0,700;1,600/Work+Sans:wght@400;500;600;700",
  fd: "'Zilla Slab', Georgia, serif", fb: "'Work Sans', system-ui, sans-serif",
  c: ["#F3EFE7","#E6DFD2","#1D2A38","#4E5A66","#24456B","#FFFFFF","#C98A4B","#1D1206","#24456B","#F7F2E8"],
  ta:"#7A4A1A", na:"#F2C48F", rad:"4px", radLg:"8px", nav:"bold-block", s:"cards", r:"editorial", order:"services,reviews,story,visit",
  css: ".b2-wo{padding:40px 0 50px;background-image:repeating-linear-gradient(135deg,rgba(255,255,255,.035) 0 2px,transparent 2px 6px);}.wo-grid{display:grid;gap:30px;align-items:center;}.b2-wo h1{font-size:clamp(2.6rem,5.8vw,5rem);}.b2-wo h1 em{color:#F2C48F;}.wo-art{position:relative;padding-bottom:120px;}.wo-photo{aspect-ratio:4/3;overflow:hidden;border:6px solid #F3EFE7;}.wo-clip{position:absolute;left:12px;right:12px;bottom:0;background:#FFFDF6;color:#1D2A38;padding:24px 18px 14px;transform:rotate(-2deg);box-shadow:0 14px 30px rgba(0,0,0,.35);background-image:repeating-linear-gradient(transparent 0 27px,#D9E3EE 27px 28px);}.wo-clip::before{content:'';position:absolute;top:-12px;left:50%;width:80px;margin-left:-40px;height:22px;background:#9AA4AE;border-radius:4px;}.wo-clip h2{font-size:1.1rem;text-transform:uppercase;letter-spacing:.12em;margin-bottom:6px;}.wo-clip ul{list-style:none;margin:0;padding:0;}.wo-clip li{display:flex;justify-content:space-between;gap:10px;font-size:.9rem;line-height:28px;}.wo-clip b{color:#7A4A1A;}@media(min-width:900px){.wo-grid{grid-template-columns:1fr 1fr;gap:56px;}.wo-clip{left:-50px;right:auto;width:320px;}.wo-art{padding-bottom:90px;}.b2-wo{padding:60px 0;}}.card{border-top:4px solid #C98A4B;border-radius:2px;}.section{padding:80px 0;}.numbered-row{}",
  hero: c => `<section class="hero b2 b2-wo"><div class="container wo-grid"><div><p style="letter-spacing:.18em;text-transform:uppercase;font-weight:600;font-size:.8rem;color:#F2C48F;">${c.cat} · ${c.place}</p>${c.title}<p class="b2-sub">${c.sub}</p>${c.actions("btn-accent")}</div><div class="wo-art"><div class="wo-photo">${c.img("cover")}</div><div class="wo-clip"><h2>Work order</h2><ul><li><span>Rating</span><b>${c.rating}</b></li><li><span>Google reviews</span><b>${c.cfg.reviewCount}</b></li><li><span>Hours</span><b>${c.hrs}</b></li><li><span>Phone</span>${c.telA()}</li></ul></div></div></div></section>`
}));

B2.push(b2theme("cobalt-coral-clipper", {
  concept: "Saturated cobalt field with coral blocks, a tall portrait column, and vertical scrolling-style side labels.",
  g: "Archivo+Black/Archivo:wght@400;500;700",
  fd: "'Archivo Black', system-ui, sans-serif", fb: "'Archivo', system-ui, sans-serif",
  dark:false,
  c: ["#F6F4FF","#E8E4FB","#16125C","#47438A","#2317C9","#FFFFFF","#FF7A59","#1F0A04","#2317C9","#FFFFFF"],
  ta:"#2317C9", na:"#FF9C83", rad:"0px", radLg:"0px", nav:"bold-block", s:"numbered-rows", r:"stacked-cards", st:"split-left", order:"services,reviews,story,visit", shadow:"6px 6px 0 #FF7A59",
  css: ".nav-bold-block{border-bottom:4px solid #FF7A59;}.b2-cc{display:flex;flex-direction:column;}.cc-side{background:#FF7A59;color:#1F0A04;display:flex;gap:18px;justify-content:center;padding:8px;font-weight:700;text-transform:uppercase;letter-spacing:.16em;font-size:.72rem;}.cc-body{display:grid;gap:28px;padding:32px 20px 40px;align-items:end;}.b2-cc h1{font-size:clamp(2.8rem,7vw,6.2rem);text-transform:uppercase;font-weight:400;line-height:.95;}.b2-cc h1 em{font-style:normal;color:#FF9C83;}.cc-pic{position:relative;max-width:440px;width:100%;justify-self:center;}.cc-pic::before{content:'';position:absolute;inset:18px -18px -18px 18px;background:#FF7A59;}.cc-pic img{position:relative;width:100%;aspect-ratio:4/5;object-fit:cover;object-position:50% 25%;}.cc-score{display:flex;gap:22px;margin-top:26px;border-top:2px solid rgba(255,255,255,.4);padding-top:14px;font-size:.9rem;}.cc-score b{display:block;font-family:var(--font-display);font-weight:400;font-size:1.5rem;}@media(min-width:900px){.b2-cc{flex-direction:row;}.cc-side{writing-mode:vertical-rl;transform:rotate(180deg);padding:12px 10px;}.cc-body{grid-template-columns:1.25fr .75fr;gap:60px;padding:50px 60px 60px;flex:1;max-width:1240px;margin:0 auto;}.cc-pic img{max-height:560px;}}.numbered-row{border-bottom:2px solid #16125C;}.row-idx{font-weight:400;}h2{font-weight:400;text-transform:uppercase;}h3{font-weight:400;}",
  hero: c => `<section class="hero b2 b2-cc"><div class="cc-side" aria-hidden="true">${c.svcs(3, s => "<span>"+c.e(s.title)+"</span>")}</div><div class="cc-body"><div>${c.title}<p class="b2-sub">${c.sub}</p>${c.actions("btn-accent")}<div class="cc-score"><div><b>${c.e(c.cfg.rating)}</b>Google rating</div><div><b>${c.cfg.reviewCount}</b>reviews</div><div><b>Visit</b>${c.place}</div></div></div><div class="cc-pic">${c.img()}</div></div></section>`
}));

B2.push(b2theme("open-water-marine", {
  concept: "Open-water navigation look: aerial ocean hero, compass rose, nautical chart lines, and a wave crest.",
  g: "Lexend:wght@400;600;700/Source+Sans+3:wght@400;600;700",
  fd: "'Lexend', system-ui, sans-serif", fb: "'Source Sans 3', system-ui, sans-serif",
  c: ["#F2F7FA","#E2EDF3","#0A2530","#3E5863","#0A3A4A","#FFFFFF","#F4C95D","#1B1400","#062A36","#FFFFFF"],
  ta:"#0A5670", rad:"999px", radLg:"20px", nav:"classic", s:"bento", r:"dark-band", order:"services,story,reviews,visit",
  css: ".b2-ow{min-height:560px;display:flex;align-items:center;padding:50px 0 110px;}.ow-bg{position:absolute;inset:0;}.b2-ow::after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,rgba(4,28,38,.95) 0%,rgba(4,28,38,.82) 52%,rgba(4,28,38,.35) 100%);}.b2-ow .container{position:relative;z-index:2;display:grid;gap:26px;}.b2-ow h1{font-size:clamp(2.4rem,5.6vw,4.9rem);font-weight:700;}.b2-ow h1 em{font-style:normal;color:#F4C95D;}.ow-side{position:relative;justify-self:center;}.ow-port{width:220px;height:220px;border-radius:50%;overflow:hidden;border:8px solid #F4C95D;box-shadow:0 0 0 10px rgba(244,201,93,.25),0 20px 40px rgba(0,0,0,.5);}.ow-compass{width:110px;height:110px;position:absolute;left:-30px;bottom:-14px;}.ow-tabs{display:flex;flex-wrap:wrap;gap:0;margin-top:28px;border:1px solid rgba(255,255,255,.5);border-radius:999px;width:fit-content;overflow:hidden;}.ow-tabs span{padding:8px 16px;font-size:.82rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;border-right:1px solid rgba(255,255,255,.4);}.ow-tabs span:last-child{border:0;}.ow-wave{position:absolute;bottom:-1px;left:0;width:100%;height:70px;z-index:3;}@media(min-width:900px){.b2-ow .container{grid-template-columns:1.4fr .6fr;align-items:center;}.ow-port{width:320px;height:320px;}.ow-compass{width:150px;height:150px;left:-60px;}}@media(max-width:899px){.b2-ow::after{background:rgba(4,28,38,.84);}.ow-tabs{border-radius:16px;}}.card,.review-card,.form-field input,.form-field textarea,.form-field select,.hours-call{border-radius:14px;}.services-bento-grid .card:first-child .card-num{color:#F4C95D;}",
  hero: c => `<section class="hero b2 b2-ow">${c.img("cover ow-bg")}<div class="container"><div><p style="letter-spacing:.2em;text-transform:uppercase;font-weight:700;font-size:.8rem;color:#F4C95D;">${c.place} · ${c.area}</p>${c.title}<p class="b2-sub">${c.sub}</p>${c.actions("btn-accent")}<div class="ow-tabs">${c.badges.map(b=>"<span>"+c.e(b)+"</span>").join("")}</div></div><div class="ow-side"><div class="ow-port">${c.img2("cover")}</div><svg class="ow-compass" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="92" fill="#062A36" stroke="#F4C95D" stroke-width="2"/><circle cx="100" cy="100" r="70" fill="none" stroke="#F4C95D" stroke-dasharray="3 6"/><path d="M100 20l12 68 68 12-68 12-12 68-12-68-68-12 68-12z" fill="#F4C95D"/><circle cx="100" cy="100" r="8" fill="#062A36"/></svg></div></div><svg class="ow-wave" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true"><path d="M0 40 Q180 0 360 40 T720 40 T1080 40 T1440 40 V80 H0Z" fill="#E2EDF3"/></svg></section>`
}));

B2.push(b2theme("garden-path-botanical", {
  concept: "Botanical garden journal: centered olive-and-lavender headline over a wide panoramic path photo framed by leaf sprigs.",
  g: "Lora:ital,wght@0,500;0,600;1,500/Mulish:wght@400;600;700",
  fd: "'Lora', Georgia, serif", fb: "'Mulish', system-ui, sans-serif",
  c: ["#F6F5EE","#ECEADF","#26291C","#555845","#3D4A26","#F6F5EE","#B9A6E0","#231A38","#F6F5EE","#26291C"],
  ta:"#5B4A8A", rad:"999px", radLg:"24px", nav:"centered", s:"menu-board", r:"editorial", st:"split-left", order:"story,services,reviews,visit",
  css: ".site-header{background:#F6F5EE;border:0;}.b2-gp{padding:20px 0 0;text-align:center;}.b2-gp h1{font-size:clamp(2.4rem,5.4vw,4.7rem);font-weight:500;}.b2-gp h1 em{color:#5B4A8A;}.b2-gp .b2-sub{margin-left:auto;margin-right:auto;}.b2-gp .b2-actions{justify-content:center;}.gp-pano{position:relative;margin:40px 20px 0;border-radius:200px 200px 0 0;overflow:hidden;height:300px;}.gp-leaf{width:54px;height:30px;color:#6B7A3C;margin:0 auto 6px;display:block;}.gp-cap{position:absolute;left:50%;bottom:18px;transform:translateX(-50%);background:rgba(246,245,238,.96);padding:10px 20px;border-radius:999px;font-weight:700;font-size:.85rem;white-space:nowrap;color:#26291C;}@media(min-width:900px){.gp-pano{height:340px;margin:44px auto 0;max-width:1320px;border-radius:400px 400px 0 0;}}.menu-item,.card,.review-card{border-radius:18px;}.form-field input,.form-field textarea,.form-field select,.hours-call{border-radius:12px;}.section-head{margin-left:auto;margin-right:auto;text-align:center;}",
  hero: c => `<section class="hero b2 b2-gp"><div class="container"><svg class="gp-leaf" viewBox="0 0 60 32" fill="currentColor" aria-hidden="true"><path d="M30 30V12" stroke="currentColor" stroke-width="2"/><path d="M30 18C22 18 14 12 12 4c9 0 16 5 18 14zm0 0c8 0 16-6 18-14-9 0-16 5-18 14z"/></svg>${c.title}<p class="b2-sub">${c.sub}</p>${c.actions()}</div><div class="gp-pano">${c.img("cover")}<div class="gp-cap">${c.reviews}</div></div></section>`
}));

B2.push(b2theme("ivory-bridal-atelier", {
  concept: "Bridal invitation stationery: champagne double-ruled frame, oval cameo portrait, and a flowing script accent.",
  g: "Italiana/Pinyon+Script/Jost:wght@300;400;500",
  fd: "'Italiana', Georgia, serif", fb: "'Jost', system-ui, sans-serif",
  c: ["#FBF8F3","#F3ECE2","#3A302A","#675A50","#5A4A3F","#FFFFFF","#D8C3A5","#3A302A","#F6EFE5","#3A302A"],
  ta:"#7C5F3C", rad:"0px", radLg:"0px", nav:"centered", s:"numbered-rows", r:"editorial", order:"services,story,reviews,visit", shadow:"none", border:"#E2D5C3",
  css: ".site-header{background:#F6EFE5;border-bottom:1px solid #E2D5C3;}.b2-ib{padding:16px;}.ib-frame{border:1px solid #C9B291;outline:1px solid #C9B291;outline-offset:-8px;padding:44px 24px;display:grid;gap:30px;align-items:center;text-align:center;background:#FFFCF8;}.b2-ib h1{font-size:clamp(2.6rem,5.6vw,5rem);font-weight:400;line-height:1.08;}.b2-ib h1 em{font-family:'Pinyon Script',cursive;font-style:normal;color:#8A6A42;font-size:1.1em;}.ib-oval{width:min(300px,80%);justify-self:center;aspect-ratio:3/4;border-radius:50%;overflow:hidden;border:8px solid #F3ECE2;outline:1px solid #C9B291;}.b2-ib .b2-sub{margin-inline:auto;}.b2-ib .b2-actions{justify-content:center;}.ib-meta{margin-top:20px;font-size:.8rem;letter-spacing:.2em;text-transform:uppercase;color:#675A50;}.btn{text-transform:uppercase;letter-spacing:.14em;font-size:.8rem;font-weight:500;}h1,h2,h3{font-weight:400;}@media(min-width:900px){.ib-frame{grid-template-columns:.8fr 1.2fr;text-align:left;padding:50px 70px;max-width:1240px;margin:0 auto;}.b2-ib .b2-actions{justify-content:flex-start;}.b2-ib .b2-sub{margin-inline:0;}.ib-oval{width:340px;}}.review-card{border:0;border-top:1px solid #C9B291;}",
  hero: c => `<section class="hero b2 b2-ib"><div class="ib-frame"><div class="ib-oval">${c.img("cover")}</div><div><p class="ib-meta" style="margin:0 0 14px;">${c.cat} · ${c.area}</p>${c.title}<p class="b2-sub">${c.sub}</p>${c.actions()}<p class="ib-meta">${c.reviews}</p></div></div></section>`
}));

B2.push(b2theme("terracotta-twentyfour-six", {
  concept: "Terracotta modernist grid with oversized outlined street numerals, a square portrait, and olive tiles.",
  g: "Gloock/Manrope:wght@400;500;700",
  fd: "'Gloock', Georgia, serif", fb: "'Manrope', system-ui, sans-serif",
  c: ["#FBF1E8","#F3E1D2","#2E1D14","#62493C","#A4442A","#FFFFFF","#4F5B2E","#FFFFFF","#F3E1D2","#2E1D14"],
  ta:"#A4442A", rad:"4px", radLg:"6px", nav:"minimal-line", s:"cards", r:"dark-band", order:"services,reviews,story,visit", shadow:"none",
  css: ".b2-tf{padding:30px 0 40px;}.tf-grid{display:grid;gap:16px;}.tf-title{position:relative;padding:10px 0;}.b2-tf h1{font-size:clamp(2.8rem,6.4vw,5.8rem);font-weight:400;position:relative;}.b2-tf h1 em{font-style:normal;color:#A4442A;}.tf-num{font-family:var(--font-display);font-size:clamp(90px,16vw,230px);line-height:.8;color:transparent;-webkit-text-stroke:2px #A4442A;letter-spacing:-.02em;margin-bottom:12px;}.tf-pic{aspect-ratio:4/5;overflow:hidden;background:#A4442A;}.tf-pic img{object-position:50% 30%;}.tf-tile{background:#4F5B2E;color:#fff;padding:20px;display:flex;flex-direction:column;justify-content:space-between;gap:10px;}.tf-tile b{font-family:var(--font-display);font-weight:400;font-size:2.6rem;line-height:1;}.tf-tile2{background:#2E1D14;color:#F3E1D2;padding:20px;font-size:.95rem;display:flex;flex-direction:column;}.tf-tile2 small{display:block;text-transform:uppercase;letter-spacing:.16em;font-size:.7rem;color:#E8B79F;}h2,h3{font-weight:400;}@media(min-width:900px){.tf-grid{grid-template-columns:1.3fr .8fr .5fr;grid-template-rows:1fr 1fr;}.tf-title{grid-row:1/3;align-self:center;}.tf-pic{grid-row:1/3;aspect-ratio:auto;min-height:560px;}}.card:nth-child(3n+2){background:#FBF1E8;}.card:nth-child(3n){background:#E7E9DA;}.section-head h2{font-size:clamp(2.2rem,4vw,3.4rem);}.site-footer{background:#2E1D14;}",
  hero: c => `<section class="hero b2 b2-tf"><div class="container tf-grid"><div class="tf-title"><div class="tf-num" aria-hidden="true">${c.e((c.cfg.name.match(/\d+/)||[c.cfg.logoText[0]])[0])}</div>${c.title}<p class="b2-sub">${c.sub}</p>${c.actions()}</div><div class="tf-pic">${c.img("cover")}</div><div class="tf-tile"><span>Google rating</span><b>${c.e(c.cfg.rating)}</b><span>${c.cfg.reviewCount} reviews</span></div><div class="tf-tile2"><small>Hours</small>${(c.cfg.hoursVerified ? c.cfg.hoursSummary : "Call for hours").split(" · ").map(x=>"<span style=\"display:block;margin-top:6px\">"+c.e(x)+"</span>").join("")}<small style="margin-top:auto;padding-top:16px;">Find us</small>${c.place}</div></div></section>`
}));

B2.push(b2theme("copper-silk-salon", {
  concept: "Copper and espresso silk salon: portrait bleeding in from the right with soft flowing curve lines and an italic high-contrast serif.",
  g: "Abril+Fatface/Assistant:wght@400;500;600;700",
  fd: "'Abril Fatface', Georgia, serif", fb: "'Assistant', system-ui, sans-serif",
  dark: true,
  c: ["#22140F","#2C1B15","#FBEFE6","#D9C2B3","#E7A47A","#22140F","#E7A47A","#22140F","#3A1F17","#FBEFE6"],
  ta:"#E7A47A", na:"#E7A47A", rad:"12px", radLg:"24px", nav:"classic", s:"pills-grid", r:"stacked-cards", st:"split-left", order:"reviews,story,services,visit", pb:"#E7A47A", pi:"#22140F", pbb:"#22140F", pbi:"#FBEFE6",
  css: ".site-header{background:#22140F;}.b2-cs{display:grid;background:linear-gradient(120deg,#3A1F17 40%,#5A3021);}.cs-svg{position:absolute;inset:0;width:100%;height:100%;opacity:.35;}.cs-copy{position:relative;padding:40px 20px;z-index:1;}.b2-cs h1{font-size:clamp(2.6rem,5.6vw,5rem);font-weight:400;}.b2-cs h1 em{color:#E7A47A;}.cs-pic{min-height:360px;position:relative;}.cs-pic img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 25%;}.cs-years{display:flex;align-items:center;gap:14px;margin-top:28px;}.cs-years b{font-family:var(--font-display);font-weight:400;font-size:3rem;color:#E7A47A;line-height:1;}h2,h3{font-weight:400;}@media(min-width:900px){.b2-cs{grid-template-columns:1.1fr .9fr;min-height:660px;}.cs-copy{align-self:center;padding:60px 50px 60px max(20px,calc((100vw - 1180px)/2 + 20px));}.cs-pic{border-radius:300px 0 0 300px;overflow:hidden;}}.site-footer{background:#120A07;color:#FBEFE6;}.pill-tile{border-left:0;border-top:3px solid #E7A47A;}",
  hero: c => `<section class="hero b2 b2-cs"><svg class="cs-svg" viewBox="0 0 800 600" preserveAspectRatio="none" aria-hidden="true" fill="none" stroke="#E7A47A"><path d="M-20 520C200 380 300 620 520 460S760 300 820 340"/><path d="M-20 560C220 430 320 650 540 500S780 350 820 390"/><path d="M-20 480C180 340 280 580 500 420S740 260 820 290"/></svg><div class="cs-copy"><p style="letter-spacing:.22em;text-transform:uppercase;font-size:.8rem;color:#E7A47A;font-weight:700;">${c.cat} · ${c.place}</p>${c.title}<p class="b2-sub" style="font-size:1.15rem;">${c.sub}</p>${c.actions("btn-accent")}<div class="cs-years">${c.cfg.heroStat ? "<b>"+c.e(c.cfg.heroStat[0])+"</b>" : ""}<span>${c.cfg.heroStat ? c.e(c.cfg.heroStat[1])+"<br>" : ""}<span style="opacity:.85">${c.reviews}</span></span></div></div><div class="cs-pic">${c.img()}</div></section>`
}));

B2.push(b2theme("eucalyptus-spa-house", {
  concept: "Calm spa house in eucalyptus and blush with three tall rounded windows of photography and a lowercase airy headline.",
  g: "Marcellus/Quicksand:wght@400;500;600;700",
  fd: "'Marcellus', Georgia, serif", fb: "'Quicksand', system-ui, sans-serif",
  c: ["#F4F6F2","#E5EBE3","#27352F","#4F5F57","#3F5E52","#FFFFFF","#F2C9C0","#3A2420","#DCE6DD","#27352F"],
  ta:"#3F5E52", rad:"999px", radLg:"30px", nav:"pill-bar", s:"menu-board", r:"editorial", order:"services,story,reviews,visit", border:"#C9D6CB",
  css: ".nav-pill-bar{background:#DCE6DD;}.b2-es{padding:34px 0 50px;}.es-grid{display:grid;gap:30px;align-items:center;}.b2-es h1{font-size:clamp(2.8rem,6vw,5.2rem);font-weight:400;}.b2-es h1 em{font-style:normal;color:#9A4B3E;}.es-cols{display:grid;grid-template-columns:1.4fr 1fr;gap:14px;align-items:center;}.es-a{border-radius:140px;overflow:hidden;aspect-ratio:3/4.4;}.es-b{display:grid;gap:14px;}.es-c{border-radius:50%;overflow:hidden;aspect-ratio:1;}.es-d{background:#F2C9C0;color:#3A2420;border-radius:30px;padding:18px;text-align:center;}.es-d b{display:block;font-family:var(--font-display);font-size:2.4rem;font-weight:400;}.b2-es .b2-chips li{background:#fff;border:0;color:#27352F;}h2,h3{font-weight:400;}@media(min-width:900px){.es-grid{grid-template-columns:1fr 1fr;gap:60px;}.es-cols{max-width:560px;width:100%;}.b2-es{padding:50px 0 60px;}}.review-card,.form-field input,.form-field textarea,.form-field select,.hours-call{border-radius:18px;}.menu-board{background:#FFF8F6;}.section-head{text-align:center;margin-inline:auto;}",
  hero: c => `<section class="hero b2 b2-es"><div class="container es-grid"><div><p style="letter-spacing:.25em;text-transform:uppercase;font-size:.78rem;font-weight:700;">${c.e(c.cfg.heroKicker || c.cfg.category)}</p>${c.title}<p class="b2-sub">${c.sub}</p>${c.actions()}<ul class="b2-chips"><li>${c.place}</li><li>${c.hrs}</li></ul></div><div class="es-cols"><div class="es-a">${c.img("cover")}</div><div class="es-b"><div class="es-c">${c.img2("cover")}</div><div class="es-d"><b>${c.e(c.cfg.rating)}</b>${c.cfg.reviewCount} Google reviews</div></div></div></div></section>`
}));

B2.push(b2theme("awning-corner-market", {
  concept: "Sunny corner-store front with a striped awning, hot-pink and leaf-green shelf tags, and a chunky welcome sign.",
  g: "Lilita+One/Nunito+Sans:wght@400;600;700;800",
  fd: "'Lilita One', system-ui, sans-serif", fb: "'Nunito Sans', system-ui, sans-serif",
  c: ["#FFFBEA","#FFF1C2","#1E2B1A","#4D5A45","#1F7A3A","#FFFFFF","#D02A68","#FFFFFF","#FFD84D","#1E2B1A"],
  ta:"#1F7A3A", na:"#FFE27A", rad:"12px", radLg:"20px", nav:"bold-block", s:"pills-grid", r:"editorial", order:"services,story,reviews,visit", shadow:"4px 4px 0 #1E2B1A", pbb:"#FFD84D", pbi:"#1E2B1A", border:"#1E2B1A",
  css: ".b2-am{padding:70px 0 46px;}.am-awning{position:absolute;top:0;left:0;right:0;height:46px;background:repeating-linear-gradient(90deg,#D02A68 0 60px,#FFFBEA 60px 120px);-webkit-mask:radial-gradient(circle at 30px 20px,#000 30px,transparent 31px) 0 0/60px 46px;mask:radial-gradient(circle at 30px 20px,#000 30px,transparent 31px) 0 0/60px 46px;}.am-awning2{position:absolute;top:0;left:0;right:0;height:22px;background:repeating-linear-gradient(90deg,#D02A68 0 60px,#FFFBEA 60px 120px);}.am-grid{display:grid;gap:28px;align-items:center;}.b2-am h1{font-size:clamp(3.2rem,8vw,7rem);font-weight:400;line-height:.95;}.b2-am h1 em{font-style:normal;color:#A3144C;}.am-pic{border:4px solid #1E2B1A;border-radius:24px;overflow:hidden;aspect-ratio:1/1;transform:rotate(2deg);box-shadow:10px 10px 0 #1F7A3A;max-width:460px;margin-inline:auto;width:92%;}.am-tags{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin-top:26px;max-width:460px;list-style:none;padding:0;}.am-tags li{background:#FFFBEA;border:2px solid #1E2B1A;border-radius:10px;padding:8px 12px;font-weight:800;box-shadow:3px 3px 0 #1E2B1A;}.am-tags li::before{content:'● ';color:#1F7A3A;}h2,h3{font-weight:400;}@media(min-width:900px){.am-grid{grid-template-columns:1.2fr .8fr;gap:50px;}.b2-am{padding:80px 0 60px;}}.pill-tile:nth-child(even){border-left-color:#1F7A3A;}",
  hero: c => `<section class="hero b2 b2-am"><div class="am-awning" aria-hidden="true"></div><div class="am-awning2" aria-hidden="true"></div><div class="container am-grid"><div><p style="font-weight:800;text-transform:uppercase;letter-spacing:.12em;font-size:.85rem;">${c.place} · ${c.hrs}</p>${c.title}<p class="b2-sub">${c.sub}</p>${c.actions()}${c.chips("am-tags")}</div><div class="am-pic">${c.img("cover")}</div></div></section>`
}));

B2.push(b2theme("flowline-plumbing", {
  concept: "Fluid blue-and-white plumbing layout with ripple rings and a droplet-shaped photo.",
  g: "Outfit:wght@500;600;700;800/Inter:wght@400;500;600",
  fd: "'Outfit', system-ui, sans-serif", fb: "'Inter', system-ui, sans-serif",
  c: ["#F5FAFE","#E4F0FA","#0B2540","#3C5670","#0B5FAE","#FFFFFF","#13B5CB","#05232B","#0B2540","#FFFFFF"],
  ta:"#0B5FAE", rad:"12px", radLg:"22px", nav:"classic", s:"cards", r:"stacked-cards", order:"reviews,services,story,visit", border:"#CFE2F2",
  css: ".b2-fl{padding:40px 0 50px;background:radial-gradient(circle at 80% 50%,#124F86 0,#0B2540 60%);}.fl-grid{display:grid;gap:36px;align-items:center;position:relative;z-index:1;}.b2-fl h1{font-size:clamp(2.6rem,5.8vw,5rem);font-weight:800;letter-spacing:-.03em;}.b2-fl h1 em{font-style:normal;color:#5FD8E8;}.fl-drop{position:relative;width:min(420px,86%);aspect-ratio:1;margin:0 auto 30px;}.fl-drop::before,.fl-drop::after{content:'';position:absolute;inset:-24px;border:1.5px solid rgba(95,216,232,.4);border-radius:50%;}.fl-drop::after{inset:-52px;opacity:.5;}.fl-shape{width:100%;height:100%;border-radius:50% 50% 50% 8%;overflow:hidden;position:relative;z-index:1;}.fl-badge{position:absolute;z-index:2;right:-10px;bottom:-6px;background:#fff;color:#0B2540;border-radius:18px;padding:12px 18px;box-shadow:0 12px 30px rgba(0,0,0,.3);}.fl-badge b{font-family:var(--font-display);font-size:1.8rem;color:#0B5FAE;display:block;line-height:1;}.fl-hours{margin-top:20px;color:#CFE6F7;font-size:.92rem;}@media(min-width:900px){.fl-grid{grid-template-columns:1.1fr .9fr;gap:60px;}.b2-fl{padding:70px 0;}.fl-drop{margin:0 auto;}}.card-num{background:#E4F0FA;border-radius:999px;padding:4px 10px;}.card{border-bottom:4px solid #13B5CB;}",
  hero: c => `<section class="hero b2 b2-fl"><div class="container fl-grid"><div><p style="color:#5FD8E8;font-weight:600;letter-spacing:.14em;text-transform:uppercase;font-size:.8rem;">${c.cat} · ${c.place}</p>${c.title}<p class="b2-sub">${c.sub}</p>${c.actions("btn-accent")}<p class="fl-hours">Hours: ${c.hrs}</p></div><div class="fl-drop"><div class="fl-shape">${c.img("cover")}</div><div class="fl-badge"><b>${c.rating}</b>${c.cfg.reviewCount} Google reviews</div></div></div></section>`
}));

B2.push(b2theme("rescue-crew-red", {
  concept: "Firefighter-style rescue crew layout with reflective safety stripes, towering condensed type, and a framed photo duo.",
  g: "Teko:wght@500;600;700/Barlow:wght@400;500;600;700",
  fd: "'Teko', system-ui, sans-serif", fb: "'Barlow', system-ui, sans-serif",
  c: ["#F5F3EF","#E9E5DD","#1A1A1A","#555250","#1A1A1A","#FFFFFF","#D7261E","#FFFFFF","#F5F3EF","#1A1A1A"],
  ta:"#C01F18", na:"#FFD21F", rad:"2px", radLg:"2px", nav:"bold-block", s:"numbered-rows", r:"dark-band", order:"services,story,reviews,visit", shadow:"none",
  css: ".rr-top{display:grid;}.rr-copy{padding:34px 20px;border-bottom:6px solid #1A1A1A;}.b2-rr h1{font-size:clamp(3.4rem,8vw,7.2rem);text-transform:uppercase;line-height:.86;}.b2-rr h1 em{font-style:normal;color:#D7261E;}.rr-photos{display:grid;grid-template-columns:1.5fr 1fr;min-height:300px;gap:6px;background:#1A1A1A;border-bottom:6px solid #1A1A1A;}.rr-photos div{position:relative;}.rr-photos img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;}.rr-stripe{display:flex;flex-wrap:wrap;justify-content:center;gap:10px 30px;background:#D7261E;color:#fff;padding:16px 20px;font-family:var(--font-display);text-transform:uppercase;font-size:1.35rem;letter-spacing:.06em;border-top:6px solid #FFD21F;position:relative;}.rr-stripe::before,.rr-stripe::after{content:'';position:absolute;left:0;right:0;height:3px;background:#E8E8E8;}.rr-stripe::before{top:4px;}.rr-stripe::after{bottom:4px;}.rr-label{display:inline-block;background:#1A1A1A;color:#FFD21F;font-weight:700;text-transform:uppercase;letter-spacing:.14em;padding:5px 10px;font-size:.78rem;margin-bottom:16px;}h2{text-transform:uppercase;}.section-head h2{font-size:clamp(2.3rem,4vw,3.4rem);line-height:1;}h3{text-transform:uppercase;letter-spacing:.02em;}.brand-mark{text-transform:uppercase;font-size:1.8rem;font-weight:600;}@media(min-width:900px){.rr-top{grid-template-columns:1fr 1fr;min-height:600px;}.rr-copy{padding:50px 40px 40px max(20px,calc((100vw - 1280px)/2 + 20px));align-self:stretch;}}.numbered-rows,.numbered-row{border-color:#1A1A1A;}.row-idx{font-size:2rem;}",
  hero: c => `<section class="hero b2 b2-rr"><div class="rr-top"><div class="rr-copy"><span class="rr-label">${c.e(c.cfg.heroKicker || c.cfg.category)}</span>${c.title}<p class="b2-sub">${c.sub}</p>${c.actions("btn-accent")}</div><div class="rr-photos"><div>${c.img()}</div><div>${c.img2()}</div></div></div><div class="rr-stripe"><span>${c.reviews}</span><span>${c.place}</span><span>${c.hrs}</span></div></section>`
}));

B2.push(b2theme("night-dispatch-amber", {
  concept: "Night dispatch console with an amber beacon glow, a live 24/7 indicator, hazard chevrons, and an oversized tap-to-call number.",
  g: "Russo+One/Roboto+Condensed:wght@400;500;700",
  fd: "'Russo One', system-ui, sans-serif", fb: "'Roboto Condensed', system-ui, sans-serif",
  dark:true,
  c: ["#0F141B","#161D26","#EEF2F6","#AEB8C4","#FFB000","#14100A","#FFB000","#14100A","#0F141B","#EEF2F6"],
  ta:"#FFB000", na:"#FFB000", rad:"4px", radLg:"8px", nav:"classic", s:"bento", r:"editorial", order:"services,reviews,story,visit", pb:"#FFB000", pi:"#14100A", pbb:"#0F141B", pbi:"#FFB000",
  css: ".site-header{background:#0F141B;}.b2-nd{background:radial-gradient(circle at 15% 10%,rgba(255,176,0,.22),transparent 40%),#0F141B;padding:30px 0 0;}.nd-grid{display:grid;gap:26px;align-items:center;padding-bottom:36px;}.nd-live{display:inline-flex;align-items:center;gap:10px;border:1px solid #FFB000;color:#FFB000;padding:6px 12px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;font-size:.85rem;margin-bottom:18px;}.nd-live::before{content:'';width:10px;height:10px;border-radius:50%;background:#FFB000;box-shadow:0 0 12px #FFB000;animation:ndp 1.6s ease-in-out infinite;}@keyframes ndp{50%{opacity:.3;}}.b2-nd h1{font-size:clamp(2.6rem,5.6vw,4.9rem);font-weight:400;}.b2-nd h1 em{font-style:normal;color:#FFB000;}.nd-phone{display:block;font-family:var(--font-display);font-size:clamp(1.9rem,3.6vw,3rem);color:#fff;text-decoration:none;border-left:6px solid #FFB000;padding-left:16px;margin:6px 0 22px;line-height:1.1;}.nd-phone small{display:block;font-family:var(--font-body);font-size:.8rem;letter-spacing:.18em;text-transform:uppercase;color:#AEB8C4;}.nd-pic{position:relative;clip-path:polygon(0 0,100% 0,100% 86%,86% 100%,0 100%);aspect-ratio:4/3;}.nd-pic img{filter:contrast(1.15) saturate(.8) brightness(.78);}.nd-pic::after{content:'';position:absolute;inset:0;background:linear-gradient(160deg,rgba(255,176,0,.18),rgba(5,10,20,.45));}.nd-haz{height:16px;background:repeating-linear-gradient(-45deg,#FFB000 0 20px,#0F141B 20px 40px);}.nd-road{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));background:#161D26;border-top:1px solid var(--border);}.nd-road a{padding:16px;text-align:center;text-decoration:none;font-weight:700;text-transform:uppercase;letter-spacing:.08em;border-right:1px solid var(--border);}.nd-road a:hover{background:#FFB000;color:#14100A;}@media(min-width:900px){.nd-grid{grid-template-columns:1fr 1fr;gap:50px;}.b2-nd{padding-top:50px;}}h2,h3{font-weight:400;}.site-footer{background:#080B0F;color:#EEF2F6;border-top:4px solid #FFB000;}.services-bento-grid .card:first-child .card-num{color:#14100A;}",
  hero: c => `<section class="hero b2 b2-nd"><div class="container nd-grid"><div><span class="nd-live">Dispatch · ${c.hrs}</span>${c.title}<p class="b2-sub" style="font-size:1.2rem;">${c.sub}</p><a class="nd-phone" href="${c.tel}"><small>Tap to call now</small>${c.phone}</a><div class="btn-group b2-actions">${c.cta("btn-accent")}</div></div><div class="nd-pic">${c.img("cover")}</div></div><div class="nd-haz" aria-hidden="true"></div><nav class="nd-road" aria-label="Quick services">${c.svcs(6, s => '<a href="services.html">' + c.e(s.title) + '</a>')}</nav></section>`
}));

B2.push(b2theme("linen-abc-blocks", {
  concept: "Soft linen home-care design with woven texture, colorful toy-block initials, and a softly sculpted room photo.",
  g: "Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800/Hind:wght@400;500;600;700",
  fd: "'Bricolage Grotesque', system-ui, sans-serif", fb: "'Hind', system-ui, sans-serif",
  c: ["#FBF7F1","#F2EADF","#2B2A33","#5E5B66","#3E5FA8","#FFFFFF","#3E5FA8","#FFFFFF","#FBF7F1","#2B2A33"],
  ta:"#3E5FA8", rad:"16px", radLg:"32px", nav:"minimal-line", s:"pills-grid", r:"stacked-cards", st:"split-left", order:"story,services,reviews,visit", border:"#E6DCCD",
  css: ".b2-ln{padding:34px 0 50px;background-image:repeating-linear-gradient(0deg,rgba(120,100,80,.035) 0 1px,transparent 1px 6px),repeating-linear-gradient(90deg,rgba(120,100,80,.035) 0 1px,transparent 1px 6px);}.ln-grid{display:grid;gap:30px;align-items:center;}.ln-blocks{display:flex;gap:10px;margin-bottom:18px;}.ln-blocks span{width:52px;height:52px;display:grid;place-items:center;border-radius:12px;font-family:var(--font-display);font-weight:800;font-size:1.7rem;color:#fff;box-shadow:0 5px 0 rgba(0,0,0,.18);}.ln-blocks span:nth-child(1){background:#C2410C;transform:rotate(-6deg);}.ln-blocks span:nth-child(2){background:#3E5FA8;transform:rotate(4deg);}.ln-blocks span:nth-child(3){background:#2F7D5B;transform:rotate(-3deg);}.b2-ln h1{font-size:clamp(2.6rem,5.8vw,5rem);font-weight:800;letter-spacing:-.035em;}.b2-ln h1 em{font-style:normal;color:#3E5FA8;}.ln-pic{position:relative;}.ln-pic .cover{aspect-ratio:5/4;border-radius:120px 32px 120px 32px;height:auto;}.ln-note{position:relative;margin:-50px 16px 0;background:#fff;border-radius:20px;padding:16px 20px;box-shadow:0 16px 40px rgba(43,42,51,.14);font-size:.95rem;}.ln-note b{color:#3E5FA8;}@media(min-width:900px){.ln-grid{grid-template-columns:1fr 1fr;gap:60px;}.b2-ln{padding:60px 0 70px;}.ln-note{position:absolute;left:-40px;bottom:-24px;width:300px;margin:0;}}.pill-tile:nth-child(3n+1){border-left-color:#C2410C;}.pill-tile:nth-child(3n){border-left-color:#2F7D5B;}",
  hero: c => `<section class="hero b2 b2-ln"><div class="container ln-grid"><div><div class="ln-blocks" aria-hidden="true">${(c.cfg.logoText.match(/[A-Za-z]/g)||[]).slice(0,3).map(x=>'<span>'+x.toUpperCase()+'</span>').join("")}</div>${c.title}<p class="b2-sub">${c.sub}</p>${c.actions()}</div><div class="ln-pic">${c.img("cover")}<div class="ln-note"><b>${c.reviews}</b><br>${c.e(c.rev0 ? c.rev0.summary : "")}</div></div></div></section>`
}));

for (const t of B2) THEMES[t.id] = t;
