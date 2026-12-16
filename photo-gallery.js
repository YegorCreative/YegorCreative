/* Photography portfolio: series overview + series view + lightbox (arrows, Esc, swipe). */
(function () {
  'use strict';

  var overview = document.getElementById('pgOverview');
  var view = document.getElementById('pgSeriesView');
  if (!overview || !view) return;

  var panels = Array.prototype.slice.call(view.querySelectorAll('.pg-series-panel'));
  var jumpLinks = Array.prototype.slice.call(view.querySelectorAll('.pg-jump__link'));
  var ids = panels.map(function (p) { return p.getAttribute('data-series'); });
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.documentElement.classList.add('pg-js');

  function seriesFromHash() {
    var h = (window.location.hash || '').replace(/^#series-/, '');
    return (window.location.hash || '').indexOf('#series-') === 0 && ids.indexOf(h) !== -1 ? h : null;
  }

  function scrollToEl(el) {
    var top = el.getBoundingClientRect().top + (window.scrollY || window.pageYOffset) - 80;
    window.scrollTo({ top: Math.max(0, top), behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  function showSeries(id, moveFocus) {
    overview.hidden = true;
    view.hidden = false;
    var active = null;
    panels.forEach(function (p) {
      var on = p.getAttribute('data-series') === id;
      p.hidden = !on;
      if (on) active = p;
    });
    jumpLinks.forEach(function (a) {
      if (a.getAttribute('data-series') === id) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
    if (active && moveFocus) {
      var title = active.querySelector('.pg-series-head__title');
      scrollToEl(view);
      if (title) title.focus({ preventScroll: true });
    }
  }

  function showOverview(focusId) {
    view.hidden = true;
    overview.hidden = false;
    panels.forEach(function (p) { p.hidden = false; });
    if (focusId) {
      var link = overview.querySelector('.pg-series__link[data-series="' + focusId + '"]');
      scrollToEl(overview);
      if (link) link.focus({ preventScroll: true });
    }
  }

  var current = seriesFromHash();
  if (current) showSeries(current, false); else showOverview(null);

  /* Open a series (adds a history entry so Back returns to the overview). */
  overview.addEventListener('click', function (ev) {
    var link = ev.target.closest('.pg-series__link');
    if (!link || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.button !== 0) return;
    ev.preventDefault();
    var id = link.getAttribute('data-series');
    history.pushState({ pg: 'series', id: id }, '', '#series-' + id);
    showSeries(id, true);
  });

  /* Switch series from the slim jump bar (replaces history entry). */
  view.addEventListener('click', function (ev) {
    var jump = ev.target.closest('.pg-jump__link');
    if (jump && !ev.metaKey && !ev.ctrlKey && !ev.shiftKey && ev.button === 0) {
      ev.preventDefault();
      var id = jump.getAttribute('data-series');
      history.replaceState({ pg: 'series', id: id }, '', '#series-' + id);
      showSeries(id, true);
      return;
    }
    var back = ev.target.closest('[data-back]');
    if (back && !ev.metaKey && !ev.ctrlKey && !ev.shiftKey && ev.button === 0) {
      ev.preventDefault();
      var from = seriesFromHash();
      if (history.state && history.state.pg === 'series') {
        history.back(); /* popstate shows the overview */
        pendingFocus = from;
      } else {
        history.replaceState(null, '', '#gallery');
        showOverview(from);
      }
    }
  });

  var pendingFocus = null;
  window.addEventListener('popstate', function () {
    var id = seriesFromHash();
    if (id) { showSeries(id, true); pendingFocus = null; }
    else { showOverview(pendingFocus); pendingFocus = null; }
  });
  window.addEventListener('hashchange', function () {
    var id = seriesFromHash();
    if (id) showSeries(id, false);
    else if (view.hidden === false && (window.location.hash === '' || window.location.hash === '#gallery')) showOverview(null);
  });

  /* ---------- Lightbox ---------- */
  var lightbox = document.getElementById('photoLightbox');
  if (!lightbox) return;
  var img = document.getElementById('photoLightboxImg');
  var caption = document.getElementById('photoLightboxCaption');
  var counter = document.getElementById('photoLightboxCount');
  var btnClose = document.getElementById('photoLightboxClose');
  var btnPrev = document.getElementById('photoLightboxPrev');
  var btnNext = document.getElementById('photoLightboxNext');

  var cards = [];
  var index = 0;
  var opener = null;

  function show(i) {
    if (!cards.length) return;
    index = (i + cards.length) % cards.length;
    var source = cards[index].querySelector('img');
    img.src = source.currentSrc || source.src;
    img.alt = source.alt;
    caption.textContent = source.alt;
    counter.textContent = (index + 1) + ' / ' + cards.length;
    [index + 1, index - 1].forEach(function (n) {
      var next = cards[(n + cards.length) % cards.length].querySelector('img');
      var pre = new Image();
      pre.src = next.currentSrc || next.src;
    });
  }

  function open(card) {
    var panel = card.closest('.pg-series-panel');
    cards = Array.prototype.slice.call(panel.querySelectorAll('.photo-card'));
    opener = card;
    lightbox.hidden = false;
    document.documentElement.classList.add('photo-lightbox-open');
    show(cards.indexOf(card));
    btnClose.focus();
  }

  function close() {
    if (lightbox.hidden) return;
    lightbox.hidden = true;
    document.documentElement.classList.remove('photo-lightbox-open');
    img.removeAttribute('src');
    if (opener) opener.focus({ preventScroll: true });
  }

  view.addEventListener('click', function (ev) {
    var card = ev.target.closest('.photo-card');
    if (card) open(card);
  });

  btnClose.addEventListener('click', close);
  btnPrev.addEventListener('click', function () { show(index - 1); });
  btnNext.addEventListener('click', function () { show(index + 1); });

  lightbox.addEventListener('click', function (ev) {
    if (ev.target === lightbox || ev.target.classList.contains('photo-lightbox__figure')) close();
  });

  document.addEventListener('keydown', function (ev) {
    if (lightbox.hidden) return;
    if (ev.key === 'Escape') { ev.preventDefault(); close(); }
    else if (ev.key === 'ArrowRight') { ev.preventDefault(); show(index + 1); }
    else if (ev.key === 'ArrowLeft') { ev.preventDefault(); show(index - 1); }
    else if (ev.key === 'Tab') {
      var focusable = [btnClose, btnPrev, btnNext];
      var pos = focusable.indexOf(document.activeElement);
      ev.preventDefault();
      var next = ev.shiftKey ? pos - 1 : pos + 1;
      focusable[(next + focusable.length) % focusable.length].focus();
    }
  });

  var startX = 0, startY = 0, tracking = false;
  lightbox.addEventListener('touchstart', function (ev) {
    if (ev.touches.length !== 1) { tracking = false; return; }
    tracking = true;
    startX = ev.touches[0].clientX;
    startY = ev.touches[0].clientY;
  }, { passive: true });
  lightbox.addEventListener('touchend', function (ev) {
    if (!tracking) return;
    tracking = false;
    var t = ev.changedTouches[0];
    var dx = t.clientX - startX;
    var dy = t.clientY - startY;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      if (dx < 0) show(index + 1); else show(index - 1);
    } else if (dy > 90 && Math.abs(dy) > Math.abs(dx) * 1.5) {
      close();
    }
  }, { passive: true });
})();
