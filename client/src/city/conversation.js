export const introductions = {
  hq: "Welcome to Askreative. We design brands, build digital products and help businesses reach customers. Which team would you like to hear about?",
  ai: "We automate routine tasks so your team can spend more time helping customers. Where could you use a hand?",
  branding: "We give your business a recognisable look, from your logo to your ads. What would you like to design?",
  erp: "We connect orders, customer records and daily tasks in one system. Which part of your business should we explore?",
  web: "We build websites that load quickly and help visitors become customers. What would you like to improve?",
  marketing: "We plan digital campaigns to introduce your brand to people and bring in enquiries. What's your main goal?",
  seo: "We help customers find your pages when they search online. Which part of search would you like to understand?",
  apps: "We build mobile apps for your customers and your staff. What kind of app are you planning?",
  traditional: "We take your message into the neighbourhood with outdoor signs and printed ads. Which format interests you?"
};

export function greeting(hour) {
  return hour < 12 ? "morning" : hour < 17 ? "afternoon" : "evening";
}

export const prompts = {
  help: "How can I help you today?",
  morning: "Good morning!",
  afternoon: "Good afternoon!",
  evening: "Good evening!",
  detail: "Would you like an example, an introduction to the team, or help getting started?",
  example: "Would you like to meet the team or hear how to get started?",
  together: "Would you like to see an example or hear how to get started?",
  start: "Would you like to visit the workspace or explore another topic?"
};
