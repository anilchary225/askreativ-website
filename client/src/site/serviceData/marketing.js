export const marketingServiceData = {
  id: "marketing",
  accent: "#7c4dff",
  accentSoft: "rgba(124, 77, 255, 0.14)",
  bgVariant: "silk",
  hero: {
    eyebrow: "Digital Marketing & Performance",
    headline: "Which ads actually bring in customers—and which just burn budget?",
    highlightWord: "customers—and",
    summary:
      "Clicks and likes do not pay the bills. We connect audience research, Google & Meta ad creative, remarketing, and conversion tracking to real phone calls, WhatsApp messages, and qualified enquiry forms.",
    primaryCta: "Plan a campaign",
    secondaryCta: "Try the campaign simulator",
    heroPreviewTitle: "Campaign Attribution Flow",
    heroPreviewModes: [
      {
        id: "targeting",
        label: "Audience & Intent",
        metric: "Right buyer",
        metricSub: "Search intent + Meta audience layering",
        points: [
          "Google Search ads for active high-intent buyers",
          "Meta (Instagram & Facebook) ads for demand & retargeting",
          "Negative keywords & exclusions to cut wasted spend",
        ],
      },
      {
        id: "creative",
        label: "Creative & Offer",
        metric: "A/B tested",
        metricSub: "Message matched to the landing page",
        points: [
          "Clear offer hooks instead of generic brand slogans",
          "Multiple ad angles tested side-by-side",
          "Dedicated landing-page alignment to lift conversion",
        ],
      },
      {
        id: "tracking",
        label: "Conversion Loop",
        metric: "Full tracking",
        metricSub: "Every rupee tied to lead quality",
        points: [
          "GA4, Meta Pixel & Conversion API event tracking",
          "Feedback loop with your sales team on lead fit",
          "Weekly budget shifts toward winning campaigns",
        ],
      },
    ],
  },

  challenges: {
    eyebrow: "Recognise the leak",
    heading: "Why paid campaigns often disappoint before they scale",
    intro: "Select a common bottleneck to see how we diagnose and fix wasted ad spend.",
    items: [
      {
        id: "vanity-clicks",
        tag: "Lead Quality",
        problem: "You get plenty of clicks or cheap leads, but your sales team says almost none are a good fit.",
        cause:
          "Broad targeting, clickbait ad copy, or instant forms without qualifying questions attract casual browsers.",
        deliverable:
          "Audience refinement, tighter offer framing, and landing-page qualification linked to conversion tracking.",
      },
      {
        id: "no-attribution",
        tag: "Tracking",
        problem: "You are spending across Google and Meta, but cannot tell which campaign actually produced customers.",
        cause:
          "Missing UTM tags, broken pixel events, or unmeasured WhatsApp/phone taps leave you guessing.",
        deliverable:
          "End-to-end conversion tracking across forms, calls, and WhatsApp so cost-per-enquiry is visible.",
      },
      {
        id: "creative-fatigue",
        tag: "Creative",
        problem: "An ad worked for three weeks, then cost per lead doubled.",
        cause:
          "Running one static visual to the same local audience causes ad fatigue and rising frequency.",
        deliverable:
          "Structured creative testing with fresh hooks, formats, and remarketing sequences.",
      },
      {
        id: "landing-mismatch",
        tag: "Conversion",
        problem: "People click the ad, land on the homepage, and drop off immediately.",
        cause:
          "Sending campaign traffic to a generic homepage instead of a focused page matching the ad’s promise.",
        deliverable:
          "Campaign-aligned landing experience with clear pricing context and fast enquiry steps.",
      },
    ],
  },

  approach: {
    eyebrow: "How we solve it",
    heading: "Creative, targeting, and landing pages managed as one system",
    summary:
      "Paid marketing fails when ads, landing pages, and sales follow-up are disconnected. We manage strategy, creative testing, audience segmentation, and conversion tracking together so every week’s data sharpens the next.",
    pillars: [
      {
        title: "Start with economics, not impressions",
        detail:
          "We define what a qualified enquiry is worth to your business and structure budgets and channels around realistic acquisition goals.",
      },
      {
        title: "Test creatives deliberately",
        detail:
          "Instead of guessing one winning ad, we test clear problem-solution angles and formats, keeping only what earns qualified responses.",
      },
      {
        title: "Close the loop with your team",
        detail:
          "Once your team marks which enquiries were genuine, we feed that signal back into targeting and bidding.",
      },
    ],
  },

  scope: {
    eyebrow: "What is included",
    heading: "Everything needed to plan, launch, and optimise campaigns",
    intro: "Filter by stage or expand any capability to see what is included.",
    categories: [
      { id: "all", label: "All capabilities" },
      { id: "strategy", label: "Strategy & Content" },
      { id: "ads", label: "Paid Channels" },
      { id: "tracking", label: "Tracking & Growth" },
    ],
    items: [
      {
        id: "mkt-strategy",
        category: "strategy",
        title: "Marketing strategy",
        summary: "Channel mix, budget allocation, offer positioning, and funnel plan.",
        deliverable: "90-day campaign roadmap tied to business enquiry targets.",
      },
      {
        id: "audience",
        category: "strategy",
        title: "Audience research",
        summary: "Define buyer segments, search intent, geo-targeting, and exclusions.",
        deliverable: "Target persona & search/social audience matrix.",
      },
      {
        id: "smm",
        category: "strategy",
        title: "Social media management",
        summary: "Consistent editorial calendar, reels/carousels, and profile positioning.",
        deliverable: "Monthly content plan, designed creatives, and scheduled publishing.",
      },
      {
        id: "content-mkt",
        category: "strategy",
        title: "Content marketing",
        summary: "Educational posts, case breakdowns, and lead magnets that build trust.",
        deliverable: "Monthly content assets aligned with buyer questions.",
      },
      {
        id: "google-ads",
        category: "ads",
        title: "Google Ads",
        summary: "High-intent Search, Performance Max, and local call/lead campaigns.",
        deliverable: "Structured ad groups, negative keyword lists, and bid management.",
      },
      {
        id: "meta-ads",
        category: "ads",
        title: "Meta Ads",
        summary: "Targeted Facebook & Instagram campaigns with multi-format creative tests.",
        deliverable: "Ad copy, static/video creatives, and audience split tests.",
      },
      {
        id: "lead-gen",
        category: "ads",
        title: "Lead generation",
        summary: "Landing-page and native lead forms tuned for quality over raw volume.",
        deliverable: "Qualified lead capture flow connected to email, CRM, or WhatsApp.",
      },
      {
        id: "remarketing",
        category: "tracking",
        title: "Remarketing",
        summary: "Re-engage website visitors and social engagers who did not enquire yet.",
        deliverable: "Segmented retargeting sequences with frequency caps.",
      },
      {
        id: "conv-tracking",
        category: "tracking",
        title: "Conversion tracking",
        summary: "Accurate measurement of form submits, calls, WhatsApp taps, and purchases.",
        deliverable: "GA4, Google Tag Manager, and Meta Pixel/CAPI setup.",
      },
      {
        id: "optimisation",
        category: "tracking",
        title: "Campaign optimisation",
        summary: "Weekly pruning of underperforming ads and scaling of winning segments.",
        deliverable: "Transparent performance report with clear next-week actions.",
      },
    ],
  },

  process: {
    eyebrow: "Our working process",
    heading: "How we launch and refine your campaigns",
    intro: "Clear milestones from tracking setup to weekly optimisation.",
    steps: [
      {
        phase: "01 / Audit & Tracking Setup",
        title: "Verify pixels, tags, and landing-page readiness",
        body: "Before spending a rupee on ads, we audit your offer, fix conversion tracking, and ensure the landing page answers buyer questions.",
        involvement: "Grant ad account access + confirm offer & target geography",
      },
      {
        phase: "02 / Creative & Campaign Build",
        title: "Launch structured tests across search and social",
        body: "We write ad copy, design multiple creative angles, configure audience and keyword exclusions, and launch controlled test sets.",
        involvement: "Approve ad creatives and copy before campaigns go live",
      },
      {
        phase: "03 / Lead Quality Calibration",
        title: "Match ad data against real sales conversations",
        body: "We review early enquiries with your team to see which campaigns bring serious buyers and adjust targeting or form friction.",
        involvement: "Share weekly feedback on lead quality",
      },
      {
        phase: "04 / Scale & Refresh",
        title: "Shift budget to winners and rotate fresh creatives",
        body: "We pause low-intent segments, refresh creatives before fatigue hits, and scale channels with the strongest return.",
        involvement: "Monthly strategy & budget review",
      },
    ],
  },

  outcomes: {
    eyebrow: "Expected business outcomes",
    heading: "What improves when tracking and creative work together",
    intro: "Better targeting and clearer landing pages reduce wasted clicks and improve sales-team confidence.",
    disclaimer: "Illustrative benchmark only — actual ad performance depends on market competition, offer, and budget.",
    metrics: [
      {
        label: "Conversion tracking accuracy",
        before: 30,
        after: 95,
        note: "Forms, calls, and WhatsApp taps tracked cleanly",
      },
      {
        label: "Ad-to-landing-page relevance",
        before: 40,
        after: 90,
        note: "Visitors see the exact offer promised in the ad",
      },
      {
        label: "Qualified enquiry ratio",
        before: 34,
        after: 78,
        note: "Fewer irrelevant clicks through exclusions & better hooks",
      },
      {
        label: "Creative test velocity",
        before: 25,
        after: 85,
        note: "Structured A/B testing prevents ad fatigue",
      },
    ],
    howMeasured: [
      "Cost per qualified enquiry (not just raw clicks)",
      "Conversion rate from ad click to completed form or call",
      "Lead-to-meeting or lead-to-sale feedback from your team",
      "Channel-by-channel return on ad spend",
    ],
  },

  whyAskreativ: {
    eyebrow: "Why ASKreativ",
    heading: "Marketing accountable to real enquiries",
    points: [
      {
        title: "Your ad accounts, your data",
        detail: "Campaigns run inside your own Google Ads and Meta Business Manager accounts—you keep full history.",
      },
      {
        title: "No vanity-metric fluff",
        detail: "We report enquiries, cost per lead, and creative learnings clearly without hiding behind impressions.",
      },
      {
        title: "Landing-page & automation ready",
        detail: "Need a faster landing page or instant WhatsApp follow-up? Our web and AI teams sit right beside marketing.",
      },
      {
        title: "Disciplined budget testing",
        detail: "We test small, cut waste fast, and scale only what proves itself.",
      },
    ],
  },

  relatedIds: ["web", "seo", "branding", "ai"],

  faqs: [
    [
      "How much ad budget do we need to get started?",
      "Ad spend is paid directly to Google or Meta and depends on your industry competition and city. During discovery, we recommend a realistic starting test budget based on expected click costs.",
    ],
    [
      "Should we start with Google Ads or Meta (Instagram/Facebook) Ads?",
      "If customers are actively searching for your service right now, Google Search captures high intent. If you are introducing a new offer, visual product, or building local awareness, Meta Ads work well. Often both work best together with remarketing.",
    ],
    [
      "Do you design the ad creatives and write the copy?",
      "Yes. Strategy, ad copywriting, static/carousel creatives, and campaign setup are all handled by our team.",
    ],
    [
      "Who pays for the ad spend—ASKreativ or us?",
      "You pay Google and Meta directly using your own billing method inside your own ad accounts, so you have 100% visibility into every rupee spent.",
    ],
    [
      "How soon will we start seeing enquiries?",
      "Once tracking and creatives are approved, campaigns can start generating traffic and enquiries within days, with the first 2 to 4 weeks focused on calibrating lead quality.",
    ],
    [
      "What if we get leads that aren’t a good fit?",
      "That is why we review lead quality with your team early—adjusting keyword exclusions, ad copy clarity, audience filters, and form questions to filter out poor fits.",
    ],
    [
      "Do you also manage organic social media?",
      "Yes. We offer structured social media management alongside paid campaigns so visitors who check your profile see an active, credible brand.",
    ],
    [
      "Can you build a dedicated landing page for our ads?",
      "Yes. Sending paid traffic to a focused landing page usually outperforms sending it to a general homepage, and our web team can build it cleanly.",
    ],
  ],
};
