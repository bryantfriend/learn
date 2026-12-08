import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {lessonsFor} from '../src/catalog.js';
test('7A travel graph sequence covers the book and uses the stated practice data',()=>{
 const items=lessonsFor('7a','global-perspectives-books').filter(l=>l.id.startsWith('gp-books-7a-analysis-3-part-'));
 assert.equal(items.length,2);
 for(const l of items){assert.equal(l.catalog.quarter,'Q2');assert.equal(l.stages.reduce((a,s)=>a+s.durationMinutes,0),40);for(const f of l.stages.flatMap(s=>s.frames))if(f.illustration)assert.ok(existsSync('assets/'+f.illustration.image));}
 const frames=items.flatMap(l=>l.stages.flatMap(s=>s.frames));for(const page of [61,62,63,64,65])assert.ok(frames.some(f=>f.bookTask?.page===page));
 assert.ok(frames.some(f=>f.title.includes('double bar graph')));assert.ok(!lessonsFor('7b','global-perspectives-books').some(l=>items.some(x=>x.id===l.id)));
});
