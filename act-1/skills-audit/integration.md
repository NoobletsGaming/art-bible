# Integration review · Act I

The owner approved both game checkpoints. [Game PR 257](https://github.com/NoobletsGaming/strawberry-hollow/pull/257) merged as 9604823. Game issue 254 is closed and Verified. The tree matches the reviewed issue branch. Source-art corrections are local at fd7e31c pending explicit push approval.

## Reproducibility

The repeat inventory against game 9604823, source-art fd7e31c and art-bible fd48fa6 matches all 258 [review fingerprints](checkpoint-2.tsv). Zero broken local documentation paths and zero direct Godot script examples were reported. The protected command regression and My Worlds flow passed on the merge with disposable outer profiles. Godot still reports shutdown resource leaks.

The private [Revision 21 recovery](https://github.com/NoobletsGaming/source-art/issues/4) contains 14 files, including both Blender sources and the export procedure. Archive SHA-256 is `673047ee954d48e2f0b7baa9f90a4783de7c3c0be275e0e1fcb2489e80f63992`. After restoring to a clean source checkout, all source paths and 57 pairs resolved. A checkout alone still needs the private recovery copy.

With Blender 5.2.5 LTS the rebuilt file matched the original c1f096d game GLB byte for byte. Its SHA-256 is `1e0db4abd0ccec2c7e9d5b1688adb1c99e608bd2cf66b964b4dd84272dbaee05`. All 64 joints and 36 animations survived. No production master was replaced or published.

## Pending

- [Atlas 190](https://github.com/NoobletsGaming/strawberry-hollow/issues/190) still needs an owner decision on Tab order and both general menu runs. Passing My Worlds alone does not clear this gate.
- Keep the runtime woodland library unchanged pending a rendered comparison before any replacement. The metadata differences are explained in the [second checkpoint](checkpoint-2.md).
- Authorise source-art publication separately. Record production readiness on [the parent issue](https://github.com/NoobletsGaming/art-bible/issues/24) before starting terrain work.
