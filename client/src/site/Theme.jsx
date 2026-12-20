import { createContext, useContext, useEffect, useLayoutEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Sun, Moon } from "lucide-react";
import {useCookieConsent} from "./CookieConsent";

const Theme = createContext(null);
export const useTheme = () => useContext(Theme);

export function ThemeProvider({children}) {
  const {preferences}=useCookieConsent();
  const [night, setNight] = useState(() => {
    try {
      const sessionTheme=sessionStorage.getItem("askreative-session-theme");
      if(sessionTheme)return sessionTheme!=="day";
      return !preferences || localStorage.getItem("askreative-theme") !== "day";
    }
    catch { return true; }
  });
  useEffect(() => {
    const handleThemeShortcut = event => {
      if (!event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      const key = event.key.toLowerCase();
      if (key !== "l" && key !== "d") return;
      event.preventDefault();
      setNight(key === "d");
    };
    window.addEventListener("keydown", handleThemeShortcut);
    return () => window.removeEventListener("keydown", handleThemeShortcut);
  }, []);
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", night);
    root.style.colorScheme = night ? "dark" : "light";
    document.querySelector('meta[name="color-scheme"]')?.setAttribute("content",root.style.colorScheme);
    try {
      sessionStorage.setItem("askreative-session-theme",night ? "night" : "day");
      if(preferences)localStorage.setItem("askreative-theme", night ? "night" : "day");
    }
    catch { /* Keep the theme in memory if storage is blocked. */ }
  }, [night,preferences]);
  return <Theme.Provider value={{night, setNight, toggle:()=>setNight(value=>!value)}}>{children}</Theme.Provider>;
}

export function ThemeToggle({className="tour-circle"}) {
  const {night,toggle}=useTheme();
  return <button className={className} type="button" onClick={toggle}
    aria-label={night?"Switch to day":"Switch to night"}>
    {night?<Sun size={18}/>:<Moon size={18}/>}
  </button>;
}

export function SiteHeader({serviceName}){
  const {setNight}=useTheme();
  return <header className="site-header">
    <Link to="/#home" aria-label="ASKreativ home"><img src="/askreativ-logo.webp" width="882" height="152" alt="ASKreativ Global Solutions"/></Link>
    {serviceName && <span className="site-header-service">{serviceName}</span>}
    <div className="theme-controls">
      <div className="theme-shortcuts" aria-label="Theme shortcuts">
        <button type="button" className="theme-shortcut-light" aria-label="Light theme, Ctrl L" onClick={()=>setNight(false)}><span>Light</span> <kbd><span>Ctrl </span>L</kbd></button>
        <button type="button" className="theme-shortcut-dark" aria-label="Dark theme, Ctrl D" onClick={()=>setNight(true)}><span>Dark</span> <kbd><span>Ctrl </span>D</kbd></button>
      </div>
      <ThemeToggle/>
    </div>
  </header>;
}
