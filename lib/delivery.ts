const DEFAULT_LEAD_URL="https://pacificacrm.com/api/integrations/leads?workspace=user_3IO1vkCV5ltKY8npgIoZpwKrQTV&source=David%27s%20Insurance%20Website";

export type CrmResult={saved:boolean;inWorkspace:boolean};

export const escapeHtml=(value:string)=>
  value.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;");

/* Saves a request in Pacifica. "saved" means Pacifica has it; "inWorkspace" means it also reached the lead list. */
export async function saveToPacifica(payload:Record<string,unknown>):Promise<CrmResult>{
  const url=process.env.PACIFICA_CRM_LEAD_URL?.trim()||DEFAULT_LEAD_URL;
  const secret=
    process.env.PACIFICA_CRM_WEBHOOK_SECRET?.trim()||
    process.env.LEAD_WEBHOOK_SECRET?.trim()||
    process.env.SMARTFINANCIAL_WEBHOOK_SECRET?.trim();
  if(!secret){
    console.warn("Pacifica CRM lead sync is not configured: no supported webhook secret env var was found.");
    return {saved:false,inWorkspace:false};
  }

  let lastStatus=0,lastBody="";
  // One automatic retry for a temporary CRM or network failure.
  for(let attempt=0;attempt<2;attempt++){
    try{
      const response=await fetch(url,{
        method:"POST",
        headers:{"Content-Type":"application/json","x-pacifica-webhook-secret":secret},
        body:JSON.stringify(payload),
        cache:"no-store"
      });
      if(response.ok){
        const answer=await response.json().catch(()=>({})) as {workspaceSynced?:boolean};
        const inWorkspace=answer.workspaceSynced!==false;
        if(!inWorkspace) console.warn("Pacifica saved the request but it did not reach the workspace lead list.");
        return {saved:true,inWorkspace};
      }
      lastStatus=response.status;
      lastBody=(await response.text()).slice(0,300);
      // Don't retry auth, config or bad request problems.
      if(response.status<500) break;
    }catch(error){
      lastBody=error instanceof Error?error.message:String(error);
    }
    if(attempt===0) await new Promise(resolve=>setTimeout(resolve,350));
  }
  console.error("Pacifica CRM lead sync failed",lastStatus,lastBody);
  return {saved:false,inWorkspace:false};
}

export type Email={subject:string;text:string;html:string;replyTo?:string};

export async function emailDavid(email:Email):Promise<boolean>{
  const key=process.env.RESEND_API_KEY;
  if(!key){console.error("Quote email service is not configured: RESEND_API_KEY is missing.");return false;}
  try{
    const response=await fetch("https://api.resend.com/emails",{
      method:"POST",
      headers:{Authorization:`Bearer ${key}`,"Content-Type":"application/json"},
      body:JSON.stringify({
        from:process.env.QUOTE_FROM_EMAIL||"David's Insurance Website <quotes@davidsinsurance.org>",
        to:[process.env.QUOTE_TO_EMAIL||"davidscarinsurance@gmail.com"],
        subject:email.subject,text:email.text,html:email.html,
        ...(email.replyTo?{reply_to:email.replyTo}:{})
      }),
      cache:"no-store"
    });
    if(!response.ok) console.error("Resend error",response.status,(await response.text()).slice(0,300));
    return response.ok;
  }catch(error){
    console.error("Resend request failed",error instanceof Error?error.message:String(error));
    return false;
  }
}
