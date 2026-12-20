export const seoServiceData = {
  id: "seo",
  accent: "#1f7a5c",
  accentSoft: "rgba(31, 122, 92, 0.14)",
  bgVariant: "dotgrid",
  hero: {
    eyebrow: "Search Engine Optimisation (SEO)",
    headline: "They know what they need. They just don’t know your name yet.",
    highlightWord: "name",
    summary:
      "Most new customers begin with a service and a location in Google. We fix technical bottlenecks, structure pages around real buyer searches, and strengthen your Google Business Profile so your business shows up when intent is highest.",
    primaryCta: "Request an SEO audit",
    secondaryCta: "Try the search simulator",
    heroPreviewTitle: "Search Visibility Breakdown",
    heroPreviewModes: [
      {
        id: "tech",
        label: "Technical SEO",
        metric: "Crawlable",
        metricSub: "Clean indexation, speed & schema",
        points: [
          "Fix broken links, redirect chains & duplicate URLs",
          "Structured JSON-LD schema for services & local business",
          "Mobile Core Web Vitals & clean XML sitemap",
        ],
      },
      {
        id: "onpage",
        label: "On-Page & Content",
        metric: "Intent-matched",
        metricSub: "Pages built around buyer searches",
        points: [
          "Keyword-mapped titles, headings & internal links",
          "Dedicated service + location landing pages",
          "Helpful FAQ & comparison content that earns clicks",
        ],
      },
      {
        id: "local",
        label: "Local & GBP",
        metric: "Map Pack",
        metricSub: "Capture nearby calls & directions",
        points: [
          "Google Business Profile categories & service setup",
          "Consistent local citations & NAP accuracy",
          "Review workflow & local authority signals",
        ],
      },
    ],
  },

  challenges: {
    eyebrow: "Recognise the gap",
    heading: "Why your website isn’t showing up when customers search",
    intro: "Select a situation to see what is holding back your organic visibility and how we address it.",
    items: [
      {
        id: "no-ranking",
        tag: "Visibility",
        problem: "Competitors appear on page one for your core services while your site is buried on page three.",
        cause:
          "Pages target broad internal jargon instead of the exact service + location phrases customers actually type.",
        deliverable:
          "Keyword research, competitor gap analysis, and dedicated service pages structured around high-intent searches.",
      },
      {
        id: "tech-issues",
        tag: "Technical",
        problem: "You published new pages, but Google barely indexes them or traffic keeps dropping.",
        cause:
          "Slow mobile loading, missing canonical tags, blocked crawl paths, or duplicate metadata confuse search engines.",
        deliverable:
          "Full technical SEO audit, Core Web Vitals fixes, clean sitemap/robots setup, and schema markup.",
      },
      {
        id: "local-invisible",
        tag: "Local Search",
        problem: "Nearby customers cannot find your office, clinic, or store on Google Maps.",
        cause:
          "An incomplete Google Business Profile, mismatched address listings, and no local landing page signals.",
        deliverable:
          "Local SEO & Google Business Profile optimisation connected to location-specific website pages.",
      },
      {
        id: "traffic-no-leads",
        tag: "Conversion",
        problem: "You get some organic clicks, but very few turn into calls or enquiries.",
        cause:
          "Attracting informational traffic without clear service CTAs, trust proof, or next steps on the landing page.",
        deliverable:
          "On-page UX and content strategy that aligns search intent directly with enquiry actions.",
      },
    ],
  },

  approach: {
    eyebrow: "How we solve it",
    heading: "Technical clarity, real buyer language, and measurable reporting",
    summary:
      "Search optimisation is not about stuffing keywords into footers. We combine clean engineering, structured content, and local authority so search engines understand your offer—and people trust what they click.",
    pillars: [
      {
        title: "Audit before guessing",
        detail:
          "We inspect crawl health, indexing, page speed, and competitor rankings first so effort goes where impact is highest.",
      },
      {
        title: "Pages built for people and search",
        detail:
          "Clear titles, logical H1–H3 structure, helpful answers, and fast mobile layouts improve both rankings and conversion.",
      },
      {
        title: "Transparent monthly monitoring",
        detail:
          "Track impressions, non-branded clicks, keyword movement, and actual enquiries—never vanity metrics.",
      },
    ],
  },

  scope: {
    eyebrow: "What is included",
    heading: "Full-stack SEO from technical foundations to local growth",
    intro: "Explore each area of our SEO service and the concrete deliverables included.",
    categories: [
      { id: "all", label: "All SEO services" },
      { id: "audit", label: "Audit & Research" },
      { id: "site", label: "Technical & On-Page" },
      { id: "authority", label: "Local & Off-Page" },
    ],
    items: [
      {
        id: "seo-audit",
        category: "audit",
        title: "SEO audit",
        summary: "Deep health check of crawlability, speed, indexing, and on-page gaps.",
        deliverable: "Prioritized issue log ranked by search impact and effort.",
      },
      {
        id: "keywords",
        category: "audit",
        title: "Keyword research",
        summary: "Identify high-intent commercial and local queries your buyers use.",
        deliverable: "Keyword-to-URL mapping sheet grouped by service and funnel stage.",
      },
      {
        id: "competitor",
        category: "audit",
        title: "Competitor analysis",
        summary: "See which pages, topics, and backlinks drive rival organic traffic.",
        deliverable: "Content and authority gap benchmark against top local/industry peers.",
      },
      {
        id: "technical",
        category: "site",
        title: "Technical SEO",
        summary: "Clean URLs, canonicals, XML sitemaps, schema, and Core Web Vitals.",
        deliverable: "Implementation fixes and Search Console verification.",
      },
      {
        id: "onpage",
        category: "site",
        title: "On-page SEO",
        summary: "Optimised titles, meta descriptions, headings, alt text, and internal links.",
        deliverable: "Updated page copy and metadata across priority service URLs.",
      },
      {
        id: "content-strategy",
        category: "site",
        title: "Content strategy",
        summary: "Service pages, FAQs, and guides that answer real customer questions.",
        deliverable: "Editorial calendar and search-structured page briefs.",
      },
      {
        id: "local-seo",
        category: "authority",
        title: "Local SEO",
        summary: "Location signals, consistent NAP citations, and city/area landing pages.",
        deliverable: "Local schema markup and directory citation cleanup.",
      },
      {
        id: "gbp",
        category: "authority",
        title: "Google Business Profile",
        summary: "Complete profile setup, service categories, updates, and review guidance.",
        deliverable: "Optimised GBP listing aligned with your website’s local pages.",
      },
      {
        id: "offpage",
        category: "authority",
        title: "Off-page SEO",
        summary: "Clean, relevant brand mentions and authoritative industry links.",
        deliverable: "Ethical outreach and digital PR / directory placement plan.",
      },
      {
        id: "reporting",
        category: "audit",
        title: "Reporting & monitoring",
        summary: "Monthly visibility, click-through, and enquiry tracking in plain language.",
        deliverable: "Search Console + GA4 dashboard and monthly action summary.",
      },
    ],
  },

  process: {
    eyebrow: "Our working process",
    heading: "How organic visibility compounds step by step",
    intro: "SEO rewards steady, accurate execution. Here is how we structure the work.",
    steps: [
      {
        phase: "01 / Technical & Keyword Audit",
        title: "Benchmark where you stand today",
        body: "We crawl your site, review Search Console data, and map high-intent keywords against your core services and target locations.",
        involvement: "Grant Search Console / analytics access + confirm priority services",
      },
      {
        phase: "02 / Foundation & On-Page Fixes",
        title: "Clean up speed, structure, and metadata",
        body: "We resolve technical blockers, refine page titles and headings, add structured schema, and optimise your Google Business Profile.",
        involvement: "Approve updated service copy and location details",
      },
      {
        phase: "03 / Content & Local Authority",
        title: "Publish intent-matched pages and build trust signals",
        body: "We create or expand service/location pages and supporting guides while strengthening local citations and credible mentions.",
        involvement: "Review new page drafts and share customer FAQs",
      },
      {
        phase: "04 / Measure & Refine",
        title: "Track clicks, rankings, and enquiries every month",
        body: "We compare impressions, CTR, and conversions, doubling down on pages that bring qualified enquiries.",
        involvement: "Monthly 20-minute review of results & next priorities",
      },
    ],
  },

  outcomes: {
    eyebrow: "Expected business outcomes",
    heading: "What improves with consistent search optimisation",
    intro: "Unlike ads that stop when budget pauses, organic visibility builds a lasting asset for your business.",
    disclaimer: "Illustrative benchmark only — search timelines vary by competition, domain history, and implementation speed.",
    metrics: [
      {
        label: "Technical crawl & index health",
        before: 44,
        after: 96,
        note: "Clean sitemaps, canonicals, and schema markup",
      },
      {
        label: "Local & Map Pack readiness",
        before: 35,
        after: 90,
        note: "Optimised GBP categories, services, and local citations",
      },
      {
        label: "Search snippet click appeal",
        before: 38,
        after: 85,
        note: "Intent-matched titles, meta descriptions & FAQ rich results",
      },
      {
        label: "Organic enquiry readiness",
        before: 30,
        after: 82,
        note: "Landing pages aligned with clear CTAs and trust proof",
      },
    ],
    howMeasured: [
      "Non-branded impressions and clicks in Google Search Console",
      "Google Business Profile calls, direction requests, and website taps",
      "Organic landing-page enquiry and form completion rate",
      "Core Web Vitals and index coverage stability",
    ],
  },

  whyAskreativ: {
    eyebrow: "Why AsKreativ",
    heading: "Honest SEO without black-box promises",
    points: [
      {
        title: "No guaranteed #1 gimmicks",
        detail: "Nobody controls Google’s algorithm. We focus on proven technical, content, and local fundamentals that compound.",
      },
      {
        title: "Developers & writers together",
        detail: "Because we build websites too, technical SEO fixes get implemented cleanly instead of sitting in a PDF.",
      },
      {
        title: "Connected to conversion",
        detail: "We measure success by qualified enquiries and calls, not just raw traffic.",
      },
      {
        title: "You own every asset",
        detail: "Your Search Console, Analytics, Google Business Profile, and published content stay 100% in your accounts.",
      },
    ],
  },

  relatedIds: ["web", "marketing", "branding", "ai"],

  faqs: [
    [
      "How long does SEO take to show meaningful results?",
      "Technical fixes and Google Business Profile improvements can show movement within weeks, while competitive service and location rankings typically build over 3 to 6 months of consistent work.",
    ],
    [
      "Do you guarantee a #1 ranking on Google?",
      "No ethical agency can guarantee a specific #1 position. We commit to transparent deliverables—technical health, intent-matched content, local optimisation, and clear reporting.",
    ],
    [
      "What is the difference between Technical SEO, On-Page SEO, and Local SEO?",
      "Technical SEO ensures search engines can crawl and load your site fast; On-Page SEO aligns page copy and headings with search queries; Local SEO helps you appear in nearby searches and Google Maps.",
    ],
    [
      "Do I need a new website to start SEO?",
      "Not always. We audit your current site first. If the structure can be fixed cleanly, we optimise what you have and only recommend rebuilding if technical limits hold you back.",
    ],
    [
      "Will you optimise our Google Business Profile?",
      "Yes. For businesses serving specific cities or neighbourhoods, Google Business Profile optimisation and local citation consistency are core parts of our SEO work.",
    ],
    [
      "What do you need from us to begin?",
      "Access to Google Search Console, Google Analytics (if installed), your website/CMS, and a quick call to confirm your highest-priority services and target areas.",
    ],
    [
      "How do we track whether SEO is working?",
      "We share monthly reports showing search impressions, clicks, top-performing pages, local map actions, and enquiries generated from organic traffic.",
    ],
    [
      "What affects the monthly investment for SEO?",
      "Scope depends on your target geography (local city vs. national), website size, current technical debt, and how many service/content pages are produced each month.",
    ],
  ],
};
