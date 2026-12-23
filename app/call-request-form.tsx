"use client";
import {FormEvent,useRef,useState} from "react";
import {business} from "../lib/business";
import type {Language} from "../lib/guides";
import {visitSource} from "../lib/visit-source";

type Topic="auto"|"home"|"both";

const words={
  en:{
    legend:"What is it about?",topics:{auto:"Auto",home:"Home",both:"Both"},
    name:"Your name",phone:"Phone number",zip:"ZIP code",email:"Email (optional)",time:"Best time to call",
    times:{any:"Any time",morning:"Morning",afternoon:"Afternoon",evening:"Evening"},
    question:"Your question (optional)",hint:"Please leave out license, VIN, Social Security and card numbers.",
    sms:"You may also text me about this request. Message frequency varies. Message and data rates may apply. Consent is not a condition of purchase. Reply STOP to opt out or HELP for help.",
    send:"Ask for a call",sending:"Sending",
    agree:"By sending this, you ask David's Insurance to call you about this request. It does not start or change any coverage.",
    privacy:"Privacy Policy",doneTitle:"We have your request.",
    done:"David will call the number you gave. If your date is close, call us now instead of waiting.",
    call:"Call",
    errors:{name:"Please enter your name.",phone:"Please enter a 10-digit US phone number.",email:"Please check the email address, or leave it empty.",zip:"Please enter a 5-digit ZIP code.",topic:"Please choose auto, home or both.",private:"Please take the license, VIN, Social Security or card number out of your question. We can go over it by phone.",other:"We could not send it. Please try again, or call 1-800-542-4242."}
  },
  es:{
    legend:"¿De qué se trata?",topics:{auto:"Auto",home:"Casa",both:"Los dos"},
    name:"Tu nombre",phone:"Teléfono",zip:"Código postal",email:"Correo (opcional)",time:"Mejor hora para llamarte",
    times:{any:"A cualquier hora",morning:"En la mañana",afternoon:"En la tarde",evening:"En la noche"},
    question:"Tu pregunta (opcional)",hint:"No escribas números de licencia, VIN, Seguro Social ni tarjetas.",
    sms:"También pueden mandarme mensajes de texto sobre esta solicitud. La frecuencia varía. Pueden aplicar cargos por mensajes y datos. No es una condición para comprar. Responde STOP para dejar de recibirlos o HELP para ayuda.",
    send:"Pedir una llamada",sending:"Enviando",
    agree:"Al enviar esto, pides que David's Insurance te llame sobre esta solicitud. No inicia ni cambia ninguna cobertura.",
    privacy:"Política de privacidad (en inglés)",doneTitle:"Ya tenemos tu solicitud.",
    done:"David te llamará al número que diste. Si tu fecha está cerca, mejor llámanos ahora.",
    call:"Llamar al",
    errors:{name:"Escribe tu nombre.",phone:"Escribe un teléfono de Estados Unidos de 10 dígitos.",email:"Revisa el correo o déjalo vacío.",zip:"Escribe un código postal de 5 dígitos.",topic:"Elige auto, casa o los dos.",private:"Quita de tu pregunta el número de licencia, VIN, Seguro Social o tarjeta. Lo vemos por teléfono.",other:"No se pudo enviar. Inténtalo otra vez o llama al 1-800-542-4242."}
  }
};

export function CallRequestForm({language,guide,topic:startTopic="auto"}:{language:Language;guide:string;topic?:Topic}){
  const t=words[language];
  const [topic,setTopic]=useState<Topic>(startTopic);
  const [status,setStatus]=useState<"idle"|"sending"|"done">("idle");
  const [error,setError]=useState<keyof typeof t.errors|"">("");
  const formRef=useRef<HTMLFormElement>(null);

  async function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();
    if(status==="sending") return;
    setStatus("sending");setError("");
    const data=Object.fromEntries(new FormData(event.currentTarget).entries());
    let problem="other";
    try{
      const response=await fetch("/api/call-request",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({...data,topic,language,guide,source:visitSource()})
      });
      if(response.ok){setStatus("done");return;}
      problem=(await response.json().catch(()=>({}))).error||"other";
    }catch{/* Offline or blocked: the message below covers it. */}
    const known=problem in t.errors?problem as keyof typeof t.errors:"other";
    setStatus("idle");setError(known);
    const field=known==="private"?"question":known;
    formRef.current?.querySelector<HTMLElement>(`[name="${field}"]`)?.focus();
  }

  if(status==="done") return <div className="form call-form call-done" role="status">
    <h3>{t.doneTitle}</h3>
    <p>{t.done}</p>
    <a className="button secondary" href={business.phoneHref}>{t.call} {business.phone}</a>
  </div>;

  const problemOn=(field:string)=>error===field||(error==="private"&&field==="question")?{"aria-invalid":true,"aria-describedby":"call-error"}:{};
  return <form className="form call-form" ref={formRef} onSubmit={submit} noValidate>
    <fieldset className="coverage-picker"><legend>{t.legend}</legend><div>
      {(["auto","home","both"] as Topic[]).map(item=><button key={item} type="button" aria-pressed={topic===item} className={topic===item?"active":""} onClick={()=>setTopic(item)}>{t.topics[item]}</button>)}
    </div></fieldset>
    <label>{t.name}<input name="name" autoComplete="name" {...problemOn("name")}/></label>
    <label>{t.phone}<input type="tel" name="phone" autoComplete="tel" {...problemOn("phone")}/></label>
    <label>{t.zip}<input name="zip" inputMode="numeric" autoComplete="postal-code" maxLength={5} {...problemOn("zip")}/></label>
    <label>{t.time}<select name="time" defaultValue="any">{Object.entries(t.times).map(([value,label])=><option key={value} value={value}>{label}</option>)}</select></label>
    <label className="wide">{t.email}<input type="email" name="email" autoComplete="email" {...problemOn("email")}/></label>
    <label className="wide">{t.question}<textarea name="question" maxLength={480} {...problemOn("question")}/><small>{t.hint}</small></label>
    <div className="leave-empty" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
    <label className="check"><input type="checkbox" name="sms-consent" value="yes"/><span>{t.sms}</span></label>
    <button className="button primary" type="submit" aria-disabled={status==="sending"}>{status==="sending"?t.sending:t.send}</button>
    {error&&<p className="form-note form-result error" id="call-error" role="alert">{t.errors[error]}</p>}
    <p className="form-note">{t.agree} <a href="/privacy">{t.privacy}</a></p>
  </form>;
}
