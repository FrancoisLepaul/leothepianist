Leo The Pianist — Local testing notes

What I changed
- Enhanced slideshow: autoplay (3s), pause-on-hover, swipe support, keyboard arrows, active dots, aria-live announcements.
- Polished containers and image sizing; consistent lazy-loading and decoding attributes added.
- Responsive photo gallery with accessible lightbox (keyboard, swipe, close on backdrop, preloading).
- Accessibility: focus outlines, aria attributes, announcements.

How to test locally
1. Open the site
   - Open `index.html` in your browser (double-click or open with your browser) or navigate to `/` when hosted.

2. Slideshow
   - Verify slideshow auto-advances every 3 seconds.
   - Hover over the slideshow: it should pause. Move mouse away: it should resume.
   - Click prev/next arrows: slides change and autoplay timer resets.
   - Press Left/Right arrow keys to navigate slides.
   - On a touch device, swipe left/right to change slides.
   - Confirm the dot indicators show an "active" dot for the current slide (below slideshow).

3. Gallery & Lightbox
   - Open `gallery.html`.
   - Click a photo thumbnail: a lightbox modal should open with the image and caption.
   - Use the Next/Prev buttons or Left/Right keys to navigate.
   - Press Escape or click outside the image to close.
   - While the lightbox is open, the homepage slideshow (if left open) should pause; when you close the lightbox it resumes.

4. Performance checks
   - Open DevTools → Network and reload. Images and iframes should lazy-load (they will appear after scrolling or when needed).

5. Accessibility checks
   - Tab through interactive elements: links, prev/next, dots, and lightbox controls should show focus outlines.
   - Use a screen reader to confirm `aria-live` reads slide changes (label includes slide number and alt text).

Notes & future improvements
- Consider generating multiple image sizes and adding `srcset` for faster loads on mobile.
- Optionally add a small visual animation when dots change to make the active dot clearer.
- If you want deeper performance, I can add a small build script to compress images or generate responsive sizes.

If anything doesn't behave as above, tell me which page and what you clicked/pressed and I'll investigate further.
