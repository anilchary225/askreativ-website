import {site} from "./seo.config";

export default function WhatsAppLink(){
  if(!site.whatsapp)return null;
  const number=site.whatsapp.replace(/\D/g,"");
  const message=new URLSearchParams({text:site.whatsappMessage || ""});
  return <a className="whatsapp-float" href={`https://wa.me/${number}?${message}`} target="_blank" rel="noopener noreferrer"
    aria-label="Chat with ASKreativ on WhatsApp" title="Chat on WhatsApp">
    <img src="/whatsapp-logo.svg" width="360" height="362" alt=""/>
  </a>;
}
