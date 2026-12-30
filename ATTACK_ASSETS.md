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
