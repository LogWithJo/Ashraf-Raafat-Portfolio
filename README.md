# Ashraf Raafat Executive Compliance Portfolio

> A bilingual professional portfolio for Ashraf Raafat, presenting his social insurance, HR compliance, and government relations experience.

## Table of Contents

1. [Overview](#overview)
2. [Demo and Screenshots](#demo-and-screenshots)
3. [Technology](#technology)
4. [Prerequisites](#prerequisites)
5. [Getting Started](#getting-started)
6. [Project Structure](#project-structure)
7. [Architecture and Conventions](#architecture-and-conventions)
8. [Navigation](#navigation)
9. [Styling and Design](#styling-and-design)
10. [Build and Deployment](#build-and-deployment)
11. [Performance and Accessibility](#performance-and-accessibility)
12. [Browser Support](#browser-support)
13. [Contributing](#contributing)
14. [Troubleshooting](#troubleshooting)
15. [Credits](#credits)

---

## Overview

This static portfolio presents Ashraf Raafat's professional profile as a Social Insurance and Government Relations Section Head in Cairo, Egypt. It is designed for prospective employers and professional contacts.

The page includes a career summary and impact metrics, work history, areas of expertise, skills and tools, education, and contact links. Visitors can switch between English and Arabic, left-to-right and right-to-left layouts, and light and dark themes. The selected language and theme are saved in browser local storage.

## Demo and Screenshots

The repository does not specify a hosted demo. Open `index.html` locally to view the portfolio. Design reference variants and the design system are included under `resources/stitch_ashraf_raafat_executive_portfolio/`.

## Technology

- Semantic HTML5 for page content and navigation
- CSS for responsive layout, light and dark themes, and reduced-motion handling
- Vanilla JavaScript for translations, preferences, contact links, mobile navigation, scroll indicators, and motion effects
- Google Fonts: Plus Jakarta Sans and Cairo

There is no framework, package manager, or build step; the site is served as static files.

## Prerequisites

A modern web browser is sufficient to view the site. For local development, use any static file server; no Node.js installation or dependency installation is required.

## Getting Started

1. Clone or download this repository.
2. Serve the project root with a local static server, or open `index.html` in a browser.
3. If using a static server, open the URL it provides. Keep the relative `assets/` paths intact so styles, scripts, portrait, and CV load correctly.

For example, with Python installed:

```sh
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Project Structure

```text
.
├── index.html                 # Single-page portfolio markup
├── assets/
│   ├── css/
│   │   └── styles.css         # Responsive styles, themes, and motion preferences
│   ├── cv/
│   │   └── Ashraf-Raafat-CV.pdf # CV offered for download
│   ├── img/
│   │   └── resource-2.jpg     # Profile portrait
│   └── js/
│       ├── config.js          # Contact details and asset paths
│       ├── content.js         # English and Arabic interface content
│       └── main.js            # Interactive behavior
└── resources/
    ├── ashraf-raafat-resume-8.pdf # Source resume document
    ├── readme.template.md     # Structural guide used to write this README
    └── stitch_ashraf_raafat_executive_portfolio/ # Design references and HTML variants
```

The page is organized as one HTML document, with presentation, content, and site settings kept in separate asset files. Add page sections in `index.html`, styles in `assets/css/styles.css`, shared behavior in `assets/js/main.js`, localized strings in both language maps in `assets/js/content.js`, and contact or asset settings in `assets/js/config.js`.

## Architecture and Conventions

`index.html` contains the complete page structure. Elements marked with `data-i18n`, `data-i18n-aria`, or `data-i18n-alt` are populated from the English or Arabic maps in `assets/js/content.js`. Contact anchors and downloadable assets are populated from `window.PORTFOLIO_CONFIG` in `assets/js/config.js` by `assets/js/main.js`.

Keep both language maps aligned when adding user-facing text. Use the existing section IDs for same-page navigation and preserve meaningful labels and alternative text for interactive and visual content. There is no configured formatter, linter, import alias, commit convention, or branching policy.

## Navigation

This is a single-page site with anchor navigation; it does not use a client-side routing library. The desktop and mobile navigation link to these sections:

| Anchor | Content |
| --- | --- |
| `#about` | Professional profile |
| `#experience` | Career history |
| `#what-i-do` | Core expertise |
| `#skills` | Skills and tools |
| `#education` | Education |
| `#contact` | Contact options |

The script marks the current section while scrolling. The mobile menu opens from the header and closes after a link is selected, on Escape, or when clicking outside it.

## Styling and Design

The site uses custom CSS rather than a component library. CSS variables define the colors, spacing, content width, typography, border radius, and motion. Breakpoints at 900px, 680px, and 380px adapt the page layout for smaller screens. English uses Plus Jakarta Sans; Arabic uses Cairo and switches the document direction to RTL. The theme toggle switches between light and dark color variables, initially following the operating system preference unless a saved choice exists.

## Build and Deployment

There is no build command or generated output directory. Deploy the project by publishing the repository's static files with `index.html` at the site root and preserving the `assets/` paths. No hosting provider, deployment workflow, or release process is configured in this repository.

## Performance and Accessibility

The page uses semantic landmarks, a skip-to-content link, labeled navigation and controls, visible keyboard focus, and alternative text for the portrait. Responsive layouts and reduced-motion CSS support are included. JavaScript reveals content and animates impact figures when supported; content remains available without those enhancements. The stylesheet honors `prefers-reduced-motion`. Google Fonts are loaded from Google's font service, so those font files require an internet connection; system sans-serif fallbacks are defined.

## Browser Support

No Browserslist or explicit browser version policy is present. The site targets modern browsers with support for CSS custom properties, `matchMedia`, and `IntersectionObserver`; if `IntersectionObserver` is unavailable, content remains visible and counters display without scroll-triggered animation.

## Contributing

Changes can be made directly to the static files in this repository. Keep the English and Arabic content consistent, retain responsive and RTL behavior, and verify that relative links to the CV and portrait still work. No issue template, pull request checklist, or code of conduct is included.

## Troubleshooting

- **Styles or images are missing:** Serve the project root and check that the `assets/` directory remains alongside `index.html`.
- **The CV download does not open:** Confirm that `assets/cv/Ashraf-Raafat-CV.pdf` exists and that `cvPath` in `assets/js/config.js` points to it.
- **The language or theme does not persist:** The site stores these preferences in browser local storage. If storage is disabled or blocked, the controls still work for the current page session, but the selection is not saved.
- **Arabic web fonts do not load:** The page requests Google Fonts; check network access. A sans-serif fallback remains available.

## Credits

Portfolio content, contact configuration, and visual assets are specific to Ashraf Raafat. The interface loads Plus Jakarta Sans and Cairo from Google Fonts. No separate license file or third-party code attribution is present in the repository.
