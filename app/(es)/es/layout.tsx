import type {Metadata} from "next";
import "../../globals.css";
import {Shell} from "../../shell";

export {viewport} from "../../(en)/layout";

const title="Entiende tus opciones antes de decidir.";
const description="Seguro de auto, casa y vida en Van Nuys, con las coberturas explicadas en palabras claras.";

export const metadata:Metadata={
  metadataBase:new URL("https://davidsinsurance.org"),
  title:"David's Insurance | Seguro de auto y casa en Van Nuys",
  description,
  icons:{icon:"/favicon.svg",shortcut:"/favicon.svg",apple:"/favicon.svg"},
  openGraph:{title,description,url:"/es",siteName:"David's Insurance",type:"website",locale:"es_US",images:["/opengraph-image"]},
  twitter:{card:"summary_large_image",title,description,images:["/opengraph-image"]}
};

export default function SpanishLayout({children}:{children:React.ReactNode}){
  return <Shell language="es">{children}</Shell>;
}
