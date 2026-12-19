# Shohan — Personal Visual Journal

A personal visual journal documenting places, photography, travel notes and moments worth keeping.

**Live website:** https://shahariernayemshohan-code.github.io/personal-website-/

## About the project

This is a lightweight, static website built with semantic HTML, CSS and vanilla JavaScript. It intentionally avoids a framework or build system so the site stays fast, straightforward to maintain and easy to host with GitHub Pages.

### Features

- Responsive editorial layout for desktop and mobile.
- Sticky navigation with active-section indication.
- Places and stories project gallery.
- Filterable photography archive.
- Accessible photo lightbox with keyboard navigation.
- Reduced-motion support and visible keyboard focus styles.
- Search and social metadata for sharing.

## Technology

- HTML5
- CSS (custom properties, Grid, Flexbox and responsive media queries)
- Vanilla JavaScript
- Google Fonts: Cormorant Garamond and DM Sans
- GitHub Pages hosting

## Run locally

No dependency installation or build step is required.

1. Clone the repository:
   `git clone https://github.com/shahariernayemshohan-code/personal-website-.git`
2. Open the project folder.
3. Start a local static server:
   `python -m http.server 8000`
4. Visit http://localhost:8000.

You can also open `index.html` directly, although a local server is closer to the hosted environment.

## Project structure

```text
.
├── .github/
│   └── workflows/
│       └── quality.yml
├── scripts/
│   └── check-site.mjs
├── index.html
├── styles.css
├── script.js
├── favicon.svg
└── photography assets
```

Photographs are currently stored in the repository root and referenced by relative paths from `index.html`. Keep filenames and letter casing unchanged unless the matching HTML reference is updated too.

## Quality checks

Run the project checks locally:

```bash
node scripts/check-site.mjs
node --check script.js
```

GitHub Actions runs these checks on pushes and pull requests. The checks cover required page files, local asset references, duplicate HTML attributes and IDs, image alternative text, key page elements and CSS brace balance.

## Making changes

- Work on a feature branch; avoid committing directly to `main`.
- Keep the visual identity and existing photography intact unless a change is intentional.
- Use semantic HTML and descriptive image alternative text.
- Test narrow mobile widths as well as desktop layouts.
- Respect `prefers-reduced-motion`.
- Do not commit API keys, passwords, private tokens or other secrets.
- Open a pull request and review the diff before merging.

See [CONTRIBUTING.md](CONTRIBUTING.md) for the contribution workflow.

## Deployment

The live site is published with GitHub Pages. Changes on a separate branch do not change the live website. Review and merge a pull request into the configured publishing branch before expecting production updates.

## Contact

- Website: https://shahariernayemshohan-code.github.io/personal-website-/
- GitHub: https://github.com/shahariernayemshohan-code
- Instagram: https://www.instagram.com/shaharier_nayem/
- Email: shahariernayemshohan@gmail.com
