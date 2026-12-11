import test from "node:test"
import assert from "node:assert/strict"
import { companyRequest } from "../src/lib/server/company-protocol.ts"

test("Company search uses the scoped native index and hydrates only returned IDs",()=>{
  const search=companyRequest("comp_1","search",{region_id:"reg_1",sales_channel_id:"sc_1",q:"bearing",offset:0,limit:20})
  assert.equal(search.path,"/store/b2b/companies/comp_1/search")
  assert.deepEqual(search.query,{offset:0,limit:20,region_id:"reg_1",sales_channel_id:"sc_1",q:"bearing"})
  const hydrated=companyRequest("comp_1","catalog",{region_id:"reg_1",sales_channel_id:"sc_1",ids:["prod_a","prod_b"],offset:0,limit:2})
  assert.deepEqual(hydrated.query?.id,["prod_a","prod_b"])
})
