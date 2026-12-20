import { lazy, Suspense, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { guides } from "../city/officeGuide";
import { briefs } from "./serviceBriefs";
import { examples } from "./serviceJourney";
import { services } from "./catalog";
import {searchIntents} from "./searchIntents.js";
import { Reveal } from "./Motion";
import ServiceLab from "./ServiceLab";
import { CompactFooter } from "./JourneyEnd";
import { webServiceData } from "./serviceData/web";
import { brandingServiceData } from "./serviceData/branding";
import { seoServiceData } from "./serviceData/seo";
import { marketingServiceData } from "./serviceData/marketing";
import { traditionalServiceData } from "./serviceData/traditional";
import { appsServiceData } from "./serviceData/apps";
import { erpServiceData } from "./serviceData/erp";
import { aiServiceData } from "./serviceData/ai";
import {
  ApproachSection,
  ChallengesSection,
  OutcomesSection,
  ProcessStack,
  RelatedServices,
  ScopeBento,
  ServiceCTA,
  ServiceFAQ,
  ServiceHero,
  WhySection,
} from "./service/ServicePrimitives";
import "./servicePage.css";
import "./service/serviceSystem.css";

const WebDevStudio = lazy(() => import("./service/WebDevStudio"));
const BrandingStudio = lazy(() => import("./service/BrandingStudio"));
const SeoStudio = lazy(() => import("./service/SeoStudio"));
const MarketingStudio = lazy(() => import("./service/MarketingStudio"));
const TraditionalStudio = lazy(() => import("./service/TraditionalStudio"));
const MobileAppStudio = lazy(() => import("./service/MobileAppStudio"));
const ErpStudio = lazy(() => import("./service/ErpStudio"));
const AiStudio = lazy(() => import("./service/AiStudio"));

const redesignedServices = {
  web: { data: webServiceData, Studio: WebDevStudio },
  branding: { data: brandingServiceData, Studio: BrandingStudio },
  seo: { data: seoServiceData, Studio: SeoStudio },
  marketing: { data: marketingServiceData, Studio: MarketingStudio },
  traditional: { data: traditionalServiceData, Studio: TraditionalStudio },
  apps: { data: appsServiceData, Studio: MobileAppStudio },
  erp: { data: erpServiceData, Studio: ErpStudio },
  ai: { data: aiServiceData, Studio: AiStudio },
};

function ServiceExperience({ config }) {
  const { data, Studio } = config;
  return (
    <>
      <article className="svc-page">
        <ServiceHero data={data} />
        <ChallengesSection data={data} />
        <ApproachSection data={data} />
        <ScopeBento data={data} />
        <Suspense fallback={<div className="svc-section svc-shell">Loading interactive studio…</div>}>
          <Studio />
        </Suspense>
        <ProcessStack data={data} />
        <OutcomesSection data={data} />
        <WhySection data={data} />
        <RelatedServices relatedIds={data.relatedIds} />
        <ServiceFAQ faqs={[...(searchIntents[data.id]?.questions ?? []), ...data.faqs]} />
        <ServiceCTA serviceId={data.id} />
      </article>
      <CompactFooter />
    </>
  );
}

export default function ServicePage({ page }) {
  const config = redesignedServices[page.id];
  if (config) {
    return <ServiceExperience config={config} />;
  }

  const { id, name, scope } = page;
  const [stage, setStage] = useState(0);
  const [title, issue, solution] = examples[id];
  const brief = briefs[id];
  const related = services.find((s) => s.id === brief.next);
  const discuss = (
    <Link className="detail-action" to={"/contact?service=" + id}>
      Discuss {name} <ArrowUpRight size={15} />
    </Link>
  );

  return (
    <>
      <article className="service-detail-page">
        <section className="detail-opening">
          <div>
            <Link to="/#story">
              <ArrowLeft size={14} /> Back to services
            </Link>
            <h1>{name}</h1>
            <h2>{brief.question}</h2>
            <p>{brief.fit}</p>
            {discuss}
            <Link to="#scope">
              Explore the scope <ArrowDown size={14} />
            </Link>
          </div>
          <ServiceLab id={id} />
        </section>
        <section id="scope">
          <div>
            <h2>What could the project include?</h2>
            <p>{page.description}</p>
          </div>
          <div>
            {scope.map((item) => (
              <div className="scope-item" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </div>
            ))}
            <h3>Estimate separately</h3>
            <p>{brief.separate}</p>
          </div>
        </section>
        <section className="detail-example">
          <div>
            <small>Illustrative example</small>
            <h2>{title}</h2>
            <div role="group" aria-label="Example stages">
              {["Challenge", "Approach", "Measure"].map((label, i) => (
                <button key={label} aria-pressed={stage === i} onClick={() => setStage(i)}>
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div aria-live="polite">
            <p key={stage}>{[issue, solution, brief.check][stage]}</p>
          </div>
        </section>
        <section>
          <div>
            <h2>What happens between brief and launch?</h2>
            <Link to="/#process">
              Full project process <ArrowRight size={14} />
            </Link>
          </div>
          <ol>
            {brief.steps.map((copy, i) => (
              <li key={copy}>
                <h3>{["Discovery", "Review and approval", "Delivery"][i]}</h3>
                <p>{copy}</p>
              </li>
            ))}
          </ol>
        </section>
        <section>
          <div>
            <h2>How do we track progress?</h2>
            <p>{brief.metric}</p>
          </div>
          <div>
            <h3>After handover</h3>
            <p>{brief.support}</p>
          </div>
        </section>
        <section>
          <h2>Before you decide</h2>
          <div>
            {brief.faq.map(([question, answer]) => (
              <details key={question}>
                <summary>
                  {question}
                  <Plus size={16} />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
        <section>
          <Reveal>
            <h2>What should I bring?</h2>
            <p>{guides[id].start}</p>
            {discuss}
          </Reveal>
          <div>
            <h3>Related service</h3>
            <p>{guides[id].together}</p>
            <Link to={related.path}>
              {related.name}
              <ArrowRight size={14} />
            </Link>
          </div>
        </section>
      </article>
      <CompactFooter />
    </>
  );
}
