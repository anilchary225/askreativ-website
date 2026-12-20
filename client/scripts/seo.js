import {answers} from "../src/site/answers.js";
import {readFileSync,writeFileSync} from "node:fs";
import {resolve} from "node:path";
import {headTags,absolute,faqs,routes,offerings,notFound} from "../src/site/seo.js";
import {site,metadata,redirects} from "../src/site/seo.config.js";
import {policies} from "../src/site/policies.js";
import {homeSearchQuestions,searchIntents} from "../src/site/searchIntents.js";

const escape=value=>String(value).replaceAll("&","&amp;").replaceAll('"',"&quot;").replaceAll("<","&lt;").replaceAll(">","&gt;");
const pages=new Map(routes.map(page=>[page.path,page]));
const lines=items=>items.join("\n");
function head(page){
  return lines(headTags(page).map(([tag,attrs,value])=>{
    const attributes=Object.entries(attrs).map(([k,v])=>' '+k+'="'+escape(v)+'"').join("");
    const open='<'+tag+' data-route-head="'+(page.path||"404")+'"'+attributes+'>';
    return value===undefined?open:open+(tag==="script"?value:escape(value))+'</'+tag+'>';
  }));
}

// Initial accessible version for readers without JavaScript. React replaces it on mount.
function content(page){
  const data=offerings[page.id],home=page.path==="/";
  const heading=home?site.name:data?.hero.headline||page.name;
  const intro=page.path?metadata[page.id||page.path][1]:"Find the page you need in our sitemap.";
  const links=routes.filter(p=>p!==page).map(p=>'<a href="'+p.path+'">'+escape(p.name)+'</a>');
  const sections=[...(policies[page.path]||[])];
  if(home)sections.push(["What does ASKreativ do?", "Our Hyderabad team combines design, marketing and technology to help businesses attract customers and manage enquiries."]);
  if(data)sections.push(answers[page.id].slice(0,2),["What does this service include?",data.scope.items.map(item=>item.title).join(", ")+"."],
    ["How does the project work?",data.approach.summary],["How do we measure results?",answers[page.id][2]]);
  if(page.path==="/contact")sections.push(["How can I get a project estimate?","Share your goal, current website, timing and budget with our team by email or phone."]);
  sections.push(...faqs(page));
  return '<main class="initial-content"><article><h1>'+escape(heading)+'</h1><p>'+escape(intro)+'</p>'+
    lines(sections.map(([q,a])=>'<section><h2>'+escape(q)+'</h2><p>'+escape(a)+'</p></section>'))+
    '</article><nav aria-label="Website pages">'+links.join(" · ")+'</nav><p><a href="mailto:'+site.email+'">'+site.email+'</a> · <a href="tel:'+site.phone+'">'+site.phone+'</a></p></main>';
}

function documentFor(template,page){
  return template.replace("</head>",()=>head(page)+"\n</head>")
    .replace('<div id="root"></div>',()=>'<div id="root">'+content(page)+'</div>');
}

const discovery={
  "/robots.txt":lines(["Googlebot","Bingbot","OAI-SearchBot","PerplexityBot","Claude-SearchBot","*"]
    .map(bot=>"User-agent: "+bot+"\nAllow: /\n"))+"\nSitemap: "+absolute("/sitemap.xml")+"\n",
  "/sitemap.xml":lines(['<?xml version="1.0" encoding="UTF-8"?>','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...routes.map(p=>'<url><loc>'+escape(absolute(p.path))+'</loc><lastmod>'+(p.updated||site.updated)+'</lastmod><changefreq>'+
      (p.path==="/"?"weekly":p.id?"monthly":"yearly")+'</changefreq><priority>'+(p.path==="/"?"1.0":p.id?"0.8":p.path==="/contact"?"0.7":"0.4")+'</priority></url>'),"</urlset>",""]),
  "/llms.txt":lines(["# "+site.name,"","> "+metadata["/"][1],"","Based in "+site.location+". Contact "+site.email+" or "+site.phone+".",
    "","## Services","",...routes.filter(p=>p.id).map(p=>"- ["+p.name+"]("+absolute(p.path)+"): "+p.description),
    "","## Company and policies","",...routes.filter(p=>!p.id).map(p=>"- ["+p.name+"]("+absolute(p.path)+"): "+metadata[p.path][1]),
    "","## Common questions","",...homeSearchQuestions.map(([,q,a])=>"- **"+q+"** "+a),
    ...routes.filter(p=>p.id).flatMap(p=>(searchIntents[p.id]?.questions ?? []).map(([q,a])=>"- **"+q+"** "+a+" ["+p.name+"]("+absolute(p.path)+")")),""])
};

function middleware(preview,server){
  return (req,res,next)=>{
    const [pathname,...query]=req.url.split("?");
    const clean=pathname.replace(/\/index\.html$/,"").replace(/\.html$/,"").replace(/\/+$/,"")||"/";
    const destination=Object.hasOwn(redirects,clean)?redirects[clean]:clean;
    if(destination!==pathname && (pages.has(clean)||Object.hasOwn(redirects,clean))){
      const [base,hash]=destination.split("#");
      res.writeHead(301,{Location:base+(query.length?"?"+query.join("?"):"")+(hash?"#"+hash:"")});
      return res.end();
    }
    if(Object.hasOwn(discovery,pathname)){
      res.setHeader("Content-Type",(pathname.endsWith(".xml")?"application/xml":"text/plain")+"; charset=utf-8");
      return res.end(discovery[pathname]);
    }
    if(!pathname.includes(".")&&!pathname.startsWith("/@")&&!pathname.startsWith("/api/")){
      if(!pages.has(pathname)){
        const send=html=>{
          res.writeHead(404,{"Content-Type":"text/html; charset=utf-8"});
          res.end(html);
        };
        if(preview)return send(readFileSync(resolve(server.config.root,server.config.build.outDir,"404.html"),"utf8"));
        const template=readFileSync(resolve(server.config.root,"index.html"),"utf8");
        return server.transformIndexHtml("/index.html",template,req.url).then(send,next);
      }
      if(preview)req.url=pathname==="/"?"/index.html":pathname+".html";
    }
    next();
  };
}

export default function seo(){
  let production=false;
  return {
    name:"askreativ-seo",enforce:"post",
    configResolved(config){production=config.command==="build"},
    configureServer(server){server.middlewares.use(middleware(false,server))},
    configurePreviewServer(server){server.middlewares.use(middleware(true,server))},
    transformIndexHtml(html,ctx){
      if(production)return html;
      const pathname=(ctx.originalUrl||ctx.path).split("?")[0];
      return documentFor(html,pages.get(pathname)||notFound);
    },
    writeBundle({dir}){
      const template=readFileSync(resolve(dir,"index.html"),"utf8");
      for(const page of [...routes,notFound]){
        const file=page.path==="/"?"index":page.path?.slice(1)||"404";
        writeFileSync(resolve(dir,file+".html"),documentFor(template,page));
      }
      for(const [path,body] of Object.entries(discovery))writeFileSync(resolve(dir,path.slice(1)),body);
    }
  };
}
