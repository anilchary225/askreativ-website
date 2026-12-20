# Technical Overview

## Stack

| Area | Current implementation |
| --- | --- |
| Frontend | React 19, React DOM 19, Vite 6 |
| Backend | Node.js ES modules, Express 4 |
| Middleware | CORS, JSON request parsing, dotenv |
| Styling | CSS in `client/src/index.css` |

## Repository map

```text
client/
  src/App.jsx                 Root page composition
  src/main.jsx                React entry point
  src/index.css               Global styles
  src/components/             Interactive visuals and demo UI
  src/utils/demoTextures.js   Demo visualization helpers/data
  index.html                  Vite HTML entry
  vite.config.js              Vite configuration
server/
  index.js                    Express API and production static hosting
```

## Runtime flow

1. Vite serves the React client during development.
2. The Express server exposes demo data and a health endpoint.
3. In production (`NODE_ENV=production`), Express serves files from `client/dist` and routes other paths to the client entry point.

The client component `HeroSection` requests `/api/demos` and has local fallback sample data. At present, `client/src/App.jsx` renders `QuantumNodes` only; it does not render `HeroSection` or the demo carousel.

## API

### `GET /api/health`

Returns a small JSON health response, currently including `status: "ok"` and `theme: "dark"`.

### `GET /api/demos`

Returns an array of sample demo-site objects. The examples in `server/index.js` are illustrative prototype content and should not be represented as real ASKreativ client projects or verified results.

## Local development

Install root and package dependencies, then run the root script:

```bash
npm install
npm install --prefix client
npm install --prefix server
npm run dev
```

Useful scripts:

- `npm run dev` — starts the API and Vite client together.
- `npm run dev:client` — starts only Vite.
- `npm run dev:server` — starts only Express with Node watch mode.
- `npm run build` — builds the client into `client/dist`.
- `npm start` — starts the server; set `NODE_ENV=production` to enable static client hosting.

The server reads `PORT` from the environment and defaults to `5001`. No database, authentication layer, or persistent content store is configured in the current server code.

## Implementation notes and gaps

- The live public website presents business pages and eight service categories; the current app root does not yet implement those pages.
- The demo portfolio dataset is hard-coded and fictional-looking sample data. Replace it with approved real work before presenting it as a portfolio.
- The server enables CORS globally. Restrict origins before exposing the API in a production deployment.
- A contact/enquiry submission endpoint is not present in the current API.
