(function () {
    const slider = document.querySelector('.highlighted-swiper');
    if (!slider || typeof Swiper === 'undefined') return;

    const swiper = new Swiper(slider, {
        slidesPerView: 'auto',
        centeredSlides: true,
        spaceBetween: 20,
        loop: false,
        rewind: true,
        initialSlide: 2,
        speed: 450,
        watchSlidesProgress: true,
        observer: true,
        observeParents: true,
        navigation: {
            nextEl: '.highlighted__nav--next',
            prevEl: '.highlighted__nav--prev',
        },
        breakpoints: {
            0: {
                spaceBetween: 12,
            },
            700: {
                spaceBetween: 20,
            },
        },
        on: {
            init(s) {
                requestAnimationFrame(() => s.update());
            },
            slideChangeTransitionStart(s) {
                s.update();
            },
        },
    });

    window.addEventListener('resize', () => swiper.update());
})();
