# Act I · Skills audit and production gate

[Final production readiness review](readiness.md)

[Integration review and remaining decisions](integration.md)

[Checkpoint 2 rerun and pending decisions](checkpoint-2.md)

**Original findings · Hold production.** The owner approved Volumes I–V, the continuity audit and the proposed queue. This review found instructions that could expose a real save, obsolete terrain links and a unit conversion that cannot prove character height. The game and source-art owners still need to approve, correct and retest those workflows. No level or production asset was changed.

[Parent #24](https://github.com/NoobletsGaming/art-bible/issues/24) · [Game #254](https://github.com/NoobletsGaming/strawberry-hollow/issues/254) · [Source art #3](https://github.com/NoobletsGaming/source-art/issues/3) · [Measured handoffs](measurements.md) · [Evidence and reproduction](evidence.md) · [Inventory](inventory.tsv)

## Scope and ownership

Reviewed by Codex against the owner-approved art-bible 8ccecc1, game 75dedb6 and source-art 3e16c99. Hashes record actual files, including local edits. The game checkout was behind its cached origin/main efaa212. Its skills and the inspected reference guides had no diff against that ref. Both production checkouts had unrelated changes. Rebase the review on current working revisions before implementation. Protect the untracked Chibi Revision 21 source.

The inventory maps each path and digest to the repository responsible for it. The game lead reviews project instructions, Chibi skills, linked technical references, generators and validation. The art lead reviews the three source skills, masters, palette and export handoff. The creative lead owns the five volumes, templates, prompts and examples. Owner review is pending. Generic maintenance and migration skills are listed for provenance. The game is not undergoing an engine migration. External vendor libraries and optional third-party skill collections are outside this project-specific certification.

## Discrepancy register

| Priority and reviewer | Evidence and prior guidance | Required correction and acceptance |
|---|---|---|
| Stop · game verification | [Ten direct script examples](checks.txt) conflict with the safeguard in game AGENTS.md, including both menu tests. | Use the isolated runner for tests and launcher for probes. Inspect nested fixtures separately. Verify protected desktop and touch examples. A sandbox check refusing a direct launch does not make the example valid. |
| Stop · world authoring | chibi-blender-terrain points to two missing files under levels/first_steps/terrain. Source AGENTS and the flower skill still say Scene Builder. | Use features/terrain/woodland/README.md and woodland_terrain_material.tres. Use Designer Mode for trusted placement or compose the shared scene directly. Recheck all local links. |
| Stop · rig and source | Both creature skills describe a 0.01 visual child for legacy Pip. The imported span includes hair and wings. [III](../volume-3/small.md) specifies standing height. | Scope the wrapper to that export. Verify the actual neutral landmarks and contacts below. Keep the existing pilot intact. Make conditional reuse explicit. |
| Hold library replacement · export owner | Woodland guide specifies 5.3. Local 5.2.5 LTS scratch build succeeds with 13 additional texture keys and two changed material recipes. | Compare with the documented toolchain and baseline inputs. Review both strawberry tints and extra maps through normal import. Record provenance before accepting a replacement. No evidence attributes the diff to Blender alone. |
| Correct · source art | docs/art-direction.md links an absent full palette under first_steps_moss_review. | Recover the correct original or explicitly label the existing docs/images/flower-palette.jpg as a preview. Confirm species and colour against the approved reference. |
| Correct · production lead | Generic category skills start with pilot assets. They lack a common Act I lookup and approval procedure. | Route through [IV](../volume-4/README.md), [audit](../volume-4/continuity.md) and [V](../volume-5/desk.md). Resolve stable ID, revision and all consumers. Catalogue ID, source library ID and Designer placement ID can differ. Require an explicit mapping and check the trusted catalogue. |
| Correct · character and animation | Legacy sage Pip and the longer-legged spider appear in older sources. The superseded web inset can be mistaken for the default. | Use K1 for plum curls, blossom, yellow petals and four leaf wings. Use B’s two eyes, daisies and eight rounded paws. Reserve C for a future optional appearance. Use the revised web crop. Test the separate hiding leaf, foreleg and dew motion. |
| Clarify · lead | V names a requested Astra exception. The current game instructions specify a different model for new Codex chats and approved implementation. | Apply the owning repository’s current instructions. Do not silently substitute. A dedicated art exception needs one authorised chat, no generation subagents and no parallel corrections. Verify availability before dispatch. A planning role never grants write access. |

## Rules to carry into the revised skills

**Story and controls.** [I](../volume-1/README.md) and [II](../volume-2/README.md) govern intent and player control. Use the actor skill for distinct movement, expression and activity transitions. Read the two neighbouring states. Preserve the optional car observation, photo timer or third request, recalled child, warm distracted adults, interruptible idle and separate dressing choices. Automatic goggles stay on the forehead. No early objective. Follow the butterfly once, preserve the invitation through the home detour, release control at the slip, restore movement after recognition, and require no input for friendship. Check held input, stillness and fresh press after the ending fade on desktop and touch. Keep the development card separate and its destinations configurable.

**World and credit.** The world-authoring, colony and progression skills can coexist with these scenes. The brochure is a single pickup, not a repeatable award. No XP, building permission, help requirement or enchanted marker follows from the clearing. The author-only [time record](../volume-5/continuity.md) governs what may be revealed. Keep the four o’clock drawing as ink. Leave the exact timing boundary open. Preserve WorldClock authority and existing save participants. No stopped HUD, extra clock or durable state owned by a streamed view. Test a return across the invitation boundary. Never send the full reveal in an ordinary craft brief.

**Visual references.** Use Clover B for leaf volume, Park G for planting and composition, Atlas J for geography, and Batch A revision B for yellow siding, porch and door. Keep the compact homes 2–4 m apart, the city in quiet pastel blocks and the pitch empty. F4 B governs blossom scale. The 1980s West Virginia influence does not set an exact year. Keep warm tactile materials, simple silhouettes and small detail visible on approach. Review stills at gameplay size, then close up. No gameplay credit or proof of accessibility from an approved still.

**World workflow.** Preserve Terrain3D’s starter scene and complete region directory as a pair. Repoint the copy before opening. Preserve the shared palette and packed channels, convert DirectX green only where needed, and check ground contact, normals and foliage wind. Starter collision mode 4 is an editor configuration. Verify the game copy and its physics ray separately. Keep terrain residency distinct from gameplay chunks. The local author tool requires a solo authorised revision and a fresh reviewed preview token. It is not a general level writer. Do not use its metre-scale brush to place centimetre contacts.

**Transfer.** A reader can report missing evidence. An asset owner preserves original masters, labels revisions and returns render.png and prompt.md per authorised reference. Reuse existing pairs. Group only genuinely new compatible references. Respect the grouped processor’s protected rows, dry run and native crop checks. Rebuild IV then V. Keep reusable assets in shared features and per-level tuning in placements. Change generators at source, carry UID and import companions, and keep implementation in scoped issues, branches and PRs. Use actual build and renderer evidence. A configured Mobile project is not evidence of a rendered device run.

## Release decision

1. Review the two linked plans. Resolve unsafe examples, missing links, pilot scope, toolchain and routing. Preserve evidence of failures and the fix.
2. Rerun the inventory comparison, validation examples and three handoffs. Review changed hashes before replacing the baseline. Report remaining untested runtime items separately.
3. Ask the owner for an explicit production decision. Only then start the [survey and proxy pass](../volume-5/desk.md). Actual camera, accessibility and collision proof belongs in blockout and subsequent verification. Do not demand completed production art as a condition of starting the blockout.
