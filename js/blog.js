/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/**
 * blog.js — Blog Module
 * Handles: blog data, blog grid, filters, sidebar, ticker, more-blogs
 */

// Blog data
const blogPosts = [
    {
        id: 1,
        title: "The Future of UI/UX Designers in 2025",
        excerpt: "The landscape of UI/UX design is evolving at an unprecedented pace. As we approach 2025, designers face both exciting opportunities and significant challenges. ",
        category: "design",
        date: "Sep 29, 2025",
        readTime: "3 min read",
        image: "./Images/blog-banner-img/blogs-banner/blog-1.png",
        author: {
            name: "Manav Tyagi",
            avatar: "./Images/logo/111.jpg"
        },
        linkReadMore: "./blog/1st-blog.html",
    },
    {
        id: 2,
        title: "Color Theory for Digital Designers",
        excerpt: "Master the science and art of color to create visually stunning, accessible, and conversion-focused digital experiences that resonate with your audience.",
        category: "design",
        date: "Oct 02, 2025",
        readTime: "10 min read",
        image: "./Images/blog-banner-img/blogs-banner/blog-2.png",
        author: {
            name: "Manav Tyagi",
            avatar: "./Images/logo/111.jpg"
        },
        linkReadMore: "./blog/2nd-blog.html",
    },
    {
        id: 3,
        title: "The Psychology Behind Great UX — Why Users Feel Before They Think",
        excerpt: "Discover how emotion, cognition, and subconscious design principles shape user experiences — and why feelings drive digital success more than logic.",
        category: ["design", "technology"],
        date: "Nov 08, 2025",
        readTime: "10 min read",
        image: "./Images/blog-banner-img/blogs-banner/blog-3.png",
        author: {
            name: "Manav Tyagi",
            avatar: "./Images/logo/111.jpg"
        },
        linkReadMore: "./blog/3rd-blog.html",
    },
    {
        id: 4,
        title: "Google Antigravity — The Agent-First IDE That Reimagines Development",
        excerpt: "Discover how Google Antigravity — The Agent-First IDE That Reimagines Development.",
        category: "development",
        date: "Nov 20, 2025",
        readTime: "8 min read",
        image: "./Images/blog-banner-img/blogs-banner/blog-4.png",
        author: {
            name: "Manav Tyagi",
            avatar: "./Images/logo/111.jpg"
        },
        linkReadMore: "./blog/4th-blog.html",
    },
    {
        id: 5,
        title: "Meet Google Pomeli — The AI Engine That Designs Your Social Media Automatically",
        excerpt: "Google Pomeli is a next-generation AI tool built to create complete social-media content automatically.",
        category: "development",
        date: "Nov 28, 2025",
        readTime: "8 min read",
        image: "./Images/blog-banner-img/blogs-banner/blog-5.png",
        author: {
            name: "Manav Tyagi",
            avatar: "./Images/logo/111.jpg"
        },
        linkReadMore: "./blog/5th-blog.html",
    },
    {
        id: 6,
        title: "How to Build a Portfolio Website as a UI/UX Designer (Step-by-Step Guide)",
        excerpt: "Your portfolio website is more than a gallery of screens — it’s a product you design for recruiters and clients.",
        category: "tutorials",
        date: "Dec 10, 2025",
        readTime: "9 min read",
        image: "./Images/blog-banner-img/blogs-banner/blog-6.png",
        author: {
            name: "Manav Tyagi",
            avatar: "./Images/logo/111.jpg"
        },
        linkReadMore: "./blog/6th-blog.html",
    },
    {
        id: 7,
        title: "Why AI Can’t Replace Designers — But Is Changing Design Forever",
        excerpt: "AI is reshaping design workflows at unprecedented speed. This article explores what AI can automate, what still requires human insight, and how modern designers must evolve in the AI era.",
        category: "design",
        date: "Dec 18, 2025",
        readTime: "8 min read",
        image: "./Images/blog-banner-img/blogs-banner/blog-7.png",
        author: {
            name: "Manav Tyagi",
            avatar: "./Images/logo/111.jpg"
        },
        linkReadMore: "./blog/7th-blog.html",
    },
    {
        id: 8,
        title: "Designing Systems, Not Screens: The Tech Behind Good UX",
        excerpt: "Why great user experiences are built on logic, data, and constraints — not just visuals.",
        category: ["design", "technology"],
        date: "Dec 23, 2025",
        readTime: "8 min read",
        image: "./Images/blog-banner-img/blogs-banner/blog-8.png",
        author: {
            name: "Manav Tyagi",
            avatar: "./Images/logo/111.jpg"
        },
        linkReadMore: "./blog/8th-blog.html",
    },
    {
        id: 9,
        title: "What 2025 Taught Me as a UI/UX Designer (And How I’m Designing Smarter in 2026)",
        excerpt: "A year of real projects, honest feedback, and practical lessons that reshaped how I think about clarity, trust, and human-centered design.",
        category: ["design", "technology"],
        date: "Dec 30, 2025",
        readTime: "8 min read",
        image: "./Images/blog-banner-img/blogs-banner/blog-9.png",
        author: {
            name: "Manav Tyagi",
            avatar: "./Images/logo/111.jpg"
        },
        linkReadMore: "./blog/9th-blog.html",
    },
    {
        id: 10,
        title: "Liquid Glassmorphism: The Aesthetic Trend of 2026",
        excerpt: "Explore the revolutionary design trend that uses dynamic, fluid-refractive layers to make digital elements feel like they are floating in your physical room.",
        category: ["design", "development"],
        date: "Jan 04, 2026",
        readTime: "10 min read",
        image: "./Images/blog-banner-img/blogs-banner/blog-10.png",
        author: {
            name: "Manav Tyagi",
            avatar: "./Images/logo/111.jpg"
        },
        linkReadMore: "./blog/10th-blog.html"
    },
    {
        id: 11,
        title: "Designing Products People Depend On",
        excerpt: "What glassmorphism taught me about beauty, why a mega menu taught me about trust, and how Antigravity helped me turn UI into a real product system.",
        category: ["design", "development", "tutorials"],
        date: "Jan 11, 2026",
        readTime: "10 min read",
        image: "./Images/blog-banner-img/blogs-banner/blog-11.png",
        author: {
            name: "Manav Tyagi",
            avatar: "./Images/logo/111.jpg"
        },
        linkReadMore: "./blog/11th-blog.html"
    },
    {
        id: 12,
        title: "Inside Apple Creator Studio: Where Creativity Meets Technology",
        excerpt: "A deep dive into the intersection of psychology and design to build products that users trust and rely on daily.",
        category: ["design", "development", "tutorials", "technology"],
        date: "Jan 17, 2026",
        readTime: "10 min read",
        image: "./Images/blog-banner-img/blogs-banner/blog-12.png",
        author: {
            name: "Manav Tyagi",
            avatar: "./Images/logo/111.jpg"
        },
        linkReadMore: "./blog/12th-blog.html"
    },
    {
        id: 13,
        title: "Apple-Style Minimalism vs AI-Driven Maximalism",
        excerpt: "The clash of two design titans: simple vs complex, quiet vs loud. Which one will define the next era of digital experience?",
        category: ["design", "technology", "trends"],
        date: "Jan 24, 2026",
        readTime: "8 min read",
        image: "./Images/blog-banner-img/blogs-banner/blog-13.png",
        author: {
            name: "Manav Tyagi",
            avatar: "./Images/logo/111.jpg"
        },
        linkReadMore: "./blog/13th-blog.html"
    },
    {
        id: 14,
        title: "Bootstrap vs Tailwind vs Custom CSS — What Designers Should Choose in 2026",
        excerpt: "A comprehensive comparison of Bootstrap, Tailwind CSS, and custom CSS approaches. Learn which CSS strategy best fits your project needs, team expertise, and design philosophy.",
        category: ["development", "design", "tutorials"],
        date: "Feb 05, 2026",
        readTime: "12 min read",
        image: "./Images/blog-banner-img/blogs-banner/blog-14.png",
        author: {
            name: "Manav Tyagi",
            avatar: "./Images/logo/111.jpg"
        },
        linkReadMore: "./blog/14th-blog.html"
    },
    {
        id: 15,
        title: "Claude Opus 4.6 — Anthropic's Most Advanced AI Model Redefines Intelligence",
        excerpt: "An in-depth exploration of Claude Opus 4.6, Anthropic's groundbreaking AI model. Discover its unprecedented capabilities, extended thinking mode, agentic features, and how it's reshaping the future of artificial intelligence.",
        category: ["technology", "development"],
        date: "Feb 07, 2026",
        readTime: "14 min read",
        image: "./Images/blog-banner-img/blogs-banner/blog-15.png",
        author: {
            name: "Manav Tyagi",
            avatar: "./Images/logo/111.jpg"
        },
        linkReadMore: "./blog/15th-blog.html"
    },
    {
        id: 16,
        title: "Wireframing Reimagined: The Nano Banana Pro Revolution",
        excerpt: "Discover Nano Banana Pro, the revolutionary wireframing tool transforming UI/UX design. Explore its AI-driven features, lightning-fast performance, and unique collaborative workflow.",
        category: ["design", "technology", "tools"],
        date: "Feb 12, 2026",
        readTime: "10 min read",
        image: "./Images/blog-banner-img/blogs-banner/blog-16.png",
        author: {
            name: "Manav Tyagi",
            avatar: "./Images/logo/111.jpg"
        },
        linkReadMore: "./blog/16th-blog.html"
    },
    {
        id: 17,
        title: "Building a Design System from Scratch — A Complete Guide",
        excerpt: "Learn how to build a design system from scratch. This in-depth guide covers tokens, components, documentation, governance, and real-world lessons from a UI/UX designer's perspective.",
        category: ["design", "tutorials", "development"],
        date: "Feb 18, 2026",
        readTime: "14 min read",
        image: "./Images/blog-banner-img/blogs-banner/blog-17.png",
        author: {
            name: "Manav Tyagi",
            avatar: "./Images/logo/111.jpg"
        },
        linkReadMore: "./blog/17th-blog.html"
    },
    {
        id: 18,
        title: "Design in the Age of Autonomy: AI & Spatial UX in 2026",
        excerpt: "Explore how Generative AI and Spatial Computing are revolutionizing UI/UX design in 2026. From agentic interfaces to tactile maximalism, learn the future of design.",
        category: ["technology", "design", "trends"],
        date: "Feb 26, 2026",
        readTime: "12 min read",
        image: "./Images/blog-banner-img/blogs-banner/blog-18.png",
        author: {
            name: "Manav Tyagi",
            avatar: "./Images/logo/111.jpg"
        },
        linkReadMore: "./blog/18th-blog.html"
    },
    {
        id: 19,
        title: "Designing Apps & Websites Using Stitch",
        excerpt: "A comprehensive guide on designing stunning apps and websites using Stitch — the AI-powered design tool redefining creative workflows for modern designers.",
        category: ["design", "tools", "technology"],
        date: "Mar 10, 2026",
        readTime: "12 min read",
        image: "./Images/blog-banner-img/blogs-banner/blog-19.png",
        author: {
            name: "Manav Tyagi",
            avatar: "./Images/logo/111.jpg"
        },
        linkReadMore: "./blog/19th-blog.html"
    },
    {
        id: 20,
        title: "Anthropic Cloud AI: Revolutionizing Enterprise Deployment",
        excerpt: "A deep dive into Anthropic Cloud AI — exploring its architecture, API structure, and how it's redefining enterprise AI deployment and agentic workflows.",
        category: ["technology", "development", "tools"],
        date: "Mar 15, 2026",
        readTime: "14 min read",
        image: "./Images/blog-banner-img/blogs-banner/blog-20.png",
        author: {
            name: "Manav Tyagi",
            avatar: "./Images/logo/111.jpg"
        },
        linkReadMore: "./blog/20th-blog.html"
    },
    {
        id: 21,
        title: "Google Stitch 2.0 — Designing More Effective & Immersive App Screens",
        excerpt: "A personal deep-dive into Google Stitch 2.0 — how its upgraded AI, multi-screen context memory, and immersive layout generation have transformed the way I design app screens.",
        category: ["design", "tools", "technology"],
        date: "Mar 22, 2026",
        readTime: "12 min read",
        image: "./Images/blog-banner-img/blogs-banner/blog-21.png",
        author: {
            name: "Manav Tyagi",
            avatar: "./Images/logo/111.jpg"
        },
        linkReadMore: "./blog/21st-blog.html"
    },
    {
        id: 22,
        title: "Google Stitch 2.0: A Designer's Honest Take After Weeks of Real Use",
        excerpt: "After 2–4 weeks of using Stitch 2.0 on real UI/UX projects, here's my genuine, unfiltered perspective — what it gets right, where it still needs you, and why human design thinking will always be at the core.",
        category: ["design", "tools", "technology"],
        date: "Apr 04, 2026",
        readTime: "10 min read",
        image: "./Images/blog-banner-img/blogs-banner/blog-22.png",
        author: {
            name: "Manav Tyagi",
            avatar: "./Images/logo/111.jpg"
        },
        linkReadMore: "./blog/22nd-blog.html"
    },
    {
        id: 23,
        title: "Agentic UX: Designing for AI Agents That Act on Your Users' Behalf",
        excerpt: "AI agents are beginning to navigate real interfaces — clicking, filling forms, completing tasks — on behalf of actual users. From what I've been reading, this changes everything about how we think about design. Here's a deep dive into the Agentic UX paradigm shift.",
        category: ["design", "technology"],
        date: "Apr 10, 2026",
        readTime: "9 min read",
        image: "./Images/blog-banner-img/blogs-banner/blog-23.png",
        author: {
            name: "Manav Tyagi",
            avatar: "./Images/logo/111.jpg"
        },
        linkReadMore: "./blog/23rd-blog.html"
    },
    {
        id: 24,
        title: "Claude Design: Anthropic's AI-Powered Design Tool — A Designer's Research Notes",
        excerpt: "On April 17, 2026, Anthropic launched Claude Design — an AI-native prototyping workspace. I haven't used it yet (it's in premium beta), but after days of research, here's everything I've found and what it means for designers.",
        category: ["design", "technology", "tools"],
        date: "Apr 19, 2026",
        readTime: "11 min read",
        image: "./Images/blog-banner-img/blogs-banner/blog-24.png",
        author: {
            name: "Manav Tyagi",
            avatar: "./Images/logo/111.jpg"
        },
        linkReadMore: "./blog/24th-blog.html"
    },
    {
        id: 25,
        title: "The Rise of Vibe Coding: A Designer's Take",
        excerpt: "Vibe coding — building software by describing what you want to an AI — is reshaping how products get built. As a designer, I have a lot of thoughts about what this means for creativity, quality, and our collective future.",
        category: ["design", "development", "technology"],
        date: "Jun 02, 2026",
        readTime: "10 min read",
        image: "./Images/blog-banner-img/blogs-banner/blog-25.png",
        author: {
            name: "Manav Tyagi",
            avatar: "./Images/logo/111.jpg"
        },
        linkReadMore: "./blog/25th-blog.html"
    },

];

// Resolve ./ paths relative to the repo root regardless of whether blog.js
// is loaded from index.html (/, /blogs/) or a nested page (/blog/..., /blogs/blog/...).
(function resolveBlogAssetBase() {
    if (typeof document === 'undefined') return;
    const scriptSrc = document.currentScript && document.currentScript.src;
    if (!scriptSrc) return;
    const rootUrl = new URL('../', scriptSrc).href;
    blogPosts.forEach((p) => {
        if (p.image && p.image.startsWith('./')) {
            p.image = new URL(p.image, rootUrl).href;
        }
        if (p.author && p.author.avatar && p.author.avatar.startsWith('./')) {
            p.author.avatar = new URL(p.author.avatar, rootUrl).href;
        }
        if (p.linkReadMore && p.linkReadMore.startsWith('./')) {
            p.linkReadMore = new URL(p.linkReadMore, rootUrl).href;
        }
    });
})();

// Initial state
let currentFilter = 'all';
let searchQuery = '';
let visiblePosts = 999;

/**
 * Initializes the blog grid functionality
 */
function initBlogGrid() {
    const grid = document.getElementById('blogGrid');
    const filters = document.querySelectorAll('.filter-btn');

    if (!grid) return;

    // Calculate category counts dynamically
    const counts = { all: blogPosts.length };
    blogPosts.forEach(p => {
        const cats = Array.isArray(p.category) ? p.category : [p.category];
        cats.forEach(c => {
            counts[c] = (counts[c] || 0) + 1;
        });
    });

    // Update filter buttons text to append counts
    filters.forEach(btn => {
        const filter = btn.dataset.filter;
        if (filter) {
            const count = counts[filter] || 0;
            const originalText = btn.textContent.replace(/\s*\(\d+\)/g, ''); // Remove existing count if any
            btn.textContent = `${originalText} (${count})`;
        }
    });

    // Attach listeners to filters
    filters.forEach(btn => {
        btn.addEventListener('click', (e) => {
            handleFilterClick(e);
            // Sync sidebar if necessary (optional)
        });
    });

    // Initial Render
    renderBlogPosts();
}

// Call init on DOMContentLoaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        initBlogGrid();
        initHeadlinesTicker();
        initMissedPosts();
        initBlogSidebar(); // Initialize sidebar manually
    });
} else {
    initBlogGrid();
    initHeadlinesTicker();
    initMissedPosts();
    initBlogSidebar();
}

/**
 * Enhanced initBlogSidebar to link with main grid
 */
function initBlogSidebar() {
    const searchForm = document.getElementById('blogSearchForm');
    const searchInput = document.getElementById('blogSearchInput');
    const recentPostsList = document.getElementById('recent-posts-list');
    const categoriesList = document.getElementById('blog-categories-list');
    const archivesList = document.getElementById('blog-archives-list');

    if (typeof blogPosts === 'undefined') return;

    // Render Recent Posts
    if (recentPostsList) {
        const recent = blogPosts.slice(-5).reverse();
        recentPostsList.innerHTML = recent.map(post => `
            <li><a href="${post.linkReadMore}">${post.title}</a></li>
        `).join('');
    }

    // Render Categories
    if (categoriesList) {
        const counts = {};
        blogPosts.forEach(p => {
            const cats = Array.isArray(p.category) ? p.category : [p.category];
            cats.forEach(c => counts[c] = (counts[c] || 0) + 1);
        });
        categoriesList.innerHTML = Object.keys(counts).map(cat => `
            <li><a href="#" class="sidebar-filter" data-filter="${cat}">${cat.charAt(0).toUpperCase() + cat.slice(1)} <span>(${counts[cat]})</span></a></li>
        `).join('');

        categoriesList.querySelectorAll('.sidebar-filter').forEach(a => {
            a.addEventListener('click', (e) => {
                e.preventDefault();
                const filter = a.dataset.filter;
                currentFilter = filter;

                // Sync main filter bar buttons
                const mainFilters = document.querySelectorAll('.blog-filter-bar .filter-btn');
                mainFilters.forEach(btn => {
                    if (btn.dataset.filter === filter) btn.classList.add('active');
                    else btn.classList.remove('active');
                });

                renderBlogPosts();

                const grid = document.getElementById('blogGrid');
                if (grid) {
                    window.scrollTo({ top: grid.offsetTop - 150, behavior: 'smooth' });
                }
            });
        });
    }

    // Render Archives (Simplified)
    if (archivesList) {
        const months = ["January 2026", "December 2025", "November 2025", "October 2025", "September 2025"];
        archivesList.innerHTML = months.map(m => `
            <li><a href="#">${m}</a></li>
        `).join('');
    }

    // Search Logic
    if (searchForm && searchInput) {
        searchForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const grid = document.getElementById('blogGrid');
            if (grid) {
                window.scrollTo({ top: grid.offsetTop - 150, behavior: 'smooth' });
            }
        });

        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value.toLowerCase().trim();
            renderBlogPosts();
        });
    }
}

/**
 * Headlines Ticker Logic
 */
function initHeadlinesTicker() {
    const ticker = document.getElementById('headlinesTicker');
    if (!ticker || !blogPosts.length) return;

    // Put last 5 posts in ticker
    const latest = blogPosts.slice(-5).reverse();
    const tickerHtml = latest.map(post => `
        <span class="ticker-item">
            <a href="${post.linkReadMore}">${post.title}</a>
            <span class="ticker-date">${post.date}</span>
        </span>
    `).join(' <span class="ticker-separator"> | </span> ');

    ticker.innerHTML = `<div class="ticker-track">${tickerHtml} &nbsp;&nbsp;&nbsp; ${tickerHtml}</div>`;

    // Ticker Pause/Resume Logic
    const pauseBtn = document.getElementById('tickerPause');
    if (pauseBtn) {
        const track = ticker.querySelector('.ticker-track');
        let isPaused = false;
        pauseBtn.addEventListener('click', () => {
            isPaused = !isPaused;
            if (isPaused) {
                track.style.animationPlayState = 'paused';
                pauseBtn.innerHTML = '<i class="fas fa-play"></i>';
            } else {
                track.style.animationPlayState = 'running';
                pauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
            }
        });
    }
}

function initMissedPosts() {
    const grid = document.getElementById('missedPostsGrid');
    if (!grid || !blogPosts.length) return;

    // Take 5 random posts
    const shuffled = [...blogPosts].sort(() => 0.5 - Math.random());
    let selected = shuffled.slice(0, 5);

    // Duplicate for Seamless Loop (Originals + Clones)
    selected = [...selected, ...selected];

    // Generate Slides
    const slidesHtml = selected.map((post, index) => {
        const categories = Array.isArray(post.category) ? post.category : [post.category];
        const mainCategory = categories[0] || 'Article';

        return `
        <div class="spotlight-slide">
            <div class="spotlight-content">
                <span class="spotlight-badge"><i class="fas fa-bolt"></i> ${mainCategory}</span>
                <h2 class="spotlight-title">${post.title}</h2>
                <p class="spotlight-desc">${post.excerpt}</p>
                
                <div class="spotlight-tags">
                   <span class="s-tag">${post.date}</span>
                   <span class="s-tag">${post.readTime}</span>
                   <span class="s-tag">Featured</span>
                </div>

                <div class="spotlight-actions">
                    <a href="${post.linkReadMore}" class="spotlight-btn-primary">
                        Read Story <i class="fas fa-external-link-alt"></i>
                    </a>
                    <div class="spotlight-nav">
                        <button class="s-nav-btn prev-btn"><i class="fas fa-arrow-left"></i></button>
                        <button class="s-nav-btn next-btn"><i class="fas fa-arrow-right"></i></button>
                    </div>
                </div>
            </div>
            <div class="spotlight-image-wrapper">
                 <img src="${post.image}" alt="${post.title}" loading="lazy">
            </div>
        </div>
    `}).join('');

    // Inject content. We change the class to trigger new styles if needed, 
    // or we just style .discovery-grid as the slider track.
    grid.className = 'spotlight-slider-track';
    grid.innerHTML = slidesHtml;

    // SCROLL LOGIC & SEAMLESS AUTO PLAY
    setTimeout(() => {
        const track = document.querySelector('.spotlight-slider-track');
        const prevBtns = document.querySelectorAll('.prev-btn');
        const nextBtns = document.querySelectorAll('.next-btn');

        if (track) {
            // Get all slides (originals + duplicates)
            let slides = track.querySelectorAll('.spotlight-slide');
            const originalCount = 5; // We know we fetched 5 originally
            // Note: We need to have duplicates in HTML to make this work seamlessly.
            // Since we replaced HTML above inside initMissedPosts, we should double the data there effectively.

            // Helper to get card width + gap
            const getSlideMetrics = () => {
                const slide = slides[0];
                return {
                    width: slide.offsetWidth,
                    gap: 40, // CSS gap
                    fullWidth: slide.offsetWidth + 40
                };
            };

            // Scroll to specific index
            const scrollToIndex = (index, smooth = true) => {
                const { fullWidth } = getSlideMetrics();
                // We center the slide if possible, or usually just left align in this logic
                // But since CSS has padding-left: 40px and scroll-snap, left: 0 is fine for 1st slide?
                // Actually, due to center-snap, we rely on the snap points.
                // Best to scroll to roughly the right pixel and let snap handle, OR exact pixel.
                // Exact pixel for 85% width + center snap:
                // Snap aligns center of slide to center of container.
                // We should probably rely on scrollLeft = index * fullWidth.
                track.scrollTo({
                    left: index * fullWidth,
                    behavior: smooth ? 'smooth' : 'instant'
                });
            };

            const scrollNext = () => {
                const { fullWidth } = getSlideMetrics();
                const currentScroll = track.scrollLeft;
                const currentIndex = Math.round(currentScroll / fullWidth);

                // SEAMLESS LOOP CHECK
                // If we are at the end of the first set (originalCount - 1)
                // We want to scroll to originalCount (start of duplicates) - this is fine, smooth.
                // But if we are DEEP in duplicates and run out, we rewind.
                // Better Strategy:
                // If we are currently at a duplicate (index >= originalCount),
                // Instantly jump back to the original index, THEN scroll next.

                if (currentIndex >= originalCount) {
                    // We are in clone territory.
                    // 1. Jump back to equivalent original slide INSTANTLY
                    const originalIndex = currentIndex % originalCount; // e.g. 5 -> 0
                    scrollToIndex(originalIndex, false); // Instant jump

                    // 2. Short timeout to allow jump to render, then smooth scroll to next
                    setTimeout(() => {
                        scrollToIndex(originalIndex + 1, true);
                    }, 50);
                } else {
                    // Normal Scroll
                    scrollToIndex(currentIndex + 1, true);
                }
            };

            const scrollPrev = () => {
                const { fullWidth } = getSlideMetrics();
                const currentScroll = track.scrollLeft;
                const currentIndex = Math.round(currentScroll / fullWidth);

                if (currentIndex <= 0) {
                    // If at start, jump to end of originals (start of clones) instant
                    scrollToIndex(originalCount, false);
                    setTimeout(() => {
                        scrollToIndex(originalCount - 1, true);
                    }, 50);
                } else {
                    scrollToIndex(currentIndex - 1, true);
                }
            };

            // Button Listeners
            prevBtns.forEach(btn => btn.addEventListener('click', (e) => {
                e.stopPropagation();
                scrollPrev();
                resetAutoSlide();
            }));

            nextBtns.forEach(btn => btn.addEventListener('click', (e) => {
                e.stopPropagation();
                scrollNext();
                resetAutoSlide();
            }));

            // AUTO PLAY LOGIC
            let autoInterval;
            const startAutoSlide = () => {
                stopAutoSlide();
                autoInterval = setInterval(scrollNext, 3500); // 3.5s for smoother feel
            };

            const stopAutoSlide = () => {
                if (autoInterval) clearInterval(autoInterval);
            };

            const resetAutoSlide = () => {
                stopAutoSlide();
                setTimeout(startAutoSlide, 8000);
            };

            // Pause on interaction
            track.addEventListener('mouseenter', stopAutoSlide);
            track.addEventListener('mouseleave', startAutoSlide);
            track.addEventListener('touchstart', stopAutoSlide);
            track.addEventListener('touchend', () => setTimeout(startAutoSlide, 4000));

            // Start
            startAutoSlide();
        }
    }, 500);
}

/**
 * Generate Blog Card HTML (Main Grid)
 * Uses Unified Card Design
 */
function generateBlogCard(post, cardIndex) {
    const categories = Array.isArray(post.category) ? post.category : [post.category];
    const mainCategory = categories[0].toUpperCase();

    return `
        <article class="unified-blog-card reveal-up" onclick="window.location.href='${post.linkReadMore}'">
            <div class="card-image-box">
                <span class="card-category-badge">${mainCategory}</span>
                <img src="${post.image}" alt="${post.title}" loading="lazy">
                <div class="card-image-overlay"></div>
            </div>
            <div class="card-text-box">
                <h3 class="card-main-title">${post.title}</h3>
                <p class="card-short-desc">${post.excerpt}</p>
                <div class="card-meta-footer">
                    <img src="${post.author.avatar}" alt="${post.author.name}" class="meta-avatar">
                    <div class="meta-info">
                        <span class="meta-author">By ${post.author.name}</span>
                        <span class="meta-date">${post.date} • ${post.readTime}</span>
                    </div>
                </div>
            </div>
        </article>
    `;
}

// Function to render blog posts
function renderBlogPosts() {
    const grid = document.getElementById('blogGrid');
    if (!grid) return;

    // Show loader
    const loader = document.getElementById('blog-loader');
    if (loader) loader.style.display = 'flex';
    grid.style.opacity = '0.5';

    setTimeout(() => {
        grid.innerHTML = '';

        let filteredPosts = currentFilter === 'all'
            ? blogPosts
            : blogPosts.filter(post => {
                const cats = Array.isArray(post.category) ? post.category : [post.category];
                return cats.includes(currentFilter);
            });

        if (searchQuery) {
            filteredPosts = filteredPosts.filter(post => {
                const titleMatch = post.title.toLowerCase().includes(searchQuery);
                const excerptMatch = post.excerpt.toLowerCase().includes(searchQuery);
                const cats = Array.isArray(post.category) ? post.category : [post.category];
                const catMatch = cats.some(c => c.toLowerCase().includes(searchQuery));
                return titleMatch || excerptMatch || catMatch;
            });
        }

        if (filteredPosts.length === 0) {
            grid.innerHTML = '<div class="no-results">No posts found for this category.</div>';
        } else {
            const postsToShow = filteredPosts.slice(0, visiblePosts);
            
            // Flex Masonry Logic: Check window size for columns
            let numCols = 3;
            if (window.innerWidth <= 640) numCols = 1;
            else if (window.innerWidth <= 1024) numCols = 2;

            // Initialize columns
            const columns = Array.from({ length: numCols }, () => []);

            // Distribute left-to-right layout
            postsToShow.forEach((post, index) => {
                columns[index % numCols].push(post);
            });

            // Generate HTML structure
            grid.innerHTML = columns.map(col => `
                <div class="masonry-column">
                    ${col.map((post, i) => generateBlogCard(post, i)).join('')}
                </div>
            `).join('');
        }

        // Hide loader
        if (loader) loader.style.display = 'none';
        grid.style.opacity = '1';

        // Initialize lazy loading for blog cards
        if (typeof initBlogLazyLoading === 'function') initBlogLazyLoading();

        // Re-initialize reveal animations for the new cards
        if (window.initRevealAnimations) {
            setTimeout(() => window.initRevealAnimations(), 100);
        }
    }, 400);
}

// Global resize listener for dynamic column adjustment
let masonryNumCols = window.innerWidth <= 640 ? 1 : (window.innerWidth <= 1024 ? 2 : 3);
window.addEventListener('resize', () => {
    const newCols = window.innerWidth <= 640 ? 1 : (window.innerWidth <= 1024 ? 2 : 3);
    if (newCols !== masonryNumCols) {
        masonryNumCols = newCols;
        if (document.getElementById('blogGrid')) {
           renderBlogPosts();
        }
    }
});

// Function to handle filter button clicks
function handleFilterClick(e) {
    const btn = e.currentTarget;
    const filter = btn.dataset.filter;
    const filters = document.querySelectorAll('.filter-btn');

    if (!filter) return;

    // Update active filter button
    filters.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    // Update current filter
    currentFilter = filter;

    // Smooth transition
    renderBlogPosts();
}

/**
 * FEATURE: AUTO-LATEST DROP HEADLINE (TICKER)
 * Finds the latest posts for the current month/year and displays them in a ticker.
 */
function initLatestDrop() {
    const placeholder = document.getElementById('latest-drop-placeholder');
    if (!placeholder || typeof blogPosts === 'undefined' || blogPosts.length === 0) return;

    // 1. Get current date info
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    // 2. Filter posts from current month/year OR just take the latest 5 if few
    // Let's filter first
    let recentPosts = blogPosts.filter(post => {
        const d = new Date(post.date);
        return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
    });

    // If no posts this month, fallback to latest 5 irrespective of date
    if (recentPosts.length === 0) {
        // Sort by date descending
        recentPosts = [...blogPosts].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);
    } else {
        // Sort the found ones
        recentPosts.sort((a, b) => new Date(b.date) - new Date(a.date));
    }

    // 3. Generate HTML for Ticker Items
    // We duplicate the items to create a seamless loop
    const tickerItemsHtml = recentPosts.map(post => `
        <a href="${post.linkReadMore}" class="ticker-item">
            <img src="${post.image}" class="ticker-thumb" alt="">
            <span class="ticker-text">${post.title}</span>
            <span class="ticker-meta">${post.date}</span>
        </a>
    `).join('');

    // Render Full Structure matches CSS class .ticker-container etc.
    placeholder.innerHTML = `
        <div class="latest-drop-wrapper reveal-up">
            <div class="ticker-container">
                <div class="ticker-label">
                    <i class="fas fa-bolt"></i>
                    <span>HEADLINES</span>
                </div>
                <div class="ticker-content">
                    <div class="ticker-track" id="headerTickerTrack">
                        ${tickerItemsHtml}
                        ${tickerItemsHtml} <!-- Duplicated for loop -->
                    </div>
                </div>
                <button class="ticker-btn" id="tickerPauseBtn">
                    <i class="fas fa-pause"></i>
                </button>
            </div>
        </div>
    `;

    // 4. Pause Logic
    const pauseBtn = document.getElementById('tickerPauseBtn');
    const track = document.getElementById('headerTickerTrack');

    if (pauseBtn && track) {
        let isPaused = false;
        pauseBtn.addEventListener('click', () => {
            isPaused = !isPaused;
            if (isPaused) {
                track.style.animationPlayState = 'paused';
                pauseBtn.innerHTML = '<i class="fas fa-play"></i>';
            } else {
                track.style.animationPlayState = 'running';
                pauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
            }
        });
    }

    // Trigger reveal if needed
    if (window.initRevealAnimations) window.initRevealAnimations();
}

// Call features on load
document.addEventListener('DOMContentLoaded', () => {
    initLatestDrop();
});

/**
 * Related/More Blogs Logic — Cyber Deck Showcase
 * Matching the exact architecture of Projects & Certifications showcase
 */
function initMoreBlogs() {
    const section = document.querySelector('.cyber-blogs-deck-showcase') || document.querySelector('.cyber-projects-showcase');
    const carouselEl = document.getElementById('blogsCarousel');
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

    const tabs = document.querySelectorAll('.blog-switcher-dock .switcher-tab');
    const counterCurrent = document.querySelector('.blog-switcher-dock .cyber-slide-counter .counter-current');
    const prevBtn = document.getElementById('blogPrevBtn');
    const nextBtn = document.getElementById('blogNextBtn');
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
            const accent = items[toIndex].getAttribute('data-accent') || 'var(--accent-color, #ff5757)';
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
            const targetIndex = parseInt(this.getAttribute('data-blog-index'), 10);
            if (!isNaN(targetIndex)) {
                if (carouselInstance) {
                    carouselInstance.to(targetIndex);
                } else if (typeof $ !== 'undefined') {
                    $('#blogsCarousel').carousel(targetIndex);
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

    // Trigger reveal animations
    if (window.initRevealAnimations) {
        setTimeout(() => window.initRevealAnimations(), 60);
    }
}

// Expose to window for common-loader.js
window.initMoreBlogs = initMoreBlogs;

/**
 * Lazy Loading for Blog Cards
 * Cards appear when scrolling down and disappear when scrolling up
 */
function initBlogLazyLoading() {
    // Check if Intersection Observer is supported
    if (!('IntersectionObserver' in window)) {
        console.warn('IntersectionObserver not supported, showing all cards');
        // Fallback: show all cards immediately
        document.querySelectorAll('.blog-card').forEach(card => {
            card.classList.add('lazy-visible');
        });
        return;
    }

    // Create an Intersection Observer
    const observerOptions = {
        root: null, // viewport
        rootMargin: '50px', // Start animation 50px before entering viewport
        threshold: 0.1 // Trigger when 10% of the card is visible
    };

    const blogObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Card is entering viewport - show it
                entry.target.classList.add('lazy-visible');
            } else {
                // Card is leaving viewport - hide it (for scroll up effect)
                entry.target.classList.remove('lazy-visible');
            }
        });
    }, observerOptions);

    // Observe all blog cards
    const blogCards = document.querySelectorAll('.blog-card');
    blogCards.forEach(card => {
        blogObserver.observe(card);
    });

    // Store observer globally for cleanup/reuse
    window.blogLazyObserver = blogObserver;
}

// Expose lazy loading function globally
window.initBlogLazyLoading = initBlogLazyLoading;

// End of blog.js
