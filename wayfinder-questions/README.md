# Wayfinder Questions

A split FAQ and local answer lookup. Visitors can expand a question, then search the authored questions, answers and optional `data-tags`. Lookup removes diacritics and matches complete normalized terms, with prefix matching for longer words. It sends no input anywhere and never writes a new answer.

Import `index.js` and `questions.css`. Use `full.html` for the markup: `[data-question]` rows, a form with search input, and one output region. Call `filter(query)` to search; a single match opens automatically. Blank or reset queries restore the full list. The optional visible autoplay is disabled by interaction or reduced motion.

Install from GitHub Packages after release: `npm i @brajesh31-dev/wayfinder-questions`.
