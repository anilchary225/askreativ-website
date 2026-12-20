import AiAutomation from "./AiAutomation";
import ai from "./AiAutomation.data";
import BrandingDesign from "./BrandingDesign";
import branding from "./BrandingDesign.data";
import ErpSystems from "./ErpSystems";
import erp from "./ErpSystems.data";
import WebsiteDevelopment from "./WebsiteDevelopment";
import web from "./WebsiteDevelopment.data";
import Headquarters from "./Headquarters";
import hq from "./Headquarters.data";
import DigitalMarketing from "./DigitalMarketing";
import marketing from "./DigitalMarketing.data";
import SeoServices from "./SeoServices";
import seo from "./SeoServices.data";
import MobileApps from "./MobileApps";
import apps from "./MobileApps.data";
import TraditionalMarketing from "./TraditionalMarketing";
import traditional from "./TraditionalMarketing.data";

export const buildings = [
  { data: ai, Component: AiAutomation },
  { data: branding, Component: BrandingDesign },
  { data: erp, Component: ErpSystems },
  { data: web, Component: WebsiteDevelopment },
  { data: hq, Component: Headquarters },
  { data: marketing, Component: DigitalMarketing },
  { data: seo, Component: SeoServices },
  { data: apps, Component: MobileApps },
  { data: traditional, Component: TraditionalMarketing },
];
