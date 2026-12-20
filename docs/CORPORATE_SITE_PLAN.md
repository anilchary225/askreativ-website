# ASKreativ Global Solutions • Corporate website

Phase 1 · Design and implementation brief for review

## What a visitor should be able to do

A business owner with plenty of visits and few enquiries should be able to recognise that problem on the homepage, see how we would investigate it, inspect a relevant example, and send the team the context without typing it twice. Someone who already knows which service they need can jump straight to it. Neither path requires WebGL.

## Current project audit

| Finding | Implementation decision |
|---|---|
| client/src/App.jsx renders CityHero. CityHero controls the theme, the city and the entire homepage below it. | Introduce a corporate shell with shared theme and route metadata. Keep the existing askreative-theme storage key. Keep the map as a full-screen home mode, preserve its camera state, and hide corporate content only while exploring. |
| Home.jsx, HomeStats.jsx and HomeClients.jsx already provide the logo, theme toggle, HQ, four counters and three static client marks. | Retain those assets and interactions. Make the customer proposition primary and city exploration optional. Keep the three logos centered with no carousel, controls or white strip. |
| ServiceStory.jsx contains eight compact sections with expandable scope and custom SVGs. The city directory stores service information. | Keep the service IDs and anchors. Give corporate copy its own data module keyed by those IDs, independent of Three.js. Preserve SVGs as reduced-motion and low-power alternatives. |
| server/index.js has health and demo reads, no enquiry write handler. Demo sites are illustrative. | Build a validated enquiry endpoint and a durable delivery mechanism before enabling submission. Keep phone and email available. Never present demos as client evidence. |
| The current document title belongs to the city. The initial document contains an empty React root. | Generate readable HTML per corporate route at build time, with unique titles, descriptions, canonical and sharing metadata. Match initial React content during hydration. |
| GSAP, Motion, React Bits components, Tailwind, Lucide and React Three Fiber exist. React Router and Lenis are absent from the client manifest. | Add routing in the shell. Use one optional Lenis instance on corporate desktop layouts with one GSAP ticker. Stop it for dialogs, map controls and reduced motion. |
| Local assets occupy about 16 MB for staff, 4.1 MB for narration, 4.2 MB for the district, 2.7 MB for the two environments and 1.3 MB for client images. These are disk sizes. | Keep city assets off other routes. Defer staff, voice and workspace assets to visits. Provide responsive logo sizes and reserve aspect ratios. Check network transfers separately. |

## Sitemap • 14 public pages

Use the existing public service URLs to preserve inbound links. Keep main navigation to a home logo and theme toggle. Provide a keyboard skip link and contextual links to services, contact and footer navigation.

| Route | Content and next step |
|---|---|
| / | Guided homepage, optional city, service links and enquiry |
| /contact | Prefilled project brief, phone, email, WhatsApp, directions and contact FAQ |
| /privacy-policy | Actual form, applicant, analytics, retention and contact practices for review |
| /terms-and-conditions | Website usage and approved commercial terms for review |
| /sitemap | HTML links to all pages and home sections |
| /graphic-design-services-hyderabad | Branding & Design |
| /website-development-services-hyderabad | Website Development |
| /seo-services-hyderabad | Search Engine Optimization |
| /social-media-marketing-services-hyderabad | Digital Marketing |
| /traditional-marketing-services-hyderabad | Traditional Marketing |
| /mobile-app-development-services-hyderabad | Mobile App Development |
| /erp-management-systems-hyderabad | ERP & Management Systems |
| /ai-automation-services-hyderabad | AI Automation |

Provide redirects from /about, /services, /industries and /faq to the matching homepage anchors. Preserve existing blog URLs until there is a migration plan. Publish sitemap.xml and robots.txt alongside the public routes. Keep the map and individual form states out of the sitemap.

## Homepage direction

**Hero draft**

Your business deserves to be found, trusted and chosen.

We help people discover what you offer, make it easy to get in touch and give your team a way to follow up.

Primary action **Start a conversation** leads to #enquiry. Secondary **Explore services** leads to #story. Put **Explore city map** beside the existing HQ preview. Keep the company logo and day/night switch in the header.

| Section | Visitor need and content | Interaction |
|---|---|---|
| 01 · Hero | Understand what ASKreativ can help with | Reveal the headline once. Show actions immediately. Preserve the HQ preview and back-to-home animation. |
| 02 · Stats | Assess experience | Count once to 200+ digital transformations, 100+ clients served, 5+ years of experience and 10+ services offered. Distinguish eight featured categories from the broader count. |
| 03 · Clients | Recognise who has worked with the team | Center Ignite, Teacher Diaries Podcast and Zenith Sports Arena. Preserve original artwork. |
| 04 · Problem | “People visit. Why don’t they call?” Walk through finding a page, checking the offer and reaching someone. | A magnifier follows the three points as text gains emphasis. Keep the paragraph legible throughout. |
| 05 · About | Explain how the Hyderabad team combines creative, technical and marketing work. | Assemble the supplied mark from its separate shapes. Reveal vision, mission and principles in the same section. |
| 06 · Services introduction | Choose a starting point from identity, discovery, conversion or operations. | An inline index jumps to any of eight anchors. |
| 07–14 · Services | Follow the customer journey below. | One full-width viewport per service, expanding for details. Alternate compositions. Keep ordinary vertical scrolling. |
| 15 · Connections | See how a form becomes a sales conversation. | Select any service in an accessible diagram. Highlight inputs, the next team and the handoff. |
| 16 · Process | Know who does what and when approvals happen. | A sticky desktop timeline with readable steps. Use normal flow on mobile. |
| 17 · Work | Examine the challenge, solution and verified outcome. | Publish only approved cases. Until available, show a clearly labelled interactive demonstration, separate from client marks. |
| 18 · Industries | Find a relevant use case. | Select an industry to reveal its bottleneck, customer path and relevant services. Use examples, without implying a client relationship. |
| 19 · Why ASKreativ | Assess scope, communication, measurable goals and support. | Reveal a sample scope and reporting outline. Mark examples as illustrative. |
| 20 · Testimonials | Read genuine client feedback. | Omit the entire section and its links until quotations are approved. |
| 21 · FAQ | Resolve remaining objections. | Accessible grouped accordions with shareable anchors. |
| 22 · Enquiry | Tell us what needs improving. | Selecting a goal prefills the service and preserves typed content. Include “I’m not sure yet”. |
| 23 · Footer | Find any page or get back to the beginning. | Company, services, resources, contact and social links, copyright, back to top and optional city entry. No scroll trap. |

**Proposed About copy for company review**

Vision — A customer can discover a business, understand its offer and reach the right person without friction.

Mission — Help businesses improve the steps between a first impression and a lasting customer relationship.

Working principles — Agree on the problem first. Make scope and ownership clear. Show the work early. Measure what happens after launch.

## Service stories and detail pages

| Home anchor | Visitor concern | Demonstration and deeper page focus |
|---|---|---|
| #branding | Will customers recognise us across channels? | Apply a mark to stationery and packaging. Explain research, identity rules, print files and handover. |
| #web | Where do enquiries get lost? | A laptop changes from wireframe to responsive booking flow. Cover content, accessibility, speed, forms and maintenance. |
| #seo | Can someone find us without knowing our name? | A lens connects a local search to a relevant page. Explain technical checks, local listings, content and reporting. |
| #marketing | Which ads produce good enquiries? | Follow an ad through a form to a qualified lead. Explain attribution, audience tests and budget decisions with sample data. |
| #traditional | How can we measure offline interest? | Adapt one campaign to a billboard and printed handout. Explain format, placement and trackable responses. |
| #apps | What would bring customers back? | Show a returning customer rebooking on a phone. Cover platform choice, payments, notifications and releases. |
| #erp | Can sales promise an accurate delivery date? | Link an order to stock and billing. Explain permissions, migration, integration and training. |
| #ai | What happens to an after-hours enquiry? | Route an enquiry through approved answers, CRM capture and human escalation. Cover exceptions, oversight and measurement. |

Each detail page should open with a decision the customer faces. Explain fit, alternatives, scope, exclusions, working method, inputs, tools, approvals, delivery, measurement and support. Include relevant industries, evidence when approved, service-specific FAQs and a related service. Finish with /contact?service={id}. Preserve the selected service on validation failure.

## Process content

| Step | Team action | Customer input or decision | Output |
|---|---|---|---|
| Discovery | Identify the business problem | Goals and existing approach | Agreed brief |
| Research | Review audience and competitors | Context and available data | Findings |
| Strategy | Prioritise improvements | Agree on success measures | Scope and measurement plan |
| Planning | Sequence work | Confirm owners and dates | Milestones |
| Design | Prototype the experience | Review direction | Approved concept |
| Execution | Build and integrate | Supply approved assets | Working preview |
| Testing | Check flows, devices and access | Accept or request fixes | Release checklist |
| Launch | Publish and check tracking | Authorise release | Live handover |
| Measurement | Compare against the baseline | Report lead quality | Performance review |
| Improvement | Prioritise changes | Agree next scope | Action list |

## Trust and conversion

- FAQ groups cover service choice, startups, geography, individual services, redesigns, costs, timelines, SEO versus ads, measurement, automation integrations, updates, ownership, maintenance, custom work, preparation and next steps. Use the agreement for project-specific terms.
- Enquiry choices cover brand, website, leads, mobile, operations, automation and unsure. Collect name, business, preferred contact method, phone or email, service and challenge. Budget and timing are optional. Preserve form state after errors. Validate on both sides and announce delivery status.
- Use the company's published contact details after rechecking them at launch. No invented hours, address, vacancies, prices, guarantees, testimonials or client results.
- Keep missing portfolio evidence, confirmed roles, delivery destination and policy review as launch dependencies for those features. They do not prevent the homepage design work.

## Motion and visual system

Keep Oswald headings and Instrument Serif passages. Respect the compact 10, 12, 14 and 16px type scale. Reserve 8px for nonessential decoration only. Use 16px for input text. Keep stats compact, black night backgrounds, white night text, blue #223D96, indigo #263073 and orange #F25E23. Keep controls comfortably tappable.

Use ScrollTrigger for linked sequences and Motion for short transitions. Buttons respond in 180–250ms, text in 450–800ms and section reveals in 600–900ms. Avoid pinning all eight services. Clean up animations on navigation. Leave content visible when JavaScript or WebGL fails. Disable smoothing, parallax and pinned sequences in reduced motion.

**Asset plan** — Retain the supplied company and client artwork under the existing project permissions. Use original procedural stationery, packaging, magnifier, laptop, billboard, phone and brand geometry. Use original SVG and HTML for dashboards, process lines, workflow nodes and fallback illustrations. No additional third-party models planned. Keep the existing city assets and licence notes in askreative-city-assets.md. Use one shared renderer for corporate demonstrations, pause offscreen work and avoid simultaneous heavy scenes.

## Implementation checkpoints

1. Audit, architecture and motion plan — this document.
2. Shell, tokens, shared theme, routing, accessible navigation and motion lifecycle.
3. Hero through About, with a direct route to enquiry even while later sections are in progress.
4. Eight customer-led service sections and working detail links.
5. Connections, process, demonstrations, industries, trust, FAQ, enquiry and footer.
6. Eight in-depth service pages.
7. Contact, company policies, legal and sitemap pages.
8. Original 3D objects and scroll choreography.
9. Submission handling, search metadata, browser tests and performance review.

At each checkpoint review desktop and phone widths, both themes, keyboard operation, reduced motion, unexpected overflow, console errors and production build. Check direct service URLs, city return, form failure states and no-WebGL behavior before release. Target LCP below 2.5s, CLS below 0.1 and INP below 200ms. Measure before reporting success.
