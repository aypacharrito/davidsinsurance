import type {Metadata} from "next";
import {business} from "../../../lib/business";
import {CallRequestForm} from "../../call-request-form";
import {GuideList} from "../../guide-page";

export const metadata:Metadata={alternates:{canonical:"/es",languages:{en:"/",es:"/es","x-default":"/"}}};

export default function SpanishHome(){
  return <>
    <section className="hero">
      <div className="shell hero-grid">
        <div>
          <p className="eyebrow">Ayuda local con tu seguro en Van Nuys, California</p>
          <h1>Entiende tus opciones <em>antes de decidir.</em></h1>
          <p className="hero-copy">Seguro de auto, casa y vida, explicado en palabras claras. Trae tu póliza o tus dudas y las vemos paso a paso.</p>
          <div className="actions">
            <a className="button primary" href={business.phoneHref}>Llamar al {business.phone}</a>
            <a className="button secondary" href="#call">Pedir una llamada</a>
          </div>
        </div>
        <aside className="quote-card">
          <p className="quote-kicker">{business.agent}</p>
          <h2>Hacemos sencillo el seguro.</h2>
          <p>Dinos qué necesitas. Te explicamos qué cubre cada opción y qué deja fuera, para que tú decidas.</p>
          <dl>
            <div><dt>Seguros</dt><dd>Auto, Casa y Vida</dd></div>
            <div><dt>Oficina</dt><dd>Van Nuys, CA</dd></div>
          </dl>
        </aside>
      </div>
    </section>
    <GuideList language="es"/>
    <section className="call-section shell" id="call">
      <div>
        <p className="eyebrow">Pide una llamada</p>
        <h2>¿Prefieres hablarlo?</h2>
        <p className="lead">Deja tu número y la mejor hora. Sin formularios largos y sin tener que comprar nada.</p>
      </div>
      <CallRequestForm language="es" guide="home-page"/>
    </section>
  </>;
}
