import {homeSearchQuestions} from "./searchIntents.js";

// Keyed by the same service IDs as the homepage and contact routes.
export const handoffs = {
  branding: ["A new offer and a customer profile", "A visual identity and message for the offer", "web", "Apply the same promise to the landing page."],
  web: ["A customer requests a quote", "A form captures the service and preferred contact method", "erp", "Create a lead with an owner and a follow-up date."],
  seo: ["A local search reveals a common question", "A brief matches the search to a specific service", "web", "Answer the question on the page and offer a relevant next step."],
  marketing: ["An ad brings a visitor to a campaign page", "A campaign tag follows the enquiry", "erp", "Record whether the lead became a suitable sales opportunity."],
  traditional: ["A visitor scans a brochure", "A dedicated link identifies the print campaign", "web", "Open the matching offer on a phone."],
  apps: ["A returning customer selects a time", "A booking request includes the location and service", "erp", "Check availability before confirming the booking."],
  erp: ["A quote is waiting for approval", "The record identifies the owner and due date", "ai", "Prepare a reminder for the owner to review."],
  ai: ["A customer asks a question the assistant cannot answer", "A short summary includes the unanswered question", "erp", "Route the case to a person with the original conversation."]
};

export const steps = [
  ["Discovery","Where do customers drop out?","We trace a recent enquiry with you and agree on the problem to solve.","Project brief"],
  ["Research","What gets in their way?","We review customer questions, competitors and any traffic or sales data you can share.","Findings"],
  ["Strategy","What would count as progress?","We recommend a starting point. Together we choose a measure, such as qualified enquiries, and record the current figure.","Scope and measurement plan"],
  ["Planning","Who needs to be involved?","We set out the work in order. You confirm who can approve it and when they’re available.","Milestones and owners"],
  ["Design","Will customers understand it?","We show a prototype of the main customer task. You check the language and approve the direction.","Approved concept"],
  ["Execution","Can we try it before launch?","We build the agreed features and connect your tools. You supply final copy, artwork and access.","Working preview"],
  ["Testing","What if something breaks?","We try the main tasks on different devices, including keyboard use and error recovery. You flag anything that needs fixing.","Release checklist"],
  ["Launch","Who gives the go-ahead?","You authorise release. We publish, test a real enquiry route with you and check that the right person receives it.","Live handover"],
  ["Measurement","Did the change help?","We compare the agreed measure with its starting point. Your sales team tells us which enquiries were useful.","Performance review"],
  ["Improvement","What should we change next?","We rank remaining issues by impact and effort. You decide which changes to pursue.","Prioritised action list"]
];

export const industries = [
  ["Education","Parents can’t tell which programme fits their child.","Show the entry requirements, compare programmes and let parents request a call from the relevant admissions team.",["web","seo","erp"]],
  ["Retail","Customers see an item online but can’t tell if the local branch has it.","Show branch availability, reserve the item and send a collection update when staff confirm it.",["apps","erp"]],
  ["Healthcare","Patients call the front desk just to find the right clinic.","Show each location’s services and directions. Offer an appointment request without asking for medical details.",["seo","web"]],
  ["Local services","Enquiries arrive while the team is out on jobs.","Ask for the service area and job type, then assign the request to someone who can call back.",["marketing","ai","erp"]],
  ["Hospitality","A printed offer generates interest but few trackable bookings.","Match the venue signage to a mobile booking page and identify visits from each printed offer.",["branding","traditional","web"]]
];

export const questions = [
  ["Services and business growth",homeSearchQuestions],
  ["Choosing a service",[
    ["start","Which service should I start with?","If people can’t find you, look at search visibility and promotion. If they visit but leave, check the offer and enquiry form. If requests go unanswered, start with the handover to sales."],
    ["startup","Can a new business start with just one service?","Yes. For a first launch, a clear identity or a single page explaining your offer may be enough. Share your launch date and what you already have."],
    ["location","Do I need to be in Hyderabad?","Our team is based in Hyderabad. Share your location, time zone and any on-site requirements so we can confirm how to work together."],
    ["redesign","Can I keep my existing website?","We can review a single journey first. A clearer service page or a shorter form may solve the issue. A rebuild makes sense when the existing platform limits essential changes."],
    ["search","Should I choose SEO or paid ads?","Ads can test a time-sensitive offer while you have budget. SEO builds visibility for recurring searches over time. Compare the quality and cost of enquiries from each."]
  ]],
  ["Cost and delivery",[
    ["cost","How much will the project cost?","The estimate depends on deliverables, content, integrations and review rounds. Ask for a breakdown that separates project fees from hosting, media spend and other recurring costs."],
    ["timeline","How long will it take?","A campaign page and a connected booking system have different dependencies. Share your deadline so we can identify what needs approval before a launch date can be agreed."],
    ["custom","Can you connect a custom workflow to our software?","Tell us which tools you use and where staff retype information. We’ll check available integrations, permissions and what should happen if a step fails before confirming feasibility."],
    ["updates","How will I see progress?","Agree on a contact person, review dates and a place for feedback in the brief. Use each milestone to review the work and record decisions."]
  ]],
  ["After launch",[
    ["results","How will I know if the work is helping?","Choose a measurable action before launch. Compare enquiries with the previous period and check how many became bookings or sales. Traffic alone can’t tell you whether revenue grew."],
    ["ownership","Who owns the files and accounts?","Confirm source files, account access, licensing and transfer terms in the written agreement. Third-party fonts, software and stock assets may have separate licences."],
    ["maintenance","Is ongoing support included?","Check the proposal for the support period, fixes, updates and exclusions. Agree on ongoing maintenance separately if it falls outside the project scope."],
    ["prepare","What should I send first?","Share the problem, a link to your current work and an example of what a customer struggles with. Leave out passwords and private customer information. We’ll use the brief to discuss the next step."]
  ]]
];
