/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/**
 * common-loader.js — Core Section Loader
 * Handles: preloader, navbar, dynamic component loading, sliders
 */

/**
 * Common Section Loader
 * Dynamically loads shared components into placeholders
 */

let isWindowLoaded = false;
let isPreloaderInjected = false;
let preloaderStartTime = Date.now();
const MIN_DISPLAY_TIME = 1500; // Force at least 1.5 seconds of preloader

// Define initPreloader first so it's available for the components array
// Initialize Enhanced Road Infographic Journey
function initExperience() {
    const phases = document.querySelectorAll('.bio-phase');
    const grid = document.querySelector('.bio-grid');

    if (!grid || phases.length === 0 || typeof gsap === 'undefined') return;

    // 1. Animate the Progress Line (Liquid Path)
    gsap.to(grid, {
        scrollTrigger: {
            trigger: grid,
            start: "top 80%",
            end: "bottom 80%",
            scrub: 1,
            onUpdate: (self) => {
                const height = self.progress * 100;
                grid.style.setProperty('--path-height', `${height}%`);
            }
        }
    });

    // 2. Parallax Reveal each phase
    phases.forEach((phase) => {
        const sidebar = phase.querySelector('.phase-sidebar');
        const content = phase.querySelector('.phase-content');

        if (!sidebar || !content) return;

        // Set initial state via GSAP to ensure no layout flashes
        gsap.set(sidebar, { x: -50, opacity: 0, scale: 0.95 });
        gsap.set(content, { x: 50, opacity: 0, filter: "blur(10px)" });

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: phase,
                start: "top 92%", // Trigger earlier
                end: "top 35%",   // End earlier for faster focus
                scrub: 1.5,       // Smoother scrubbing
            }
        });

        tl.to(sidebar,
            { x: 0, opacity: 1, scale: 1, ease: "power2.out" },
            0
        ).to(content,
            { x: 0, opacity: 1, filter: "blur(0px)", ease: "power2.out" },
            0
        );
    });
}

function initBadgeSlider() {
    const track = document.querySelector('.badges-track');
    const container = document.querySelector('.badges-slider-container');

    if (!track) return;

    // 1. Infinite Loop Setup: Clone items
    // We only clone if we haven't already (check existing clones or just do it once)
    if (!track.getAttribute('data-cloned')) {
        const items = Array.from(track.children);
        if (items.length > 0) {
            items.forEach(item => {
                const clone = item.cloneNode(true);
                clone.classList.add('clone');
                track.appendChild(clone);
            });
            track.setAttribute('data-cloned', 'true');
        }
    }

    // 2. Scroll Progress Bar (Optional, if exists)
    const progressBar = document.querySelector('.badge-line-progress');
    track.addEventListener('scroll', () => {
        if (progressBar) {
            // Adjust calculation for infinite scroll logic appropriately or keep simple
            const scrollPercentage = (track.scrollLeft / (track.scrollWidth - track.clientWidth)) * 100;
            progressBar.style.left = `${scrollPercentage * 0.7}%`;
        }
    });

    // 3. Auto Slide Logic
    let autoSlideInterval;
    const speed = 3000;

    function startAutoSlide() {
        if (autoSlideInterval) clearInterval(autoSlideInterval);

        autoSlideInterval = setInterval(() => {
            // Dynamic width calculation for responsiveness
            const firstItem = track.querySelector('.badge-item');
            const dynamicItemWidth = firstItem ? firstItem.getBoundingClientRect().width + 30 : 170; // Width + Gap

            // Check if we need to reset before scrolling
            const maxScroll = track.scrollWidth / 2; // Approximate half-way point (original set)

            if (track.scrollLeft >= maxScroll - 50) { // Tolerance
                // Silent rewind to 0
                track.scrollTo({ left: 0, behavior: 'instant' });
                // Then scroll next
                setTimeout(() => {
                    track.scrollBy({ left: dynamicItemWidth, behavior: 'smooth' });
                }, 50);
            } else {
                track.scrollBy({ left: dynamicItemWidth, behavior: 'smooth' });
            }
        }, speed);
    }

    // Interaction handling
    // Pause on hover over the container
    if (container) {
        container.addEventListener('mouseenter', () => clearInterval(autoSlideInterval));
        container.addEventListener('mouseleave', startAutoSlide);
    }

    track.addEventListener('touchstart', () => clearInterval(autoSlideInterval), { passive: true });
    track.addEventListener('touchend', startAutoSlide, { passive: true });

    // Initial start
    startAutoSlide();
}

function initCertificationsSlider() {
    const carousels = document.querySelectorAll('.carousel');
    if (carousels.length === 0) return;

    const startCarousels = () => {
        if (typeof bootstrap !== 'undefined') {
            carousels.forEach(carouselEl => {
                const carousel = bootstrap.Carousel.getOrCreateInstance(carouselEl, {
                    interval: 6000,
                    pause: 'hover',
                    ride: 'carousel'
                });
                carousel.cycle();
            });
        } else {
            setTimeout(startCarousels, 100);
        }
    };

    startCarousels();
}

function initSkillsSlider() {
    const track = document.querySelector('.skills-track');
    const progressBar = document.querySelector('.skills-line-progress');

    if (!track) return;

    // Scroll Progress Logic
    track.addEventListener('scroll', () => {
        if (progressBar) {
            const scrollPercentage = (track.scrollLeft / (track.scrollWidth - track.clientWidth)) * 100;
            progressBar.style.left = `${scrollPercentage * 0.66}%`; // scaled for 33% thumb
        }
    });

    // Auto Slide Logic (6 sec interval)
    let autoSlideInterval;

    function startAutoSlide() {
        if (window.innerWidth >= 992) return;

        autoSlideInterval = setInterval(() => {
            const item = track.querySelector('.skill-card');
            if (!item) return;

            const itemWidth = item.offsetWidth + 20; // item + gap
            const isAtEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 20;

            if (isAtEnd) {
                track.scrollTo({ left: 0, behavior: 'smooth' });
            } else {
                track.scrollBy({ left: itemWidth, behavior: 'smooth' });
            }
        }, 6000);
    }

    function resetAutoSlide() {
        clearInterval(autoSlideInterval);
        startAutoSlide();
    }

    // Interaction handling
    track.addEventListener('mouseenter', () => clearInterval(autoSlideInterval));
    track.addEventListener('mouseleave', startAutoSlide);
    track.addEventListener('touchstart', () => clearInterval(autoSlideInterval), { passive: true });
    track.addEventListener('touchend', startAutoSlide, { passive: true });

    // Initial start
    startAutoSlide();
}

function initTestimonials() {
    const section = document.querySelector('.cyber-appreciations-showcase');
    const carouselEl = document.getElementById('appreciationsCarousel');

    // 1. New Appreciations Cyber Deck Carousel
    if (carouselEl) {
        let carouselInstance = null;
        if (typeof bootstrap !== 'undefined' && bootstrap.Carousel) {
            carouselInstance = bootstrap.Carousel.getOrCreateInstance(carouselEl, {
                interval: 7000,
                pause: 'hover',
                ride: 'carousel',
                touch: true
            });
        }

        const tabs = document.querySelectorAll('.appreciation-switcher-dock .switcher-tab');
        const counterCurrent = document.querySelector('.appreciation-switcher-dock .cyber-slide-counter .counter-current');
        const prevBtn = document.getElementById('apprecPrevBtn');
        const nextBtn = document.getElementById('apprecNextBtn');
        const items = carouselEl.querySelectorAll('.carousel-item');

        function updateActiveState(toIndex) {
            tabs.forEach((tab, idx) => {
                const isActive = idx === toIndex;
                tab.classList.toggle('active', isActive);
                tab.setAttribute('aria-selected', isActive ? 'true' : 'false');

                const progressLine = tab.querySelector('.tab-progress-line');
                if (progressLine) {
                    progressLine.style.animation = 'none';
                    void progressLine.offsetWidth;
                    if (isActive) {
                        progressLine.style.animation = 'tab-fill 7s linear forwards';
                    }
                }

                if (isActive && tab.parentElement) {
                    const track = tab.parentElement;
                    const scrollLeft = tab.offsetLeft - (track.clientWidth / 2) + (tab.clientWidth / 2);
                    track.scrollTo({ left: scrollLeft, behavior: 'smooth' });
                }
            });

            if (counterCurrent) {
                counterCurrent.textContent = (toIndex + 1).toString().padStart(2, '0');
            }

            if (section && items[toIndex]) {
                const accent = items[toIndex].getAttribute('data-accent') || 'var(--accent-color, #ff5757)';
                section.style.setProperty('--current-accent', accent);
            }
        }

        carouselEl.addEventListener('slide.bs.carousel', function (e) {
            updateActiveState(e.to);
        });

        tabs.forEach(tab => {
            tab.addEventListener('click', function () {
                const targetIndex = parseInt(this.getAttribute('data-apprec-index'), 10);
                if (!isNaN(targetIndex)) {
                    if (carouselInstance) {
                        carouselInstance.to(targetIndex);
                    } else if (typeof $ !== 'undefined') {
                        $('#appreciationsCarousel').carousel(targetIndex);
                    }
                }
            });
        });

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                if (carouselInstance) carouselInstance.prev();
            });
        }
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                if (carouselInstance) carouselInstance.next();
            });
        }

        return;
    }

    // 2. Legacy Fallback support
    const testimonials = [
        {
            name: "A.K. TYAGI",
            role: "Managing Director, Ayushi Elevators",
            text: "Manav's attention to detail and technical expertise transformed our user interface. He delivered exceptional results that exceeded our expectations and significantly improved our conversion rates.",
            image: "../Images/Testimonials/a-k-tyagi.png"
        },
        {
            name: "Jitender Singh",
            role: "Project Lead, BharatEarns",
            text: "During his time at BharatEarns, Manav demonstrated exceptional design skills. His fintech UI/UX work enhanced user trust and engagement across platforms.",
            image: "../Images/bharatearns/BE-Main.png"
        },
        {
            name: "Shubham Sharma",
            role: "Co-Founder and Managing Partner, DKSS Legal",
            text: "I’m extremely happy with the work delivered. The approach was professional, detail-oriented, and aligned perfectly with our legal brand. The outcome reflected strong design thinking and a clear understanding of credibility, trust, and user experience. Highly recommended.",
            image: "../Images/Testimonials/shubham-dkss.jpg"
        }
    ];

    let currentIndex = 0;
    const mainImage = document.querySelector('.main-card-image img');
    const mainText = document.querySelector('.testimonial-text');
    const mainName = document.querySelector('.author-details h3');
    const mainRole = document.querySelector('.author-details p');
    const prevPreviewImg = document.querySelector('.prev-preview img');
    const nextPreviewImg = document.querySelector('.next-preview img');
    const mainCardContent = document.querySelector('.main-card-content');

    function updateDisplay() {
        const total = testimonials.length;
        const prevIndex = (currentIndex - 1 + total) % total;
        const nextIndex = (currentIndex + 1) % total;

        const currentItem = testimonials[currentIndex];
        const prevItem = testimonials[prevIndex];
        const nextItem = testimonials[nextIndex];

        if (mainCardContent) {
            mainCardContent.style.opacity = '0';
            mainCardContent.style.transform = 'translateY(10px)';
        }

        setTimeout(() => {
            if (mainImage) mainImage.src = currentItem.image;
            if (mainText) mainText.textContent = `"${currentItem.text}"`;
            if (mainName) mainName.textContent = currentItem.name;
            if (mainRole) mainRole.textContent = currentItem.role;
            if (prevPreviewImg) prevPreviewImg.src = prevItem.image;
            if (nextPreviewImg) nextPreviewImg.src = nextItem.image;

            if (mainCardContent) {
                mainCardContent.style.transition = 'all 0.3s ease';
                mainCardContent.style.opacity = '1';
                mainCardContent.style.transform = 'translateY(0)';
            }
        }, 200);
    }

    const nextBtns = document.querySelectorAll('.next-btn');
    const prevBtns = document.querySelectorAll('.prev-btn');

    nextBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            currentIndex = (currentIndex + 1) % testimonials.length;
            updateDisplay();
        });
    });

    prevBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
            updateDisplay();
        });
    });

    updateDisplay();
}

function initPreloader() {
    const progressBar = document.getElementById('progress-bar');
    const preloader = document.getElementById('preloader');
    const displayCounter = document.getElementById('load-percentage');
    const terminalText = document.getElementById('terminal-text');

    const terminalLogs = [
        "LOADING_ASSETS...",
        "CONNECTING_SERVER...",
        "DECRYPTING_DATA...",
        "OPTIMIZING_GFX...",
        "INIT_CORE_SYSTEM...",
        "ESTABLISHING_UPLINK..."
    ];

    if (progressBar) {
        let progress = 0;

        const simulationInterval = setInterval(function () {
            if (progress < 99) {
                const increment = (progress > 80) ? 0.2 : (progress > 50 ? 0.5 : 1.5);
                progress += increment;
                if (progress > 99) progress = 99;

                progressBar.style.width = progress + '%';

                if (displayCounter) displayCounter.textContent = Math.floor(progress).toString().padStart(2, '0');

                if (Math.random() > 0.85 && terminalText) {
                    terminalText.innerText = "> " + terminalLogs[Math.floor(Math.random() * terminalLogs.length)];
                }

                if (Math.random() > 0.95 && displayCounter) {
                    displayCounter.classList.add('glitch-anim');
                    setTimeout(() => displayCounter.classList.remove('glitch-anim'), 100);
                }
            } else {
                clearInterval(simulationInterval);
            }
        }, 30);

        window.preloaderInterval = simulationInterval;
    }

    isPreloaderInjected = true;
    if (isWindowLoaded) {
        finalizePreloader();
    }
}

/**
 * Handles the completion and fade-out of the preloader
 */
function finalizePreloader() {
    const preloader = document.getElementById('preloader');
    const progressBar = document.getElementById('progress-bar');
    const displayCounter = document.getElementById('load-percentage');
    const terminalText = document.getElementById('terminal-text');

    if (preloader) {
        if (window.preloaderInterval) clearInterval(window.preloaderInterval);

        if (progressBar) progressBar.style.width = '100%';
        if (displayCounter) displayCounter.textContent = '100';
        if (terminalText) terminalText.innerText = '> SYSTEM_READY';

        // Accordion open: core fades, then panels split
        setTimeout(() => {
            preloader.classList.add('accordion-open');
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 1400); // 1.2s panel animation + buffer
        }, 400);
    }
}

function initProjectCards() {

    const slides = document.querySelectorAll('.compact-slide');
    const prevBtn = document.getElementById('compactPrev');
    const nextBtn = document.getElementById('compactNext');
    const currentNum = document.querySelector('.c-current');
    const dots = document.querySelectorAll('.page-dots .dot');

    if (slides.length === 0) return;

    let currentIndex = 0;
    let isAnimating = false;

    function updateSlider(index) {
        if (isAnimating || index === currentIndex) return;
        isAnimating = true;

        const currentSlide = slides[currentIndex];
        const nextSlide = slides[index];

        // Update active class
        slides.forEach(s => s.classList.remove('active'));
        nextSlide.classList.add('active');

        // Update Dots
        dots.forEach(d => d.classList.remove('active'));
        if (dots[index]) dots[index].classList.add('active');

        // Update Numbers
        if (currentNum) currentNum.textContent = `0${index + 1}`;

        // Simple timeout to prevent double clicking during transition
        setTimeout(() => {
            currentIndex = index;
            isAnimating = false;
        }, 800);
    }

    if (nextBtn) nextBtn.addEventListener('click', () => {
        let index = (currentIndex + 1) % slides.length;
        updateSlider(index);
    });

    if (prevBtn) prevBtn.addEventListener('click', () => {
        let index = (currentIndex - 1 + slides.length) % slides.length;
        updateSlider(index);
    });

    dots.forEach((dot, idx) => {
        dot.addEventListener('click', () => updateSlider(idx));
    });

    // Auto-play
    let autoPlay = setInterval(() => {
        if (!document.hidden && nextBtn) nextBtn.click();
    }, 6000);

    const sliderOuter = document.querySelector('.compact-slider-outer');
    if (sliderOuter) {
        sliderOuter.addEventListener('mouseenter', () => clearInterval(autoPlay));
    }
}

/**
 * Initialize Cyber Deck Projects Showcase
 * Handles: Tab Switcher, Dynamic Ambient Accent, 3D Mockup Parallax, Touch Swipe, and Keyboard Nav
 */
function initProjectCarousel() {
    const section = document.querySelector('.cyber-projects-showcase');
    const carouselEl = document.getElementById('projectsCarousel');
    if (!carouselEl) return;

    // Initialize or get Bootstrap Carousel instance
    let carouselInstance = null;
    if (typeof bootstrap !== 'undefined' && bootstrap.Carousel) {
        carouselInstance = bootstrap.Carousel.getOrCreateInstance(carouselEl, {
            interval: 7000,
            pause: 'hover',
            ride: 'carousel',
            touch: true
        });
    }

    const tabs = document.querySelectorAll('.switcher-tab');
    const counterCurrent = document.querySelector('.cyber-slide-counter .counter-current');
    const prevBtn = document.getElementById('cyberPrevBtn');
    const nextBtn = document.getElementById('cyberNextBtn');
    const items = carouselEl.querySelectorAll('.carousel-item');

    function updateActiveState(toIndex) {
        // 1. Update Tabs
        tabs.forEach((tab, idx) => {
            const isActive = idx === toIndex;
            tab.classList.toggle('active', isActive);
            tab.setAttribute('aria-selected', isActive ? 'true' : 'false');

            // Reset progress line animation
            const progressLine = tab.querySelector('.tab-progress-line');
            if (progressLine) {
                progressLine.style.animation = 'none';
                void progressLine.offsetWidth; // Force reflow
                if (isActive) {
                    progressLine.style.animation = 'tab-fill 7s linear forwards';
                }
            }

            // Scroll tab into view horizontally on smaller viewports
            if (isActive && tab.parentElement) {
                const track = tab.parentElement;
                const scrollLeft = tab.offsetLeft - (track.clientWidth / 2) + (tab.clientWidth / 2);
                track.scrollTo({ left: scrollLeft, behavior: 'smooth' });
            }
        });

        // 2. Update Counter
        if (counterCurrent) {
            counterCurrent.textContent = (toIndex + 1).toString().padStart(2, '0');
        }

        // 3. Update Ambient Accent
        if (section && items[toIndex]) {
            const accent = items[toIndex].getAttribute('data-accent') || '#ff5757';
            section.style.setProperty('--current-accent', accent);
        }
    }

    // Bootstrap Carousel Event
    carouselEl.addEventListener('slide.bs.carousel', function (e) {
        updateActiveState(e.to);
    });

    // Tab Clicks
    tabs.forEach(tab => {
        tab.addEventListener('click', function () {
            const targetIndex = parseInt(this.getAttribute('data-slide-index'), 10);
            if (!isNaN(targetIndex)) {
                if (carouselInstance) {
                    carouselInstance.to(targetIndex);
                } else if (typeof $ !== 'undefined') {
                    $('#projectsCarousel').carousel(targetIndex);
                }
            }
        });
    });

    // Arrow Controls
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (carouselInstance) carouselInstance.prev();
        });
    }
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            if (carouselInstance) carouselInstance.next();
        });
    }

    // 3D Mouse Parallax Tilt for Desktop
    const mockups = document.querySelectorAll('.mockup-frame-wrap');
    if (window.innerWidth >= 992 && mockups.length > 0) {
        mockups.forEach(mockup => {
            const card = mockup.closest('.cyber-project-card');
            if (!card) return;

            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
                const y = (e.clientY - rect.top) / rect.height - 0.5; // -0.5 to 0.5

                mockup.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 10}deg) scale(1.02)`;
            });

            card.addEventListener('mouseleave', () => {
                mockup.style.transform = 'rotateY(-5deg) rotateX(2deg) scale(1)';
            });
        });
    }

    // Touch Swipe Gesture Detection
    let touchStartX = 0;
    let touchEndX = 0;
    carouselEl.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    carouselEl.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        const diffX = touchStartX - touchEndX;
        if (Math.abs(diffX) > 45) { // 45px swipe threshold
            if (diffX > 0 && carouselInstance) {
                carouselInstance.next(); // Swiped left -> next
            } else if (diffX < 0 && carouselInstance) {
                carouselInstance.prev(); // Swiped right -> prev
            }
        }
    }, { passive: true });

    // Keyboard Arrow Navigation
    document.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
        
        // Only trigger if section is in or near viewport
        if (section) {
            const rect = section.getBoundingClientRect();
            const inView = rect.top < window.innerHeight && rect.bottom > 0;
            if (inView) {
                if (e.key === 'ArrowRight' && carouselInstance) {
                    carouselInstance.next();
                } else if (e.key === 'ArrowLeft' && carouselInstance) {
                    carouselInstance.prev();
                }
            }
        }
    });

    // Initial state setup
    updateActiveState(0);
}

/**
 * Initialize Cyber Deck Certifications Showcase
 * Handles: Tab Switcher, Dynamic Ambient Accent, 3D Certificate Mockup Parallax, Touch Swipe, and Keyboard Nav
 */
function initCertificationsShowcase() {
    const showcases = document.querySelectorAll('.cyber-certifications-showcase');
    if (!showcases.length) return;

    showcases.forEach(section => {
        if (section.dataset.initialized === 'true') return;
        section.dataset.initialized = 'true';

        const carouselEl = section.querySelector('.carousel');
        if (!carouselEl) return;

        // Initialize or get Bootstrap Carousel instance
        let carouselInstance = null;
        if (typeof bootstrap !== 'undefined' && bootstrap.Carousel) {
            carouselInstance = bootstrap.Carousel.getOrCreateInstance(carouselEl, {
                interval: 7000,
                pause: 'hover',
                ride: 'carousel',
                touch: true
            });
        }

        const tabs = section.querySelectorAll('.cert-switcher-tab');
        const counterCurrent = section.querySelector('.cyber-slide-counter .counter-current');
        const prevBtn = section.querySelector('.arrow-prev');
        const nextBtn = section.querySelector('.arrow-next');
        const items = carouselEl.querySelectorAll('.carousel-item');

        function updateActiveState(toIndex) {
            // 1. Update Tabs
            tabs.forEach((tab, idx) => {
                const isActive = idx === toIndex;
                tab.classList.toggle('active', isActive);
                tab.setAttribute('aria-selected', isActive ? 'true' : 'false');

                // Reset progress line animation
                const progressLine = tab.querySelector('.tab-progress-line');
                if (progressLine) {
                    progressLine.style.animation = 'none';
                    void progressLine.offsetWidth; // Force reflow
                    if (isActive) {
                        progressLine.style.animation = 'cert-tab-fill 7s linear forwards';
                    }
                }

                // Scroll tab into view horizontally on smaller viewports
                if (isActive && tab.parentElement) {
                    const track = tab.parentElement;
                    const scrollLeft = tab.offsetLeft - (track.clientWidth / 2) + (tab.clientWidth / 2);
                    track.scrollTo({ left: scrollLeft, behavior: 'smooth' });
                }
            });

            // 2. Update Counter
            if (counterCurrent) {
                counterCurrent.textContent = (toIndex + 1).toString().padStart(2, '0');
            }

            // 3. Update Ambient Accent
            if (items[toIndex]) {
                const accent = items[toIndex].getAttribute('data-accent') || '#ff5757';
                section.style.setProperty('--current-accent', accent);
            }
        }

        // Bootstrap Carousel Event
        carouselEl.addEventListener('slide.bs.carousel', function (e) {
            updateActiveState(e.to);
        });

        // Tab Clicks
        tabs.forEach(tab => {
            tab.addEventListener('click', function () {
                const targetIndex = parseInt(this.getAttribute('data-cert-index'), 10);
                if (!isNaN(targetIndex)) {
                    if (carouselInstance) {
                        carouselInstance.to(targetIndex);
                    } else if (typeof $ !== 'undefined') {
                        $(carouselEl).carousel(targetIndex);
                    }
                }
            });
        });

        // Arrow Controls
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                if (carouselInstance) carouselInstance.prev();
            });
        }
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                if (carouselInstance) carouselInstance.next();
            });
        }

        // Touch Swipe Gesture Detection
        let touchStartX = 0;
        let touchEndX = 0;
        carouselEl.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        carouselEl.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            const diffX = touchStartX - touchEndX;
            if (Math.abs(diffX) > 45) { // 45px swipe threshold
                if (diffX > 0 && carouselInstance) {
                    carouselInstance.next(); // Swiped left -> next
                } else if (diffX < 0 && carouselInstance) {
                    carouselInstance.prev(); // Swiped right -> prev
                }
            }
        }, { passive: true });

        // Initial state setup
        updateActiveState(0);
    });

    // 3D Mouse Parallax Tilt for Desktop
    const mockups = document.querySelectorAll('.cert-frame-wrap');
    if (window.innerWidth >= 992 && mockups.length > 0) {
        mockups.forEach(mockup => {
            const card = mockup.closest('.cyber-cert-card');
            if (!card || card.dataset.tiltBound === 'true') return;
            card.dataset.tiltBound = 'true';

            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
                const y = (e.clientY - rect.top) / rect.height - 0.5; // -0.5 to 0.5

                mockup.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 10}deg) scale(1.02)`;
            });

            card.addEventListener('mouseleave', () => {
                mockup.style.transform = 'rotateY(-5deg) rotateX(2deg) scale(1)';
            });
        });
    }
}

// Old initBlogSidebar removed, replaced by new version at end of file

document.addEventListener('DOMContentLoaded', () => {

    /**
     * Helper: fetch a component and inject its HTML into a placeholder
     */
    async function loadComponent(id, path, callback) {
        const placeholder = document.getElementById(id);
        if (!placeholder) return;
        try {
            const res = await fetch(path);
            if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
            const data = await res.text();
            placeholder.innerHTML = data;
            if (callback) callback();
            setTimeout(() => {
                if (window.initRevealAnimations) window.initRevealAnimations();
                if (id === 'project-co-placeholder') {
                    placeholder.querySelectorAll('.project-card').forEach(c => c.style.opacity = '1');
                }
            }, 200);
        } catch (err) {
            console.error(`Error loading component ${id} from ${path}:`, err);
            if (id === 'preloader-placeholder') {
                isPreloaderInjected = true;
                // If preloader fails, still reveal the page
                document.body.classList.add('page-ready');
            }
        }
    }

    /**
     * Helper: load Navbar and initialize all its interactive features
     */
    async function loadNavbar() {
        const navPlaceholder = document.getElementById("navbar-placeholder");
        if (!navPlaceholder) return;
        try {
            const res = await fetch("../common-html-files/nav.html");
            const data = await res.text();
            navPlaceholder.innerHTML = data;

            // Shared index.html header behavior (scrolled frosted pill + mobile drawer)
            const header = document.getElementById('siteHeader');
            const toggle = document.getElementById('mobileMenuToggle');
            const drawer = document.getElementById('mobileDrawer');

            if (header) {
                const syncHeader = () => {
                    header.classList.toggle('is-scrolled', window.scrollY > 90);
                };
                window.addEventListener('scroll', syncHeader, { passive: true });
                syncHeader();
            }

            if (toggle && drawer) {
                const closeDrawer = () => {
                    drawer.hidden = true;
                    toggle.setAttribute('aria-expanded', 'false');
                    toggle.setAttribute('aria-label', 'Open menu');
                };

                toggle.addEventListener('click', () => {
                    const isOpen = !drawer.hidden;
                    if (isOpen) {
                        closeDrawer();
                    } else {
                        drawer.hidden = false;
                        toggle.setAttribute('aria-expanded', 'true');
                        toggle.setAttribute('aria-label', 'Close menu');
                    }
                });

                drawer.querySelectorAll('a').forEach((link) => {
                    link.addEventListener('click', closeDrawer);
                });

                document.addEventListener('click', (e) => {
                    if (!drawer.hidden && header && !header.contains(e.target)) {
                        closeDrawer();
                    }
                });

                document.addEventListener('keydown', (e) => {
                    if (e.key === 'Escape' && !drawer.hidden) {
                        closeDrawer();
                        toggle.focus();
                    }
                });
            }

            // Mega Menu Integration
            const initMegaMenu = () => {
                const categoryLinks = document.querySelectorAll('.mega-category-item, .menu-item-link');
                const categoryPills = document.querySelectorAll('.category-pill');
                const featuredGroups = document.querySelectorAll('.mega-posts-group, .featured-group');
                const globalHeroCard = document.getElementById('blog-hero-display');
                const globalHeroImage = document.getElementById('hero-image');
                const globalHeroTitle = document.getElementById('hero-title');
                const globalHeroExcerpt = document.getElementById('hero-excerpt');
                const globalHeroCategory = document.getElementById('hero-category');

                if (categoryLinks.length && featuredGroups.length) {
                    categoryLinks.forEach(link => {
                        link.addEventListener('mouseenter', function () {
                            if (window.innerWidth >= 992) switchCategory(this, categoryLinks);
                        });
                        link.addEventListener('click', function (e) {
                            if (window.innerWidth < 992) {
                                e.preventDefault();
                                switchCategory(this, categoryLinks);
                            }
                        });
                    });
                }

                if (categoryPills.length) {
                    categoryPills.forEach(pill => {
                        pill.addEventListener('click', function (e) {
                            e.preventDefault();
                            const cat = this.getAttribute('data-category');
                            const panel = this.closest('.blog-content-panel');
                            if (panel) {
                                const localPills = panel.querySelectorAll('.category-pill');
                                localPills.forEach(p => p.classList.remove('active'));
                                this.classList.add('active');
                                const localGroups = panel.querySelectorAll('.mega-posts-group');
                                localGroups.forEach(g => {
                                    g.classList.remove('active');
                                    g.style.display = 'none';
                                });
                                const target = panel.querySelector(`#featured-${cat}`);
                                if (target) {
                                    target.style.display = 'flex';
                                    setTimeout(() => target.classList.add('active'), 10);
                                    const firstItem = target.querySelector('.blog-list-item');
                                    if (firstItem) updateHeroPreview(firstItem);
                                }
                            }
                        });
                    });
                }

                const blogListItems = document.querySelectorAll('.blog-list-item');
                blogListItems.forEach(item => {
                    item.addEventListener('mouseenter', function () { updateHeroPreview(this); });
                });

                function updateHeroPreview(item) {
                    if (!item) return;
                    const megaLayout = item.closest('.blog-mega-layout');
                    const heroCard = (megaLayout ? megaLayout.querySelector('.preview-card-target') : null) || globalHeroCard;
                    const heroImage = (megaLayout ? megaLayout.querySelector('.preview-hero-image') : null) || globalHeroImage;
                    const heroTitle = (megaLayout ? megaLayout.querySelector('.preview-hero-title') : null) || globalHeroTitle;
                    const heroExcerpt = (megaLayout ? megaLayout.querySelector('.preview-hero-excerpt') : null) || globalHeroExcerpt;
                    const heroCategory = (megaLayout ? megaLayout.querySelector('.preview-hero-category') : null) || globalHeroCategory;

                    if (heroImage && item.dataset.img) heroImage.src = item.dataset.img;
                    if (heroTitle && item.dataset.title) heroTitle.textContent = item.dataset.title;
                    if (heroExcerpt && item.dataset.excerpt) heroExcerpt.textContent = item.dataset.excerpt;
                    if (heroCategory && item.dataset.category && item.dataset.icon) {
                        heroCategory.innerHTML = `<i class="${item.dataset.icon}"></i> ${item.dataset.category}`;
                    }
                    if (heroCard && item.href) heroCard.href = item.href;
                }

                function switchCategory(linkEl, links) {
                    const cat = linkEl.getAttribute('data-category');
                    links.forEach(cl => cl.classList.remove('active'));
                    linkEl.classList.add('active');
                    featuredGroups.forEach(g => {
                        g.classList.remove('active');
                        g.style.display = 'none';
                    });
                    const target = document.getElementById(`featured-${cat}`);
                    if (target) {
                        target.style.display = 'flex';
                        setTimeout(() => target.classList.add('active'), 10);
                        const firstItem = target.querySelector('.blog-list-item');
                        if (firstItem) updateHeroPreview(firstItem);
                    }
                }
            };
            initMegaMenu();

            // Mobile Mega Menu Toggle & Desktop Click-to-Lock
            const megaMenuParents = document.querySelectorAll('.has-mega-menu');
            megaMenuParents.forEach(parent => {
                const link = parent.querySelector('.nav-link');
                const menu = parent.querySelector('.mega-menu');
                if (link && menu) {
                    link.addEventListener('click', function (e) {
                        e.preventDefault();
                        if (window.innerWidth >= 992) {
                            parent.classList.toggle('locked');
                            menu.classList.toggle('locked');
                        } else {
                            menu.classList.toggle('active');
                        }
                        const isExpanded = menu.classList.contains('locked') || menu.classList.contains('active');
                        this.setAttribute('aria-expanded', isExpanded);
                    });
                }
            });

            document.addEventListener('click', (e) => {
                if (!e.target.closest('.has-mega-menu')) {
                    document.querySelectorAll('.has-mega-menu.locked, .mega-menu.locked').forEach(el => {
                        el.classList.remove('locked');
                    });
                }
            });

            const highlightActiveNavLink = () => {
                const currentPath = window.location.pathname;
                const navLinks = document.querySelectorAll('.nav-link');
                navLinks.forEach(link => {
                    const href = link.getAttribute('href');
                    if (!href) return;
                    const hrefFile = href.split('/').pop().split('?')[0];
                    const currentFile = currentPath.split('/').pop().split('?')[0];
                    if (hrefFile === currentFile || (currentFile === '' || currentFile === 'index.html') && (hrefFile === 'index.html' || href === '/')) {
                        link.classList.add('active');
                    }
                });
            };
            highlightActiveNavLink();
        } catch (err) {
            console.error("Error loading navbar:", err);
        }
    }

    // ── PRIORITY LOADING ORDER ──────────────────────────────────────────
    // 1. Preloader first  →  2. Navbar second  →  3. Everything else
    (async function () {
        // STEP 1: Load preloader (blocks everything until visible)
        await loadComponent('preloader-placeholder', '../common-html-files/preloader.html', initPreloader);

        // NOW reveal the page body — preloader is in place covering everything
        document.body.classList.add('page-ready');

        // STEP 2: Load navbar (appears right after preloader is injected)
        await loadNavbar();

        // STEP 3: Load all remaining sections in parallel (non-blocking)
        const remainingComponents = [
            ['blogs-co-placeholder', '../common-html-files/blogs.c.html', () => { if (window.initMoreBlogs) window.initMoreBlogs(); }]
        ];

        remainingComponents.forEach(([id, path, callback]) => loadComponent(id, path, callback));
    })();

    // Initialize static/built-in sliders
    initSkillsSlider();
    initCertificationsShowcase();
});

// Finalize preloader on window load
window.addEventListener('load', function () {
    isWindowLoaded = true;
    if (isPreloaderInjected) {
        const elapsedTime = Date.now() - preloaderStartTime;
        const remainingTime = Math.max(0, MIN_DISPLAY_TIME - elapsedTime);
        setTimeout(finalizePreloader, remainingTime);
    }
});

// Global fallback for forced visibility
setTimeout(() => {
    document.querySelectorAll('.project-card').forEach(card => {
        card.style.opacity = '1';
        card.style.visibility = 'visible';
    });
}, 3000);

// Safety timeout: Ensure the preloader disappears after 10 seconds regardless of load state
setTimeout(() => {
    const preloader = document.getElementById('preloader');
    if (preloader && preloader.style.display !== 'none' && !preloader.classList.contains('fade-out')) {
        console.warn('Preloader safety timeout triggered');
        finalizePreloader();
    }
    // Also ensure body is always visible after safety timeout
    document.body.classList.add('page-ready');
}, 10000);

// Delegate accordion click events (since content is dynamic)
document.addEventListener('click', function (e) {
    const accHeader = e.target.closest('.acc-header');
    if (accHeader) {
        const item = accHeader.parentElement;
        const container = item.parentElement;
        container.querySelectorAll('.acc-item').forEach(el => el.classList.remove('active'));
        item.classList.add('active');
    }
});

// Populate "More from The Design Log" 3-card grid matching index.html
window.initMoreBlogs = function () {
    const grid = document.getElementById('moreBlogsGrid');
    if (!grid) return;
    if (typeof blogPosts === 'undefined' || !Array.isArray(blogPosts)) {
        if (!window._moreBlogsRetryBound) {
            window._moreBlogsRetryBound = true;
            window.addEventListener('load', () => window.initMoreBlogs(), { once: true });
        }
        return;
    }

    const currentFile = window.location.pathname.split('/').pop().replace(/\.html$/i, '');
    const others = blogPosts
        .filter((p) => {
            const linkFile = String(p.linkReadMore || '').split('/').pop().replace(/\.html$/i, '');
            return linkFile && linkFile !== currentFile;
        })
        .sort((a, b) => (Date.parse(b.date) || 0) - (Date.parse(a.date) || 0) || b.id - a.id)
        .slice(0, 3);

    if (!others.length) return;

    const esc = (s) => String(s ?? '')
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#39;');

    const titleCase = (s) => s ? s.charAt(0).toUpperCase() + s.slice(1) : 'Article';

    grid.innerHTML = others.map((post) => {
        const cat = Array.isArray(post.category) ? post.category[0] : post.category;
        const rawHref = String(post.linkReadMore || '');
        const href = rawHref.includes('/blog/') ? `../${rawHref.slice(rawHref.indexOf('blog/'))}` : rawHref;
        const resolvedHref = href.startsWith('../blog/') ? href : `./${rawHref.split('/').pop()}`;
        return `
            <a class="article-link" href="${esc(resolvedHref)}">
                <article class="article-card">
                    <img class="card-media-img" src="${esc(post.image)}" width="600" height="400"
                        alt="${esc(post.title)}" loading="lazy" decoding="async" />
                    <span class="card-category-pill">${esc(titleCase(cat))}</span>
                    <div class="card-meta">${esc(post.date)} &bull; ${esc(post.readTime)}</div>
                    <h3 class="card-title">${esc(post.title)}</h3>
                    <p class="card-excerpt">${esc(post.excerpt)}</p>
                    <footer class="card-author">
                        <img src="${esc(post.author?.avatar || '../Images/logo/111.jpg')}" alt="" width="28" height="28" loading="lazy" decoding="async" />
                        <span>${esc(post.author?.name || 'Manav Tyagi')}</span>
                    </footer>
                </article>
            </a>
        `;
    }).join('');
};

// Load Footer (matches index.html rounded dark footer + honest newsletter notice)
fetch("../common-html-files/footer.html")
    .then(res => res.text())
    .then(data => {
        const placeholder = document.getElementById("footer-placeholder");
        if (!placeholder) return;
        placeholder.innerHTML = data;

        const yearElement = document.getElementById("year");
        if (yearElement) {
            yearElement.textContent = new Date().getFullYear();
        }

        const form = document.getElementById("newsletterForm");
        const input = document.getElementById("newsletterEmail");
        const feedback = document.getElementById("newsletterFeedback");
        if (form && input && feedback) {
            form.addEventListener("submit", (e) => {
                e.preventDefault();
                const email = input.value.trim();
                feedback.hidden = false;
                if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                    feedback.textContent = "Enter a valid email address";
                    input.focus();
                    return;
                }
                feedback.textContent =
                    "Newsletter signup is not connected to a mailing service yet. Write to contact@manavportfolio.in to stay updated.";
                form.reset();
            });
        }

        if (window.initRevealAnimations) window.initRevealAnimations();
    });

// Simple script for adding reading time functionality
document.addEventListener('DOMContentLoaded', function () {
    // Calculate reading time based on word count
    const content = document.querySelector('.blog-content');
    if (content) {
        const words = content.innerText.split(' ').length;
        const readingTime = Math.ceil(words / 200); // Average reading speed

        // Update reading time in the header if needed
        const readingTimeElement = document.querySelector('.blog-date');
        if (readingTimeElement) {
            const currentText = readingTimeElement.textContent;
            readingTimeElement.textContent = currentText.replace('8 min read', `${readingTime} min read`);
        }

        // Dynamically create and inject progress bar
        const progressContainer = document.createElement('div');
        progressContainer.className = 'reading-progress-container';
        const progressBar = document.createElement('div');
        progressBar.className = 'reading-progress-bar';
        progressContainer.appendChild(progressBar);
        document.body.prepend(progressContainer);

        // Update progress bar width on scroll
        window.addEventListener('scroll', () => {
            const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
            if (totalHeight > 0) {
                const scrolled = (window.scrollY / totalHeight) * 100;
                progressBar.style.width = `${scrolled}%`;
            }
        }, { passive: true });
    }

    // Add smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});

/**
 * Mobile Blog-Content Card Sliders
 * Adds dot indicators + auto-slide to:
 *  - .comparison-grid  (horizontal snap-scroll cards)
 *  - .pro-list         (horizontal snap-scroll li cards)
 * Only activates on mobile (≤ 640 px).
 */
(function () {
    const MOBILE_BP = 640;
    const AUTO_INTERVAL = 3200;   // ms between auto slides
    const RESUME_DELAY = 2200;   // ms after touch to resume auto-slide

    function isMobile() { return window.innerWidth <= MOBILE_BP; }

    /* ── Helpers ── */
    function getSlides(track) {
        return Array.from(track.children).filter(el =>
            getComputedStyle(el).display !== 'none'
        );
    }

    function getNearestIdx(track, slides) {
        const center = track.scrollLeft + track.offsetWidth / 2;
        let best = Infinity, idx = 0;
        slides.forEach((s, i) => {
            const d = Math.abs((s.offsetLeft + s.offsetWidth / 2) - center);
            if (d < best) { best = d; idx = i; }
        });
        return idx;
    }

    function scrollToSlide(track, slide) {
        const offset =
            track.scrollLeft +
            (slide.getBoundingClientRect().left - track.getBoundingClientRect().left) -
            (track.offsetWidth / 2) + (slide.offsetWidth / 2);
        track.scrollTo({ left: offset, behavior: 'smooth' });
    }

    /* ── Dots ── */
    function buildDots(track, slides, dotsClass, dotClass) {
        // Remove old dots if any
        const old = track.parentNode.querySelector('.' + dotsClass);
        if (old) old.remove();

        if (slides.length <= 1) return null;

        const wrap = document.createElement('div');
        wrap.className = dotsClass;

        slides.forEach((slide, i) => {
            const btn = document.createElement('button');
            btn.className = dotClass + (i === 0 ? ' active' : '');
            btn.setAttribute('aria-label', 'Go to item ' + (i + 1));
            btn.addEventListener('click', () => {
                scrollToSlide(track, slide);
                setActiveDot(wrap, dotClass, i);
                track._userInteracting = true;
                clearTimeout(track._resumeTimer);
                track._resumeTimer = setTimeout(() => { track._userInteracting = false; }, RESUME_DELAY);
            });
            wrap.appendChild(btn);
        });

        track.parentNode.insertBefore(wrap, track.nextSibling);
        return wrap;
    }

    function setActiveDot(wrap, dotClass, idx) {
        if (!wrap) return;
        wrap.querySelectorAll('.' + dotClass).forEach((d, i) =>
            d.classList.toggle('active', i === idx)
        );
    }

    /* ── Init one slider track ── */
    function initTrack(track, dotsClass, dotClass) {
        if (!isMobile()) return;

        const slides = getSlides(track);
        const dotsWrap = buildDots(track, slides, dotsClass, dotClass);

        // Sync dots on scroll
        track.addEventListener('scroll', () => {
            if (!isMobile()) return;
            setActiveDot(dotsWrap, dotClass, getNearestIdx(track, getSlides(track)));
        }, { passive: true });

        // Pause on touch
        track.addEventListener('touchstart', () => {
            track._userInteracting = true;
            clearTimeout(track._resumeTimer);
        }, { passive: true });

        track.addEventListener('touchend', () => {
            track._resumeTimer = setTimeout(() => { track._userInteracting = false; }, RESUME_DELAY);
        }, { passive: true });

        // Auto-slide
        let timer = setInterval(() => {
            if (!isMobile() || track._userInteracting) return;
            const visible = getSlides(track);
            if (visible.length < 2) return;
            const cur = getNearestIdx(track, visible);
            const next = (cur + 1) % visible.length;
            scrollToSlide(track, visible[next]);
            setActiveDot(dotsWrap, dotClass, next);
        }, AUTO_INTERVAL);

        // Destroy on resize back to desktop
        window.addEventListener('resize', () => {
            if (!isMobile()) {
                clearInterval(timer);
                const d = track.parentNode.querySelector('.' + dotsClass);
                if (d) d.remove();
            }
        });
    }

    /* ── Swipe hint label ── */
    function injectSwipeHint(track) {
        const existing = track.parentNode.querySelector('.mobile-swipe-hint');
        if (existing) return;
        const hint = document.createElement('p');
        hint.className = 'mobile-swipe-hint';
        hint.innerHTML = '<i class="fas fa-hand-point-right"></i> Swipe to explore';
        track.parentNode.insertBefore(hint, track);
    }

    /* ── Table scroll-end fade ── */
    function initTableFade(wrapper) {
        const onScroll = () => {
            const atEnd = wrapper.scrollLeft + wrapper.clientWidth >= wrapper.scrollWidth - 10;
            wrapper.classList.toggle('scrolled-end', atEnd);
        };
        wrapper.addEventListener('scroll', onScroll, { passive: true });
        onScroll(); // run once on init
    }

    /* ── Boot on DOMContentLoaded ── */
    document.addEventListener('DOMContentLoaded', () => {
        if (!isMobile()) return;

        // Only run on blog-content pages
        if (!document.querySelector('.blog-content')) return;

        // Comparison grids
        document.querySelectorAll('.comparison-grid').forEach(grid => {
            injectSwipeHint(grid);
            initTrack(grid, 'blog-card-slider-dots', 'blog-card-slider-dot');
        });

        // Pro-lists
        document.querySelectorAll('.pro-list').forEach(list => {
            injectSwipeHint(list);
            initTrack(list, 'blog-card-slider-dots', 'blog-card-slider-dot');
        });

        // Tables — scroll-end fade only
        document.querySelectorAll('.premium-table-wrapper').forEach(wrapper => {
            initTableFade(wrapper);
        });
    });
})();

/* Scroll-driven hero fade fallback for browsers without native animation-timeline */
(() => {
    'use strict';
    const HERO_SCROLL_DISTANCE = 420;

    function initBlogHeroScrollFallback() {
        const hero = document.getElementById('heroStage');
        if (!hero) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        if (typeof CSS !== 'undefined' && CSS.supports && CSS.supports('(animation-timeline: scroll()) and (animation-range: 0% 100%)')) return;

        let rafId = 0;
        const update = () => {
            rafId = 0;
            const progress = Math.min(1, Math.max(0, window.scrollY / HERO_SCROLL_DISTANCE));
            hero.style.setProperty('--hero-p', progress.toFixed(4));
        };

        window.addEventListener('scroll', () => {
            if (!rafId) rafId = requestAnimationFrame(update);
        }, { passive: true });
        update();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initBlogHeroScrollFallback);
    } else {
        initBlogHeroScrollFallback();
    }
})();


