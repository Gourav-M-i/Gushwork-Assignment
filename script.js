/**
 * script.js — Mangalam HDPE Pipes Product Page
 * Handles:
 *  1. Sticky header (show on scroll-down past hero, hide on scroll-up)
 *  2. Mobile hamburger nav toggle
 *  3. Product image carousel with thumbnail sync
 *  4. Image zoom on hover (lens + preview box)
 *  5. FAQ accordion
 *  6. Process tabs
 *  7. Industry carousel (drag + button scroll)
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ============================================================
       1. STICKY HEADER
       Shows when user scrolls past the main header height.
       Hides when user scrolls back up.
    ============================================================ */
    const stickyHeader = document.getElementById('stickyHeader');
    const mainHeader = document.getElementById('mainHeader');

    let lastScrollY = window.scrollY;
    let headerHeight = mainHeader ? mainHeader.offsetHeight : 72;

    function handleStickyHeader() {
        const currentScrollY = window.scrollY;
        const scrolledPastHero = currentScrollY > headerHeight + 60;
        const scrollingUp = currentScrollY < lastScrollY;

        if (scrolledPastHero && !scrollingUp) {
            // Scrolling DOWN past the fold — show sticky
            stickyHeader.classList.add('is-visible');
        } else if (scrollingUp || !scrolledPastHero) {
            // Scrolling UP or near top — hide sticky
            stickyHeader.classList.remove('is-visible');
        }

        lastScrollY = currentScrollY;
    }

    window.addEventListener('scroll', handleStickyHeader, { passive: true });


    /* ============================================================
       2. MOBILE HAMBURGER
    ============================================================ */
    const hamburger = document.getElementById('hamburger');
    const mobileNav = document.getElementById('mobileNav');

    if (hamburger && mobileNav) {
        hamburger.addEventListener('click', () => {
            const isOpen = mobileNav.classList.toggle('is-open');
            hamburger.setAttribute('aria-expanded', isOpen);
        });
    }


    /* ============================================================
       3. PRODUCT IMAGE CAROUSEL
    ============================================================ */
    const carouselImages = [
        'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=80',
        'https://images.unsplash.com/photo-1581094271901-8022df4466f9?w=800&q=80',
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
        'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=80',
        'https://images.unsplash.com/photo-1581094271901-8022df4466f9?w=800&q=80',
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    ];

    let currentIdx = 0;

    const mainImg = document.getElementById('mainCarouselImg');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const thumbs = document.querySelectorAll('.thumb');

    /**
     * Update the carousel to show image at index idx.
     * Animate with a quick fade transition.
     */
    function goToSlide(idx) {
        if (!mainImg) return;

        // Clamp index
        currentIdx = (idx + carouselImages.length) % carouselImages.length;

        // Fade out
        mainImg.style.opacity = '0';
        mainImg.style.transform = 'scale(0.97)';

        setTimeout(() => {
            mainImg.src = carouselImages[currentIdx];
            // Update zoom image src too
            const zoomImg = document.getElementById('zoomImg');
            if (zoomImg) zoomImg.src = carouselImages[currentIdx];

            mainImg.style.opacity = '1';
            mainImg.style.transform = 'scale(1)';
        }, 180);

        // Update thumbnails
        thumbs.forEach((t, i) => {
            t.classList.toggle('thumb--active', i === currentIdx);
        });
    }

    // Smooth transition style on img
    if (mainImg) {
        mainImg.style.transition = 'opacity 0.18s ease, transform 0.18s ease';
    }

    if (prevBtn) prevBtn.addEventListener('click', () => goToSlide(currentIdx - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goToSlide(currentIdx + 1));

    thumbs.forEach((thumb) => {
        thumb.addEventListener('click', () => {
            goToSlide(parseInt(thumb.dataset.idx, 10));
        });
    });


    /* ============================================================
       4. IMAGE ZOOM ON HOVER (Lens + Preview Box)
       When hovering the main carousel image:
       - A translucent lens square tracks the cursor
       - A zoomed preview appears to the right of the image
    ============================================================ */
    const imgWrap = document.getElementById('carouselImgWrap');
    const zoomLens = document.getElementById('zoomLens');
    const zoomPreview = document.getElementById('zoomPreview');
    const zoomImg = document.getElementById('zoomImg');

    // Zoom factor (how many times the preview magnifies)
    const ZOOM_FACTOR = 3;

    if (imgWrap && zoomLens && zoomPreview && zoomImg) {

        // Initialise zoom image src
        zoomImg.src = carouselImages[0];

        function updateZoom(e) {
            const rect = imgWrap.getBoundingClientRect();

            // Cursor position relative to the image wrapper
            let x = e.clientX - rect.left;
            let y = e.clientY - rect.top;

            const lensW = zoomLens.offsetWidth;
            const lensH = zoomLens.offsetHeight;

            // Clamp lens so it doesn't go outside the image
            let lensX = x - lensW / 2;
            let lensY = y - lensH / 2;
            lensX = Math.max(0, Math.min(lensX, rect.width - lensW));
            lensY = Math.max(0, Math.min(lensY, rect.height - lensH));

            // Position the lens
            zoomLens.style.left = lensX + 'px';
            zoomLens.style.top = lensY + 'px';

            // Calculate background position for zoomed preview
            // The preview shows the same image scaled up by ZOOM_FACTOR
            const previewW = zoomPreview.offsetWidth;
            const previewH = zoomPreview.offsetHeight;

            const bgW = rect.width * ZOOM_FACTOR;
            const bgH = rect.height * ZOOM_FACTOR;

            // The ratio of lens position inside the full image
            const ratioX = lensX / (rect.width - lensW);
            const ratioY = lensY / (rect.height - lensH);

            const bgX = ratioX * (bgW - previewW);
            const bgY = ratioY * (bgH - previewH);

            // Apply to zoom preview
            zoomImg.style.width = bgW + 'px';
            zoomImg.style.height = bgH + 'px';
            zoomImg.style.objectFit = 'cover';
            zoomImg.style.marginLeft = -bgX + 'px';
            zoomImg.style.marginTop = -bgY + 'px';
        }

        imgWrap.addEventListener('mouseenter', () => {
            zoomLens.style.display = 'block';
            zoomPreview.style.display = 'block';
            zoomImg.src = carouselImages[currentIdx];
        });

        imgWrap.addEventListener('mousemove', updateZoom);

        imgWrap.addEventListener('mouseleave', () => {
            zoomLens.style.display = 'none';
            zoomPreview.style.display = 'none';
        });

        // On touch devices — disable zoom (not useful without pointer)
        imgWrap.addEventListener('touchstart', () => {
            zoomLens.style.display = 'none';
            zoomPreview.style.display = 'none';
        }, { passive: true });
    }


    /* ============================================================
       5. FAQ ACCORDION
    ============================================================ */
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach((item) => {
        const btn = item.querySelector('.faq-q');
        if (!btn) return;

        btn.addEventListener('click', () => {
            const isOpen = item.classList.contains('faq-item--open');

            // Close all others
            faqItems.forEach((other) => {
                other.classList.remove('faq-item--open');
                const otherBtn = other.querySelector('.faq-q');
                if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
            });

            // Toggle clicked
            if (!isOpen) {
                item.classList.add('faq-item--open');
                btn.setAttribute('aria-expanded', 'true');
            }
        });
    });


    /* ============================================================
       6. PROCESS TABS
    ============================================================ */
    const processTabs = document.querySelectorAll('.process-tab');
    const processPanels = document.querySelectorAll('.process-panel');

    processTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            const target = tab.dataset.tab;

            // Update tab active state
            processTabs.forEach((t) => t.classList.remove('process-tab--active'));
            tab.classList.add('process-tab--active');

            // Show matching panel
            processPanels.forEach((panel) => {
                if (panel.dataset.panel === target) {
                    panel.classList.add('process-panel--active');
                } else {
                    panel.classList.remove('process-panel--active');
                }
            });
        });
    });


    /* ============================================================
       7. INDUSTRY CAROUSEL
       Supports:
       - Click the → button to scroll right
       - Click-drag / touch swipe to scroll freely
    ============================================================ */
    const industryCarousel = document.getElementById('industryCarousel');
    const industryNext = document.getElementById('industryNext');

    if (industryCarousel) {
        // Arrow button scroll
        if (industryNext) {
            industryNext.addEventListener('click', () => {
                industryCarousel.scrollBy({ left: 320, behavior: 'smooth' });
            });
        }

        // Drag-to-scroll
        let isDragging = false;
        let startX = 0;
        let scrollStart = 0;

        industryCarousel.addEventListener('mousedown', (e) => {
            isDragging = true;
            startX = e.pageX - industryCarousel.offsetLeft;
            scrollStart = industryCarousel.scrollLeft;
            industryCarousel.classList.add('is-grabbing');
        });

        document.addEventListener('mouseup', () => {
            isDragging = false;
            industryCarousel.classList.remove('is-grabbing');
        });

        industryCarousel.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            e.preventDefault();
            const x = e.pageX - industryCarousel.offsetLeft;
            const walk = (x - startX) * 1.2;
            industryCarousel.scrollLeft = scrollStart - walk;
        });
    }


    /* ============================================================
       UTILITY: Intersection Observer for fade-in animations
       Adds .is-visible class when sections scroll into view.
    ============================================================ */
    const animatedEls = document.querySelectorAll(
        '.feature-card, .testimonial-card, .portfolio-card, .resource-item, .spec-table tbody tr'
    );

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        animatedEls.forEach((el, i) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(24px)';
            el.style.transition = `opacity 0.45s ease ${i * 0.05}s, transform 0.45s ease ${i * 0.05}s`;
            observer.observe(el);
        });
    }

}); // end DOMContentLoaded