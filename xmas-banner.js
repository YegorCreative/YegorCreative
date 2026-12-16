// Temporary Christmas banner: dismiss and remember it across pages.
(function () {
    var el = document.getElementById('ycXmasBanner');
    if (!el) return;
    try { if (localStorage.getItem('yc-xmas-banner') === '1') el.remove(); } catch (e) {}
    var btn = el.querySelector('button');
    if (!btn || !el.isConnected) return;
    btn.addEventListener('click', function () {
        try { localStorage.setItem('yc-xmas-banner', '1'); } catch (e) {}
        el.remove();
    });
})();
