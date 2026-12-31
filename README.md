# VisualEncounters

Extract into a clean website folder. Open index.html to edit locally. For Stable mod downloads, serve this folder over HTTP with your existing web host or run `python -m http.server 8000` and open http://localhost:8000/. The editor includes jQuery, Select2 and JSZip locally.

## Stable

The original format, load/save controls, rank lists, mod downloads and battle grid are preserved. Use the Stable tool row for Enemy and Attack Template Workshops. The Combat Pack Workshop V3 link stays in the original toolbar. Stable mod downloads belong to the original workflow. Keep them separate from the current server installation.

## Beta

1. Select **Project → Open server folder** or **Open server ZIP**. Choose an area and open **Encounter editor**. The editor matches the base area name and detects the target. Stable keeps its own configuration.
2. Choose Encounters, Special Encounters or Boss Encounters. Add an encounter and edit its grid. Manual mode exports team, terrain and obstacle grids. Automatic mode keeps enemy and player positions and leaves terrain generation to the runtime.
3. Battle rules apply to the whole fight or an individual enemy. Authored ranks 1–8 map to native ranks 0–7. An explicit native override takes priority. Character support for ranks and effects varies. Imported placeholder modifiers are preserved.
4. Turn on **Show developer information** to see exact Lua, the active package, enemy IDs and native ranks. When validation fails the panel labels the unfinished draft as JSON. Preview values precede Tiled and runtime overrides.
5. Return to **Project → Download shared bundle** to build one battle package for the entire server. Use **Lua only** for an individual script.

| Target | Parser | Battle package |
| --- | --- | --- |
| EZEncounters | standard | ezencounters.zip |
| Endless Runner | endless_runner | ezencounters.zip |
| Nebulous Liberations including DEBUGLIB | liberation | ezencounters.zip |

Liberations suppress battle rewards and default to three Freedom turns. The runtime decides surrounded flipping. The 131 unique aliases come from the shared entry.lua in server(3).zip. The Beta catalog is a snapshot. Recheck it after future server changes.

## Server workspace

Open the server root containing both `areas/` and `encounters/`. Processing stays in the browser. The ZIP importer accepts a server root inside one wrapper directory. The editor automatically reads a Tiled project when present and lists its property types. It does not require a Tiled project to find the maps.

- **Project** comes first. Search for a map or filter by existing Lua, missing Lua, combat objects or edits. The editor uses exact filenames, including case. A missing script starts with empty categories and is created on export only after you add an encounter.
- **Encounter editor** switches maps and scripts using the Server area dropdown. Scripts without a matching map are labeled Lua only. Selecting one leaves the previous map available when you return to the mission tools.
- **Encounter configs** uses the current map's encounter names. Changing area keeps each draft, target and category overrides independent until you close the page.
- **Export changes** writes edited TMX and Lua files at their original server paths. **Export maps + Lua** includes unchanged maps and recognized encounter tables as well. These ZIPs exclude server programs, assets, project metadata and helper scripts. Back up the originals before applying changes.
- Server drafts stay in memory. Export before reloading, closing or switching servers. The standalone Lua editor remains available before opening a server.

The importer reads literal tables and local table references without executing Lua. Unsupported scripts are reported in Project and excluded from batch exports. The root rewards.lua helper is skipped. The supplied Endless Runner logging helper is retained in server workspace exports. Regenerating a changed area uses the supported Beta schema and can change formatting or omit custom fields. Unedited scripts retain their source except for migration of old DEBUGLIB package references to the shared package and Liberation parser.

## One shared package for all areas

**Download shared bundle** includes area Lua files, one ezencounters.zip, the required character ZIPs, installation notes and Shared_Encounter_Report.json. **ezencounters.zip only** is for servers that already have the providers and current scripts installed. Export changed maps separately.

The builder combines normal, special and boss encounters across all recognized scripts, including Lua-only areas and current edits. It also checks the NPC event and tournament NPC scripts when available. Review the reference list before disabling scripted dependencies. Dynamic Lua and other custom battle calls need manual review. DEBUGLIB itself uses much of the catalog, including Mettaur.

Only referenced aliases are registered. A single provider ZIP can supply several characters and is copied intact once. The editor prefers the imported server assets and has an offline copy from server(3).zip for missing packages. The report lists any fallback files. The runtime retains its weather, effects, scaling, HP and parser logic.

When available, **Preload registered providers only** disables standalone join downloads and **Include sprite scale fixes** supplies body animation hints in the scale registry. Review those two Lua files if your server has customizations. Back up the server, extract the bundle at its root, leave the inner ZIPs compressed and restart. Extraction leaves existing files in place. Check independent mod references before removing any old packages.
# Reusable overworld attacks

Install the matching editor and Lua patch together. Back up your server, stop it, and merge the patch's scripts and tools folders into the server root. Restart after updating scripts and maps. Keep your previous shared encounter package, preload settings and DEBUGLIB migration installed. This patch changes overworld combat only. It includes no maps or battle ZIPs.

Use the editor ZIP as a clean website folder. Stable now loads identical provider files from shared-packages. Keep this folder intact. Open index.html or serve over HTTP for legacy downloads.

The optional Tiled project is based on the supplied CyberSpace project. Use it in place of that exact version only. If you made additional edits, merge the new Attack Config members and Liberation enums through the updated Tiled generator or compare the two projects before replacing yours.

## First combo

1. In Beta open your server under Project and select a mission map.
2. Choose Library and click Ambush slash. This creates a map-local attack with Swordy and an AirMan follow-up.
3. In Bots choose a bot, assign the new attack to Attack 1, then use Missions to check the panel link. A bot damage override affects both strikes. Clear it to keep their separate damage values.
4. Check the linked bot preview and turn on developer information for exact property values. Export changes from Project and apply the edited map at the server root. Save project on a standalone draft creates an importable config file.
5. Test on a staging mission before updating a live server. Try blocking the two landing tiles, testing Guard and issuing a commander order.

## How the choices interact

- Empty attack slots keep the existing Lua turn. Restore native turn clears the local attack links and AI override. Check inherited defaults and panel overrides as well.
- Auto uses the bot's compatible movement unless a bot movement override is set. This affects older linked attacks too. Choose Profile for the old attack-driven movement. The library's 28 base copies start in Profile mode.
- Ambush checks the tile above the target, then the left. Adjacent also checks below and right. These warps default to a ten-tile detection range and return when the starting tile is still free. Target anchors the first row on the target with default range two. Detection measures the larger axis distance. Zero inherits.
- Stationary stays put. Approach, Reposition and Align use legal enemy territory with up to three movement tiles. A zero movement budget prevents ordinary movement. Special warps use detection range instead. Explicit positioning overrides inherited movement mode.
- A follow-up appends one preset's strike stages at the same origin and facing. Each part normally hits a given player once. A linked strike uses patterned effects and does not run the native bot's entire script, including Roll's separate heal or bespoke body animation sequence. The preview shows local masks, not a simulation of terrain.
- Generic styles represent shared overworld patterns. The 115 DebugProg templates are placeholders. Existing battle AI, weather and encounter packaging remain separate.
- Run python tools/sync_combat.py PATH_TO_TRUSTED_SERVER from the editor folder with Lua installed to refresh the catalog after changing server definitions. The optional second argument selects the Lua executable. This executes local Lua from the trusted checkout.
