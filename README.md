# Strawberry Hollow · The Art of a Little World

Open [the illustrated handbook](index.html) in a browser or read [the landscape PDF](Strawberry-Hollow.pdf). No network, server or other project is needed. Use Contents or the arrow keys. Each numbered mark and detail crop opens a closer look. Escape returns to the page.

## The first edition

Twelve studies interpret seven early paintings supplied by the project owner. They describe the feeling we want to preserve and propose ways to judge new work. The paintings are concept references. The interface, restoration and motion chapters propose directions for exploration. They do not establish shipped features or final measurements.

- [Visual language](VISUAL_LANGUAGE.md) is the short written introduction.
- [Chapters](chapters/) holds the editable Markdown for each illustrated study.
- [Originals](artwork/originals/) holds independent, unmodified PNG copies. FirstSteps came from the maps collection, Selfie from the character collection and the other five from the moodboard. Verify the copies from this directory with `shasum -a 256 -c artwork/originals/SHA256SUMS`.
- [Studies](artwork/studies/) is for experiments, starting with the [clover brief](artwork/studies/first-clover.md). Keep original references unchanged. Add dated alternatives, the actual instructions and the decision to each study.
- [Production](artwork/production/) is reserved for reviewed game captures. Include the related concept, build, camera, device, light, review decision and remaining differences.

## Editing the book

Copy a numbered Markdown chapter to add a study. The second line contains the subject, exact image filename without its extension and a handwritten question separated by vertical bars. Follow with one opening paragraph, three observations and a closing field question. The two numbers after each observation title locate a point as percentages from the left and top. Keep each block on one line with a blank line between blocks. The template expects landscape images in the same proportions as the originals, with a square layout for Selfie. Check new compositions by eye.

Run `node tools/build.mjs` to rebuild index.html. Edit the cover, contents and closing text in that script. The colour strip in study 03 samples the painted Environment Style image, including its lighting. It is a reference for relationships, not a set of shader inputs.

For the PDF, use Chrome Print with backgrounds enabled, no margins or headers, and CSS paper size. Alternatively run `node tools/print.cjs` with Playwright available to Node and Google Chrome installed. The script checks all detail buttons, screen widths and print spacing before replacing the PDF. This edition used Node 26, Chrome on macOS and the system Baskerville, Avenir Next and Bradley Hand fonts. Check page breaks after changing fonts. Share the PDF by itself or keep this whole folder together for the interactive edition.
