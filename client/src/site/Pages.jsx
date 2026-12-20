import {policies} from "./policies";
import ServicePage from "./ServicePage";
import {JourneyLinks} from "./JourneyEnd";
import {Link, useSearchParams} from "react-router-dom";
import {ArrowUpRight} from "lucide-react";
import ProjectBrief from "./ProjectBrief";
import {guides} from "../city/officeGuide";
import {pages,services} from "./catalog";
import {SiteHeader} from "./Theme";
import {PageMotion} from "./Motion";
import {CookieSettingsButton} from "./CookieConsent";

export function PageLinks(){
  return <nav className="page-links" aria-label="Company pages">
    {pages.map(page=><Link key={page.path} to={page.path}>{page.name}</Link>)}
  </nav>;
}

function Contact(){
  const [query]=useSearchParams();
  const service=services.find(item=>item.id===query.get("service"));
  return <>
    <h2>How can I discuss a project?</h2>
    <p>Complete the brief below to share your enquiry on WhatsApp.</p>
    {service && <p>{guides[service.id].start}</p>}
    <p>Hyderabad, India · <a className="site-link" href="tel:+919666976611">+91 96669 76611</a></p>
    <ProjectBrief key={service?.id || "general"} defaultService={service?.id || ""}/>

  </>;
}

function PageContent({page}){
  const sections=policies[page.path];
  if(sections) return <div className="policy-copy">
    <nav aria-label="On this page">{sections.map(([q],i)=>
      <Link key={q} to={"#section-"+(i+1)}>{q}</Link>)}</nav>
    {sections.map(([q,a],i)=><section id={"section-"+(i+1)} key={q}>
      <h2>{q}</h2><p>{a}</p>
    </section>)}
    <Link className="site-action" to="/contact">Contact ASKreativ <ArrowUpRight size={16}/></Link>
  </div>;
  switch(page.path){
    case "/contact": return <section><Contact/></section>;
    case "/sitemap": return <section>
      <h2>Where can I find company information?</h2><p>Browse our contact details, policies and project guidelines.</p><PageLinks/>
      <h2>What can I explore on the homepage?</h2><p>Jump to our company overview, process, examples or enquiry form.</p>
      <nav className="page-links"><Link to="/#stats">Company figures</Link><Link to="/#clients">Our clients</Link><Link to="/#challenges">Business challenges</Link><Link to="/#about">About us</Link><JourneyLinks/></nav>
      <h2>Which services does ASKreativ offer?</h2><p>Explore our design, development, marketing and automation services.</p><div className="site-rows">{services.map(item=>
        <Link key={item.id} to={item.path}>{item.name} <ArrowUpRight size={16}/></Link>)}</div></section>;
    default: return <Link className="site-link" to="/sitemap">Find a page</Link>;
  }
}

export function CorporatePage({page}){
  return <div className="corporate">
    <PageMotion/>
    <SiteHeader serviceName={page.id ? page.name : undefined}/>
    <main id="content" tabIndex={-1}>
      {page.id ? <ServicePage page={page}/> : <article>
        <Link className="site-link" to="/">← Home</Link>
        <h1>{page.name}</h1>
        <PageContent page={page}/>
      </article>}
    </main>
    {!page.id && <footer><PageLinks/><CookieSettingsButton/></footer>}
  </div>;
}
