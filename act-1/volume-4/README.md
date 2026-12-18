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

Read the scene manifest, look up each ID and inspect the referenced source. Check dimensions, materials, state changes and the scene acceptance check. Reuse a suitable asset across scenes. Record a revision or a missing asset in the catalogue before commissioning work. Door detours and the return to the window use the same home, gear and brochure IDs as the direct route.

## Reading the evidence

The local inventory compares the study checkout at `e4ecb07` with source-art at `3e16c99` and the working game checkout based on `75dedb6`. A file match establishes a candidate. The three reusable text records preserve exact copy. Animation clips, typography and other runtime references still need a fit check. The proposed revisions describe where to start that review. No model was imported, posed or approved for production in this pass.

Each manifest includes optional detours, carried props and controls over absence. For example, the truck entry in 07 means the space where it stood must be clear. The closed rooms in 03 describe the layout. Defer their contents unless they become visible. A missing record means no suitable match was identified in this pass. Check existing bundles again before creating anything.

## Building the reader

Run `npm run volume-four` from the book root. The builder writes `act-1-volume-iv.html`, `Act-1-Volume-IV.pdf` and `act-1/volume-4/manifests.json`. Check the scene references, duplicate IDs, local paths, screen layouts and print pages after changes.

## Production sequence

Follow the [skills audit in #24](https://github.com/NoobletsGaming/art-bible/issues/24) after Volume V and before implementation. Review the current rules, dimensions, tooling and verification steps against the approved books. Update affected skills and repeat the relevant checks when decisions change.

Use [the isolated asset brief](template.md) for later production. Work in one dedicated chat per asset with no generation subagents. Keep original studies local and preserve their prompts. Asset generation and publication remain separate approval decisions.
