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
const identity=window.VisualEncountersV21.mapIdentity('Test Room');
const row=(name,alias)=>({name,enemies:[{name:alias,rank:2,rank_override:0,facing:'Left',max_hp:250,starting_hp:210,
    effects:[{name:'ENEMY_REGEN',amount:3,duration:2,interval_frames:30}]}],
    effects:['PLAYER_INVINCIBLE_FIRST_TURN'],positions:[[0,0,0,1,0,1],[0,0,0,0,0,0],[0,0,0,0,0,0]]});
const input={encounters:[row('Regular','Fishy')],bosses:[row('Boss','Powie2')],special_encounters:[row('Special','Mettaur')]};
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
    assert(outer.file('encounters/Test Room.lua'));
    const packages=new Set();
    for(const item of [...output.encounters,...output.special_encounters,...output.bosses]){
        assert.equal(item.parser,beta.parsers[target]);
        const p=item.path.slice('/server/'.length);
        packages.add(p);
        const zip=await Zip.loadAsync(await outer.file(p).async('uint8array'),{checkCRC32:true});
        const entry=await zip.file('entry.lua').async('string');
        assert.match(entry,/invincibility_revision=5/);
        assert(zip.file('effects/manager.lua')&&zip.file('parsers/'+item.parser+'.lua'));
        if(target==='liberations'){
            assert(item.no_battle_rewards);
            assert.equal(item.freedom_mission.turn_count,3);
            assert.match(entry,/ezencounters_liberation_test_room/);
            assert.match(entry,/Powie2 = true/);
            assert.equal(entry.includes('Shaker = true'),full);
        }
    }
    if(target==='endless_runner')assert(packages.has(dir+'ezencounters-runner.zip'));
    if(target==='ezencounters'||packages.size===2)assert(outer.file(dir+'com_louise_AirManV1.zip'));
    if(process.env.BETA_TEST_DIR)fs.writeFileSync(path.join(process.env.BETA_TEST_DIR,target+'-'+packages.size+'-'+full+'.zip'),new Uint8Array(bytes));
    console.log('PASS',target,packages.size,'battle ZIPs,',Object.keys(outer.files).filter(n=>n.endsWith('.zip')).length-packages.size,'character ZIPs');
}
(async()=>{
    await check('liberations',input);
    await check('liberations',input,true);
    await check('endless_runner',{encounters:input.encounters});
    await check('endless_runner',input);
    await check('ezencounters',input);
    const bad=row('Bad','Boomer');bad.enemies[0].effects=['PLAYER_REGEN'];
    assert.throws(()=>beta.prepare({encounters:[bad]},{target:'ezencounters',identity}),/unsupported effect/);
    assert.equal(input.encounters[0].enemies.length,1);
})().catch(e=>{console.error(e);process.exitCode=1});
