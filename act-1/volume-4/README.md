# Act I · Volume IV · Shared asset catalogue

[Read Volume IV](../../act-1-volume-iv.html) · [Review issue #22](https://github.com/NoobletsGaming/art-bible/issues/22) · [Scene direction #20](https://github.com/NoobletsGaming/art-bible/issues/20)

This catalogue carries the approved Act I direction into reusable asset briefs. Chibi is 5 cm tall and Pip is 4 cm tall after the change. The full-size home and world retain their normal dimensions. Study images establish visual direction. Existing source and game candidates require inspection before reuse.

## Catalogue

- [Cast](cast.tsv) covers characters, creatures, clothing, expressions and movement.
- [Home](home.tsv) covers the house interior, furniture, handheld props and lunch.
- [World](world.tsv) covers the neighbourhood, woodland, plants and outdoor props.
- [Presentation](presentation.tsv) covers visual staging and the development card.
- [Sound](sound.tsv) covers voices, ambience, music and foley.
- [Scene inputs](scenes.json) describe each scene and its checks.
- [Scene manifests](manifests.json) list the catalogue IDs consumed by each scene.
- [Isolated asset template](template.md) defines the future folder and brief.

## Inventory and review

Each TSV row has a stable ID, name, owner, status, source, scenes, variants, specification and check. Source paths use `art:` for this repository, `source:` for the source-art checkout and `game:` for the game checkout. Separate multiple paths with `|`. Paths are relative to their respective repository roots.

Use `reusable` when the candidate has been inspected and fits. Use `revise` when an inspected candidate needs changes. Use `review` for an unverified candidate and `missing` when a production asset is still needed. Concept references may accompany any status. Record an inspection before changing a candidate to reusable.

Read the scene manifest, look up each ID and inspect the referenced source. Check dimensions, materials, state changes and the scene acceptance check. Reuse a suitable asset across scenes. Record a revision or a missing asset in the catalogue before commissioning work. Missing records can describe cues or off-camera work and do not automatically require isolated artwork. Door detours and the return to the window use the same home, gear and brochure IDs as the direct route.

## Reference and production status

The `concept` column records the available visual direction. `approved` means a specific design choice is recorded, `reference` means a study illustrates the idea, and `brief` means the direction is written. Approval of an art direction does not establish that a model fits.

The `isolation` column records the next reference decision. `ready` requires a genuine isolated render and its prompt, `needed` calls for a distinct reference, `covered` names a shared parent or sufficient existing study in the evidence, `defer` postpones a reference, and `na` applies to nonvisual work or actions without a separate image. A scene illustration alone does not qualify as an isolated pair. Consult [the reconciliation report](reconciliation.json) for the inventory evidence and outstanding checks.

## Reading the evidence

[Candidate measurements](measurements.md) record read-only Blender measurements for all nine conditional references and supporting meshes.

The local inventory compares Volume IV at `126655b` with source-art at `3e16c99` and the working game checkout based on `75dedb6`. A file match establishes a candidate. Each row records the specific finding in `evidence`. Animation clips, typography and other runtime references still need a fit check where marked for review. Blender source contents and GLB metadata were inspected for cast candidates. No game import, pose test or production approval was performed. The local Chibi Revision 21 master is untracked in the source checkout and needs preservation before production use.

Each manifest includes optional detours, carried props and controls over absence. For example, the truck entry in 07 means the space where it stood must be clear. The closed rooms in 03 describe the layout. Defer their contents unless they become visible. A missing record means no suitable match was identified in this pass. Check existing bundles again before creating anything.

## Choosing the next reference

[Compare all nine candidates](candidate-review.html) with the approved studies. The 53 primary pairs are approved. Batch K adds three approved pairs for Pip, the hiding leaf and the web. Spider B brings the total to 57. C remains a future appearance option. See the [visual continuity audit](continuity.md). The other six have sufficient studies. Trial reuse still requires a placement check.

[Open the isolation list](../../act-1-volume-iv.html#isolation-queue) to see the distinct sheets proposed for Step 3. [Inspect candidates first](../../act-1-volume-iv.html#isolation-review) lists references whose need depends on an existing asset. Retire a proposed sheet if the candidate supplies the required views. The unlit and lit sigil share one sheet. The reflection belongs on the television sheet. Use the existing six-contact plate for animation.

The game labels its temporary furniture and props as replacements in `assets/temp_placeholder/README.md`. A matching placeholder supplies evidence of how the object is used. It cannot qualify the production artwork as reusable. Check the actual masters before authorising any new commission.

## Building the reader

Run `npm run volume-four` from the book root. The builder writes `act-1-volume-iv.html`, `Act-1-Volume-IV.pdf`, `act-1/volume-4/manifests.json` and `act-1/volume-4/reconciliation.json`. Check the scene references, duplicate IDs, local paths, screen layouts and print pages after changes.

## Production sequence

Follow the [skills audit in #24](https://github.com/NoobletsGaming/art-bible/issues/24) after Volume V and before implementation. Review the current rules, dimensions, tooling and verification steps against the approved books. Update affected skills and repeat the relevant checks when decisions change.

Use [the isolated asset brief](template.md) for later production. Work in one dedicated chat per asset with no generation subagents. Keep original studies local and preserve their prompts. Asset generation and publication remain separate approval decisions.
