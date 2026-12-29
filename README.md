# MGH Pakistan website, Ravi Estate

    npm install
    npm run dev

- `src/content.js`: prices, properties, precincts, questions, page titles, and the SAMPLE reviews and documents. Adding a line to `LISTINGS` creates the card and its page.
- `src/pages/`: the pages. A new page also needs a line in `PAGES` (content.js) and `ROUTES` (App.jsx).
- `src/ui.jsx`: shared cards, carousel, turning cards, clips and form. `src/Iso.jsx`: the drawings.
- `src/style.css`: colours and layout.
- `public/assets`: pictures and video. Pictures are WebP.

`npm run build` also writes one HTML file per page (`scripts/pages.mjs`) for search and link previews.
Pushing to `main` publishes the site on Vercel.

Icons: Font Awesome Free (CC BY 4.0).
