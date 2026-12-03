import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { lessonsFor } from '../src/catalog.js';
import { nationalTransportText } from '../src/lessons/gp-workbook-analysis-5-7b.js';
test('7B lesson 5 supplies all workbook activities and a usable national-perspective source',()=>{
 const l=lessonsFor('7b','global-perspectives-books').find(x=>x.id==='gp-books-7b-analysis-5');
 assert.ok(l);assert.equal(l.catalog.quarter,'Q2');assert.equal(l.bookNumber,7);
 assert.equal(l.stages.reduce((n,s)=>n+s.durationMinutes,0),40);
 const frames=l.stages.flatMap(s=>s.frames);
 for(const page of [74,75,76,77])assert.ok(frames.some(f=>f.bookTask?.page===page));
 for(const title of ['Questions 1–2','Questions 3–4','Questions 5–6','Picture A','Picture B'])assert.ok(frames.some(f=>f.title.includes(title)));
 assert.equal(nationalTransportText.length,3);assert.ok(nationalTransportText.join(' ').includes('not proof that everyone'));
 for(const frame of frames)if(frame.illustration)assert.ok(existsSync('assets/'+frame.illustration.image));
 assert.ok(!lessonsFor('7a','global-perspectives-books').some(x=>x.id===l.id));
});
