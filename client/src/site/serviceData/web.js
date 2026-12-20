export const webServiceData = {
  id: "web",
  accent: "#3b66f5",
  accentSoft: "rgba(59, 102, 245, 0.14)",
  bgVariant: "threads",
  hero: {
    eyebrow: "Website Development & UI/UX Design",
    headline: "Your website gets visitors. Why aren’t they turning into enquiries?",
    highlightWord: "enquiries?",
    summary:
      "Most business websites fail at the same three moments: visitors cannot tell what you offer in five seconds, the mobile layout slows them down, or the path to contact you feels like work. We combine user research, UI/UX prototyping, and clean engineering so every visit has a clear next step.",
    primaryCta: "Discuss your website",
    secondaryCta: "Try the UI/UX workspace",
    heroPreviewTitle: "Live UX & Build Inspector",
    heroPreviewModes: [
      {
        id: "ux",
        label: "UI/UX Architecture",
        metric: "3-click path",
        metricSub: "From landing to quote or call",
        points: [
          "5-second offer clarity above the fold",
          "Thumb-friendly mobile navigation & CTAs",
          "Tested wireframe before visual design starts",
        ],
      },
      {
        id: "dev",
        label: "Frontend & CMS",
        metric: "< 1.5s LCP",
        metricSub: "Illustrative target on 4G mobile",
        points: [
          "Responsive layouts from 320px to 1920px",
          "Editable CMS sections without breaking layout",
          "Clean semantic HTML & structured schema",
        ],
      },
      {
        id: "conv",
        label: "Enquiry Flow",
        metric: "2-step form",
        metricSub: "Validated & routed to your team",
        points: [
          "Short forms that ask only what you need",
          "Instant WhatsApp, call & email handoff",
          "Conversion tracking wired from day one",
        ],
      },
    ],
  },

  challenges: {
    eyebrow: "Recognise the bottleneck",
    heading: "What is stopping your current website from bringing in business?",
    intro:
      "Select the situation that sounds closest to yours to see what is usually happening behind the scenes and how we fix it.",
    items: [
      {
        id: "unclear-offer",
        tag: "Clarity",
        problem: "People visit, scroll briefly, and leave without calling or filling out the form.",
        cause:
          "Generic headlines, buried pricing context, or too many competing buttons force visitors to guess whether you serve their exact need.",
        deliverable:
          "Website strategy & information architecture that puts your core offer, proof, and primary action in the first screen.",
      },
      {
        id: "mobile-friction",
        tag: "Usability",
        problem: "The site looks acceptable on a laptop, but feels cramped or slow on a phone.",
        cause:
          "Desktop templates shrunk down to mobile often create tiny tap targets, horizontal overflow, and heavy unoptimized scripts.",
        deliverable:
          "Mobile-first UI/UX wireframes, responsive breakpoints (320px–1920px), and lean frontend code tested on real devices.",
      },
      {
        id: "template-look",
        tag: "Trust",
        problem: "Your business has strong offline credibility, but your website looks like everyone else’s.",
        cause:
          "Off-the-shelf themes with stock layouts make established companies look interchangeable and hide what sets your team apart.",
        deliverable:
          "Custom UI design system aligned with your brand typography, colours, and real workflow visuals.",
      },
      {
        id: "hard-updates",
        tag: "Control",
        problem: "Every small text, service, or image update requires waiting on a developer.",
        cause:
          "Hard-coded pages or fragile page-builder plugins break alignment whenever non-technical staff edit content.",
        deliverable:
          "Structured CMS collections and guarded layout blocks so your team can publish updates safely.",
      },
    ],
  },

  approach: {
    eyebrow: "How we solve it",
    heading: "UI/UX design and engineering under one roof",
    summary:
      "Designing screens in isolation from development creates handoff delays and broken interactions. At ASKreativ, user research, wireframing, UI design, and frontend/backend engineering happen in one continuous workflow.",
    pillars: [
      {
        title: "Research before pixels",
        detail:
          "We audit your current analytics, map the questions your sales team hears every week, and structure pages around how buyers actually compare options.",
      },
      {
        title: "Interactive prototypes you can click",
        detail:
          "Before writing production code, we share clickable wireframes and UI prototypes so you can test navigation, copy hierarchy, and mobile flow early.",
      },
      {
        title: "Built for speed, search, and handoff",
        detail:
          "Clean semantic markup, compressed assets, accessible keyboard/touch controls, and direct integration with your CRM, WhatsApp, or email inbox.",
      },
    ],
  },

  scope: {
    eyebrow: "What is included",
    heading: "Every layer from user research to launch and maintenance",
    intro:
      "Filter by stage or expand any capability to see what our team produces and what you receive.",
    categories: [
      { id: "all", label: "All capabilities" },
      { id: "ux", label: "Strategy & UI/UX" },
      { id: "build", label: "Engineering & CMS" },
      { id: "launch", label: "Speed & Care" },
    ],
    items: [
      {
        id: "strategy",
        category: "ux",
        title: "Website strategy",
        summary: "Clear positioning, conversion goals, and page-by-page priorities.",
        deliverable: "Goal map, competitor UX review, and conversion funnel plan.",
      },
      {
        id: "research",
        category: "ux",
        title: "User research",
        summary: "Understanding what visitors search for and where they hesitate.",
        deliverable: "Audience intent notes, objection list, and task-flow audit.",
      },
      {
        id: "ia",
        category: "ux",
        title: "Information architecture",
        summary: "Logical navigation so people find services in two clicks or fewer.",
        deliverable: "Visual sitemap, menu hierarchy, and internal linking plan.",
      },
      {
        id: "uiux",
        category: "ux",
        title: "UI/UX design",
        summary: "Accessible typography, contrast, spacing, and interactive states.",
        deliverable: "Component library, dark/light tokens, and responsive screen designs.",
      },
      {
        id: "wireframing",
        category: "ux",
        title: "Wireframing",
        summary: "Low-fidelity page blueprints to lock structure before styling.",
        deliverable: "Desktop and mobile structural wireframes for every key template.",
      },
      {
        id: "prototyping",
        category: "ux",
        title: "Prototyping",
        summary: "Clickable flows to test forms, menus, and interactive sections early.",
        deliverable: "Interactive browser-ready prototype for stakeholder review.",
      },
      {
        id: "responsive",
        category: "build",
        title: "Responsive development",
        summary: "Fluid layouts tested from 320px phones to 1920px wide monitors.",
        deliverable: "Cross-browser frontend with touch, keyboard, and reduced-motion support.",
      },
      {
        id: "fullstack",
        category: "build",
        title: "Frontend & backend",
        summary: "Custom forms, API integrations, booking logic, and secure data handling.",
        deliverable: "Production frontend, server endpoints, and CRM/email webhook wiring.",
      },
      {
        id: "ecommerce",
        category: "build",
        title: "E-commerce",
        summary: "Product catalogues, variant selection, cart flows, and payment gateways.",
        deliverable: "Storefront, checkout integration, and order notification setup.",
      },
      {
        id: "cms",
        category: "build",
        title: "CMS setup",
        summary: "Manage pages, services, articles, and media without touching code.",
        deliverable: "Structured content models and editor training walkthrough.",
      },
      {
        id: "performance",
        category: "launch",
        title: "Performance optimisation",
        summary: "Fast first paint, lean scripts, modern image formats, and zero layout shift.",
        deliverable: "Core Web Vitals tuning, asset compression, and caching headers.",
      },
      {
        id: "maintenance",
        category: "launch",
        title: "Testing, deployment & maintenance",
        summary: "Pre-launch QA, SSL/DNS cutover, backups, and ongoing updates.",
        deliverable: "QA checklist sign-off, live deployment, and post-launch support window.",
      },
    ],
  },

  process: {
    eyebrow: "Our working process",
    heading: "From first brief to a live website you own completely",
    intro:
      "You know what is happening at every stage, how much time it needs from your team, and when you will see working previews.",
    steps: [
      {
        phase: "01 / Discovery & Research",
        title: "Align on business goals and user questions",
        body: "We review your current site (if any), define the primary action visitors should take, and gather your core services, audience details, and brand assets.",
        involvement: "1 kickoff call + sharing existing materials",
      },
      {
        phase: "02 / Architecture & Wireframes",
        title: "Map the sitemap and test the layout structure",
        body: "Our UI/UX team designs the navigation and low-fidelity wireframes so we agree on content hierarchy and user flow before visual styling begins.",
        involvement: "Review clickable wireframe & confirm page structure",
      },
      {
        phase: "03 / UI Design & Prototype",
        title: "Craft the visual system and interactive states",
        body: "We apply your typography, colour palette, custom graphics, and micro-interactions across desktop and mobile viewports.",
        involvement: "Interactive design review & single consolidated feedback round",
      },
      {
        phase: "04 / Development & Integration",
        title: "Build responsive frontend, backend, and CMS",
        body: "We engineer the production site, connect forms or e-commerce/CRM integrations, set up SEO metadata, and optimize loading performance.",
        involvement: "Test staging link on your own phone and laptop",
      },
      {
        phase: "05 / QA, Launch & Handover",
        title: "Verify every link, form, and speed metric before go-live",
        body: "We test across screen sizes, configure SSL and redirects, launch on your domain, and hand over full repository/CMS access with a walkthrough.",
        involvement: "Final launch sign-off & CMS handover session",
      },
    ],
  },

  outcomes: {
    eyebrow: "Expected business outcomes",
    heading: "What improves when UX, speed, and clarity work together",
    intro:
      "We do not promise overnight magic. Instead, we focus on measurable improvements you can verify in analytics and your sales inbox.",
    disclaimer:
      "Illustrative comparison only — actual outcomes depend on your offer, traffic quality, and response speed.",
    metrics: [
      {
        label: "Visitor-to-enquiry clarity",
        before: 32,
        after: 84,
        note: "Clear above-the-fold offer & shorter form steps",
      },
      {
        label: "Mobile usability score",
        before: 48,
        after: 95,
        note: "44px+ tap targets, zero horizontal overflow",
      },
      {
        label: "Page load responsiveness",
        before: 41,
        after: 92,
        note: "Lean bundles, modern WebP assets, minimal blocking scripts",
      },
      {
        label: "Search & metadata readiness",
        before: 38,
        after: 90,
        note: "Semantic headings, schema, clean URLs & sitemap",
      },
    ],
    howMeasured: [
      "Enquiry form completion rate vs. total page visits",
      "Click-to-call and WhatsApp tap tracking",
      "Mobile vs. desktop bounce rate and scroll depth",
      "Core Web Vitals (LCP, INP, CLS) in Search Console",
    ],
  },

  whyAskreativ: {
    eyebrow: "Why ASKreativ",
    heading: "Built for long-term ownership, not agency lock-in",
    points: [
      {
        title: "Full ownership from day one",
        detail: "Your domain, hosting, CMS, and source code remain registered under your business name.",
      },
      {
        title: "Transparent scope & milestones",
        detail: "Every deliverable, revision round, and third-party integration is agreed in writing before work starts.",
      },
      {
        title: "Direct collaboration",
        detail: "You review live staging links directly with the designers and engineers building your site.",
      },
      {
        title: "Post-launch continuity",
        detail: "After launch, we stay available for performance checks, new landing pages, SEO updates, and feature additions.",
      },
    ],
  },

  relatedIds: ["branding", "seo", "marketing", "ai"],

  faqs: [
    [
      "How long does a typical website project take?",
      "A focused business website usually takes 3 to 5 weeks from discovery to launch, depending on page count, copy readiness, and custom integrations. E-commerce or custom web applications are scoped with a milestone schedule upfront.",
    ],
    [
      "Do you include UI/UX design, or do I need to bring a Figma file?",
      "UI/UX design is built into our process. If you already have brand guidelines or wireframes, we work from them; otherwise, we handle user research, information architecture, wireframing, and UI prototyping from scratch.",
    ],
    [
      "What do you need from me to get started?",
      "A clear overview of your services, target customers, any existing website or analytics access, and brand assets (logo, photos, or copy). If your copy needs structuring, we help shape the page messaging during wireframing.",
    ],
    [
      "Will I be able to edit text and images myself after launch?",
      "Yes. When you need ongoing updates, we configure a clean CMS or structured content files so your team can update text, services, and media without breaking page layouts.",
    ],
    [
      "How many revision rounds are included?",
      "We structure reviews at two clear checkpoints—wireframes and visual UI prototype—with dedicated feedback rounds at each stage so changes are fast and predictable.",
    ],
    [
      "Who owns the website code, domain, and hosting?",
      "You do. Everything is deployed under your own accounts or transferred to you on completion, with zero proprietary lock-in.",
    ],
    [
      "Will the website be SEO-friendly out of the box?",
      "Yes. Every build includes semantic heading hierarchy, clean URLs, Open Graph and meta tags, fast mobile loading, image alt attributes, and XML sitemap readiness.",
    ],
    [
      "What affects the cost of a website project?",
      "Pricing depends on the number of unique page templates, custom interactive features, e-commerce or payment workflows, CRM/ERP integrations, and whether copywriting or photography is needed.",
    ],
    [
      "How will we know if the new website is actually working?",
      "We set up event tracking for form submissions, phone taps, and WhatsApp clicks so you can compare enquiries before and after launch alongside traffic and page speed reports.",
    ],
    [
      "What happens after the website goes live?",
      "We include a post-launch support window to monitor live performance, fix any edge-case issues, and guide your team. Ongoing maintenance and growth retainers are optional.",
    ],
  ],
};
