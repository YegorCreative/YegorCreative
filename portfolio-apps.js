(function () {
    var section = document.getElementById('portfolio-apps');
    if (!section) return;
    var cards = Array.prototype.slice.call(section.querySelectorAll('.pfa-card'));

    function activate(selected) {
        cards.forEach(function (card) {
            card.classList.toggle('is-active', card === selected);
        });
    }

    cards.forEach(function (card) {
        function mouseEnter(event) {
            if (event.pointerType === 'mouse') card.classList.add('is-pointer-hovered');
        }
        card.addEventListener('pointerenter', mouseEnter);
        card.addEventListener('pointermove', mouseEnter);
        card.addEventListener('pointerleave', function () {
            card.classList.remove('is-pointer-hovered');
        });
    });

    section.classList.add('pfa--interactive');

    document.addEventListener('click', function (event) {
        var target = event.target;
        if (!(target instanceof Element)) return;
        var card = target.closest('#portfolio-apps .pfa-card');
        if (card && target.closest('a')) return;
        activate(card || null);
    });

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') activate(null);
    });
})();
