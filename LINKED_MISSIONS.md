# Linked Liberation missions

## Getting started

Use the complete server archive with this editor. Open index.html, select Beta → Projects and choose the server ZIP. CyberSpace.tiled-project contains the current attack properties. See ATTACK_ASSETS.md for the effect keys.

1. On the Easy layout walk from the first spawn onto tile **(36, 3)**. This is one step along negative map X, toward the upper left. It takes you to **(17, 11)** on the Normal layout. These are invisible radius triggers. Step outside the 0.65-tile radius and walk back in to return. Both positions use layer zero.
2. Clear a panel or damage an enemy, switch rooms and come back. The panel and HP changes should remain. Try splitting the party, spending order points, finishing a turn and defeating the two bosses in either order. Repeat with a second party to check isolation. Finish or disconnect everyone, then verify both cloned areas are gone.
3. To uninstall the trial, remove the two LinkedTrial TMX files and their two matching Lua files while the server is stopped.

## Author in Beta

Load a server ZIP under Projects. Select a map with a Liberation Config. Expand **Linked Liberation areas** on the desired entrance and select every participating area. Check the displayed routes. Either reuse existing warps or create a **Two-way radius link**. Select the source and destination, type zero-based tile coordinates and the radius, then press **Add portal pair**. Use **Export changes** to save all edited maps.

When choosing tiles, check for open walkable ground, enough space to leave the trigger and no spawn or panel overlap. The pair tool uses the first tile layer and an immediately following object layer. It checks bounds and empty CSV cells. It does not interpret every tileset collision or draw artwork. Use Tiled for other layers, custom graphics, object interactions, and special arrival animations. Remove an editor-generated pair before unchecking a linked area. Removing membership alone retains existing warp objects.

Select **Room only** on each secondary area you want to hide from the mission selector. This option is independent of linking. Leave it off on the entrance.

## Author in Tiled

| Location | Property | Example |
|---|---|---|
| Entrance map | Liberation Areas, string | FactoryB, FactoryC |
| Secondary map | Liberation Room Only, bool | true |
| Custom Warp, Interact Warp or Radius Warp | Target Area, string | FactoryC |
| Same warp | Target Object, destination object ID | 23 |
| Radius Warp | Activation Radius, in tiles | 0.65 |

Use server area IDs without the .tmx extension. Prefer exact IDs to display names. List the entire group on the entrance. Cycles and branches are supported. Each room needs the normal Liberation Config, panel and collision tilesets, and any encounter data it uses. The entrance needs Spawn and enough player spawn points. Provide at least one boss across the mission. All defined bosses count, so arrange triggers for manual or dormant bosses. Boss triggers, gates and panel references stay within a room.

The server checks reachability from the entrance, membership, landing IDs and positive radii. Add return routes yourself when using one-way warps. An outside target on a supported local warp blocks startup. Use normal mission exit and respawn settings on the entrance. Native server transfers, custom Lua teleports and arbitrary plugins are outside the linked router. Don't use them for internal travel.

## Rules and cleanup

- Solo and cooperative missions share one lobby. The Commander setup stays single-area.
- Each group clones its rooms once at launch. All copies remain in memory until cleanup. Empty rooms pause AI, respawn processing, summon lifetimes and cooldowns. Large groups increase memory and startup time.
- Travel preserves the session, HP, ability and turn status. Completed, trapped, downed or battling players cannot warp. Returning to a radius trigger requires leaving it first. Guard, targeting, bot actions and HUD labels are local to the current room.
- Every occupied room waits for all liberators to finish the player phase. Enemy phases run per occupied room. Players get control back after all rooms finish. The whole party must fall for a retreat. The entrance supplies phase targets, shared order point limit and return settings.
- The final boss objective ends the mission for the whole party. Leaving one room empty never removes it. Cleanup waits for departures, clears room state and retires secondary clones before releasing the entrance. State lasts for one mission, with no persistence through a server restart.

## Verification

The release passed 25 Liberation Lua scripts and 13 Node editor tests. The linked-room test exercises the actual router, warp adapter and mission completion and cleanup methods with mocked engine calls. Run scripts/ezlibs-custom/nebulous-liberations/liberations/tests/test_linked_rooms.lua from the server root. Chromium created the sample pair and exported both maps. The resulting map graph and Lua encounter tables were checked separately. Live ONB transfers, visuals, timing and multiplayer still require an in-game test.
