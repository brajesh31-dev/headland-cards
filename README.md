# Headland Cards

A collection of interactive image reveals and disclosures for the open web. The first study, **Expand Image Cards**, uses three photo-led panels to present coastal routes. Select a panel to grow it, zoom the photograph and reveal its note and link. On small screens the panels stack into a vertical accordion.

- [Live gallery](https://brajesh31-dev.github.io/headland-cards/)
- [Full Expand Image Cards demo](https://brajesh31-dev.github.io/headland-cards/expand-image-cards/full.html)
- [Expand Image Cards API](expand-image-cards/README.md)
- [Tide Archive API](tide-archive/README.md)
- [Accessibility and motion](docs/ACCESSIBILITY.md)

## Local use

Serve the checkout with `python -m http.server 8765` and open `http://localhost:8765`. There is no frontend build step or third-party runtime.

```sh
node --test tests/engine.test.js
python -m pip install playwright
python -m playwright install chromium
python tests/browser.py
```

## Distribution

Components live in top-level folders. The flagship has its own npm-compatible manifest for GitHub Packages; public npmjs.com is not a required channel. Check the repository's releases or package page for confirmed availability. The gallery loads the same standalone component used by the full demo.

## License

MIT for project source. Demo artwork was generated for this project and is not part of the component package.
