import type {MetadataRoute} from "next";

export default function sitemap():MetadataRoute.Sitemap{
  return ["/","/contact","/sms","/privacy","/terms"].map(path=>({url:`https://davidsinsurance.org${path}`}));
}
