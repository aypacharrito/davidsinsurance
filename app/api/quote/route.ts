import {emailDavid,escapeHtml,saveToPacifica} from "../../../lib/delivery";
import {normalizeQuoteRequest} from "../../../lib/quote-request";
import {NextRequest,NextResponse} from "next/server";

export const runtime="nodejs";

const LABELS:Record<string,string>={
  "insurance-type":"Insurance type",
  "full-name":"Full name",
  "date-of-birth":"Date of birth",
  phone:"Phone",
  email:"Email",
  address:"Home address",
  "vehicle-vin":"Vehicle VIN",
  "vehicle-year":"Vehicle year",
  vehicle:"Make and model",
  "vehicle-use":"Primary use",
  "annual-miles":"Estimated annual miles",
  "current-insurer":"Current insurer",
  "additional-auto":"Additional drivers or vehicles",
  "property-address":"Property address",
  "property-type":"Property type",
  occupancy:"Occupancy",
  "year-built":"Year built",
  "square-footage":"Approximate square footage",
  "current-home-insurer":"Current home insurer",
  "home-claims":"Claims in last 5 years",
  "life-type":"Life insurance type",
  "coverage-amount":"Coverage amount",
  "term-length":"Term length",
  "coverage-purpose":"Primary purpose",
  "tobacco-use":"Tobacco or nicotine use",
  "general-health":"General health",
  height:"Height",
  weight:"Weight",
  "existing-life-insurance":"Existing life insurance",
  notes:"Notes",
  "sms-consent":"SMS consent",
  "landing-page":"First page",
  referrer:"Came from",
  utm_source:"Campaign source",
  utm_medium:"Campaign medium",
  utm_campaign:"Campaign name",
  utm_content:"Campaign asset"
};

const clean=(v:unknown,max=2000)=>
  String(v??"").replace(/\u0000/g,"").trim().slice(0,max);

const validEmail=(s:string)=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);

const sendToPacifica=(data:Record<string,string>,vehicles:ReturnType<typeof normalizeQuoteRequest>["vehicles"])=>saveToPacifica({
  ...data,
  vehicles,
  product:data["insurance-type"]==="auto"?(data["auto-type"]==="commercial"?"Commercial Auto":"Personal Auto"):data["insurance-type"],
  source:"David's Insurance Website",
  brand:"David's Insurance",
  disposition:"Received - not worked yet",
  received:new Date().toISOString()
});

export async function POST(req:NextRequest){
  try{
    const body=await req.json();

    if(!body||typeof body!=="object"||Array.isArray(body)){
      return NextResponse.json({error:"Invalid form data."},{status:400});
    }

    let normalized:ReturnType<typeof normalizeQuoteRequest>;
    try { normalized=normalizeQuoteRequest(body); }
    catch(error) { return NextResponse.json({error:error instanceof Error?error.message:"Invalid quote request."},{status:400}); }
    const {data,vehicles}=normalized;

    const name=clean(data["full-name"],120);
    const email=clean(data.email,254);
    const phone=clean(data.phone,80);
    const coverage=clean(data["insurance-type"],30).toLowerCase();

    if(!name||!phone||!validEmail(email)){
      return NextResponse.json(
        {error:"Please complete your name, phone number, and a valid email."},
        {status:400}
      );
    }

    if(!["auto","home","life"].includes(coverage)){
      return NextResponse.json(
        {error:"Please select Auto, Home, or Life."},
        {status:400}
      );
    }

    // Start CRM delivery immediately while we build/send the email.
    const crmPromise=sendToPacifica(data,vehicles);

    const rows=Object.entries(data)
      .filter(([,v])=>v!=="")
      .map(([k,v])=>
        `<tr>
          <td style="padding:10px 12px;border-bottom:1px solid #e6e8eb;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:19px;color:#627083;font-weight:700;vertical-align:top;width:38%;">
            ${escapeHtml(LABELS[k]??k)}
          </td>
          <td style="padding:10px 12px;border-bottom:1px solid #e6e8eb;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:20px;color:#13243c;vertical-align:top;">
            ${escapeHtml(k==="sms-consent"?(v==="yes"?"Yes":"No"):v)}
          </td>
        </tr>`
      ).join("");

    const subject=`New ${coverage.toUpperCase()} quote request — ${name}`;

    const text=[
      "New David's Insurance quote request",
      "",
      ...Object.entries(data)
        .filter(([,v])=>v!=="")
        .map(([k,v])=>`${LABELS[k]??k}: ${v}`)
    ].join("\n");

    const html=`<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
</head>
<body style="margin:0;background-color:#f7f5f0;">
  <table width="100%" cellpadding="0" cellspacing="0" border="0">
    <tr>
      <td align="center" bgcolor="#f7f5f0" style="padding-top:28px;padding-right:14px;padding-bottom:28px;padding-left:14px;background-color:#f7f5f0;">
        <table width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:640px;background-color:#ffffff;">
          <tr>
            <td bgcolor="#142b4b" style="padding-top:24px;padding-right:28px;padding-bottom:24px;padding-left:28px;background-color:#142b4b;">
              <p style="margin:0 0 6px 0;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:18px;color:#f8a496;font-weight:700;">DAVID'S INSURANCE</p>
              <h1 style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:24px;line-height:31px;color:#ffffff;font-weight:700;">New ${escapeHtml(coverage.toUpperCase())} quote request</h1>
            </td>
          </tr>
          <tr>
            <td bgcolor="#ffffff" style="padding-top:24px;padding-right:28px;padding-bottom:10px;padding-left:28px;background-color:#ffffff;">
              <p style="margin:0 0 6px 0;font-family:Arial,Helvetica,sans-serif;font-size:18px;line-height:25px;color:#13243c;font-weight:700;">${escapeHtml(name)}</p>
              <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:21px;color:#627083;">${escapeHtml(phone)} · ${escapeHtml(email)}</p>
            </td>
          </tr>
          <tr>
            <td bgcolor="#ffffff" style="padding-top:10px;padding-right:28px;padding-bottom:28px;padding-left:28px;background-color:#ffffff;">
              <table width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #e6e8eb;">
                ${rows}
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

    const [crm,emailed]=await Promise.all([crmPromise,emailDavid({subject,text,html,replyTo:email})]);

    // The request is received if either copy is safe. Asking the customer to
    // send it again when one copy already arrived would only make a duplicate.
    if(!crm.saved&&!emailed){
      return NextResponse.json(
        {error:"We could not send your request. Please try again or call 1-800-542-4242."},
        {status:502}
      );
    }

    return NextResponse.json({ok:true,crmSynced:crm.inWorkspace});

  }catch(error){
    console.error("Quote form error",error);
    return NextResponse.json(
      {error:"We could not send your request. Please try again."},
      {status:500}
    );
  }
}
