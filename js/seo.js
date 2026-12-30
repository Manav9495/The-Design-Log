/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/**
 * seo.js — Manav Tyagi Portfolio SEO Enhancer
 * -----------------------------------------------
 * Injects structured data (JSON-LD), canonical URLs,
 * Open Graph tags, Twitter Cards, and breadcrumb schemas
 * to maximize Google discoverability and ranking signals.
 *
 * HOW TO USE:
 *   Add <script src="/js/seo.js"></script> to every HTML page's <head>.
 */

(function () {
  "use strict";

  /* ============================================================
   * 1. SITE CONFIG — Edit these values to keep everything in sync
   * ============================================================ */
  const SITE = {
    name: "The Design Log",
    url: "https://manavportfolio.in",
    blogUrl: "https://manavportfolio.in/blogs",
    author: "Manav Tyagi",
    logo: "https://manavportfolio.in/blogs/Images/logo/favicon-manav.png",
    defaultImage: "https://manavportfolio.in/blogs/Images/editorial/hero-flagship.jpg",
    description:
      "The Design Log — UI/UX design patterns, design systems, AI workflows, and front-end craft by Manav Tyagi, UI/UX Designer.",
    jobTitle: "UI/UX Designer",
    sameAs: [
      "https://www.linkedin.com/in/manavtyagi0606/",
      "https://github.com/Manav9495",
    ],
    email: "mailto:contact@manavportfolio.in",
  };

  /* ============================================================
   * 2. HELPER UTILITIES
   * ============================================================ */

  /** Injects a <script type="application/ld+json"> block into <head> */
  function injectSchema(schemaObj) {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(schemaObj, null, 2);
    document.head.appendChild(script);
  }

  /** Creates or updates a <meta> tag by name or property */
  function setMeta(attr, key, content) {
    if (!content) return;
    let el = document.querySelector(`meta[${attr}="${key}"]`);
    if (!el) {
      el = document.createElement("meta");
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  /** Creates or updates a <link> tag by rel */
  function setLink(rel, href) {
    if (!href) return;
    let el = document.querySelector(`link[rel="${rel}"]`);
    if (!el) {
      el = document.createElement("link");
      el.setAttribute("rel", rel);
      document.head.appendChild(el);
    }
    el.setAttribute("href", href);
  }

  /** Returns the full canonical URL for the current page */
  function getCanonical() {
    const path = window.location.pathname;
    const clean = path.replace(/^\/blogs(?=\/|$)/, "").replace(/\/index\.html$/, "/").replace(/\/$/, "");
    return clean ? SITE.blogUrl + clean : SITE.blogUrl + "/";
  }

  /** Detects the current page type based on URL pathname */
  function getPageType() {
    const path = window.location.pathname;
    if (path === "/" || path.includes("index.html")) return "home";
    if (path.includes("project")) return "projects";
    if (path.includes("about")) return "about";
    if (path.includes("blogs") || path.includes("blog")) return "blog";
    if (path.includes("case-study") || path.includes("study-")) return "casestudy";
    if (path.includes("speciality")) return "speciality";
    if (path.includes("certifications")) return "certifications";
    if (path.includes("contact")) return "contact";
    return "other";
  }

  /* ============================================================
   * 3. CANONICAL URL — Prevents duplicate content penalty
   * ============================================================ */
  function injectCanonical() {
    setLink("canonical", getCanonical());
  }

  /* ============================================================
   * 4. OPEN GRAPH + TWITTER CARD TAGS
   * ============================================================ */
  function injectSocialMeta() {
    const title = document.title || SITE.name;
    const desc =
      document.querySelector('meta[name="description"]')?.getAttribute("content") ||
      SITE.description;
    const canonical = getCanonical();

    // Skip overwriting social meta on pages with complete static Open Graph tags
    if (document.getElementById("tdl-static-schema")) return;

    // Open Graph
    setMeta("property", "og:type", "website");
    setMeta("property", "og:site_name", SITE.name);
    setMeta("property", "og:url", canonical);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", desc);
    setMeta("property", "og:image", SITE.defaultImage);
    setMeta("property", "og:image:width", "1200");
    setMeta("property", "og:image:height", "630");
    setMeta("property", "og:locale", "en_IN");

    // Twitter Card
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", desc);
    setMeta("name", "twitter:image", SITE.defaultImage);
  }

  /* ============================================================
   * 5. PERSON SCHEMA — Tells Google who owns this site
   * ============================================================ */
  function injectPersonSchema() {
    injectSchema({
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": SITE.url + "/#person",
      name: SITE.author,
      url: SITE.url,
      image: {
        "@type": "ImageObject",
        url: SITE.defaultImage,
        width: 1200,
        height: 630,
      },
      jobTitle: SITE.jobTitle,
      description: SITE.description,
      email: SITE.email,
      sameAs: SITE.sameAs,
      knowsAbout: [
        "UI/UX Design",
        "Web Design",
        "Web Development",
        "Graphic Design",
        "Brand Identity",
        "Design Systems",
        "Figma",
        "HTML",
        "CSS",
        "JavaScript",
      ],
    });
  }

  /* ============================================================
   * 6. WEBSITE SCHEMA — Enables Google Sitelinks Search Box
   * ============================================================ */
  function injectWebsiteSchema() {
    injectSchema({
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": SITE.url + "/#website",
      url: SITE.url,
      name: SITE.name,
      description: SITE.description,
      publisher: {
        "@id": SITE.url + "/#person",
      },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: SITE.url + "/?q={search_term_string}",
        },
        "query-input": "required name=search_term_string",
      },
      inLanguage: "en-IN",
    });
  }

  /* ============================================================
   * 7. WEBPAGE SCHEMA — Describes the current page
   * ============================================================ */
  function injectWebPageSchema() {
    const canonical = getCanonical();
    const title = document.title || SITE.name;
    const desc =
      document.querySelector('meta[name="description"]')?.getAttribute("content") ||
      SITE.description;

    injectSchema({
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": canonical + "#webpage",
      url: canonical,
      name: title,
      description: desc,
      isPartOf: { "@id": SITE.url + "/#website" },
      about: { "@id": SITE.url + "/#person" },
      inLanguage: "en-IN",
      dateModified: new Date().toISOString().split("T")[0],
    });
  }

  /* ============================================================
   * 8. BREADCRUMB SCHEMA — Shows path in Google search results
   * ============================================================ */
  function buildBreadcrumbs() {
    const path = window.location.pathname;
    const pageType = getPageType();

    const crumbs = [
      { name: "Home", url: SITE.url + "/" },
    ];

    if (pageType === "casestudy") {
      crumbs.push({ name: "Projects", url: SITE.url + "/project.html" });
      // Try to extract case study title from <h1> or <title>
      const h1 = document.querySelector("h1");
      const caseTitle = h1
        ? h1.textContent.trim().substring(0, 60)
        : document.title.replace(/ \| .*$/, "").trim();
      crumbs.push({ name: caseTitle, url: SITE.url + path });
    } else if (pageType === "projects") {
      crumbs.push({ name: "Projects", url: SITE.url + "/project.html" });
    } else if (pageType === "about") {
      crumbs.push({ name: "About", url: SITE.url + "/about.html" });
    } else if (pageType === "blog") {
      crumbs.push({ name: "Journal", url: SITE.blogUrl + "/#journal" });
    } else if (pageType === "certifications") {
      crumbs.push({ name: "Certifications", url: SITE.url + "/main-certifications.html" });
    } else if (pageType === "speciality") {
      crumbs.push({ name: "Speciality", url: SITE.url + "/speciality.html" });
    }

    if (crumbs.length <= 1) return; // Don't inject for homepage

    injectSchema({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((crumb, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: crumb.name,
        item: crumb.url,
      })),
    });
  }

  /* ============================================================
   * 9. PROFILE PAGE SCHEMA — For the home / about pages
   * ============================================================ */
  function injectProfileSchema() {
    injectSchema({
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      "@id": SITE.url + "/#profilepage",
      url: SITE.url,
      name: "Manav Tyagi — UI/UX Designer Portfolio",
      description: SITE.description,
      mainEntity: { "@id": SITE.url + "/#person" },
      dateModified: new Date().toISOString().split("T")[0],
    });
  }

  /* ============================================================
   * 10. CREATIVE WORK (PORTFOLIO) SCHEMA — For projects page
   * ============================================================ */
  function injectCreativeWorkSchema() {
    injectSchema({
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": SITE.url + "/project.html#collection",
      url: SITE.url + "/project.html",
      name: "Portfolio Projects — Manav Tyagi",
      description:
        "A curated collection of UI/UX design, web development, and branding projects by Manav Tyagi.",
      creator: { "@id": SITE.url + "/#person" },
      inLanguage: "en-IN",
    });
  }

  /* ============================================================
   * 11. EXTRA SEO-BOOSTING TAGS
   * ============================================================ */
  function injectExtraMetaTags() {
    // Theme color for mobile browsers
    setMeta("name", "theme-color", "#050505");

    // Geo targeting
    setMeta("name", "geo.region", "IN");
    setMeta("name", "geo.placename", "India");

    // Revisit after (soft crawl hint)
    setMeta("name", "revisit-after", "7 days");

    // Language
    setMeta("name", "language", "English");

    // Rating (for search engines)
    setMeta("name", "rating", "general");
  }

  /* ============================================================
   * 12. ORCHESTRATOR — Runs everything based on page type
   * ============================================================ */
  function init() {
    const pageType = getPageType();

    // Always run these on every page
    injectCanonical();
    injectSocialMeta();
    injectExtraMetaTags();
    // Avoid duplicating JSON-LD when the page ships static schema
    if (document.getElementById("tdl-static-schema")) return;

    injectPersonSchema();
    injectWebsiteSchema();
    injectWebPageSchema();
    buildBreadcrumbs();

    // Page-specific schemas
    if (pageType === "home") {
      injectSchema({
        "@context": "https://schema.org",
        "@type": "Blog",
        "@id": SITE.blogUrl + "/#blog",
        url: SITE.blogUrl + "/",
        isPartOf: { "@id": SITE.url + "/#website" },
        name: SITE.name,
        description: SITE.description,
        author: { "@id": SITE.url + "/#person" },
        publisher: { "@id": SITE.url + "/#person" },
        inLanguage: "en-IN",
      });
    } else if (pageType === "projects") {
      injectCreativeWorkSchema();
    }
  }

  // Run as early as possible — no need to wait for DOMContentLoaded
  // for meta/script injection, but we need <head> to exist.
  if (document.head) {
    init();
  } else {
    document.addEventListener("DOMContentLoaded", init);
  }
})();
