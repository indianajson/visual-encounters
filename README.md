# VisualEncounters

Extract into a clean website folder. Open index.html to edit locally. For Stable mod downloads, serve this folder over HTTP with your existing web host or run `python -m http.server 8000` and open http://localhost:8000/. The editor includes jQuery, Select2 and JSZip locally.

## Stable

The original format, load/save controls, rank lists, mod downloads and battle grid are preserved. Use the Stable tool row for Enemy and Attack Template Workshops. The Combat Pack Workshop V3 link stays in the original toolbar. Stable mod downloads belong to the original workflow. Keep them separate from the current server installation.

## Beta

1. Select **Project → Open server folder** or **Open server ZIP**. Choose an area and open **Encounter editor**. The editor matches the base area name and detects the target. Stable keeps its own configuration.
2. Choose Encounters, Special Encounters or Boss Encounters. Add an encounter and edit its grid. Manual mode exports team, terrain and obstacle grids. Automatic mode keeps enemy and player positions and leaves terrain generation to the runtime.
3. Battle rules apply to the whole fight or an individual enemy. Authored ranks 1–8 map to native ranks 0–7. An explicit native override takes priority. Character support for ranks and effects varies. Imported placeholder modifiers are preserved.
4. Turn on **Show developer information** to see exact Lua, the active package, enemy IDs and native ranks. When validation fails the panel labels the unfinished draft as JSON. Preview values precede Tiled and runtime overrides.
5. **Download area ZIP** writes only `encounters/<BaseArea>.lua`. Extract it at the server root or use **Lua only**. Back up your original area definition. The existing server handles package registration and character preloading.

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

The importer reads literal tables and local table references without executing Lua. Unsupported scripts are reported in Project and excluded from batch exports. The root rewards.lua helper is skipped. The supplied Endless Runner logging helper is retained in server workspace exports. Regenerating a changed area uses the supported Beta schema and can change formatting or omit custom fields. Unedited area scripts keep their original source. For the initial DEBUGLIB migration use the matching shared-package server patch.

## Beta mission tools

Open **Beta → Project**, choose a server and select a mission map. Switch to **Bots**. Use the search field to find the name, template or numeric ID of a point. Edits stay in the open page while switching tabs. Download before closing the page.

- **Bots** edits Bot Config points. Choose one of the 131 registered overworld templates, HP, healing, rank, movement, targeting, effects and scales. Select an existing attack in each slot or use **Create and link Attack 1**. Choose First Valid or Cycle. Configured attacks activate the server’s patterned attack AI. A bot-wide damage value overrides individual values.
- **Attacks** builds Attack Config points from AirMan, Cannodumb, Piranha, Quaker or Swordy. Edit the mask, targeting, motion, effect, timing and damage. Switch between telegraph and stages for local mask previews. Each linked bot can override the base profile. The preview excludes terrain, runtime facing and mission defaults.
- **Encounter configs** links the mission to named battles or weighted pools with up to nine entries. Load the area Lua in Encounter editor to populate name suggestions.
- **Panel links** connects placed Boss Dark Panels, Dark Holes and buffed viruses to bot and encounter configs. Existing links can be shared. Duplicate a config and change the link for a single panel to isolate edits.
- **Defaults** assigns a fallback Bot Config for all enemies or a category. Placed values take precedence over bot values, then category and global defaults.
- **Show developer information** displays the selected point's serialized XML plus available bot metadata and computed profiles. The area encounter editor shows the exact Lua separately.

**Download TMX** exports the map with its existing filename. Back up the original before placing the copy in the same server folder so relative assets still resolve. New points are placed above the map on an existing object layer. You may reposition config points in Tiled. The editor does not move existing panels. Use **Export changes** to download both map and Lua edits together.

**New draft** starts a portable set of configs. Save as JSON, then open the destination server, select the map and choose **Import combat configs** to append configs with remapped IDs. Link them to panels before saving the map. A JSON project is editor data, not a server asset.

These tools use the existing CombatAPI and Nebulous Liberations schemas from server(3).zip. They configure registered templates and profiles. New Lua AI implementations, original animation assets and additional base profile registrations require separate server work. Stable's older template and combat pack formats remain separate.

## Maintenance

Run `python tools/update_site_version.py` before publishing. Run each tests/*.test.js with Node. v21-export.js contains shared schema validation only. No separate V2.1 package generator is required.
