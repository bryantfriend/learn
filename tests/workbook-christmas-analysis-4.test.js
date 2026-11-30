import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { lessonsFor } from '../src/catalog.js';
test('7B Christmas consumerism lessons support the photographed problem-solving activities',()=>{
 const items=lessonsFor('7b','global-perspectives-books').filter(l=>l.id.startsWith('gp-books-7b-analysis-4-part-'));
 assert.equal(items.length,2);
 for(const l of items){
  assert.equal(l.catalog.quarter,'Q2');
  assert.equal(l.bookNumber,7);
  assert.equal(l.stages.reduce((total,stage)=>total+stage.durationMinutes,0),40);
  for(const frame of l.stages.flatMap(s=>s.frames))if(frame.illustration)assert.ok(existsSync('assets/'+frame.illustration.image));
 }
 const frames=items.flatMap(l=>l.stages.flatMap(s=>s.frames));
 for(const page of [70,71,72,73])assert.ok(frames.some(f=>f.bookTask?.page===page));
 assert.ok(frames.some(f=>f.title.includes('compare three actions')));
 assert.ok(!lessonsFor('7a','global-perspectives-books').some(l=>items.some(item=>item.id===l.id)));
});
