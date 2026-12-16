# Survey Steps

A process accordion with a separate, synchronized illustration stack. The active step opens its notes and slides the associated plate into view. Reversing direction reverses the image movement. The current illustration stacks above the steps on a narrow viewport and stays beside them in a full-width layout.

Import `index.js` and include `steps.css`. For each `[data-step]` provide a button and `[data-step-note]`; place matching `[data-figure]` elements in the same order. `selectedIndex` selects by index. `surveystepchange` reports the index and source. Arrow keys and Home/End select steps. The gallery tour is optional and stops when a visitor interacts. The illustrations do not require JavaScript to load.

Install from GitHub Packages after release: `npm i @brajesh31-dev/survey-steps`.
