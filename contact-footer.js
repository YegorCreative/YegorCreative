/* Copy-email button for the redesigned contact footer (preview) */
(function () {
  var buttons = document.querySelectorAll('.yc-cf__copy[data-copy]');
  if (!buttons.length) return;

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return fallbackCopy(text); });
    }
    return Promise.resolve(fallbackCopy(text));
  }

  Array.prototype.forEach.call(buttons, function (btn) {
    var wrap = btn.parentNode;
    var tip = wrap.querySelector('.yc-cf__copied');
    var live = document.getElementById(btn.getAttribute('data-live'));
    var timer = null;

    btn.addEventListener('click', function () {
      copyText(btn.getAttribute('data-copy')).then(function (ok) {
        var msg = ok ? 'Copied' : 'Press Ctrl+C to copy';
        btn.classList.toggle('is-copied', ok);
        if (tip) {
          tip.textContent = msg;
          tip.classList.add('is-visible');
        }
        if (live) {
          live.textContent = '';
          window.setTimeout(function () {
            live.textContent = ok ? 'Email address copied to clipboard' : 'Could not copy automatically';
          }, 30);
        }
        window.clearTimeout(timer);
        timer = window.setTimeout(function () {
          btn.classList.remove('is-copied');
          if (tip) tip.classList.remove('is-visible');
          if (live) live.textContent = '';
        }, 2200);
      });
    });
  });
})();
