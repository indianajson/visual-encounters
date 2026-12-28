# VisualEncounters

Extract into a clean website folder. Open index.html to edit locally. For Stable mod downloads, serve this folder over HTTP with your existing web host or run `python -m http.server 8000` and open http://localhost:8000/. The editor includes jQuery, Select2 and JSZip locally.

## Stable

The original format, load/save controls, rank lists, mod downloads and battle grid are preserved. Use the Stable tool row for Enemy and Attack Template Workshops. The Combat Pack Workshop V3 link stays in the original toolbar. Stable mod downloads belong to the original workflow. Keep them separate from the current server installation.

## Beta

1. Load a Lua area or enter its base Tiled name and choose the target. Beta reuses the prior V2.1/Beta draft. Stable keeps its own configuration. Save a copy before replacing a draft.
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

The importer reads data tables without executing Lua. It asks before dropping the known Runner logging callback. Keep any custom functions separately. For the initial DEBUGLIB migration use the matching server patch, which preserves the original area file's layout.

## Beta project browser

Select **Beta → Project**. Use **Open server folder** to scan the selected folder and subfolders, or choose **Open project / TMX / ZIP** for a server ZIP, Tiled project, map, or multiple files. Processing runs locally in the browser. Individual file selections expose filenames only. Select a folder or ZIP for nested paths and duplicate filenames.

A Tiled project describes folders and property types. Browsers require separate access to sibling files. If you open only CyberSpace.tiled-project, follow with the server folder or archive. A folder or ZIP containing both opens in one step. When several Tiled projects are found, the shortest project path is selected and you can open another project file separately without replacing the maps.

Search the area list or filter to maps containing combat objects or edits. Review layer contents, inspect the project's classes and enums, and select an editor for the active map. The editor keeps the server-supported CombatAPI choices. Project metadata is read-only. This workspace edits mission objects and does not replace Tiled's terrain painter. The separate Lua encounter draft is unaffected by switching maps.

- A dot indicates unsaved edits. A check indicates an exported edit. Edited maps remain in the edited set until you replace the workspace.
- Download the current TMX or use **Export edited maps** or **Export all maps**. These ZIPs contain only map files. Untouched maps retain their original contents. The editor strips the outer server directory when it wraps areas/.
- Switching maps keeps edits in memory. Export before reloading or closing. Back up your maps before applying the download.

## Beta mission tools

Open **Beta → Bots → Open project / TMX / ZIP** and select the actual mission map from the server's areas folder. Use the search field to find the name, template or numeric ID of a point. Edits stay in the open page while switching tabs. Download before closing the page.

- **Bots** edits Bot Config points. Choose one of the 131 registered overworld templates, HP, healing, rank, movement, targeting, effects and scales. Select an existing attack in each slot or use **Create and link Attack 1**. Choose First Valid or Cycle. Configured attacks activate the server’s patterned attack AI. A bot-wide damage value overrides individual values.
- **Attacks** builds Attack Config points from AirMan, Cannodumb, Piranha, Quaker or Swordy. Edit the mask, targeting, motion, effect, timing and damage. Switch between telegraph and stages for local mask previews. Each linked bot can override the base profile. The preview excludes terrain, runtime facing and mission defaults.
- **Encounter configs** links the mission to named battles or weighted pools with up to nine entries. Load the area Lua in Encounter editor to populate name suggestions.
- **Panel links** connects placed Boss Dark Panels, Dark Holes and buffed viruses to bot and encounter configs. Existing links can be shared. Duplicate a config and change the link for a single panel to isolate edits.
- **Defaults** assigns a fallback Bot Config for all enemies or a category. Placed values take precedence over bot values, then category and global defaults.
- **Show developer information** displays the selected point's serialized XML plus available bot metadata and computed profiles. The area encounter editor shows the exact Lua separately.

**Download TMX** exports the map with its existing filename. Back up the original before placing the copy in the same server folder so relative assets still resolve. New points are placed above the map on an existing object layer. You may reposition config points in Tiled. The editor does not move existing panels. If you changed area encounters too, export their Lua separately.

**New project** starts a portable set of configs. Save as JSON, then open the destination TMX and import the JSON to append configs with remapped IDs. Link them to panels before saving the map. A JSON project is editor data, not a server asset.

These tools use the existing CombatAPI and Nebulous Liberations schemas from server(3).zip. They configure registered templates and profiles. New Lua AI implementations, original animation assets and additional base profile registrations require separate server work. Stable's older template and combat pack formats remain separate.

## Maintenance

Run `python tools/update_site_version.py` before publishing. Run each tests/*.test.js with Node. v21-export.js contains shared schema validation only. No separate V2.1 package generator is required.
