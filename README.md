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
