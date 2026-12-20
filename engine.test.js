import test from 'node:test';import assert from 'node:assert/strict';import {compare,requirements,writingFlags,draft} from './engine.js';
test('comparison',()=>assert.deepEqual(compare('old research','new research'),{before:2,after:2,added:['new'],removed:['old']}));
test('requirements',()=>assert.deepEqual(requirements('Python and research','Python\nSQL').map(x=>x.found),[true,false]));
test('writing',()=>assert.ok(writingFlags('Worked on projects').some(x=>x.includes('specific contribution'))));
test('draft preserves facts',()=>assert.ok(draft('Cover letter','A','PhD','Studied plants').includes('Studied plants')));
