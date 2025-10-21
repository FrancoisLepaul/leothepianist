const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

function openMobileNav() {
    navLinks.classList.add('show');
    document.body.classList.add('nav-open');
    // add backdrop
    let overlay = document.createElement('div');
    overlay.className = 'nav-overlay';
    overlay.addEventListener('click', closeMobileNav);
    document.body.appendChild(overlay);
}

function closeMobileNav() {
    navLinks.classList.remove('show');
    document.body.classList.remove('nav-open');
    const overlay = document.querySelector('.nav-overlay');
    if (overlay) overlay.remove();
}

hamburger.addEventListener('click', () => {
    if (navLinks.classList.contains('show')) closeMobileNav();
    else openMobileNav();
});

// Close nav when a link is clicked (use event delegation)
navLinks.addEventListener('click', (e) => {
    if (e.target && e.target.tagName === 'A') {
        closeMobileNav();
    }
});
