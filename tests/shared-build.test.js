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
const unit=(name)=>({enemies:[{name}],name:'Test'});
const drafts=[{name:'AreaA',source:'a',data:{encounters:[unit('Fishy')]}},
 {name:'AreaB',edited:true,data:{special_encounters:[unit('WindBox'),unit('Fishy')],bosses:[unit('VacuumFan')]}}];
(async()=>{
 const p=api.plan(drafts);
 assert.equal(p.files.length,2);assert.equal(p.aliases.length,3);
 assert.equal(p.battles,4);assert.equal(Object.keys(api.providers).length,131);
 const assets=await api.sources([]);
 const result=await api.build({selection:p,assets,write:[]});
 const outer=await JSZip.loadAsync(await result.arrayBuffer(),{checkCRC32:true});
 const names=Object.keys(outer.files).filter(f=>f.endsWith('.zip'));
 assert.equal(names.length,3);
 assert(!names.some(f=>/Metall|Mettaur/.test(f)));
 const bytes=await outer.file('assets/ezlibs-assets/ezencounters/ezencounters.zip').async('uint8array');
 const zip=await JSZip.loadAsync(bytes,{checkCRC32:true});
 const entry=await zip.file('entry.lua').async('string');
 const mapping=entry.match(/enemy_packages\s*=\s*\{([^}]*)\}/)[1];
 assert(!mapping.includes('Mettaur'));assert(!zip.file('Colonel/entry.lua'));
 assert(mapping.includes('VacuumFan=')&&mapping.includes('Fishy=')&&mapping.includes('WindBox='));
 assert(entry.includes('rw_battle_visuals')&&entry.includes('enemy_info.max_hp')&&entry.includes('enemy_info.scale'));
 assert(zip.file('effects/registry.lua')&&zip.file('parsers/liberation.lua'));
 assert.throws(()=>api.plan([{error:'Unreadable',name:'Unknown'}]));
 const migrated=api.route({target:'liberations'},'path = "/server/assets/ezlibs-assets/ezencounters/ezencounters-liberation-debuglib.zip",');
 assert(migrated.includes('/ezencounters.zip"')&&migrated.includes('parser = "liberation"'));
 console.log('PASS shared package, deduplication, effects, registration pruning and migration');
})().catch(e=>{console.error(e);process.exitCode=1});
