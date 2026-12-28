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

## Beta mission tools

Open **Beta → Bots → Open TMX / project** and select the actual mission map from the server's areas folder. Use the search field to find the name, template or numeric ID of a point. Edits stay in the open page while switching tabs. Download before closing the page.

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
