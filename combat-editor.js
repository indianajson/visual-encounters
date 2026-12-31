// Snapshot of the server's registered templates and combat_profiles.lua.
(function(){
'use strict';
const CATALOG=
{"base":{"AirMan":{"attack_damage":15,"effect_hold_seconds":0.38,"movement":{"mode":"reposition","tiles":1},"stages":[{"duration":0.12,"effect":"wind_burst","range":1,"shape_type":"line","state":"WIND_BURST"},{"duration":0.12,"effect":"wind_burst","range":2,"shape_type":"cone","state":"WIND_BURST"},{"duration":0.16,"effect":"wind_burst","range":3,"shape_type":"cone","state":"WIND_BURST"}],"telegraph":{"range":3,"shape_type":"cone"},"telegraph_seconds":0.6},"Cannodumb SP":{"attack_damage":44,"effect_hold_seconds":0.55,"movement":{"mode":"stationary","tiles":0},"name":"Cannodumb SP","stages":[{"duration":0.12,"effect":"cannon_burst","motion":"travel","range":4,"state":"CANNON_BURST"}],"telegraph":{"range":4,"shape_type":"line"},"telegraph_seconds":0.5},"Cannodumb V1":{"attack_damage":24,"effect_hold_seconds":0.55,"movement":{"mode":"stationary","tiles":0},"name":"Cannodumb V1","stages":[{"duration":0.12,"effect":"cannon_burst","motion":"travel","range":4,"state":"CANNON_BURST"}],"telegraph":{"range":4,"shape_type":"line"},"telegraph_seconds":0.8},"Cannodumb V2":{"attack_damage":30,"effect_hold_seconds":0.55,"movement":{"mode":"stationary","tiles":0},"name":"Cannodumb V2","stages":[{"duration":0.12,"effect":"cannon_burst","motion":"travel","range":4,"state":"CANNON_BURST"}],"telegraph":{"range":4,"shape_type":"line"},"telegraph_seconds":0.7},"Cannodumb V3":{"attack_damage":36,"effect_hold_seconds":0.55,"movement":{"mode":"stationary","tiles":0},"name":"Cannodumb V3","stages":[{"duration":0.12,"effect":"cannon_burst","motion":"travel","range":4,"state":"CANNON_BURST"}],"telegraph":{"range":4,"shape_type":"line"},"telegraph_seconds":0.6},"Generic cannon":{"attack_damage":24,"effect_hold_seconds":0.25,"movement":{"mode":"stationary","tiles":0},"stages":[{"duration":0.28,"effect":"cannon_burst","range":4,"shape_type":"line","state":"CANNON_BURST"}],"telegraph":{"range":4,"shape_type":"line"},"telegraph_seconds":0.8},"Generic shock":{"attack_damage":16,"effect_hold_seconds":0.25,"movement":{"mode":"approach","tiles":2},"stages":[{"duration":0.28,"effect":"shockwave","range":3,"shape_type":"line","state":"SHOCKWAVE"}],"telegraph":{"range":3,"shape_type":"line"},"telegraph_seconds":0.55},"Generic sword":{"attack_damage":22,"effect_hold_seconds":0.25,"movement":{"mode":"approach","tiles":2},"stages":[{"duration":0.28,"effect":"sword_arc","range":1,"shape_type":"arc","state":"SWORD_ARC"}],"telegraph":{"range":1,"shape_type":"arc"},"telegraph_seconds":0.45},"Generic water":{"attack_damage":14,"effect_hold_seconds":0.25,"movement":{"mode":"reposition","tiles":1},"stages":[{"duration":0.28,"effect":"arrow","range":4,"shape_type":"line","state":"ARROW"}],"telegraph":{"range":4,"shape_type":"line"},"telegraph_seconds":0.5},"Generic wind":{"attack_damage":15,"effect_hold_seconds":0.25,"movement":{"mode":"reposition","tiles":1},"stages":[{"duration":0.28,"effect":"wind_burst","range":3,"shape_type":"cone","state":"WIND_BURST"}],"telegraph":{"range":3,"shape_type":"cone"},"telegraph_seconds":0.6},"Generic wood":{"attack_damage":14,"effect_hold_seconds":0.25,"movement":{"mode":"stationary","tiles":0},"stages":[{"duration":0.28,"effect":"wood_tower","range":2,"shape_type":"line","state":"WOOD_TOWER"}],"telegraph":{"range":2,"shape_type":"line"},"telegraph_seconds":0.55},"KillFlower":{"attack_damage":16,"effect_hold_seconds":0.2,"movement":{"mode":"approach","tiles":1},"stages":[{"duration":0.31,"effect":"wide_shot","range":2,"shape_type":"arc","state":"WIDESHOT"}],"telegraph":{"range":2,"shape_type":"arc"},"telegraph_seconds":0.57},"KillWeed":{"attack_damage":14,"effect_hold_seconds":0.26,"movement":{"mode":"stationary","tiles":0},"stages":[{"duration":0.45,"effect":"wood_tower","range":2,"shape_type":"line","state":"WOOD_TOWER"}],"telegraph":{"range":2,"shape_type":"line"},"telegraph_seconds":0.55},"Piranha NM":{"attack_damage":38,"effect_hold_seconds":0.18,"movement":{"mode":"reposition","tiles":1},"name":"Piranha NM","stages":[{"duration":0.12,"effect":"arrow","impact_effect":"arrow_impact","impact_seconds":0.28,"motion":"travel","range":4,"state":"ARROW"}],"telegraph":{"range":4,"shape_type":"line"},"telegraph_seconds":0.32},"Piranha Rare1":{"attack_damage":22,"effect_hold_seconds":0.18,"movement":{"mode":"reposition","tiles":1},"name":"Piranha Rare1","stages":[{"duration":0.12,"effect":"arrow","impact_effect":"arrow_impact","impact_seconds":0.28,"motion":"travel","range":4,"state":"ARROW"}],"telegraph":{"range":4,"shape_type":"line"},"telegraph_seconds":0.42},"Piranha Rare2":{"attack_damage":32,"effect_hold_seconds":0.18,"movement":{"mode":"reposition","tiles":1},"name":"Piranha Rare2","stages":[{"duration":0.12,"effect":"arrow","impact_effect":"arrow_impact","impact_seconds":0.28,"motion":"travel","range":4,"state":"ARROW"}],"telegraph":{"range":4,"shape_type":"line"},"telegraph_seconds":0.38},"Piranha SP":{"attack_damage":28,"effect_hold_seconds":0.18,"movement":{"mode":"reposition","tiles":1},"name":"Piranha SP","stages":[{"duration":0.12,"effect":"arrow","impact_effect":"arrow_impact","impact_seconds":0.28,"motion":"travel","range":4,"state":"ARROW"}],"telegraph":{"range":4,"shape_type":"line"},"telegraph_seconds":0.38},"Piranha V1":{"attack_damage":14,"effect_hold_seconds":0.18,"movement":{"mode":"reposition","tiles":1},"name":"Piranha V1","stages":[{"duration":0.12,"effect":"arrow","impact_effect":"arrow_impact","impact_seconds":0.28,"motion":"travel","range":4,"state":"ARROW"}],"telegraph":{"range":4,"shape_type":"line"},"telegraph_seconds":0.5},"Piranha V2":{"attack_damage":18,"effect_hold_seconds":0.18,"movement":{"mode":"reposition","tiles":1},"name":"Piranha V2","stages":[{"duration":0.12,"effect":"arrow","impact_effect":"arrow_impact","impact_seconds":0.28,"motion":"travel","range":4,"state":"ARROW"}],"telegraph":{"range":4,"shape_type":"line"},"telegraph_seconds":0.46},"Piranha V3":{"attack_damage":22,"effect_hold_seconds":0.18,"movement":{"mode":"reposition","tiles":1},"name":"Piranha V3","stages":[{"duration":0.12,"effect":"arrow","impact_effect":"arrow_impact","impact_seconds":0.28,"motion":"travel","range":4,"state":"ARROW"}],"telegraph":{"range":4,"shape_type":"line"},"telegraph_seconds":0.42},"Quaker NM":{"attack_damage":40,"effect_hold_seconds":0.68,"movement":{"mode":"approach","tiles":2},"name":"Quaker NM","stages":[{"duration":0.14,"effect":"shockwave","motion":"travel","range":3,"state":"SHOCKWAVE"}],"telegraph":{"range":3,"shape_type":"line"},"telegraph_seconds":0.3},"Quaker SP":{"attack_damage":32,"effect_hold_seconds":0.68,"movement":{"mode":"approach","tiles":2},"name":"Quaker SP","stages":[{"duration":0.14,"effect":"shockwave","motion":"travel","range":3,"state":"SHOCKWAVE"}],"telegraph":{"range":3,"shape_type":"line"},"telegraph_seconds":0.4},"Quaker V1":{"attack_damage":16,"effect_hold_seconds":0.68,"movement":{"mode":"approach","tiles":2},"name":"Quaker V1","stages":[{"duration":0.14,"effect":"shockwave","motion":"travel","range":3,"state":"SHOCKWAVE"}],"telegraph":{"range":3,"shape_type":"line"},"telegraph_seconds":0.55},"Quaker V2":{"attack_damage":20,"effect_hold_seconds":0.68,"movement":{"mode":"approach","tiles":2},"name":"Quaker V2","stages":[{"duration":0.14,"effect":"shockwave","motion":"travel","range":3,"state":"SHOCKWAVE"}],"telegraph":{"range":3,"shape_type":"line"},"telegraph_seconds":0.5},"Quaker V3":{"attack_damage":26,"effect_hold_seconds":0.68,"movement":{"mode":"approach","tiles":2},"name":"Quaker V3","stages":[{"duration":0.14,"effect":"shockwave","motion":"travel","range":3,"state":"SHOCKWAVE"}],"telegraph":{"range":3,"shape_type":"line"},"telegraph_seconds":0.45},"Swordy":{"attack_damage":22,"effect_hold_seconds":0.22,"movement":{"mode":"approach","tiles":2},"stages":[{"duration":0.23,"effect":"sword_arc","shape_type":"arc","state":"SWORD_ARC"}],"telegraph":{"shape_type":"arc"},"telegraph_seconds":0.45},"Yurarion":{"attack_damage":17,"effect_hold_seconds":0.2,"movement":{"mode":"reposition","tiles":2},"stages":[{"duration":0.35,"effect":"thunder","motion":"travel","range":3,"state":"THUNDER"}],"telegraph":{"range":3,"shape_type":"line"},"telegraph_seconds":0.42},"Yurayura":{"attack_damage":13,"effect_hold_seconds":0.22,"movement":{"mode":"reposition","tiles":2},"stages":[{"duration":0.19,"effect":"wind_burst","range":2,"shape_type":"line","state":"WIND_BURST"},{"duration":0.27,"effect":"wind_burst","range":2,"shape_type":"cone","state":"WIND_BURST"}],"telegraph":{"range":2,"shape_type":"cone"},"telegraph_seconds":0.45}},"bots":{"AirMan":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"AirMan","hp":80,"profile":"AirMan","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"BigBrute":{"ai":"simple_charge","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/bigbrute.animation","battle":"BigBrute","hp":120,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/bigbrute.png"},"Bladia":{"ai":"bladia_strike","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/bladia.animation","battle":"Bladia","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/bladia.png"},"BlizzardMan":{"ai":"simple_charge","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/blizzardman.animation","battle":"BlizzardMan","hp":400,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/blizzardman.png"},"Cannodumb":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Cannodumb","hp":50,"profile":"Cannodumb V1","ranks":{"1":{"animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","hp":50,"profile":"Cannodumb V1","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png","tier":"V1"},"2":{"animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","hp":80,"profile":"Cannodumb V2","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png","tier":"V2"},"3":{"animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","hp":140,"profile":"Cannodumb V3","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png","tier":"V3"},"4":{"animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","hp":190,"profile":"Cannodumb SP","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png","tier":"SP"}},"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Alpha":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Alpha","hp":80,"profile":"Generic shock","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Bark":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Bark","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Basher":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Basher","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Beetank":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Beetank","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Bladia2":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Bladia2","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Bladia3":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Bladia3","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Bladia4":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Bladia4","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Bladia5":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Bladia5","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Bladia6":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Bladia6","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_BlastMan":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"BlastMan","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_BombCorn":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"BombCorn","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Boomer":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Boomer","hp":80,"profile":"Generic wind","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Bugtank":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Bugtank","hp":80,"profile":"Generic wood","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_BurnerMan":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"BurnerMan","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Cacter":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Cacter","hp":80,"profile":"Generic sword","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Cactikil":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Cactikil","hp":80,"profile":"Generic sword","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Cactroll":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Cactroll","hp":80,"profile":"Generic sword","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Canodumb":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Canodumb","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Canosmart":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Canosmart","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Catack":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Catack","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Champy":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Champy","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_ChefVirus":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"ChefVirus","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Chimpy":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Chimpy","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Chumpy":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Chumpy","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_CirCrush":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"CirCrush","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_CirKill":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"CirKill","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_CirSmash":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"CirSmash","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_CircusMan":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"CircusMan","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_ColdHead":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"ColdHead","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Cragger":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Cragger","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_CutMan":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"CutMan","hp":80,"profile":"Generic sword","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_DarkMech":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"DarkMech","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_DarkMega":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"DarkMega","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_DarkMegaNM":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"DarkMegaNM","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_DemonEye":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"DemonEye","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Dhardara":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Dhardara","hp":80,"profile":"Generic shock","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Dharga":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Dharga","hp":80,"profile":"Generic shock","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Dharma":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Dharma","hp":80,"profile":"Generic shock","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Dominerd":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Dominerd","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Doomer":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Doomer","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_DreamBolt":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"DreamBolt","hp":80,"profile":"Generic shock","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_DreamMeraru":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"DreamMeraru","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_DreamMoss":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"DreamMoss","hp":80,"profile":"Generic wood","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_DreamRapia":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"DreamRapia","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_DthFire":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"DthFire","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_ElementMan":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"ElementMan","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Elemperor":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Elemperor","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_FighterPlane":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"FighterPlane","hp":80,"profile":"Generic sword","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_FireManPoN":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"FireManPoN","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Fishy":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Fishy","hp":80,"profile":"Generic water","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Flashy":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Flashy","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Forte":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Forte","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_FulFire":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"FulFire","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_GigaCorn":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"GigaCorn","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Gloomer":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Gloomer","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Gobby":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Gobby","hp":80,"profile":"Generic water","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_GregarBeast":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"GregarBeast","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Gunner":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Gunner","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_GutsManPoN":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"GutsManPoN","hp":80,"profile":"Generic shock","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_HardHead":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"HardHead","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_HatMan":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"HatMan","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_HauntedCandle":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"HauntedCandle","hp":80,"profile":"Generic wind","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Hecatia":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Hecatia","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_HeelNavi":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"HeelNavi","hp":80,"profile":"Generic sword","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_HotHead":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"HotHead","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_IceManPoN":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"IceManPoN","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_JammingMan":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"JammingMan","hp":80,"profile":"Generic wind","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_JokerEye":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"JokerEye","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Juraigon":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Juraigon","hp":80,"profile":"Generic wood","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_KillPlant":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"KillPlant","hp":80,"profile":"Generic wood","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_KillerEye":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"KillerEye","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Kogasa":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Kogasa","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Lark":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Lark","hp":80,"profile":"Generic wind","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_MegaCorn":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"MegaCorn","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_MetFire":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"MetFire","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Metrid":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Metrid","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Noir":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Noir","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_OldBurner":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"OldBurner","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_OldHeater":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"OldHeater","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_OldStove":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"OldStove","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Powie":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Powie","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Powie3":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Powie3","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_ProtomanPoN":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"ProtomanPoN","hp":80,"profile":"Generic sword","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Puffy":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Puffy","hp":80,"profile":"Generic water","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_QuickMan":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"QuickMan","hp":80,"profile":"Generic sword","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Rabiree":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Rabiree","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_RareChampy":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"RareChampy","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Ratty":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Ratty","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_RayCannon":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"RayCannon","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Scuttle":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Scuttle","hp":80,"profile":"Generic sword","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Scuttler":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Scuttler","hp":80,"profile":"Generic sword","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Scuttlest":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Scuttlest","hp":80,"profile":"Generic sword","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Scuttzer":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Scuttzer","hp":80,"profile":"Generic sword","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Scutz":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Scutz","hp":80,"profile":"Generic sword","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_ShadowManPoN":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"ShadowManPoN","hp":80,"profile":"Generic sword","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Shrimpy":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Shrimpy","hp":80,"profile":"Generic water","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Skarab":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Skarab","hp":80,"profile":"Generic wood","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Skarry":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Skarry","hp":80,"profile":"Generic wood","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Skelly":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Skelly","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Sparky":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Sparky","hp":80,"profile":"Generic shock","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Spikey":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Spikey","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_StarMan":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"StarMan","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_SwapLight":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"SwapLight","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_SwordyEl":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"SwordyEl","hp":80,"profile":"Generic sword","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Tark":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Tark","hp":80,"profile":"Generic wood","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_VacuumFan":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"VacuumFan","hp":80,"profile":"Generic wind","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Volcano":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Volcano","hp":80,"profile":"Generic shock","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_VolcanoMan":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"VolcanoMan","hp":80,"profile":"Generic shock","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Volgear":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Volgear","hp":80,"profile":"Generic water","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_WindBox":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"WindBox","hp":80,"profile":"Generic wind","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_WoodmanPoN":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"WoodmanPoN","hp":80,"profile":"Generic wood","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Yort":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Yort","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Yuki":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Yuki","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Yumeko":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Yumeko","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Zomon":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Zomon","hp":80,"profile":"Generic cannon","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"KillFlower":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"KillFlower","hp":80,"profile":"KillFlower","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"KillWeed":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"KillWeed","hp":80,"profile":"KillWeed","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"Mettaur":{"ai":"shockwave_line","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/mettaur_ow.animation","battle":"Mettaur","hp":40,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/mettaur_ow.png"},"Piranha":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Piranha","hp":70,"profile":"Piranha V1","ranks":{"1":{"animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","hp":70,"profile":"Piranha V1","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png","tier":"V1"},"2":{"animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","hp":120,"profile":"Piranha V2","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png","tier":"V2"},"3":{"animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","hp":150,"profile":"Piranha V3","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png","tier":"V3"},"4":{"animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","hp":180,"profile":"Piranha SP","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png","tier":"SP"},"6":{"animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","hp":140,"profile":"Piranha Rare1","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png","tier":"Rare1"},"7":{"animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","hp":210,"profile":"Piranha Rare2","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png","tier":"Rare2"},"8":{"animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","hp":300,"profile":"Piranha NM","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png","tier":"NM"}},"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"Prog":{"ai":"ranged","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Prog","hp":40,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"Quaker":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Quaker","hp":80,"profile":"Quaker V1","ranks":{"1":{"animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","hp":80,"profile":"Quaker V1","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png","tier":"V1"},"2":{"animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","hp":110,"profile":"Quaker V2","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png","tier":"V2"},"3":{"animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","hp":200,"profile":"Quaker V3","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png","tier":"V3"},"4":{"animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","hp":230,"profile":"Quaker SP","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png","tier":"SP"},"8":{"animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","hp":450,"profile":"Quaker NM","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png","tier":"NM"}},"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"Roll":{"ai":"roll_heart_whip","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/roll_ow.animation","battle":"Roll","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/roll_ow.png"},"ShadeMan":{"ai":"shademan_ambush","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/shademan.animation","battle":"ShadeMan","hp":600,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/shademan.png"},"Swordy":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Swordy","hp":80,"profile":"Swordy","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"Yurarion":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Yurarion","hp":80,"profile":"Yurarion","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"Yurayura":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Yurayura","hp":80,"profile":"Yurayura","texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"}},"defaults":{"bladia_strike":"Target","roll_heart_whip":"Adjacent","shademan_ambush":"Ambush","shockwave_line":"Align","simple_charge":"Approach"},"effects":{"arrow":"ARROW","arrow_impact":"ARROW_IMPACT","cannon_burst":"CANNON_BURST","fireball":"FIREBALL","shockwave":"SHOCKWAVE","sword_arc":"SWORD_ARC","thunder":"THUNDER","vertical_lightning":"VERTICAL_LIGHTNING","whip":"WHIP","wide_shot":"WIDESHOT","wind_burst":"WIND_BURST","wood_tower":"WOOD_TOWER"},"enums":{"LiberationAIType":["Auto","simple_charge","ranged","shockwave_line","patterned_attack","roll_heart_whip","shademan_ambush","bladia_strike"],"LiberationAttackCycle":["First Valid","Cycle"],"LiberationAttackEffect":["Auto","arrow","arrow_impact","cannon_burst","fireball","shockwave","sword_arc","thunder","vertical_lightning","whip","wide_shot","wind_burst","wood_tower"],"LiberationAttackMotion":["Auto","Instant","Travel"],"LiberationAttackProfile":["AirMan","Cannodumb SP","Cannodumb V1","Cannodumb V2","Cannodumb V3","Generic cannon","Generic shock","Generic sword","Generic water","Generic wind","Generic wood","KillFlower","KillWeed","Piranha NM","Piranha Rare1","Piranha Rare2","Piranha SP","Piranha V1","Piranha V2","Piranha V3","Quaker NM","Quaker SP","Quaker V1","Quaker V2","Quaker V3","Swordy","Yurarion","Yurayura"],"LiberationAttackShape":["Auto","line","arc","cone","cross","diamond","single","square","ring","x","surround"],"LiberationFollowUp":["None","AirMan","Cannodumb SP","Cannodumb V1","Cannodumb V2","Cannodumb V3","Generic cannon","Generic shock","Generic sword","Generic water","Generic wind","Generic wood","KillFlower","KillWeed","Piranha NM","Piranha Rare1","Piranha Rare2","Piranha SP","Piranha V1","Piranha V2","Piranha V3","Quaker NM","Quaker SP","Quaker V1","Quaker V2","Quaker V3","Swordy","Yurarion","Yurayura"],"LiberationMovementMode":["Auto","stationary","approach","reposition"],"LiberationPositioning":["Auto","Profile","Stationary","Approach","Reposition","Align","Ambush","Adjacent","Target"],"LiberationRecovery":["Auto","Stay","Return"],"LiberationTargeting":["Auto","Nearest","Farthest","Lowest HP","Lowest HP Percent","Highest HP","Least Movement"],"LiberationWeather":["None","clear","clouds","fog","rain","snow","snow_grains","thunderstorm","hailstorm","hail","sandstorm","sunny"],"LiberationWeatherIntensity":["low","medium","high"],"LiberationWeatherTrigger":["Spawn","Attack"]}}
;
const {base,bots,enums,effects}=CATALOG;
Object.assign(enums,{
 LiberationEnemyCategory:['All','Dark Hole','Buffed Virus','Boss'],
 LiberationBattleScaleScope:['Auto','Matching','All'],
 LiberationEncounterMode:['Auto','Fixed','Pool','Category'],
 LiberationEncounterCategory:['Auto','encounters','special_encounters','bosses']
});
const enumFields={
 'Weather Condition':'Weather','Weather Intensity':'WeatherIntensity','Weather Trigger':'WeatherTrigger',
 'OW Positioning':'Positioning','OW Recovery':'Recovery','OW Follow Up':'FollowUp',
 'Category':'EnemyCategory','AI Type':'AIType','Attack Selection':'AttackCycle','OW Targeting':'Targeting',
 'OW Attack Shape':'AttackShape','OW Motion':'AttackMotion','Base Attack':'AttackProfile',
 'OW Effect':'AttackEffect','OW Movement Mode':'MovementMode','Battle Scale Scope':'BattleScaleScope',
 'Encounter Mode':'EncounterMode','Encounter Category':'EncounterCategory'
};
const slots=prefix=>Array.from({length:9},(_,i)=>prefix+' '+(i+1));
const attacks=slots('Attack'),timings=['OW Telegraph Seconds','OW Windup Seconds','OW Step Seconds'];
const kinds={bot:['Bot Config','Liberation Enemy Config'],attack:['Attack Config'],battle:['Encounter Config','Liberation Encounter Pool'],defaults:['Liberation Enemy Defaults'],panel:['Boss Dark Panel','Dark Hole','Dark Hole Buffed Virus']};
const names={bot:'Bots',attack:'Attacks',battle:'Encounter configs',panel:'Missions',defaults:'Defaults'};
const links={'Bot Config':'bot','OW Encounter Config':'battle','Liberation Encounter Config':'battle','Encounter Pool':'battle',...Object.fromEntries(attacks.map(k=>[k,'attack']))};
const bounds={'OW Detection Range':32,'OW Movement Tiles':3,'OW Attack Range':8,'OW Radius':3,'Battle Rank':8};
const integers=['Weather Turns','OW Detection Range','Max HP','Starting HP','Battle Rank','OW Attack Range','OW Radius','OW Attack Damage','OW Movement Tiles'];
const dataType=k=>links[k]?'object':integers.includes(k)?'int':/Seconds$|^Heal |Multiplier$| Scale$|^Weight /.test(k)?'float':'string';
const type=o=>o.getAttribute('class')||o.getAttribute('type');
const id=o=>Number(o.getAttribute('id'));
const title=o=>'#'+id(o)+' · '+(o.getAttribute('name')||type(o));
const props=o=>o.querySelector(':scope > properties');
const fields=o=>Array.from(props(o)?.children||[]);
const attr=(o,k)=>fields(o).find(v=>v.getAttribute('name')===k);
const get=(o,k)=>attr(o,k)?.getAttribute('value')??attr(o,k)?.textContent??'';
function set(o,k,v){
 let a=attr(o,k);
 if(v===''||v==null){a?.remove();return}
 const make=t=>o.ownerDocument.createElement(t);
 if(!props(o))o.prepend(make('properties'));
 if(!a){a=make('property');props(o).append(a);a.setAttribute('name',k)}
 a.textContent='';a.setAttribute('value',v);
 if(dataType(k)!=='string')a.setAttribute('type',dataType(k));
 if(enumFields[k])a.setAttribute('propertytype','Liberation'+enumFields[k]);
}
function values(o){
 return Object.fromEntries(fields(o).map(a=>{
  const k=a.getAttribute('name'),v=a.getAttribute('value')??a.textContent;
  return [k,['object','int','float'].includes(a.getAttribute('type'))?Number(v):v];
 }));
}
// Mirrors Profiles.build and the per-bot overrides in Config.apply.
function resolve(a,b={}){
 const key=a['Base Attack']||'Quaker V1';
 if(!Object.hasOwn(base,key))return null;
 const p=JSON.parse(JSON.stringify(base[key]));
 if(!p)return null;
 const positive=(k,d)=>+b[k]>0?+b[k]:+a[k]>0?+a[k]:d;
 p.name=a['Attack Name']||key;
 p.targeting=b['OW Targeting']&&b['OW Targeting']!=='Auto'?b['OW Targeting']:a['OW Targeting'];
 p.attack_damage=positive('OW Attack Damage',p.attack_damage);
 p.telegraph_seconds=positive(timings[0],p.telegraph_seconds);
 p.windup_seconds=positive(timings[1],p.windup_seconds);
 if(+a['OW Movement Tiles']>=0)p.movement.tiles=+a['OW Movement Tiles'];
 const ai=b['AI Type']&&b['AI Type']!=='Auto'?b['AI Type']:bots[b.Spawns]?.ai;
 const requested=a['OW Positioning']||'Auto',forced=b['OW Movement Mode']&&b['OW Movement Mode']!=='Auto';
 p.positioning=requested==='Auto'?(!forced&&CATALOG.defaults[ai]||'Profile'):requested;
 p.special=['Ambush','Adjacent'].includes(p.positioning);
 p.aim_target=p.special||p.positioning==='Target';
 p.detection=+a['OW Detection Range']||(p.special?10:p.aim_target?2:undefined);
 p.go_back=a['OW Recovery']==='Return'||(p.special&&(!a['OW Recovery']||a['OW Recovery']==='Auto'));
 if(p.aim_target&&(!p.targeting||p.targeting==='Auto'))p.targeting='Nearest';
 if(b['OW Movement Mode']&&b['OW Movement Mode']!=='Auto')p.movement.mode=b['OW Movement Mode'];
 if(+b['OW Movement Tiles']>=0)p.movement.tiles=+b['OW Movement Tiles'];
 if(!p.aim_target&&p.positioning!=='Profile')p.movement.mode=p.positioning.toLowerCase();
 const follow=base[a['OW Follow Up']];
 if(follow?.stages)for(const stage of follow.stages)p.stages.push({...stage,combo:true,damage:positive('OW Attack Damage',follow.attack_damage)});
 function geometry(s,d){
  const shape=d['OW Attack Shape'];
  if(shape&&shape!=='Auto'){delete s.shape;s.shape_type=shape}
  if(+d['OW Attack Range']>0)s.range=Math.min(8,Math.floor(+d['OW Attack Range']));
  if(+d['OW Radius']>0)s.radius=+d['OW Radius'];
 }
 geometry(p.telegraph,a);geometry(p.telegraph,b);
 p.stages.forEach((s,i)=>{
  if(s.combo){geometry(s,b);if(+b[timings[2]]>0)s.duration=+b[timings[2]];return}
  if(!i&&a['OW Motion']==='Travel'){s.motion='travel';s.range=s.range||+a['OW Attack Range']||1}
  if(a['OW Motion']==='Instant')delete s.motion;
  if(Object.hasOwn(effects,a['OW Effect'])){s.effect=a['OW Effect'];s.state=effects[s.effect]}
  geometry(s,a);
  geometry(s,b);s.duration=positive(timings[2],s.duration);
 });
 return p;
}
function mask(s){
 const r=Math.min(3,Math.max(1,s.radius||1)),n=Math.min(8,Math.max(1,s.range||1)),k=s.shape_type||'line';
 if(k==='single'||k==='arc')return [k==='arc'?[1,1,1]:[1]];
 if(k==='line'||k==='cone')return Array.from({length:n},(_,i)=>Array(k==='cone'?2*i+1:1).fill(1));
 return Array.from({length:r*2+1},(_,y)=>Array.from({length:r*2+1},(_,x)=>{
  const a=Math.abs(x-r),b=Math.abs(y-r);
  return +({square:true,cross:!a||!b,diamond:a+b<=r,ring:Math.max(a,b)===r,x:a===b,surround:a+b>0}[k]||false);
 }));
}
function element(tag,text,cls){
 const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e;
}
function button(label,fn,cls){const e=element('button',label,cls);e.type='button';e.onclick=fn;return e}
function parse(xml){
 if(/<!DOCTYPE/i.test(xml))throw Error('Use a TMX without a document type definition.');
 const doc=new DOMParser().parseFromString(xml,'application/xml');
 if(doc.querySelector('parsererror')||doc.documentElement.tagName!=='map')throw Error('Select an XML Tiled map (.tmx).');
 return doc;
}
const serialize=o=>new XMLSerializer().serializeToString(o);
function mount(nav,root,grid,encounters,areaEditor){
 let doc=parse('<map nextobjectid="1"><objectgroup id="1" name="Combat"/></map>'),file='',tab='project',selected={},dirty=false,records=[],byId;
 function index(){records=[...doc.querySelectorAll('objectgroup > object')];byId=new Map(records.map(o=>[id(o),o]))}
 index();
 const list=k=>records.filter(o=>kinds[k].includes(type(o)));
 const current=()=>byId.get(selected[tab])||list(tab)[0];
 const row=element('div',null,'cw-row'),status=element('span','','cw-status'),picker=element('input'),dev=element('input');
 const body=element('div',null,'cw-body'),side=element('aside'),form=element('section'),preview=element('aside');
 const find=element('input'),items=element('div',null,'cw-list');
 const label=element('label','Show developer information','cw-dev');
 dev.type='checkbox';dev.id='combat-dev';label.prepend(dev);
 const gridDev=document.getElementById('ve-show-values');
 dev.onchange=()=>{gridDev.checked=dev.checked;gridDev.dispatchEvent(new Event('change'));render()};
 picker.type='file';picker.accept='.zip';picker.id='cw-files';picker.hidden=true;
 const text=()=>file||'New combat project';
 function message(msg){sync();status.textContent=text()+(dirty?' • Unsaved':'')+(msg?' · '+msg:'')}
 function changed(){dirty=true;message();inspect()}
 function show(k,o){
  if(k!=='grid'&&orphan){orphan=null;areaEditor.bind(maps.get(activePath)?.lua||null)}
  tab=k;
  if(k==='grid'&&maps.get(activePath)?.problem&&!orphan){message('Unsupported Lua source. See Project notes.');tab='project';k='project'}
  if(k!=='grid'&&maps.size)choices();
  if(k==='grid')refreshAreaSelect();
  if(o)selected[k]=id(o);
  for(const b of nav.children){b.classList.toggle('active',b.dataset.tool===k);b.setAttribute('aria-pressed',b.dataset.tool===k)}
  refreshPackage();
  root.hidden=k==='grid';grid.hidden=k!=='grid';
  if(k!=='grid'){find.value='';dev.checked=gridDev.checked;render()}
 }
 for(const [k,label] of Object.entries({project:'Project',grid:'Encounters',...names,library:'Library'})){
  const node=button(label,()=>show(k));node.dataset.tool=k;nav.append(node);
 }
 function allocate(kind,source){
  const map=doc.documentElement;let group=list(kind)[0]?.parentElement||list('bot')[0]?.parentElement||doc.querySelector('objectgroup');
  if(!group){
   group=doc.createElement('objectgroup');
   const layer=Math.max(+map.getAttribute('nextlayerid')||1,...[...map.querySelectorAll('layer,group,imagelayer')].map(x=>id(x)+1));
   group.setAttribute('id',layer);group.setAttribute('name','Combat');map.setAttribute('nextlayerid',layer+1);map.append(group);
  }
  const num=Math.max(+map.getAttribute('nextobjectid')||1,...records.map(o=>id(o)+1));
  const o=source?source.cloneNode(true):doc.createElement('object');
  map.setAttribute('nextobjectid',num+1);
  o.setAttribute('id',num);o.setAttribute('name',source?(source.getAttribute('name')||type(source))+' copy':kinds[kind][0]+' '+num);
  if(!source){
   o.setAttribute('type',kinds[kind][0]);o.append(doc.createElement('point'));
   if(kind==='bot')set(o,'Spawns','Mettaur');
   if(kind==='attack')set(o,'Base Attack','Quaker V1');
  }
  o.setAttribute('x',16+(num%12)*16);o.setAttribute('y',-16*(1+Math.floor(list(kind).length/12)));
  group.append(o);records.push(o);byId.set(num,o);dirty=true;return o;
 }
 function make(kind,source){
  try{show(kind,allocate(kind,source));message()}catch(e){message(e.message)}
 }
 function incoming(o){
  return [...new Set([...doc.querySelectorAll('property[type="object"][value="'+id(o)+'"]')].map(a=>a.parentElement.parentElement).filter(x=>x.tagName==='object'))];
 }
 function remove(o){
  const uses=Array.from(doc.querySelectorAll('property[type="object"]')).filter(a=>+a.getAttribute('value')===id(o));
  if(uses.length)return message('Remove '+uses.length+' object links before deleting.');
  if(!confirm('Delete '+title(o)+'?'))return;
  o.remove();index();delete selected[tab];dirty=true;message();render();
 }
 function download(name,data){
  const a=element('a');a.download=name;a.href=URL.createObjectURL(new Blob([data],{type:'application/octet-stream'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
 }
 const seq=window.OWSequences;
 function readSeq(o){if(!o||!get(o,'OW Sequence'))return null;try{const q=JSON.parse(get(o,'OW Sequence'));if(q?.v===1&&Array.isArray(q.phases)&&q.phases.length&&q.phases.length<=8&&q.phases.every(p=>Array.isArray(p?.cells)&&p.cells.length<=16&&p.cells.every(c=>Array.isArray(c)&&c.length===2&&c.every(n=>Number.isInteger(n)&&Math.abs(n)<=8))))return q;return null}catch{return null}}
 function newSeq(name){
  const a=allocate('attack');a.setAttribute('name',name);set(a,'Attack Name',name);
  set(a,'OW Sequence',JSON.stringify(seq.presets[name]));return a;
 }
 function addSet(bot,name){
  if(attacks.some(k=>+get(bot,k))&&!confirm('Replace linked slots? The old attack objects will stay on the map.'))return;
  for(const k of attacks)set(bot,k,'');
  seq.sets[name].forEach((v,i)=>set(bot,attacks[i],id(newSeq(v))));
  set(bot,'Attack Selection','First Valid');changed();render();
 }
 function choicesFor(parent,options,text,run){
  const bar=element('div',null,'cw-fields'),sel=element('select');
  sel.setAttribute('aria-label',text);
  for(const name of Object.keys(options))sel.add(new Option(name,name));
  bar.append(sel,button(text,()=>run(sel.value),'cw-primary'));parent.append(bar)
 }
 function validate(records){
   const byId=new Map(records.map(o=>[id(o),o]));
   for(const o of records.filter(x=>Object.values(kinds).flat().includes(type(x)))){
    const v=values(o);
    for(const k of ['Weather Condition','Weather Intensity','Weather Trigger']){
     if(v[k]&&!enums['Liberation'+enumFields[k]].includes(v[k]))throw Error(title(o)+' has an invalid '+k);
    }
    if(v['Weather Condition']&&v['Weather Condition']!=='None'&&v['Weather Turns']!=null&&(!Number.isSafeInteger(+v['Weather Turns'])||+v['Weather Turns']<1))throw Error(title(o)+' needs at least one whole weather turn.');
    if(v['OW Sequence']){try{seq.validate(JSON.parse(v['OW Sequence']),effects)}catch(err){throw Error(title(o)+' · '+err.message)}}
    if(+v['Starting HP']>+v['Max HP']&&+v['Max HP']>0)throw Error(title(o)+' exceeds maximum HP.');
    for(const [key,target] of Object.entries(links)){
     if(!+v[key])continue;
     const ref=byId.get(+v[key]);
     if(!ref||(!kinds[target].includes(type(ref))&&!(key==='Liberation Encounter Config'&&type(ref)==='Dark Hole Encounter List')))throw Error(title(o)+' has an invalid '+key+' link.');
    }
    if(bots[v.Spawns]?.ranks&&+v['Battle Rank']&&!bots[v.Spawns].ranks[v['Battle Rank']])throw Error(title(o)+' needs a supported '+v.Spawns+' rank.');
    if(type(o)==='Attack Config')for(const k of ['OW Effect','OW Targeting','OW Attack Shape','OW Motion']){
     if(v[k]&&!enums['Liberation'+enumFields[k]].includes(v[k]))throw Error(title(o)+' has an invalid '+k);
    }
    if(v['Encounter Mode']==='Fixed'&&!String(v['Encounter Name']||'').trim())throw Error(title(o)+' needs an encounter name.');
    if(type(o)==='Attack Config'&&!Object.hasOwn(base,v['Base Attack']||'Quaker V1'))throw Error(title(o)+' needs a valid Base Attack.');
   }
 }
 function save(){
  try{
   validate(records);
   if(file)download(file,xmlText(doc));
   else download('CombatProject.json',JSON.stringify({format:'ve-combat-1',xml:serialize(doc)},null,2));
   remember();dirty=false;choices();message(file?'TMX exported':'Project saved. Import the saved configs into a server area.');
  }catch(e){message(e.message)}
 }
 // The project file describes the schema. The browser grants access to map
 // bytes separately through a directory, archive or explicit file selection.
 let project=null,maps=new Map(),drafts=new Map(),activePath='',busy=false,notes=[],orphan=null;
 const hasLua=m=>m.lua.source!==undefined;
 const tableCount=d=>['encounters','special_encounters','bosses'].reduce((n,k)=>n+d.data[k].length,0);
 const directory=element('input'),bar=element('div',null,'cw-project'),summary=element('span'),selector=element('select'),search=element('input'),filter=element('select');
 directory.type='file';directory.webkitdirectory=true;directory.multiple=true;directory.hidden=true;directory.id='cw-folder';
 selector.id='cw-map';selector.setAttribute('aria-label','Active TMX area');
 search.type='search';search.placeholder='Find a TMX area';search.id='cw-search';
 filter.setAttribute('aria-label','Filter areas');
 for(const t of ['All maps','With encounters','Without encounters','Combat maps','Edited maps'])filter.add(new Option(t,t));
 const archive=button('Export changes',()=>exportMaps(false),'cw-primary');
 const complete=button('Export maps + Lua',()=>exportMaps(true));
 bar.append(summary,search,filter,selector,archive,complete);
 const unsaved=()=>{areaEditor.sync();return dirty||[...maps.values()].some(m=>m.dirty)||[...drafts.values()].some(d=>d.dirty)};
 function remember(){
  areaEditor.sync();
  const m=maps.get(activePath);
  if(m){
   Object.assign(m,{doc,selected,dirty,edited:m.edited||dirty,count:records.length});
   if(dirty)m.combat=records.some(o=>Object.values(kinds).some(k=>k.includes(type(o))));
  }
 }
 function sync(){
  remember();
  const edited=[...maps.values()].filter(m=>m.edited).length+[...drafts.values()].filter(d=>d.edited).length;
  const tables=[...drafts.values()].filter(d=>d.source!==undefined).length;
  summary.textContent=(project?project.name+' · '+project.types.length+' types':'Map workspace')+' · '+maps.size+' maps · '+tables+' Lua tables · '+edited+' edited';
  archive.disabled=!edited;complete.disabled=!maps.size;
  for(const control of [search,filter,selector])control.disabled=!maps.size;
  if(activePath&&selector.selectedOptions[0]?.value===activePath)selector.selectedOptions[0].textContent=mapLabel(maps.get(activePath));
 }
 function mapLabel(m){return (m.dirty||m.lua.dirty?'● ':m.edited||m.lua.edited?'✓ ':'')+m.path+(hasLua(m)?' · Lua':'')}
 function matching(){
  const term=search.value.trim().toLowerCase();
  return [...maps.values()].filter(m=>m.path.toLowerCase().includes(term)&&
   (filter.value==='All maps'||(filter.value==='With encounters'?hasLua(m):filter.value==='Without encounters'?!hasLua(m):filter.value==='Combat maps'?m.combat:m.edited||m.lua.edited)));
 }
 function choices(){
  sync();selector.replaceChildren();
  const rows=matching();
  selector.add(new Option(rows.length?'Select area ('+rows.length+')':'No matching areas',''));
  for(const m of rows)selector.add(new Option(mapLabel(m),m.path));
  selector.value=rows.some(m=>m.path===activePath)?activePath:'';
  if(tab==='project')overview();
 }
 function activate(path){
  if(!maps.has(path))return;
  remember();activePath=path;
  const m=maps.get(path);
  orphan=null;areaEditor.bind(m.lua);
  doc=m.doc;file=path.split('/').pop();dirty=m.dirty;selected=m.selected;
  index();find.value='';selector.value=path;message();if(tab==='grid')refreshAreaSelect();else render();
 }
 search.oninput=filter.onchange=choices;
 selector.onchange=()=>activate(selector.value);
 const areaSelect=element('select');
 areaSelect.id='cw-area-script';
 const source=document.getElementById('ve-project-source');
 const sourceLabel=element('label','Server area');
 sourceLabel.append(areaSelect);source.before(sourceLabel);
 function refreshAreaSelect(){
  sourceLabel.hidden=!maps.size;
  if(!maps.size)return;
  areaEditor.sync();
  areaSelect.replaceChildren();
  for(const d of [...drafts.values()].sort((a,b)=>a.name.localeCompare(b.name,undefined,{numeric:true}))){
   const suffix=d.error?' (unsupported)':!d.map?' (Lua only)':d.source===undefined&&!d.edited?' (new)':'';
   const option=new Option((d.dirty?'● ':'')+d.name+suffix,d.name);
   option.disabled=!!d.error;
   areaSelect.add(option);
  }
  areaSelect.value=(orphan||maps.get(activePath).lua).name;
 }
 areaSelect.onchange=()=>{
  const d=drafts.get(areaSelect.value);
  if(!d||d.error)return;
  if(d.map){filter.selectedIndex=0;search.value='';choices();activate(d.map)}
  else{orphan=d;areaEditor.bind(d);refreshAreaSelect()}
 };
 // A shared package belongs to the entire workspace. The area search and
 // current category never filter the dependency list.
 let assets=null,useScripts=true,limitPreload=true,problems=[];
 const shared=window.VEShared;
 const panel=element('section',null,'cw-package'),summaryLine=element('strong'),details=element('details'),report=element('div',null,'cw-report');
 const bundle=button('Download shared bundle',()=>publish(false),'cw-primary');
 const bare=button('ezencounters.zip only',()=>publish(true));
 const include=element('input'),limit=element('input'),scaleHints=element('input');
 scaleHints.type='checkbox';scaleHints.checked=true;
 const scaleLabel=element('label','Include sprite scale fixes','cw-dev');
 scaleLabel.prepend(scaleHints);scaleHints.onchange=()=>refreshPackage();
 include.type=limit.type='checkbox';
 const includeLabel=element('label','Include detected NPC and tournament battles','cw-dev');
 const limitLabel=element('label','Preload registered providers only','cw-dev');
 includeLabel.prepend(include);limitLabel.prepend(limit);
 const toolbar=element('div',null,'cw-row'),output=element('p');
 output.setAttribute('role','status');
 const query=element('input');query.type='search';query.placeholder='Find an enemy, area or ZIP';
 details.append(element('summary','Review enemy registrations and required mods'),query,report);
 toolbar.append(bundle,bare,includeLabel,limitLabel,scaleLabel);
 panel.append(element('h3','Shared battle package · all areas'),summaryLine,toolbar,output,details);
 panel.hidden=true;
 const roster=()=>{
  if(problems.length)throw Error('Resolve the following import errors before packaging: '+problems.join(' / '));
  return shared.plan(drafts.values(),useScripts?assets.scripted:new Map());
 };
 function refreshPackage(){
  panel.hidden=tab!=='project'||!maps.size;
  if(panel.hidden)return;
  include.checked=useScripts;limit.checked=limitPreload;
  includeLabel.hidden=!assets.scripted.size;
  scaleLabel.hidden=!assets.registry;
  limitLabel.hidden=!/\binclude_standalone\s*=\s*true\b/.test(assets.preload||'');
  try{
   const p=roster();
   summaryLine.textContent=p.areas.length+' area tables · '+p.battles+' battles · '+p.aliases.length+' enemies · '+p.files.length+' mod ZIPs';
   bundle.disabled=bare.disabled=busy||!p.aliases.length;
   output.textContent='The bundle includes all area Lua files, one ezencounters.zip and the required mods. Maps stay separate.'+
     (limitLabel.hidden||!limitPreload?'':' The bundle also sets include_standalone to false in preload_config.lua.')+(scaleHints.checked&&assets.registry?' Includes updated scale_registry.lua.':'');
   query.oninput=()=>{
    report.replaceChildren();
    const term=query.value.trim().toLowerCase();
    for(const alias of p.aliases){
     const sources=[...p.used.get(alias)],mod=shared.providers[alias]||'Embedded in ezencounters.zip';
     if(![alias,mod,...sources].join(' ').toLowerCase().includes(term))continue;
     const line=element('details');
     line.append(element('summary',alias+' · '+mod+' · '+sources.length+' references'),element('pre',sources.sort().join('\n')));
     report.append(line);
    }
   };
   details.ontoggle=()=>{if(details.open)query.oninput()};
   if(details.open)query.oninput();
  }catch(e){summaryLine.textContent='Bundle unavailable';output.textContent=e.message;bundle.disabled=bare.disabled=true;report.replaceChildren();details.ontoggle=null}
 }
 include.onchange=()=>{useScripts=include.checked;refreshPackage()};
 limit.onchange=()=>{limitPreload=limit.checked;refreshPackage()};
 async function publish(only){
  if(busy)return;
  busy=true;
  bundle.disabled=bare.disabled=include.disabled=scaleHints.disabled=limit.disabled=true;
  try{
   remember();
   const selection=roster();
   const write=selection.areas.map(d=>({name:d.name,lua:shared.route(d,d.edited?areaEditor.write(d):d.source)}));
   const result=await shared.build({selection,assets,only,write,limitPreload:limitPreload&&!limitLabel.hidden,scaleHints:scaleHints.checked&&!!assets.registry,
    progress:text=>output.textContent=text});
   download(only?'ezencounters.zip':'Shared_Encounters.zip',result);
   output.textContent=only?'Shared battle ZIP exported. Install its provider ZIPs separately.':'Shared bundle ready. Review Shared_Encounter_Report.json for the exact enemy list.';
  }catch(e){output.textContent='Build stopped · '+e.message}
  finally{busy=false;bundle.disabled=bare.disabled=include.disabled=scaleHints.disabled=limit.disabled=false}
 }
 document.getElementById('ve-dropin').addEventListener('click',event=>{
  if(!maps.size)return;
  event.stopImmediatePropagation();show('project');panel.scrollIntoView({block:'nearest'});bundle.focus();
 },true);
 function roomEditor(m){
  const objects=a=>[...a.doc.querySelectorAll('objectgroup > object')];
  const configs=a=>objects(a).some(o=>type(o)==='Liberation Config');
  if(!configs(m))return;
  const key='Liberation Areas',roomNames=a=>get(a.doc.documentElement,key).split(/[,;\n]/).map(n=>n.trim()).filter(Boolean);
  const all=[...maps.values()],byName=new Map(all.map(a=>[a.name,a]));
  const ids=new Set(roomNames(m));
  const resolve=n=>byName.get(n)||all.find(a=>get(a.doc.documentElement,'Name')===n);
  const box=element('div',null,'cw-rooms');
  form.append(box);
  const roots=all.filter(a=>a!==m&&roomNames(a).some(n=>resolve(n)===m));
  const only=element('input'),lab=element('label','Room only · hide from mission selector');
  only.type='checkbox';only.checked=['1','true'].includes(get(m.doc.documentElement,'Liberation Room Only'));
  only.onchange=()=>{
   set(m.doc.documentElement,'Liberation Room Only',only.checked?'true':'');
   if(only.checked)attr(m.doc.documentElement,'Liberation Room Only').setAttribute('type','bool');
   touch(m);choices();message('Mission availability updated')
  };
  lab.prepend(only);box.append(lab);
  if(only.checked&&ids.size)box.append(element('p','Room only prevents this map from starting a mission.','cw-warn'));
  box.append(element('h3','Linked Liberation areas'));
  for(const a of roots)box.append(button('Open entrance · '+a.name,()=>activate(a.path),'cw-link'));
  const panel=element('details');panel.open=!!ids.size;
  const heading=element('summary',ids.size? (1+ids.size)+' areas · Co-op':'Set up a multi-area mission');
  panel.append(heading,element('p','Start here and include every room the party can visit. Use existing Custom, Interact or Radius Warps, or add a two-way radius link below. Export changes saves both maps.'));
  box.append(panel);
  function touch(a){
   a.edited=a.dirty=true;a.count=objects(a).length;
   if(a===m){dirty=true;index()}
  }
  function commit(){
   set(m.doc.documentElement,key,[...ids].join(', '));touch(m);choices();message('Mission links updated')
  }
  const group=element('div',null,'cw-fields');panel.append(group);
  for(const a of all.filter(a=>a!==m&&configs(a))){
   const lab=element('label'),cb=element('input');cb.type='checkbox';
   cb.checked=[...ids].some(n=>resolve(n)===a);
   cb.onchange=()=>{for(const n of ids)if(resolve(n)===a)ids.delete(n);if(cb.checked)ids.add(a.name);commit()};
   lab.append(cb,document.createTextNode(a.name));group.append(lab)
  }
  const team=[m];
  for(const n of ids){
   const a=resolve(n);
   if(!a||!configs(a))panel.append(button('Remove invalid area · '+n,()=>{ids.delete(n);commit()},'cw-warn'));
   else if(!team.includes(a))team.push(a)
  }
  if(team.length<2)return;
  const graph=new Map(team.map(a=>[a,new Set()]));
  const warnings=[];
  for(const a of team){
   for(const o of objects(a)){
    const k=type(o);if(!['Radius Warp','Custom Warp','Interact Warp'].includes(k)||['true','1'].includes(get(o,'Dont Teleport')))continue;
    const dest=get(o,'Target Area'),b=resolve(dest),ref=get(o,'Target Object');
    const landing=b&&objects(b).find(t=>id(t)===+ref);
    const row=element('div',null,'cw-row');
    const desc=a.name+' #'+id(o)+' → '+dest+' #'+ref;
    row.append(element('small',k+' · '+desc));panel.append(row);
    if(!team.includes(b)||!landing||k==='Radius Warp'&&!(+get(o,'Activation Radius')>0))warnings.push('Check destination, landing or radius · '+desc);
    else graph.get(a).add(b);
    if(landing&&a!==b&&team.includes(b)&&k==='Radius Warp'&&type(landing)===k&&o.getAttribute('name')==='Mission portal'&&landing.getAttribute('name')==='Mission portal'&&resolve(get(landing,'Target Area'))===a&&+get(landing,'Target Object')===id(o)&&team.indexOf(a)<team.indexOf(b)){
     row.append(button('Remove pair',()=>{if(!confirm('Remove both mission portals?'))return;o.remove();landing.remove();touch(a);touch(b);commit()}))
    }
   }
  }
  const seen=new Set([m]);for(const a of seen)for(const b of graph.get(a))seen.add(b);
  for(const a of team)if(!seen.has(a))warnings.push('Unreachable from entrance · '+a.name);
  for(const w of warnings)panel.append(element('p',w,'cw-warn'));
  if(!warnings.length)panel.append(element('p','All rooms reachable from '+m.name));
  panel.append(element('h3','Two-way radius link'),element('p','Enter zero-based floor tile coordinates on layer 0. Choose open tiles away from spawn points. Each portal lands at the other center. Step outside to rearm.'));
  const fields=element('div',null,'cw-fields');panel.append(fields);
  function input(title,control){const l=element('label',title);l.append(control);fields.append(l);return control}
  function number(title,v){const n=input(title,element('input'));n.type='number';n.min=0;n.value=v;return n}
  function end(title,i){
   const list=input(title,element('select'));
   for(const a of team)list.add(new Option(a.name,a.name));
   list.selectedIndex=i;
   const x=number(title+' X',''),y=number(title+' Y','');
   return ()=>{
    const a=byName.get(list.value),doc=a.doc,r=doc.documentElement;
    const w=+r.getAttribute('width'),h=+r.getAttribute('height'),u=+r.getAttribute('tileheight');
    const xx=x.valueAsNumber,yy=y.valueAsNumber;
    if(!Number.isInteger(xx)||!Number.isInteger(yy)||xx<0||yy<0||xx>=w||yy>=h||!u)throw Error('Choose valid '+title+' coordinates.');
    const layer=doc.querySelector('layer'),data=layer?.querySelector('data');
    if(data?.getAttribute('encoding')==='csv'&&!+data.textContent.trim().split(',')[yy*w+xx])throw Error(title+' has no floor.');
    const group=[...r.children].find(o=>o.localName==='objectgroup'&&o.previousElementSibling===layer);
    if(!group)throw Error('Place an object layer immediately after the first tile layer in '+a.name+'.');
    const num=Math.max(1,+r.getAttribute('nextobjectid')||1,...objects(a).map(o=>id(o)+1));
    return {a,doc,r,group,num,x:(xx+.5)*u,y:(yy+.5)*u}
   }
  }
  const from=end('From',0),to=end('To',1),radius=number('Radius (tiles)',.65);radius.step=.05;
  const msg=element('p','','cw-warn');
  panel.append(button('Add portal pair',()=>{
   try{
    const a=from(),b=to();
    if(a.a===b.a||!(radius.valueAsNumber>0))throw Error('Choose different rooms and a positive radius.');
    for(const [src,dst] of [[a,b],[b,a]]){
     const o=src.doc.createElement('object');
     for(const [k,v] of Object.entries({id:src.num,name:'Mission portal',type:'Radius Warp',x:src.x,y:src.y}))o.setAttribute(k,v);
     o.append(src.doc.createElement('point'));set(o,'Target Area',dst.a.name);set(o,'Target Object',String(dst.num));
     set(o,'Activation Radius',radius.value);attr(o,'Activation Radius').setAttribute('type','float');
     src.group.append(o);src.r.setAttribute('nextobjectid',src.num+1);touch(src.a)
    }
    commit()
   }catch(e){msg.textContent=e.message}
  },'cw-primary'),msg)
 }
 function overview(){
  refreshPackage();
  side.replaceChildren();form.replaceChildren();preview.replaceChildren();
  const matches=matching();
  side.append(element('h2','Areas · '+matches.length));
  const scroller=element('div',null,'cw-list');side.append(scroller);
  for(const m of matches){
   const node=button(mapLabel(m),()=>activate(m.path),activePath===m.path?'cw-selected':'');
   node.append(element('small',m.count+' objects · '+tableCount(m.lua)+' encounters'+(m.combat?' · Combat':'')));scroller.append(node);
  }
  const extras=[...drafts.values()].filter(d=>!d.map);
  if(extras.length){
   side.insertBefore(element('h3','Lua without a map'),scroller);
   for(const d of extras)side.insertBefore(button((d.dirty?'● ':'')+d.name+'.lua',()=>{orphan=d;areaEditor.bind(d);show('grid')},'cw-link'),scroller);
   side.insertBefore(element('h3','Server maps'),scroller);
  }
  if(!matches.length)side.append(element('p',maps.size?'Try another filter.':'No map files loaded.'));
  const rootMap=doc.documentElement;
  form.append(element('h2',file||'Open a server workspace'));
  if(file){
   const stats=element('p',rootMap.getAttribute('width')+' × '+rootMap.getAttribute('height')+' tiles · '+rootMap.getAttribute('orientation')+' · '+doc.querySelectorAll('layer').length+' tile layers · '+records.length+' objects');
   const m=maps.get(activePath),d=m.lua;
   form.append(stats,element('h3','encounters/'+m.name+'.lua'));
   if(m.problem)form.append(element('p','Cannot edit this script · '+m.problem,'cw-warn'));
   else{
    form.append(element('p',hasLua(m)||d.edited?d.data.encounters.length+' regular · '+d.data.special_encounters.length+' special · '+d.data.bosses.length+' bosses':'No matching script. Add a battle to create one.'),
       button(hasLua(m)||d.edited?'Edit encounters':'Create encounters',()=>show('grid'),'cw-primary'));
   }
   roomEditor(m);
   form.append(element('h3','Mission objects'));
   const actions=element('div',null,'cw-fields');
   for(const [k,v] of Object.entries(names))actions.append(button(v+' · '+list(k).length,()=>show(k)));
   form.append(actions,element('h3','Object layers'));
   for(const group of doc.querySelectorAll('objectgroup')){
    const counts=new Map();
    for(const o of group.querySelectorAll(':scope > object')){
     const t=type(o)||'Untyped';counts.set(t,(counts.get(t)||0)+1);
    }
    form.append(element('strong',group.getAttribute('name')||'Unnamed layer'),element('p',[...counts].map(([k,n])=>k+' × '+n).join(' · ')||'Empty'));
   }
  }else{
   form.append(element('p','Choose the server root or its ZIP. The editor finds areas/*.tmx, encounters/*.lua and Tiled property types automatically.'));
   form.append(element('p','Select a map to load its matching encounter table. Changes stay in memory as you switch areas.'));
  }
  preview.append(element('h2',project?.name||'Tiled project'));
  if(project){
   preview.append(element('p','Folders · '+(project.folders.join(', ')||'None specified')),element('h3','Property types · '+project.types.length));
   const types=element('select');types.setAttribute('aria-label','Tiled property type');
   const info=element('pre');
   for(const [i,t] of project.types.entries())types.add(new Option(t.name+' · '+t.type,i));
   types.onchange=()=>{const t=project.types[+types.value];info.textContent=dev.checked?JSON.stringify(t,null,2):t?.members?.map(m=>m.name+' · '+(m.propertyType||m.type)).join('\n')||t?.values?.join('\n')||'No members'};
   if(types.length){types.value=String(Math.max(0,project.types.findIndex(t=>t.name==='Bot Config')));types.onchange();preview.append(types,info)}
  }else preview.append(element('p','The server’s .tiled-project is optional. If present, the editor reads its classes and enums automatically.'));
  preview.append(element('p','Changes stay in this tab when switching maps. Export before closing. Export changes includes edited maps and encounter scripts at their server paths.'));
  if(notes.length)preview.append(element('pre',notes.join('\n'),'cw-warn'));
 }
 function readProject(name,raw){
  const p=JSON.parse(raw.replace(/^\uFEFF/,''));
  if(!p||(!Array.isArray(p.folders)&&!Array.isArray(p.propertyTypes)))throw Error('Invalid Tiled project.');
  return {name,folders:(p.folders||[]).filter(s=>typeof s==='string'),types:(p.propertyTypes||[]).filter(t=>typeof t?.name==='string').sort((a,b)=>a.name.localeCompare(b.name))};
 }
 function info(path,xml){
  const doc=parse(xml),objects=[...doc.querySelectorAll('objectgroup > object')],ids=objects.map(id);
  if(ids.some(n=>!Number.isSafeInteger(n)||n<1)||new Set(ids).size!==ids.length)throw Error('Invalid or duplicate object IDs');
  return {path,doc,original:xml,count:ids.length,combat:objects.some(o=>Object.values(kinds).some(types=>types.includes(type(o)))),dirty:false,edited:false,selected:{}};
 }
 async function loadFiles(files,folder=false){
  if(busy||!files.length)return;
  busy=true;
  const issues=[];
  try{
   const entries=[];
   function add(path,read,bytes){
    path=path.replaceAll('\\','/').replace(/^(\.\/)+/,'');
    if(!/\.(tmx|tiled-project|lua|zip)$/i.test(path)||/(^|\/)__MACOSX\/|(^|\/)\._/.test(path))return;
    if(/^(\/|[a-z]:)|(^|\/)\.\.(\/|$)/i.test(path))throw Error('Unsafe project path.');
    entries.push({path,read,bytes});
   }
   if(folder){
    for(const f of files)add(f.webkitRelativePath.replace(/^[^/]+\//,''),()=>f.text(),async()=>new Uint8Array(await f.arrayBuffer()));
   }else{
    const f=files[0];
    if(!/\.zip$/i.test(f.name))throw Error('Select a server ZIP.');
    message('Reading '+f.name+'…');
    const z=await window.JSZip.loadAsync(f);
    for(const e of Object.values(z.files))if(!e.dir)add(e.name,()=>e.async('string'),()=>e.async('uint8array'));
   }
   const prefixes=new Set(entries.map(e=>e.path.match(/^(.*?)(?:areas\/[^]*\.tmx)$/i)?.[1]).filter(p=>p!==undefined&&(!p||p.endsWith('/'))));
   const prefix=prefixes.has('')?'':prefixes.size===1&&!folder?[...prefixes][0]:null;
   if(prefix===null)throw Error('Choose the server root containing areas/ and encounters/.');
   const local=entries.filter(e=>e.path.startsWith(prefix)).map(e=>({...e,path:e.path.slice(prefix.length)}));
   const nextAssets=await shared.sources(local);
   const projects=local.filter(e=>/\.tiled-project$/i.test(e.path)).sort((a,b)=>a.path.split('/').length-b.path.split('/').length||a.path.localeCompare(b.path));
   let nextProject=null;
   if(projects.length){
    try{nextProject=readProject(projects[0].path,await projects[0].read())}catch(err){issues.push(projects[0].path+' · '+err.message)}
    if(projects.length>1)issues.push('Using '+projects[0].path+' from this server.');
   }
   const areas=local.filter(e=>/^areas\/.+\.tmx$/i.test(e.path));
   const filesLua=local.filter(e=>/^encounters\/[^/]+\.lua$/.test(e.path)&&e.path!=='encounters/rewards.lua');
   const incoming=new Map(),scripts=new Map(),areaNames=new Set();
   for(const [i,e] of areas.entries()){
    if(i%10===0){message('Reading maps '+(i+1)+' / '+areas.length);await new Promise(r=>setTimeout(r,0))}
    const name=e.path.split('/').pop().slice(0,-4);
    if(areaNames.has(name))throw Error('Duplicate server area ID '+name);
    try{
     const m=info(e.path,await e.read());
     m.name=name;incoming.set(e.path,m);areaNames.add(name);
    }catch(err){issues.push(e.path+' · '+err.message)}
   }
   if(!incoming.size)throw Error(issues[0]||'No valid server maps found.');
   message('Parsing encounter tables…');
   const mapsByName=new Map([...incoming.values()].map(m=>[m.name,m]));
   for(const e of filesLua){
    const name=e.path.slice(11,-4),m=mapsByName.get(name);
    try{
     const source=await e.read();
     const d=areaEditor.create(name,source,m?.combat);
     scripts.set(name,d);
    }catch(err){
     issues.push(e.path+' · '+err.message);
     if(m)m.problem=err.message;
    }
   }
   for(const m of incoming.values()){
    m.lua=scripts.get(m.name)||areaEditor.create(m.name,undefined,m.combat);
    m.lua.error=m.problem;
    m.lua.map=m.path;
    scripts.set(m.name,m.lua);
   }
   if(!filesLua.length)issues.push('No root encounters/*.lua tables found. Maps start with empty encounter drafts.');
   if(nav.hidden)throw Error('Return to Beta and reopen the server to finish loading.');
   if(unsaved()&&!confirm('Replace this server workspace and discard unsaved edits? Export first to keep them.'))return;
   maps=new Map([...incoming].sort(([a],[b])=>a.localeCompare(b,undefined,{numeric:true})));
   assets=nextAssets;useScripts=true;limitPreload=true;
   problems=issues.filter(x=>x.startsWith('encounters/'));
   document.getElementById('ve-dropin').textContent='Shared package · all areas';
   drafts=scripts;project=nextProject;notes=issues;activePath='';orphan=null;
   search.value='';filter.selectedIndex=0;
   const start=[...maps.values()].find(m=>m.combat&&hasLua(m))||[...maps.values()].find(hasLua)||maps.values().next().value;
   tab='project';activate(start.path);show('project');choices();message(issues.length?issues.length+' import notes • see Project':'Server loaded');
  }catch(e){message(e.message)}finally{busy=false;refreshPackage()}
 }
 directory.onchange=()=>{const files=[...directory.files];directory.value='';loadFiles(files,true)};
 const xmlText=d=>'<?xml version="1.0" encoding="UTF-8"?>\n'+serialize(d).replace(/^<\?xml\s[^?]*\?>\s*/,'');
 async function exportMaps(all){
  if(busy)return;
  remember();
  const rows=[...maps.values()].filter(m=>all||m.edited);
  const tables=[...drafts.values()].filter(d=>!d.error&&(d.edited||(all&&d.source!==undefined)));
  if(!rows.length&&!tables.length)return message('No edited files.');
  busy=true;let path='';
  try{
   const zip=new window.JSZip(),snapshots=[];
   for(const m of rows){
    path=m.path;
    if(m.edited)validate([...m.doc.querySelectorAll('objectgroup > object')]);
    const xml=m.edited?xmlText(m.doc):m.original;
    zip.file(path,xml);snapshots.push([m,xml]);
   }
   const saved=[];
   for(const d of tables){
    path='encounters/'+d.name+'.lua';
    const lua=shared.route(d,d.edited?areaEditor.write(d):d.source);
    zip.file(path,lua);saved.push([d,d.signature]);
   }
   message('Packing '+rows.length+' maps and '+tables.length+' scripts…');
   const blob=await zip.generateAsync({type:'blob',compression:'DEFLATE'});
   download(all?'Server_Maps_Encounters.zip':'Server_Changes.zip',blob);
   areaEditor.sync();
   for(const [d,sig] of saved)if(d.signature===sig){d.saved=sig;d.dirty=false}
   for(const [m,xml] of snapshots)if(m.dirty&&xmlText(m.doc)===xml){m.dirty=false;if(m.path===activePath)dirty=false}
   choices();message('Exported '+rows.length+' maps and '+tables.length+' scripts');
  }catch(e){message(path+' · '+e.message)}finally{busy=false}
 }
 picker.onchange=()=>{const files=[...picker.files];picker.value='';loadFiles(files)};
 const configInput=element('input');configInput.type='file';configInput.accept='.json';configInput.hidden=true;
 configInput.onchange=async()=>{
  const f=configInput.files[0];configInput.value='';if(!f)return;
  try{
    const input=JSON.parse(await f.text());
    if(input?.format!=='ve-combat-1')throw Error('Select a saved CombatProject.json config set.');
    const src=parse(input.xml),dest=doc;
    const source=[...src.querySelectorAll('objectgroup > object')];
    if(source.some(o=>!['Bot Config','Attack Config','Encounter Config','Liberation Enemy Defaults'].includes(type(o))))throw Error('Only combat config points can be added.');
    const importedIds=new Set(source.map(id));
    if(source.some(o=>fields(o).some(a=>a.getAttribute('type')==='object'&&+a.getAttribute('value')&&!importedIds.has(+a.getAttribute('value')))))throw Error('The project contains missing object links.');
    doc=dest;index();const remap=new Map(),added=[];
    for(const o of source){
     const k=Object.keys(kinds).find(k=>kinds[k].includes(type(o)));
     const copy=allocate(k,doc.importNode(o,true));copy.setAttribute('name',o.getAttribute('name')||type(o));
     remap.set(id(o),id(copy));added.push(copy);selected[k]=id(copy);
    }
    for(const o of added)for(const a of fields(o))if(a.getAttribute('type')==='object'&&remap.has(+a.getAttribute('value')))a.setAttribute('value',remap.get(+a.getAttribute('value')));
    find.value='';choices();message('Configs added with new object IDs');render();
  }catch(e){message(e.message)}
 };
 const saveButton=button('Save project',save,'cw-primary');
 row.append(button('Open server folder',()=>directory.click(),'cw-primary'),directory,button('Open server ZIP',()=>picker.click()),picker,saveButton,
    button('Import combat configs',()=>configInput.click()),configInput,button('New draft',()=>{
  if(unsaved()&&!confirm('Discard unsaved changes?'))return;
  document.getElementById('ve-dropin').textContent='Download area ZIP';
  assets=null;problems=[];areaEditor.bind(null);drafts.clear();orphan=null;maps.clear();project=null;activePath='';notes=[];search.value='';filter.selectedIndex=0;selector.replaceChildren();
  doc=parse('<map nextobjectid="1"><objectgroup id="1" name="Combat"/></map>');file='';selected={};dirty=false;index();show('bot');message()
 }),status,label);
 find.placeholder='Filter by name, template or ID';find.oninput=drawList;
 side.append(find,items);body.append(side,form,preview);root.append(row,bar,panel,body);message();
 function drawList(){
  const q=find.value.toLowerCase(),all=list(tab),active=current();
  items.replaceChildren();
  for(const o of all){
   const detail=readSeq(o)?seq.summary(readSeq(o)):get(o,'Spawns')||get(o,'Base Attack')||get(o,'Encounter Name')||type(o);
   if(!(title(o)+' '+detail).toLowerCase().includes(q))continue;
   const b=button(title(o),()=>{selected[tab]=id(o);render()},o===active?'cw-selected':'');
   b.append(element('small',detail));items.append(b);
  }
  if(!items.childElementCount)items.append(element('p',all.length?'No matching objects.':'No objects yet.'));
 }
 const nativeNames={shademan_ambush:'ShadeMan · warp, strike and return',roll_heart_whip:'Roll · whip, ally heal and return',bladia_strike:'Bladia · targeted strike',simple_charge:'Charge · approach and attack',shockwave_line:'Mettaur · align and launch',ranged:'Template fallback'};
 const recipes=[
  ['Ambush slash','Swordy','Ambush','AirMan'],['Targeted strike','Swordy','Target',null,'single'],
  ['Aligned shockwave','Quaker V1','Align'],['Stationary cannon','Cannodumb V1','Stationary'],
  ['Warp and sweep','Swordy','Adjacent'],['Approach and slash','Swordy','Approach']
 ];
 function addPreset(name,key,mode,follow,shape){
  const a=allocate('attack');a.setAttribute('name',name);
  for(const [k,v] of Object.entries({'Attack Name':name,'Base Attack':key,'OW Positioning':mode||'Profile','OW Follow Up':follow,'OW Attack Shape':shape}))set(a,k,v);
  if(mode==='Align')set(a,'OW Movement Tiles',2);
  show('attack',a);message('Added to this map. Link it from Bots.');
 }
 function library(){
  side.replaceChildren(find,items);form.replaceChildren();preview.replaceChildren();
  form.append(element('h2','Attack library'),element('p','Choose a starting point. Each copy belongs to the current map.'));
  const cards=element('div',null,'cw-cards');form.append(cards);
  const choose=()=>{
   cards.replaceChildren();items.replaceChildren();
   const q=find.value.trim().toLowerCase();
   for(const [name,qv] of Object.entries(seq.presets)){
    const info=seq.summary(qv);
    if(!(name+' '+info).toLowerCase().includes(q))continue;
    const card=button(name,()=>{show('attack',newSeq(name));message('Link from Bots')});card.append(element('small',info));cards.append(card)
   }
   for(const [name,key,mode,follow,shape] of [...recipes,...Object.keys(base).map(k=>[k,k,'Profile'])]){
    const p=base[key],detail=[mode==='Profile'?p.movement.mode:mode,key,follow?'then '+follow:'',p.attack_damage+' damage'].filter(Boolean).join(' · ');
    if(!(name+' '+detail+' '+p.stages.map(s=>s.effect).join(' ')).toLowerCase().includes(q))continue;
    const card=button(name,()=>addPreset(name,key,mode,follow,shape));card.append(element('small',detail));cards.append(card);
   }
   if(!cards.children.length)cards.append(element('p','No matching attacks.'));
   items.append(element('h3','Native bots'));
   for(const [name,b] of Object.entries(bots)){
    if(!nativeNames[b.ai]||!(name+' '+nativeNames[b.ai]).toLowerCase().includes(q))continue;
    const row=button(name,()=>{const bot=allocate('bot');bot.setAttribute('name',name);set(bot,'Spawns',name);show('bot',bot);message()});
    row.append(element('small',nativeNames[b.ai]));items.append(row);
   }
  };
  find.oninput=choose;choose();
  preview.append(element('h3','How to use presets'),element('p','Choose an attack, adjust its settings, then assign it to a slot in Bots.'),element('h3','Native bots'),element('p','Choose a bot on the left to keep its original scripted turn. Leave slots empty for special actions like Roll’s healing.'),element('h3','Ambush slash'),element('p','Warp beside a target, slash, fan out with wind, then return. Clear Follow-up to use the slash alone.'),element('small','New profiles and movement controls require the matching combat server patch.'));
 }
 function render(){
  saveButton.textContent=file?'Download TMX':'Save project';
  saveButton.hidden=tab==='project'&&!file&&!records.length;
  if(tab==='project'){overview();return}
  if(tab==='library'){library();return}
  find.oninput=drawList;
  if(find.parentNode!==side)side.replaceChildren(find,items);
  drawList();form.replaceChildren();preview.replaceChildren();
  const o=current(),head=element('div',null,'cw-row');
  head.append(element('h2',names[tab]+' · '+list(tab).length));
  if(tab!=='panel')head.append(button('New '+({bot:'bot',attack:'attack',battle:'config',defaults:'default'}[tab]),()=>make(tab),'cw-primary'));
  if(o&&tab!=='panel')head.append(button('Duplicate',()=>make(tab,o)),button('Delete',()=>remove(o)));
  form.append(head);
  if(!o){
   form.append(element('p',tab==='panel'?'Open a server folder to link existing bosses, Dark Holes and buffed viruses.':'Open a server or create a new config. Draft configs can be added to a map later.'));
   preview.append(element('h3','Mission workflow'),element('p','Build attacks, assign them to bots, then connect bots and encounter configs to placed panels. Download the updated map to keep your changes.'));return;
  }
  const group=(name,keys)=>{
   form.append(element('h3',name));const g=element('div',null,'cw-fields');form.append(g);
   for(const key of keys){
    const raw=key==='Object name'?o.getAttribute('name')||'':get(o,key);
    const target=links[key],kind=dataType(key),tag=enumFields[key];
    let options=target?list(target).filter(x=>x!==o).map(x=>[String(id(x)),title(x)]):null;
    if(key==='Liberation Encounter Config')for(const r of records.filter(x=>type(x)==='Dark Hole Encounter List'))options.push([String(id(r)),title(r)]);
    if(tag)options=enums['Liberation'+tag].map(v=>[v,v]);
    if(key==='Battle Rank'&&bots[get(o,'Spawns')]?.ranks){
     options=Object.entries(bots[get(o,'Spawns')].ranks).map(([i,r])=>[i,r.tier+' · '+r.hp+' HP']);
    }
    if(key==='Spawns')options=Object.keys(bots).sort().map(v=>[v,v]);
    const friendly={'OW Positioning':'Positioning','OW Recovery':'After attack','OW Follow Up':'Follow-up','OW Movement Tiles':'Movement tiles','OW Detection Range':'Detection range','OW Attack Range':'Strike length','OW Radius':'Shape radius','OW Motion':'Delivery','OW Effect':'Visual effect','OW Targeting':'Target choice','OW Attack Shape':'Shape','OW Attack Damage':'Damage','AI Type':'Native behavior'};
   const label=element('label',dev.checked?key:friendly[key]||key),input=element(options?'select':'input');
    input.dataset.field=key;
    if(options){
     input.add(new Option(target?'Unlinked':'Inherit',''));
     if(raw&&!options.some(([v])=>v===raw))input.add(new Option('Current · '+raw,raw));
     for(const [v,t] of options)input.add(new Option(t,v));
    }else if(kind!=='string'){
     input.type='number';input.min=/^Heal |^OW Movement Tiles$/.test(key)?-1:0;
     input.step=kind==='int'?1:'any';input.placeholder='Inherit';
     if(bounds[key])input.max=bounds[key];
     if(key==='Weather Turns'){input.min=1;input.placeholder='1'}
    }else if(key==='Encounter Name'||/^Name \d/.test(key)){
     input.setAttribute('list','cw-encounters');
    }
    input.value=raw;
    const commit=()=>{
     if(!input.checkValidity()){input.reportValidity();input.value=get(o,key);message('Check '+key+' limits.');return}
     if(key==='Object name')o.setAttribute('name',input.value);
     else {
      set(o,key,input.value);
      if(key==='Spawns'&&bots[input.value]?.ranks){
       const rank=+get(o,'Battle Rank');
       if(rank&&!bots[input.value].ranks[rank])set(o,'Battle Rank','1');
      }
     }
     changed();drawList();
     if(target||['Weather Condition','Battle Rank','Encounter Mode','Spawns','OW Positioning','AI Type','Base Attack'].includes(key))render();
    };
    input.onchange=commit;
    if(!options)input.oninput=()=>{if(input.checkValidity()){if(key==='Object name')o.setAttribute('name',input.value);else set(o,key,input.value);changed()}};
    label.append(input);
    if(target&&byId.has(+raw)&&kinds[target].includes(type(byId.get(+raw))))label.append(button('Edit linked object →',e=>{e.preventDefault();show(target,byId.get(+raw))},'cw-link'));
    g.append(label);
   }
  };
  if(tab!=='panel')group('Tiled point',['Object name']);
  if(tab==='bot'){
   group('Overworld bot',['Spawns','AI Type','Max HP','Starting HP','Heal Percent Per Turn','Heal Flat Per Turn']);
   form.append(element('h3','Turn behavior'),element('p','A linked action replaces the native turn, including special heals. First Valid tries rules from top to bottom. Cycle starts after the last success.'));
   choicesFor(form,seq.sets,'Apply behavior',name=>addSet(o,name));
   const linked=attacks.filter(k=>+get(o,k));
   const planned=linked.map(k=>readSeq(byId.get(+get(o,k))));
   for(const [i,k] of linked.entries()){
    const ref=byId.get(+get(o,k));if(!ref)continue;
    const row=element('div',null,'cw-row');
    row.append(button((i+1)+' · '+title(ref),()=>show('attack',ref),'cw-link'));
    if(i)row.append(button('↑ Earlier',()=>{const key=linked[i-1],old=get(o,key);set(o,key,get(o,k));set(o,k,old);changed();render()}));
    form.append(row);if(planned[i])form.append(element('small',seq.summary(planned[i])));
   }
   for(const a of planned.filter(Boolean)){
    if(a.kind==='command'&&!planned.some(b=>b?.kind==='spawn'&&b.slot===a.slot&&b.control==='manual'))
     form.append(element('p','No owner-ordered entity linked in slot '+a.slot+'.','cw-warn'));
    if(a.kind==='spawn'&&a.control==='manual'&&!planned.some(b=>b?.kind==='command'&&b.slot===a.slot))
     form.append(element('p','Slot '+a.slot+' needs a Command entity action.','cw-warn'));
   }
   group('Attack order',['Attack Selection',...(!linked.length||planned.includes(null)||dev.checked?['OW Targeting']:[])]);
   form.append(element('p','Empty slots keep the native turn. Linked attacks use the selected positioning and strike. Auto inherits compatible movement, including ShadeMan’s ambush.'));
   if(attacks.some(k=>+get(o,k)))form.append(button('Restore native turn',()=>{
    if(!confirm('Unlink all attacks from this bot? Attack definitions stay on the map.'))return;
    for(const k of attacks)set(o,k,'');changed();render();
   }));
   if(+get(o,'OW Attack Damage')>0){
    form.append(element('p','Base profiles and zero-damage phases inherit '+get(o,'OW Attack Damage')+' damage.','cw-warn'),button('Use individual attack damage',()=>{set(o,'OW Attack Damage','');changed();render()}));
   }
   const free=attacks.find(k=>!+get(o,k));
   if(free)form.append(button('Create and link '+free,()=>{const a=allocate('attack');set(o,free,id(a));show('attack',a);message()}));
   group('Attack slots',attacks.filter(k=>dev.checked||get(o,k)>0||k===free));
   const condition=get(o,'Weather Condition');
   const weatherFields=['Weather Condition'];
   if(condition&&condition!=='None'){
    weatherFields.push('Weather Trigger','Weather Turns');
    if(['rain','snow'].includes(condition))weatherFields.push('Weather Intensity');
   }
   group('Room weather',weatherFields);
   if(weatherFields.length>1)form.append(element('p','Spawn applies weather when this bot appears. Attack refreshes it on each attack. Each player phase uses one turn. The latest cast replaces earlier weather in this room.'));
   const advanced=element('details');advanced.open=dev.checked;
   advanced.append(element('summary','Shared overrides and battle settings'));
   form.append(advanced);
   if(bots[get(o,'Spawns')]?.ranks || linked.length || dev.checked){
    group('Attacker animation',['OW Windup State','OW Windup Seconds','OW Hold State','OW Hold Seconds']);
    form.append(element('p','Enter state prefixes such as ATTACK and HOLD. The bot adds its aim direction. Hold loops during the attack, then waits the extra hold seconds. Leave blank for template defaults.'));
   }
   group('Movement and overrides',['OW Movement Mode','OW Movement Tiles','OW Attack Shape','OW Attack Range','OW Attack Damage','OW Scale','OW Damage Multiplier','OW Defense Multiplier',timings[0],timings[2]]);
   form.append(element('p','Movement uses warp. Zero movement tiles holds position. Zero healing disables healing.'));
   group('Battle settings',['Battle Rank','Battle Scale','Battle Scale Scope','Battle Attack Multiplier','Battle Defense Multiplier','Battle Effects']);
   const fx=element('div',null,'cw-row');
   for(const name of window.VisualEncountersBeta.effects.filter(n=>/^(ALL|ENEMY)_/.test(n))){
    const active=()=>get(o,'Battle Effects').split(/[,;\n]/).map(x=>x.trim()).filter(Boolean);
    fx.append(button(name,()=>{const v=new Set(active());if(v.has(name))v.delete(name);else v.add(name);set(o,'Battle Effects',[...v].join(', '));changed();render()},active().includes(name)?'cw-primary':''));
   }
   form.append(fx,element('p','Ranks 1–8 map to native 0–7. Battle multipliers depend on character support.'));
   while(advanced.nextSibling)advanced.append(advanced.nextSibling);
  }else if(tab==='attack'){
   if(get(o,'OW Sequence')){
    const q=readSeq(o);
    const reset=()=>{if(confirm('Remove this sequence and restore the base attack?')){set(o,'OW Sequence','');changed();render()}};
    group('Sequence',['Attack Name']);
    choicesFor(form,seq.presets,'Replace sequence',name=>{
     if(!confirm('Replace this sequence for every linked bot?'))return;
     set(o,'OW Sequence',JSON.stringify(seq.presets[name]));set(o,'Attack Name',name);o.setAttribute('name',name);changed();render()
    });
    if(!q||q.v!==1||!Array.isArray(q.phases)||!q.phases.length){form.append(element('p','Cannot edit this sequence.','cw-warn'),button('Restore base',reset));return}
    seq.edit({form,preview,q,doc,shapes:list('attack').flatMap(a=>(readSeq(a)?.phases||[]).map((p,i)=>({label:title(a)+' · '+(i+1),cells:p.cells}))),save:value=>{set(o,'OW Sequence',JSON.stringify(value));dirty=true;message();drawList()},dev:dev.checked,effects,uses:incoming(o).length,onClose:reset});return
   }
   choicesFor(form,seq.presets,'Use sequence',name=>{
    set(o,'OW Sequence',JSON.stringify(seq.presets[name]));set(o,'Attack Name',name);o.setAttribute('name',name);changed();render()
   });
   form.append(element('small','Switch to an editable sequence for paths, summons and multi-phase attacks. The original base profile is retained.'));
   form.append(button('Browse attack library',()=>show('library'),'cw-link'));
   group('1 · Choose a strike',['Attack Name','Base Attack','OW Attack Damage','OW Targeting']);
   group('2 · Position the bot',['OW Positioning','OW Detection Range','OW Movement Tiles','OW Recovery']);
   const mode=get(o,'OW Positioning');
   form.append(element('p',({Ambush:'Warp above or left of the target, then return. Default detection is 10 tiles.',Adjacent:'Try all four adjacent tiles, then return. Default detection is 10 tiles.',Target:'Stay in place. Start the strike on the target tile within two tiles by default.',Align:'Find an aligned firing position within movement range.',Profile:'Use the base attack’s movement unless the bot overrides it.'})[mode]||'Auto inherits bot positioning. Movement tiles apply to approach, align and reposition. Detection uses the larger axis distance.'));
   group('3 · Shape and delivery',['OW Attack Shape','OW Attack Range','OW Radius','OW Motion','OW Effect']);
   group('4 · Finish the attack',['OW Follow Up']);
   form.append(element('p','A follow-up plays its strike stages from the same position and facing. It can hit a second time.'));
   group('Timing in seconds',timings);
   form.append(element('p','Range supports 1–8 tiles and radius supports 1–3. Blank or zero uses the base profile. Travel moves the first stage one tile at a time.'));
  }else if(tab==='battle'){
   const dl=element('datalist');dl.id='cw-encounters';
   for(const n of encounters())dl.append(new Option(n,n));form.append(dl);
   group('Battle routing',['Encounter Mode','Encounter Category','Encounter Name','Base Area']);
   if(get(o,'Encounter Mode')==='Pool'||type(o)==='Liberation Encounter Pool'||slots('Name').some(k=>get(o,k))){
    group('Weighted encounter pool',['Encounter Pool',...slots('Name').flatMap((k,i)=>[k,'Weight '+(i+1)])]);
    form.append(element('p','Leave Encounter Pool unlinked to use this config’s numbered entries. Use positive weights.'));
   }
   form.append(element('p','Name suggestions come from the Beta area draft. Export the area Lua separately.'));
  }else if(tab==='defaults'){
   group('Mission defaults',['Category','Bot Config']);
   form.append(element('p','Panel values take priority, followed by the linked bot, category defaults and finally All. For repeated categories the highest object ID wins.'));
  }else{
   group(title(o),['Bot Config','OW Encounter Config',...(type(o)==='Boss Dark Panel'?[]:['Liberation Encounter Config'])]);
   form.append(element('p','A placed panel’s own properties take precedence over linked bot settings. The original coordinates stay in place.'));
   const overrides=Object.keys(values(o)).filter(k=>!links[k]&&(enumFields[k]||integers.includes(k)||k==='Spawns'||k==='Battle Effects'||k==='OW Scale'||k==='Battle Scale'));
   if(overrides.length)group('Existing panel overrides',overrides);
  }
  inspect();
 }
 function inspect(){
  if(tab==='attack'&&get(current()||doc.documentElement,'OW Sequence'))return;
  preview.replaceChildren();
  if(tab==='grid'||tab==='library')return;
  if(tab==='project'){overview();return}
  const o=current();if(!o)return;
  const v=values(o),b=tab==='bot'?o:['panel','defaults'].includes(tab)?byId.get(+v['Bot Config']||+v['Enemy Config']):null;
  const bv=b?values(b):{};
  if(tab==='panel')for(const [k,val] of Object.entries(v)){
   if(val!==''&&val!=='Auto'&&(val!==0||/^Heal |^OW Movement Tiles$/.test(k)))bv[k]=val;
  }
  const species=Object.hasOwn(bots,bv.Spawns)?bots[bv.Spawns]:null;
  const tier=species?.ranks?.[+bv['Battle Rank']||1];
  const definition=tier?{...species,...tier}:species;
  preview.append(element('h3',title(o)));
  if(definition){
   if(bv['Weather Condition']&&bv['Weather Condition']!=='None'){
    preview.append(element('p',[bv['Weather Condition'],bv['Weather Trigger']||'Spawn',(+bv['Weather Turns']||1)+' player turn(s)'].join(' · ')));
   }
   if(tier){
    preview.append(element('p',tier.profile+' · '+tier.hp+' base HP'));
    if(dev.checked)preview.append(element('small',tier.texture+' · '+tier.animation));
   }
   const hp=+bv['Max HP']||definition.hp;
   preview.append(element('p',bv.Spawns+' · '+(hp||'Default')+' HP · '+(attacks.some(k=>+bv[k])?'Linked attacks':bv['AI Type']&&bv['AI Type']!=='Auto'?bv['AI Type']:definition.ai||'Auto')));
   if(+bv['Starting HP']>hp)preview.append(element('p','Starting HP exceeds maximum HP.','cw-warn'));
  }
  const refs=attacks.map(k=>byId.get(+bv[k])).filter(Boolean);
  for(const ref of refs)if(readSeq(ref)){preview.append(element('h3',get(ref,'Attack Name')||title(ref)),element('p',seq.summary(readSeq(ref))))}
  const profiles=tab==='attack'?[resolve(v)]:refs.filter(a=>!readSeq(a)).map(a=>resolve(values(a),bv));
  if(!refs.length&&!profiles.length&&b&&definition?.profile)profiles.push(resolve({'Base Attack':definition.profile,'OW Positioning':'Profile'},bv));
  if(definition)preview.append(element('small',bv.Spawns.startsWith('DebugProg_')?'Placeholder · generic overworld sprite':nativeNames[definition.ai]||'Shared attack profile'));
  for(const p of profiles){
   if(!p)continue;
   preview.append(element('h3',p.name+' · '+p.attack_damage+' damage'));
   preview.append(element('p',[(p.aim_target?p.positioning:p.movement.mode),p.detection?'detect '+p.detection+' tiles':'',p.go_back?'return to start':'stay',p.targeting||'Auto'].filter(Boolean).join(' · ')));
   if(p.stages.some(s=>s.impact_effect==='arrow_impact'))preview.append(element('p','Pierces players. Each hit creates an impact at the player’s position.'));
   const canvas=element('div',null,'cw-mask');
   const sub=element('p'),stages=[p.telegraph,...p.stages],pick=element('select');
   stages.forEach((s,i)=>pick.add(new Option(i?(s.combo?'Follow-up':'Stage '+i)+' · '+s.effect+(s.damage?' · '+s.damage+' damage':''):'Telegraph',i)));
   pick.onchange=()=>{
    const s=stages[pick.selectedIndex],rows=mask(s);
    canvas.replaceChildren();
    for(const r of rows){
     const line=element('div');
     for(const bit of r)line.append(element('i',null,bit?'hit':''));
     canvas.append(line);
    }
    sub.textContent=(s.shape_type||'line')+' · '+(s.motion==='travel'?'travel × '+s.range:'static mask')+' · '+(s.duration||p.telegraph_seconds)+' s · offset '+(s.offset_x||0)+', '+(s.offset_y||0);
   };
   pick.onchange();preview.append(pick,canvas,sub);
  }
  if(profiles.length)preview.append(element('small','Local masks face down. Travel, facing and terrain are applied during play.'));
  const uses=incoming(o);
  if(tab==='attack'){
   for(const obj of uses.filter(x=>+get(x,'OW Attack Damage')>0).slice(0,5))
    preview.append(element('p',title(obj)+' overrides damage to '+get(obj,'OW Attack Damage')+'.','cw-warn'));
  }
  if(uses.length){
   preview.append(element('h3','Used by '+uses.length+' objects'));
   for(const obj of uses.slice(0,12)){
    const k=Object.keys(kinds).find(k=>kinds[k].includes(type(obj)));
    preview.append(k?button(title(obj),()=>show(k,obj),'cw-link'):element('p',title(obj)));
   }
  }
  if(dev.checked)preview.append(element('h3','Exact Tiled object'),element('pre',serialize(o)),element('h3','Profile before mission defaults'),element('pre',JSON.stringify({template:definition,profiles},null,2)));
  else if(!profiles.length&&!uses.length)preview.append(element('p','No inbound links. Use Missions to assign a bot or encounter config.'));
 }
 window.addEventListener('beforeunload',e=>{if(unsaved()){e.preventDefault();e.returnValue=''}});
 return enabled=>{
  nav.hidden=!enabled;root.hidden=!enabled||tab==='grid';
  if(enabled)show(tab);
 };
}
window.VECombat={mount,resolve,mask,catalog:CATALOG};
})();
