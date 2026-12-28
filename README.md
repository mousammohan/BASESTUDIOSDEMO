# Base Studios — studio portfolio site

**Live:** https://mousammohan.github.io/BASESTUDIOSDEMO/

Static HTML, CSS, JavaScript and SVG assets. No Node.js, API, database, dependencies or build step.

## Preview
```bash
git clone https://github.com/mousammohan/BASESTUDIOSDEMO.git
cd BASESTUDIOSDEMO
python3 -m http.server 8000
# open http://localhost:8000
```

Opening `index.html` directly in a browser also works. Links use relative paths.

## Deploy
Upload the extracted folder contents to any static hosting service. For Cloudflare Pages use no framework, no build command, and output directory `.`. GitHub Pages can publish the repository root. The `_headers` file is optional Cloudflare static security configuration.

## Inquiry form
Client-side validation and a copyable/downloadable project brief only. No data is transmitted or persistently stored; no inquiry reaches the studio. Replace this flow with a real delivery method when contact information is confirmed.

## Portfolio
The studio has no completed projects yet. A transparent launch-state portfolio replaces concept cards and case studies. Add approved completed client projects and real testimonials when available.

## Glass edition
All action buttons use rounded translucent surfaces, backdrop blur, fine borders and keyboard focus states. Navigation and form inputs have matching restrained styling. Portfolio and frontend-only inquiry behavior are unchanged. Inline Chromium previews were checked at 320, 390, 768 and 1440 pixels.

## Motion edition
Adds a finite kinetic logo sequence, word-by-word heading entrance, staggered scroll reveals, process line accents, glass button sweep, mobile menu entrance, pointer-responsive logo art (desktop only), and scroll progress. CSS and native JavaScript only; no packages, video assets, backend, or external requests. Reduced-motion preferences disable decorative animations. Inquiry remains a local brief generator, not a submission service.


## Favicon
Dedicated high-contrast basestudios symbol for browser tabs. Includes SVG, 16px and 32px PNG, multi-resolution ICO and 180px Apple touch icon. All paths are relative and require no backend.

## Full-screen mobile menu
The Menu button opens a native modal dialog with a deep brand-blue background, oversized uppercase navigation, fine dividers, arrows and a circular frosted close control. Includes staggered entrance, exit animation, keyboard focus containment, Escape, scroll locking and same-page navigation. Desktop navigation is unchanged.

## Responsive edition
Fluid layout adjustments for 320px mobile screens through 2560px desktop screens. Compact full-screen navigation is used at widths up to 1100px; larger screens retain the desktop navigation. Tablet portrait uses a stacked hero with paired graphic and copy, and compact phones use single-column forms and cards. Includes safe-area insets, landscape menu scrolling, 16px form input text, touch-friendly controls, fallback navigation without JavaScript, and reduced-motion support. Chromium viewport tests use the actual HTML/CSS/JS embedded into an offline test page. Physical device and Safari/Firefox testing have not been performed. All features remain frontend-only.

## Premium refinement
Adds a full-viewport brand wipe for deliberate long-distance section navigation (single-page site), adaptive light/dark/blue header and section transitions, local SVG grain, bounded desktop magnetic buttons, animated arrows, touch press feedback, blue text selection, and a one-time oversized footer wordmark reveal. Motion respects reduced-motion preferences. Three-step inquiry (details, scope, review) validates locally and preserves values while navigating; copy/download only. No new runtime dependencies or network services. Original visual identity, menu, favicon and launch-state portfolio retained. The previous Responsive Edition is unchanged.

Validation: inline Chromium rendering checked 14 viewport sizes from 320 to 2560 px, compact menu, full-screen transition, scroll tone, magnetic reset, inquiry validation/back/review/download and footer reveal. Direct browser URL navigation was blocked in the test environment; Safari, Firefox and physical devices were not tested.
