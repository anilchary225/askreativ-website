import {useLayoutEffect} from "react";
import {headTags} from "./seo";

export function RouteHead({page}){
  useLayoutEffect(()=>{
    const key=page.path||"404";
    if(document.head.querySelector("[data-route-head]")?.dataset.routeHead===key)return;
    const fragment=document.createDocumentFragment();
    for(const [tag,attrs,content] of headTags(page)){
      const node=document.createElement(tag);
      node.dataset.routeHead=key;
      for(const [name,value] of Object.entries(attrs))node.setAttribute(name,value);
      if(content)node.textContent=content;
      fragment.append(node);
    }
    document.head.querySelectorAll("[data-route-head]").forEach(el=>el.remove());
    document.head.append(fragment);
  },[page]);
  return null;
}
