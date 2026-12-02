import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Inventory} from '../examples/inventory.mjs';
test('duplicate reads count once within a session',()=>{
  const x=new Inventory('synthetic-1'); x.observe('SYNTHETIC-A');
  assert.deepEqual(x.observe('SYNTHETIC-A'),{sessionId:'synthetic-1',isNew:false,uniqueCount:1});
});
test('separate sessions retain their own count',()=>{
  new Inventory('synthetic-1').observe('SYNTHETIC-A');
  assert.equal(new Inventory('synthetic-2').observe('SYNTHETIC-A').isNew,true);
});
test('empty sessions and numeric identifiers are rejected',()=>{
  assert.throws(()=>new Inventory(''));
  assert.throws(()=>new Inventory('synthetic-1').observe(123));
});
