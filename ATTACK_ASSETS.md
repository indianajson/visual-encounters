# Liberation attack assets

Use this server content folder with the existing ONB executable and launch settings. Extract to a fresh folder to avoid duplicate assets. Preserve any newer private changes, saved data and settings from your running installation. This build includes the two linked trial maps and the 15 DEBUGLIB rooms. Open CyberSpace.tiled-project in Tiled or load the server ZIP in Visual Encounters under Beta → Projects.

## Effects

The attack directory contains 14 PNG and animation pairs. The 12 named effects below support UL, UR, DL and DR. The editor and server use the same effect keys. Choose the effect under Attack Config or in a sequence phase. Fireball uses the supplied six poses with flipped directions. Vertical lightning also has START, MIDDLE and END for scripts that assemble it in sections.

| Effect | Directional state prefix |
|---|---|
| arrow | ARROW |
| arrow_impact | ARROW_IMPACT |
| cannon_burst | CANNON_BURST |
| fireball | FIREBALL |
| shockwave | SHOCKWAVE |
| sword_arc | SWORD_ARC |
| thunder | THUNDER |
| vertical_lightning | VERTICAL_LIGHTNING |
| whip | WHIP |
| wide_shot | WIDESHOT |
| wind_burst | WIND_BURST |
| wood_tower | WOOD_TOWER |

Flame breath uses ANIMATE for the charge attack. Snowball uses FALL in the sequence editor. Quaker and Mettaur share the same shockwave. Both thunder patterns use one thunder sheet. Enemy and bot names still identify which actor performs the action. The engine only accepts current effect IDs.

The supplied maps use inherited attack profiles. Their layouts are preserved. Example combat configs are in examples/. Fireball motion and the lightning rhythm need live confirmation in ONB.

## Cannon, Quaker and Piranha

In Beta → Bots, set Spawns and Battle Rank. Keep attack links empty to use the selected rank's own attack. Explicit HP, damage and timing overrides take precedence. Blank rank uses V1 overworld defaults and leaves the encounter's authored battle rank intact. The linked labs use V1, V2 and V3 on Small, Medium and Large. The separate Dark Hole encounters follow the same order.

| Battle Rank | Quaker | Piranha |
|---|---|---|
| 1 | V1 | V1 |
| 2 | V2 (Shaker) | V2 |
| 3 | V3 (Breaker) | V3 |
| 4 | SP | SP |
| 6 | — | Rare1 |
| 7 | — | Rare2 |
| 8 | NM | NM |

Edit `template_cannodumb.lua`, `template_piranha.lua` or `template_quaker.lua` under `scripts/ezlibs-custom/nebulous-liberations/liberations/enemies/`. Each row controls native HP, overworld damage and warning time. The original battle packages supply their own combat stats.

### Changing Piranha's body

1. Put your PNG and .animation under `assets/ezlibs-custom/nebulous-liberations/bots/npcs/`. Make sure the animation references the matching PNG.
2. In `template_piranha.lua`, change `body="npcs/prog"` to `body="npcs/piranha"` for all ranks. For different filenames, set `texture="npcs/fish.png", animation="npcs/fish_ow.animation"` in the art table. A rank row can override either field or use its own body.
3. Supply IDLE_UL, IDLE_UR, IDLE_DL and IDLE_DR. Set the pose prefixes below only for states present on the body sheet. The arrow and impact art stay separate.
4. Restart the server. To refresh the bundled editor preview after edits, run `python tools/sync_combat.py /path/to/server lua` from the editor directory.

### Cannon and directional attack poses

The linked Cannon lab uses Cannodumb (EXEPoN), with V1, V2, V3 and SP at 50, 80, 140 and 190 native HP. Lab HP overrides still apply. Choose Battle Rank in Beta → Bots to select the native attack and battle rank. To borrow the cannon projectile on another bot, select a Cannodumb rank in Base Attack. That bot keeps its own body.

For these three templates, open **Shared overrides and battle settings → Attacker animation** in Beta. You can also set defaults in the Lua art table or override individual rank rows.

| Bot Config | Lua field | Example |
|---|---|---|
| OW Windup State | windup_state | ATTACK |
| OW Windup Seconds | windup_seconds | 0.30 |
| OW Hold State | hold_state | HOLD |
| OW Hold Seconds | hold_seconds | 0.12 |

Up Right plays ATTACK_UR once during windup, loops HOLD_UR during the strike and waits the extra hold time after the effect clears before IDLE_UR. Prepare all four suffixes UL, UR, DL and DR. Leave the state names empty for the bundled Prog body. It has no attack frames. Bot Config values take priority over template settings. The projectile and impact keep their own animations.

### Temporary Real Weather

In **Beta → Bots → Room weather**, choose a condition and set Weather Trigger to Spawn or Attack. Weather Turns is a positive whole number and defaults to 1. Rain and snow also support low, medium and high intensity. Choose None to disable casting. Choosing clear casts a temporary clear sky.

For example, choose snow, Attack, high and 2 for a BlizzardMan that creates a snowstorm when he strikes. The effect stays in his cloned room, including battles started there. Other rooms keep their own weather. Movement, healing and summoning alone do not trigger Attack. Each cast replaces the current effect and starts a fresh timer. The timer counts completed player phases, including when everyone has moved to another linked room. Defeating the caster leaves the timer running. On expiry, the latest underlying Real Weather state resumes. The server never edits the source map or its saved weather preset.
