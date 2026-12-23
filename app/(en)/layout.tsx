import type {Metadata,Viewport} from "next";
import "../globals.css";
import {Shell} from "../shell";

export const metadata:Metadata={
  metadataBase:new URL("https://davidsinsurance.org"),
  title:"David's Insurance | Auto, Home & Life Insurance in Van Nuys",
  description:"Understand your options before you decide. Auto, home and life insurance help from David Carranza in Van Nuys.",
  icons:{
    icon:"/favicon.svg",
    shortcut:"/favicon.svg",
    apple:"/favicon.svg"
  },
  openGraph:{
    title:"Understand your options before you decide.",
    description:"Auto, home and life insurance help in Van Nuys, with the coverage explained in plain words.",
    url:"https://davidsinsurance.org",
    siteName:"David's Insurance",
    type:"website"
  },
  twitter:{
    card:"summary_large_image",
    title:"Understand your options before you decide.",
    description:"Auto, home and life insurance help in Van Nuys, with the coverage explained in plain words."
  }
};

export const viewport:Viewport={themeColor:[
  {media:"(prefers-color-scheme: light)",color:"#ffffff"},
  {media:"(prefers-color-scheme: dark)",color:"#0b1523"}
]};

export default function EnglishLayout({children}:{children:React.ReactNode}){
  return <Shell language="en">{children}</Shell>;
}
