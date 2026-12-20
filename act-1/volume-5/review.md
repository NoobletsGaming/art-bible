## From a brief to a game issue

**Start only after readiness.** Search existing issues and the project board in the owning repository. Link the art decision and upstream dependencies. Open a scoped task if needed. Copy one area seed, then narrow it to the approved change. Specify the player outcome, starting paths, outputs, exclusions, checkpoint count, tests and owner decision. Start in Backlog. Confirm the plan before Ready.

**Routing.** Recheck the repository instructions at dispatch. The current game workflow requests GPT-6.2 Sol High for new orchestration chats and GPT-6 Luna Max for approved implementation. Disclose unavailable configurations before substitution. Keep the separate single-chat art exception intact. The four external review roles have no game write access.

**Work.** Assign the issue and use its own worktree. Game tasks use feat/ID-title_in_underscores and bugs use fix/ID-title_in_underscores. Post branch, next action and checkpoint. Keep one status label synchronized with the board and read both back. Use Blocked with a reason and recovery step when necessary.

**Close the loop.** Check off actual completed work in the issue body. Post changed paths, commands, evidence, outstanding checks and review decision. Deliver through a PR to the default branch. Use Refs for a partial handoff and Closes for completed scope. Mark the PR ready before Review. Return changes to the same branch, repeat checks and resubmit. Verify owner approval separately. Confirm merged, closed and Verified states. Never publish art drafts by implication.

---

## Protect the project

**Ownership.** Art-bible holds decisions and references. Source-art holds editable masters and regeneration inputs. The game owns runtime resources, shared features and level placements. Link changes across repositories by ID and commit. Do not overwrite the untracked Chibi Revision 21 master. Confirm preservation and ownership before any rebuild.

**Blockout.** Agree survey north, origin, units and vertical datum before transfer. Check two known landmarks and a measured test object in the running scene. Record any coordinate transform explicitly. At a metre-based scale 5 cm is 0.05 m and 4 cm is 0.04 m. Check the active miniature presentation before applying a scale factor. Avoid double scaling the camera, collision and sound.

**Integration.** Reuse shared features. Levels own placements and local tuning. Check the generator before editing generated scenes. Keep UID and import companions together. Prefer the existing Terrain3D workflow. Register a shared placeable once where appropriate. Record import settings, licence, pivots, materials, collision, rig and dependencies. Verify a clean import and exported pack.

**State.** Name the owner of pickup, outfit, invitation and control transitions. Define what survives exit and return. Keep time under the existing world authority. No local clock or independent save file. Propose a read-only diagnostic on the issue only if a failure cannot be reproduced reliably with ordinary input.

---

## Verify what the player experiences

**Baseline.** Record actual engine version, renderer, device, build, resolution, aspect ratio, controls and save profile. The inspected project specifies Godot 4.7 and Mobile. Recheck both at implementation. Start at the title and use the normal route when available. If the destination is absent, mark end-to-end verification blocked. A fixture can establish a contact only.

**Protected runs.** From the game root use the installed executable and the current project launch instructions. The runner isolates tests. The launcher supplies a throwaway profile. Never run a scene or probe directly against the real save.

```sh
godot --headless --path . --script res://tests/run_all.gd
godot --headless --path . --script res://tools/launch.gd --
```

**Matrix.** Repeat on desktop and landscape touch. Run direct, lingering and return-home paths. Hold an input through the photo, recovery and end card. Check release and fresh press. Record elapsed play separately from deliberate idle, mandatory sequences and optional detours. Test muted and with audio. Recheck exported resources and text at the smallest supported view.

**Failure report.** Include the initial conditions, exact input sequence, first divergent frame, expected and actual control, capture and reproducibility. Retest the original case and an adjacent transition. Keep tests skipped for lack of hardware visible.

---

## The decision before production

**Story review.** Ask a fresh viewer what Chibi tried to share, what she expects at four and why she smiles. Record their words before explaining anything. Check for accidental answers about magic, the butterfly or time.

**Visual review.** Compare matched frames and the approved pair. Record composition, scale and materials separately. Leave a movement question open until footage exists. Review the spider’s approach, web and close-ups with willing sensitive players before making accessibility claims.

**Implementation review.** Require live control, collision, state, timing, sound, input and performance evidence. Passing the book checks below says nothing about those runtime results.

**Next checkpoint.** After owner approval of [#23](https://github.com/NoobletsGaming/art-bible/issues/23), open the [skills audit](https://github.com/NoobletsGaming/art-bible/issues/24). Inventory instructions, examples and validation scripts by owner and revision. Record old rule, approved source, correction or open decision, evidence and reviewer. Resolve discrepancies in the owning repositories.

Rehearse a house prop, a landmark across scales and a character. Check one export round trip, scale and axes, safe launch, world ownership and controls. Obtain an explicit production readiness decision. Revisit affected skills whenever a size, method or dependency changes.
