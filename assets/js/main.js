(function () {
    const track = document.getElementById('products-track');
    if (!track) return;

    const cards = Array.from(track.querySelectorAll('.product-card'));
    const prevBtn = document.querySelector('.highlighted__nav--prev');
    const nextBtn = document.querySelector('.highlighted__nav--next');
    const viewport = document.querySelector('.highlighted__viewport');
    let activeIndex = 2;

    function getOffset(index) {
        let offset = index - activeIndex;
        const half = Math.floor(cards.length / 2);
        if (offset > half) offset -= cards.length;
        if (offset < -half) offset += cards.length;
        return offset;
    }

    function updateCards() {
        cards.forEach((card, index) => {
            const offset = getOffset(index);
            card.dataset.offset = String(offset);
            card.classList.toggle('product-card--active', offset === 0);
            card.classList.toggle('product-card--featured', offset === 0);
            card.setAttribute('aria-hidden', Math.abs(offset) > 2 ? 'true' : 'false');
        });
    }

    function centerTrack() {
        const active = track.querySelector('[data-offset="0"]');
        if (!active || !viewport) return;
        const viewCenter = viewport.clientWidth / 2;
        const activeCenter = active.offsetLeft + active.offsetWidth / 2;
        track.style.transform = `translateX(${viewCenter - activeCenter}px)`;
    }

    function goTo(index) {
        activeIndex = (index + cards.length) % cards.length;
        updateCards();
        requestAnimationFrame(centerTrack);
    }

    prevBtn?.addEventListener('click', () => goTo(activeIndex - 1));
    nextBtn?.addEventListener('click', () => goTo(activeIndex + 1));

    const SWIPE_THRESHOLD = 48;
    let pointerStartX = 0;
    let pointerStartY = 0;
    let isDragging = false;

    function handleSwipeEnd(clientX, clientY) {
        const dx = clientX - pointerStartX;
        const dy = clientY - pointerStartY;
        if (Math.abs(dx) < SWIPE_THRESHOLD || Math.abs(dx) < Math.abs(dy)) return;
        if (dx < 0) goTo(activeIndex + 1);
        else goTo(activeIndex - 1);
    }

    if (viewport) {
        viewport.addEventListener(
            'touchstart',
            (e) => {
                const touch = e.changedTouches[0];
                pointerStartX = touch.clientX;
                pointerStartY = touch.clientY;
            },
            {passive: true}
        );

        viewport.addEventListener(
            'touchend',
            (e) => {
                const touch = e.changedTouches[0];
                handleSwipeEnd(touch.clientX, touch.clientY);
            },
            {passive: true}
        );

        viewport.addEventListener('pointerdown', (e) => {
            if (e.pointerType !== 'mouse') return;
            isDragging = true;
            pointerStartX = e.clientX;
            pointerStartY = e.clientY;
        });

        viewport.addEventListener('pointerup', (e) => {
            if (!isDragging || e.pointerType !== 'mouse') return;
            isDragging = false;
            handleSwipeEnd(e.clientX, e.clientY);
        });

        viewport.addEventListener('pointercancel', () => {
            isDragging = false;
        });
    }

    window.addEventListener('resize', centerTrack);
    track.querySelectorAll('img').forEach((img) => {
        if (!img.complete) img.addEventListener('load', centerTrack, {once: true});
    });

    updateCards();
    centerTrack();
})();
