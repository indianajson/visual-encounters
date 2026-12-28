// Snapshot of the server's registered templates and combat_profiles.lua.
(function(){
'use strict';
const CATALOG=
{"base":{"AirMan":{"attack_damage":15,"effect_hold_seconds":0.38,"movement":{"mode":"reposition","tiles":1},"stages":[{"duration":0.12,"effect":"wind_burst","range":1,"shape_type":"line","state":"WIND_BURST"},{"duration":0.12,"effect":"wind_burst","range":2,"shape_type":"cone","state":"WIND_BURST"},{"duration":0.16,"effect":"wind_burst","range":3,"shape_type":"cone","state":"WIND_BURST"}],"telegraph":{"range":3,"shape_type":"cone"},"telegraph_seconds":0.6},"Cannodumb":{"attack_damage":24,"effect_hold_seconds":0.55,"movement":{"mode":"stationary","tiles":0},"stages":[{"duration":0.12,"effect":"cannon_burst","motion":"travel","range":4,"state":"CANNON_BURST"}],"telegraph":{"range":4,"shape_type":"line"},"telegraph_seconds":0.8},"Piranha":{"attack_damage":14,"effect_hold_seconds":0.18,"movement":{"mode":"reposition","tiles":1},"stages":[{"duration":0.12,"effect":"piranha_arrow","motion":"travel","range":4,"state":"PIRANHA_ARROW"},{"duration":0.09,"effect":"piranha_impact","offset_y":3,"range":1,"shape_type":"line","state":"PIRANHA_IMPACT"}],"telegraph":{"range":4,"shape_type":"line"},"telegraph_seconds":0.5},"Quaker":{"attack_damage":16,"effect_hold_seconds":0.68,"movement":{"mode":"approach","tiles":2},"stages":[{"duration":0.14,"effect":"quaker_shock","motion":"travel","range":3,"state":"SHOCKWAVE"}],"telegraph":{"range":3,"shape_type":"line"},"telegraph_seconds":0.55},"Swordy":{"attack_damage":22,"effect_hold_seconds":0.22,"movement":{"mode":"approach","tiles":2},"stages":[{"duration":0.23,"effect":"sword_arc","shape_type":"arc","state":"SWORD_ARC"}],"telegraph":{"shape_type":"arc"},"telegraph_seconds":0.45}},"bots":{"AirMan":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"AirMan","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"BigBrute":{"ai":"simple_charge","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/bigbrute.animation","battle":"BigBrute","hp":120,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/bigbrute.png"},"Bladia":{"ai":"bladia_strike","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/bladia.animation","battle":"Bladia","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/bladia.png"},"BlizzardMan":{"ai":"simple_charge","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/blizzardman.animation","battle":"BlizzardMan","hp":400,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/blizzardman.png"},"Cannodumb":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Cannodumb","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Alpha":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Alpha","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Bark":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Bark","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Basher":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Basher","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Beetank":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Beetank","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Bladia2":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Bladia2","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Bladia3":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Bladia3","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Bladia4":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Bladia4","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Bladia5":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Bladia5","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Bladia6":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Bladia6","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_BlastMan":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"BlastMan","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_BombCorn":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"BombCorn","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Boomer":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Boomer","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Bugtank":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Bugtank","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_BurnerMan":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"BurnerMan","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Cacter":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Cacter","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Cactikil":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Cactikil","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Cactroll":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Cactroll","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Canodumb":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Canodumb","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Canosmart":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Canosmart","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Catack":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Catack","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Champy":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Champy","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_ChefVirus":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"ChefVirus","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Chimpy":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Chimpy","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Chumpy":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Chumpy","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_CirCrush":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"CirCrush","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_CirKill":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"CirKill","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_CirSmash":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"CirSmash","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_CircusMan":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"CircusMan","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_ColdHead":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"ColdHead","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Cragger":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Cragger","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_CutMan":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"CutMan","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_DarkMech":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"DarkMech","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_DarkMega":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"DarkMega","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_DarkMegaNM":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"DarkMegaNM","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_DemonEye":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"DemonEye","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Dhardara":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Dhardara","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Dharga":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Dharga","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Dharma":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Dharma","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Dominerd":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Dominerd","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Doomer":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Doomer","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_DreamBolt":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"DreamBolt","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_DreamMeraru":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"DreamMeraru","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_DreamMoss":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"DreamMoss","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_DreamRapia":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"DreamRapia","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_DthFire":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"DthFire","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_ElementMan":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"ElementMan","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Elemperor":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Elemperor","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_FighterPlane":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"FighterPlane","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_FireManPoN":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"FireManPoN","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Fishy":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Fishy","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Flashy":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Flashy","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Forte":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Forte","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_FulFire":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"FulFire","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_GigaCorn":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"GigaCorn","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Gloomer":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Gloomer","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Gobby":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Gobby","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_GregarBeast":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"GregarBeast","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Gunner":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Gunner","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_GutsManPoN":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"GutsManPoN","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_HardHead":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"HardHead","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_HatMan":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"HatMan","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_HauntedCandle":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"HauntedCandle","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Hecatia":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Hecatia","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_HeelNavi":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"HeelNavi","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_HotHead":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"HotHead","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_IceManPoN":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"IceManPoN","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_JammingMan":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"JammingMan","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_JokerEye":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"JokerEye","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Juraigon":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Juraigon","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_KillPlant":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"KillPlant","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_KillerEye":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"KillerEye","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Kogasa":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Kogasa","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Lark":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Lark","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_MegaCorn":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"MegaCorn","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_MetFire":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"MetFire","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Metrid":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Metrid","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Noir":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Noir","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_OldBurner":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"OldBurner","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_OldHeater":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"OldHeater","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_OldStove":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"OldStove","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Powie":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Powie","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Powie3":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Powie3","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_ProtomanPoN":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"ProtomanPoN","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Puffy":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Puffy","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_QuickMan":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"QuickMan","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Rabiree":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Rabiree","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_RareChampy":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"RareChampy","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Ratty":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Ratty","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_RayCannon":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"RayCannon","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Scuttle":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Scuttle","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Scuttler":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Scuttler","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Scuttlest":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Scuttlest","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Scuttzer":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Scuttzer","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Scutz":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Scutz","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_ShadowManPoN":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"ShadowManPoN","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Shrimpy":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Shrimpy","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Skarab":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Skarab","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Skarry":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Skarry","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Skelly":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Skelly","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Sparky":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Sparky","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Spikey":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Spikey","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_StarMan":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"StarMan","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_SwapLight":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"SwapLight","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_SwordyEl":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"SwordyEl","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Tark":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Tark","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_VacuumFan":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"VacuumFan","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Volcano":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Volcano","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_VolcanoMan":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"VolcanoMan","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Volgear":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Volgear","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_WindBox":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"WindBox","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_WoodmanPoN":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"WoodmanPoN","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Yort":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Yort","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Yuki":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Yuki","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Yumeko":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Yumeko","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"DebugProg_Zomon":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Zomon","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"KillFlower":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"KillFlower","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"KillWeed":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"KillWeed","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"Mettaur":{"ai":"shockwave_line","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/mettaur_ow.animation","battle":"Mettaur","hp":40,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/mettaur_ow.png"},"Piranha":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Piranha","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"Prog":{"ai":"ranged","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Prog","hp":40,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"Quaker":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Quaker","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"Roll":{"ai":"roll_heart_whip","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/roll_ow.animation","battle":"Roll","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/roll_ow.png"},"ShadeMan":{"ai":"shademan_ambush","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/shademan.animation","battle":"ShadeMan","hp":600,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/shademan.png"},"Swordy":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Swordy","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"Yurarion":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Yurarion","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"},"Yurayura":{"ai":"patterned_attack","animation":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.animation","battle":"Yurayura","hp":80,"texture":"/server/assets/ezlibs-custom/nebulous-liberations/bots/npcs/prog.png"}},"effects":{"cannon_burst":"CANNON_BURST","piranha_arrow":"PIRANHA_ARROW","piranha_impact":"PIRANHA_IMPACT","quaker_shock":"SHOCKWAVE","sword_arc":"SWORD_ARC","wind_burst":"WIND_BURST"},"enums":{"LiberationAIType":["Auto","simple_charge","ranged","shockwave_line","patterned_attack","roll_heart_whip","shademan_ambush","bladia_strike"],"LiberationAttackCycle":["First Valid","Cycle"],"LiberationAttackEffect":["Auto","cannon_burst","piranha_arrow","piranha_impact","quaker_shock","sword_arc","wind_burst"],"LiberationAttackMotion":["Auto","Instant","Travel"],"LiberationAttackProfile":["AirMan","Cannodumb","Piranha","Quaker","Swordy"],"LiberationAttackShape":["Auto","line","arc","cone","cross","diamond","single","square","ring","x","surround"],"LiberationMovementMode":["Auto","stationary","approach","reposition"],"LiberationTargeting":["Auto","Nearest","Farthest","Lowest HP","Lowest HP Percent","Highest HP","Least Movement"]}}
;
const {base,bots,enums,effects}=CATALOG;
Object.assign(enums,{
 LiberationEnemyCategory:['All','Dark Hole','Buffed Virus','Boss'],
 LiberationBattleScaleScope:['Auto','Matching','All'],
 LiberationEncounterMode:['Auto','Fixed','Pool','Category'],
 LiberationEncounterCategory:['Auto','encounters','special_encounters','bosses']
});
const enumFields={
 'Category':'EnemyCategory','AI Type':'AIType','Attack Selection':'AttackCycle','OW Targeting':'Targeting',
 'OW Attack Shape':'AttackShape','OW Motion':'AttackMotion','Base Attack':'AttackProfile',
 'OW Effect':'AttackEffect','OW Movement Mode':'MovementMode','Battle Scale Scope':'BattleScaleScope',
 'Encounter Mode':'EncounterMode','Encounter Category':'EncounterCategory'
};
const slots=prefix=>Array.from({length:9},(_,i)=>prefix+' '+(i+1));
const attacks=slots('Attack'),timings=['OW Telegraph Seconds','OW Windup Seconds','OW Step Seconds'];
const kinds={bot:['Bot Config','Liberation Enemy Config'],attack:['Attack Config'],battle:['Encounter Config','Liberation Encounter Pool'],defaults:['Liberation Enemy Defaults'],panel:['Boss Dark Panel','Dark Hole','Dark Hole Buffed Virus']};
const names={bot:'Bots',attack:'Attacks',battle:'Encounter configs',panel:'Panel links',defaults:'Defaults'};
const links={'Bot Config':'bot','OW Encounter Config':'battle','Liberation Encounter Config':'battle','Encounter Pool':'battle',...Object.fromEntries(attacks.map(k=>[k,'attack']))};
const bounds={'OW Attack Range':8,'OW Radius':3,'Battle Rank':8};
const integers=['Max HP','Starting HP','Battle Rank','OW Attack Range','OW Radius','OW Attack Damage','OW Movement Tiles'];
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
 const key=a['Base Attack']||'Quaker';
 if(!Object.hasOwn(base,key))return null;
 const p=JSON.parse(JSON.stringify(base[key]));
 if(!p)return null;
 const positive=(k,d)=>+b[k]>0?+b[k]:+a[k]>0?+a[k]:d;
 p.name=a['Attack Name']||key;
 p.targeting=b['OW Targeting']&&b['OW Targeting']!=='Auto'?b['OW Targeting']:a['OW Targeting'];
 p.attack_damage=positive('OW Attack Damage',p.attack_damage);
 p.telegraph_seconds=positive(timings[0],p.telegraph_seconds);
 p.windup_seconds=positive(timings[1],p.windup_seconds);
 if(b['OW Movement Mode']&&b['OW Movement Mode']!=='Auto')p.movement.mode=b['OW Movement Mode'];
 if(+b['OW Movement Tiles']>=0)p.movement.tiles=+b['OW Movement Tiles'];
 function geometry(s,d){
  const shape=d['OW Attack Shape'];
  if(shape&&shape!=='Auto'){delete s.shape;s.shape_type=shape}
  if(+d['OW Attack Range']>0)s.range=Math.min(8,Math.floor(+d['OW Attack Range']));
  if(+d['OW Radius']>0)s.radius=+d['OW Radius'];
 }
 geometry(p.telegraph,a);geometry(p.telegraph,b);
 p.stages.forEach((s,i)=>{
  if(!i&&a['OW Motion']==='Travel'){s.motion='travel';s.range=s.range||+a['OW Attack Range']||1}
  if(a['OW Motion']==='Instant')delete s.motion;
  if(Object.hasOwn(effects,a['OW Effect'])){s.effect=a['OW Effect'];s.state=effects[s.effect]}
  if(i&&key==='Piranha')s.offset_y=(+a['OW Attack Range']||4)-1;
  else geometry(s,a);
  if(i&&s.effect==='piranha_impact'&&+b['OW Attack Range']>0)s.offset_y=+b['OW Attack Range']-1;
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
function mount(nav,root,grid,encounters){
 let doc=parse('<map nextobjectid="1"><objectgroup id="1" name="Combat"/></map>'),file='',tab='grid',selected={},dirty=false,records=[],byId;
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
 dev.onchange=()=>{gridDev.checked=dev.checked;gridDev.dispatchEvent(new Event('change'));inspect()};
 picker.type='file';picker.accept='.tmx,.json';picker.hidden=true;
 const text=()=>file||'New combat project';
 function message(msg){status.textContent=text()+(dirty?' • Unsaved':'')+(msg?' · '+msg:'')}
 function changed(){dirty=true;message();inspect()}
 function show(k,o){
  tab=k;
  if(o)selected[k]=id(o);
  for(const b of nav.children){b.classList.toggle('active',b.dataset.tool===k);b.setAttribute('aria-pressed',b.dataset.tool===k)}
  root.hidden=k==='grid';grid.hidden=k!=='grid';
  if(k!=='grid'){find.value='';dev.checked=gridDev.checked;render()}
 }
 for(const [k,label] of Object.entries({grid:'Encounter editor',...names})){
  const node=button(label,()=>show(k));node.dataset.tool=k;nav.append(node);
 }
 function allocate(kind,source){
  const map=doc.documentElement,group=list(kind)[0]?.parentElement||list('bot')[0]?.parentElement||doc.querySelector('objectgroup');
  if(!group)throw Error('The map needs a Tiled object layer.');
  const num=Math.max(+map.getAttribute('nextobjectid')||1,...records.map(o=>id(o)+1));
  const o=source?source.cloneNode(true):doc.createElement('object');
  map.setAttribute('nextobjectid',num+1);
  o.setAttribute('id',num);o.setAttribute('name',source?(source.getAttribute('name')||type(source))+' copy':kinds[kind][0]+' '+num);
  if(!source){
   o.setAttribute('type',kinds[kind][0]);o.append(doc.createElement('point'));
   if(kind==='bot')set(o,'Spawns','Mettaur');
   if(kind==='attack')set(o,'Base Attack','Quaker');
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
 function save(){
  try{
   for(const o of records.filter(x=>Object.values(kinds).flat().includes(type(x)))){
    const v=values(o);
    if(+v['Starting HP']>+v['Max HP']&&+v['Max HP']>0)throw Error(title(o)+' exceeds maximum HP.');
    for(const [key,target] of Object.entries(links)){
     if(!+v[key])continue;
     const ref=byId.get(+v[key]);
     if(!ref||(!kinds[target].includes(type(ref))&&!(key==='Liberation Encounter Config'&&type(ref)==='Dark Hole Encounter List')))throw Error(title(o)+' has an invalid '+key+' link.');
    }
    if(type(o)==='Attack Config')for(const k of ['OW Effect','OW Targeting','OW Attack Shape','OW Motion']){
     if(v[k]&&!enums['Liberation'+enumFields[k]].includes(v[k]))throw Error(title(o)+' has an invalid '+k);
    }
    if(v['Encounter Mode']==='Fixed'&&!String(v['Encounter Name']||'').trim())throw Error(title(o)+' needs an encounter name.');
    if(type(o)==='Attack Config'&&!Object.hasOwn(base,v['Base Attack']||'Quaker'))throw Error(title(o)+' needs a valid Base Attack.');
   }
   if(file)download(file,'<?xml version="1.0" encoding="UTF-8"?>\n'+serialize(doc).replace(/^<\?xml\s[^?]*\?>\s*/,''));
   else download('CombatProject.json',JSON.stringify({format:'ve-combat-1',xml:serialize(doc)},null,2));
   dirty=false;message(file?'TMX exported':'Project saved. Open a TMX to place these configs.');
  }catch(e){message(e.message)}
 }
 picker.onchange=async()=>{
  const f=picker.files[0];picker.value='';if(!f)return;
  try{
   const json=/\.json$/i.test(f.name),data=await f.text(),input=json?JSON.parse(data):null;
   if(json&&input?.format!=='ve-combat-1')throw Error('Select a CombatProject.json file.');
   const next=parse(json?input.xml:data);
   if(!next.querySelector('objectgroup'))throw Error('This map has no object layers.');
   const ids=[...next.querySelectorAll('objectgroup > object')].map(id);
   if(ids.some(n=>!Number.isSafeInteger(n)||n<1)||new Set(ids).size!==ids.length)throw Error('Object IDs must be unique positive integers.');
   const append=(!json&&!file&&records.length&&confirm('Add the current draft configs to this map? Cancel to open the map separately.'))||(json&&file);
   if(append){
    const dest=json?doc:next,src=json?next:doc;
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
    if(!json)file=f.name;
   }else{
    if(dirty&&!confirm('Discard unsaved map edits and open '+f.name+'?'))return;
    doc=next;file=json?'':f.name;selected={};dirty=false;index();
   }
   find.value='';message(append?'Configs added with new object IDs':'Loaded');render();
  }catch(e){message(e.message)}
 };
 const saveButton=button('Save project',save,'cw-primary');
 row.append(button('Open TMX / project',()=>picker.click()),picker,saveButton,button('New project',()=>{
  if(dirty&&!confirm('Discard unsaved changes?'))return;
  doc=parse('<map nextobjectid="1"><objectgroup id="1" name="Combat"/></map>');file='';selected={};dirty=false;index();show('bot');message()
 }),status,label);
 find.placeholder='Filter by name, template or ID';find.oninput=drawList;
 side.append(find,items);body.append(side,form,preview);root.append(row,body);message();
 function drawList(){
  const q=find.value.toLowerCase(),all=list(tab),active=current();
  items.replaceChildren();
  for(const o of all){
   const detail=get(o,'Spawns')||get(o,'Base Attack')||get(o,'Encounter Name')||type(o);
   if(!(title(o)+' '+detail).toLowerCase().includes(q))continue;
   const b=button(title(o),()=>{selected[tab]=id(o);render()},o===active?'cw-selected':'');
   b.append(element('small',detail));items.append(b);
  }
  if(!items.childElementCount)items.append(element('p',all.length?'No matching objects.':'No objects yet.'));
 }
 function render(){
  saveButton.textContent=file?'Download TMX':'Save project';
  drawList();form.replaceChildren();preview.replaceChildren();
  const o=current(),head=element('div',null,'cw-row');
  head.append(element('h2',names[tab]+' · '+list(tab).length));
  if(tab!=='panel')head.append(button('New '+({bot:'bot',attack:'attack',battle:'config',defaults:'default'}[tab]),()=>make(tab),'cw-primary'));
  if(o&&tab!=='panel')head.append(button('Duplicate',()=>make(tab,o)),button('Delete',()=>remove(o)));
  form.append(head);
  if(!o){
   form.append(element('p',tab==='panel'?'Open a Liberation TMX to link existing bosses, Dark Holes and buffed viruses.':'Open your mission TMX or create a new config. Draft configs can be added to a map later.'));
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
    if(key==='Spawns')options=Object.keys(bots).sort().map(v=>[v,v]);
    const label=element('label',key),input=element(options?'select':'input');
    input.dataset.field=key;
    if(options){
     input.add(new Option(target?'Unlinked':'Inherit',''));
     if(raw&&!options.some(([v])=>v===raw))input.add(new Option('Current · '+raw,raw));
     for(const [v,t] of options)input.add(new Option(t,v));
    }else if(kind!=='string'){
     input.type='number';input.min=/^Heal |^OW Movement Tiles$/.test(key)?-1:0;
     input.step=kind==='int'?1:'any';input.placeholder='Inherit';
     if(bounds[key])input.max=bounds[key];
    }else if(key==='Encounter Name'||/^Name \d/.test(key)){
     input.setAttribute('list','cw-encounters');
    }
    input.value=raw;
    const commit=()=>{
     if(!input.checkValidity()){input.reportValidity();input.value=get(o,key);message('Check '+key+' limits.');return}
     if(key==='Object name')o.setAttribute('name',input.value);
     else set(o,key,input.value);
     changed();drawList();
     if(target||key==='Encounter Mode'||key==='Spawns')render();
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
   group('Attack order',['Attack Selection','OW Targeting']);
   form.append(element('p','Linked attacks use patterned_attack. Bot overrides apply to every slot. Leave fields blank to inherit.'));
   if(+get(o,'OW Attack Damage')>0){
    form.append(element('p','This bot overrides every linked attack with '+get(o,'OW Attack Damage')+' damage.','cw-warn'),button('Use individual attack damage',()=>{set(o,'OW Attack Damage','');changed();render()}));
   }
   const free=attacks.find(k=>!+get(o,k));
   if(free)form.append(button('Create and link '+free,()=>{const a=allocate('attack');set(o,free,id(a));show('attack',a);message()}));
   group('Attack slots',attacks);
   group('Movement and overrides',['OW Movement Mode','OW Movement Tiles','OW Attack Shape','OW Attack Range','OW Attack Damage','OW Scale','OW Damage Multiplier','OW Defense Multiplier',...timings]);
   form.append(element('p','Movement uses warp. Zero movement tiles holds position. Zero healing disables healing.'));
   group('Battle settings',['Battle Rank','Battle Scale','Battle Scale Scope','Battle Attack Multiplier','Battle Defense Multiplier','Battle Effects']);
   const fx=element('div',null,'cw-row');
   for(const name of window.VisualEncountersBeta.effects.filter(n=>/^(ALL|ENEMY)_/.test(n))){
    const active=()=>get(o,'Battle Effects').split(/[,;\n]/).map(x=>x.trim()).filter(Boolean);
    fx.append(button(name,()=>{const v=new Set(active());if(v.has(name))v.delete(name);else v.add(name);set(o,'Battle Effects',[...v].join(', '));changed();render()},active().includes(name)?'cw-primary':''));
   }
   form.append(fx,element('p','Ranks 1–8 map to native 0–7. Battle multipliers depend on character support.'));
  }else if(tab==='attack'){
   group('CombatAPI profile',['Attack Name','Base Attack','OW Attack Damage','OW Targeting']);
   group('Area and presentation',['OW Attack Shape','OW Attack Range','OW Radius','OW Motion','OW Effect']);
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
  preview.replaceChildren();
  if(tab==='grid')return;
  const o=current();if(!o)return;
  const v=values(o),b=tab==='bot'?o:['panel','defaults'].includes(tab)?byId.get(+v['Bot Config']||+v['Enemy Config']):null;
  const bv=b?values(b):{};
  if(tab==='panel')for(const [k,val] of Object.entries(v)){
   if(val!==''&&val!=='Auto'&&(val!==0||/^Heal |^OW Movement Tiles$/.test(k)))bv[k]=val;
  }
  const definition=Object.hasOwn(bots,bv.Spawns)?bots[bv.Spawns]:null;
  preview.append(element('h3',title(o)));
  if(definition){
   const hp=+bv['Max HP']||definition.hp;
   preview.append(element('p',bv.Spawns+' · '+(hp||'Default')+' HP · '+(attacks.some(k=>+bv[k])?'patterned_attack':bv['AI Type']&&bv['AI Type']!=='Auto'?bv['AI Type']:definition.ai||'Auto')));
   if(+bv['Starting HP']>hp)preview.append(element('p','Starting HP exceeds maximum HP.','cw-warn'));
  }
  const profiles=tab==='attack'?[resolve(v)]:attacks.map(k=>byId.get(+bv[k])).filter(Boolean).map(a=>resolve(values(a),bv));
  if(!profiles.length&&b&&Object.hasOwn(base,bv.Spawns))profiles.push(resolve({'Base Attack':bv.Spawns},bv));
  for(const p of profiles){
   if(!p)continue;
   preview.append(element('h3',p.name+' · '+p.attack_damage+' damage'));
   const canvas=element('div',null,'cw-mask');
   const sub=element('p'),stages=[p.telegraph,...p.stages],pick=element('select');
   stages.forEach((s,i)=>pick.add(new Option(i?'Stage '+i+' · '+s.effect:'Telegraph',i)));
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
  else if(!profiles.length&&!uses.length)preview.append(element('p','No inbound links. Use Panel links to assign a bot or encounter config.'));
 }
 window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=''}});
 return enabled=>{
  nav.hidden=!enabled;root.hidden=!enabled||tab==='grid';
  if(enabled)show(tab);
 };
}
window.VECombat={mount,resolve,mask};
})();
