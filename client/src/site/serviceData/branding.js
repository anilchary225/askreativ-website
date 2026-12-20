export const brandingServiceData = {
  id: "branding",
  accent: "#e85d22",
  accentSoft: "rgba(232, 93, 34, 0.14)",
  bgVariant: "aurora",
  hero: {
    eyebrow: "Branding & Visual Identity",
    headline: "They’ve seen your business before. Do they recognise it immediately?",
    highlightWord: "recognise",
    summary:
      "When your logo, social posts, packaging, and website each look like a different company, customers hesitate. We build cohesive visual identities, typography systems, colour palettes, and brand guidelines so every touchpoint feels unmistakably yours.",
    primaryCta: "Discuss your brand",
    secondaryCta: "Open brand identity studio",
    heroPreviewTitle: "Identity System Preview",
    heroPreviewModes: [
      {
        id: "mark",
        label: "Logo & Grid",
        metric: "Scalable mark",
        metricSub: "Clear at 16px favicon & 20ft hoarding",
        points: [
          "Primary, stacked, and monochrome logo lockups",
          "Geometric construction grid & clear-space rules",
          "Vector master files for print, web, and embroidery",
        ],
      },
      {
        id: "system",
        label: "Type & Colour",
        metric: "WCAG-tested",
        metricSub: "Palette built for screens & CMYK print",
        points: [
          "Expressive display + readable body font pairing",
          "HEX, RGB, CMYK, and Pantone-ready colour specs",
          "Documented hierarchy for ads, decks, and UI",
        ],
      },
      {
        id: "kit",
        label: "Brand Collateral",
        metric: "Ready-to-use",
        metricSub: "Templates your team can ship daily",
        points: [
          "Business cards, letterheads, and pitch decks",
          "Packaging labels, boxes, and retail signage",
          "Social media creative templates & campaign kits",
        ],
      },
    ],
  },

  challenges: {
    eyebrow: "Recognise the gap",
    heading: "Why strong businesses still struggle to stand out visually",
    intro:
      "Select a common branding challenge to see what causes it and what our design team delivers to fix it.",
    items: [
      {
        id: "inconsistent",
        tag: "Consistency",
        problem: "Your website, Instagram posts, and printed brochures look like three different companies.",
        cause:
          "Different vendors or freelancers invent new fonts and colours for every campaign because there is no shared brand guideline.",
        deliverable:
          "A unified visual identity system and practical brand guidelines document that any designer or printer can follow.",
      },
      {
        id: "outdated-logo",
        tag: "Recognition",
        problem: "Your logo blurs on mobile screens, dark backgrounds, or small packaging labels.",
        cause:
          "Overly detailed icons, thin gradients, or raster-only files lose legibility outside a large white page.",
        deliverable:
          "Rebranding or logo refinement with responsive mark variations, monochrome versions, and crisp SVG/EPS masters.",
      },
      {
        id: "price-competition",
        tag: "Positioning",
        problem: "Customers compare you purely on price because your presentation feels generic.",
        cause:
          "Without deliberate brand positioning and colour/typography psychology, prospects cannot feel the difference in quality.",
        deliverable:
          "Brand discovery & positioning workshop translating your strengths into a distinctive visual language.",
      },
      {
        id: "packaging-shelf",
        tag: "Print & Shelf",
        problem: "Packaging or print collateral looks flat or prints in the wrong shade.",
        cause:
          "Designs created only in RGB without print bleed, dielines, or CMYK calibration shift colour on press.",
        deliverable:
          "Print-ready packaging, brochures, and collateral with calibrated colour profiles and vendor-ready files.",
      },
    ],
  },

  approach: {
    eyebrow: "How we solve it",
    heading: "Strategy-led design built for real-world applications",
    summary:
      "A logo alone is not a brand. We start with positioning and audience perception, then test every colour, font, and layout across actual business cards, packaging, social creatives, and digital screens before handing over the final kit.",
    pillars: [
      {
        title: "Brand discovery & positioning",
        detail:
          "We map your audience, competitors, and core promise so visual decisions support how you want to be remembered.",
      },
      {
        title: "Colour psychology & typographic voice",
        detail:
          "Every hue and typeface is chosen for emotional tone, legibility across devices, and reliable reproduction in print.",
      },
      {
        title: "End-to-end collateral & guidelines",
        detail:
          "From social media creatives and packaging to print brochures, you receive editable templates and clear usage rules.",
      },
    ],
  },

  scope: {
    eyebrow: "What is included",
    heading: "Complete brand identity, print, and digital design scope",
    intro: "Filter by discipline or expand any item to see the exact deliverables.",
    categories: [
      { id: "all", label: "All deliverables" },
      { id: "strategy", label: "Discovery & Core" },
      { id: "system", label: "Identity System" },
      { id: "collateral", label: "Collateral & Print" },
    ],
    items: [
      {
        id: "discovery",
        category: "strategy",
        title: "Brand discovery & positioning",
        summary: "Clarify who you serve, what sets you apart, and how your brand should feel.",
        deliverable: "Positioning brief, audience moodboards, and visual direction options.",
      },
      {
        id: "rebranding",
        category: "strategy",
        title: "Rebranding",
        summary: "Modernise an established identity without losing hard-earned recognition.",
        deliverable: "Brand audit, evolution roadmap, and transition rollout assets.",
      },
      {
        id: "logo",
        category: "system",
        title: "Logo design",
        summary: "Memorable primary, icon, and responsive lockups built on clean geometry.",
        deliverable: "Vector AI, SVG, EPS, and high-res PNG files in light, dark, and mono.",
      },
      {
        id: "visual-id",
        category: "system",
        title: "Visual identity",
        summary: "Graphic motifs, patterns, iconography, and photo treatment rules.",
        deliverable: "Cohesive visual language ready for web, print, and video.",
      },
      {
        id: "typography",
        category: "system",
        title: "Typography",
        summary: "Display and body font pairings tuned for hierarchy and readability.",
        deliverable: "Licensed/open-source font stack with size & spacing scale.",
      },
      {
        id: "colour",
        category: "system",
        title: "Colour psychology",
        summary: "Primary, secondary, and surface palettes balanced for trust and contrast.",
        deliverable: "HEX, RGB, and CMYK colour specifications with contrast ratios.",
      },
      {
        id: "guidelines",
        category: "system",
        title: "Brand guidelines",
        summary: "Clear rules so internal teams and external vendors stay consistent.",
        deliverable: "Structured PDF/digital brand book covering do’s, don’ts, and examples.",
      },
      {
        id: "packaging",
        category: "collateral",
        title: "Packaging",
        summary: "Boxes, labels, sleeves, and unboxing details that stand out on shelves.",
        deliverable: "Print-ready dieline artwork with CMYK specs and 3D mockups.",
      },
      {
        id: "social",
        category: "collateral",
        title: "Social media creatives",
        summary: "Reusable post, carousel, and ad layouts aligned to your identity.",
        deliverable: "Editable template set for announcements, offers, and educational posts.",
      },
      {
        id: "print",
        category: "collateral",
        title: "Print collateral",
        summary: "Business cards, brochures, flyers, letterheads, and event signage.",
        deliverable: "Press-ready PDFs with bleed, crop marks, and paper finish notes.",
      },
    ],
  },

  process: {
    eyebrow: "Our working process",
    heading: "How we take your brand from brief to rollout",
    intro: "Structured creative milestones so you never have to guess what comes next.",
    steps: [
      {
        phase: "01 / Brand Discovery",
        title: "Understand your market, audience, and personality",
        body: "We review your existing materials, competitors, and customer expectations to define the visual territory your brand should own.",
        involvement: "Brand questionnaire + 45-minute discovery call",
      },
      {
        phase: "02 / Concept & Logo Direction",
        title: "Explore distinct identity territories",
        body: "We present curated creative directions showing logo construction, colour psychology, and typography in context—not just isolated icons.",
        involvement: "Select preferred direction and share consolidated notes",
      },
      {
        phase: "03 / Identity & Collateral System",
        title: "Refine the mark and apply it across real touchpoints",
        body: "We polish the chosen identity and build out business cards, packaging, social templates, and print layouts.",
        involvement: "Review real-world mockups and approve final artwork",
      },
      {
        phase: "04 / Guidelines & Master Handover",
        title: "Deliver every vector, print, and digital asset",
        body: "You receive an organized folder of master files, web/print colour specs, font links, and a brand book your whole team can use.",
        involvement: "Final asset download & team walkthrough",
      },
    ],
  },

  outcomes: {
    eyebrow: "Expected business outcomes",
    heading: "What changes when your brand looks cohesive everywhere",
    intro: "Consistent visual identity reduces friction before a salesperson ever speaks to a prospect.",
    disclaimer: "Illustrative comparison only — reflects typical improvements in brand consistency and readiness.",
    metrics: [
      {
        label: "Cross-channel visual consistency",
        before: 30,
        after: 94,
        note: "Website, social, packaging, and print follow one system",
      },
      {
        label: "First-impression credibility",
        before: 42,
        after: 88,
        note: "Clear typography, balanced contrast, and intentional colour",
      },
      {
        label: "Campaign production speed",
        before: 35,
        after: 86,
        note: "Reusable social & print templates cut turnaround time",
      },
      {
        label: "Print & digital asset readiness",
        before: 40,
        after: 96,
        note: "Vector masters, CMYK profiles, and web-ready SVGs",
      },
    ],
    howMeasured: [
      "Consistency audit across website, social profiles, and print materials",
      "Time saved producing new ads, decks, and brochures from templates",
      "Ad click-through and landing-page engagement after visual alignment",
      "Direct brand-name search volume over time",
    ],
  },

  whyAskreativ: {
    eyebrow: "Why AsKreativ",
    heading: "Designed to work across web, print, and marketing",
    points: [
      {
        title: "Built by web & print specialists",
        detail: "Our brand systems are tested on real websites, mobile UI, and physical print collateral—not just presentation slides.",
      },
      {
        title: "100% source file ownership",
        detail: "You receive all editable vector masters, fonts, and templates with no ongoing licensing traps.",
      },
      {
        title: "Practical guidelines",
        detail: "No 90-page theory books—just clear rules, colour codes, and templates your team can apply immediately.",
      },
      {
        title: "Seamless digital handoff",
        detail: "Need a website, packaging run, or ad campaign next? Our internal teams already know your brand system.",
      },
    ],
  },

  relatedIds: ["web", "traditional", "marketing", "apps"],

  faqs: [
    [
      "How long does a complete branding & visual identity project take?",
      "A core logo and visual identity system typically takes 2 to 3 weeks. Adding packaging, print collateral, or full brand guidelines takes 3 to 5 weeks depending on the number of items.",
    ],
    [
      "Can you refresh our existing logo instead of starting from zero?",
      "Yes. During rebranding, we can preserve your recognisable symbol or colour equity while modernising proportions, typography, and digital legibility.",
    ],
    [
      "What file formats will we receive?",
      "You receive editable vector files (AI, EPS, SVG), print-ready PDFs with CMYK profiles, and web/social PNGs and WebP assets in light, dark, and monochrome variants.",
    ],
    [
      "How many logo concepts and revisions are included?",
      "We typically present 2 to 3 well-developed strategic directions—each shown in real-world context—followed by structured refinement rounds on the chosen direction.",
    ],
    [
      "Do you design packaging and print materials too?",
      "Yes. We design product boxes, labels, brochures, flyers, business cards, letterheads, and outdoor/event signage with press-ready dielines and bleed.",
    ],
    [
      "Do we own full copyright to the final brand assets?",
      "Yes. Upon project completion, full ownership and all master files are transferred to your business.",
    ],
    [
      "Can you create social media templates our team can edit?",
      "Yes. We can deliver reusable templates tailored to your typography and palette so your team can publish consistent posts quickly.",
    ],
    [
      "What affects the cost of a branding project?",
      "Scope depends on whether you need a logo refresh or full positioning, the number of collateral items (packaging, brochures, decks), and custom illustration or guideline depth.",
    ],
  ],
};
