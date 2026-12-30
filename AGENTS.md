# The Design Log — Workspace Rules

## MANDATORY FIRST RULE: License & IP compliance (MDB-IP-001)

Apply this before every other instruction, skill, or task, even when licensing is not mentioned.

Before importing or reusing any skill, library, font, image, icon, asset, prompt, or external resource:

1. Identify its creator, source URL, and license.
2. Import and preserve its license text, copyright notice, and attribution.
3. Record commercial-use, modification, and redistribution restrictions.
4. Never replace a third-party license with a ManavPortfolio license.
5. If the license is unclear, mark it `LICENSE-REVIEW-REQUIRED` and stop until resolved.

Never assume publicly accessible content is free to use.

- Rule book source: **MP-Design-Rull-Book** (`https://github.com/Manav9495/MP-Design-Rull-Book` @ `95bde24`)
- Project license registry: `LICENSE`, `NOTICE`, `LICENSES.md`, `THIRD-PARTY-NOTICES.md`, `THIRD-PARTY-LICENSES.md`, `LICENSES/`

## Quick Non-Negotiables

- **Common CSS first:** shared tokens, Liquid Glass recipes (`.cs-glass-card`, `.cs-glass-bezel`), unified section headers (`.cs-section-*`), and reduced-motion rules live in `css/all-css-files/design-log.css` (main page) and `css/common-css/common.css` (legacy `blog/*.html` pages); `css/all-css-files/lightfall.css` owns the WebGL2 mount container.
- **Common JS first:** `js/lightfall.js` owns the WebGL2 Lightfall engine; `js/blog.js` is the single source of truth for `blogPosts`; `js/design-log.js` drives carousel, filtering, sorting, search, pagination, and Lightfall init with idempotency guards.
- **Tokens first:** use `:root` tokens (`--primary-bg: #050505`, `--secondary-bg: #0c0c0f`, `--accent-color: #ff5757`, `--accent-rgb: 255, 87, 87`, `--text-primary: #f5f1e8`, `--cs-muted: #b5b0a6`). No competing palette.
- **Unified section headers:** `.cs-section-header` → `.cs-section-label` + `<h2 class="cs-section-title">` + `<p class="cs-section-desc">`. Natural-case titles; wrapping eyebrow pills (`min-width: 0; white-space: normal`).
- **Apple Liquid Glass UI:** single-layer blur + hairline border + inset specular highlight + depth shadow. Never stack glass inside glass. Keep text high contrast.
- **Unslop standards:** 4px spacing scale, weights 400–600, solid heading text (no gradient text), zero `transition: all`, zero emoji icons, zero card image scale-zooms, `tabular-nums`, short honest copy, zero unverified claims.
- **No dead host-specific analytics:** do not re-add `/_vercel/insights/script.js` or `/_vercel/speed-insights/script.js`.
- **Breakpoints only:** `991.98px`, `767.98px`, `575.98px`. Test at 1440, 1280, 992, 768, and 390 px.
- **Role & identity consistency:** Manav Tyagi · `UI/UX Designer` · `contact@manavportfolio.in` · `https://www.linkedin.com/in/manavtyagi0606/` · `https://github.com/Manav9495`.
- **Accessibility:** semantic landmarks, one `<h1>`, skip link, `:focus-visible`, ≥ 44×44 px touch targets on mobile, `aria-current`, live announcements, `prefers-reduced-motion: reduce`.
- **Skills are managed copies:** edit skills in `MP-Design-Rull-Book`, then run `node scripts/sync-skills.mjs --apply "The Design Log"`. Never hand-edit `skills/`.

Copyright (c) 2026 Manav Tyagi · manavportfolio.in · contact@manavportfolio.in
