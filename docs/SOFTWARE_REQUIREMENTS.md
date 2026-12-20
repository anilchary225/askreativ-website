# Software requirements

## Local development

| Software | Requirement | Purpose |
| --- | --- | --- |
| Node.js | 22 LTS recommended | Runs Vite, Express and project scripts |
| npm | Included with Node.js | Installs dependencies from the lockfiles |
| Git | Optional for running the site, required for Git commands | Version control and GitHub pushes |
| Browser | Recent Chrome, Edge, Firefox or Safari with WebGL enabled | Interactive 3D city and website UI |

A device with hardware-accelerated graphics is recommended for the 3D city. No separate database is required for the current site.

## Hosted builds

GitHub Actions uses Ubuntu and Node.js 22. The workflow installs dependencies, checks server syntax, builds the client and verifies generated SEO pages.

For Vercel, select the `client` directory as the project root, choose Vite, use `npm run build` as the build command and `dist` as the output directory. The generated HTML includes individual service and policy routes. The client Vercel configuration enables clean URLs.

The Express server is optional for the current frontend. To run it in production, build the client first and start the server with `npm run start --prefix server`. It serves the generated site and exposes the health and demo endpoints.

## Configuration

The server accepts an optional `PORT` environment variable, defaulting to 5001. The website's public origin, contact details and metadata live in `client/src/site/seo.config.js`. Local environment files and generated build directories are excluded from version control.
