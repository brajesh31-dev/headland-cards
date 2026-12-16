# Quay Notes

A numbered disclosure group with rich emphasis from plain answers. Each row holds a native button and a `[data-answer]` wrapper. Mark an answer paragraph with `data-text` and optional comma-separated `data-strong` and `data-em` terms. The component matches whole phrases, prefers longer matches, and creates only text plus native emphasis elements. It never interprets HTML in an answer.

Use the stylesheet and module with the complete markup from `full.html`. The `selectedIndex` property uses `-1` for all closed. Calling `setTour(false)` pauses the optional autoplay. `quaynoteschange` reports the new index and source. Up/Down and Home/End move between question buttons without opening additional answers.

The release install command is `npm i @brajesh31-dev/quay-notes` with GitHub Packages configured.
