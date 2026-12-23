import type {MetadataRoute} from "next";
import {business} from "../lib/business";
import {guidePath,guides} from "../lib/guides";

const pair=(en:string,es:string,lastModified?:string)=>[en,es].map(path=>({
  url:`${business.url}${path}`,lastModified,
  alternates:{languages:{en:`${business.url}${en}`,es:`${business.url}${es}`}}
}));

export default function sitemap():MetadataRoute.Sitemap{
  return [
    ...pair("/","/es"),
    ...guides.flatMap(guide=>pair(guidePath(guide,"en"),guidePath(guide,"es"),guide.updated)),
    ...["/contact","/sms","/privacy","/terms"].map(path=>({url:`${business.url}${path}`}))
  ];
}
