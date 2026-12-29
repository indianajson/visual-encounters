// Offline fixture. Exercise the same lazy resources used by a map-only ZIP.
const assert=require('node:assert/strict'),path=require('node:path');
global.window=global;
global.JSZip=require('../vendor/jszip.min.js');
require('../beta-export.js');require('../shared-build.js');
global.document={createElement:()=>({remove(){}}),head:{append(t){
 const name=path.resolve(__dirname,'..',t.src);delete require.cache[name];require(name);
 queueMicrotask(()=>t.onload());
}}};
const api=VEShared;
(async()=>{
 const selection=api.plan([{name:'A',edited:true,data:{bosses:[1,2,3,4,6].map(rank=>({name:'B'+rank,enemies:[{name:'BlizzardMan',rank}]}))}}]);
 assert.equal(selection.battles,5);
 const result=await api.build({selection,assets:await api.sources([]),write:[]});
 const outer=await JSZip.loadAsync(await result.arrayBuffer(),{checkCRC32:true});
 const names=Object.keys(outer.files).filter(f=>f.endsWith('.zip'));
 assert.equal(names.length,2);
 for(const name of names){
 const inner=await JSZip.loadAsync(await outer.file(name).async('uint8array'),{checkCRC32:true});
 const entry=await inner.file('entry.lua').async('string');
 assert(entry.includes('com.visualencounters.char.BlizzardManBN5'));
 if(name.endsWith('/ezencounters.zip'))assert(entry.includes('character.blizzard_attack'));
 else assert(inner.file('BlizzardMan/entry.lua'));
 }
 const old=new JSZip();
 old.file('entry.lua','local character_id="com.visualencounters.char.BlizzardMan"');
 old.file('BlizzardMan/battle.png','legacy');
 const dir='assets/ezlibs-assets/ezencounters/';
 const provider=dir+api.providers.BlizzardMan;
 const source=await api.sources([{path:provider,bytes:()=>old.generateAsync({type:'uint8array'})}]);
 const updated=await api.build({selection,assets:source,write:[]});
 const migrated=await JSZip.loadAsync(await updated.arrayBuffer());
 const mod=await JSZip.loadAsync(await migrated.file(provider).async('uint8array'));
 assert(!mod.file('BlizzardMan/battle.png'));
 assert.equal(Object.keys(mod.files).filter(n=>n.includes('/frames/bn5_')).length,14);
 const runtime=await JSZip.loadAsync(await outer.file(dir+'ezencounters.zip').async('uint8array'));
 const oldLua=(await runtime.file('entry.lua').async('string')).replace('char.BlizzardManBN5','char.BlizzardMan');
 assert(api.rewrite(oldLua,['BlizzardMan']).includes('char.BlizzardManBN5'));
 const entryScaled=await runtime.file('entry.lua').async('string');
 assert(entryScaled.includes('character.blizzard_scale = scale'));
 assert(entryScaled.includes('ensure_liberation_spawn'));
 assert((await mod.file('BlizzardMan/entry.lua').async('string')).includes('restoreScale()'));
 console.log('PASS all five ranks, one provider and shared runtime');
})().catch(e=>{console.error(e);process.exitCode=1});
