# Architecture

The home gallery embeds each component's full demo with `?embed`. That mode removes page chrome, not behavior, so the inline and full paths exercise the same JS and CSS. Each independently installable component lives at the root of the tree and registers one unique custom element. The JS modules run in a browser and can be imported headlessly to test pure logic and package exports.

Most components use native buttons with distinct focus and disclosure states. Shoreline FAQ uses native details and summary as its baseline, so its main function survives a scripting failure. State and autoplay are per instance; disconnect cancels observers, timers and signal-scoped listeners. No third-party JavaScript executes in the gallery.

CSS flex, grid and clipping compose the motions without scripted per-frame layout. Autoplay runs only for visible demos, does not steal focus, and is disabled by reduced motion. Layout changes do not replace DOM controls. The handbook search derives its results from local text, and Quay Notes builds emphasis nodes rather than parsing strings as HTML.
