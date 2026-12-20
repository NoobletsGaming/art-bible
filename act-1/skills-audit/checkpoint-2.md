# Act I · Second checkpoint review

[Original register](README.md) · [Rerun output](checkpoint-2.txt) · [Rerun fingerprints](checkpoint-2.tsv) · [Game #254](https://github.com/NoobletsGaming/strawberry-hollow/issues/254) · [Source #3](https://github.com/NoobletsGaming/source-art/issues/3)

**Guidance corrected, owner review pending.** Checkpoint 1 was approved and pushed as 35aca91. This review covers the 14 staged game files on top of that commit, patch SHA-256 023b1b959f1d89710fbe57d4bef0ca4d15562824f6a30ba0f4a689bb2da69ed7. Source-art fd7e31c is local. The original audit at 6ce78b2 remains the comparison baseline. The captured HEAD alone does not include staged changes. Use the fingerprints for exact content.

## Repeated checks

- Ran the [audit commands](evidence.md) over 258 files. The 26 changes include the two new handoff guides, changes to instructions and linked references, and baseline differences in the scene generator and source coverage report. Neither of those last two files was edited by this work. Direct script examples dropped from ten to zero. Missing local Markdown paths dropped from three to zero. The runner regression covers examples, local skill paths and approved heights, with negative controls for a missing link and reversed heights.
- Rebuilt V with npm run volume-five. All 183 records and 762 scene/ID combinations across 16 manifests passed. Confirmed 57 approved pairs, no outstanding isolation or inspection requests. The three [rehearsals](measurements.md) still agree on the trifold, bank anchors and Pip beside Chibi. No camera mark, physical reach or in-game standing height was approved by this check.
- Repeated the isolated Blender 5.2.5 LTS to Godot 4.7.2 transfer. Nine joints, eight materials, no images and both clips retained. Both sampled poses changed. Configured renderer Mobile, runs headless on macOS. No physical-device, visual or exported-game claim.
- Scratch woodland export retained all 52 model keys. All 44 common texture files matched byte for byte. The 13 additional texture keys are valley_ground entries included by the exporter. For the two strawberry plants the scratch recipes write zero where the existing recipes omit vertex_tint. After applying the importer’s default of zero all 52 material dictionaries match. This explains the metadata difference. The documented 5.3 toolchain and rendered parity remain unverified. No runtime library replacement.
- Ran protected tests with disposable outer HOME using tests/run_all.gd and --only. The protected command regression, manual expressions, expression interruptions, nested FSM portability and world chunk streaming passed. The two FSM demonstrations, benchmark and throwaway journal preview exited successfully through tools/launch.gd. Engine shutdown still reports resource leaks. The test logs reported no save-folder changes.

## Outstanding decisions

1. Both desktop and simulated touch menu runs reproduce [#190](https://github.com/NoobletsGaming/strawberry-hollow/issues/190) at Tab from Atlas zoom. Normal end-to-end entry remains unverified.
2. Two source references share one absent file in a clean source worktree. The original working copy still resolves ChibiRunner-Revision21.blend for cast.chibi and cast.chibi.trainers. Preserve it with provenance and confirm a reproducible handoff before using it. It was neither copied nor published.
3. Approve or return checkpoint 2 separately from production readiness. Recheck on integrated revisions, record the owner’s decision on [#24](https://github.com/NoobletsGaming/art-bible/issues/24) and retain untested movement, player comfort and collision checks in the approved queue.
