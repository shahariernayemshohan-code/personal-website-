# Contributing

Thanks for helping improve Shohan's Personal Visual Journal.

## Before making changes

1. Create a branch from the current `main` branch.
2. Keep the existing photography and content unless the change explicitly requires otherwise.
3. Prefer small, focused changes that are easy to review.

## Development

This is a static HTML, CSS and JavaScript project. No package manager or build step is required.

Run a local server:

```bash
python -m http.server 8000
```

Then open http://localhost:8000.

## Before opening a pull request

Run:

```bash
node scripts/check-site.mjs
node --check script.js
```

Also check:

- Desktop and mobile layouts.
- Navigation links and active states.
- Archive filters and photo lightbox controls.
- Keyboard navigation and reduced-motion behavior.
- Browser console for errors.
- That every changed local image, stylesheet and script path exists.

## Pull requests

Describe the reason for the change, summarize the implementation and include screenshots for visual changes where possible. Do not include secrets, private tokens or unrelated generated files.
