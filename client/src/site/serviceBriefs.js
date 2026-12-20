// Proposed project outlines. Contract terms and client results are intentionally excluded.
export const briefs = {
  branding:{
    question:"Do you need a new identity or a more consistent one?",
    fit:"If customers know your sign but can’t spot your product on a shelf, test the existing identity at both sizes. A recognisable mark may only need clearer rules for using it.",
    steps:["Compare your packaging, website and social profiles with what customers see from competitors.","Review two real placements side by side. Approve a direction after checking colour, contrast and small sizes.","Test the chosen artwork in print and on screen. Package vector files, image exports and a short usage guide."],
    separate:"Naming, photography, font licences and physical printing need their own estimates.",
    check:"Cover the café name on the cup. Can a customer match the remaining mark to the shop sign?",
    metric:"Ask people to identify the same business across a shelf label, a social post and a shopfront. Track which materials your team still needs help producing.",
    support:"Keep a master artwork folder and a named reviewer for new templates.",
    faq:[["Can we keep our logo?","Yes. Start with a legibility check. A compact variation can work on smaller surfaces while the original stays on signage."],["What should I give the printer?","Ask for the printer’s size, bleed and colour requirements. Use the approved print PDF and request a proof before a full run."]],
    next:"traditional"
  },
  web:{
    question:"Should you rebuild the site or fix the enquiry journey?",
    fit:"If traffic reaches the right page but few people contact you, start with one mobile task. Rebuild when the underlying platform prevents essential changes or makes routine updates difficult.",
    steps:["Trace the path from the landing page to the sales inbox. Identify slow pages, unclear offers and fields people abandon.","Review the page structure, draft copy and a clickable mobile prototype. Agree on what editors can change in the CMS.","Build responsive pages, test keyboard navigation and form errors, then verify a test enquiry reaches the right inbox before release."],
    separate:"Hosting, domain renewal, extensive copywriting and custom CRM integrations depend on the agreed scope.",
    check:"Try booking a Saturday appointment on a phone. Does the selected date reach reception without anyone retyping it?",
    metric:"Compare form starts, successful submissions and suitable enquiries by device. Confirm that a recorded submission also arrived in the inbox.",
    support:"Agree who will handle backups, security updates, content changes and post-launch fixes.",
    faq:[["Can we keep existing search traffic?","Inventory indexed URLs before launch. Keep working addresses where possible, redirect changed paths and monitor errors. Rankings can still change."],["Can our staff update pages?","Identify the sections staff update regularly. Request editable fields and a walkthrough using an actual update before handover."]],
    next:"seo"
  },
  seo:{
    question:"Can a customer find you without searching your name?",
    fit:"Start with searches for a specific service in an area you actually cover. If the offer expires soon, consider a paid campaign while you work on long-term search visibility.",
    steps:["Review indexing, mobile performance and search queries in Search Console. Separate branded searches from discovery searches.","Match each important query to a useful page. Approve service descriptions, locations and business listing details.","Publish agreed fixes, link related pages and check whether search engines can reach the revised content."],
    separate:"Paid placements, ongoing article production and large development changes require separate planning.",
    check:"Search visits can come from outside the repair area. Count how many callers are in a postcode the shop serves.",
    metric:"Compare non-brand clicks and enquiries by landing page over similar periods. Check whether visitors are in the areas you serve.",
    support:"Revisit missed queries, outdated listings and pages that attract clicks without enquiries.",
    faq:[["Can you promise a first-place ranking?","No. Search results depend on the query, location, competition and search engine changes. Agree on business outcomes you can monitor."],["Do I need a page for every suburb?","Only when each page offers genuinely useful local information. A single accurate service-area page often answers the question better."]],
    next:"marketing"
  },
  marketing:{
    question:"Which campaigns deserve more of your budget?",
    fit:"Start with a defined offer and a team ready to follow up. If visitors already arrive but cannot complete an enquiry, repair the landing page before buying more traffic.",
    steps:["Define a suitable lead with sales. Review channels, previous campaign costs and the journey from ad to enquiry.","Approve a spending limit, audience and creative variations. Use campaign links to keep the source attached to the lead.","Test the form and tracking before launch. Compare responses in the ad platform with outcomes recorded by sales."],
    separate:"Media spend, creator fees, video shoots and new landing pages should appear separately in the proposal.",
    check:"Compare the cost of reaching one customer inside the delivery area for each ad, including the spend on unsuitable calls.",
    metric:"Divide spend by qualified enquiries for each campaign. Follow those enquiries through to bookings before shifting the budget.",
    support:"Set a review date and spending limits. Agree who can pause ads or approve new creative.",
    faq:[["Which channel should we try first?","Search can reach people already looking for an offer. Social campaigns can introduce an unfamiliar product through a demonstration. Test one audience and one action first."],["What if leads are cheap but irrelevant?","Review actual reasons for rejection. Tighten the service area, clarify price expectations or add one qualifying question before raising spend."]],
    next:"web"
  },
  traditional:{
    question:"What should someone remember after passing your sign?",
    fit:"A local opening can benefit from a message people see on their usual route. If the offer changes daily, keep permanent signage simple and move changing details to a web page.",
    steps:["Review sight lines, viewing time and the printer’s production specifications for each location.","Approve a distance mockup for signage and a close-up proof for handouts. Give each placement a clear next action.","Prepare artwork to size, verify the contact route and check a printed proof before authorising production."],
    separate:"Media rental, permits, printing, distribution and installation need vendor confirmation.",
    check:"Compare branch visits traced to the flyer with visits traced to the sign. Keep unattributed visits separate.",
    metric:"Compare calls to dedicated numbers, visits through campaign links and in-store mentions. Ask customers where they first heard about the offer.",
    support:"Keep editable files, expiry dates and a removal or replacement plan for temporary offers.",
    faq:[["Can we use one design everywhere?","Keep the same colours and core promise. Adapt the amount of information to the reading distance and time available."],["Where should the QR code go?","Use it on handouts or displays where people can stop. A short memorable name or direction is more useful on roadside signage."]],
    next:"branding"
  },
  apps:{
    question:"Would your customers use an app often enough to install it?",
    fit:"Repeat bookings, saved preferences or work away from a desk can justify an app. A responsive website may be simpler for occasional visitors making a single enquiry.",
    steps:["Map the repeat task, devices and connectivity needs. Compare a mobile website with Android and iOS options.","Test a prototype with returning users. Agree on permissions, payment steps and how people recover from an interrupted session.","Connect the agreed APIs, test on target devices and review a release build before submitting it through the agreed store accounts."],
    separate:"Store fees, payment processing, backend replacements and support for additional devices need separate estimates.",
    check:"Time a second booking and check whether customers can change the date without losing their saved choices.",
    metric:"Track completed tasks, repeat use and failures by app version. Compare the time needed to rebook with the previous route.",
    support:"Agree who owns store access, monitors crashes and tests updates when operating systems change.",
    faq:[["Should we launch on both platforms?","Use your customers’ device mix and the cost of supporting both versions to choose. One platform can be enough for an internal pilot."],["Can the app work offline?","Choose which tasks must work without a connection. Define how saved changes sync and how the app resolves conflicts before development."]],
    next:"erp"
  },
  erp:{
    question:"Can sales and operations agree on what’s available?",
    fit:"If teams retype orders and still disagree about stock, trace one transaction across departments. A shared register may be enough when the only problem is a missing update.",
    steps:["Map the order, approval and billing records. Identify duplicate entries and who can change each field.","Configure a trial workflow with sample records. Have each team check permissions, cancellation rules and stock adjustments.","Rehearse migration, compare balances and test integrations. Approve a cutover and rollback plan before training users."],
    separate:"Software subscriptions, historical data cleanup, hardware and custom connectors depend on your existing systems.",
    check:"Have two salespeople try to reserve the last item at once. Only one order should receive a confirmed allocation.",
    metric:"Compare order corrections, stock discrepancies and time from approval to invoice before and after the pilot.",
    support:"Assign an administrator for access changes and a team contact for reconciliation issues.",
    faq:[["Can we keep our accounting system?","Check which data it can exchange through supported APIs or imports. Agree which system owns each record and test a correction in both."],["Does every department have to switch at once?","A pilot can start with one branch or workflow. Define how other teams will see updates while both processes run."]],
    next:"ai"
  },
  ai:{
    question:"Which enquiries can an assistant handle on its own?",
    fit:"Begin with frequent questions that have approved answers. Simple routing may only need a rule. For uncertain requests, keep a person responsible for the final decision.",
    steps:["Group anonymised requests by intent. Mark topics the assistant may answer and those it must escalate.","Connect an approved knowledge source and test CRM handover. Review sample answers, missing information and conflicting instructions.","Run a supervised pilot. Check the human queue, retry behaviour and pause control before approving wider use."],
    separate:"Model usage, messaging fees, data preparation and additional integrations depend on volume and provider.",
    check:"Test an out-of-hours request for a special rate. Check that staff get the details and the assistant makes no price commitment.",
    metric:"Review a sample of answers for correctness alongside response time, repeat contacts and missed handovers. Check why people still need help.",
    support:"Assign someone to approve knowledge changes and retest common questions whenever an offer changes.",
    faq:[["What if the assistant has no answer?","Define a fallback that says what is missing, asks permission to collect contact details and passes the original question to staff."],["Can we review messages first?","Start in draft mode. Staff can approve, edit or reject suggestions and identify which responses are safe to automate."]],
    next:"erp"
  }
};
