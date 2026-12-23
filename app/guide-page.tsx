import type {Metadata} from "next";
import Link from "next/link";
import {business} from "../lib/business";
import {findGuide,guidePath,guides,type Guide,type Language} from "../lib/guides";
import {CallRequestForm} from "./call-request-form";
import {PrintButton} from "./print-button";

const words={
  en:{call:"Call",ask:"Ask for a call",print:"Print the checklist",questions:"Common questions",sources:"Where this comes from",updated:"Checked",
    note:"General information, not advice about your policy. Your own policy decides what is covered.",
    listEyebrow:"Guides and checklists",listHeading:"Get ready before you call anyone.",listText:"Free to read and print. No sign-up.",more:"Read next"},
  es:{call:"Llamar al",ask:"Pedir una llamada",print:"Imprimir la lista",questions:"Preguntas comunes",sources:"De dónde viene esto (en inglés)",updated:"Revisado",
    note:"Información general, no un consejo sobre tu póliza. Tu propia póliza decide qué está cubierto.",
    listEyebrow:"Guías y listas",listHeading:"Prepárate antes de llamar a alguien.",listText:"Gratis para leer e imprimir. Sin registrarte.",more:"Sigue leyendo"}
};

const productName={en:{auto:"Auto",home:"Home",both:"Home and auto"},es:{auto:"Auto",home:"Casa",both:"Casa y auto"}};

export function guideMetadata(language:Language,slug:string):Metadata{
  const guide=findGuide(language,slug);
  if(!guide) return {};
  const {title,description}=guide[language];
  const path=guidePath(guide,language);
  const full=`${title} | ${business.name}`;
  return {
    title:full,description,
    alternates:{canonical:path,languages:{en:guidePath(guide,"en"),es:guidePath(guide,"es"),"x-default":guidePath(guide,"en")}},
    openGraph:{title,description,url:path,siteName:business.name,type:"article",locale:language==="es"?"es_US":"en_US",images:["/opengraph-image"]},
    twitter:{card:"summary_large_image",title,description,images:["/opengraph-image"]}
  };
}

export function GuideList({language,except}:{language:Language;except?:Guide}){
  const t=words[language];
  const shown=except?guides.filter(item=>item!==except&&(except.product==="both"||item.product===except.product||item.product==="both")).slice(0,3):guides;
  return <section className="guides shell" id={except?undefined:"guides"}>
    {except?<h2 className="guides-more">{t.more}</h2>:<div className="section-heading"><p className="eyebrow">{t.listEyebrow}</p><h2>{t.listHeading}</h2><p className="lead">{t.listText}</p></div>}
    <div className="guide-grid">
      {shown.map(item=><Link key={item.id} className="guide-card" href={guidePath(item,language)}>
        <small>{productName[language][item.product]}</small><span>{item[language].title}</span>
      </Link>)}
    </div>
  </section>;
}

export function GuidePage({guide,language}:{guide:Guide;language:Language}){
  const copy=guide[language],t=words[language];
  const checked=new Intl.DateTimeFormat(language==="es"?"es-US":"en-US",{dateStyle:"long",timeZone:"UTC"}).format(new Date(guide.updated));
  return <>
    <article className="inner shell guide">
      <header className="guide-top">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h1>{copy.heading}</h1>
        <p className="lead">{copy.lead}</p>
        <div className="actions">
          <a className="button primary" href={business.phoneHref}>{t.call} {business.phone}</a>
          <a className="button secondary" href="#call">{t.ask}</a>
        </div>
      </header>
      <div className="guide-body">
        <div className="guide-text">
          {copy.sections.map(section=><section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs?.map(text=><p key={text}>{text}</p>)}
            {section.table&&<div className="table-scroll" tabIndex={0} role="region" aria-label={section.heading}><table>
              <thead><tr>{section.table.head.map((cell,index)=><th key={index} scope="col">{cell}</th>)}</tr></thead>
              <tbody>{section.table.rows.map(row=><tr key={row[0]}>{row.map((cell,index)=>index?<td key={index}>{cell}</td>:<th key={index} scope="row">{cell}</th>)}</tr>)}</tbody>
            </table></div>}
            {section.note&&<p>{section.note}</p>}
            {section.points&&<ul>{section.points.map(point=><li key={point}>{point}</li>)}</ul>}
          </section>)}
        </div>
        <aside className="checklist">
          <h2>{copy.checklist.title}</h2>
          <ul>{copy.checklist.items.map(item=><li key={item}>{item}</li>)}</ul>
          <PrintButton label={t.print}/>
          <p className="print-only">{business.name} · {business.agent}, CA License #{business.license} · {business.phone} · davidsinsurance.org</p>
        </aside>
      </div>
    </article>
    <section className="call-section shell" id="call">
      <div>
        <h2>{copy.form.heading}</h2>
        <p className="lead">{copy.form.text}</p>
      </div>
      <CallRequestForm language={language} guide={guide.id} topic={guide.product}/>
    </section>
    <section className="questions shell">
      <h2>{t.questions}</h2>
      {copy.questions.map(item=><details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}
      <p className="guide-note">{t.note}</p>
      <p className="guide-note">{t.sources}: {guide.sources.map((source,index)=><span key={source.url}>{index>0&&"; "}<a href={source.url} rel="noopener">{source.label}</a></span>)}. {t.updated}: {checked}.</p>
    </section>
    <GuideList language={language} except={guide}/>
  </>;
}
