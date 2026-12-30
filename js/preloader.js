/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/**
 * preloader.js — Shared Editorial Preloader Controller
 * Used across index.html and all 25 blog/*.html pages.
 * Sequence:
 *   1. "The Design Log" rises into view
 *   2. "Powered & designed by manavportfolio" rises beneath the hairline rule
 *   3. Both lines slide outward left/right as the split curtains open
 */

(() => {
  'use strict';

  const STEP_1_DELAY = 40;     // ms before "The Design Log" enters
  const STEP_2_DELAY = 520;    // ms before "Powered & designed by manavportfolio" enters
  const MIN_HOLD_MS = 1180;    // ms total hold before curtains may open
  const MAX_WAIT_MS = 1800;    // cap so slow assets never trap the user
  const EXIT_DURATION = 860;   // matches curtain transition + delay buffer

  const scriptSrc = document.currentScript && document.currentScript.src;
  const PARTIAL_URL = scriptSrc
    ? new URL('../common-html-files/preloader.html', scriptSrc).href
    : './common-html-files/preloader.html';

  const FALLBACK_MARKUP = `
    <div id="preloader" class="tdl-preloader" role="status" aria-live="polite">
      <span class="visually-hidden">Loading The Design Log</span>
      <div class="tdl-pl-curtain tdl-pl-curtain--left" aria-hidden="true"></div>
      <div class="tdl-pl-curtain tdl-pl-curtain--right" aria-hidden="true"></div>
      <div class="tdl-pl-seam" aria-hidden="true"></div>
      <div class="tdl-pl-stage" aria-hidden="true">
        <div class="tdl-pl-track tdl-pl-track--top">
          <div class="tdl-pl-item tdl-pl-brand">
            <svg class="tdl-pl-mark" viewBox="0 9 129 84" width="32" height="21" aria-hidden="true" focusable="false">
              <path fill="currentColor"
                d="M127.957 38.152c0 8.469-2.738 15.379-8.191 20.524-5.348 5.039-12.617 7.601-21.524 7.601H79.59v25.309H61.008V59.16L79.59 35.285v12.922h18.117c4.145 0 7.192-.894 9.031-2.609 1.793-1.715 2.664-4.121 2.664-7.446 0-3.25-.871-5.656-2.664-7.347-1.84-1.739-4.859-2.633-9.031-2.633H85.117l14.098-18.145c8.472.18 15.383 2.739 20.551 7.602 5.453 5.14 8.191 12.05 8.191 20.523ZM61.008 42.887 86.602 10.027H62.367l-1.359 1.817-21.035 28.355L17.223 10.051H0v81.535h18.605V42.707l21.469 27.152 20.934-26.972Z" />
            </svg>
            <span class="tdl-pl-title">The Design Log</span>
          </div>
        </div>
        <div class="tdl-pl-rule"></div>
        <div class="tdl-pl-track tdl-pl-track--bottom">
          <div class="tdl-pl-item tdl-pl-credit">
            <span class="tdl-pl-credit-label">Powered &amp; designed by</span>
            <span class="tdl-pl-credit-brand">manavportfolio</span>
          </div>
        </div>
      </div>
    </div>
  `;

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function revealBody() {
    document.body && document.body.classList.add('page-ready');
  }

  async function mountMarkup() {
    let mount = document.getElementById('preloader-placeholder');
    if (!mount) {
      mount = document.createElement('div');
      mount.id = 'preloader-placeholder';
      document.body.prepend(mount);
    }
    if (mount.querySelector('#preloader')) return mount.querySelector('#preloader');

    try {
      const res = await fetch(PARTIAL_URL, { cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      mount.innerHTML = await res.text();
    } catch {
      mount.innerHTML = FALLBACK_MARKUP;
    }

    mount.querySelectorAll('[data-tdl-icon="mp"]').forEach((el) => {
      const tpl = document.createElement('template');
      tpl.innerHTML = `<svg class="${el.dataset.tdlIconClass || 'tdl-pl-mark'}" viewBox="0 9 129 84" width="${el.dataset.tdlIconWidth || '32'}" height="${el.dataset.tdlIconHeight || '21'}" aria-hidden="true" focusable="false"><path fill="currentColor" d="M127.957 38.152c0 8.469-2.738 15.379-8.191 20.524-5.348 5.039-12.617 7.601-21.524 7.601H79.59v25.309H61.008V59.16L79.59 35.285v12.922h18.117c4.145 0 7.192-.894 9.031-2.609 1.793-1.715 2.664-4.121 2.664-7.446 0-3.25-.871-5.656-2.664-7.347-1.84-1.739-4.859-2.633-9.031-2.633H85.117l14.098-18.145c8.472.18 15.383 2.739 20.551 7.602 5.453 5.14 8.191 12.05 8.191 20.523ZM61.008 42.887 86.602 10.027H62.367l-1.359 1.817-21.035 28.355L17.223 10.051H0v81.535h18.605V42.707l21.469 27.152 20.934-26.972Z" /></svg>`;
      const node = tpl.content.firstElementChild;
      if (node) el.replaceWith(node);
    });

    return document.getElementById('preloader');
  }

  function runSequence(el) {
    if (!el || el.dataset.plRunning === 'true') return;
    el.dataset.plRunning = 'true';

    const start = performance.now();
    let opened = false;

    const openCurtains = () => {
      if (opened) return;
      opened = true;
      el.classList.add('is-opening');
      revealBody();
      setTimeout(() => {
        el.classList.add('is-done');
        el.removeAttribute('role');
        el.removeAttribute('aria-live');
      }, EXIT_DURATION);
    };

    requestAnimationFrame(() => {
      el.classList.add('is-entered');
      setTimeout(() => el.classList.add('is-step-1'), STEP_1_DELAY);
      setTimeout(() => el.classList.add('is-step-2'), STEP_2_DELAY);
    });

    const whenReady = new Promise((resolve) => {
      if (document.readyState === 'complete') resolve();
      else window.addEventListener('load', resolve, { once: true });
    });

    const cap = new Promise((resolve) => setTimeout(resolve, MAX_WAIT_MS));

    Promise.race([whenReady, cap]).then(() => {
      const elapsed = performance.now() - start;
      const remaining = Math.max(0, MIN_HOLD_MS - elapsed);
      setTimeout(openCurtains, remaining);
    });

    // Hard safety net so page can never stay covered
    setTimeout(openCurtains, MAX_WAIT_MS + MIN_HOLD_MS);
  }

  async function init() {
    revealBody();
    if (prefersReducedMotion()) {
      const existing = document.getElementById('preloader');
      if (existing) existing.classList.add('is-done');
      return;
    }

    const el = await mountMarkup();
    runSequence(el);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
