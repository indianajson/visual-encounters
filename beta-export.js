// Visual Encounters Beta. Reuse the existing grid validator and Lua serializer.
(function(root){
'use strict';
const api=root.VisualEncountersV21;
const categories=['encounters','special_encounters','bosses'];
const parsers={liberations:'liberation',ezencounters:'standard',endless_runner:'endless_runner'};
const runner=new Set(['Boomer','WindBox','Quaker','Fishy']);
const effects=['PLAYER','ENEMY','ALL'].flatMap(scope=>['HP_BUG','REGEN','INVINCIBLE_FIRST_TURN'].map(k=>scope+'_'+k))
    .concat(['ATTACK','CHARGE'].flatMap(k=>[1,2,3,4].map(n=>'PLAYER_'+k+'_UP_'+n)),
        ['LOW','MEDIUM','HIGH'].map(k=>'PLAYER_MOVE_SPEED_'+k));
const facing=['Auto','Left','Right','TowardPlayer','TowardNearestOpponent'];
const positive=n=>Number.isSafeInteger(n)&&n>0;
function checkEffects(list,individual,label){
    if(list===undefined)return;
    if(!Array.isArray(list))throw Error(label+' needs an effects list.');
    for(const item of list){
        const spec=typeof item==='string'?{name:item}:item;
        const name=spec?.name;
        if(!effects.includes(name)||(individual&&name.startsWith('PLAYER_')))
            throw Error(label+' has an unsupported effect or target ('+name+'). Remove it before exporting.');
        const pulse=/_(REGEN|HP_BUG)$/.test(name);
        for(const [k,v] of Object.entries(spec)){
            if(k==='name')continue;
            if(k==='duration' && (name.endsWith('_FIRST_TURN') ? v===1 : v==='battle'||positive(v)))continue;
            if(pulse && ['amount','interval_frames'].includes(k) && positive(v))continue;
            if(k==='amount' && /_UP_[1-4]$/.test(name) && v===Number(name.slice(-1)))continue;
            throw Error(label+' • '+name+' has an invalid '+k+'.');
        }
    }
}
function packageName(target,entry,id){
    if(target==='liberations')return id.zipName;
    return target==='endless_runner'&&entry.enemies.length&&entry.enemies.every(e=>runner.has(e.name))
        ?'ezencounters-runner.zip':'ezencounters.zip';
}
// Older tables may place one record on several panels. Give each spawn
// its own enemy index so HP, facing and individual effects stay independent.
function expand(row){
    const seen=new Set();
    for(const line of row.positions||[])line.forEach((slot,x)=>{
        if(!slot||!row.enemies[slot-1])return;
        if(seen.has(slot))line[x]=row.enemies.push(JSON.parse(JSON.stringify(row.enemies[slot-1])));
        seen.add(slot);
    });
    return row;
}
function prepare(data,options){
    data=JSON.parse(JSON.stringify(data));
    for(const k of categories)(data[k]||[]).forEach(expand);
    const out=api.prepareTable(data,options);
    const {target,identity}=options;
    for(const key of categories)out[key].forEach((row,i)=>{
        const raw=data[key][i];
        row.parser=parsers[target];
        row.path='/server/'+api.PACKAGE_DIRECTORY+packageName(target,row,identity);
        checkEffects(raw.effects,false,row.name);
        if(raw.effects?.length)row.effects=raw.effects;
        row.enemies.forEach((enemy,j)=>{
            const src=raw.enemies[j], label=row.name+' • '+enemy.name;
            if(src.facing!==undefined){
                if(!facing.includes(src.facing))throw Error(label+' has invalid facing.');
                enemy.facing=src.facing;
            }
            if(src.attack_direction!==undefined)enemy.attack_direction=src.attack_direction;
            checkEffects(src.effects,true,label);
            if(src.effects?.length)enemy.effects=src.effects;
        });
        if(row.obstacle_positions)row.obstacle_positions.forEach((line,y)=>line.forEach((v,x)=>{
            if(v && (row.positions[y][x]||row.player_positions[y][x]))throw Error(row.name+' has an obstacle on a spawn.');
        }));
        if(row.freedom_mission&&!positive(row.freedom_mission.turn_count))throw Error(row.name+' needs a positive turn count.');
    });
    if(!categories.some(k=>out[k].length))throw Error('Add an encounter before exporting.');
    return out;
}
async function fetchZip(name,Zip){
    const url='mods/'+encodeURIComponent(name);
    const response=await fetch(root.veVersionedUrl?root.veVersionedUrl(url):url);
    if(!response.ok)throw Error('Missing workshop file '+name+' ('+response.status+').');
    const bytes=await response.arrayBuffer();
    const zip=await Zip.loadAsync(bytes,{checkCRC32:true});
    if(!zip.file('entry.lua'))throw Error(name+' has no entry.lua.');
    return {bytes,zip};
}
async function bundle({output,identity,target,lua,dictionary,full,include,progress}){
    const Zip=await root.loadJSZip(), result=new Zip(), dependencies=new Set();
    const plans=new Map();
    for(const row of categories.flatMap(k=>output[k])){
        const name=row.path.split('/').pop();
        if(!plans.has(name))plans.set(name,new Set());
        for(const e of row.enemies)plans.get(name).add(e.name);
    }
    result.file(identity.encounterFile,lua);
    const manifest=['# Visual Encounters Beta', '', 'Extract into the server root. Keep the battle ZIPs compressed.',
        'Use the matching base area in Tiled. Existing maps, overworld templates and server scripts remain separate.',
        'Back up shared packages before replacing them. Restart the server after deployment.', '',identity.encounterFile,''];
    if(target==='liberations'){
        manifest.push('## Liberation setup','','Match the encounter names in Tiled and deploy any required Bot Config and enemy templates.',
            'Restart after deployment. The server checks encounter_manifest.json during the package scan.', '');
    }
    for(const [name,used] of plans){
        const scoped=target==='liberations';
        const {zip}=await fetchZip(scoped?'ezencounters-beta-base.zip':name,Zip);
        let entry=await zip.file('entry.lua').async('string');
        for(const path of ['core/battlefield','random_scenario','parsers/registry','parsers/standard','parsers/random','parsers/liberation','parsers/endless_runner','effects/manager','effects/registry','effects/universal-components']){
            if(!zip.file(path+'.lua'))throw Error(name+' lacks '+path+'.lua');
        }
        const catalog=api.packageAliases(entry);
        for(const alias of used)if(!catalog.has(alias))throw Error(alias+' is unavailable in '+name+'.');
        // Shared packages register their whole catalog even for single-enemy fights.
        const required=scoped&&!full?[...used]:[...catalog];
        if(scoped){
            entry=api.patchBattleEntry(entry,identity,required);
            zip.file('entry.lua',entry);
        }
        const plan=api.collectModDownloads(required,dictionary.map(e=>e.name==='AirMan'?
            {...e,downloads:['com_louise_AirManV1.zip']}:e),api.localBattleAliases(entry));
        if(plan.unresolved.length)throw Error('Missing character mapping for '+plan.unresolved.join(', '));
        plan.files.forEach(f=>dependencies.add(f));
        const packageName=entry.match(/local package_name\s*=\s*"([A-Za-z0-9_]+)"/)?.[1];
        if(!packageName||!entry.includes('invincibility_revision=5')||!entry.includes('no_battle_rewards'))
            throw Error('Unexpected shared battle build in '+name);
        const record={version:1,filename:name,package_id:'com.keristero.mob.'+packageName,
            build:'beta-rev5',parsers:['standard','liberation','endless_runner','random'],
            aliases:[...required].sort(),dependencies:[...plan.files].sort(),effects,
            field:{width:6,height:3,teams:true,obstacles:true},suppress_rewards:true};
        zip.file('encounter_manifest.json',JSON.stringify(record,null,2));
        result.file(api.PACKAGE_DIRECTORY+name,await zip.generateAsync({type:'uint8array',compression:'DEFLATE'}));
        manifest.push('## '+name,'','Required aliases ('+required.length+')','',required.sort().join(', '),'');
    }
    const files=[...dependencies].sort();
    manifest.push(include?'## Included character packages':'## Required character packages to install separately','',...files.map(n=>'- '+n));
    if(include)for(let i=0;i<files.length;i+=5){
        progress('Checking character ZIPs • '+Math.min(files.length,i+5)+' / '+files.length);
        const batch=files.slice(i,i+5);
        const loaded=await Promise.all(batch.map(n=>fetchZip(n,Zip)));
        loaded.forEach(({bytes},j)=>result.file(api.PACKAGE_DIRECTORY+batch[j],bytes));
    }
    result.file('INSTALL_BETA.md',manifest.join('\n')+'\n');
    return result.generateAsync({type:'blob'});
}
root.VisualEncountersBeta={expand,prepare,packageName,parsers,effects,facing,bundle};
})(typeof window==='undefined'?globalThis:window);
