"use client";
import {usePathname} from "next/navigation";
import type {Language} from "../lib/guides";

/* Points to the same page in the other language, or to that language's home page. A plain link, because the two
   languages are separate documents. */
export function LanguageLink({language,pairs}:{language:Language;pairs:Record<string,string>}){
  const other=language==="en"?"es":"en";
  const href=pairs[usePathname()]??(other==="es"?"/es":"/");
  return <a className="language-link" href={href} hrefLang={other} lang={other}>{other==="es"?"Español":"English"}</a>;
}
