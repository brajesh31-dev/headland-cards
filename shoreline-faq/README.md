# Shoreline FAQ

A progressive-enhancement wrapper for native details and summary. Put as many questions as you need inside `<shoreline-faq>`. Each direct child should be a `details` element, and its first child a `summary`. Any answer content can follow. Visitors can leave several answers open. No JavaScript is required for manual disclosure.

Load `faq.css` for the ruled list, chevron and supported-browser height animation. Add `index.js` for `expandedIndexes`, the bubbling `shorelinechange` event, and optional `autoplay`. Call `setTour(false)` to pause; user interaction stops the tour. The source respects reduced motion.

Install from GitHub Packages after release: `npm i @brajesh31-dev/shoreline-faq`.
