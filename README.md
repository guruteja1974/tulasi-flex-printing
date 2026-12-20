# Tulasi Flex Printing & Arts

Frontend foundation for the Tulasi Flex Printing & Arts website, based on the
provided "Obsidian & Gold Atelier" design handover.

## Requirements

- Node.js 22.12.0 or newer
- npm
- Google Fonts network access for Playfair Display, Plus Jakarta Sans, and
  JetBrains Mono (local fallbacks are configured)

## Getting started

```sh
npm install
npm run dev
```

Vite prints the local development URL after the server starts.

Copy `.env.example` to `.env` and provide the business contact settings.
`VITE_WHATSAPP_PHONE_NUMBER` must contain 8-15 digits, including the country
code. Production builds require this value. GitHub Actions reads it from the
repository Actions variable with the same name. Official social profile URLs
should remain blank until provided.

The six service detail routes are available under `/services/`. Printing rates
and GST are intentionally unconfigured; quote totals remain unavailable until
the business confirms unit rates, material multipliers, finishing charges and
the applicable tax rate.

Quote, order and design-upload API adapters are present, but no backend endpoint
is configured. The Home and custom quote forms now call the quote adapter and
show an error rather than a false confirmation until a real service is
configured. Quote submissions use `VITE_API_BASE_URL` and
`VITE_QUOTE_API_PATH`. The Home form sends `customer`, `category`, and `notes`;
the custom quote form sends `customer`, `items`, and `notes`. The checkout
summary and design selection remain local; design files are not uploaded.

To activate server submissions, provide a real quote API URL and endpoint path,
then agree on authentication, CORS, validation, data retention, and a response
contract. Order checkout and design upload additionally require
`VITE_ORDER_API_PATH` and `VITE_UPLOAD_API_PATH`, plus backend endpoints and an
approved file-storage/retention policy.

## Available scripts

- `npm run dev` — start the development server
- `npm run build` — create a production build in `dist/`
- `npm run preview` — preview the production build locally

## Public deployment

GitHub Actions builds and publishes the static site to GitHub Pages whenever
changes are pushed to `main`. The project-site base path is configured for
`guruteja1974/tulasi-flex-printing`; React Router uses the same base path for
direct route navigation. The Pages site is public even though the source
repository is private. GitHub plan eligibility is required to publish Pages
from a private repository. Do not add private customer data or credentials to
the frontend bundle.

## Styling

Tailwind CSS v4 is integrated through its official `@tailwindcss/vite` plugin.
Design tokens are defined CSS-first in `src/styles/variables.css` using
`@theme`, then shared with the existing global CSS through CSS custom properties.
No legacy `tailwind.config.js` or separate PostCSS integration is needed.

## Project organization

- `public/` — static files served as-is, including image libraries and icons
- `src/assets/` — assets imported and processed by the application
- `src/components/` — reusable interface components grouped by responsibility
- `src/pages/` — route-level page entry points
- `src/sections/` — reusable page sections, including the Home page
- `src/data/` — structured content for services, portfolio, and testimonials
- `src/routes/` — application route definitions
- `src/styles/` — global styles, design tokens, and responsive rules
- `src/services/`, `src/hooks/`, `src/utils/` — application logic and shared helpers

## Design references and assets

The supplied screenshots and Version 1.1.0 handover are the design references.
The designer's Services and Portfolio HTML files include reference photography;
local copies are organized under `src/assets/images/reference/` and are labeled
in the UI as illustrative, not verified company work. No separate original
Home-page HTML or production company photography was supplied. No customer
projects, team portraits, maps, or certifications have been fabricated. The
temporary text brand remains replaceable when the official logo is supplied.

Pending imagery includes approved company hero/plant machinery, archival and
current facility photography, team portraits, verified portfolio work, and the
approved regional map. Place approved static assets in the corresponding
`public/images/` folder, or import app-managed images from `src/assets/images/`.

The Services page presents six enquiry categories with dedicated detail pages;
Portfolio includes client-side category filtering; Experience and About identify
historical and team information that still needs confirmation; Contact includes
an accessible FAQ and a preview-only enquiry form. Until a real quote backend is
configured, quote submissions fail visibly and no customer information is saved
on a server.

Replace designer-reference imagery with approved company photography and
confirm historical milestones, team details, facility capabilities, project
claims, address/map details, and regional travel information before publication.
The WhatsApp contact was provided by the owner but has not been independently
verified. The current WhatsApp CTA stays disabled if its configuration is absent.
