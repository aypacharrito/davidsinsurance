import {business} from "../lib/business";
import type {Language} from "../lib/guides";
import {Footer,Header} from "./components";
import {VisitRecorder} from "./visit-recorder";

const agency={
  "@context":"https://schema.org",
  "@type":"InsuranceAgency",
  name:business.name,
  url:business.url,
  telephone:"+1-800-542-4242",
  email:business.email,
  image:`${business.url}/opengraph-image`,
  address:{"@type":"PostalAddress",streetAddress:business.street,addressLocality:"Van Nuys",addressRegion:"CA",postalCode:"91401",addressCountry:"US"}
};

/* English and Spanish pages share this frame, so each document carries its own language from the first byte. */
export function Shell({language,children}:{language:Language;children:React.ReactNode}){
  return <html lang={language}><body>
    <Header language={language}/>
    <main>{children}</main>
    <Footer language={language}/>
    <VisitRecorder/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(agency)}}/>
  </body></html>;
}
