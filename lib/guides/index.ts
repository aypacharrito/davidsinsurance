import {autoGuides} from "./auto";
import {homeGuides} from "./home";
import type {Guide,Language} from "./types";

export type {Guide,GuideCopy,Language} from "./types";

export const guides:Guide[]=[...autoGuides,...homeGuides];

export const guidePath=(guide:Guide,language:Language)=>language==="es"?`/es/${guide.es.slug}`:`/${guide.en.slug}`;

export const findGuide=(language:Language,slug:string)=>guides.find(guide=>guide[language].slug===slug);
