const assert=require('node:assert/strict');
require('../ow-sequence.js');
const {presets,sets,validate,project,copy}=global.OWSequences;
const effects=Object.fromEntries('wind_burst thunder sword_arc shockwave cannon_burst arrow arrow_impact'.split(' ').map(k=>[k,true]));
assert.equal(Object.keys(presets).length,16);
for(const q of Object.values(presets))validate(q,effects);
for(const actions of Object.values(sets))for(const name of actions)assert.ok(presets[name]);
for(const t of [[4,0],[0,-4],[0,4],[-4,0]]){
 const a=project(presets['Arrow and burst'],t,new Set());
 assert.deepEqual(a[1].cells[0],t);
 const b=project(presets['Arrow and burst'],t,new Set([a[0].cells[1].join()]));
 assert.equal(b.length,1);assert.equal(b[0].cells.length,1);
}
assert.deepEqual(project(presets['Turning seeker'],[2,-1],new Set())[0].cells,[[1,0],[2,0],[2,-1]]);
const q=copy(presets['Storm cloud']);q.turns=13;assert.throws(()=>validate(q,effects));
q.turns=1;q.phases[0].effect='bad';assert.throws(()=>validate(q,effects));
console.log('Sequence tests passed');
