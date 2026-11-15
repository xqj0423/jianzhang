import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync(new URL('../data/ledger.html',import.meta.url),'utf8');
const source=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).find(s=>s.includes('var LedgerFX='));
assert.ok(source,'FX script missing');
const context={};vm.runInNewContext(source,context);const {convertCents}=context.LedgerFX;
test('converts using decimal rates with half-up rounding',()=>{
 assert.equal(convertCents(10000,'0.92345'),9235);
 assert.equal(convertCents(1,'0.5'),1);
 assert.equal(convertCents(1000,'7.123456'),7123);
});
test('rejects invalid rates and amounts',()=>{
 for(const rate of ['0','-1','abc','1e9','1.123456789', '1000001'])assert.equal(convertCents(100,rate),null);
 for(const amount of [0,-1,1.2,Number.MAX_SAFE_INTEGER])assert.equal(convertCents(amount,'7.25'),null);
});
