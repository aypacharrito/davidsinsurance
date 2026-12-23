/* Remembers how this visit began (campaign tags, first page, referring site) so a request can say where it came from.
   Kept in this tab only, and only sent if the visitor submits a form. */
const KEY="visit-source";
const TAGS=["utm_source","utm_medium","utm_campaign","utm_content"];

export function recordVisit(){
  try{
    const params=new URLSearchParams(location.search);
    const tagged=TAGS.some(tag=>params.get(tag));
    if(sessionStorage.getItem(KEY)&&!tagged) return;
    const visit:Record<string,string>={"landing-page":location.pathname};
    for(const tag of TAGS){const value=params.get(tag);if(value) visit[tag]=value.slice(0,120);}
    const from=document.referrer?new URL(document.referrer).hostname:"";
    if(from&&from!==location.hostname) visit.referrer=from;
    sessionStorage.setItem(KEY,JSON.stringify(visit));
  }catch{/* Storage can be blocked. The form still works without a source. */}
}

export function visitSource():Record<string,string>{
  try{return JSON.parse(sessionStorage.getItem(KEY)||"{}");}catch{return {};}
}
