# ASKreativ search and sharing

The Vite build writes an HTML document for each of the 15 public URLs. Each includes route metadata, JSON-LD and a readable version of the content before JavaScript starts. React replaces the reader view with the interactive site and updates the head on navigation. The city is part of the homepage.

## File summary

| Files | Change |
| --- | --- |
| client/index.html | Replaced the green dot with brand icon links. |
| client/public/askreativ-icon.svg, apple-touch-icon.png, favicon.ico, askreativ-social.jpg | New AS tab and device icons and full wordmark social image. |
| client/src/site/seo.config.js, seo.js, RouteHead.jsx | New shared company settings, redirects, metadata, schema generation and browser head updates. |
| client/scripts/seo.js, check-seo.js | New HTML and crawler file generation and automated checks. |
| client/vite.config.js, client/package.json | Integrated generation, development and preview handling and test command. |
| server/index.js, server/package.json | Production clean URLs, redirects, missing pages and start command. |
| client/src/App.jsx | Connected routing, landmarks and head updates. Removed recruiting UI. |
| client/src/site/policies.js, answers.js | New policy copy and answers shared by the website and search output. |
| client/src/site/catalog.js, client/src/city/buildings/catalog.js | Public page definitions and build-compatible imports. |
| client/src/site/Pages.jsx, site.css | Policy navigation, sitemap, contact, reader and logo layout. |
| client/src/site/JourneyEnd.jsx, ProjectBrief.jsx, Theme.jsx, Motion.jsx | Updated answers, contact options, brand image sizing and navigation behavior. |
| client/src/site/service/ServicePrimitives.jsx | Service questions and short answers. |
| client/src/city/HomeClients.jsx, officeGuide.js | Client image dimensions and descriptions. |
| client/src/city/CityHero.jsx, Workstation.jsx, city.css | Removed hiring interactions and styling. Kept office seating and added a map heading. |
| client/src/city/Careers.jsx, roles.js | Deleted the careers view and role data. |
| docs/CORPORATE_SITE_PLAN.md, docs/SEO.md | Updated site scope and added this verification guide. |

## Verify from the repository root

Run the build and inspect the generated HTML before starting Express.

```sh
npm run build
npm run check:seo --prefix client
PORT=4183 npm start
```

From another terminal, check HTTP responses and inspect a raw page.

```sh
node client/scripts/check-seo.js http://127.0.0.1:4183
curl -sS http://127.0.0.1:4183/company-policy
curl -I http://127.0.0.1:4183/careers
```

Expect 15 public pages, 79 FAQ pairs and a 404 for the removed careers page. Open /sitemap and follow a service link. In View Page Source check one title of 50–60 characters, a description of 150–160 characters, one H1, canonical, robots, Open Graph, Twitter tags and application/ld+json. In browser developer tools check that the head changes on internal navigation.

For independent validation paste the public HTML into https://validator.schema.org/. Check Organization and WebSite on home, Service on each offering, FAQPage on home and services, and BreadcrumbList on interior routes. Compare FAQ answers with the expanded questions. Check /robots.txt, /sitemap.xml and /llms.txt on the deployed host before submitting the sitemap. Automated tests check local output and cannot confirm indexing or citations.

## Release notes

- Deploy Express with the shared client source and client/dist or configure equivalent extensionless HTML routes, redirects and real 404 responses. Avoid a blanket rewrite to index.html.
- Confirm the production origin, contact details and content revision dates in client/src/site/seo.config.js. Update dates when content changes. WhatsApp links remain disabled pending a confirmed number and integration.
- Have the company review the proposed policies against actual hosting, data handling and contractual practices before publishing.
