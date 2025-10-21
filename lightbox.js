// Simple lightbox for the photo gallery
(function(){
    const thumbs = document.querySelectorAll('.photo-thumb');
    if (!thumbs || thumbs.length === 0) return;

    const lightbox = document.querySelector('.lightbox');
    const img = lightbox.querySelector('.lightbox-img');
    const caption = lightbox.querySelector('.lightbox-caption');
    const closeBtn = lightbox.querySelector('.lightbox-close');
    const prevBtn = lightbox.querySelector('.lightbox-prev');
    const nextBtn = lightbox.querySelector('.lightbox-next');

    let currentIndex = -1;
    const sources = Array.from(thumbs).map(t => ({ src: t.dataset.src, alt: t.querySelector('img')?.alt || '' }));

    function open(index) {
        currentIndex = index;
        setImage(sources[currentIndex]);
        lightbox.classList.add('open');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        // Pause the main slideshow while the lightbox is open (if available)
        if (window.stopSlideshow) {
            try { window.stopSlideshow(); } catch (e) { /* ignore */ }
        }
        // focus for accessibility
        closeBtn.focus();
    }

    function close() {
        lightbox.classList.remove('open');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        // Resume the main slideshow when lightbox closes (if available)
        if (window.startSlideshow) {
            try { window.startSlideshow(); } catch (e) { /* ignore */ }
        }
    }

    function setImage({src, alt}) {
        img.src = src;
        img.alt = alt;
        caption.textContent = alt || '';
    }

    function showNext(n) {
        currentIndex = (currentIndex + n + sources.length) % sources.length;
        setImage(sources[currentIndex]);
    }

    thumbs.forEach((t, i) => {
        t.addEventListener('click', () => open(i));
    });

    closeBtn.addEventListener('click', close);
    prevBtn.addEventListener('click', () => showNext(-1));
    nextBtn.addEventListener('click', () => showNext(1));

    // Keyboard support
    document.addEventListener('keydown', (e) => {
        if (lightbox.getAttribute('aria-hidden') === 'true') return;
        if (e.key === 'Escape') close();
        if (e.key === 'ArrowLeft') showNext(-1);
        if (e.key === 'ArrowRight') showNext(1);
    });

    // Simple swipe detection inside lightbox
    let startX = 0;
    lightbox.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
    }, {passive: true});

    lightbox.addEventListener('touchend', (e) => {
        const endX = e.changedTouches[0].clientX;
        const dx = endX - startX;
        const threshold = 50;
        if (dx > threshold) showNext(-1);
        else if (dx < -threshold) showNext(1);
    });

    // close when clicking outside the image
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) close();
    });

    // Preload images
    sources.forEach(s => {
        const im = new Image();
        im.src = s.src;
    });
})();
