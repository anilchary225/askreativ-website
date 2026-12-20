import {pages,services} from "./catalog.js";
import {questions} from "./journeyData.js";
import {metadata,site} from "./seo.config.js";
import {searchIntents} from "./searchIntents.js";
import {aiServiceData} from "./serviceData/ai.js";
import {webServiceData} from "./serviceData/web.js";
import {brandingServiceData} from "./serviceData/branding.js";
import {seoServiceData} from "./serviceData/seo.js";
import {marketingServiceData} from "./serviceData/marketing.js";
import {traditionalServiceData} from "./serviceData/traditional.js";
import {appsServiceData} from "./serviceData/apps.js";
import {erpServiceData} from "./serviceData/erp.js";

export const offerings=Object.fromEntries([aiServiceData,webServiceData,brandingServiceData,seoServiceData,
  marketingServiceData,traditionalServiceData,appsServiceData,erpServiceData].map(data=>[data.id,data]));
export const routes=[...pages,...services];
export const absolute=path=>new URL(path,site.origin).href;
export const notFound={name:"Page not found"};
export function faqs(page){
  if(page.path==="/") return questions.flatMap(([,items])=>items.map(([,q,a])=>[q,a]));
  return [...(searchIntents[page.id]?.questions ?? []), ...(offerings[page.id]?.faqs ?? [])];
}

export function structuredData(page){
  const url=absolute(page.path);
  const org={"@id":absolute("/#organization")};
  const graph=[];
  if(page.path==="/"){
    graph.push({"@type":"Organization",...org,name:site.name,url,logo:absolute("/askreativ-logo.webp"),
      email:site.email,telephone:site.phone,address:{"@type":"PostalAddress",addressLocality:"Hyderabad",addressCountry:"IN"}},
      {"@type":"WebSite","@id":absolute("/#website"),name:site.name,url,publisher:org,inLanguage:"en-IN"});
  }else{
    graph.push({"@type":"BreadcrumbList",itemListElement:["/",page.path].map((path,i)=>({
      "@type":"ListItem",position:i+1,name:i?page.name:"Home",item:absolute(path)
    }))});
  }
  if(page.id) graph.push({"@type":"Service","@id":url+"#service",name:page.name,serviceType:page.name,
    description:metadata[page.id][1],url,provider:{"@type":"Organization",...org,name:site.name,url:absolute("/")}});
  const intent=searchIntents[page.id || page.path];
  if(intent) graph.push({"@type":"WebPage","@id":url+"#webpage",url,
    name:metadata[page.id || page.path][0],description:metadata[page.id || page.path][1],
    inLanguage:"en-IN",keywords:intent.keywords,
    about:{"@id":page.id?url+"#service":org["@id"]}});
  const items=faqs(page);
  if(items.length) graph.push({"@type":"FAQPage","@id":url+"#faq",mainEntity:items.map(([name,text])=>({
    "@type":"Question",name,acceptedAnswer:{"@type":"Answer",text}
  }))});
  return {"@context":"https://schema.org","@graph":graph};
}

// One descriptor list powers the build, Vite and browser navigation.
export function headTags(page){
  if(!page?.path) return [["title",{},"Page not found | "+site.name],["meta",{name:"robots",content:"noindex, nofollow"}]];
  const [title,description]=metadata[page.id||page.path];
  const url=absolute(page.path),image=absolute("/askreativ-social.jpg");
  const openGraph={type:"website",site_name:site.name,locale:"en_IN",url,title,description,
    image,"image:secure_url":image,"image:type":"image/jpeg","image:width":"1200","image:height":"630","image:alt":site.name+" logo"};
  const twitter={card:"summary_large_image",title,description,image,"image:alt":openGraph["image:alt"]};
  return [
    ["title",{},title],
    ["meta",{name:"description",content:description}],
    ["meta",{name:"robots",content:"index, follow"}],
    ["link",{rel:"canonical",href:url}],
    ...Object.entries(openGraph).map(([key,content])=>["meta",{property:"og:"+key,content}]),
    ...Object.entries(twitter).map(([key,content])=>["meta",{name:"twitter:"+key,content}]),
    ["script",{type:"application/ld+json"},JSON.stringify(structuredData(page)).replaceAll("<","\\u003c")]
  ];
}
