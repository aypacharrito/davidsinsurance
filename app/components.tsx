import Link from "next/link";
import {business} from "../lib/business";
import {guidePath,guides,type Language} from "../lib/guides";
import {LanguageLink} from "./language-link";

const words={
  en:{home:"David's Insurance home",nav:"Main navigation",insurance:"Insurance",guides:"Guides",contact:"Contact",
    line:"Real help finding coverage that fits your needs and your budget.",information:"Information",license:"CA License",
    sms:"SMS Opt-In",privacy:"Privacy Policy",terms:"Terms & Conditions",rights:"All rights reserved.",lines:"Auto, Home and Life"},
  es:{home:"Inicio de David's Insurance",nav:"Navegación principal",insurance:"Seguros",guides:"Guías",contact:"Contacto",
    line:"Ayuda real para encontrar una cobertura para tus necesidades y tu presupuesto.",information:"Información",license:"Licencia de CA",
    sms:"Mensajes de texto (en inglés)",privacy:"Privacidad (en inglés)",terms:"Términos (en inglés)",rights:"Todos los derechos reservados.",lines:"Auto, Casa y Vida"}
};

const pairs={
  en:Object.fromEntries(guides.map(guide=>[guidePath(guide,"en"),guidePath(guide,"es")])),
  es:Object.fromEntries(guides.map(guide=>[guidePath(guide,"es"),guidePath(guide,"en")]))
};

export function Header({language}:{language:Language}){
  const t=words[language];
  const home=language==="es"?"/es":"/";
  return <header className="site-header">
    <div className="shell nav">
      <Link href={home} aria-label={t.home}>
        <picture>
          <source srcSet="/davids-insurance-logo-dark.svg" media="(prefers-color-scheme: dark)"/>
          <img src="/davids-insurance-logo.svg" alt="David's Insurance" width={220} height={55}/>
        </picture>
      </Link>
      <nav aria-label={t.nav}>
        {language==="en"&&<Link className="nav-wide" href="/#services">{t.insurance}</Link>}
        <Link className="nav-wide" href={`${home}#guides`}>{t.guides}</Link>
        <Link href={language==="es"?"/es#call":"/contact"}>{t.contact}</Link>
        <LanguageLink language={language} pairs={pairs[language]}/>
      </nav>
      <a className="nav-call" href={business.phoneHref}>{business.phone}</a>
    </div>
  </header>;
}

export function Footer({language}:{language:Language}){
  const t=words[language];
  return <footer>
    <div className="shell footer-grid">
      <div>
        <img src="/davids-insurance-logo.svg" alt="David's Insurance" width={220} height={55} loading="lazy"/>
        <p>{t.line}</p>
        <p>{business.agent}<br/>{t.license} #{business.license}</p>
      </div>
      <div>
        <h3>{t.contact}</h3>
        <a href={business.phoneHref}>{business.phone}</a>
        <a href={`mailto:${business.email}`}>{business.email}</a>
        <p>{business.street}<br/>{business.city}</p>
      </div>
      <div>
        <h3>{t.information}</h3>
        <a href="/sms">{t.sms}</a>
        <a href="/privacy">{t.privacy}</a>
        <a href="/terms">{t.terms}</a>
      </div>
    </div>
    <div className="shell footer-bottom">
      <span>© 2026 David's Insurance. {t.rights}</span>
      <span>{t.lines}</span>
    </div>
  </footer>;
}
