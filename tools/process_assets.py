"""From the repository root on macOS, run python3 tools/process_assets.py
artwork/production/sheets/b/batch.json [--apply]. Default is a dry run.
Copy the example manifest for each new batch. Each entry holds an exclusive
[left, top, right, bottom] pixel box, modelling note and optional parent ID.
Inspect the sheets first. Use one TSV per manifest. Run npm run volume-four
after applying. Review and approvals are manual. Existing files are protected.
"""
import argparse
import json
import re
import subprocess
import tempfile
from pathlib import Path

ROOT = Path('artwork/production')


def process(manifest, apply, stage):
    batch = json.loads(manifest.read_text())
    table = Path('act-1/volume-4') / (batch['catalogue'] + '.tsv')
    table.relative_to('act-1/volume-4')
    if table.resolve().parent != Path('act-1/volume-4').resolve():
        raise ValueError(table)
    original = table.read_text()
    lines = original.splitlines()
    rows = {line.split('\t')[0]: line.split('\t') for line in lines[1:]}
    outputs = {}
    for sheet in batch['sheets']:
        source = manifest.parent / sheet['file']

        for ref in sheet['refs']:
            if not Path(ref).is_file():
                raise FileNotFoundError(ref)
        refs = ', '.join(f'[{ref}](../../../{ref})' for ref in sheet['refs'])
        for key, entry in sheet['assets'].items():
            box, note, *parent = entry
            x, y, right, bottom = box
            if not (all(type(v) is int for v in box) and 0 <= x < right and 0 <= y < bottom):
                raise ValueError(f'Invalid bounds for {key}')
            row = rows[key]
            if not re.fullmatch(r'[a-z0-9_.-]+', key) or key in ('.','..') or key in outputs:
                raise ValueError(key)
            if row[10] != ('covered' if parent else 'needed') or row[3] == 'review':
                raise ValueError(f'Protected catalogue state for {key}')
            if parent and parent[0] not in sheet['assets']:
                raise ValueError(f'Missing parent for {key}')
            folder = ROOT / key
            if folder.exists():
                raise FileExistsError(folder)
            dest = stage / key
            dest.mkdir()
            (dest / 'prompt.md').write_text(f"""# {row[1]} · {key}

{row[2]} · Scenes {row[5]} · Draft for #{batch['issue']} · Model status {row[3]}

[Render](render.png) from [group sheet](../../../{source}), pixel bounds {box}.
Objects are scaled independently. Dimensions are proposals for modelling.

## Isolated asset

{row[7]} {note}

States — {row[6]}

Verify in play — {row[8]}

## Group generation prompt

{sheet['prompt']}

References — {refs}
""")
            row[4] = f'art:{folder}/render.png|art:{folder}/prompt.md|' + row[4]
            if row[9] == 'brief':
                row[9] = 'reference'
            if not parent:
                row[10] = 'ready'
            row[11] = f"{sheet['file']} draft for review on #{batch['issue']}. " + row[11]
            outputs[key] = folder
            print(key, right-x, bottom-y)
        subprocess.run(['node', 'tools/crop-sheet.mjs', source, stage],
                       input=json.dumps(sheet['assets']), text=True, check=True)
    if apply:
        if table.read_text() != original:
            raise RuntimeError('Catalogue changed during processing')
        for key, folder in outputs.items():
            (stage / key).rename(folder)
        tmp = stage / table.name
        tmp.write_text(lines[0] + '\n' + ''.join('\t'.join(r)+'\n' for r in rows.values()))
        tmp.replace(table)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('manifest', type=Path)
    parser.add_argument('--apply', action='store_true')
    args = parser.parse_args()
    with tempfile.TemporaryDirectory(dir=ROOT) as temp:
        process(args.manifest, args.apply, Path(temp))
