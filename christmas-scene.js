/* Christmas page: hero snow, pause, and reveal-on-scroll. Temporary; remove after the holidays. */
(function () {
  'use strict';
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- reveal on scroll ---------- */
  var items = document.querySelectorAll('.xm .reveal');
  if ('IntersectionObserver' in window && !reduce.matches) {
    root.classList.add('xm-js');
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          ro.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { ro.observe(el); });
  }

  /* ---------- snow ---------- */
  var hero = document.querySelector('.xm-hero');
  var canvas = hero && hero.querySelector('.xmas-flakes');
  if (!hero || !canvas || !canvas.getContext) return;
  var ctx = canvas.getContext('2d');
  var pauseBtn = hero.querySelector('.xm-pause');
  var modeBtns = hero.querySelectorAll('[data-snow]');
  var MODES = { light: 0.45, steady: 1, blizzard: 2.1 };
  var mode = 'steady';
  var flakes = [];
  var W = 0, H = 0, dpr = 1;
  var running = false, visible = true, paused = false, raf = 0, last = 0;
  var pointer = { x: -999, y: -999, vx: 0, vy: 0, t: 0 };

  function cap() { return (W < 700 ? 90 : 240) * MODES[mode]; }

  function makeFlake(randomY) {
    var z = Math.random();
    return {
      x: Math.random() * W,
      y: randomY ? Math.random() * H : -10,
      r: 0.8 + z * 2.6,
      s: 0.25 + z * 0.9,
      drift: Math.random() * Math.PI * 2,
      vx: 0, vy: 0,
      a: 0.35 + z * 0.55
    };
  }

  function resize() {
    var rect = hero.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(1, Math.round(rect.width));
    H = Math.max(1, Math.round(rect.height));
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    fill(true);
    if (!running) draw();
  }

  function fill(randomY) {
    var n = Math.round(cap());
    if (reduce.matches) n = Math.round(n * 0.25);
    while (flakes.length < n) flakes.push(makeFlake(randomY));
    if (flakes.length > n) flakes.length = n;
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#fffdf6';
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      ctx.globalAlpha = f.a;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function step(t) {
    if (!running) return;
    var dt = Math.min(48, t - (last || t)) / 16.67;
    last = t;
    var wind = mode === 'blizzard' ? 1.4 : 0.25;
    var speed = mode === 'blizzard' ? 1.8 : 1;
    var near = (t - pointer.t) < 140;
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.drift += 0.012 * dt;
      if (near) {
        var dx = f.x - pointer.x, dy = f.y - pointer.y;
        var d2 = dx * dx + dy * dy;
        if (d2 < 9000) {
          var k = (1 - d2 / 9000) * 0.06;
          f.vx += pointer.vx * k;
          f.vy += pointer.vy * k;
        }
      }
      f.vx *= 0.94; f.vy *= 0.94;
      f.x += (Math.sin(f.drift) * 0.35 + wind * f.s + f.vx) * dt;
      f.y += (f.s * speed + f.vy) * dt;
      if (f.y > H + 6 || f.x > W + 12 || f.x < -12) {
        flakes[i] = makeFlake(false);
        flakes[i].x = Math.random() * (W + 80) - 80;
      }
    }
    draw();
    raf = requestAnimationFrame(step);
  }

  function update() {
    var should = visible && !paused && !document.hidden && !reduce.matches;
    if (should && !running) {
      running = true; last = 0;
      raf = requestAnimationFrame(step);
    } else if (!should && running) {
      running = false;
      cancelAnimationFrame(raf);
    }
  }

  function onMove(e) {
    var r = hero.getBoundingClientRect();
    var x = e.clientX - r.left, y = e.clientY - r.top;
    var now = performance.now();
    if (pointer.t && now - pointer.t < 100) {
      pointer.vx = Math.max(-30, Math.min(30, x - pointer.x));
      pointer.vy = Math.max(-30, Math.min(30, y - pointer.y));
    } else { pointer.vx = 0; pointer.vy = 0; }
    pointer.x = x; pointer.y = y; pointer.t = now;
  }

  hero.addEventListener('pointermove', onMove, { passive: true });

  modeBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      mode = b.getAttribute('data-snow');
      modeBtns.forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); });
      fill(true);
      if (!running) draw();
    });
  });

  if (pauseBtn) {
    pauseBtn.addEventListener('click', function () {
      paused = !paused;
      pauseBtn.setAttribute('aria-pressed', String(paused));
      pauseBtn.setAttribute('aria-label', paused ? 'Play the Christmas scene' : 'Pause the Christmas scene');
      hero.classList.toggle('is-paused', paused);
      update();
    });
  }

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      update();
    }).observe(hero);
  }
  document.addEventListener('visibilitychange', update);
  if (reduce.addEventListener) reduce.addEventListener('change', function () { fill(true); draw(); update(); });

  var rt = 0;
  window.addEventListener('resize', function () {
    clearTimeout(rt);
    rt = setTimeout(resize, 150);
  });

  resize();
  update();
})();
