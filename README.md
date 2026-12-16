# Headland Cards

[Live gallery](https://brajesh31-dev.github.io/headland-cards/) · [Install guide](docs/COLLECTION-RELEASE.md) · [GitHub Releases](https://github.com/brajesh31-dev/headland-cards/releases) · [Discussions](https://github.com/brajesh31-dev/headland-cards/discussions)

Six browser-native components for choosing, browsing and revealing information. Try them in the light-theme gallery, where each preview plays on its own and stays interactive. The separate full page uses exactly the same component files.

| Component | What it does | Demo |
| --- | --- | --- |
| [Expand Image Cards](expand-image-cards/README.md) | Widens one image, zooms its crop and reveals a link | [Open](https://brajesh31-dev.github.io/headland-cards/expand-image-cards/full.html) |
| [Tide Archive](tide-archive/README.md) | Expands one of five specimen panels on hover, focus or tap | [Open](https://brajesh31-dev.github.io/headland-cards/tide-archive/full.html) |
| [Quay Notes](quay-notes/README.md) | Opens numbered questions and highlights exact phrases in answers | [Open](https://brajesh31-dev.github.io/headland-cards/quay-notes/full.html) |
| [Shoreline FAQ](shoreline-faq/README.md) | Native, multi-open question list that works without JavaScript | [Open](https://brajesh31-dev.github.io/headland-cards/shoreline-faq/full.html) |
| [Wayfinder Questions](wayfinder-questions/README.md) | Searches authored field answers locally without a network request | [Open](https://brajesh31-dev.github.io/headland-cards/wayfinder-questions/full.html) |
| [Survey Steps](survey-steps/README.md) | Reveals a process step and slides its illustration into view | [Open](https://brajesh31-dev.github.io/headland-cards/survey-steps/full.html) |

## Install and reuse

Each component has a top-level folder with HTML, JavaScript, CSS and its npm-compatible manifest. Use its separate GitHub Package, or use `npm i @brajesh31-dev/headland-cards` once [GitHub Packages is configured](docs/COLLECTION-RELEASE.md). The umbrella provides named component and CSS subpaths; there is no runtime dependency. Public npmjs.com is not required.

The [GitHub release](https://github.com/brajesh31-dev/headland-cards/releases) provides tarballs with checksums plus a gallery starter ZIP. For direct integration use the raw JS and CSS from the same exact release tag. Do not mix files from different versions.

## Run locally

No frontend build is needed. Serve this checkout with `python -m http.server 8765` and visit `http://localhost:8765`.

```sh
node --test tests/engine.test.js
python -m pip install -r requirements-browser.txt
python -m playwright install chromium
python tests/browser.py
```

GitHub Pages deploys via Actions only after the suite passes. The build writes the deployed commit to `revision.txt`. See [architecture](docs/ARCHITECTURE.md), [accessibility and motion](docs/ACCESSIBILITY.md), [contributing](CONTRIBUTING.md), [security](SECURITY.md), and [support](SUPPORT.md).

MIT for original code. Demo layouts, artwork and illustrations were made for Headland Cards, and are separate from the package runtime.
