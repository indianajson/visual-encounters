# Visual Encounters Beta

Merge the workshop files beside index.html and publish the whole site as usual. For local use, serve the folder over HTTP, for example with python3 -m http.server 8000, and visit http://localhost:8000/. Keep the mods folder accessible. The original site loads jQuery and Select2 from their existing CDNs.

## Authoring

Choose **Beta** next to V2.1 format. These tabs share one editable project, so you can switch directly from a loaded V2.1 area. Export a backup before loading another project. Legacy and both template workshops keep their existing workflows. Use **Beta** when downloading to preserve parser, facing and effects.

1. Load an area Lua file or enter the base Tiled area name, choose a target and add an encounter. Check the target after import, especially for older Runner areas with standard package paths.
2. Use the existing 6 × 3 grid, categories, HP, rewards, rank and field controls. A grid rank of 1–8 is normal. A native override of 0–7 takes precedence. Repeated enemy slots are expanded into independent records.
3. In **Battle rules**, select **Whole encounter** to apply PLAYER, ENEMY or ALL effects. Pick a specific enemy by name and grid square for individual effects, facing and native rank. Remove an effect using its own row. HP bug and regeneration accept a positive HP amount and interval in frames. Blank turns means the whole battle. First-turn invincibility always expires after one turn. Native support varies by character. Damage multipliers and imported attack directions can be placeholders.
4. Choose **Download Beta drop-in ZIP**. Lua only exports just the area definition. The editor accepts literal Lua tables, not arbitrary executable Lua. The known Runner logging callback can be omitted with confirmation. Preserve custom code separately.

## Deployment

Extract the generated drop-in at the server root. Keep the inner ZIPs intact. Review INSTALL_BETA.md before replacing shared files or character mods, especially if you have custom versions. The export assumes the current server with the shared asset hint and encounter dispatch. No service or server installer is changed.

| Target | Package under assets/ezlibs-assets/ezencounters/ |
| --- | --- |
| EZEncounters | ezencounters.zip |
| Endless Runner | ezencounters-runner.zip for fights using only Boomer, WindBox, Quaker and Fishy. Other fights use ezencounters.zip. A mixed area includes both. |
| Nebulous Liberations | ezencounters-liberation-<area>.zip with a unique package ID, local AirMan and Roll, no battle rewards and three Freedom turns by default |

The shared standard package requests the full catalog, so even a single fight can produce a large ZIP. The compact Runner package requests four aliases. Liberation defaults to selected enemies. Full catalog mode is optional. Disable hosted character copies only when matching dependencies are installed. The manifest always lists them.

Beta packages include the revision 5 shared modules and embedded fallbacks. The catalog includes Powie2 and restores Shaker and Breaker registration in the supplied Quaker archive. A new Liberation area may need its filename added to INVINCIBLE_PACKAGES in player_session.lua to receive the overworld invincibility reward. The exact entry is in the generated guide. Maps, floor logic, enemy templates and attack templates remain separate.
