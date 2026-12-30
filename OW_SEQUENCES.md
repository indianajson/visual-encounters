# Liberation overworld actions · Beta

## Getting started

Use the complete server archive with this editor. Open index.html, select Beta → Projects and choose the server ZIP. CyberSpace.tiled-project contains the current attack properties. See ATTACK_ASSETS.md for the effect keys.

1. Pick **Storm keeper** and press **Apply behavior**. Check the attack links and download the edited TMX. Replace the corresponding area in your test server and restart. Alternatively use **Import combat configs** with either example JSON. Import creates new IDs and links between the configs. Point the intended spawn's Bot Config at the new bot in Tiled or Beta. Import alone places no enemy.
2. Try a nearby player on walkable ground. On the first enemy phase the owner deploys a cloud one tile forward. On each of the next four phases it can spend its action to fire from the cloud within five tiles. A lightning cross is followed by a square gust which can hit again. Move out of reach and check the shockwave or approach fallback. After expiry the owner can deploy again.

## Pick a behavior

| Behavior | Actions in priority order |
|---|---|
| Storm keeper | Command cloud A, deploy cloud A, aligned shockwave, approach |
| Cloud shepherd | Deploy a hunting cloud for three turns, one-bend seeker, approach |
| Sentry master | Deploy a walking sentry in B, aligned arrow with a burst at its endpoint, approach |
| Frost charge | Move into a falling snow pattern, otherwise approach |
| Support scout | Heal a wounded ally or self, adjacent whip and return, approach |
| Ambusher | Warp above or left, slash and return, otherwise approach |

Applying a set replaces the bot's nine links and keeps old Attack Config objects. **Restore native turn** unlinks them. Linked actions replace native turn logic, including special active heals. Existing unlinked enemies retain their native AI. First Valid tries the list in order. Cycle rotates after success. Click a linked action to edit it. Changes affect all bots sharing that point. **Restore base profile** removes the selected sequence. The base attack then takes effect.

## Make a new attack

- Choose an attack, spawn, command, move or heal action. Set a condition, detection range and skipped turns. Detection uses the larger horizontal or vertical distance on the same floor. Choose nearest, farthest, lowest HP or most opponents hit. A cast needs a viable hit when planned. An approach fallback helps when nobody can be hit yet.
- Stay put, align, approach, ambush or find an adjacent tile. Ordinary movement has a budget of up to three tiles. Commander players use Move separately. Special repositioning can return to the original tile if it remains available.
- Choose the bot or summon, locked target, or previous endpoint as the phase origin. Paint cells in order for a path. Use a burst for simultaneous cells, a fall for overhead effects or a one-bend seeker for an automatically calculated route. The seeker locks at planning time and travels up to eight steps. A missing floor cell stops a path and cancels later phases. Only painted steps are checked, so paint adjacent cells for continuous travel.
- Give each phase its own effect, warning, delay and damage. Zero inherits damage. Overlapping cells normally hit a player once across phases. Enable another hit on a later phase to reset that protection. Players who leave the affected cell before impact can evade. Use **Copy shape** to copy cells, then rotate or mirror independently.
- Use Step or Play to inspect geometry after movement. Try a different target, a gap or a finite CSV tile layer. The preview is a local 11 by 11 window. The server decides occupancy, movement, Guard, AI and damage. The preview does not simulate a full mission or play ONB animations. Developer view shows the underlying values.

## Spawn and control

Each owner has slots A, B and C. The mission allows 24 active summons. Pick a cloud, Mettaur sentry or Prog, a spawn tile, a lifetime of 1–12 subsequent enemy phases and an optional one-tile drift toward the owner or nearest opponent. They are non-solid mission bots. They have no separate HP, panel battles, loot or Commander piece menus. They disappear on expiry, owner removal or mission cleanup.

**Automatic** uses the spawn action's own phases and reach after owner turns, starting next enemy phase. **Owner orders** requires a separate Command entity action in the same slot. Place that action early in the priority list or choose it with Commander. Multiple commands can share a slot, with different conditions and effects. Only one can fire per entity per turn. The lifetime counts down even if no target is available. Delayed mine is a one-turn proximity check, not a continuous movement trigger.

Limits per action are eight phases, 16 cells per phase, 48 total steps and a 20-second timing budget. Paths use at least 340 ms per step. Offsets span eight tiles on either axis. Data is versioned JSON. Effects must be registered on the server.

## Design references and testing

The [BN3 virus guide](https://mmhp.net/GameHints/MMBN3-Data.html) informed the one-turn projectile and ground shockwave. The [BN6 virus guide](https://gamefaqs.gamespot.com/gba/929992-mega-man-battle-network-6-cybeast-falzar/faqs/47837) informed the aligned arrow. The endpoint burst and commandable cloud are custom overworld combinations.

The release passed 24 Lua Liberation scripts and 13 Node editor tests. The sequence test uses mocked Net and Async calls with the actual planning and execution modules. Chromium exported the linked Storm Keeper actions through DEBUGLIB and the Lua configuration resolver read them back. No production deployment or live ONB client test was performed. Before deployment check two clients, Guard, Commander selection, cancellation, asset streaming, owner defeat and mission exit. The server regression fixture is tools/ow_presets.json and the script is scripts/ezlibs-custom/nebulous-liberations/liberations/tests/test_ow_sequences.lua. Run it from the server root.
