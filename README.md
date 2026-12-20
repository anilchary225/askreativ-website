# ASKreativ Web Project

This repository contains a React/Vite frontend and an Express API for an ASKreativ website prototype. The public ASKreativ site describes an AI-powered digital growth company based in Hyderabad. The current repository UI is a dark interactive visual prototype and does not yet reproduce the public site's full marketing pages.

## Project documents

- [Product overview](docs/PRODUCT_OVERVIEW.md): company positioning, audiences, services, and website content direction.
- [Technical overview](docs/TECHNICAL_OVERVIEW.md): current app structure, API, local setup, and implementation notes.
- [Website content reference](docs/WEBSITE_CONTENT.md): concise source-backed facts captured from the public website.

## Run locally

Requirements: Node.js and npm.

```bash
npm install
npm install --prefix client
npm install --prefix server
npm run dev
```

The root development command starts the Vite client and Express server. The server defaults to port `5001`; Vite uses its standard development port. To build the client, run `npm run build`.

## Current implementation

- Client: React 19 and Vite 6.
- Server: Express 4, with CORS and dotenv.
- API: `GET /api/health` and `GET /api/demos`.
- Production mode serves the built client from `client/dist`.

See [Technical overview](docs/TECHNICAL_OVERVIEW.md) for details and known gaps.
