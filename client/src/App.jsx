import JourneyEnd from "./site/JourneyEnd";
import {lazy,Suspense} from "react";
import {BrowserRouter, Route, Routes, Navigate, Link, useLocation} from "react-router-dom";
import {MotionConfig} from "framer-motion";
import {RouteHead} from "./site/RouteHead";
import CityHero from "./city/CityHero";
import {ThemeProvider} from "./site/Theme";
import {redirects} from "./site/seo.config";
import {pages, services} from "./site/catalog";
import "./site/site.css";
import WhatsAppLink from "./site/WhatsAppLink";
import {CookieProvider} from "./site/CookieConsent";

const CorporatePage=lazy(()=>import("./site/Pages").then(module=>({default:module.CorporatePage})));

function Page({page}){
  return <>
    <RouteHead page={page}/>
    {page.path!=="/" && <WhatsAppLink/>}
    {page.path==="/" ? <>
      <main id="content" tabIndex={-1}>
        <article><CityHero><JourneyEnd/></CityHero></article>
      </main>
    </> : <Suspense fallback={<main className="initial-content" id="content"><h1>{page.name}</h1></main>}>
      <CorporatePage page={page}/>
    </Suspense>}
  </>;
}

function SkipLink(){
  const {pathname,search}=useLocation();
  return <Link className="site-skip" to={{pathname,search,hash:"#content"}}>Skip to content</Link>;
}

export default function App() {
  return <BrowserRouter>
    <MotionConfig reducedMotion="user">
      <CookieProvider><ThemeProvider>
        <SkipLink/>
        <Routes>
          {[...pages,...services].map(page=>
            <Route key={page.path} path={page.path} element={<Page key={page.path} page={page}/>}/>)}
          {Object.entries(redirects).map(([path,to])=>
            <Route key={path} path={path} element={<Navigate replace to={to}/>}/> )}
          <Route path="*" element={<Page page={{name:"Page not found"}}/>}/>
        </Routes>
      </ThemeProvider></CookieProvider>
    </MotionConfig>
  </BrowserRouter>;
}
