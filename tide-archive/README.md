# Tide Archive

A five-plate media rail. One plate takes focus; four keep compact numbered silhouettes. Hover reveals without clicking on a mouse, tap selects on touch, and keyboard focus plus Left/Right, Home and End follow the same transition. Media width shifts over 480 ms and reveal copy arrives after the image starts moving.

Import `index.js` and load `archive.css`. Use the complete markup in `full.html` as a starting point. The element supports exactly five `button[data-plate]` children. Set an accessible label per button. The optional `autoplay` attribute tours only visible, motion-enabled components. Call `setTour(false)` to pause. Selection emits `tidearchivechange` with the current index and source.

Install from GitHub Packages when the matching release is published: `npm i @brajesh31-dev/tide-archive`.
