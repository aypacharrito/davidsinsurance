import {NextRequest,NextResponse} from "next/server";
import {callRequestFields,readCallRequest} from "../../../lib/call-request";
import {emailDavid,escapeHtml,saveToPacifica} from "../../../lib/delivery";

export const runtime="nodejs";

const PRODUCT={auto:"Personal Auto",home:"Home",both:"Home & Auto"} as const;

export async function POST(req:NextRequest){
  const body=await req.json().catch(()=>null);
  if(!body||typeof body!=="object"||Array.isArray(body)) return NextResponse.json({error:"invalid"},{status:400});
  // People never see this field. A filled one is a bot, so it gets a plain yes and nothing is sent.
  if(typeof body.website==="string"&&body.website.trim()) return NextResponse.json({ok:true});

  const read=readCallRequest(body);
  if("error" in read) return NextResponse.json({error:read.error},{status:400});
  const {request}=read;
  const phone=`(${request.phone.slice(0,3)}) ${request.phone.slice(3,6)}-${request.phone.slice(6)}`;
  const fields=callRequestFields(request);
  const product=PRODUCT[request.topic];
  const rows=Object.entries({Name:request.name,Phone:phone,Email:request.email,ZIP:request.zip,Insurance:product,...fields})
    .filter(([,value])=>value);

  const [crm,emailed]=await Promise.all([
    saveToPacifica({
      ...fields,
      name:request.name,phone:request.phone,email:request.email,zip:request.zip,product,
      notes:[`Asked for a call. Best time: ${fields["Best time to call"].toLowerCase()}. Language: ${fields["Preferred language"]}.`,request.question].filter(Boolean).join(" "),
      source:"David's Insurance Website",brand:"David's Insurance",
      disposition:"Received - not worked yet",received:new Date().toISOString()
    }),
    emailDavid({
      subject:`Call request: ${product}, ${request.name}`,
      text:["Someone asked for a call on davidsinsurance.org","",...rows.map(([label,value])=>`${label}: ${value}`)].join("\n"),
      html:`<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:22px;color:#13243c;"><p style="margin:0 0 14px 0;font-size:20px;line-height:28px;font-weight:700;">Call request: ${escapeHtml(request.name)}</p><table cellpadding="0" cellspacing="0" border="0">${rows.map(([label,value])=>`<tr><td style="padding:6px 18px 6px 0;color:#627083;vertical-align:top;">${escapeHtml(label)}</td><td style="padding:6px 0;vertical-align:top;">${escapeHtml(value)}</td></tr>`).join("")}</table></div>`,
      replyTo:request.email||undefined
    })
  ]);

  // One safe copy is enough. Asking the person to send it again would only make a duplicate.
  if(!crm.saved&&!emailed) return NextResponse.json({error:"delivery"},{status:502});
  return NextResponse.json({ok:true});
}
