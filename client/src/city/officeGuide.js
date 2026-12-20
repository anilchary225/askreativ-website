export const clients = [
  {name:"Rooftop Urja",src:"/clients/rooftop-urja.webp",width:800,height:322},
  {name:"Ignite",src:"/clients/ignite.webp",width:1600,height:1471},
  {name:"Teacher Diaries Podcast",src:"/clients/teacher-diaries.png",width:1536,height:1024},
  {name:"Zenith Sports Arena",src:"/clients/zenith.webp",width:1200,height:454},
];

export const guides = {
  ai: {
    hello:"What takes up your team’s time? I can show you how to handle routine enquiries and follow-ups.",
    example:"A new enquiry can create a lead, notify a sales rep and schedule a reminder if nobody replies.",
    start:"Choose one repetitive task. Bring a sample input, the outcome you want and any exceptions a person should handle.",
    teams:["Website Development","ERP & Systems"],
    together:"A website form captures an enquiry. Automation routes it to a sales rep and records the next step in the CRM."
  },
  hq: {
    hello:"Welcome to Askreative. Are you looking to build a product, reach more people or simplify your operations?",
    example:"A launch can bring together a new identity, a website and a campaign that directs people to the right page.",
    start:"Tell us who you want to reach, what they should be able to do and where the current experience falls short.",
    teams:["Technology","Marketing","Design"],
    together:"Design defines the identity, technology builds the customer experience and marketing introduces it to the audience."
  },
  branding: {
    hello:"What should customers remember about your business? Let’s explore identity, colour and campaign design.",
    example:"A visual identity can include logo variations, a type system, a colour palette and examples for print and social posts.",
    start:"Bring your current materials, audience, brand values and examples of where the design will appear.",
    teams:["Website Development","Traditional Marketing"],
    together:"The design team adapts the same identity for responsive screens, printed banners and large outdoor placements."
  },
  seo: {
    hello:"What would your customers type into search? Let’s see how those searches connect to your website.",
    example:"For a local service, a review might reveal a missing location page or a title that fails to explain the offer.",
    start:"Share the pages that matter most and the questions customers ask. We can use these to prioritize a search review.",
    teams:["Website Development","Digital Marketing"],
    together:"Search research informs page structure, while campaign questions help identify topics to explain in more depth."
  },
  web: {
    hello:"What should visitors do on your website? I can walk you through page speed, search and enquiries.",
    example:"A mobile service page can connect a clear explanation to a short enquiry form and a confirmation message.",
    start:"List the main pages, your audience and one action you want visitors to take. Gather existing copy and brand assets.",
    teams:["Branding & Design","SEO Services"],
    together:"Design shapes the page components. Search research informs the headings, navigation and content."
  },
  erp: {
    hello:"Where does work get stuck between teams? Let’s trace a customer request through your business.",
    example:"When a quote becomes an order, a connected system can update its status and tell the operations team what to do next.",
    start:"Map one process, including approvals, team permissions and the spreadsheets or tools you use today.",
    teams:["AI Automation","Mobile App Development"],
    together:"A mobile team updates a job on site. The ERP records its status and an automated message alerts the next team."
  },
  marketing: {
    hello:"Do you want more people to find your brand or more enquiries? Let’s explore campaign options.",
    example:"A campaign can test two creative concepts, direct visitors to a landing page and track completed enquiries.",
    start:"Define your audience, offer, budget range and the action that will tell you a campaign is working.",
    teams:["Branding & Design","Website Development"],
    together:"Creative assets introduce the offer. The landing page carries the same message through to the enquiry form."
  },
  apps: {
    hello:"Who will use your app? I can explain mobile experiences for customers and internal teams.",
    example:"A booking app could let customers choose a time, confirm a booking and review it later on their phone.",
    start:"Describe the most important task, target devices and any data the app needs from existing systems.",
    teams:["ERP & Systems","Branding & Design"],
    together:"A shared design system keeps mobile screens consistent while the ERP connects them to existing business records."
  },
  traditional: {
    hello:"Where will people see your message? Let’s compare outdoor signs, banners and local print placements.",
    example:"A store opening can use a roadside sign for directions and smaller printed pieces for the offer and opening hours.",
    start:"Bring the location, intended viewing distance, print dimensions and dates for your campaign.",
    teams:["Branding & Design","Digital Marketing"],
    together:"Brand design carries across print and digital creative. A QR link can connect an outdoor placement to a campaign page."
  }
};

export const receptionist = id =>
  ["erp","web","marketing","traditional"].includes(id) ? "director" : "host";
