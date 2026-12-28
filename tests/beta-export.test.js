// node tests/beta-export.test.js — no network or installed packages required.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const Zip=require('../vendor/jszip.min.js'), root=path.resolve(__dirname,'..');
const text=n=>fs.readFileSync(path.join(root,n),'utf8');
const dictionary=vm.runInNewContext(text('index.html').split('const enemyDictionary = ')[1].split('];')[0]+']');
const window={loadJSZip:async()=>Zip};
const ctx=vm.createContext({window,console,document:{readyState:'loading',addEventListener(){}},
    fetch:async path=>({ok:true,arrayBuffer:async()=>fs.readFileSync(root+'/'+decodeURIComponent(path))})});
for(const n of ['v21-export','beta-export','liberation-editor'])vm.runInContext(text(n+'.js'),ctx);
const beta=window.VisualEncountersBeta,editor=window.VisualEncountersEditorDiagnostics;
const identity=window.VisualEncountersV21.mapIdentity('DEBUGLIB');
const row=(name,alias)=>({name,enemies:[{name:alias,rank:2,rank_override:0,facing:'Left',max_hp:250,starting_hp:210,
    effects:[{name:'ENEMY_REGEN',amount:3,duration:2,interval_frames:30}]}],
    effects:['PLAYER_INVINCIBLE_FIRST_TURN'],positions:[[0,0,0,1,0,1],[0,0,0,0,0,0],[0,0,0,0,0,0]]});
const input={encounters:[row('Regular','Fishy')],bosses:[row('Boss','ShadeManDawn')],special_encounters:[row('Special','Mettaur')]};
const dir='assets/ezlibs-assets/ezencounters/';
async function check(target,data,full=false){
    const output=beta.prepare(data,{identity,target});
    const lua='return '+editor.serializeLua(output,0);
    const read=editor.parseImportedLua(lua,true).encounters[0];
    assert.equal(read.enemies[1].effects[0].amount,3);
    assert.equal(read.effects[0],'PLAYER_INVINCIBLE_FIRST_TURN');
    assert.equal(read.enemies[0].rank_override,0);
    assert.equal(read.enemies[0].facing,'Left');
    assert.equal(read.enemies[0].starting_hp,210);
    const blob=await beta.bundle({output,identity,target,lua,dictionary,full,include:true,progress:()=>{}});
    const bytes=await blob.arrayBuffer();
    const outer=await Zip.loadAsync(bytes,{checkCRC32:true});
    assert(outer.file('encounters/DEBUGLIB.lua'));
    const packages=new Set();
    for(const item of [...output.encounters,...output.special_encounters,...output.bosses]){
        assert.equal(item.parser,beta.parsers[target]);
        const p=item.path.slice('/server/'.length);
        packages.add(p);
        assert.equal(p,dir+'ezencounters.zip');
        if(target==='liberations'){
            assert(item.no_battle_rewards);
            assert.equal(item.freedom_mission.turn_count,3);
        }
    }
    assert.equal(await outer.file(identity.encounterFile).async('string'),lua);
    assert.deepEqual(Object.keys(outer.files).filter(n=>!outer.files[n].dir),[identity.encounterFile]);
    console.log('PASS',target,identity.name);
}
(async()=>{
    assert.equal(Object.keys(beta.catalog()).length,131);
    assert.throws(()=>beta.prepare({encounters:[row('Unregistered','Powie2')]},{identity,target:'liberations'}),/unavailable/);
    await check('liberations',input);

    await check('endless_runner',{encounters:input.encounters});
    await check('endless_runner',input);
    await check('ezencounters',input);
    const bad=row('Bad','Boomer');bad.enemies[0].effects=['PLAYER_REGEN'];
    assert.throws(()=>beta.prepare({encounters:[bad]},{target:'ezencounters',identity}),/unsupported effect/);
    assert.equal(input.encounters[0].enemies.length,1);
})().catch(e=>{console.error(e);process.exitCode=1});
