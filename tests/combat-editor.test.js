const assert=require('node:assert/strict');
global.window={};
require('../combat-editor.js');
const {resolve,mask}=window.VECombat;
const a={'Base Attack':'Swordy','OW Attack Shape':'diamond','OW Attack Damage':31,'OW Radius':2};
const b={'Base Attack':'Cannodumb V1','OW Effect':'wind_burst','OW Attack Range':2};
assert.equal(resolve(a).attack_damage,31);
assert.equal(resolve(a,{'OW Attack Damage':20}).attack_damage,20);
assert.equal(mask(resolve(a).stages[0]).flat().reduce((a,b)=>a+b),13);
assert.equal(resolve(b).stages[0].motion,'travel');
assert.equal(resolve(b).stages[0].state,'WIND_BURST');
assert.equal(resolve(b).attack_damage,24);
assert.equal(resolve(b).stages[0].range,2);
assert.equal(resolve({...b,'OW Motion':'Instant'}).stages[0].motion,undefined);
assert.equal(resolve({'Base Attack':'Piranha V1','OW Attack Range':7}).stages[0].range,7);
assert.equal(resolve({'Base Attack':'AirMan'}).stages.length,3);
assert.equal(resolve({}).stages[0].range,3);
assert.equal(resolve({'Base Attack':'unknown'}),null);
assert.equal(mask({shape_type:'cone',range:8})[7].length,15);
assert.equal(resolve({...a,'OW Targeting':'Nearest'},{'OW Targeting':'Auto'}).targeting,'Nearest');
console.log('PASS CombatAPI profiles, timing, geometry and overrides');
for(const [name,ids] of [['Cannodumb',[1,2,3,4]],['Quaker',[1,2,3,4,8]],['Piranha',[1,2,3,4,6,7,8]]]){
 const variants=window.VECombat.catalog.bots[name].ranks;
 assert.deepEqual(Object.keys(variants).map(Number),ids);
 for(const v of Object.values(variants)){
  const p=resolve({'Base Attack':v.profile},{'OW Attack Range':6});
  assert.equal(p.stages[0].range,6);
  if(name==='Piranha'){
   assert.equal(p.stages.length,1);
   assert.equal(p.stages[0].impact_effect,'arrow_impact');
  }
 }
}

assert.deepEqual(window.VECombat.catalog.enums.LiberationWeatherTrigger,['Spawn','Attack']);
assert.equal(window.VECombat.catalog.enums.LiberationWeather.length,12);
assert.equal(resolve({'Base Attack':'Cannodumb SP'}).attack_damage,44);
