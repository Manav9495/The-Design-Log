/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/**
 * The Design Log — Main Editorial Journal Controller
 * Features:
 *   - WebGL2 Lightfall backdrop mount (idempotent, respects reduced motion & mobile)
 *   - Looping scroll-snap hero carousel (CSS order parking + scrollend)
 *   - Topic filter tabs, live search, sort (<select> + moveBefore / view transitions)
 *   - 3x3 pagination (9 posts per page)
 *   - Scroll-aware overlaid header
 *   - Accessible live-region announcements & newsletter validation
 */

(() => {
  'use strict';

  const POSTS_PER_PAGE = 9;
  const FEATURED_CONFIG = [
    { id: 25, heroImage: '/blogs/Images/editorial/hero-flagship.jpg', alt: 'Minimalist dark design studio with warm coral and wine lighting' },
    { id: 22, heroImage: '/blogs/Images/blog-banner-img/blogs-banner/blog-22.png', alt: 'Designer workspace exploring multi-screen layouts on a dark monitor' },
    { id: 10, heroImage: '/blogs/Images/blog-banner-img/blogs-banner/blog-10.png', alt: 'Refractive translucent glass UI panels suspended in architectural light' },
    { id: 17, heroImage: '/blogs/Images/blog-banner-img/blogs-banner/blog-17.png', alt: 'Isometric diagram of color tokens, typography, and component primitives' },
  ];

  const posts = (typeof blogPosts !== 'undefined' && Array.isArray(blogPosts))
    ? blogPosts.map((p) => ({
      ...p,
      categories: Array.isArray(p.category) ? p.category.map((c) => String(c).toLowerCase()) : [String(p.category).toLowerCase()],
      timestamp: Date.parse(p.date) || 0,
      minutes: parseInt(String(p.readTime || '0'), 10) || 0,
    }))
    : [];

  const state = {
    filter: 'all',
    sort: 'newest',
    query: '',
    page: 1,
  };

  /* Helpers */
  const qs = (sel, root = document) => root.querySelector(sel);
  const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function titleCase(str) {
    return str ? str.charAt(0).toUpperCase() + str.slice(1) : 'Article';
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }

  function escapeAttr(str) {
    return escapeHtml(str);
  }

  function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  /* ----------------------------------------------------------------------
     0. Lightfall WebGL2 Backdrop (Rule Book shared skill, idempotent)
     ---------------------------------------------------------------------- */
  function initLightfallBackdrop() {
    const mount = qs('#cs-lightfall-bg');
    if (!mount || mount.dataset.lightfallBound === 'true') return;
    if (prefersReducedMotion() || typeof window.initLightfall !== 'function') return;

    mount.dataset.lightfallBound = 'true';
    window.initLightfall(mount, {
      colors: ['#ff5757', '#ff7070', '#ff3344', '#ff8a8a', '#e04848'],
      backgroundColor: '#200608',
      speed: 0.035,
      streakCount: 2,
      streakWidth: 0.42,
      twinkle: 0.2,
      backgroundGlow: 0.06,
      headGlow: 0.48,
      bloom: 0.18,
      mouseInteraction: false,
      holdToWarp: false,
      intro: false,
      streakLength: 1.0,
      density: 0.28,
      glow: 0.65,
      depth: 0.5,
      zoom: 3.0,
      fade: 0.1,
      opacity: 0.68,
      lightMode: false,
    });
  }

  /* ----------------------------------------------------------------------
     1. Overlaid Header Scroll State & Mobile Drawer
     ---------------------------------------------------------------------- */
  function initHeader() {
    const header = qs('#siteHeader');
    const sentinel = qs('#headerSentinel');
    const toggle = qs('#mobileMenuToggle');
    const drawer = qs('#mobileDrawer');

    if (header && sentinel && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        ([entry]) => {
          header.classList.toggle('is-scrolled', !entry.isIntersecting);
        },
        { threshold: 0 }
      );
      io.observe(sentinel);
    } else if (header) {
      window.addEventListener('scroll', () => {
        header.classList.toggle('is-scrolled', window.scrollY > 90);
      }, { passive: true });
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

      qsa('a', drawer).forEach((link) => {
        link.addEventListener('click', closeDrawer);
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !drawer.hidden) {
          closeDrawer();
          toggle.focus();
        }
      });
    }
  }

  /* ----------------------------------------------------------------------
     2. Hero Featured Carousel (native scroll-snap + CSS order looping)
     ---------------------------------------------------------------------- */
  function initHeroCarousel() {
    const carousel = qs('#heroCarousel');
    const track = qs('#heroTrack');
    const markersNav = qs('#heroMarkers');
    const statusEl = qs('#heroStatus');
    const readCue = qs('#heroReadCue');
    if (!carousel || !track || !markersNav || !posts.length) return;

    const featured = FEATURED_CONFIG
      .map((cfg) => {
        const post = posts.find((p) => p.id === cfg.id);
        return post ? { post, heroImage: cfg.heroImage, alt: cfg.alt } : null;
      })
      .filter(Boolean);

    if (!featured.length) return;

    track.innerHTML = featured
      .map(({ post, heroImage, alt }, idx) => {
        const cat = titleCase(post.categories[0]);
        const priorityAttr = idx === 0 ? 'fetchpriority="high"' : 'loading="lazy"';
        return `
          <article class="hero-slide" role="group" aria-roledescription="slide"
            aria-label="${idx + 1} of ${featured.length}"
            data-index="${idx}"
            data-href="${escapeAttr(post.linkReadMore)}"
            data-marker-name="Featured article ${idx + 1}: ${escapeAttr(post.title)}">
            <img class="hero-slide-img" src="${escapeAttr(heroImage)}" width="1344" height="756"
              alt="${escapeAttr(alt)}" decoding="async" ${priorityAttr} />
            <div class="hero-scrim" aria-hidden="true"></div>
            <div class="hero-content">
              <div class="hero-copy">
                <span class="hero-badge"><span class="badge-dot" aria-hidden="true"></span>${escapeHtml(cat)}</span>
                <${idx === 0 ? 'h1' : 'h2'} class="hero-title">
                  <a href="${escapeAttr(post.linkReadMore)}">${escapeHtml(post.title)}</a>
                </${idx === 0 ? 'h1' : 'h2'}>
                <p class="hero-excerpt">${escapeHtml(post.excerpt)}</p>
              </div>
              <div class="hero-author">
                <img src="${escapeAttr(post.author.avatar)}" alt="${escapeAttr(post.author.name)}"
                  width="40" height="40" decoding="async" />
                <div class="hero-author-meta">
                  <span class="hero-author-name">${escapeHtml(post.author.name)}</span>
                  <span class="hero-author-date">${escapeHtml(post.date)} &bull; ${escapeHtml(post.readTime)}</span>
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    const slides = qsa('.hero-slide', track);
    const total = slides.length;
    const canLoop = total >= 3;

    if (!CSS.supports('order: sibling-count()')) {
      track.style.setProperty('--children-count', String(total));
    }

    markersNav.innerHTML = slides
      .map(
        (slide, idx) =>
          `<button type="button" class="hero-marker" data-slide="${idx}" aria-label="${escapeAttr(slide.dataset.markerName)}"${idx === 0 ? ' aria-current="true"' : ''}></button>`
      )
      .join('');

    const markerBtns = qsa('.hero-marker', markersNav);
    const prevBtn = qs('[data-direction="previous"]', carousel);
    const nextBtn = qs('[data-direction="next"]', carousel);

    let currentIdx = 0;
    let settledIdx = 0;
    let pendingTarget = null;
    let queuedDirection = null;
    let scrollStartLeft = null;
    let rafId = 0;
    let autoplayTimer = null;

    function getVisualSlides() {
      return [...slides].sort((a, b) => {
        const oa = parseInt(getComputedStyle(a).order, 10) || 0;
        const ob = parseInt(getComputedStyle(b).order, 10) || 0;
        return oa - ob || Number(a.dataset.index) - Number(b.dataset.index);
      });
    }

    function getNearestSlide() {
      const center = track.scrollLeft + track.clientWidth / 2;
      let best = slides[0];
      let bestDist = Infinity;
      for (const slide of slides) {
        const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
        const dist = Math.abs(slideCenter - center);
        if (dist < bestDist) {
          bestDist = dist;
          best = slide;
        }
      }
      return best;
    }

    function setActiveMarker(idx) {
      markerBtns.forEach((btn, i) => {
        if (i === idx) btn.setAttribute('aria-current', 'true');
        else btn.removeAttribute('aria-current');
      });
      if (readCue && slides[idx]) {
        readCue.href = slides[idx].dataset.href || '#journal';
      }
    }

    function scrollToSlide(slide, instant = false) {
      const delta = (slide.offsetLeft + slide.offsetWidth / 2) - (track.scrollLeft + track.clientWidth / 2);
      track.scrollBy({
        left: delta,
        behavior: instant || prefersReducedMotion() ? 'instant' : 'smooth',
      });
    }

    function parkWithCompensation(newCurrentValue, { lockOverflow = true } = {}) {
      const anchor = slides[currentIdx];
      const before = anchor.offsetLeft;
      const prevSnap = track.style.scrollSnapType;
      const prevBehavior = track.style.scrollBehavior;
      track.style.scrollSnapType = 'none';
      track.style.scrollBehavior = 'auto';
      if (lockOverflow) track.style.overflowX = 'hidden';

      if (newCurrentValue === null) {
        track.style.removeProperty('--current');
      } else {
        track.style.setProperty('--current', String(newCurrentValue));
      }

      const after = anchor.offsetLeft;
      if (after !== before) {
        track.scrollLeft += after - before;
      }

      track.style.scrollSnapType = prevSnap || '';
      track.style.scrollBehavior = prevBehavior || '';
      if (lockOverflow) {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            track.style.overflowX = '';
          });
        });
      }
    }

    function stepDirection(dir) {
      if (pendingTarget !== null && !track.style.getPropertyValue('--current') && canLoop) {
        queuedDirection = dir;
        return;
      }

      const visual = getVisualSlides();
      const baseSlide = pendingTarget !== null ? slides[pendingTarget] : getNearestSlide();
      const pos = visual.indexOf(baseSlide);
      let nextPos = dir === 'next' ? pos + 1 : pos - 1;
      if (nextPos < 0 || nextPos >= visual.length) {
        if (!canLoop) return;
        nextPos = (nextPos + visual.length) % visual.length;
      }

      const target = visual[nextPos];
      const idx = Number(target.dataset.index);
      pendingTarget = idx;
      scrollStartLeft = track.scrollLeft;
      setActiveMarker(idx);
      scrollToSlide(target);
    }

    function handleSettle() {
      if (pendingTarget !== null && scrollStartLeft !== null && Math.abs(track.scrollLeft - scrollStartLeft) < 2) {
        return;
      }

      const nearest = getNearestSlide();
      const idx = Number(nearest.dataset.index);
      currentIdx = idx;
      pendingTarget = null;
      scrollStartLeft = null;

      if (canLoop) {
        const currentProp = track.style.getPropertyValue('--current');
        if (currentProp === '' || Number(currentProp) !== idx) {
          parkWithCompensation(idx, { lockOverflow: queuedDirection === null });
        }
      }

      setActiveMarker(idx);

      if (idx !== settledIdx) {
        settledIdx = idx;
        if (statusEl) {
          statusEl.textContent = `Slide ${idx + 1} of ${total}: ${featured[idx].post.title}`;
        }
      }

      if (queuedDirection) {
        const dir = queuedDirection;
        queuedDirection = null;
        stepDirection(dir);
      }
    }

    if (canLoop) {
      parkWithCompensation(0, { lockOverflow: false });
    }
    setActiveMarker(0);

    track.addEventListener('scroll', () => {
      if (pendingTarget !== null) return;
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        const idx = Number(getNearestSlide().dataset.index);
        if (idx !== currentIdx) {
          currentIdx = idx;
          setActiveMarker(idx);
        }
      });
    }, { passive: true });

    if ('onscrollend' in window) {
      track.addEventListener('scrollend', handleSettle);
    } else {
      let debounce;
      track.addEventListener('scroll', () => {
        clearTimeout(debounce);
        debounce = setTimeout(handleSettle, 140);
      }, { passive: true });
    }

    prevBtn?.addEventListener('click', () => {
      stepDirection('previous');
      restartAutoplay();
    });

    nextBtn?.addEventListener('click', () => {
      stepDirection('next');
      restartAutoplay();
    });

    markerBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.slide);
        if (idx === currentIdx && pendingTarget === null) return;
        pendingTarget = idx;
        scrollStartLeft = track.scrollLeft;
        setActiveMarker(idx);
        if (canLoop) {
          parkWithCompensation(null, { lockOverflow: false });
        }
        scrollToSlide(slides[idx]);
        restartAutoplay();
      });
    });

    // Respect reduced motion, hover, focus, and tab visibility
    let isPaused = false;
    const startAutoplay = () => {
      if (prefersReducedMotion() || total < 2) return;
      clearInterval(autoplayTimer);
      autoplayTimer = setInterval(() => {
        if (!isPaused && !document.hidden) stepDirection('next');
      }, 6500);
    };
    const restartAutoplay = () => {
      clearInterval(autoplayTimer);
      startAutoplay();
    };

    carousel.addEventListener('mouseenter', () => { isPaused = true; });
    carousel.addEventListener('mouseleave', () => { isPaused = false; });
    carousel.addEventListener('focusin', () => { isPaused = true; });
    carousel.addEventListener('focusout', () => { isPaused = false; });
    startAutoplay();
  }

  /* ----------------------------------------------------------------------
     3. Filtering, Sorting, Live Search & Pagination
     ---------------------------------------------------------------------- */
  function getFilteredAndSortedPosts() {
    const q = state.query.toLowerCase().trim();
    const list = posts.filter((post) => {
      if (state.filter !== 'all' && !post.categories.includes(state.filter)) return false;
      if (q) {
        const hay = `${post.title} ${post.excerpt} ${post.categories.join(' ')} ${post.date}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });

    switch (state.sort) {
      case 'oldest':
        return list.sort((a, b) => a.timestamp - b.timestamp || a.id - b.id);
      case 'shortest':
        return list.sort((a, b) => a.minutes - b.minutes || b.timestamp - a.timestamp);
      case 'longest':
        return list.sort((a, b) => b.minutes - a.minutes || b.timestamp - a.timestamp);
      case 'newest':
      default:
        return list.sort((a, b) => b.timestamp - a.timestamp || b.id - a.id);
    }
  }

  function createCardElement(post) {
    const mainCat = titleCase(post.categories[0]);
    const a = document.createElement('a');
    a.className = 'article-link';
    a.href = post.linkReadMore;
    a.dataset.postId = String(post.id);

    a.innerHTML = `
      <article class="article-card">
        <img class="card-media-img" src="${escapeAttr(post.image)}" width="600" height="400"
          alt="${escapeAttr(post.title)}" loading="lazy" decoding="async" />
        <span class="card-category-pill">${escapeHtml(mainCat)}</span>
        <div class="card-meta">${escapeHtml(post.date)} &bull; ${escapeHtml(post.readTime)}</div>
        <h3 class="card-title">${escapeHtml(post.title)}</h3>
        <p class="card-excerpt">${escapeHtml(post.excerpt)}</p>
        <footer class="card-author">
          <img src="${escapeAttr(post.author.avatar)}" alt="" width="28" height="28" loading="lazy" decoding="async" />
          <span>${escapeHtml(post.author.name)}</span>
        </footer>
      </article>
    `;
    return a;
  }

  function reorderNodes(container, orderedNodes) {
    const move = Object.hasOwn(Element.prototype, 'moveBefore')
      ? (node) => container.moveBefore(node, null)
      : (node) => container.append(node);
    for (const node of orderedNodes) move(node);
  }

  function runViewTransition(container, fn) {
    if (prefersReducedMotion()) {
      fn();
      return;
    }
    if (container && typeof container.startViewTransition === 'function') {
      container.startViewTransition(fn);
    } else if (typeof document.startViewTransition === 'function') {
      document.startViewTransition(fn);
    } else {
      fn();
    }
  }

  function renderJournal({ announce = false, scrollToTop = false, animateReorder = false } = {}) {
    const grid = qs('#journalGrid');
    const pagination = qs('#pagination');
    const status = qs('#journalStatus');
    const queryBar = qs('#activeQueryBar');
    const queryText = qs('#activeQueryText');
    if (!grid) return;

    const filtered = getFilteredAndSortedPosts();
    const totalPages = Math.max(1, Math.ceil(filtered.length / POSTS_PER_PAGE));
    if (state.page > totalPages) state.page = totalPages;

    const start = (state.page - 1) * POSTS_PER_PAGE;
    const pagePosts = filtered.slice(start, start + POSTS_PER_PAGE);

    if (queryBar && queryText) {
      if (state.query.trim()) {
        queryBar.hidden = false;
        queryText.textContent = filtered.length === 1
          ? `1 result for “${state.query.trim()}”`
          : `${filtered.length} results for “${state.query.trim()}”`;
      } else {
        queryBar.hidden = true;
      }
    }

    const existingCards = qsa('.article-link', grid);
    const existingIds = new Set(existingCards.map((el) => el.dataset.postId));
    const sameSet =
      animateReorder &&
      existingCards.length === pagePosts.length &&
      pagePosts.every((p) => existingIds.has(String(p.id)));

    if (sameSet) {
      const nodeById = new Map(existingCards.map((el) => [el.dataset.postId, el]));
      const orderedNodes = pagePosts.map((p) => nodeById.get(String(p.id)));
      runViewTransition(grid, () => reorderNodes(grid, orderedNodes));
    } else if (pagePosts.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <h3>No matching articles</h3>
          <p>Try another keyword or view all topics.</p>
          <button type="button" class="btn-cta-ivory" id="emptyResetBtn">Show all articles</button>
        </div>
      `;
      qs('#emptyResetBtn')?.addEventListener('click', () => {
        state.filter = 'all';
        state.query = '';
        state.page = 1;
        syncFilterButtons();
        syncSearchInputs('');
        renderJournal({ announce: true });
      });
    } else {
      const frag = document.createDocumentFragment();
      pagePosts.forEach((post) => frag.appendChild(createCardElement(post)));
      grid.replaceChildren(frag);
    }

    if (pagination) {
      if (totalPages <= 1) {
        pagination.innerHTML = '';
        pagination.hidden = true;
      } else {
        pagination.hidden = false;
        const buttons = [];
        buttons.push(`
          <button type="button" class="page-btn" data-page="${state.page - 1}"
            aria-label="Previous page"${state.page === 1 ? ' disabled' : ''}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5"
              stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="m15 18-6-6 6-6"></path>
            </svg>
          </button>
        `);
        for (let p = 1; p <= totalPages; p++) {
          buttons.push(`
            <button type="button" class="page-btn" data-page="${p}"
              aria-label="Page ${p}"${p === state.page ? ' aria-current="page"' : ''}>${p}</button>
          `);
        }
        buttons.push(`
          <button type="button" class="page-btn" data-page="${state.page + 1}"
            aria-label="Next page"${state.page === totalPages ? ' disabled' : ''}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5"
              stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="m9 18 6-6-6-6"></path>
            </svg>
          </button>
        `);
        pagination.innerHTML = buttons.join('');

        qsa('.page-btn', pagination).forEach((btn) => {
          btn.addEventListener('click', () => {
            const target = Number(btn.dataset.page);
            if (!target || target === state.page || target < 1 || target > totalPages) return;
            state.page = target;
            renderJournal({ announce: true, scrollToTop: true });
          });
        });
      }
    }

    if (announce && status) {
      const sortLabel = qs('#sortSelect')?.selectedOptions?.[0]?.textContent || state.sort;
      if (filtered.length === 0) {
        status.textContent = 'No articles match your current filter';
      } else {
        const end = Math.min(start + pagePosts.length, filtered.length);
        status.textContent = `Showing ${start + 1}–${end} of ${filtered.length} articles, sorted by ${sortLabel}`;
      }
    }

    if (scrollToTop) {
      qs('#journal')?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    }
  }

  function syncFilterButtons() {
    qsa('.filter-tab').forEach((btn) => {
      const active = btn.dataset.filter === state.filter;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function syncSearchInputs(val) {
    const desktopInput = qs('#journalSearchInput');
    const mobileInput = qs('#mobileSearchInput');
    if (desktopInput && desktopInput.value !== val) desktopInput.value = val;
    if (mobileInput && mobileInput.value !== val) mobileInput.value = val;
  }

  function initJournalControls() {
    const totalStat = qs('#totalArticlesStat');
    const navCount = qs('#navPostCount');
    if (totalStat && posts.length) totalStat.textContent = String(posts.length);
    if (navCount && posts.length) navCount.textContent = String(posts.length);

    qsa('.filter-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;
        if (!filter || filter === state.filter) return;
        state.filter = filter;
        state.page = 1;
        syncFilterButtons();
        renderJournal({ announce: true });
      });
    });

    qsa('[data-footer-filter]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        state.filter = link.dataset.footerFilter || 'all';
        state.page = 1;
        syncFilterButtons();
        renderJournal({ announce: true, scrollToTop: true });
      });
    });

    const sortSelect = qs('#sortSelect');
    sortSelect?.addEventListener('change', () => {
      state.sort = sortSelect.value;
      renderJournal({ announce: true, animateReorder: true });
    });

    const bindSearch = (formId, inputId) => {
      const form = qs(formId);
      const input = qs(inputId);
      if (!form || !input) return;

      input.addEventListener('input', () => {
        state.query = input.value;
        state.page = 1;
        syncSearchInputs(input.value);
        renderJournal({ announce: true });
      });

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        state.query = input.value;
        state.page = 1;
        syncSearchInputs(input.value);
        renderJournal({ announce: true, scrollToTop: true });
      });
    };

    bindSearch('#journalSearchForm', '#journalSearchInput');
    bindSearch('#mobileSearchForm', '#mobileSearchInput');

    qs('#clearQueryBtn')?.addEventListener('click', () => {
      state.query = '';
      state.page = 1;
      syncSearchInputs('');
      renderJournal({ announce: true });
      qs('#journalSearchInput')?.focus();
    });

    renderJournal();
  }

  /* ----------------------------------------------------------------------
     4. Footer Newsletter Form & Year
     ---------------------------------------------------------------------- */
  function initFooter() {
    const yearEl = qs('#footerYear');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    const form = qs('#newsletterForm');
    const input = qs('#newsletterEmail');
    const feedback = qs('#newsletterFeedback');
    if (!form || !input || !feedback) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = input.value.trim();
      feedback.hidden = false;

      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        feedback.textContent = 'Enter a valid email address';
        input.focus();
        return;
      }

      feedback.textContent =
        'Newsletter signup is not connected to a mailing service yet. Write to contact@manavportfolio.in to stay updated.';
      form.reset();
    });
  }

  /* Boot */
  function boot() {
    initLightfallBackdrop();
    initHeader();
    initHeroCarousel();
    initJournalControls();
    initFooter();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
