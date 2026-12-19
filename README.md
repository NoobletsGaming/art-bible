# Strawberry Hollow · Story, emotion and art

Use [Clover B](artwork/studies/001-woodland-clover/2026-12-13/B.png) for leaf volume and [Park G](artwork/studies/006-park/G.md) for petal shape, planting density and scene composition.

See [Finding the Sweet Spot](SWEET_SPOT.md) for illustrated comparisons and practical review checks.

Start with [our North Star](NORTH_STAR.md). Chibi’s world became frighteningly big before she ever shrank. The first fairy gives her something she has been missing, someone’s time. Chibi already matters before she helps.

Read the [Story Bible](story.html) or its [editable chapters and guidance for future conversations](story/README.md). The [original themes and area narratives](story/04-words-to-keep.md) are preserved together. The ending is open. Continued access to the forest is a creative commitment.

## The Making of Chibi

Open [the illustrated character bible](chibi.html) or [the quick character card](artwork/studies/007-chibi/README.md). [The editable book](artwork/studies/007-chibi/book.md) covers studies 01–07 and the proposed production checks. Each heading pairs a section label and title separated by a vertical bar. Follow with a local Markdown image, notes and a final blockquote. Run `node tools/chibi.mjs` for the offline edition or `npm run books` for all three PDFs. On screen, select an image for the original sheet.

## The Art of a Little World

Open [the illustrated handbook](index.html) in a browser or read [the latest Art Bible PDF](https://github.com/NoobletsGaming/art-bible/releases/latest/download/Strawberry-Hollow.pdf) or [Story Bible PDF](https://github.com/NoobletsGaming/art-bible/releases/latest/download/Story-Bible.pdf). No network, server or other project is needed. Use Contents or the arrow keys. Each numbered mark and detail crop opens a closer look. Escape returns to the page.

### The first edition

Begin with [the Tree of Life](chapters/F1.md), [the fairies’ daily work](chapters/F2.md), [the community](chapters/F3.md) and [the traces of care](chapters/F4.md). These four foundations open the handbook. The original fourteen study numbers stay unchanged.

Seven early paintings and three visual studies guide the book. See [Clover B](artwork/studies/001-woodland-clover/2026-12-13/README.md), [Little acts of care](artwork/studies/002-woodland-friends/README.md) and [The first letter](artwork/studies/003-snail-post/README.md). They describe the feeling we want to preserve and propose ways to judge new work. The paintings are concept references. The interface, restoration and motion chapters propose directions for exploration. They do not establish shipped features or final measurements.

- [Visual language](VISUAL_LANGUAGE.md) is the short written introduction.
- [Chapters](chapters/) holds the editable Markdown for each illustrated study.
- [Originals](artwork/originals/) holds independent, unmodified PNG copies. FirstSteps came from the maps collection, Selfie from the character collection and the other five from the moodboard. Verify the copies from this directory with `shasum -a 256 -c artwork/originals/SHA256SUMS`.
- [Studies](artwork/studies/) is for experiments, starting with the [clover brief](artwork/studies/first-clover.md). Keep original references unchanged. Add dated alternatives, the actual instructions and the decision to each study.
- [Production](artwork/production/) is reserved for reviewed game captures. Include the related concept, build, camera, device, light, review decision and remaining differences.

## Editing the book

F1–F4 are the opening foundations. Copy a numbered Markdown chapter to add a study. The second line contains the subject, exact image filename without its extension and a handwritten question separated by vertical bars. Follow with one opening paragraph, three observations and a closing field question. The two numbers after each observation title locate a point as percentages from the left and top. Keep each block on one line with a blank line between blocks. The template expects landscape images in the same proportions as the originals, with a square layout for Selfie and Woodland clover B. Check new compositions by eye.

Run `node tools/build.mjs` to rebuild index.html. Edit the cover, contents and closing text in that script. The colour strip in study 03 samples the painted Environment Style image, including its lighting. It is a reference for relationships, not a set of shader inputs.

## Publishing editions

On macOS with Chrome and Node 24 or newer, run `npm ci --ignore-scripts` then `npm run books`. Review all three PDFs and commit the source and offline HTML. The PDFs stay outside Git. The Story Bible opens its first narrative chapter with [Chibi’s compact seated reference](artwork/studies/004-unpacked-bedroom/compact.png).

Push a new version tag such as `v0.2.1` on the reviewed commit. The **Publish the books** workflow rebuilds and checks the edition, then attaches all three PDFs to a [GitHub Release](https://github.com/NoobletsGaming/art-bible/releases). Use that release’s source archive for the matching offline handbooks. The download shortcuts in this README point to the latest edition.

## Act 1 · Change can be scary...

[Volume I, narrative direction](act-1.html) pairs the wordless opening with performance notes and the eventual homecoming reveal. [Editable chapters and decision record](act-1/volume-1/README.md) distinguish the chosen story from possible staging.

For the separate review edition, use the Node and Chrome setup above and run `npm run volume-one`. Keep Act-1.pdf beside act-1.html for its download link. The PDF stays outside Git. This review edition is separate from the three published books.

## Act 1 · Scene direction

[Volume II, the fifteen wordless scenes](act-1-volume-ii.html) is the local direction manuscript. [Review the route and editable chapters](act-1/volume-2/README.md). Run `npm run volume-two` with the Node and Chrome setup above to check and print this volume independently. Keep Act-1-Volume-II.pdf beside the HTML to use its download link. The PDF stays outside Git and the published editions are unchanged.

## Act 1 · From car to clearing

[Volume III](act-1-volume-iii.html) maps the route, rooms, sightlines and change of scale. [Open the editable plans and review sequence](act-1/volume-3/README.md). Build this review edition independently with `npm run volume-three`. Place Act-1-Volume-III.pdf alongside the HTML for the download link. The generated PDF stays outside Git.

## Act 1 · Asset catalogue

[Volume IV](act-1-volume-iv.html) lists shared assets and scene requirements. Edit the TSV files and scene notes in [the catalogue](act-1/volume-4/), then run `npm run volume-four` with Node and Chrome. The build regenerates the offline reader, scene manifests and Act-1-Volume-IV.pdf. The PDF stays outside Git.

Art paths are checked against this checkout. Source and game paths are checked against sibling `source-art` and `strawberry-hollow` checkouts when present. Set `SOURCE_ART_ROOT` and `GAME_ROOT` to override those locations, for example

```sh
SOURCE_ART_ROOT=/path/to/source-art GAME_ROOT=/path/to/strawberry-hollow npm run volume-four
```

The builder reports any skipped external file validation. A configured root must exist.

[Volume V](act-1-volume-v.html) prepares production handoffs. Open the [local brief builder](act-1-volume-v.html#dispatch) or read the [Markdown handbook](act-1/volume-5/README.md). Run `npm run volume-five` after Volume IV. The generated A4 PDF stays local. Owner review and the skills audit precede production.

[Act I skills audit](act-1/skills-audit/README.md) records cross-repository guidance, scale rehearsals, scratch verification and the separate readiness gate after Volume V.
