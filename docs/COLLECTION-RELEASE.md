# Headland Cards v1.0.0

Six browser-native image reveals and disclosures, with the same interactive modules used in the [light-theme gallery](https://brajesh31-dev.github.io/headland-cards/).

| Component | Command |
| --- | --- |
| Expand Image Cards | `npm i @brajesh31-dev/expand-image-cards` |
| Tide Archive | `npm i @brajesh31-dev/tide-archive` |
| Quay Notes | `npm i @brajesh31-dev/quay-notes` |
| Shoreline FAQ | `npm i @brajesh31-dev/shoreline-faq` |
| Wayfinder Questions | `npm i @brajesh31-dev/wayfinder-questions` |
| Survey Steps | `npm i @brajesh31-dev/survey-steps` |
| Complete collection | `npm i @brajesh31-dev/headland-cards` |

## Configure GitHub Packages once

Add `@brajesh31-dev:registry=https://npm.pkg.github.com` to your project’s npm configuration. Authenticate to the GitHub registry with a token authorized to read packages. Never commit or paste that token into this repository. The same package manifests work with compatible npm clients. These packages are distributed on GitHub Packages, not npmjs.com.

## Direct downloads and source

The GitHub release includes seven individually installable tarballs and a complete starter ZIP for the gallery. Install a downloaded archive offline with `npm i ./filename.tgz --offline`, or use the ZIP without a Node build step by serving the extracted folder. Run `sha256sum -c SHA256SUMS` on downloads before installing. `PACKAGES.json` records the package name, version, archive and content digest.

## Module exports

Each package exports its browser module at the root and its stylesheet by file name. The umbrella supports matching subpath imports, for example `@brajesh31-dev/headland-cards/expand-image-cards` and `@brajesh31-dev/headland-cards/expand-image-cards/cards.css`. Copy the component markup from its full demo; gallery assets are included in the source starter, not embedded in every package.
