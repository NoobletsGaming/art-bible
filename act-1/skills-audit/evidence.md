# Repeating the audit

[Findings](README.md) · [Snapshot](checks.txt) · [Inventory](inventory.tsv) · [Three rehearsals](measurements.md)

## Static checks

Set GAME and SOURCE to the checkout roots and run from the approved art-bible worktree.

```sh
python3 tools/audit-skills.py --game "$GAME" --source "$SOURCE"
npm ci
npm run volume-five
```

At the recorded revisions 256 inputs were indexed. The Python report compares SHA-256 digests, tests Markdown paths in first-party guidance, flags direct script examples and checks plan lengths, bank heights and the seven linked rehearsal rows. It checks the presence of referenced paths across repositories and isolated pairs. It does not certify every code snippet, URL, imported material, rendered pose or third-party example. Inspect the reported failures even when the command completes. Compare a proposed inventory with the reviewed baseline before replacing it.

```sh
python3 tools/audit-skills.py --game "$GAME" --source "$SOURCE" --inventory > "$SCRATCH/proposed.tsv"
diff -u act-1/skills-audit/inventory.tsv "$SCRATCH/proposed.tsv"
```

Volume V rebuilt under Node 26.13.1. 33 pages, 183 records, 16 manifests, 762 combinations, 57 isolated pairs. Both preparation queues empty. All listed source paths resolved. Three local documentation paths failed and ten direct commands require correction. No unsafe example was executed.

## Scratch export and import

Use empty scratch locations outside all repositories. On this Mac BLENDER and GODOT were the executables in the applications’ Contents/MacOS directories. The scripts here are evidence for this legacy sample only. They select the one mesh and one rig in the test file. Review selection if that source changes. Keep the source blend out of the Godot import directory. The first mixed-directory trial could not load the GLB after an editor Blender-path error. An earlier launcher copy lacked its sandbox dependency. Both setup problems were corrected for the successful run below.

```sh
set -eu
BOOK=$PWD
SCRATCH=$(mktemp -d)
mkdir -p "$SCRATCH/isolated/tools"
cp "$SOURCE/resources/characters/pip/PipFairy.blend" "$SCRATCH/"
cp act-1/skills-audit/probe/inspect.py "$SCRATCH/"
cp act-1/skills-audit/probe/probe.gd "$SCRATCH/isolated/"
cp "$GAME/tools/launch.gd" "$SCRATCH/isolated/tools/"
cp -R "$GAME/tools/sandbox" "$SCRATCH/isolated/tools/"
cd "$SCRATCH"
"$BLENDER" -b --factory-startup --disable-autoexec PipFairy.blend --python-exit-code 1 -P inspect.py
cp pilot.glb isolated/
cd isolated
printf '[application]\nconfig/name="Scratch24"\n[rendering]\nrenderer/rendering_method="mobile"\n' > project.godot
"$GODOT" --headless --path . --script res://tools/launch.gd -- -- --headless --import
"$GODOT" --headless --path . --script res://tools/launch.gd -- -- --headless --quit-after 8 --script res://probe.gd
cd "$GAME"
"$BLENDER" --background --factory-startup --disable-autoexec --python-exit-code 1 --python tools/export_woodland_assets.py -- --source-root "$SOURCE/resources" --output-root "$SCRATCH/woodland"
cd "$BOOK"
```

Blender 5.2.5 LTS reopened the exported GLB with nine bones and both named clips. Scene unit scale was approximately 0.01. Godot 4.7.2 stable ed1daf0bf imported the GLB and returned nine bones, eight surfaces and raw mesh span (63.41292, 61.49444, 35.58646). Anim_Pip_Celebrate and Anim_Pip_HoverWave each exposed nine tracks. Bone index 1 changed between the first sample and 40% of each clip. This proves motion survived this transfer. It does not validate every joint, the K1 appearance, the actor wrapper, neutral height or game lighting. This was headless, with Mobile configured. No rendered viewport, device timing or production save was used.

Woodland scratch export exited successfully. All 52 model keys agreed with assets/environment/woodland/manifest.json. All 44 existing texture keys had the same paths, and the scratch manifest had 57 texture keys. Fifty material dictionaries matched. Inspect vertex_tint in forest/strawberry_plant.glb and forest/strawberry_plant_v2.glb. Source provenance strings differ across the older and newer layouts. Never replace the library from this run. Validate with the prescribed toolchain before attributing the changes.

## Protected examples for the correction issues

Use the project runner from the game checkout. These are proposed replacements for review in game #254. No game suite was run in this planning pass.

```sh
"$GODOT" --headless --path . --script res://tests/run_all.gd -- --only test_menu_level_flow
"$GODOT" --headless --path . --script res://tests/run_all.gd -- --only test_menu_level_flow -- --mobile-menu
"$GODOT" --headless --path . --script res://tests/run_all.gd -- --only test_world_chunk_streaming
```

Use tools/launch.gd with a throwaway profile for non-test demonstrations. Review outputs written outside user storage separately. Run authoring examples that write files only in an approved scratch worktree. Verify normal title flow, shared input, simulated touch, real device, export and fixed camera views on their own issues.
