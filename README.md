<!-- MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. -->
# The Design Log

Editorial UI/UX design and technology journal by **Manav Tyagi** — live at [manavportfolio.in/blogs/](https://manavportfolio.in/blogs/), powered by [manavportfolio.in](https://manavportfolio.in).

## Structure

- `index.html` — Main journal page (framed hero carousel, topic filters, sort, live search, 3×3 paginated grid, asymmetric bento band, rounded dark footer, WebGL2 Lightfall backdrop).
- `css/all-css-files/design-log.css` — Portfolio-tokenized stylesheet implementing Liquid Glass surfaces, unified `.cs-section-header` headers, Unslop typography/spacing, and Rule Book breakpoints (`991.98` / `767.98` / `575.98`).
- `css/all-css-files/lightfall.css` & `js/lightfall.js` — WebGL2 Lightfall backdrop from `MP-Design-Rull-Book`.
- `js/blog.js` — Canonical `blogPosts` data array (25 articles) shared with legacy pages.
- `js/design-log.js` — Carousel, filtering, sorting (`moveBefore` + View Transitions), live search, pagination, mobile drawer, Lightfall mount, and newsletter validation.
- `js/seo.js` — Canonical, Open Graph, Twitter Card, and JSON-LD enhancement.
- `blog/` — 25 full-length articles (`1st-blog.html` – `25th-blog.html`).
- `Images/editorial/` — Custom dark editorial visuals matched to `#050505`, `#200608`, `#ff5757`, and `#f5f1e8`.
- `sitemap.xml` & `robots.txt` — Search and AI crawler discovery files.
- `skills/` & `skills-lock.json` — Development-only 122-skill registry synced from [MP-Design-Rull-Book](https://github.com/Manav9495/MP-Design-Rull-Book) (`95bde24`), excluded from deployment.

## Project structure

This design blog is one of four linked projects under the `manavportfolio.in` domain:

- **The Design Log/** — the design blog, live at `https://manavportfolio.in/blogs/`. Its `sitemap.xml` and `robots.txt` reference `https://manavportfolio.in/blogs/`, and the nav/footer link back to the portfolio. It is also linked from the portfolio's navigation (button `/blogs/`).
- **My CV/** — the portfolio website itself at `https://manavportfolio.in/`. Source lives in the `My CV` repository; case studies, design systems, and the shared UI engine are managed there. The portfolio links out to the blog from `index.html`, `contact.html`, `projects.html`, and the shared nav in `js/common-ui.js` (`/blogs/` button).
- **manav-digital-cv/** — the digital CV, live at `https://manavportfolio.in/cv/`. Its `index.html` declares `https://manavportfolio.in/cv/` as the canonical/OG URL and links back to the portfolio root. It is also linked from the portfolio's `index.html`, `contact.html`, `projects.html`, and the shared nav in `js/common-ui.js` (button `/cv/`).
- **manavportfolio-digital-pdf/** — the digital PDF, live at `https://manavportfolio.in/digital-pdf/`. Its `index.html` declares `https://manavportfolio.in/digital-pdf/` as the canonical URL and links back to the portfolio root. It is also linked from the portfolio's `index.html`, `contact.html`, `projects.html`, and the shared nav in `js/common-ui.js` (button `/digital-pdf/`). The PDF download works the same way as `manav-digital-cv`: a `download` attribute on the `<a>` tag triggers a browser save of the A4 PDF.

## Local Preview

```bash
node scripts/serve.mjs
```

Open `http://127.0.0.1:4173/blogs/`. Internal asset and article links use portable relative paths (`./` from `index.html`, `../` inside `blog/*.html`), so plain static servers (`python3 -m http.server`, VS Code Live Server) and production (`https://manavportfolio.in/blogs/`) both work without rewriting.

## Rule Book & Checks

See [`RULE-BOOK.md`](RULE-BOOK.md) and [`AGENTS.md`](AGENTS.md).

```bash
python3 scripts/verify-ownership.py
node "../MP-Design-Rull-Book/scripts/sync-skills.mjs" "The Design Log"
```

## License

Source-available under a mixed-license structure — **not open source**. See [`LICENSE`](LICENSE), [`NOTICE`](NOTICE), [`LICENSES.md`](LICENSES.md), [`THIRD-PARTY-NOTICES.md`](THIRD-PARTY-NOTICES.md), and [`THIRD-PARTY-LICENSES.md`](THIRD-PARTY-LICENSES.md).

Copyright (c) 2026 Manav Tyagi · manavportfolio.in · contact@manavportfolio.in
