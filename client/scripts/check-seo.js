import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {absolute,faqs,routes} from "../src/site/seo.js";
import {metadata} from "../src/site/seo.config.js";

const base=process.argv[2];
async function get(path,status=200){
  if(!base) return readFileSync("dist"+(path==="/"?"/index.html":path.includes(".")?path:path+".html"),"utf8");
  const response=await fetch(new URL(path,base),{redirect:"manual",headers:{accept:"text/html"}});
  assert.equal(response.status,status,path);
  return response.text();
}
const titles=new Set(),descriptions=new Set();
const sitemap=await get("/sitemap.xml"),llms=await get("/llms.txt"),robots=await get("/robots.txt");
assert.equal(sitemap.match(/<url>/g)?.length,routes.length);
for(const bot of ["Googlebot","Bingbot","OAI-SearchBot","PerplexityBot","Claude-SearchBot","*"])
  assert(robots.includes("User-agent: "+bot+"\nAllow: /"));
assert(robots.includes(absolute("/sitemap.xml")));
let faqCount=0;
for(const page of routes){
  const html=await get(page.path);
  const url=absolute(page.path);
  const [title,description]=metadata[page.id||page.path];
  assert(title.length>=50&&title.length<=60&&!titles.has(title),title);
  assert(description.length>=150&&description.length<=160&&!descriptions.has(description),description);
  titles.add(title);descriptions.add(description);
  assert.equal(html.match(/<title\b/g)?.length,1,page.path);
  assert.equal(html.match(/<title[^>]*>(.*?)<\/title>/)?.[1].replaceAll("&amp;","&"),title);
  assert.equal(html.match(/<h1\b/g)?.length,1,page.path);
  for(const tag of ['name="description" content="'+description+'"','rel="canonical" href="'+url+'"',
    'name="robots" content="index, follow"','property="og:url" content="'+url+'"','name="twitter:card"','property="og:image"','name="twitter:image"','type="application/ld+json"']){
    assert.equal(html.split(tag).length,2,page.path+" "+tag);
  }
  assert(!/\bundefined\b|\[object Object\]|wa\.me\/|\/careers/i.test(html),page.path);
  const schema=JSON.parse(html.match(/<script[^>]*application\/ld\+json[^>]*>(.*?)<\/script>/s)[1]);
  assert.equal(schema["@context"],"https://schema.org");
  const nodes=Object.fromEntries(schema["@graph"].map(n=>[n["@type"],n]));
  if(page.path==="/")assert(nodes.Organization&&nodes.WebSite);
  else assert.equal(nodes.BreadcrumbList.itemListElement.at(-1).item,url);
  if(page.id)assert.equal(nodes.Service.url,url);
  const pairs=faqs(page);
  if(pairs.length){
    assert.deepEqual(nodes.FAQPage.mainEntity.map(q=>[q.name,q.acceptedAnswer.text]),pairs);
    for(const [q,a] of pairs)assert(q&&a&&typeof a==="string");
    faqCount+=pairs.length;
  }
  assert(sitemap.includes("<loc>"+url+"</loc>")&&llms.includes("]("+url+")"));
}
if(base){
  for(const path of ["/careers","/missing-page"]){
    const error=await get(path,404);
    assert(error.includes("noindex"));
  }
  await get("/privacy",301);
  await get("/contact/",301);
  await get("/askreativ-icon.svg");
}
console.log("Verified",routes.length,"pages and",faqCount,"FAQ pairs",base||"in dist");
