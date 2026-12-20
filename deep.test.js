import {test} from 'node:test';import assert from 'node:assert/strict';import {analyze} from './deep.js';
test('empty and sparse CV do not score highly',()=>{assert.equal(analyze('','Faculty').score,0);assert.ok(analyze('Research researcher research university','Faculty').score<30)});
test('evidence and job gaps',()=>{const r=analyze('Education\nPhD University 2024\nSkills\nPython','PhD applicant','Python microscopy');assert.equal(r.job.score,50);assert.ok(r.sections[0].evidence[0].match)});
test('duplicates and reversed dates',()=>{const line='Research assistant in a long project 2025–2022';const r=analyze(line+'\n'+line,'Faculty');assert.equal(r.duplicates.length,1);assert.equal(r.dates.length,2)});
test('DOI deduplication',()=>assert.deepEqual(analyze('10.1234/abc 10.1234/abc.','Faculty').dois,['10.1234/abc']));
