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
    if (statPosts) statPosts.textContent = String(posts.length);
    if (statTopics) statTopics.textContent = String(topics.size);
    if (statMinutes) statMinutes.textContent = `${totalMinutes}m`;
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
        const res = await fetch('./common-html-files/nav.html');
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        navMount.innerHTML = await res.text();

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
        const res = await fetch('./common-html-files/footer.html');
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        footerMount.innerHTML = await res.text();

        qsa('img[src^="../Images/"]', footerMount).forEach((img) => {
          img.setAttribute('src', img.getAttribute('src').replace('../Images/', './Images/'));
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
