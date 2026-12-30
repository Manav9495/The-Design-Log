/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/**
 * animations.js — Animations & App Controller
 * Handles: scroll reveals, hero parallax, particles, AppController, ScrollSpy, Animator
 */

/**
 * Hero Section Enhancements: Role Scroller, Cursor Glow, and 3D Parallax
 */

class HeroEnhancements {
    constructor() {
        this.initRoleScroller();
        // this.initCursorGlow();
        this.initHeroParallax();
    }

    /**
     * Vertical Role Scroller Animation
     */
    initRoleScroller() {
        const roleList = document.querySelector('.role-list');
        const roleItems = document.querySelectorAll('.role-item');
        if (!roleList || roleItems.length === 0) return;

        let currentIndex = 0;
        const totalItems = roleItems.length;
        const itemHeight = 24; // Matches CSS height

        setInterval(() => {
            currentIndex = (currentIndex + 1) % totalItems;
            gsap.to(roleList, {
                y: -(currentIndex * itemHeight),
                duration: 0.8,
                ease: "expo.inOut"
            });
        }, 3000);
    }

    /**
     * Immersive Cursor Glow Effect
     */
    initCursorGlow() {
        const glow = document.createElement('div');
        glow.className = 'cursor-glow';
        document.body.appendChild(glow);

        window.addEventListener('mousemove', (e) => {
            gsap.to(glow, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.5,
                ease: "power2.out"
            });

            // Show glow on first movement
            if (glow.style.opacity === "0" || glow.style.opacity === "") {
                glow.style.opacity = "1";
            }
        });

        // Hide when mouse leaves window
        document.addEventListener('mouseleave', () => {
            glow.style.opacity = "0";
        });
        document.addEventListener('mouseenter', () => {
            glow.style.opacity = "1";
        });
    }

    /**
     * 3D Parallax Effect for Hero Elements & Photo Card
     */
    initHeroParallax() {
        const hero = document.querySelector('.home-hero-redesign');
        if (!hero || typeof gsap === 'undefined') return;

        hero.addEventListener('mousemove', (e) => {
            if (window.innerWidth < 992) return; // Disable heavy mouse parallax on touch/tablet
            const rect = hero.getBoundingClientRect();
            const xVal = (e.clientX - (rect.left + rect.width / 2)) / 22;
            const yVal = (e.clientY - (rect.top + rect.height / 2)) / 22;

            // 1. Photo card subtle 3D tilt
            const photoCard = document.querySelector('.hero-photo-card');
            if (photoCard) {
                gsap.to(photoCard, {
                    rotationY: xVal * 0.4,
                    rotationX: -yVal * 0.4,
                    x: xVal * 0.35,
                    y: yVal * 0.35,
                    transformPerspective: 1000,
                    duration: 1,
                    ease: "power2.out"
                });
            }

            // 2. Parallax Floating Designer Widgets
            const widgets = document.querySelectorAll('.designer-widget');
            widgets.forEach((widget) => {
                const speed = parseFloat(widget.getAttribute('data-parallax')) || 1.0;
                gsap.to(widget, {
                    x: xVal * speed * 0.8,
                    y: yVal * speed * 0.8,
                    duration: 1.2,
                    ease: "power2.out"
                });
            });

            // 3. Ambient photo glow & ring
            const photoGlow = document.querySelector('.hero-photo-glow');
            if (photoGlow) {
                gsap.to(photoGlow, {
                    x: xVal * 0.5,
                    y: yVal * 0.5,
                    duration: 1.5,
                    ease: "power1.out"
                });
            }

            // 4. Background shapes subtle drift
            const bgShapes = document.querySelector('.hero-bg-shapes');
            if (bgShapes) {
                gsap.to(bgShapes, {
                    x: -xVal * 0.25,
                    y: -yVal * 0.25,
                    duration: 2,
                    ease: "power1.out"
                });
            }
        });

        hero.addEventListener('mouseleave', () => {
            if (window.innerWidth < 992) return;
            const photoCard = document.querySelector('.hero-photo-card');
            if (photoCard) {
                gsap.to(photoCard, {
                    rotationY: 0,
                    rotationX: 0,
                    x: 0,
                    y: 0,
                    duration: 1.2,
                    ease: "power2.out"
                });
            }
            const widgets = document.querySelectorAll('.designer-widget');
            widgets.forEach((widget) => {
                gsap.to(widget, {
                    x: 0,
                    y: 0,
                    duration: 1.2,
                    ease: "power2.out"
                });
            });
        });
    }
}

/**
 * Original Particle System
 */
class ParticleSystem {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;

        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.resize();

        this.particleCount = window.innerWidth < 768 ? 40 : 100;
        this.connectionDistance = 220;
        this.interactionRadius = 250;
        this.mouse = { x: -1000, y: -1000, active: false };

        window.addEventListener('resize', () => this.resize());
        this.canvas.addEventListener('mousemove', (e) => this.handleMouseMove(e));
        this.canvas.addEventListener('mouseleave', () => this.handleMouseLeave());
        this.canvas.addEventListener('touchstart', (e) => this.handleTouch(e), { passive: true });
        this.canvas.addEventListener('touchmove', (e) => this.handleTouch(e), { passive: true });

        this.init();
        this.animate();
    }

    resize() {
        this.canvas.width = this.canvas.parentElement.offsetWidth;
        this.canvas.height = this.canvas.parentElement.offsetHeight;
        this.init();
    }

    handleMouseMove(e) {
        const rect = this.canvas.getBoundingClientRect();
        this.mouse.x = e.clientX - rect.left;
        this.mouse.y = e.clientY - rect.top;
        this.mouse.active = true;
    }

    handleTouch(e) {
        const rect = this.canvas.getBoundingClientRect();
        const touch = e.touches[0];
        this.mouse.x = touch.clientX - rect.left;
        this.mouse.y = touch.clientY - rect.top;
        this.mouse.active = true;
    }

    handleMouseLeave() {
        this.mouse.active = false;
        this.mouse.x = -1000;
        this.mouse.y = -1000;
    }

    init() {
        this.particles = [];
        const colors = ['#ff5757', '#4dabf7', 'rgba(255,255,255,0.5)'];
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push(new Particle(this.canvas, colors));
        }
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.particles.forEach(particle => {
            particle.update(this.mouse, this.interactionRadius);
            particle.draw(this.ctx);
        });
        this.drawConnections();
        requestAnimationFrame(() => this.animate());
    }

    drawConnections() {
        for (let i = 0; i < this.particles.length; i++) {
            for (let j = i + 1; j < this.particles.length; j++) {
                const p1 = this.particles[i];
                const p2 = this.particles[j];
                const dist = Math.sqrt((p1.x - p2.x) ** 2 + (p1.y - p2.y) ** 2);
                if (dist < this.connectionDistance) {
                    const opacity = (1 - (dist / this.connectionDistance)) * 0.15;
                    this.ctx.beginPath();
                    this.ctx.strokeStyle = `rgba(255, 255, 255, ${opacity})`;
                    this.ctx.lineWidth = 1;
                    this.ctx.moveTo(p1.x, p1.y);
                    this.ctx.lineTo(p2.x, p2.y);
                    this.ctx.stroke();
                }
            }
        }
    }
}

class Particle {
    constructor(canvas, colors) {
        this.canvas = canvas;
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.6;
        this.vy = (Math.random() - 0.5) * 0.6;
        this.size = Math.random() * 2 + 1;
        this.color = colors[Math.floor(Math.random() * colors.length)];
    }

    update(mouse, interactionRadius) {
        if (mouse.active) {
            const dx = mouse.x - this.x;
            const dy = mouse.y - this.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            if (distance < interactionRadius) {
                const force = (interactionRadius - distance) / interactionRadius;
                this.vx -= (dx / distance) * force * 0.5;
                this.vy -= (dy / distance) * force * 0.5;
            }
        }
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > this.canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > this.canvas.height) this.vy *= -1;

        // Damping
        this.vx *= 0.99;
        this.vy *= 0.99;
    }

    draw(ctx) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new HeroEnhancements();
    setTimeout(() => {
        new ParticleSystem('hero-canvas');
    }, 100);
});

/**
 * Animations Application Controller
 * (Renamed from AppController to avoid collision with index.js)
 */
class AnimationsController {
    constructor() {
        this.config = {
            scrollThreshold: 100,
            scrollOffset: 140,
            revealOffset: 150,
            magneticStrength: 0.15,
            parallaxIntensity: 20
        };

        this.cachedElements = {
            navbar: document.querySelector('.navbar'),
            backToTop: document.querySelector('.back-to-top'),
            preloader: document.getElementById('preloader'),
            heroSection: document.querySelector('.hero-section'),
            particleCanvas: document.querySelector('.fluid-background'),
            credlySlider: document.querySelector('.credly-slider')
        };

        this.initModules();
        this.registerEventListeners();
        this.initThirdPartyLibs();
    }

    /**
     * Initialize application modules
     */
    initModules() {
        this.scrollSpy = new ScrollSpy(this.config);
        this.animator = new Animator(this.config);
        this.magneticEffects = new MagneticElements('[data-magnetic]', this.config);
        this.parallaxEffect = new ParallaxEffect('.avatar-image', this.config);

        // FluidSimulation removed as it is not implemented

        this.initScrollAnimations();
    }

    /**
     * Initialize third-party libraries
     */
    initThirdPartyLibs() {
        // AOS initialization
        if (typeof AOS !== 'undefined') {
            AOS.init({
                duration: 800,
                easing: 'ease-in-out',
                once: true,
                mirror: false
            });
        }

        // Swiper initialization
        if (this.cachedElements.credlySlider && typeof Swiper !== 'undefined') {
            new Swiper(this.cachedElements.credlySlider, {
                autoplay: { delay: 2500, disableOnInteraction: false },
                loop: true,
                breakpoints: { 320: 1, 640: 2, 1024: 3 },
                navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
                pagination: { el: '.swiper-pagination', clickable: true }
            });
        }

        // Typed.js initialization
        const typedElements = document.querySelectorAll('.typed-text');
        if (typedElements.length > 0 && typeof Typed !== 'undefined') {
            new Typed('.typed-text', {
                strings: ['Manav Tyagi', 'a Developer', 'a Designer', 'a Problem Solver'],
                typeSpeed: 100,
                backSpeed: 60,
                loop: true,
                showCursor: true,
                cursorChar: '|',
                autoInsertCss: true
            });
        }
    }

    /**
     * Initialize Scroll-Linked 3D Animations (GSAP)
     */
    initScrollAnimations() {
        if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
            gsap.registerPlugin(ScrollTrigger);

            // Removed 3D Hero Wrapper and Text Parallax animations as per user request for no 3D animation
            // Keeping only standard fade-in for section titles below

            // Animate Section Titles on Scroll
            gsap.utils.toArray('.section-title').forEach(title => {
                gsap.from(title, {
                    scrollTrigger: {
                        trigger: title,
                        start: "top 80%",
                        toggleActions: "play none none reverse"
                    },
                    y: 50,
                    opacity: 0,
                    duration: 1,
                    ease: "power3.out"
                });
            });
        }
    }

    /**
     * Register global event listeners
     */
    registerEventListeners() {
        // Optimized scroll handler with throttling
        window.addEventListener('scroll', () => {
            this.throttle(this.handleScroll.bind(this), 100)();
        });

        // Resize handler with debouncing
        window.addEventListener('resize', () => {
            this.debounce(this.handleResize.bind(this), 200)();
        });

        // Preloader lifecycle is managed by common-loader.js (accordion animation)

        // System theme change detection
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
            document.documentElement.setAttribute('data-theme', e.matches ? 'dark' : 'light');
        });
    }

    /**
     * Handle scroll events
     */
    handleScroll() {
        this.scrollSpy.updateActiveSection();
        this.animator.revealOnScroll();
        this.toggleBackToTop();
        this.toggleNavbarState();
    }

    /**
     * Handle resize events
     */
    handleResize() {
        this.scrollSpy.cacheSectionPositions();
        if (this.fluidSimulation) {
            this.fluidSimulation.resize();
        }
    }

    /**
     * Toggle back-to-top button visibility
     */
    toggleBackToTop() {
        const { backToTop } = this.cachedElements;
        if (!backToTop) return;

        backToTop.classList.toggle('active', window.scrollY > this.config.scrollThreshold);
        backToTop.setAttribute('aria-hidden', !(window.scrollY > this.config.scrollThreshold));
    }

    /**
     * Toggle navbar scrolled state
     */
    toggleNavbarState() {
        this.cachedElements.navbar?.classList.toggle('scrolled', window.scrollY > 50);
    }

    /**
     * Utility: Throttle function
     */
    throttle(func, limit) {
        let lastFunc;
        let lastRan;
        return function () {
            const context = this;
            const args = arguments;
            if (!lastRan) {
                func.apply(context, args);
                lastRan = Date.now();
            } else {
                clearTimeout(lastFunc);
                lastFunc = setTimeout(() => {
                    if ((Date.now() - lastRan) >= limit) {
                        func.apply(context, args);
                        lastRan = Date.now();
                    }
                }, limit - (Date.now() - lastRan));
            }
        };
    }

    /**
     * Utility: Debounce function
     */
    debounce(func, wait) {
        let timeout;
        return function (...args) {
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(this, args), wait);
        };
    }
}

/**
 * Scroll Spy Component
 */
class ScrollSpy {
    constructor(config) {
        this.config = config;
        this.sections = document.querySelectorAll('section');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.navbarCollapse = document.querySelector('.navbar-collapse');
        this.bsCollapse = this.navbarCollapse ? new bootstrap.Collapse(this.navbarCollapse, { toggle: false }) : null;

        this.cacheSectionPositions();
        this.initNavLinks();
    }

    cacheSectionPositions() {
        this.sectionPositions = Array.from(this.sections).map(section => ({
            id: section.id,
            top: section.offsetTop - this.config.scrollOffset,
            bottom: section.offsetTop + section.offsetHeight
        }));
    }

    initNavLinks() {
        this.navLinks.forEach(link => {
            link.addEventListener('click', e => {
                e.preventDefault();
                const target = document.querySelector(link.hash);
                if (target) {
                    this.scrollToSection(target);
                    this.handleMobileMenu();
                }
            });
        });
    }

    scrollToSection(target) {
        window.scrollTo({
            top: target.offsetTop - this.config.scrollOffset,
            behavior: 'smooth'
        });
    }

    handleMobileMenu() {
        if (this.navbarCollapse?.classList.contains('show')) {
            this.bsCollapse.hide();
        }
    }

    updateActiveSection() {
        const scrollPosition = window.scrollY + this.config.scrollOffset;
        let currentSection = '';

        this.sectionPositions.forEach(({ id, top, bottom }) => {
            if (scrollPosition >= top && scrollPosition <= bottom) {
                currentSection = id;
            }
        });

        this.navLinks.forEach(link => {
            const isActive = link.hash === `#${currentSection}`;
            link.classList.toggle('active', isActive);
            link.setAttribute('aria-current', isActive ? 'page' : null);
        });
    }
}

/**
 * Animation Controller
 */
class Animator {
    constructor(config) {
        this.config = config;
        this.observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        this.initRevealObserver();
        this.initSkillAnimations();
    }

    initRevealObserver() {
        this.revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    this.revealObserver.unobserve(entry.target);
                }
            });
        }, this.observerOptions);

        document.querySelectorAll('.fade-in-element').forEach(el => {
            this.revealObserver.observe(el);
        });
    }

    initSkillAnimations() {
        const skillObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.querySelector('.skill-progress').style.width =
                        entry.target.dataset.skill + '%';
                }
            });
        }, this.observerOptions);

        document.querySelectorAll('.skill-item').forEach(el => {
            skillObserver.observe(el);
        });
    }

    revealOnScroll() {
        // Fallback for browsers that don't support IntersectionObserver
        if (!('IntersectionObserver' in window)) {
            document.querySelectorAll('.fade-in-element').forEach(el => {
                const rect = el.getBoundingClientRect();
                if (rect.top < window.innerHeight - this.config.revealOffset) {
                    el.classList.add('visible');
                }
            });
        }
    }
}

/**
 * about page
 */
// Animated counters for stats
document.addEventListener('DOMContentLoaded', function () {
    // Stats counter animation
    const statElements = document.querySelectorAll('.stat-number');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statElement = entry.target;
                const target = parseInt(statElement.getAttribute('data-target'));
                const suffix = statElement.getAttribute('data-suffix') || '';

                if (isNaN(target)) return; // Safety check

                let current = 0;
                const increment = target / 50;

                const updateCounter = () => {
                    if (current < target) {
                        current += increment;
                        statElement.textContent = Math.ceil(current) + suffix;
                        setTimeout(updateCounter, 30);
                    } else {
                        statElement.textContent = target + suffix;
                    }
                };

                updateCounter();
                observer.unobserve(statElement);
            }
        });
    }, { threshold: 0.5 });

    statElements.forEach(stat => {
        observer.observe(stat);
    });

    // Skill bars animation
    const skillBars = document.querySelectorAll('.skill-progress');

    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillBar = entry.target;
                const width = skillBar.getAttribute('data-width') + '%';
                skillBar.style.width = width;
                skillObserver.unobserve(skillBar);
            }
        });
    }, { threshold: 0.5 });

    skillBars.forEach(bar => {
        skillObserver.observe(bar);
    });

    // Portfolio filtering (accordion layout)
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');
            let firstVisible = null;

            portfolioItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.classList.remove('panel-hidden');
                    if (!firstVisible) firstVisible = item;
                } else {
                    item.classList.add('panel-hidden');
                    item.classList.remove('active');
                }
            });

            // Ensure one card is active after filtering
            const visibleCards = document.querySelectorAll('.project-card.portfolio-item:not(.panel-hidden)');
            const hasActive = Array.from(visibleCards).some(c => c.classList.contains('active'));
            if (!hasActive && firstVisible) {
                firstVisible.classList.add('active');
            }
            // Sync counter
            if (typeof updateCounter === 'function') updateCounter();
        });
    });

    // Accordion click-to-expand + Navigation
    const accordionGrid = document.getElementById('projects-accordion');
    const accCurrentEl = document.getElementById('acc-current');
    const accTotalEl = document.getElementById('acc-total');
    const accPrev = document.getElementById('acc-prev');
    const accNext = document.getElementById('acc-next');

    function getVisibleCards() {
        return Array.from(document.querySelectorAll('.project-card.portfolio-item:not(.panel-hidden)'));
    }

    function updateCounter() {
        const visible = getVisibleCards();
        const activeCard = visible.find(c => c.classList.contains('active'));
        const idx = activeCard ? visible.indexOf(activeCard) + 1 : 1;
        if (accCurrentEl) accCurrentEl.textContent = String(idx).padStart(2, '0');
        if (accTotalEl) accTotalEl.textContent = String(visible.length).padStart(2, '0');
    }

    function activateCard(card) {
        if (!card) return;
        const visible = getVisibleCards();
        visible.forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        updateCounter();
    }

    if (accordionGrid) {
        // Click to expand
        accordionGrid.addEventListener('click', (e) => {
            if (e.target.closest('.project-card-arrow')) return;
            const card = e.target.closest('.project-card');
            if (!card || card.classList.contains('active') || card.classList.contains('panel-hidden')) return;
            activateCard(card);
        });

        // Next button
        if (accNext) {
            accNext.addEventListener('click', () => {
                const visible = getVisibleCards();
                const activeIdx = visible.findIndex(c => c.classList.contains('active'));
                const nextIdx = (activeIdx + 1) % visible.length;
                activateCard(visible[nextIdx]);
            });
        }

        // Prev button
        if (accPrev) {
            accPrev.addEventListener('click', () => {
                const visible = getVisibleCards();
                const activeIdx = visible.findIndex(c => c.classList.contains('active'));
                const prevIdx = (activeIdx - 1 + visible.length) % visible.length;
                activateCard(visible[prevIdx]);
            });
        }

        // Initial counter
        updateCounter();
    }

    // Form submission
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            alert('Thank you for your message! I will get back to you soon.');
            contactForm.reset();
        });
    }
});

// Testimonials Logic handled by common-loader.js initTestimonials()

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar background is handled by CSS .scrolled class in nav.css and portfolio.css

// Initialize Bootstrap Carousels manually for extra robustness
document.addEventListener('DOMContentLoaded', function () {
    const carousels = document.querySelectorAll('.carousel');
    carousels.forEach(carouselEl => {
        if (typeof bootstrap !== 'undefined') {
            new bootstrap.Carousel(carouselEl, {
                interval: 5000,
                pause: 'hover',
                ride: 'carousel'
            });
        }
    });
});

document.addEventListener('DOMContentLoaded', function () {
    // Slideshow functionality
    const lowFiSlideshow = document.getElementById('lowFiSlideshow');
    if (lowFiSlideshow) {
        const lowFiSlides = document.querySelectorAll('#lowFiSlideshow .slide');
        const lowFiIndicators = document.querySelectorAll('#lowFiSlideshow .slide-indicator');
        const lowFiPrevBtn = document.getElementById('lowFiPrev');
        const lowFiNextBtn = document.getElementById('lowFiNext');

        let lowFiCurrentSlide = 0;

        function updateLowFiSlide() {
            lowFiSlideshow.style.transform = `translateX(-${lowFiCurrentSlide * 100}%)`;

            lowFiIndicators.forEach((indicator, index) => {
                if (index === lowFiCurrentSlide) {
                    indicator.classList.add('active');
                } else {
                    indicator.classList.remove('active');
                }
            });
        }

        if (lowFiPrevBtn) {
            lowFiPrevBtn.addEventListener('click', () => {
                lowFiCurrentSlide = lowFiCurrentSlide > 0 ? lowFiCurrentSlide - 1 : lowFiSlides.length - 1;
                updateLowFiSlide();
            });
        }

        if (lowFiNextBtn) {
            lowFiNextBtn.addEventListener('click', () => {
                lowFiCurrentSlide = lowFiCurrentSlide < lowFiSlides.length - 1 ? lowFiCurrentSlide + 1 : 0;
                updateLowFiSlide();
            });
        }

        lowFiIndicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                lowFiCurrentSlide = index;
                updateLowFiSlide();
            });
        });
    }

    // Mid-fi slideshow
    const midFiSlideshow = document.getElementById('midFiSlideshow');
    if (midFiSlideshow) {
        const midFiSlides = document.querySelectorAll('#midFiSlideshow .slide');
        const midFiIndicators = document.querySelectorAll('#midFiSlideshow .slide-indicator');
        const midFiPrevBtn = document.getElementById('midFiPrev');
        const midFiNextBtn = document.getElementById('midFiNext');

        let midFiCurrentSlide = 0;

        function updateMidFiSlide() {
            midFiSlideshow.style.transform = `translateX(-${midFiCurrentSlide * 100}%)`;

            midFiIndicators.forEach((indicator, index) => {
                if (index === midFiCurrentSlide) {
                    indicator.classList.add('active');
                } else {
                    indicator.classList.remove('active');
                }
            });
        }

        if (midFiPrevBtn) {
            midFiPrevBtn.addEventListener('click', () => {
                midFiCurrentSlide = midFiCurrentSlide > 0 ? midFiCurrentSlide - 1 : midFiSlides.length - 1;
                updateMidFiSlide();
            });
        }

        if (midFiNextBtn) {
            midFiNextBtn.addEventListener('click', () => {
                midFiCurrentSlide = midFiCurrentSlide < midFiSlides.length - 1 ? midFiCurrentSlide + 1 : 0;
                updateMidFiSlide();
            });
        }

        midFiIndicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                midFiCurrentSlide = index;
                updateMidFiSlide();
            });
        });
    }

    // Play button interaction
    const playButton = document.querySelector('.play-button');
    if (playButton) {
        playButton.addEventListener('click', function () {
            this.innerHTML = '<i class="fas fa-pause"></i>';
            this.style.backgroundColor = '#333';

            // Simulate video playback
            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-play"></i>';
                this.style.backgroundColor = 'var(--accent-color)';
            }, 5000);
        });
    }
});

/**
 * Image Protection Module
 */
class ImageProtector {
    constructor() {
        this.init();
    }

    init() {
        this.disableContextMenu();
        this.disableDragging();
        this.disableShortcuts();
        this.addBlurEffect();
    }

    disableContextMenu() {
        document.addEventListener('contextmenu', (e) => {
            if (e.target.tagName === 'IMG' || e.target.closest('.gallery-card') || e.target.closest('.lightbox-content-wrapper')) {
                e.preventDefault();
                return false;
            }
        });
    }

    disableDragging() {
        document.addEventListener('dragstart', (e) => {
            if (e.target.tagName === 'IMG') {
                e.preventDefault();
                return false;
            }
        });
    }

    disableShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Disable S (Save), P (Print) with Cmd/Ctrl
            if ((e.ctrlKey || e.metaKey) && (e.key === 's' || e.key === 'p')) {
                e.preventDefault();
                return false;
            }

            // Disable common dev tools shortcuts
            if (e.key === 'F12' || (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J' || e.key === 'C'))) {
                // We can't fully block F12 or dev tools, but we can try
            }

            // Disable shift + cmd + 4 (Mac screenshot) - actually not possible to block system level shortcuts
            // but we can try to obscure content if we detect specific keys if possible
        });
    }

    addBlurEffect() {
        window.addEventListener('blur', () => {
            document.body.classList.add('window-blurred');
        });

        window.addEventListener('focus', () => {
            document.body.classList.remove('window-blurred');
        });
    }
}

// Utility Scroll Reveal Initializer
window.initRevealAnimations = function () {
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

    if (!window.revealObserver) {
        window.revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    window.revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.05, // More sensitive
            rootMargin: '0px 0px -20px 0px'
        });
    }

    revealElements.forEach(el => {
        if (!el.classList.contains('visible')) {
            window.revealObserver.observe(el);
        }
    });
};

// Fail-safe: if sections remain hidden after 2s, show them
window.addEventListener('load', () => {
    window.initRevealAnimations();
    setTimeout(() => {
        document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach(el => {
            if (!el.classList.contains('visible')) {
                // If it's still not visible, it might be due to a bug or being in a hidden tab
                // Forcing it to show so the user can see the content
                el.classList.add('visible');
            }
        });
    }, 2500);
});

document.addEventListener('DOMContentLoaded', () => {
    window.initRevealAnimations();
});

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    new ImageProtector();
    initExperienceTimeline();
});

/**
 * Experience Timeline Scroll Animations
 */
function initExperienceTimeline() {
    const timelineItems = document.querySelectorAll('.exp-timeline-item');
    const timelineEnd = document.querySelector('.exp-timeline-end');

    if (!timelineItems.length) return;

    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                timelineObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all timeline items
    timelineItems.forEach((item, index) => {
        // Add staggered delay
        item.style.transitionDelay = `${index * 0.1}s`;
        timelineObserver.observe(item);
    });

    // Observe timeline end marker
    if (timelineEnd) {
        timelineObserver.observe(timelineEnd);
    }
}

/**
 * Filter Logic (Speciality Page)
 */

document.addEventListener('DOMContentLoaded', function () {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const specCards = document.querySelectorAll('.spec-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            const filter = this.getAttribute('data-filter');

            specCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    card.classList.remove('hidden');
                    // Re-trigger animation
                    card.style.animation = 'none';
                    card.offsetHeight; // reflow
                    card.style.animation = '';
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });
});

/**
 * Auto-Slide Logic (Speciality Page - Mobile Only)
 */

document.addEventListener('DOMContentLoaded', function () {
    // Only run on mobile
    if (window.innerWidth > 768) return;

    // All slider containers: overview grid + all deepdive-content rows
    const sliders = document.querySelectorAll('.speciality-grid, .deepdive-content');
    const INTERVAL = 3000;   // ms between slides
    const RESUME_DELAY = 4000; // ms after touch to resume

    sliders.forEach(function (slider) {
        let timer = null;
        let isPaused = false;

        function getCardWidth(slider) {
            const firstCard = slider.querySelector('.spec-card, .learn-card');
            if (!firstCard) return 0;
            const style = getComputedStyle(slider);
            const gap = parseFloat(style.gap) || 16;
            return firstCard.offsetWidth + gap;
        }

        function slideNext() {
            if (isPaused) return;
            const cardW = getCardWidth(slider);
            if (!cardW) return;

            // If at (or near) the end, snap back to start
            const maxScroll = slider.scrollWidth - slider.clientWidth;
            if (slider.scrollLeft + 2 >= maxScroll) {
                slider.scrollTo({ left: 0, behavior: 'smooth' });
            } else {
                slider.scrollBy({ left: cardW, behavior: 'smooth' });
            }
        }

        function startAuto() {
            clearInterval(timer);
            timer = setInterval(slideNext, INTERVAL);
        }

        function pauseAuto() {
            isPaused = true;
            clearInterval(timer);
        }

        function resumeAuto() {
            isPaused = false;
            startAuto();
        }

        // Pause on touch, resume after user lifts finger
        slider.addEventListener('touchstart', pauseAuto, { passive: true });
        slider.addEventListener('touchend', function () {
            setTimeout(resumeAuto, RESUME_DELAY);
        }, { passive: true });

        // Kick off
        startAuto();
    });
});

/**
 * Bento Grid Interactive Cursor Spotlight Tracking
 */
document.addEventListener('DOMContentLoaded', function () {
    const bentoCards = document.querySelectorAll('.bento-card');
    if (!bentoCards.length) return;

    bentoCards.forEach(function (card) {
        card.addEventListener('mousemove', function (e) {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const glow = card.querySelector('.card-glow-layer');
            if (glow) {
                glow.style.background = 'radial-gradient(circle 280px at ' + x + 'px ' + y + 'px, rgba(255, 87, 87, 0.18), transparent 70%)';
                glow.style.opacity = '1';
            }
        });

        card.addEventListener('mouseleave', function () {
            const glow = card.querySelector('.card-glow-layer');
            if (glow) {
                glow.style.background = '';
                glow.style.opacity = '';
            }
        });
    });
});
