// Slideshow control with automatic advance and pause-on-hover
let slideIndex = 0;
let slideshowInterval = null;
const SLIDE_INTERVAL_MS = 3000; // 3 seconds

function showSlide(n) {
    const slides = document.getElementsByClassName('slide');
    if (!slides || slides.length === 0) return;

    if (n >= slides.length) slideIndex = 0;
    if (n < 0) slideIndex = slides.length - 1;

    for (let i = 0; i < slides.length; i++) {
        slides[i].classList.remove('active');
    }

    // Add active class which the CSS will fade in via opacity transition
    slides[slideIndex].classList.add('active');
    updateActiveDot(slideIndex);
    announceSlide(slideIndex);
}

function updateActiveDot(index) {
    const dots = document.querySelectorAll('.dot');
    if (!dots || dots.length === 0) return;
    dots.forEach((d, i) => {
        if (i === index) d.classList.add('active');
        else d.classList.remove('active');
    });
}

function announceSlide(index) {
    const slides = document.getElementsByClassName('slide');
    const live = document.querySelector('.slideshow [aria-live]');
    if (!live) return;
    const slide = slides[index];
    let label = `Slide ${index + 1}`;
    if (slide) {
        const img = slide.querySelector('img');
        if (img && img.alt) label += `: ${img.alt}`;
    }
    // update aria-live region
    live.textContent = label;
}

function changeSlide(n) {
    showSlide(slideIndex += n);
    // Reset timer so users get full interval after manual change
    stopSlideshow();
    startSlideshow();
}

function startSlideshow() {
    // show initial slide immediately
    showSlide(slideIndex);
    // clear any existing interval
    stopSlideshow();
    slideshowInterval = setInterval(() => {
        changeSlide(1);
    }, SLIDE_INTERVAL_MS);
}

function stopSlideshow() {
    if (slideshowInterval) {
        clearInterval(slideshowInterval);
        slideshowInterval = null;
    }
}

// Initialize when DOM is ready and add pause-on-hover
document.addEventListener('DOMContentLoaded', () => {
    startSlideshow();
    const container = document.querySelector('.slideshow-container');
    if (container) {
        container.addEventListener('mouseenter', stopSlideshow);
        container.addEventListener('mouseleave', startSlideshow);
    }
});

// --- Swipe / Pointer support for touch devices ---
(function addSwipeSupport(){
    const container = document.querySelector('.slideshow-container');
    if (!container) return;

    let startX = 0;
    let isPointerDown = false;

    // Pointer events are supported in modern browsers
    container.addEventListener('pointerdown', (e) => {
        // don't start swipe if the user started the pointer on a control element
        if (e.target && e.target.closest && e.target.closest('.prev, .next, .dot, button, .photo-thumb, .lightbox-close, .lightbox-prev, .lightbox-next')) {
            return;
        }
        isPointerDown = true;
        startX = e.clientX;
        // pause autoplay while interacting
        stopSlideshow();
        container.setPointerCapture && container.setPointerCapture(e.pointerId);
    });

    container.addEventListener('pointermove', (e) => {
        if (!isPointerDown) return;
        // could implement drag preview here if desired
    });

    container.addEventListener('pointerup', (e) => {
        if (!isPointerDown) return;
        isPointerDown = false;
        const dx = e.clientX - startX;
        const threshold = 50; // px required to trigger swipe
        if (dx > threshold) {
            // swipe right -> previous
            changeSlide(-1);
        } else if (dx < -threshold) {
            // swipe left -> next
            changeSlide(1);
        }
        // resume autoplay
        startSlideshow();
    });

    // also support touch events as fallback
    container.addEventListener('touchstart', (e) => {
        // ignore touches that start on controls
        const t = e.target;
        if (t && t.closest && t.closest('.prev, .next, .dot, button, .photo-thumb, .lightbox-close, .lightbox-prev, .lightbox-next')) {
            return;
        }
        startX = e.touches[0].clientX;
        stopSlideshow();
    }, {passive: true});

    container.addEventListener('touchend', (e) => {
        const endX = (e.changedTouches && e.changedTouches[0]) ? e.changedTouches[0].clientX : startX;
        const dx = endX - startX;
        const threshold = 50;
        if (dx > threshold) changeSlide(-1);
        else if (dx < -threshold) changeSlide(1);
        startSlideshow();
    });
})();

// Keyboard support for slideshow: left/right arrows and focus management
document.addEventListener('keydown', (e) => {
    const active = document.activeElement;
    // Only respond if focus is on the document body or within slideshow
    const inSlideshow = active && (active.closest && active.closest('.slideshow-container'));
    if (document.body.contains(active) && !inSlideshow) {
        // still allow global left/right navigation when not typing in inputs
    }
    if (e.key === 'ArrowRight') {
        changeSlide(1);
    } else if (e.key === 'ArrowLeft') {
        changeSlide(-1);
    }
});

// Optional: create dots for slides (if markup does not have them)
function createSlideDots() {
    const slideshow = document.querySelector('.slideshow');
    const container = document.querySelector('.slideshow-container');
    if (!slideshow || !container) return;
    const slides = container.getElementsByClassName('slide');
    if (!slides || slides.length <= 1) return;

    let dotsWrapper = slideshow.querySelector('.dots');
    if (dotsWrapper) return; // already created

    dotsWrapper = document.createElement('div');
    dotsWrapper.className = 'dots';
    for (let i = 0; i < slides.length; i++) {
        const btn = document.createElement('button');
        btn.className = 'dot';
        btn.setAttribute('aria-label', `Show slide ${i + 1}`);
        btn.addEventListener('click', () => {
            showSlide(slideIndex = i);
            stopSlideshow();
            startSlideshow();
        });
        dotsWrapper.appendChild(btn);
    }
    slideshow.appendChild(dotsWrapper);
}

document.addEventListener('DOMContentLoaded', createSlideDots);
