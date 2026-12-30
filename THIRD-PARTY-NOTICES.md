# Third-Party Notices

This file documents third-party fonts, libraries, and development-only skills referenced or bundled in **The Design Log**. Original copyright notices and upstream licenses remain intact and are never replaced by a ManavPortfolio license.

## Runtime dependencies (loaded from CDN — not redistributed locally)

### Main page (`index.html`)
- **Inter** — Rasmus Andersson · https://rsms.me/inter/ · SIL Open Font License 1.1 (loaded via Google Fonts)
- **Outfit** — Rodrigo Fuenzalida / On Brand · https://github.com/Outfitio/Outfit-Fonts · SIL Open Font License 1.1 (loaded via Google Fonts)
- Inline UI icons in `index.html` are minimal hand-authored SVG paths (no external icon font loaded on the main page).

### Legacy article pages (`blog/*.html`)
- **Bootstrap 5.3.3** — The Bootstrap Authors · https://getbootstrap.com/ · MIT License
- **Bootstrap Icons 1.10.5** — The Bootstrap Authors · https://icons.getbootstrap.com/ · MIT License
- **Font Awesome 6.5.0 Free** — Fonticons, Inc. · https://fontawesome.com/ · CC BY 4.0 (icons) / SIL OFL 1.1 (fonts) / MIT (code)
- **Animate.css 4.1.1** — Daniel Eden · https://animate.style/ · Hippocratic License 2.1 (check commercial terms before redistribution)
- **GSAP + ScrollTrigger** — GreenSock · https://gsap.com/ · GreenSock Standard "no charge" license (note: Club/commercial terms apply to specific paid plugins/uses; review current Webflow/GSAP license)
- **EmailJS Browser SDK v4** — EmailJS · https://www.emailjs.com/ · Proprietary service SDK (runtime CDN only)

## Development-only skill registry (`skills/`)

This repository includes a managed copy of the canonical 122-skill registry from [Manav9495/MP-Design-Rull-Book](https://github.com/Manav9495/MP-Design-Rull-Book) @ `95bde24` (excluded from public web deployment via `.vercelignore`).

- Each skill preserves its own `LICENSE*` file inside `skills/<id>/` where supplied upstream.
- Full upstream third-party license texts are preserved in [`LICENSES/third-party/`](LICENSES/third-party/).
- Notable attribution requirement: **`unslop`** by Damir Sokolovsky ([@heydamir](https://x.com/heydamir), https://heydamir.design/unslop) — CC BY 4.0.
- For individual skill provenance and hashes, see [`skills-lock.json`](skills-lock.json).
