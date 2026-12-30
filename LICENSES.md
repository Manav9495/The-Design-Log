# Licenses

The Design Log is a **mixed-license, source-available** project — it is **not open source**. Different categories of content are licensed separately. Verbatim primary license texts live in [`LICENSES/`](LICENSES/).

Copyright (c) 2026 Manav Tyagi · manavportfolio.in · contact@manavportfolio.in

## 1 · Content-level license map

| Content | License | Text | Source |
|---|---|---|---|
| Site structure, curation, branding, original editorial copy, article pages (`blog/`), MP brand mark (`Images/logo/`) | ManavPortfolio Proprietary License | [`LICENSE`](LICENSE) · [`LICENSES/MANAVPORTFOLIO-PROPRIETARY.md`](LICENSES/MANAVPORTFOLIO-PROPRIETARY.md) | This project |
| Original web rendering code (`js/design-log.js`, `js/lightfall.js`, `css/all-css-files/design-log.css`, `css/all-css-files/lightfall.css`, `scripts/verify-ownership.py`) | PolyForm Noncommercial 1.0.0 | [`LICENSES/POLYFORM-NONCOMMERCIAL-1.0.0.txt`](LICENSES/POLYFORM-NONCOMMERCIAL-1.0.0.txt) | This project & [MP-Design-Rull-Book](https://github.com/Manav9495/MP-Design-Rull-Book) @ `95bde24` |
| Original design documentation & AI rules (`AGENTS.md`, `RULE-BOOK.md`) | CC BY-NC 4.0 | [`LICENSES/CC-BY-NC-4.0.txt`](LICENSES/CC-BY-NC-4.0.txt) | This project & [MP-Design-Rull-Book](https://github.com/Manav9495/MP-Design-Rull-Book) |
| Original illustrations, editorial banner art (`Images/editorial/*.jpg`), logos/favicons | CC BY-NC-ND 4.0 | [`LICENSES/CC-BY-NC-ND-4.0.txt`](LICENSES/CC-BY-NC-ND-4.0.txt) | Created for The Design Log (see `THIRD-PARTY-LICENSES.md` for AI-generated visual disclosure) |
| Third-party fonts, CDNs, and development-only `skills/` registry (122 skills) | Their original upstream licenses | [`THIRD-PARTY-NOTICES.md`](THIRD-PARTY-NOTICES.md) · [`THIRD-PARTY-LICENSES.md`](THIRD-PARTY-LICENSES.md) · [`LICENSES/third-party/`](LICENSES/third-party/) | Respective upstream projects |

## 2 · Compliance registry (MDB-IP-001)

| Resource | Type | Original creator | Source | License | Modified | Commercial use | Redistribution | Status |
|---|---|---|---|---|---|---|---|---|
| `index.html`, `blog/*.html`, `css/all-css-files/design-log.css`, `js/design-log.js`, `js/blog.js`, `js/seo.js` | Source code & editorial content | Manav Tyagi (ManavPortfolio) | This project | ManavPortfolio Proprietary / PolyForm Noncommercial 1.0.0 | Original | Requires written permission | Noncommercial viewing / per license | Verified |
| `js/lightfall.js`, `css/all-css-files/lightfall.css` | WebGL2 shader backdrop | Manav Tyagi (ManavPortfolio) | `MP-Design-Rull-Book/skills/lightfall/references/` @ `95bde24` | PolyForm Noncommercial 1.0.0 | Unmodified | Requires separate license | Noncommercial with notice | Verified |
| `Images/logo/logo.svg`, `Images/logo/favicon-manav.png`, `Images/logo/111.jpg` | Brand marks & author photo | Manav Tyagi | manavportfolio.in | ManavPortfolio Proprietary / CC BY-NC-ND 4.0 | Unmodified | Requires written permission | Restricted | Verified |
| `Images/editorial/hero-flagship.jpg`, `hero-design-log.webp`, `hero-design-log-fg.webp`, `footer-spire.webp` | Editorial banner & footer imagery (AI-generated in session; foreground cutout extracted via macOS Vision) | Generated via image-generator for Manav Tyagi | Local project asset | `LICENSE-REVIEW-REQUIRED` for commercial redistribution terms of model output; project editorial use only | Cutout-masked | Manual review | Manual review | Manual Review |
| `skills/` + `skills-lock.json` (122 skills, dev-only, excluded from deploy) | AI agent skills | Various — per `skills-lock.json` | [MP-Design-Rull-Book](https://github.com/Manav9495/MP-Design-Rull-Book) @ `95bde24` | Mixed per-skill upstream licenses | Unmodified (sync-check: 122 in sync) | Per individual skill license | Exclude from web deployment | Verified |
| Google Fonts (`Inter`, `Outfit`) | Web fonts (CDN) | Rasmus Andersson / Rodrigo Fuenzalida | https://fonts.google.com/ | SIL OFL 1.1 | Loaded from Google CDN | Allowed | Not redistributed locally | Verified |
| Legacy article page CDNs (`blog/*.html`: Bootstrap 5.3, Bootstrap Icons, Font Awesome 6.5, Animate.css, GSAP, EmailJS) | UI/animation/form libraries (CDN) | Upstream vendors | Public CDNs | See `THIRD-PARTY-NOTICES.md` | Loaded from CDN | Per upstream licenses | Not redistributed locally | Verified |

## 3 · Required Notice (PolyForm Noncommercial 1.0.0)

```text
Required Notice: Copyright © 2026 Manav Tyagi (https://manavportfolio.in)
```

## 4 · Commercial licensing

Contact **Manav Tyagi** at [contact@manavportfolio.in](mailto:contact@manavportfolio.in) or https://manavportfolio.in.
