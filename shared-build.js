// Provider names verified with the server's scale_registry.preload_sources.
// Character aliases are not filenames. Several aliases use a single provider.
(function(root){
'use strict';
const providers={
  "BlizzardMan": "com_visualencounters_mob_BlizzardMan.zip",
  "AirMan": "com_louise_AirManV1.zip",
  "Alpha": "com_OFC_mob_EXE3_061_Proto.zip",
  "Bark": "com_louise_Lark.zip",
  "Basher": "com_EXE3_Basher.zip",
  "Beetank": "com_OFC_mob_EXEPoN_007_Kabutank.zip",
  "BigBrute": "com_keristero_mob_BigBrute.zip",
  "Bladia": "com_EXE5_Bladia.zip",
  "Bladia2": "com_EXE5_Bladia.zip",
  "Bladia3": "com_EXE5_Bladia.zip",
  "Bladia4": "com_EXE5_Bladia.zip",
  "Bladia5": "com_EXE5_Bladia.zip",
  "Bladia6": "com_EXE5_Bladia.zip",
  "BlastMan": "com_Thor_BlastMan_1.zip",
  "BombCorn": "com_louise_Corn.zip",
  "Boomer": "com_louise_Boomer.zip",
  "Bugtank": "com_louise_Bugtank.zip",
  "BurnerMan": "EXE4-038-BurnerMan1.zip",
  "Cacter": "com_discord_Konstinople_7692_cactikil.zip",
  "Cactikil": "com_discord_Konstinople_7692_cactikil.zip",
  "Cactroll": "com_discord_Konstinople_7692_cactikil.zip",
  "Cannodumb": "com_OFC_mob_EXEPoN_002_Cannodumb.zip",
  "Canodumb": "com_discord_Konstinople_7692_canodumb.zip",
  "Canosmart": "com_dawn_canosmart.zip",
  "Catack": "com_Dawn_Requested_Catack.zip",
  "Champy": "com_keristero_mob_Champy.zip",
  "ChefVirus": "com_alrysc_enemy_ChefVirus.zip",
  "Chimpy": "com_keristero_mob_Champy.zip",
  "Chumpy": "com_keristero_mob_Champy.zip",
  "CirCrush": "com_louise_CirKill.zip",
  "CirKill": "com_louise_CirKill.zip",
  "CirSmash": "com_louise_CirKill.zip",
  "CircusMan": "com_louise_CircusMan.zip",
  "ColdHead": "com_louise_HardHead.zip",
  "Cragger": "com_louise_Cragger.zip",
  "CutMan": "com_louise_Cutman.zip",
  "DarkMech": "com_HNST_SGNL_DarkMech.zip",
  "DarkMega": "com_Dawn_DarkRock.zip",
  "DarkMegaNM": "com_Dawn_DarkRockNM.zip",
  "DemonEye": "com_louise_KillerEye.zip",
  "Dhardara": "com_OFC_mob_EXEPoN_011_Dharma.zip",
  "Dharga": "com_OFC_mob_EXEPoN_011_Dharma.zip",
  "Dharma": "com_OFC_mob_EXEPoN_011_Dharma.zip",
  "Dominerd": "com_louise_Dominerd.zip",
  "Doomer": "com_louise_Boomer.zip",
  "DreamBolt": "com_OFC_mob_EXEPoN_018_DreamMeraru.zip",
  "DreamMeraru": "com_OFC_mob_EXEPoN_018_DreamMeraru.zip",
  "DreamMoss": "com_OFC_mob_EXEPoN_018_DreamMeraru.zip",
  "DreamRapia": "com_OFC_mob_EXEPoN_018_DreamMeraru.zip",
  "DthFire": "com_louise_exe2_MetFire.zip",
  "ElementMan": "EXE6-045-ElementMan1.zip",
  "Elemperor": "com_louise_Elemperor.zip",
  "FighterPlane": "com_Dawn_Viruses_FighterPlane.zip",
  "FireManPoN": "com_OFC_mob_EXEPoN_022_FireManV1.zip",
  "Fishy": "com_louise_Fishy.zip",
  "Flashy": "com_louise_Flashy.zip",
  "Forte": "com_OFC_mob_EXE4_047_Forte1.zip",
  "FulFire": "com_louise_exe2_MetFire.zip",
  "GigaCorn": "com_louise_Corn.zip",
  "Gloomer": "com_louise_Boomer.zip",
  "Gobby": "encounter_realms_rey_navi_000_gobby.zip",
  "GregarBeast": "EXE6-051-GregarBeast1.zip",
  "Gunner": "com_OFC_mob_EXE6_023_Gunner.zip",
  "GutsManPoN": "com_OFC_mob_EXEPoN_026_GutsManV1.zip",
  "HardHead": "com_louise_HardHead.zip",
  "HatMan": "com_alrysc_enemy_HatMan.zip",
  "HauntedCandle": "com_louise_HauntedCandle.zip",
  "Hecatia": "com_alrysc_enemy_Hecatia.zip",
  "HeelNavi": "com_louise_HeelNavi.zip",
  "HotHead": "com_louise_HardHead.zip",
  "IceManPoN": "com_OFC_mob_EXEPoN_023_IceManV1.zip",
  "JammingMan": "com_alrysc_enemy_JammingManV1.zip",
  "JokerEye": "com_louise_KillerEye.zip",
  "Juraigon": "com_alrysc_enemy_juraigon.zip",
  "KillFlower": "com_OFC_mob_EXEPoN_010_KillPlant.zip",
  "KillPlant": "com_OFC_mob_EXEPoN_010_KillPlant.zip",
  "KillWeed": "com_OFC_mob_EXEPoN_010_KillPlant.zip",
  "KillerEye": "com_louise_KillerEye.zip",
  "Kogasa": "com_alrysc_enemy_Kogasa.zip",
  "Lark": "com_louise_Lark.zip",
  "MegaCorn": "com_louise_Corn.zip",
  "MetFire": "com_louise_exe2_MetFire.zip",
  "Metrid": "com_EXE3_Metrid.zip",
  "Mettaur": "EXE6-001-Metall.zip",
  "Noir": "com_OctoChris_mob_Noir.zip",
  "OldBurner": "com_louise_OldStove.zip",
  "OldHeater": "com_louise_OldStove.zip",
  "OldStove": "com_louise_OldStove.zip",
  "Piranha": "com_louise_Piranha.zip",
  "Powie": "com_discord_Konstinople_7692_powie.zip",
  "Powie3": "com_discord_Konstinople_7692_powie.zip",
  "ProtomanPoN": "com_OFC_mob_EXEPoN_028_BluesV1.zip",
  "Puffy": "com_louise_Puffy.zip",
  "Quaker": "com_louise_Quaker.zip",
  "QuickMan": "com_louise_Quickman.zip",
  "Rabiree": "com_OFC_mob_EXE3_010_Rabiree.zip",
  "RareChampy": "com_keristero_mob_Champy.zip",
  "Ratty": "com_Dawn_BN3_Ratty.zip",
  "RayCannon": "com_alrysc_enemy_RayCannon.zip",
  "Roll": "com_OFC_mob_EXEPoN_027_RollV1.zip",
  "Scuttle": "com_louise_Scutz.zip",
  "Scuttler": "com_louise_Scutz.zip",
  "Scuttlest": "com_louise_Scutz.zip",
  "Scuttzer": "com_louise_Scutz.zip",
  "Scutz": "com_louise_Scutz.zip",
  "ShadeMan": "com_Dawn_Shademan.zip",
  "ShadeManDawn": "Shademan.zip",
  "ShadowManPoN": "com_OFC_mob_EXEPoN_025_ShadowManV1.zip",
  "Shrimpy": "com_louise_Shrimpy.zip",
  "Skarab": "com_louise_Skarab.zip",
  "Skarry": "com_louise_Skarab.zip",
  "Skelly": "com_louise_Skarab.zip",
  "Sparky": "EXEPoN-014-Yura.zip",
  "Spikey": "com_Dawn_mob_Spikey.zip",
  "StarMan": "com_OFC_mob_EXE45_036_StarMan1.zip",
  "SwapLight": "hoov_package_swaplight.zip",
  "Swordy": "com_louise_Swordy.zip",
  "SwordyEl": "encounter_realms_rey_virus_009_swordy.zip",
  "Tark": "com_louise_Lark.zip",
  "VacuumFan": "com_louise_WindBox.zip",
  "Volcano": "com_louise_Volcano.zip",
  "VolcanoMan": "com_alrysc_enemy_VolcanoMan.zip",
  "Volgear": "com_louise_Volgear.zip",
  "WindBox": "com_louise_WindBox.zip",
  "WoodmanPoN": "com_OFC_mob_EXEPoN_024_WoodManV1.zip",
  "Yort": "com_louise_Yort.zip",
  "Yuki": "com_alrysc_enemy_Yuki.zip",
  "Yumeko": "com_alrysc_enemy_Yumeko.zip",
  "Yurarion": "EXEPoN-014-Yura.zip",
  "Yurayura": "EXEPoN-014-Yura.zip",
  "Zomon": "com_OFC_mob_EXE5_013_Zaemon.zip"
};
const dir='assets/ezlibs-assets/ezencounters/', master='ezencounters.zip';
const preloadPath='scripts/ezlibs-scripts/ezencounters/preload_config.lua';
const scripts=['scripts/events/eznpcs_events.lua','scripts/net-game-tourney/tournament-npcs.lua'];
const sections=['encounters','special_encounters','bosses'];
const pending=new Map();
root.VEPackageData=(name,b64)=>{
 const request=pending.get(name);
 if(!request)return;
 try{request.resolve(Uint8Array.from(atob(b64),c=>c.charCodeAt(0)))}catch(e){request.reject(e)}
};
function fallback(name){
 if(![master,...Object.values(providers)].includes(name))throw Error('Unknown provider '+name);
 if(pending.has(name))return pending.get(name).promise;
 const entry={},tag=document.createElement('script');
 const relative='shared-packages/'+encodeURIComponent(name)+'.js';
 tag.src=root.veVersionedUrl?root.veVersionedUrl(relative):relative;
 entry.promise=new Promise((resolve,reject)=>Object.assign(entry,{resolve,reject})).finally(()=>{
  tag.remove();pending.delete(name);
 });
 tag.onerror=()=>entry.reject(Error('Missing '+relative+'. Install the complete editor or load a server with this package.'));
 tag.onload=()=>entry.reject(Error('Invalid package resource '+name));
 pending.set(name,entry);document.head.append(tag);
 return entry.promise;
}
const registryPath='scripts/ezlibs-scripts/ezencounters/scale_registry.lua';
// Frame hints only. Providers still register exclusively through the shared
// package's enemy_packages table. Match both archive name and character ID.
const frameHints={
 GregarBeast:'GregarBeast/gfx/rockman.animation',Alpha:'virus/gfx/proto_core.animation',
 Colonel:'Colonel/gfx/battle.animation',Gobby:'mob/enemy/enemy.gobby.anim',
 SwordyEl:'mob/battle.animation',HeelNavi:'shared/battle.animation',Volgear:'shared/battle.animation',
 Champy:'shared/battle.animation',Chimpy:'shared/battle.animation',Chumpy:'shared/battle.animation',RareChampy:'shared/battle.animation'
};
function frameRegistry(source){
 const marker='local definitions = parse_character_definitions(entry)';
 const choose='local animation, why = choose_animation(archive, def.folder, filename)';
 if(!source||!source.includes(marker)||!source.includes(choose)||source.includes('ve_frame_hints'))return null;
 const defs={};
 for(const [alias,path] of Object.entries(frameHints)){
  const name=providers[alias]||master;
  (defs[name]??={})[root.VisualEncountersBeta.catalog()[alias]]=path;
 }
 for(const id of ['included.Gloomer','included.Doomer'])defs[providers.HeelNavi][id]='allies/Boomer/Boomer/battle.animation';
 const table=Object.entries(defs).map(([zip,items])=>'    ["'+zip+'"] = {\n'+Object.entries(items).map(([id,path])=>'        ["'+id+'"] = "'+path+'",').join('\n')+'\n    },').join('\n');
 const lua=`-- Verified character sprite sheets for shared and dynamically named definitions.
local ve_frame_hints = {
${table}
}
`;
 return lua+source.replace(marker,marker+`
                local hints = ve_frame_hints[filename]
                if hints then
                    local seen = {}
                    for _, def in ipairs(definitions) do seen[def.id] = true end
                    for id, path in pairs(hints) do
                        if not seen[id] and archive.members[path] then
                            definitions[#definitions+1] = {id=id, folder=""}
                        end
                    end
                end`).replace(choose,`local animation, why
                    if hints and hints[def.id] and archive.members[hints[def.id]] then
                        animation = hints[def.id]
                    else
                        animation, why = choose_animation(archive, def.folder, filename)
                    end`);
}
async function sources(entries){
 const files=new Map(entries.map(e=>[e.path,e]));
 const scripted=new Map();
 for(const path of scripts){
  if(!files.has(path))continue;
  const src=(await files.get(path).read()).replace(/--\[\[[\s\S]*?\]\]/g,'').replace(/--[^\n]*/g,'');
  for(const match of src.matchAll(/\benemies\s*=\s*\{((?:\s*\{[^{}]*\}\s*,?)+)\s*\}/g)){
   for(const alias of match[1].matchAll(/\bname\s*=\s*["'](\w+)["']/g)){
    if(!scripted.has(alias[1]))scripted.set(alias[1],new Set());
    scripted.get(alias[1]).add(path);
   }
  }
 }
 const preload=files.has(preloadPath)?await files.get(preloadPath).read():null;
 const registry=files.has(registryPath)?frameRegistry(await files.get(registryPath).read()):null;
 return {scripted,preload,registry,files:new Map([...files].filter(([k])=>k.startsWith(dir)&&k.endsWith('.zip')))};
}
function plan(drafts,scripted=new Map()){
 const catalog=root.VisualEncountersBeta.catalog(),used=new Map(),areas=[],files=new Set();
 let battles=0;
 function use(alias,where){
  if(!Object.hasOwn(catalog,alias)||(!Object.hasOwn(providers,alias)&&alias!=='Colonel'))throw Error('No verified provider for '+alias+' in '+where);
  if(!used.has(alias))used.set(alias,new Set());
  used.get(alias).add(where);
  if(alias!=='Colonel')files.add(providers[alias]);
 }
 for(const d of drafts){
  if(d.error)throw Error('Cannot determine enemies in '+d.name+'.lua. '+d.error);
  if(d.source===undefined&&!d.edited)continue;
  areas.push(d);
  for(const k of sections)for(const row of d.data[k]||[]){
   battles++;
   for(const enemy of row.enemies||[])use(enemy.name,d.name+'.lua / '+k+' / '+row.name);
  }
 }
 for(const [alias,paths] of scripted)for(const path of paths)use(alias,path);
 const aliases=[...used.keys()].sort();
 return {areas,battles,used,aliases,files:[...files].sort()};
}
// Preserve authored fields, comments and callbacks in unchanged scripts. Only
// replace the old package literal and supply a missing parser for legacy areas.
function route(d,lua){
 const target='/server/'+dir+master;
 const parser=root.VisualEncountersBeta.parsers[d.target];
 const paths=/\bpath\s*=\s*(['"])\/server\/assets\/ezlibs-assets\/ezencounters\/ezencounters-(?:liberation-[\w-]+|runner)\.zip\1/g;
 const hasParser=/\bparser\s*=/.test(lua);
 return lua.replace(paths,(line,quote,offset)=>{
  const indent=lua.slice(lua.lastIndexOf('\n',offset)+1,offset).match(/^\s*/)[0];
  return 'path = '+quote+target+quote+(hasParser?'':',\n'+indent+'parser = "'+parser+'"');
 });
}
function rewrite(entry,aliases){
 const catalog=root.VisualEncountersBeta.catalog();
 const marker=/(\benemy_packages\s*=\s*\{)([^{}]*)(\}\s*,\s*obstacles\s*=\s*\{)/g;
 const found=[...entry.matchAll(marker)];
 if(found.length!==1||!entry.includes('pairs(encounter_info.enemy_packages)')||!entry.includes('Engine.requires_character(package)'))throw Error('Unrecognized battle registration format.');
 if(aliases.includes('BlizzardMan')&&!entry.includes('[EZFX][BLIZZARD_MODIFIERS_FAILED]')){
  entry=entry.replace(/\r\n/g,'\n').replace("                    if enemy_info.name == \"BlizzardMan\" then\n                        character.blizzard_attack = tonumber(enemy_info.attack_multiplier) or 1\n                        character.blizzard_defense = tonumber(enemy_info.defense_multiplier) or 1\n                    end",'');
  const anchor="                    if effects_session then\n                        local applied, why = pcall(effects_session.enemy";
  if(entry.includes('character.blizzard_attack')||entry.split(anchor).length!==2)throw Error('Use the matching BlizzardMan server runtime.');
  entry=entry.replace(anchor,"                    -- Optional mod fields must never block HP, facing or sprite setup.\n                    if enemy_info.name == \"BlizzardMan\" then\n                        local attack = tonumber(enemy_info.attack_multiplier) or 1\n                        local defense = tonumber(enemy_info.defense_multiplier) or 1\n                        if attack ~= 1 or defense ~= 1 then\n                            local ok, why = pcall(function()\n                                if attack ~= 1 then character.blizzard_attack = attack end\n                                if defense ~= 1 then character.blizzard_defense = defense end\n                            end)\n                            if not ok then print('[EZFX][BLIZZARD_MODIFIERS_FAILED]', tostring(why)) end\n                        end\n                    end\n"+anchor);
 }
 if(aliases.includes('BlizzardMan')){
  // Imported runtimes may still short-circuit before component registration.
  entry=entry.replace(/^ *if alias == 'BlizzardMan' and character\.blizzard_frame_scaling then\r?\n *character\.blizzard_scale = scale\r?\n *print\(.*BLIZZARD_SCALE.*\)\r?\n *return\r?\n *end\r?\n/m,'');
  if(entry.includes('character.blizzard_frame_scaling'))throw Error('Unrecognized BlizzardMan scale override.');
  if(!entry.includes("if not native_frames and alias == 'BlizzardMan'")){
   const anchor=/^        local render_multiplier = 2\r?\n        local native_widths/m;
   if(!anchor.test(entry))throw Error('Use the matching shared scale monitor.');
   entry=entry.replace(anchor,`        -- Without server frame metadata, ignore the uncropped texture at spawn.
        if not native_frames and alias == 'BlizzardMan' then
            native_frames = {{144,100}}
        end
$&`);
  }
 }
 if(aliases.includes('BlizzardMan')&&!entry.includes('ensure_liberation_spawn')){
  const anchor='    local effect_names = {}';
  if(entry.split(anchor).length!==2)throw Error('Use the matching Liberation runtime.');
  entry=entry.replace(anchor,"    -- Liberation can put the player's territory in the center. The engine's\n    -- implicit column 2 start is then inside enemy territory.\n    if data.parser == \"liberation\" and data.terrain == \"surrounded\" then\n        local function cell(grid,x,y)\n            return tonumber(grid and grid[y] and grid[y][x]) or 0\n        end\n        local function ensure_liberation_spawn()\n            for y=1,3 do for x=1,6 do\n                if cell(data.player_positions,x,y)>0 then return end\n            end end\n            for _,y in ipairs({2,1,3}) do\n                for _,x in ipairs({3,4,2,5,1,6}) do\n                    local tile=cell(data.tiles,x,y)\n                    if cell(data.teams,x,y)==2 and tile~=3 and tile~=8\n                        and cell(data.positions,x,y)==0 and cell(data.obstacle_positions,x,y)==0 then\n                        data.player_positions={{0,0,0,0,0,0},{0,0,0,0,0,0},{0,0,0,0,0,0}}\n                        data.player_positions[y][x]=1\n                        print(\"[EZDBG][CLIENT][LIBERATION_SPAWN]\", x, y)\n                        return\n                    end\n                end\n            end\n        end\n        ensure_liberation_spawn()\n    end\n"+anchor);
 }
 const lines=aliases.map(name=>{
  if(!Object.hasOwn(catalog,name))throw Error('Unknown enemy '+name);
  const id=catalog[name];
  const current=found[0][2].match(new RegExp('(?:^|\\n)\\s*'+name+'\\s*=\\s*"([^"]+)"'));
  const legacy=name==='BlizzardMan'&&current&&current[1]==='com.visualencounters.char.BlizzardMan';
  if(current&&current[1]!==id&&!legacy)throw Error(name+' has a different package ID. Check the server catalog.');
  return '        '+name+'='+JSON.stringify(id)+',';
 });
 return entry.replace(marker,(_,open,body,close)=>open+'\n'+lines.join('\n')+'\n    '+close);
}
async function readZip(bytes,name){
 const zip=await root.JSZip.loadAsync(bytes,{checkCRC32:true});
 if(!zip.file('entry.lua'))throw Error(name+' has no entry.lua');
 return zip;
}
async function build({selection,assets,only=false,write,progress=()=>{},limitPreload=false,scaleHints=false}){
 const {aliases,files,areas,used}=selection;
 if(!aliases.length)throw Error('Add an encounter with an enemy before building.');
 const fromEditor=[];
 async function load(name){
  const entry=assets.files.get(dir+name);
  if(entry&&name===providers.BlizzardMan){
   const bytes=await entry.bytes();
   const zip=await readZip(bytes,name);
   const src=await zip.file('entry.lua')?.async('string');
   const required=['entry.lua','battle.png','battle.animation','fx.png','fx.animation'];
   if(src?.includes('com.visualencounters.char.BlizzardManBN5')&&
      required.every(file=>zip.file('BlizzardMan/'+file))){
    const body=await zip.file('BlizzardMan/entry.lua').async('string');
    if(!body.includes('blizzard_frame_scaling')&&body.includes('fx.png')&&body.includes('battle.png'))return bytes;
   }
   if(!src?.includes('com.visualencounters.char.BlizzardMan'))throw Error('Unrecognized BlizzardMan provider. Check the imported ZIP.');
  }else if(entry)return entry.bytes();
  fromEditor.push(name);
  return fallback(name);
 }
 progress('Checking shared runtime…');
 let core=await readZip(await load(master),master);
 let entry=await core.file('entry.lua').async('string');
 if(aliases.includes('Colonel')&&!core.file('Colonel/entry.lua')){
  // Restore the server snapshot's local character after an earlier slim build.
  const original=await readZip(await fallback(master),master);
  for(const [key,item] of Object.entries(original.files))if(key.startsWith('Colonel/')&&!item.dir)core.file(key,await item.async('uint8array'));
 }
 if(!aliases.includes('Colonel'))core.remove('Colonel');
 for(const module of ['core/battlefield','parsers/standard','parsers/endless_runner','parsers/random','parsers/liberation','parsers/registry','effects/manager','effects/registry','effects/universal-components','random_scenario']){
  if(!core.file(module+'.lua'))throw Error('Missing runtime module '+module+' in '+master);
 }
 if(!entry.includes('rw_battle_visuals')||!entry.includes('enemy_info.max_hp')||!entry.includes('enemy_info.scale')||!Object.keys(core.files).some(k=>k.startsWith('rw_visuals/')))throw Error('The selected server is missing the shared weather, HP or scale runtime.');
 core.file('entry.lua',rewrite(entry,aliases));
 // An older manifest may describe packages removed from this build. The
 // server derives the authoritative aliases and features from the Lua files.
 core.remove('encounter_manifest.json');
 const data=await core.generateAsync({type:'uint8array',compression:'DEFLATE',compressionOptions:{level:6}});
 if(only)return new Blob([data],{type:'application/zip'});
 const out=new root.JSZip();
 out.file(dir+master,data);
 for(const {name,lua} of write)out.file('encounters/'+name+'.lua',lua);
 for(let i=0;i<files.length;i+=4){
  progress('Checking mods · '+Math.min(i+4,files.length)+' / '+files.length);
  await Promise.all(files.slice(i,i+4).map(async name=>{
   const bytes=await load(name);
   await readZip(bytes,name);
   out.file(dir+name,bytes);
  }));
 }
 if(scaleHints&&assets.registry)out.file(registryPath,assets.registry);
 if(limitPreload&&assets.preload){
  out.file(preloadPath,assets.preload.replace(/(\binclude_standalone\s*=\s*)true\b/,'$1false').replace('area_only={["ezencounters-liberation-debuglib.zip"]=true}','area_only={}'));
 }
 const manifest={package:dir+master,areas:areas.map(d=>d.name),encounters:selection.battles,providers:files,editor_fallback:fromEditor.sort(),
  aliases:aliases.map(name=>({name,character:root.VisualEncountersBeta.catalog()[name],provider:providers[name]||'embedded',references:[...used.get(name)].sort()}))};
 out.file('Shared_Encounter_Report.json',JSON.stringify(manifest,null,2));
 out.file('INSTALL.md',[
  '# Shared encounter deployment','',
  'Back up the server and extract at its root. Leave every inner ZIP compressed. Restart after deploying.',
  'This build contains '+areas.length+' area tables, '+aliases.length+' registered enemies and '+files.length+' external providers.',
  'Keep the server scripts and weather system installed. Maps are separate. Export any changed TMX files from Project.',
  'Review Shared_Encounter_Report.json for references and provider files. Custom scripted fights outside the detected tables may need additional aliases.',
  scaleHints?'The included scale_registry.lua uses known body animations for ambiguous and helper-defined characters.':'The installed server frame registry is unchanged.',
  limitPreload?'The included preload_config.lua disables standalone join downloads. Other settings are retained.':'Existing preload settings still apply. Standalone preloading can include other ZIPs already on the server.',
  'Extraction does not delete old files. Move obsolete scoped encounter archives outside assets after checking references. Retain independently used mods.'
 ].join('\n'));
 progress('Packaging one shared battle ZIP and its providers…');
 return out.generateAsync({type:'blob',compression:'STORE'});
}
const stableFiles=new Map(Object.entries({"EXE4-038-BurnerMan1.zip": "EXE4-038-BurnerMan1.zip", "EXE6-001-Metall.zip": "EXE6-001-Metall.zip", "EXE6-045-ElementMan1.zip": "EXE6-045-ElementMan1.zip", "EXE6-051-GregarBeast1.zip": "EXE6-051-GregarBeast1.zip", "EXEPoN-014-Yura.zip": "EXEPoN-014-Yura.zip", "Shademan.zip": "Shademan.zip", "com_Dawn_BN3_Ratty.zip": "com_Dawn_BN3_Ratty.zip", "com_Dawn_DarkRock.zip": "com_Dawn_DarkRock.zip", "com_Dawn_DarkRockNM.zip": "com_Dawn_DarkRockNM.zip", "com_Dawn_Requested_Catack.zip": "com_Dawn_Requested_Catack.zip", "com_Dawn_Shademan.zip": "com_Dawn_Shademan.zip", "com_Dawn_Viruses_FighterPlane.zip": "com_Dawn_Viruses_FighterPlane.zip", "com_Dawn_mob_Spikey.zip": "com_Dawn_mob_Spikey.zip", "com_EXE3_Basher.zip": "com_EXE3_Basher.zip", "com_EXE3_Metrid.zip": "com_EXE3_Metrid.zip", "com_HNST_SGNL_DarkMech.zip": "com_HNST_SGNL_DarkMech.zip", "com_OFC_mob_EXE3_010_Rabiree.zip": "com_OFC_mob_EXE3_010_Rabiree.zip", "com_OFC_mob_EXE3_061_Proto.zip": "com_OFC_mob_EXE3_061_Proto.zip", "com_OFC_mob_EXE45_036_StarMan1.zip": "com_OFC_mob_EXE45_036_StarMan1.zip", "com_OFC_mob_EXE4_047_Forte1.zip": "com_OFC_mob_EXE4_047_Forte1.zip", "com_OFC_mob_EXE5_013_Zaemon.zip": "com_OFC_mob_EXE5_013_Zaemon.zip", "com_OFC_mob_EXE6_023_Gunner.zip": "com_OFC_mob_EXE6_023_Gunner.zip", "com_OFC_mob_EXEPoN_002_Cannodumb.zip": "com_OFC_mob_EXEPoN_002_Cannodumb.zip", "com_OFC_mob_EXEPoN_007_Kabutank.zip": "com_OFC_mob_EXEPoN_007_Kabutank.zip", "com_OFC_mob_EXEPoN_010_KillPlant.zip": "com_OFC_mob_EXEPoN_010_KillPlant.zip", "com_OFC_mob_EXEPoN_011_Dharma.zip": "com_OFC_mob_EXEPoN_011_Dharma.zip", "com_OFC_mob_EXEPoN_018_DreamMeraru.zip": "com_OFC_mob_EXEPoN_018_DreamMeraru.zip", "com_OFC_mob_EXEPoN_022_FireManV1.zip": "com_OFC_mob_EXEPoN_022_FireManV1.zip", "com_OFC_mob_EXEPoN_023_IceManV1.zip": "com_OFC_mob_EXEPoN_023_IceManV1.zip", "com_OFC_mob_EXEPoN_024_WoodManV1.zip": "com_OFC_mob_EXEPoN_024_WoodManV1.zip", "com_OFC_mob_EXEPoN_025_ShadowManV1.zip": "com_OFC_mob_EXEPoN_025_ShadowManV1.zip", "com_OFC_mob_EXEPoN_026_GutsManV1.zip": "com_OFC_mob_EXEPoN_026_GutsManV1.zip", "com_OFC_mob_EXEPoN_027_RollV1.zip": "com_OFC_mob_EXEPoN_027_RollV1.zip", "com_OFC_mob_EXEPoN_028_BluesV1.zip": "com_OFC_mob_EXEPoN_028_BluesV1.zip", "com_OctoChris_mob_Noir.zip": "com_OctoChris_mob_Noir.zip", "com_Thor_BlastMan_1.zip": "com_Thor_BlastMan_1.zip", "com_alrysc_enemy_ChefVirus.zip": "com_alrysc_enemy_ChefVirus.zip", "com_alrysc_enemy_HatMan.zip": "com_alrysc_enemy_HatMan.zip", "com_alrysc_enemy_Hecatia.zip": "com_alrysc_enemy_Hecatia.zip", "com_alrysc_enemy_JammingManV1.zip": "com_alrysc_enemy_JammingManV1.zip", "com_alrysc_enemy_Kogasa.zip": "com_alrysc_enemy_Kogasa.zip", "com_alrysc_enemy_RayCannon.zip": "com_alrysc_enemy_RayCannon.zip", "com_alrysc_enemy_VolcanoMan.zip": "com_alrysc_enemy_VolcanoMan.zip", "com_alrysc_enemy_Yuki.zip": "com_alrysc_enemy_Yuki.zip", "com_alrysc_enemy_Yumeko.zip": "com_alrysc_enemy_Yumeko.zip", "com_alrysc_enemy_juraigon.zip": "com_alrysc_enemy_juraigon.zip", "com_dawn_canosmart.zip": "com_dawn_canosmart.zip", "com_discord_Konstinople_7692_cactikil.zip": "com_discord_Konstinople_7692_cactikil.zip", "com_discord_Konstinople_7692_canodumb.zip": "com_discord_Konstinople_7692_canodumb.zip", "com_discord_Konstinople_7692_powie.zip": "com_discord_Konstinople_7692_powie.zip", "com_keristero_mob_BigBrute.zip": "com_keristero_mob_BigBrute.zip", "com_keristero_mob_Champy.zip": "com_keristero_mob_Champy.zip", "com_louise_AirManV1.zip": "com_louise_AirManV1.zip", "com_louise_Boomer.zip": "com_louise_Boomer.zip", "com_louise_Bugtank.zip": "com_louise_Bugtank.zip", "com_louise_CirKill.zip": "com_louise_CirKill.zip", "com_louise_CircusMan.zip": "com_louise_CircusMan.zip", "com_louise_Corn.zip": "com_louise_Corn.zip", "com_louise_Cutman.zip": "com_louise_Cutman.zip", "com_louise_Dominerd.zip": "com_louise_Dominerd.zip", "com_louise_Elemperor.zip": "com_louise_Elemperor.zip", "com_louise_Fishy.zip": "com_louise_Fishy.zip", "com_louise_Flashy.zip": "com_louise_Flashy.zip", "com_louise_HardHead.zip": "com_louise_HardHead.zip", "com_louise_HauntedCandle.zip": "com_louise_HauntedCandle.zip", "com_louise_HeelNavi.zip": "com_louise_HeelNavi.zip", "com_louise_KillerEye.zip": "com_louise_KillerEye.zip", "com_louise_Lark.zip": "com_louise_Lark.zip", "com_louise_OldStove.zip": "com_louise_OldStove.zip", "com_louise_Piranha.zip": "com_louise_Piranha.zip", "com_louise_Puffy.zip": "com_louise_Puffy.zip", "com_louise_Quickman.zip": "com_louise_Quickman.zip", "com_louise_Scutz.zip": "com_louise_Scutz.zip", "com_louise_Shrimpy.zip": "com_louise_Shrimpy.zip", "com_louise_Skarab.zip": "com_louise_Skarab.zip", "com_louise_Swordy.zip": "com_louise_Swordy.zip", "com_louise_Volcano.zip": "com_louise_Volcano.zip", "com_louise_Volgear.zip": "com_louise_Volgear.zip", "com_louise_WindBox.zip": "com_louise_WindBox.zip", "com_louise_Yort.zip": "com_louise_Yort.zip", "com_louise_exe2_MetFire.zip": "com_louise_exe2_MetFire.zip", "com_louise_mob_Volgear.zip": "com_louise_Volgear.zip", "encounter_realms_rey_navi_000_gobby.zip": "encounter_realms_rey_navi_000_gobby.zip", "encounter_realms_rey_virus_009_swordy.zip": "encounter_realms_rey_virus_009_swordy.zip"}));
function stableAsset(name){
 return stableFiles.has(name)?fallback(stableFiles.get(name)):null;
}
root.VEShared={stableAsset,plan,sources,route,rewrite,build,providers};
})(typeof window==='undefined'?globalThis:window);
