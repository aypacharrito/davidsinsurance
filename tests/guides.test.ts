import assert from "node:assert/strict";
import {test} from "node:test";
import {guides,guidePath} from "../lib/guides";

test("every guide has a full English and Spanish version of the same shape",()=>{
  assert.equal(guides.length,12);
  const paths=guides.flatMap(guide=>[guidePath(guide,"en"),guidePath(guide,"es")]);
  assert.equal(new Set(paths).size,24);
  for(const guide of guides){
    const {en,es}=guide;
    assert.ok(guide.sources.length,`${guide.id} needs a source`);
    assert.equal(en.sections.length,es.sections.length,guide.id);
    assert.equal(en.checklist.items.length,es.checklist.items.length,guide.id);
    assert.equal(en.questions.length,es.questions.length,guide.id);
    en.sections.forEach((section,index)=>{
      const other=es.sections[index];
      assert.equal(section.points?.length,other.points?.length,`${guide.id}: ${section.heading}`);
      assert.equal(section.table?.rows.length,other.table?.rows.length,`${guide.id}: ${section.heading}`);
      for(const table of [section.table,other.table]) if(table) for(const row of table.rows) assert.equal(row.length,table.head.length);
    });
  }
});

test("dollar amounts, day counts and phone numbers match in both languages",()=>{
  const facts=(copy:unknown)=>(JSON.stringify(copy).match(/\$\d[\d,]*\d|\d[\d-]{2,}|\d{2,}/g)||[]).sort();
  for(const guide of guides){
    const strip=({slug:_slug,...copy}:typeof guide.en)=>copy;
    assert.deepEqual(facts(strip(guide.en)),facts(strip(guide.es)),guide.id);
  }
});

test("no page promises savings, approval or a relationship nobody has confirmed",()=>{
  const banned=/save (?:money|up to|\$)|lowest price|cheapest|best rate|guaranteed (?:approval|savings)|everyone is approved|independent agen|ahorra (?:hasta|dinero)|el más barato|aprobación garantizada|agencia independiente|farmers|mercury|national general/i;
  for(const guide of guides) assert.doesNotMatch(JSON.stringify([guide.en,guide.es]),banned,guide.id);
});
