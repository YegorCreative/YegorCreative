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
    'photographic-research.html': true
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
