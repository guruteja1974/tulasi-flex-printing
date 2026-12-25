# Tulasi Flex Printing & Arts

Website for Tulasi Flex Printing & Arts, Jaggayyapeta. Built with React and Vite
from the approved `tulasi-site` design.

## Run it locally

Requires Node.js 22.12.0 or newer.

```sh
npm install
npm run dev
```

Then open the address Vite prints, normally <http://localhost:5173/>.

- `npm run build` creates the production site in `dist/`
- `npm run preview` serves that production build locally

## Pages

| Address | Page |
|---|---|
| `/` | Home |
| `/services` | Services: the 11 category cards |
| `/services/<category>` | One category with its sub-services (`src/data/services.js`) |
| `/quote` | Get Quote / Add to Cart |
| `/about` | About Us |
| `/portfolio` | Portfolio, with category filters and the animated printer banner |
| `/business-flow` | Business Flow: the six steps, with the animated printer banner |

## Placeholders to replace before launch

- Emails: `src/data/siteData.js` (the phone and WhatsApp number there is real)
- Prices, sizes and materials: `src/data/quoteData.js`

The note at the top of every page says these are sample values. Remove
`PREVIEW_NOTE` once they are real. The site has no backend: the cart is kept in
the visitor's browser, and no order, file or payment is sent anywhere.

## Code layout

- `src/pages/`: one folder per page
- `src/components/`: header, menus and shared parts
- `src/context/`: cart and toast state
- `src/data/`: text, prices, contact details and images
- `src/styles/site.css`: the design's stylesheet
- `src/assets/images/supplied/`: the design's photos

## Deployment

Every push to `main` builds and publishes the site to GitHub Pages.
