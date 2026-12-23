export type CallRequest={
  name:string;phone:string;email:string;zip:string;topic:"auto"|"home"|"both";
  language:"en"|"es";time:string;question:string;smsConsent:boolean;guide:string;source:Record<string,string>;
};
export type CallRequestError="name"|"phone"|"email"|"zip"|"topic"|"private";

const SOURCE_KEYS=["landing-page","referrer","utm_source","utm_medium","utm_campaign","utm_content"];
const TIMES=["any","morning","afternoon","evening"];

const text=(value:unknown,max:number)=>
  typeof value==="string"?value.replace(/[\u0000-\u001f\u007f]+/g," ").trim().slice(0,max):"";

/* Social Security numbers, California license numbers, VINs and card numbers don't belong in a web form. */
const PRIVATE=[/\b\d{3}-\d{2}-\d{4}\b/,/\b[A-Z]\d{7}\b/i,/\b(?=[A-HJ-NPR-Z0-9]*\d)(?=[A-HJ-NPR-Z0-9]*[A-HJ-NPR-Z])[A-HJ-NPR-Z0-9]{17}\b/i,/\b(?:\d[ -]?){13,19}\b/];
export const hasPrivateNumber=(value:string)=>PRIVATE.some(pattern=>pattern.test(value));

export function usPhone(value:unknown){
  const digits=text(value,40).replace(/\D/g,"").replace(/^1(?=\d{10}$)/,"");
  return /^[2-9]\d{2}[2-9]\d{6}$/.test(digits)?digits:"";
}

export function readCallRequest(body:Record<string,unknown>):{request:CallRequest}|{error:CallRequestError}{
  const name=text(body.name,120),phone=usPhone(body.phone),email=text(body.email,254),zip=text(body.zip,10);
  const topic=text(body.topic,10),question=text(body.question,480),time=text(body.time,20);
  if(!/\p{L}/u.test(name)) return {error:"name"};
  if(!phone) return {error:"phone"};
  if(email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return {error:"email"};
  if(!/^\d{5}$/.test(zip)) return {error:"zip"};
  if(topic!=="auto"&&topic!=="home"&&topic!=="both") return {error:"topic"};
  if(hasPrivateNumber(question)) return {error:"private"};
  const given=body.source&&typeof body.source==="object"?body.source as Record<string,unknown>:{};
  const source:Record<string,string>={};
  for(const key of SOURCE_KEYS){const value=text(given[key],120);if(value) source[key]=value;}
  return {request:{
    name,phone,email,zip,topic,question,source,
    language:body.language==="es"?"es":"en",
    time:TIMES.includes(time)?time:"any",
    smsConsent:body["sms-consent"]==="yes",
    guide:text(body.guide,40)
  }};
}

/* The same labels go to the email and to Pacifica, so both show one story. */
export function callRequestFields(request:CallRequest):Record<string,string>{
  return {
    "Request":"Call me, not a full quote yet",
    "Best time to call":request.time==="any"?"Any time":request.time,
    "Preferred language":request.language==="es"?"Spanish":"English",
    "Question":request.question,
    "SMS consent":request.smsConsent?"Yes":"No",
    "Page":request.guide,
    ...Object.fromEntries(Object.entries(request.source).map(([key,value])=>[({
      "landing-page":"First page","referrer":"Came from","utm_source":"Campaign source","utm_medium":"Campaign medium",
      "utm_campaign":"Campaign name","utm_content":"Campaign asset"
    } as Record<string,string>)[key],value]))
  };
}
