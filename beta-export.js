// Visual Encounters Beta. Reuse the existing grid validator and Lua serializer.
(function(root){
'use strict';
const api=root.VisualEncountersV21;
const categories=['encounters','special_encounters','bosses'];
const parsers={liberations:'liberation',ezencounters:'standard',endless_runner:'endless_runner'};
// Extracted from the two deployed entry.lua enemy_packages tables.
const shared={
  "BlizzardMan": "com.visualencounters.char.BlizzardManBN5",
  "Colonel": "com.OFC.char.EXE5-037-Colonel1",
  "ShadeManDawn": "com.Dawn.Enemy.Shademan",
  "ShadowManPoN": "com.OFC.char.EXEPoN-025-ShadowMan",
  "GregarBeast": "com.OFC.char.EXE6-051-GregarBeast1",
  "ElementMan": "com.OFC.char.EXE6-045-ElementMan1",
  "BurnerMan": "com.OFC.char.EXE4-038-BurnerMan1",
  "Gobby": "mob.realms.rey.navi.000.gobby",
  "Yuki": "com.alrysc.enemy.YukiEnemy",
  "Yumeko": "com.alrysc.enemy.YumekoEnemy",
  "VolcanoMan": "com.alrysc.enemy.VolcanoManEnemy",
  "DreamMeraru": "com.OFC.char.EXEPoN-018-DreamMeraru",
  "DreamRapia": "com.OFC.char.EXEPoN-018-DreamLapia",
  "DreamBolt": "com.OFC.char.EXEPoN-018-DreamBolt",
  "DreamMoss": "com.OFC.char.EXEPoN-018-DreamMoss",
  "Sparky": "com.OFC.char.EXEPoN-014-Yura",
  "Yurayura": "com.OFC.char.EXEPoN-014-Yurayura",
  "Yurarion": "com.OFC.char.EXEPoN-014-Yurarion",
  "Dharma": "com.OFC.char.EXEPoN-011-Dharma",
  "Dharga": "com.OFC.char.EXEPoN-011-Dharga",
  "Dhardara": "com.OFC.char.EXEPoN-011-Dhardara",
  "KillPlant": "com.OFC.char.EXEPoN-010-KillPlant",
  "KillWeed": "com.OFC.char.EXEPoN-010-KillWeed",
  "KillFlower": "com.OFC.char.EXEPoN-010-KillFlower",
  "Beetank": "com.OFC.char.EXEPoN-007-Kabutank",
  "SwapLight": "hoov.enemy.swaplight",
  "QuickMan": "com.louise.enemy.Quickman",
  "HeelNavi": "com.louise.enemy.HeelNavi",
  "CircusMan": "com.louise.enemy.CircusMan",
  "RayCannon": "com.alrysc.enemy.RayCannon_enemy",
  "ShadeMan": "com.keristero.char.ShadeMan.EZLiberation",
  "Kogasa": "com.alrysc.enemy.KogasaEnemy",
  "Juraigon": "com.alrysc.enemy.juraigonVirus",
  "CutMan": "com.louise.enemy.Cutman",
  "AirMan": "com.louise_enemy_AirManV1",
  "SwordyEl": "mob.realms.rey.virus.009.swordy",
  "StarMan": "com.OFC.char.EXE45-036-StarMan1",
  "Alpha": "com.OFC.char.EXE3-061-Proto",
  "Bark": "com.louise.enemy.Bark",
  "Basher": "com.EXE3.Basher.Enemy",
  "BigBrute": "com.keristero.char.BigBrute",
  "Bladia2": "com.EXE5.Bladia.Enemy2",
  "Bladia3": "com.EXE5.Bladia.Enemy3",
  "Bladia4": "com.EXE5.Bladia.Enemy4",
  "Bladia5": "com.EXE5.Bladia.Enemy5",
  "Bladia6": "com.EXE5.Bladia.Enemy6",
  "Bladia": "com.EXE5.Bladia.Enemy1",
  "BlastMan": "com.Thor.enemy.BlastMan_V1",
  "BombCorn": "com.louise.enemy.Corn.BombCorn",
  "Boomer": "com.louise.enemy.Boomer",
  "Bugtank": "com.louise.enemy.Bugtank",
  "Cacter": "com.discord.Konstinople#7692.enemy.cacter",
  "Cactikil": "com.discord.Konstinople#7692.enemy.cactikil",
  "Cactroll": "com.discord.Konstinople#7692.enemy.cactroll",
  "Canodumb": "com.discord.Konstinople#7692.enemy.canodumb",
  "Canosmart": "com.dawn.enemy.canosmart",
  "Catack": "com.Dawn.Requested.Enemy.Catack",
  "Champy": "com.keristero.char.Champy",
  "ChefVirus": "com.alrysc.enemy.ChefVirusEnemy",
  "Chimpy": "com.keristero.char.Chimpy",
  "Chumpy": "com.keristero.char.Chumpy",
  "CirCrush": "com.louise.enemy.CirCrush",
  "CirKill": "com.louise.enemy.CirKill",
  "CirSmash": "com.louise.enemy.CirSmash",
  "ColdHead": "com.louise.enemy.ColdHead",
  "Cragger": "com.louise.enemy.Cragger",
  "DarkMech": "com.HNST_SGNL.enemy.DarkMech",
  "DarkMega": "com.Dawn.Enemy.DarkRock",
  "DarkMegaNM": "com.Dawn.Enemy.DarkRockNM",
  "DemonEye": "com.louise.enemy.DemonEye",
  "Dominerd": "com.louise.enemy.Dominerd",
  "Doomer": "com.louise.enemy.Doomer",
  "DthFire": "com.louise.enemy.DthFire",
  "Elemperor": "com.louise.enemy.Elemperor",
  "FighterPlane": "com.Dawn.Viruses.Enemy.FighterPlane",
  "FireManPoN": "com.OFC.char.EXEPoN-022-FireMan",
  "Fishy": "com.louise.enemy.Fishy",
  "Flashy": "com.louise.enemy.Flashy",
  "Forte": "com.OFC.char.EXE4-047-Forte1",
  "FulFire": "com.louise.enemy.FulFire",
  "GigaCorn": "com.louise.enemy.Corn.GigaCorn",
  "Gloomer": "com.louise.enemy.Gloomer",
  "Gunner": "com.OFC.char.EXE6-023-Gunner",
  "GutsManPoN": "com.OFC.char.EXEPoN-026-GutsMan",
  "HardHead": "com.louise.enemy.HardHead",
  "HatMan": "com.alrysc.enemy.HatManEnemy",
  "HauntedCandle": "com.louise.enemy.HauntedCandle",
  "Hecatia": "com.alrysc.enemy.HecatiaEnemy",
  "HotHead": "com.louise.enemy.HotHead",
  "IceManPoN": "com.OFC.char.EXEPoN-023-IceMan",
  "JammingMan": "com.alrysc.enemy.JammingManEnemy",
  "JokerEye": "com.louise.enemy.JokerEye",
  "KillerEye": "com.louise.enemy.KillerEye",
  "Lark": "com.louise.enemy.Lark",
  "MegaCorn": "com.louise.enemy.Corn.MegaCorn",
  "MetFire": "com.louise.enemy.MetFire",
  "Metrid": "com.EXE3.Metrid.Enemy",
  "Mettaur": "com.OFC.char.EXE6-001-Metall",
  "Noir": "com.OctoChris.enemy.Noir",
  "OldBurner": "com.louise.enemy.OldBurner",
  "OldHeater": "com.louise.enemy.OldHeater",
  "OldStove": "com.louise.enemy.OldStove",
  "Piranha": "com.louise.enemy.Piranha",
  "Powie3": "com.discord.Konstinople#7692.enemy.powie3",
  "Powie": "com.discord.Konstinople#7692.enemy.powie",
  "ProtomanPoN": "com.OFC.char.EXEPoN-028-Blues",
  "Puffy": "com.louise.enemy.Puffy",
  "Quaker": "com.louise.enemy.Quaker",
  "RareChampy": "com.keristero.char.RareChampy",
  "Ratty": "com.Dawn.BN3.Enemy.Ratty",
  "Roll": "com.OFC.char.EXEPoN-027-Roll",
  "Scuttle": "com.louise.enemy.Scuttle",
  "Scuttler": "com.louise.enemy.Scuttler",
  "Scuttlest": "com.louise.enemy.Scuttlest",
  "Scuttzer": "com.louise.enemy.Scuttzer",
  "Scutz": "com.louise.enemy.Scutz",
  "Shrimpy": "com.louise.enemy.Shrimpy",
  "Skarab": "com.louise.enemy.Skarab",
  "Skarry": "com.louise.enemy.Skarry",
  "Skelly": "com.louise.enemy.Skelly",
  "Spikey": "com.Dawn.char.Spikey",
  "Swordy": "com.louise.enemy.Swordy",
  "Tark": "com.louise.enemy.Tark",
  "VacuumFan": "com.louise.enemy.VacuumFan",
  "Volcano": "com.louise.enemy.Volcano",
  "Volgear": "com.louise.char.Volgear",
  "WindBox": "com.louise.enemy.WindBox",
  "WoodmanPoN": "com.OFC.char.EXEPoN-024-WoodMan",
  "Yort": "com.louise.enemy.Yort",
  "Zomon": "com.OFC.char.EXE5-013-Zaemon",
  "Rabiree": "com.OFC.char.EXE3-010-Rabiree",
  "Cannodumb": "com.OFC.char.EXEPoN-002-Cannodumb"
};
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
function catalog(){return shared}
function packageName(){return 'ezencounters.zip'}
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
            if(!Object.prototype.hasOwnProperty.call(catalog(target,identity),enemy.name))
                throw Error(label+' is unavailable in '+packageName(target,row,identity)+'. Choose another enemy.');
            if(enemy.name==='BlizzardMan'&&![1,2,3,4,6].includes(src.rank_override!=null?Number(src.rank_override)+1:Number(enemy.rank||1)))
                throw Error(label+' supports Base, Alpha, Beta, Omega or DS.');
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
// The server owns all packages, dependencies and preload configuration.
async function bundle({identity,lua}){
    const Zip=await root.loadJSZip(), result=new Zip();
    result.file(identity.encounterFile,lua);
    return result.generateAsync({type:'blob',compression:'DEFLATE'});
}
root.VisualEncountersBeta={expand,prepare,packageName,catalog,parsers,effects,facing,bundle};
})(typeof window==='undefined'?globalThis:window);
