# Expand Image Cards

A no-dependency image disclosure. Import the module once and include the stylesheet. Using GitHub Packages after registry setup, the install command is `npm i @brajesh31-dev/expand-image-cards`. You can also use `index.js` and `cards.css` directly from this directory.

Place the custom element in a `.headland-container`. Each direct `[data-card]` requires a `button[data-select]` and a disclosure region marked `[data-detail]`. Put an image and display heading alongside those controls. Panels accept any regular links or text. Use `full.html` as the complete markup example.

| API | Behavior |
| --- | --- |
| `selectedIndex` | Zero-based selected card; invalid assignments do nothing |
| `autoplay` | Optional 5.7-second tour when intersecting the viewport |
| `setTour(running)` | Explicitly pause or resume the tour |
| `headlandchange` | Bubbling event with immutable `{index,source}` on selection |

Source is `click`, `keyboard`, `api`, or `tour`. Each card has an independent disclosure button and link so selection never navigates away. Left/right (or up/down on the stacked layout) selects with wraparound. Home and End choose the first or final card. Pointer and keyboard interactions stop the tour. Reduced motion disables the tour.
