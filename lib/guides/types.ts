export type Language="en"|"es";
export type Section={heading:string;paragraphs?:string[];points?:string[];table?:{head:string[];rows:string[][]};note?:string};
export type GuideCopy={
  slug:string;
  title:string;
  description:string;
  eyebrow:string;
  heading:string;
  lead:string;
  sections:Section[];
  checklist:{title:string;items:string[]};
  form:{heading:string;text:string};
  questions:{question:string;answer:string}[];
};
export type Source={label:string;url:string};
/* id is the value saved with a call request, so it stays the same in both languages. */
export type Guide={id:string;product:"auto"|"home"|"both";sources:Source[];updated:string;en:GuideCopy;es:GuideCopy};
