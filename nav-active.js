(function initNavActive() {
  'use strict';

  const FILE_ALIASES = {
    'matching-memoji.html': 'games.html',
    'sweet-15.html': 'games.html',
    'green-light.html': 'games.html',
    'drop-15.html': 'games.html'
  };

  const MORE_FILES = {
    'games.html': true,
    'pricing.html': true,
    'contact.html': true,
    'photographic-research.html': true,
    'christmas.html': true
  };

  const fileFromPath = (pathname) => {
    const lastSegment = String(pathname || '').split('/').filter(Boolean).pop() || '';
    if (!lastSegment || !lastSegment.includes('.')) {
      return 'index.html';
    }
    return lastSegment;
  };

  const parseHref = (href) => {
    if (!href || /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(href)) {
      return null;
    }
    if (href.startsWith('#')) {
      return { file: 'index.html', hash: href };
    }
    try {
      const url = new URL(href, window.location.href);
      return {
        file: fileFromPath(url.pathname),
        hash: url.hash || ''
      };
    } catch (err) {
      return null;
    }
  };

  const currentTarget = () => {
    const path = window.location.pathname || '';
    const file = fileFromPath(path);
    const hash = window.location.hash || '';

    if (file === 'index.html' && hash === '#about') {
      return { file: 'index.html', hash: '#about' };
    }
    if (FILE_ALIASES[file]) {
      return { file: FILE_ALIASES[file], hash: '' };
    }
    if (file === 'photographic-research.html' || path.indexOf('/research/') !== -1) {
      return { file: 'photographic-research.html', hash: '' };
    }
    return { file: file, hash: '' };
  };

  const linkMatches = (link, target) => {
    const parsed = parseHref(link.getAttribute('href') || '');
    if (!parsed) {
      return false;
    }
    if (target.hash) {
      return parsed.file === target.file && parsed.hash === target.hash;
    }
    return parsed.file === target.file && !parsed.hash;
  };

  const inMore = (target) => {
    if (target.hash === '#about') {
      return true;
    }
    return !!MORE_FILES[target.file];
  };

  const setCurrent = (el, on) => {
    el.classList.toggle('is-active', on);
    el.classList.remove('active');
    if (on) {
      el.setAttribute('aria-current', 'page');
    } else if (el.getAttribute('aria-current') === 'page') {
      el.removeAttribute('aria-current');
    }
  };

  const markCurrent = () => {
    const links = Array.from(document.querySelectorAll('.yc-rail a, .yc-tabbar a, .yc-sheet a')).filter((link) => {
      return !link.classList.contains('yc-cta') && !link.classList.contains('yc-tabbar__cta');
    });
    const more = document.getElementById('navMore');
    if (links.length === 0 && !more) {
      return;
    }

    const target = currentTarget();
    links.forEach((link) => setCurrent(link, linkMatches(link, target)));
    if (more) {
      setCurrent(more, inMore(target));
    }
  };

  document.addEventListener('DOMContentLoaded', markCurrent);
  window.addEventListener('hashchange', markCurrent);
})();

/* Mobile top tab: one clipped shape, tab slides into the strip on scroll. */
(function initMobileTop() {
  const root = document.documentElement;
  const header = document.querySelector('header.mainHeading');
  const glass = document.querySelector('.yc-glass');
  const pull = document.querySelector('.yc-pull');
  if (!header || !glass || !pull) {
    return;
  }

  const mq = window.matchMedia('(max-width: 999px)');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const TAB_W = 112;
  const SHOULDER = 14;
  const BOTTOM_R = 22;
  const TAB_H = 58;
  let scrolled = false;
  let ticking = false;
  let token = 0;
  let width = 0;
  let stripH = 0;

  const n = (value) => Math.round(value * 1000) / 1000;

  const measure = () => {
    width = Math.round(header.getBoundingClientRect().width);
    const probe = document.createElement('div');
    probe.style.cssText = 'position:absolute;left:0;top:0;height:var(--yc-strip-h);width:0;visibility:hidden;pointer-events:none;';
    header.appendChild(probe);
    stripH = probe.offsetHeight;
    probe.remove();
  };

  const shape = (stripOnly) => {
    if (!width || !stripH) {
      return '';
    }
    if (stripOnly) {
      return `M0 0 H${width} V${stripH} H0 Z`;
    }
    const left = n((width - TAB_W) / 2);
    const right = n(left + TAB_W);
    const bottom = n(stripH + TAB_H);
    const y0 = n(stripH);
    return [
      `M0 0 H${width} V${y0}`,
      `H${n(right + SHOULDER)}`,
      `A${SHOULDER} ${SHOULDER} 0 0 0 ${right} ${n(y0 + SHOULDER)}`,
      `V${n(bottom - BOTTOM_R)}`,
      `A${BOTTOM_R} ${BOTTOM_R} 0 0 1 ${n(right - BOTTOM_R)} ${bottom}`,
      `H${n(left + BOTTOM_R)}`,
      `A${BOTTOM_R} ${BOTTOM_R} 0 0 1 ${left} ${n(bottom - BOTTOM_R)}`,
      `V${n(y0 + SHOULDER)}`,
      `A${SHOULDER} ${SHOULDER} 0 0 0 ${n(left - SHOULDER)} ${y0}`,
      'H0 Z'
    ].join(' ');
  };

  const paint = (stripOnly) => {
    if (!mq.matches) {
      glass.style.clipPath = '';
      glass.style.webkitClipPath = '';
      return;
    }
    measure();
    const d = `path('${shape(stripOnly)}')`;
    glass.style.clipPath = d;
    glass.style.webkitClipPath = d;
  };

  const scrollY = () => {
    if (document.body.style.position === 'fixed') {
      return Math.abs(parseInt(document.body.style.top, 10) || 0);
    }
    return window.scrollY || window.pageYOffset || 0;
  };

  const finishShow = (id) => {
    if (id !== token || scrolled) {
      return;
    }
    pull.classList.remove('is-live');
    paint(false);
  };

  const applyScroll = () => {
    const next = mq.matches && scrollY() >= 24;
    if (next === scrolled && root.classList.contains('yc-scrolled') === next) {
      return;
    }
    scrolled = next;
    const id = ++token;
    if (!mq.matches) {
      root.classList.remove('yc-scrolled');
      pull.classList.remove('is-live');
      paint(false);
      return;
    }
    if (reduce.matches) {
      pull.classList.remove('is-live');
      root.classList.toggle('yc-scrolled', next);
      paint(next);
      return;
    }
    if (next) {
      pull.classList.add('is-live');
      paint(true);
      requestAnimationFrame(() => {
        if (id !== token) {
          return;
        }
        root.classList.add('yc-scrolled');
      });
      return;
    }
    root.classList.remove('yc-scrolled');
    const onEnd = (event) => {
      if (event.target !== pull) {
        return;
      }
      if (event.propertyName !== 'transform' && event.propertyName !== 'opacity') {
        return;
      }
      pull.removeEventListener('transitionend', onEnd);
      finishShow(id);
    };
    pull.addEventListener('transitionend', onEnd);
  };

  const onScroll = () => {
    if (ticking) {
      return;
    }
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      applyScroll();
    });
  };

  paint(false);
  applyScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => {
    paint(scrolled);
  });
  mq.addEventListener('change', () => {
    token += 1;
    scrolled = !mq.matches;
    applyScroll();
  });
})();
