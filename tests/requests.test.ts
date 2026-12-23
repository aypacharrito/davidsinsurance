import assert from "node:assert/strict";
import {afterEach,beforeEach,test} from "node:test";
import {NextRequest} from "next/server";
import {POST as callRequest} from "../app/api/call-request/route";
import {POST as quote} from "../app/api/quote/route";
import {hasPrivateNumber,usPhone} from "../lib/call-request";

const realFetch=globalThis.fetch,realError=console.error,realWarn=console.warn;
let sent:{url:string;body:Record<string,unknown>}[]=[];
let crmStatus=201,crmAnswer:unknown={ok:true,workspaceSynced:true},emailStatus=200;

beforeEach(()=>{
  sent=[];crmStatus=201;crmAnswer={ok:true,workspaceSynced:true};emailStatus=200;
  process.env.PACIFICA_CRM_WEBHOOK_SECRET="test-secret";process.env.RESEND_API_KEY="test-key";
  console.error=()=>{};console.warn=()=>{};
  globalThis.fetch=(async(url:unknown,init?:RequestInit)=>{
    sent.push({url:String(url),body:JSON.parse(String(init?.body))});
    return String(url).includes("resend")?new Response("{}",{status:emailStatus}):new Response(JSON.stringify(crmAnswer),{status:crmStatus});
  }) as typeof fetch;
});
afterEach(()=>{globalThis.fetch=realFetch;console.error=realError;console.warn=realWarn;});

const post=(handler:typeof callRequest,body:unknown)=>handler(new NextRequest("https://davidsinsurance.org/api",{method:"POST",body:JSON.stringify(body)}));
const person={name:"Test Person",phone:"(818) 555-0142",zip:"91401",topic:"home",language:"es",time:"morning",guide:"home-renewal",question:"My renewal is in March",source:{utm_source:"youtube",utm_content:"V07-ES","landing-page":"/es/renovacion-seguro-de-casa",other:"dropped"}};
const life={"insurance-type":"life","first-name":"Test","last-name":"Person",phone:"8185550142",email:"test@example.com"};

test("a call request reaches Pacifica and the inbox with its source",async()=>{
  const response=await post(callRequest,person);
  assert.equal(response.status,200);
  const crm=sent.find(item=>item.url.includes("pacificacrm"))!.body;
  assert.equal(crm.phone,"8185550142");
  assert.equal(crm.product,"Home");
  assert.equal(crm["Preferred language"],"Spanish");
  assert.equal(crm["Campaign asset"],"V07-ES");
  assert.equal(crm["SMS consent"],"No");
  assert.ok(!JSON.stringify(crm).includes("dropped"));
  assert.ok(sent.some(item=>item.url.includes("resend")));
});

test("one safe copy counts as received, and two failures do not",async()=>{
  for(const [handler,body] of [[callRequest,person],[quote,life]] as const){
    crmStatus=201;emailStatus=500;
    assert.equal((await post(handler,body)).status,200);
    crmStatus=400;emailStatus=200;
    assert.equal((await post(handler,body)).status,200);
    crmStatus=400;emailStatus=500;
    assert.equal((await post(handler,body)).status,502);
  }
});

test("a missing email key no longer stops the request from reaching Pacifica",async()=>{
  delete process.env.RESEND_API_KEY;
  assert.equal((await post(quote,life)).status,200);
  assert.equal(sent.length,1);
});

test("the quote answer says when Pacifica saved it but the lead list did not get it",async()=>{
  crmAnswer={ok:true,workspaceSynced:false};
  assert.deepEqual(await (await post(quote,life)).json(),{ok:true,crmSynced:false});
});

test("each mistake names its field and sends nothing",async()=>{
  for(const [change,error] of [[{name:" "},"name"],[{phone:"123"},"phone"],[{email:"nope"},"email"],[{zip:"9140"},"zip"],[{topic:"life"},"topic"],[{question:"my VIN is 1HGCM82633A004352"},"private"]] as const){
    const response=await post(callRequest,{...person,...change});
    assert.equal(response.status,400);
    assert.deepEqual(await response.json(),{error});
  }
  assert.equal((await post(callRequest,null)).status,400);
  assert.equal(sent.length,0);
});

test("a bot that fills the hidden field sends nothing",async()=>{
  assert.equal((await post(callRequest,{...person,website:"x"})).status,200);
  assert.equal(sent.length,0);
});

test("text from the form cannot add markup to the email",async()=>{
  await post(callRequest,{...person,name:"<img src=x>"});
  const html=String(sent.find(item=>item.url.includes("resend"))!.body.html);
  assert.ok(!html.includes("<img"));
});

test("phone and private number checks",()=>{
  assert.equal(usPhone("+1 818-555-0142"),"8185550142");
  assert.equal(usPhone("118-555-0142"),"");
  for(const value of ["123-45-6789","D1234567","4111 1111 1111 1111"]) assert.ok(hasPrivateNumber(value),value);
  for(const value of ["Closing on 01/15/2027, 2 cars","call 818-555-0142 after 5","built 1962, 1,450 sq ft"]) assert.ok(!hasPrivateNumber(value),value);
});
