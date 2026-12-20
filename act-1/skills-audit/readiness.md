# Act I production readiness review

The survey and route plan are ready for owner review. Hold manual terrain editing until the editor check below passes. No production world has been created. This review supersedes the pending list in [integration](integration.md).

## Integrated guidance and sources

Game PR 257 (9604823) and source-art PR 5 (cf4e24c) merged. With art-bible c48065d and game 855df05, run `python3 tools/audit-skills.py --game GAME --source SOURCE` after restoring the private Revision 21 backup as described in the integration review. All 14 backup checksums passed. The 258 inputs had no missing links or unsafe direct launch examples. Only the Rooftop generator fingerprint changed since checkpoint 2, explained by the pickup group in #253. All 57 reference pairs and catalogue source paths resolved. A clean checkout still requires private restoration.

`npm run volume-five` passed with 183 assets, 16 manifests, 762 scene and asset associations and 33 pages. Retain the runtime woodland library. The 44 common maps match byte for byte and all 52 recipes agree at default zero vertex tint. Compare renders before replacing assets, including the 13 extra ground maps.

## Game verification

On macOS Godot 4.7.2 run each name with `godot --headless --path . --script res://tests/run_all.gd -- --only NAME`.

- test_menu_level_flow and test_atlas_my_worlds_flow passed on desktop and with appended `-- --mobile-menu`. The latter suite covers both availability states. Menu coverage includes forward and reverse focus, controller pins, Rooftop launch, pause, resume and replay. [PR 266](https://github.com/NoobletsGaming/strawberry-hollow/pull/266) changes tests only and awaits review. Physical touch remains untested. Existing Jade binding and shutdown warnings remain.
- test_woodland_world_template and test_woodland_terrain_resculpt passed with one engine error line each. Portable snapshots and collision after in-memory height edits passed.
- Headless import and a fresh graphical editor at 1152×720 on Apple M1 Metal Forward Mobile both logged Terrain3D slider initialisation errors. SimpleGrassTextured and PhantomCamera also reported errors. Exit code zero alone cannot confirm usable controls.

## Before building

Review PR 266 and record the owner decision on art-bible #24. Verify the slider and sculpt, save, reload and collision on disposable terrain under [issue 267](https://github.com/NoobletsGaming/strawberry-hollow/issues/267). Then begin with survey geometry, checking the bedroom sightline, intact field loop and woodland approach before dressing. Preserve the scale transition to 5 cm Chibi and 4 cm Pip.
