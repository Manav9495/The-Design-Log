/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/**
 * The Design Log — Main Editorial Journal Controller
 * Features:
 *   - WebGL2 Lightfall backdrop mount (idempotent, respects reduced motion & mobile)
 *   - Live hero metrics & scroll-driven animation fallback for older browsers
 *   - Expandable header search and mobile navigation drawer
 *   - Topic filter tabs, live search, sort (<select> + moveBefore / view transitions)
 *   - 3x3 pagination (9 posts per page)
 *   - Accessible live-region announcements & newsletter validation
 */

(() => {
  'use strict';

  const BATCH_SIZE = 9;
  const HERO_SCROLL_DISTANCE = 420;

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
    loaded: BATCH_SIZE,
  };

  let infiniteObserver = null;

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
     1. Overlaid Header, Search Toggle & Mobile Drawer
     ---------------------------------------------------------------------- */
  function initHeader() {
    const header = qs('#siteHeader');
    const sentinel = qs('#headerSentinel');
    const toggle = qs('#mobileMenuToggle');
    const drawer = qs('#mobileDrawer');
    const searchToggle = qs('#searchToggleBtn');
    const searchPanel = qs('#headerSearchPanel');
    const searchInput = qs('#journalSearchInput');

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

    const closeSearch = () => {
      if (!searchPanel || !searchToggle) return;
      searchPanel.hidden = true;
      searchToggle.setAttribute('aria-expanded', 'false');
    };

    if (searchToggle && searchPanel) {
      searchToggle.addEventListener('click', () => {
        const isOpen = !searchPanel.hidden;
        if (isOpen) {
          closeSearch();
        } else {
          searchPanel.hidden = false;
          searchToggle.setAttribute('aria-expanded', 'true');
          requestAnimationFrame(() => searchInput?.focus());
        }
      });

      document.addEventListener('click', (e) => {
        if (!searchPanel.hidden && !header?.contains(e.target)) {
          closeSearch();
        }
      });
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
          closeSearch();
          drawer.hidden = false;
          toggle.setAttribute('aria-expanded', 'true');
          toggle.setAttribute('aria-label', 'Close menu');
        }
      });

      qsa('a', drawer).forEach((link) => {
        link.addEventListener('click', closeDrawer);
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          if (!drawer.hidden) {
            closeDrawer();
            toggle.focus();
          } else if (searchPanel && !searchPanel.hidden) {
            closeSearch();
            searchToggle?.focus();
          }
        }
      });
    }
  }

  /* ----------------------------------------------------------------------
     2. Hero Live Metrics & Scroll-Driven Fallback
     ---------------------------------------------------------------------- */
  /*
   * Vanilla CountUp port adapted from React Bits TextAnimations/CountUp
   * Source: https://github.com/DavidHDev/react-bits @ 957dd1c
   * License: MIT + Commons Clause License Condition v1.0 (© 2026 David Haz)
   * See LICENSES/third-party/DavidHDev-react-bits-MIT-Commons-Clause.md
   */
  function animateCountUp(el, target, { suffix = '', duration = 700, delay = 0 } = {}) {
    if (!el) return;
    if (prefersReducedMotion()) {
      el.textContent = `${target}${suffix}`;
      return;
    }

    el.textContent = `0${suffix}`;
    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
    let started = false;

    const start = () => {
      if (started) return;
      started = true;
      const t0 = performance.now();
      const step = (now) => {
        const p = Math.min(1, Math.max(0, (now - t0) / duration));
        const val = Math.round(target * easeOutCubic(p));
        el.textContent = `${val}${suffix}`;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    if (delay > 0) setTimeout(start, delay);
    else start();
  }

  function initHeroStats() {
    if (!posts.length) return;
    const topics = new Set();
    let totalMinutes = 0;
    posts.forEach((p) => {
      p.categories.forEach((c) => topics.add(c));
      totalMinutes += p.minutes;
    });
    const statPosts = qs('#heroStatPosts');
    const statTopics = qs('#heroStatTopics');
    const statMinutes = qs('#heroStatMinutes');
    const pl = qs('#preloader');
    const hasPreloaderMount = Boolean(qs('#preloader-placeholder'));
    const delay = pl && pl.classList.contains('is-done') ? 80 : (hasPreloaderMount ? 1220 : 120);
    animateCountUp(statPosts, posts.length, { duration: 640, delay });
    animateCountUp(statTopics, topics.size, { duration: 540, delay: delay + 60 });
    animateCountUp(statMinutes, totalMinutes, { suffix: 'm', duration: 760, delay: delay + 120 });
  }

  function initHeroScrollFallback() {
    const hero = qs('#heroStage');
    if (!hero || prefersReducedMotion()) return;
    if (CSS.supports('(animation-timeline: scroll()) and (animation-range: 0% 100%)')) return;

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

  /* ----------------------------------------------------------------------
     2.5 Back to Top for Blog Articles
     ---------------------------------------------------------------------- */
  function initBackToTop() {
    // Create button if it doesn't exist
    let btn = qs('.back-to-top');
    if (!btn) {
      btn = document.createElement('button');
      btn.className = 'back-to-top';
      btn.setAttribute('aria-label', 'Back to top');
      btn.innerHTML = '↑';
      document.body.appendChild(btn);

      btn.addEventListener('click', () => {
        const articleContent = qs('#articleContent');
        if (articleContent) {
          articleContent.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    }

    // Show/hide button based on scroll position
    const updateButtonVisibility = () => {
      const articleContent = qs('#articleContent');
      if (!articleContent) return;

      const scrollHeight = articleContent.scrollHeight;
      const clientHeight = articleContent.clientHeight;
      const scrollTop = articleContent.scrollTop;

      // Show button after scrolling 30% down the article
      const threshold = scrollHeight - clientHeight;
      const scrolledPastThreshold = scrollTop > threshold * 0.3;

      btn.classList.toggle('active', scrolledPastThreshold);
    };

    // Debounced scroll check for performance
    let scrollTimeout = null;
    window.addEventListener('scroll', () => {
      if (scrollTimeout) clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(updateButtonVisibility, 15);
    }, { passive: true });
    updateButtonVisibility();
  }

  /* ----------------------------------------------------------------------
     2.6 Reading Progress Bar for Blog Articles
     ---------------------------------------------------------------------- */
  function initReadingProgress() {
    const articleContent = qs('#articleContent');
    if (!articleContent) return;

    const progressBar = qs('.bph-reading-fill');
    const progressBarBg = qs('.bph-reading-progress');

    if (!progressBar || !progressBarBg) return;

    const clientHeight = articleContent.clientHeight;

    const updateProgress = () => {
      const minHeight = 1; // Prevent division by zero
      const scrollTop = articleContent.scrollTop;
      const scrollHeight = articleContent.scrollHeight;
      const progress = scrollTop / Math.max(minHeight, scrollHeight - clientHeight);

      progressBar.style.width = `${Math.max(0, Math.min(100, progress * 100))}%`;
    };

    // Also track total height for the progress bar container
    const resizeObserver = new ResizeObserver(() => {
      updateProgress();
    });
    resizeObserver.observe(articleContent);

    window.addEventListener('scroll', () => {
      updateProgress();
    }, { passive: true });

    // Initial update
    updateProgress();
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

  function renderJournal({ announce = false, scrollToTop = false, animateReorder = false, appendOnly = false } = {}) {
    const grid = qs('#journalGrid');
    const progressEl = qs('#journalProgress');
    const loadMoreBtn = qs('#loadMoreBtn');
    const sentinel = qs('#journalLoadSentinel');
    const status = qs('#journalStatus');
    const queryBar = qs('#activeQueryBar');
    const queryText = qs('#activeQueryText');
    if (!grid) return;

    const filtered = getFilteredAndSortedPosts();
    const visibleCount = Math.min(state.loaded, filtered.length);
    const visiblePosts = filtered.slice(0, visibleCount);
    const hasMore = visibleCount < filtered.length;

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
      existingCards.length === visiblePosts.length &&
      visiblePosts.every((p) => existingIds.has(String(p.id)));

    if (appendOnly && existingCards.length > 0 && visiblePosts.length > existingCards.length) {
      const frag = document.createDocumentFragment();
      visiblePosts.slice(existingCards.length).forEach((post) => frag.appendChild(createCardElement(post)));
      grid.appendChild(frag);
    } else if (sameSet) {
      const nodeById = new Map(existingCards.map((el) => [el.dataset.postId, el]));
      const orderedNodes = visiblePosts.map((p) => nodeById.get(String(p.id)));
      runViewTransition(grid, () => reorderNodes(grid, orderedNodes));
    } else if (visiblePosts.length === 0) {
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
        state.loaded = BATCH_SIZE;
        syncFilterButtons();
        syncSearchInputs('');
        renderJournal({ announce: true });
      });
    } else {
      const frag = document.createDocumentFragment();
      visiblePosts.forEach((post) => frag.appendChild(createCardElement(post)));
      grid.replaceChildren(frag);
    }

    if (progressEl) {
      if (filtered.length === 0) {
        progressEl.textContent = '';
      } else if (hasMore) {
        progressEl.textContent = `Showing ${visibleCount} of ${filtered.length} articles`;
      } else {
        progressEl.textContent = filtered.length === 1
          ? 'Showing 1 article'
          : `All ${filtered.length} articles shown`;
      }
    }

    if (loadMoreBtn) {
      const supportsIO = 'IntersectionObserver' in window;
      loadMoreBtn.hidden = !hasMore || supportsIO;
    }

    if (sentinel) {
      sentinel.hidden = !hasMore;
      if (infiniteObserver) {
        infiniteObserver.unobserve(sentinel);
        if (hasMore) {
          requestAnimationFrame(() => {
            if (state.loaded < getFilteredAndSortedPosts().length) {
              infiniteObserver.observe(sentinel);
            }
          });
        }
      }
    }

    if (announce && status) {
      const sortLabel = qs('#sortSelect')?.selectedOptions?.[0]?.textContent || state.sort;
      if (filtered.length === 0) {
        status.textContent = 'No articles match your current filter';
      } else {
        status.textContent = `Showing ${visibleCount} of ${filtered.length} articles, sorted by ${sortLabel}`;
      }
    }

    if (scrollToTop) {
      qs('#journal')?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    }
  }

  function loadNextBatch() {
    const filtered = getFilteredAndSortedPosts();
    if (state.loaded >= filtered.length) return;
    state.loaded = Math.min(filtered.length, state.loaded + BATCH_SIZE);
    renderJournal({ announce: true, appendOnly: true });
  }

  function initInfiniteScroll() {
    const sentinel = qs('#journalLoadSentinel');
    const loadMoreBtn = qs('#loadMoreBtn');

    loadMoreBtn?.addEventListener('click', loadNextBatch);

    if (!sentinel || !('IntersectionObserver' in window)) return;
    infiniteObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          loadNextBatch();
        }
      },
      { rootMargin: '240px 0px', threshold: 0 }
    );
    if (!sentinel.hidden) {
      infiniteObserver.observe(sentinel);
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
    qsa('.filter-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;
        if (!filter || filter === state.filter) return;
        state.filter = filter;
        state.loaded = BATCH_SIZE;
        syncFilterButtons();
        renderJournal({ announce: true });
      });
    });

    const sortSelect = qs('#sortSelect');
    sortSelect?.addEventListener('change', () => {
      state.sort = sortSelect.value;
      renderJournal({ announce: true, animateReorder: true });
    });

    qs('#clearQueryBtn')?.addEventListener('click', () => {
      state.query = '';
      state.loaded = BATCH_SIZE;
      syncSearchInputs('');
      renderJournal({ announce: true });
      qs('#searchToggleBtn')?.focus();
    });

    renderJournal();
    initInfiniteScroll();
  }

  function bindSearchControls() {
    const bindSearch = (formId, inputId) => {
      const form = qs(formId);
      const input = qs(inputId);
      if (!form || !input) return;

      input.addEventListener('input', () => {
        state.query = input.value;
        state.loaded = BATCH_SIZE;
        syncSearchInputs(input.value);
        renderJournal({ announce: true });
      });

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        state.query = input.value;
        state.loaded = BATCH_SIZE;
        syncSearchInputs(input.value);
        const panel = qs('#headerSearchPanel');
        const toggle = qs('#searchToggleBtn');
        if (panel) panel.hidden = true;
        if (toggle) toggle.setAttribute('aria-expanded', 'false');
        renderJournal({ announce: true, scrollToTop: true });
      });
    };

    bindSearch('#journalSearchForm', '#journalSearchInput');
    bindSearch('#mobileSearchForm', '#mobileSearchInput');
  }

  function bindFooterFilters(root = document) {
    qsa('[data-footer-filter]', root).forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        state.filter = link.dataset.footerFilter || 'all';
        state.loaded = BATCH_SIZE;
        syncFilterButtons();
        renderJournal({ announce: true, scrollToTop: true });
      });
    });
  }

  /* ----------------------------------------------------------------------
     4. Shared Placeholders (nav.html & footer.html) + Footer Form
     ---------------------------------------------------------------------- */
  function initFooter() {
    const yearEl = qs('#year') || qs('#footerYear');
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

  const TDL_ICONS = {
    mp: '<svg viewBox="0 9 129 84" width="26" height="17" aria-hidden="true" focusable="false"><path fill="currentColor" d="M127.957 38.152c0 8.469-2.738 15.379-8.191 20.524-5.348 5.039-12.617 7.601-21.524 7.601H79.59v25.309H61.008V59.16L79.59 35.285v12.922h18.117c4.145 0 7.192-.894 9.031-2.609 1.793-1.715 2.664-4.121 2.664-7.446 0-3.25-.871-5.656-2.664-7.347-1.84-1.739-4.859-2.633-9.031-2.633H85.117l14.098-18.145c8.472.18 15.383 2.739 20.551 7.602 5.453 5.14 8.191 12.05 8.191 20.523ZM61.008 42.887 86.602 10.027H62.367l-1.359 1.817-21.035 28.355L17.223 10.051H0v81.535h18.605V42.707l21.469 27.152 20.934-26.972Z" /></svg>',
    linkedin: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM8.3 18H5.6V9.8h2.7V18ZM7 8.7a1.6 1.6 0 1 1 0-3.2 1.6 1.6 0 0 1 0 3.2ZM18.4 18h-2.7v-4c0-1-.4-1.7-1.3-1.7-.7 0-1.1.5-1.3 1v4.7h-2.7V9.8H13v1.1c.4-.6 1-1.3 2.4-1.3 1.7 0 3 1.1 3 3.6V18Z" /></svg>',
    github: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.16 19.5c.5.1.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.1.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.6 1.03 2.69 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" /></svg>',
    mail: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z" /></svg>',
    globe: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm7.9 9h-3a15 15 0 0 0-1.2-5A8 8 0 0 1 19.9 11ZM12 4c.9 1.3 1.6 3.5 1.9 7h-3.8c.3-3.5 1-5.7 1.9-7ZM4.1 11A8 8 0 0 1 8.3 6a15 15 0 0 0-1.2 5h-3Zm0 2h3a15 15 0 0 0 1.2 5A8 8 0 0 1 4.1 13Zm7.9 7c-.9-1.3-1.6-3.5-1.9-7h3.8c-.3 3.5-1 5.7-1.9 7Zm3.7-2a15 15 0 0 0 1.2-5h3a8 8 0 0 1-4.2 5Z" /></svg>',
    search: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg>',
    menu: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><line x1="4" y1="7" x2="20" y2="7"></line><line x1="4" y1="12" x2="20" y2="12"></line><line x1="4" y1="17" x2="20" y2="17"></line></svg>',
    'arrow-up-right': '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"></path><path d="M7 7h10v10"></path></svg>',
  };

  function hydrateIcons(root) {
    qsa('[data-tdl-icon]', root).forEach((el) => {
      const markup = TDL_ICONS[el.dataset.tdlIcon];
      if (!markup) return;
      const tpl = document.createElement('template');
      tpl.innerHTML = markup;
      const node = tpl.content.firstElementChild;
      if (!node) return;
      if (el.dataset.tdlIconClass) node.setAttribute('class', el.dataset.tdlIconClass);
      if (el.dataset.tdlIconWidth) node.setAttribute('width', el.dataset.tdlIconWidth);
      if (el.dataset.tdlIconHeight) node.setAttribute('height', el.dataset.tdlIconHeight);
      el.replaceWith(node);
    });
  }

  async function loadSharedPartials() {
    const navMount = qs('#navbar-placeholder');
    const footerMount = qs('#footer-placeholder');

    const loadNav = async () => {
      if (!navMount) {
        initHeader();
        bindSearchControls();
        return;
      }
      try {
        const res = await fetch('./common-html-files/nav.html', { cache: 'no-store' });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const raw = await res.text();
        const doc = new DOMParser().parseFromString(raw, 'text/html');
        const headerEl = doc.querySelector('header.site-header');
        if (headerEl) {
          qsa('img[src^="../Images/"]', headerEl).forEach((img) => {
            img.setAttribute('src', img.getAttribute('src').replace('../Images/', './Images/'));
          });
          navMount.replaceChildren(document.importNode(headerEl, true));
        } else {
          navMount.innerHTML = raw;
          qsa('img[src^="../Images/"]', navMount).forEach((img) => {
            img.setAttribute('src', img.getAttribute('src').replace('../Images/', './Images/'));
          });
        }
        hydrateIcons(navMount);

        qsa('a[href]', navMount).forEach((link) => {
          const href = link.getAttribute('href');
          if (href === '../index.html') link.setAttribute('href', '#top');
          else if (href && href.startsWith('../index.html#')) link.setAttribute('href', href.replace('../index.html', ''));
        });
        qsa('.nav-link', navMount).forEach((link) => {
          link.classList.toggle('is-active', link.dataset.nav === 'home');
        });
        qsa('[data-index-only]', navMount).forEach((el) => {
          el.hidden = false;
        });

        initHeader();
        bindSearchControls();
      } catch (err) {
        console.error('Error loading navbar partial:', err);
      }
    };

    const loadFooter = async () => {
      if (!footerMount) {
        bindFooterFilters();
        initFooter();
        return;
      }
      try {
        const res = await fetch('./common-html-files/footer.html', { cache: 'no-store' });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const raw = await res.text();
        const doc = new DOMParser().parseFromString(raw, 'text/html');
        const footerEl = doc.querySelector('footer.site-footer');
        if (footerEl) {
          footerMount.replaceChildren(document.importNode(footerEl, true));
        } else {
          footerMount.innerHTML = raw;
        }
        hydrateIcons(footerMount);

        const hasLinksGrid = !!footerMount.querySelector('.footer-links-grid');
        const hasWordmark = !!footerMount.querySelector('.footer-wordmark-wrap');
        if (!hasLinksGrid && !hasWordmark) {
          console.error('Footer partial arrived incomplete:', raw.length, 'bytes, tail:', raw.slice(-180));
        } else if (!hasLinksGrid) {
          console.warn('Footer partial: .footer-links-grid missing, attempting recovery');
          // Attempt recovery: inject default links grid
          const defaultLinks = `
            <div class="footer-links-grid">
              <div class="footer-col">
                <h3>Topics</h3>
                <ul>
                  <li><a href="#" data-footer-filter="all">All articles</a></li>
                  <li><a href="#" data-footer-filter="design">Design</a></li>
                  <li><a href="#" data-footer-filter="technology">Technology</a></li>
                  <li><a href="#" data-footer-filter="development">Development</a></li>
                  <li><a href="#" data-footer-filter="tools">Tools</a></li>
                  <li><a href="#" data-footer-filter="tutorials">Tutorials</a></li>
                  <li><a href="#" data-footer-filter="trends">Trends</a></li>
                </ul>
              </div>
            </div>
          `;
          footerMount.insertAdjacentHTML('beforeend', defaultLinks);
        } else if (!hasWordmark) {
          console.warn('Footer partial: .footer-wordmark-wrap missing');
        }

        qsa('img[src^="../Images/"]', footerMount).forEach((img) => {
          img.setAttribute('src', img.getAttribute('src').replace('../Images/', './Images/'));
        });
        qsa('a[data-mail-user][data-mail-domain]', footerMount).forEach((link) => {
          link.setAttribute('href', `mailto:${link.dataset.mailUser}@${link.dataset.mailDomain}`);
        });
        qsa('a[href]', footerMount).forEach((link) => {
          const href = link.getAttribute('href');
          if (href === '../index.html') link.setAttribute('href', './index.html');
          else if (href && href.startsWith('../index.html#')) link.setAttribute('href', href.replace('../index.html', ''));
          else if (href === '../LICENSES.md') link.setAttribute('href', './LICENSES.md');
          else if (href && href.startsWith('./') && href.endsWith('.html') && !href.startsWith('./blog/')) {
            link.setAttribute('href', `./blog/${href.slice(2)}`);
          }
        });

        bindFooterFilters(footerMount);
        initFooter();
      } catch (err) {
        console.error('Error loading footer partial:', err);
      }
    };

    await Promise.all([loadNav(), loadFooter()]);
  }

  /* Boot */
  function boot() {
    initLightfallBackdrop();
    initHeroStats();
    initHeroScrollFallback();
    initJournalControls();
    loadSharedPartials();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
