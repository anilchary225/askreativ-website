import { cityDirectory } from "../city/buildings/catalog.js";

const paths = {
  branding: "graphic-design-services-hyderabad",
  web: "website-development-services-hyderabad",
  seo: "seo-services-hyderabad",
  marketing: "social-media-marketing-services-hyderabad",
  traditional: "traditional-marketing-services-hyderabad",
  apps: "mobile-app-development-services-hyderabad",
  erp: "erp-management-systems-hyderabad",
  ai: "ai-automation-services-hyderabad",
};
export const services = Object.entries(paths).map(([id, slug]) => {
  const { name, description, services: scope } = cityDirectory.find(item => item.id === id);
  const design = {"title": "UI/UX design", "detail": "A UI/UX Designer maps the journey, tests wireframes and prepares responsive prototypes before development."};
  return { id, path: "/" + slug, name, description, scope:id==="web"?[design,...scope]:scope };
});
export const pages = [
  { path: "/", name: "Home" },
  { path: "/contact", name: "Contact" },
  { path: "/company-policy", name: "Company Policy" },
  { path: "/company-guidelines", name: "Company Guidelines" },
  { path: "/privacy-policy", name: "Privacy Policy" },
  { path: "/terms-and-conditions", name: "Terms and Conditions" },
  { path: "/sitemap", name: "Sitemap" },
];
