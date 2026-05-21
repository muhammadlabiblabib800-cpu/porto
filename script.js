/* ============================================
   RIFQI ANUGRAH PORTFOLIO - SCRIPT.JS
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all functionality
    initLoadingScreen();
    initCustomCursor();
    initNavbar();
    initHeroAnimations();
    initScrollReveal();
    initParallax();
    initCountUp();
    initSmoothScroll();
    initVideoPlay();
    initFormHandling();
    initYear();
});

/* ------------------------------------------
   1. LOADING SCREEN
   ------------------------------------------ */
function initLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    
    // Simulate loading time then fade out
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
        
        // Trigger hero animations after loading
        setTimeout(() => {
            triggerHeroAnimations();
        }, 300);
    }, 2200);
}

/* ------------------------------------------
   2. CUSTOM CURSOR
   ------------------------------------------ */
function initCustomCursor() {
    // Skip on touch devices
    if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;
    
    const dot = document.querySelector('.cursor-dot');
    const outline = document.querySelector('.cursor-outline');
    
    let mouseX = 0, mouseY = 0;
    let outlineX = 0, outlineY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Dot follows immediately
        dot.style.left = `${mouseX}px`;
        dot.style.top = `${mouseY}px`;
    });
    
    // Outline follows with delay (smooth effect)
    function animateOutline() {
        outlineX += (mouseX - outlineX) * 0.15;
        outlineY += (mouseY - outlineY) * 0.15;
        
        outline.style.left = `${outlineX}px`;
        outline.style.top = `${outlineY}px`;
        
        requestAnimationFrame(animateOutline);
    }
    animateOutline();
    
    // Hover effects on interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .experience-card, .certificate-item, .video-card, .collaboration-card');
    
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            outline.style.width = '60px';
            outline.style.height = '60px';
            outline.style.opacity = '0.8';
            outline.style.borderColor = 'var(--cream)';
        });
        
        el.addEventListener('mouseleave', () => {
            outline.style.width = '40px';
            outline.style.height = '40px';
            outline.style.opacity = '0.5';
            outline.style.borderColor = 'var(--cream)';
        });
    });
}

/* ------------------------------------------
   3. NAVBAR
   ------------------------------------------ */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Scroll effect - blur navbar
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
    
    // Mobile hamburger toggle
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });
    
    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

/* ------------------------------------------
   4. HERO ANIMATIONS
   ------------------------------------------ */
function triggerHeroAnimations() {
    const revealElements = document.querySelectorAll('.reveal-text');
    
    revealElements.forEach((el, index) => {
        setTimeout(() => {
            el.classList.add('active');
        }, index * 200);
    });
}

function initHeroAnimations() {
    // Initial setup is done in loading screen callback
}

/* ------------------------------------------
   5. SCROLL REVEAL (Intersection Observer)
   ------------------------------------------ */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Optionally unobserve after reveal
                // revealObserver.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(el => revealObserver.observe(el));
}

/* ------------------------------------------
   6. PARALLAX HERO EFFECT
   ------------------------------------------ */
function initParallax() {
    const heroBg = document.querySelector('.hero-bg-img');
    if (!heroBg) return;
    
    // Skip on mobile for performance
    if (window.innerWidth < 768) return;
    
    let ticking = false;
    
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const scrolled = window.pageYOffset;
                const rate = scrolled * 0.4;
                
                if (rate < window.innerHeight) {
                    heroBg.style.transform = `scale(1.1) translateY(${rate * 0.3}px)`;
                }
                
                ticking = false;
            });
            
            ticking = true;
        }
    });
}

/* ------------------------------------------
   7. COUNT UP ANIMATION
   ------------------------------------------ */
function initCountUp() {
    const counters = document.querySelectorAll('.count-up');
    
    const countObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                animateCount(entry.target, target);
                countObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => countObserver.observe(counter));
}

function animateCount(element, target) {
    const duration = 2000; // 2 seconds
    const start = 0;
    const startTime = performance.now();
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function (ease-out-quart)
        const easeOut = 1 - Math.pow(1 - progress, 4);
        
        const current = Math.floor(easeOut * target);
        element.textContent = current;
        
        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            element.textContent = target;
        }
    }
    
    requestAnimationFrame(update);
}

/* ------------------------------------------
   8. SMOOTH SCROLLING
   ------------------------------------------ */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const offsetTop = target.offsetTop - 80; // Account for navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/* ------------------------------------------
   9. VIDEO PLAY OVERLAY
   ------------------------------------------ */
function initVideoPlay() {
    const videoCards = document.querySelectorAll('.video-card');
    
    videoCards.forEach(card => {
        const video = card.querySelector('video');
        const overlay = card.querySelector('.video-play-overlay');
        
        if (!video || !overlay) return;
        
        // Hide overlay when video starts playing
        video.addEventListener('play', () => {
            overlay.style.opacity = '0';
        });
        
        video.addEventListener('pause', () => {
            overlay.style.opacity = '1';
        });
        
        // Click overlay to play
        overlay.addEventListener('click', () => {
            video.play();
        });
    });
}

/* ------------------------------------------
   10. FLOATING ANIMATION (Card Click)
   ------------------------------------------ */
function triggerFloat(element) {
    // Remove class if already present to restart animation
    element.classList.remove('floating');
    
    // Force reflow
    void element.offsetWidth;
    
    // Add floating class
    element.classList.add('floating');
    
    // Remove class after animation completes
    setTimeout(() => {
        element.classList.remove('floating');
    }, 800);
}

/* ------------------------------------------
   11. LIGHTBOX / CERTIFICATE POPUP
   ------------------------------------------ */
function openLightbox(src, caption) {
    const lightbox = document.getElementById('lightbox');
    const img = document.getElementById('lightboxImg');
    const captionEl = document.getElementById('lightboxCaption');
    
    img.src = src;
    captionEl.textContent = caption;
    lightbox.classList.add('active');
    
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

// Close on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeLightbox();
    }
});

/* ------------------------------------------
   12. FORM HANDLING
   ------------------------------------------ */
function initFormHandling() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    
    form.addEventListener('submit', handleFormSubmit);
}

function handleFormSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Here you would typically send data to a backend
    // For GitHub Pages (static hosting), you can use:
    // - Formspree (https://formspree.io)
    // - Netlify Forms
    // - Google Forms with AJAX
    // - EmailJS
    
    // Example using mailto as fallback:
    const subject = encodeURIComponent(`Contact Form: ${data.subject}`);
    const body = encodeURIComponent(
        `Name: ${data.name}\n` +
        `Email: ${data.email}\n\n` +
        `Message:\n${data.message}`
    );
    
    window.location.href = `mailto:rifqi.anugrah@email.com?subject=${subject}&body=${body}`;
    
    // Show success feedback
    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    btn.textContent = 'Message Sent!';
    btn.style.background = '#25d366';
    
    setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = '';
        form.reset();
    }, 3000);
}

/* ------------------------------------------
   13. DYNAMIC YEAR
   ------------------------------------------ */
function initYear() {
    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
}

/* ------------------------------------------
   14. PERFORMANCE: LAZY LOAD IMAGES FALLBACK
   ------------------------------------------ */
// Native lazy loading is used via loading="lazy" attribute
// This section provides a fallback for older browsers
if ('loading' in HTMLImageElement.prototype) {
    // Browser supports native lazy loading
} else {
    // Fallback: Load all images immediately
    document.querySelectorAll('img[loading="lazy"]').forEach(img => {
        img.loading = 'eager';
    });
}