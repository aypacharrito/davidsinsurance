import {notFound} from "next/navigation";
import {findGuide,guides} from "../../../lib/guides";
import {GuidePage,guideMetadata} from "../../guide-page";

type Props={params:Promise<{guide:string}>};

export const generateStaticParams=()=>guides.map(guide=>({guide:guide.en.slug}));

export async function generateMetadata({params}:Props){
  return guideMetadata("en",(await params).guide);
}

export default async function Page({params}:Props){
  const guide=findGuide("en",(await params).guide);
  if(!guide) notFound();
  return <GuidePage guide={guide} language="en"/>;
}
