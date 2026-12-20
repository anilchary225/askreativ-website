# ASKreativ Global Solutions

An interactive agency website featuring a 3D city, service guides, company information and a WhatsApp project enquiry flow.

## Stack

- React 19, Vite, React Router
- Three.js, React Three Fiber and postprocessing for the city
- Framer Motion, GSAP and Lenis for interaction and scroll effects
- Express for the optional API and production static hosting

## Requirements

Use Node.js 22 LTS and npm. A modern WebGL-capable browser is recommended. Git is needed for version control. See [Software requirements](docs/SOFTWARE_REQUIREMENTS.md).

## Run locally

From the repository root:

```bash
npm ci
npm ci --prefix client
npm ci --prefix server
npm run dev
```

Open the Vite URL printed in the terminal, normally [http://localhost:5173](http://localhost:5173). The Express API defaults to port 5001.

## Build and verify

```bash
npm run build
npm --prefix client run check:seo
node --check server/index.js
```

To serve the production build locally:

```bash
npm run start --prefix server
```

Open [http://localhost:5001](http://localhost:5001). The API exposes `/api/health` and `/api/demos`.

## Deployment

For Vercel, import the repository and set the project root to `client`, framework preset to Vite, build command to `npm run build` and output directory to `dist`. The included `client/vercel.json` rewrites page slugs to generated HTML while retaining the exact `.html` URL for Google Search Console verification. Update its rewrites when adding pages. The Express API can be hosted separately if needed.

GitHub Actions runs the build and SEO checks on pull requests and pushes to `main`.

## Project documentation

- [Software requirements](docs/SOFTWARE_REQUIREMENTS.md)
- [Technical overview](docs/TECHNICAL_OVERVIEW.md)
- [Product overview](docs/PRODUCT_OVERVIEW.md)
- [Website content reference](docs/WEBSITE_CONTENT.md)
- [SEO, GEO and AEO search strategy](docs/SEARCH_STRATEGY.md)
- [SEO implementation and checks](docs/SEO.md)
- [Corporate site plan](docs/CORPORATE_SITE_PLAN.md)
- [City asset notes](docs/askreative-city-assets.md)

## Configuration

Public site details and canonical URLs are in `client/src/site/seo.config.js`. The server accepts an optional `PORT`. Keep local environment files out of version control. Project enquiries open a prefilled WhatsApp draft for the visitor to review and send.
