# Third-Party Licenses

Directory-level summary of third-party licenses in **The Design Log**. Full upstream texts copied verbatim from `MP-Design-Rull-Book` live under [`LICENSES/third-party/`](LICENSES/third-party/).

| Resource / Directory | License | Upstream / Source | Redistribution Note |
|---|---|---|---|
| `LICENSES/third-party/` | Various upstream licenses (MIT, Apache-2.0, CC BY 4.0, etc.) | Copied verbatim from `Manav9495/MP-Design-Rull-Book` @ `95bde24` | Do not edit or remove |
| `skills/*` (122 managed skills) | Per-skill upstream licenses (mixed; check `skills/<id>/LICENSE*`) | `Manav9495/MP-Design-Rull-Book` @ `95bde24` (`skills-lock.json`) | Development-only; excluded from web deploy |
| Google Fonts (`Inter`, `Outfit`) | SIL OFL 1.1 | https://fonts.google.com/ | Loaded remotely via Google Fonts CDN |
| Vanilla ports of `CountUp` (`js/design-log.js`) & `ChapterRail` (`js/common-loader.js`, `css/all-css-files/blog-page.css`) | MIT + Commons Clause v1.0 (`LICENSES/third-party/DavidHDev-react-bits-MIT-Commons-Clause.md`) | `DavidHDev/react-bits` @ `957dd1c` (© 2026 David Haz) | Free in websites/apps; do not sell, sublicense, or redistribute components themselves (including ports) |
| `blog/*.html` CDN libs (Bootstrap 5.3, Bootstrap Icons, Font Awesome 6.5, Animate.css, GSAP, EmailJS) | MIT / CC BY 4.0 / SIL OFL 1.1 / Hippocratic 2.1 / GreenSock / Vendor SDK | Public CDNs | Loaded remotely; not bundled locally |

## Needs manual ownership / license review (`LICENSE-REVIEW-REQUIRED`)

- `Images/editorial/hero-flagship.jpg`, `hero-design-log.webp`, `hero-design-log-fg.webp`, `footer-grid.webp` — AI-generated editorial artwork (foreground cutout derived with macOS Vision) produced in this workspace for **The Design Log**. Confirm commercial/redistribution terms under the generating service's Terms of Service before redistributing outside this site.
- Legacy `Images/blog-banner-img/blogs-banner/blog-*.png` — Verify individual creation/tool provenance prior to external redistribution or commercial licensing.
- `Animate.css` (on legacy `blog/*.html` pages) — Review Hippocratic License 2.1 compatibility if used commercially or redistributed.
