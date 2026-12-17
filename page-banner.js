/* Page banners: per-page dismiss, plus the home page seasonal rotation.
   Home dates (visitor's local time):
     through Dec 25, 2026  -> Christmas (v3)
     Dec 26, 2026 - Jan 6, 2027 -> Happy New Year 2027
     Jan 7, 2027 onward -> permanent home banner
   Preview: ?banner=christmas | newyear | home (ignores dismissal). */
(function () {
  'use strict';
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  var KEYS = { christmas: 'yc-xmas-banner', newyear: 'yc-banner-newyear-2027', home: 'yc-banner-home' };
  var override = null;
  try { override = new URLSearchParams(window.location.search).get('banner'); } catch (e) {}

  function season(now) {
    if (now < new Date(2026, 11, 26)) return 'christmas';
    if (now < new Date(2027, 0, 7)) return 'newyear';
    return 'home';
  }

  function wire(el, key) {
    var btn = el.querySelector('.yc-pb__close, .yc-xmas-banner__close');
    if (!btn) return;
    btn.addEventListener('click', function () { store(key, '1'); el.remove(); });
  }

  var seasonal = Array.prototype.slice.call(document.querySelectorAll('[data-season]'));
  if (seasonal.length) {
    var pick = (override && KEYS[override]) ? override : season(new Date());
    seasonal.forEach(function (el) {
      if (el.getAttribute('data-season') !== pick) { el.remove(); return; }
      if (!override && store(KEYS[pick]) === '1') { el.remove(); return; }
      el.hidden = false;
      wire(el, KEYS[pick]);
    });
  }

  Array.prototype.slice.call(document.querySelectorAll('.yc-pb[data-banner]:not([data-season])')).forEach(function (el) {
    var key = 'yc-banner-' + el.getAttribute('data-banner');
    if (!override && store(key) === '1') { el.remove(); return; }
    wire(el, key);
  });
})();
