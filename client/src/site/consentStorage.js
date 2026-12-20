const COOKIE_NAME="askreativ-consent";

export function readConsent(){
  try{
    const value=document.cookie.split("; ").find(part=>part.startsWith(COOKIE_NAME+"="))?.slice(COOKIE_NAME.length+1);
    if(!value)return null;
    const saved=JSON.parse(decodeURIComponent(value));
    return [1,2].includes(saved.version) && typeof saved.preferences==="boolean" ? saved : null;
  }catch{return null;}
}

export function writeConsent(preferences,analytics){
  const value=encodeURIComponent(JSON.stringify({version:2,preferences,analytics}));
  try{document.cookie=`${COOKIE_NAME}=${value}; Path=/; Max-Age=15552000; SameSite=Lax${location.protocol==="https:"?"; Secure":""}`;}
  catch{/* Keep the choice for this session if cookies are blocked. */}
}

export function clearPreferences(){
  try{
    localStorage.removeItem("askreative-theme");
    localStorage.removeItem("city-muted");
  }catch{/* Storage may be unavailable. */}
}
