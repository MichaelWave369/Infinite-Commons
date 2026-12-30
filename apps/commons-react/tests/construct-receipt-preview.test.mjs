import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import { CONSTRUCT_PREVIEW_BINDING, previewConstructReceipt } from "../src/constructReceiptPreview.mjs";
import { WORLD_NODES, WORLD_FINGERPRINT } from "../../../web/packs.mjs";
const raw = readFileSync(new URL("../tests/fixtures/construct-review.synthetic.json",import.meta.url),"utf8");
test("matches upstream R2 fixture and returns frozen inert binding", () => {
  const r=previewConstructReceipt(raw);
  assert.deepEqual(r.receipt, JSON.parse(raw));
  assert.deepEqual(previewConstructReceipt(JSON.stringify(JSON.parse(raw))),r);
  assert.equal(r.classification,"synthetic-unverified");
  assert.equal(r.binding,CONSTRUCT_PREVIEW_BINDING);
  assert.equal(r.binding.homeRoomId,null);
  assert.equal(r.binding.execution,"blocked");
  assert.equal(r.binding.persistence,"blocked");
  assert.equal(r.binding.authority,"none");
  assert.ok(Object.isFrozen(r) && Object.isFrozen(r.binding) && Object.isFrozen(r.receipt));
});
test("rejects authority, unknown catalog, live claims, raw data and routing",()=>{
  for(const change of [{authority:"execute"},{execution:"allowed"},{persistence:"approved"},{evidence:"observed"},
    {catalogSha256:"0".repeat(64)},{producer:"other"},{raw:"secret"},{homeRoomId:"R22"},{url:"https://invalid.example"}]){
    assert.throws(()=>previewConstructReceipt(JSON.stringify({...JSON.parse(raw),...change})),/Unsupported/);
  }
});
test("rejects duplicate keys including same-value and escaped aliases",()=>{
  for(const key of ['"authority"','"\\u0061uthority"']){
    assert.throws(()=>previewConstructReceipt('{'+key+':"none",'+raw.slice(1)),/Unsupported/);
    assert.throws(()=>previewConstructReceipt('{'+key+':false,'+raw.slice(1)),/Unsupported/);
  }
});
test("rejects malformed, missing, oversized and nontext input",()=>{
  const missing=JSON.parse(raw); delete missing.result;
  for(const v of [null,{},'null','[]','{',JSON.stringify(missing),' '.repeat(4097)]){
    assert.throws(()=>previewConstructReceipt(v),/Unsupported/);
  }
});
test("fixed original Commons world nodes remain unchanged",()=>{
  assert.equal(WORLD_NODES.length,4);
  assert.equal(WORLD_NODES.map(n=>n.id).join("|"),WORLD_FINGERPRINT);
  assert.ok(!WORLD_NODES.some(n=>n.id===CONSTRUCT_PREVIEW_BINDING.id));
});
