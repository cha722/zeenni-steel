# Zeenni Steel website

Plain HTML, CSS and JavaScript. The finished site is in `docs/`; any web host can serve that folder as is.

## Publish
- **GitHub Pages:** Settings, Pages, Deploy from a branch, `main`, folder `/docs`.
- **Existing hosting:** upload the contents of `docs/` (including `.htaccess`, which redirects the old `.php` addresses). Keep the server's `controllers/` folder: the contact, job application and newsletter forms post to it. Where it is missing, the forms offer an email instead.

## Edit
1. `npm install`
2. Change text in `tools/content.mjs`, styles in `src/style.css`, animation in `src/app.js`.
3. `npm run build` rebuilds the pages; `npm run dev` previews them.
4. `npm run pdf` rebuilds the company profile (needs Playwright with Chromium, Python, Pillow and pypdf).

## Logo
The company's existing logo, redrawn as exact vectors. `brand/` holds the SVG files and `brand/png/` holds PNG versions. Red is `#C3262E`, ink is `#14171A`.
`python3 tools/logo.py` writes the SVG files again.

## Third-party
Archivo (SIL Open Font License), GSAP, three.js, Lenis.
