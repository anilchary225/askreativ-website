# SEO, GEO and AEO search strategy

## Approach

- SEO helps search engines discover and understand each page through unique metadata, canonical URLs, internal links, structured data and a sitemap.
- GEO (generative engine optimisation) makes the agency's services and location easy to identify in clear, factual passages that may be cited in generated answers.
- AEO (answer engine optimisation) uses customer questions and concise answers in visible FAQs. FAQ structured data matches the questions shown on the page.

## Search intent

The editable map is in `client/src/site/searchIntents.js`. Each service has a primary topic and related phrases, with natural questions that address buying decisions. Examples include “website development company Hyderabad”, “Can you build an Android and iOS app for my business?” and “Can an ERP connect my sales, inventory and billing?”

The phrases are editorial suggestions informed by public service terminology. They are not measured search volumes or ranking guarantees. Avoid repeating phrases mechanically or adding hidden keyword text. Confirm new service claims with the business before publishing.

## Verification and measurement

1. Run `npm run build` and `npm --prefix client run check:seo`.
2. Inspect the generated HTML in `client/dist` for metadata and JSON-LD. Check `sitemap.xml`, `robots.txt` and `llms.txt`.
3. After deployment, use Google Search Console and Bing Webmaster Tools to review actual queries, impressions, clicks and landing pages. Track relevant enquiries alongside search traffic.
4. Review customer questions and search data periodically. Update the visible copy and shared question map together.

Structured data and `llms.txt` help describe the site. They do not guarantee rankings, rich results or inclusion in AI answers.
