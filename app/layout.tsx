import type {Metadata,Viewport} from "next";
import "./globals.css";
import {Footer,Header} from "./components";

export const metadata:Metadata={
  metadataBase:new URL("https://davidsinsurance.org"),
  title:"David's Insurance | Save on Auto, Home & Life Insurance",
  description:"Real help finding auto, home and life insurance that fits your needs and your budget.",
  icons:{
    icon:"/favicon.svg",
    shortcut:"/favicon.svg",
    apple:"/favicon.svg"
  },
  openGraph:{
    title:"Save money on insurance without cutting the coverage you need.",
    description:"Auto, home and life insurance with real help finding a rate that fits your budget.",
    url:"https://davidsinsurance.org",
    siteName:"David's Insurance",
    type:"website"
  },
  twitter:{
    card:"summary_large_image",
    title:"Save money on insurance without cutting the coverage you need.",
    description:"Auto, home and life insurance with real help finding a rate that fits your budget."
  }
};

export const viewport:Viewport={themeColor:[
  {media:"(prefers-color-scheme: light)",color:"#ffffff"},
  {media:"(prefers-color-scheme: dark)",color:"#0b1523"}
]};

const business={
  "@context":"https://schema.org",
  "@type":"InsuranceAgency",
  name:"David's Insurance",
  url:"https://davidsinsurance.org",
  telephone:"+1-800-542-4242",
  email:"davidscarinsurance@gmail.com",
  image:"https://davidsinsurance.org/opengraph-image",
  address:{"@type":"PostalAddress",streetAddress:"14445 Victory Blvd.",addressLocality:"Van Nuys",addressRegion:"CA",postalCode:"91401",addressCountry:"US"}
};

export default function RootLayout({children}:{children:React.ReactNode}){
  return <html lang="en"><body><Header/><main>{children}</main><Footer/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(business)}}/></body></html>
}
