"""Read-only cross-repository evidence. Write reports only to stdout."""
import argparse, collections, hashlib, json, math, re, subprocess
from urllib.parse import unquote, urlsplit
from pathlib import Path

parser = argparse.ArgumentParser()
for arg in ('game','source'):
    parser.add_argument('--'+arg, required=True, type=Path)
parser.add_argument('--inventory', action='store_true')
args = parser.parse_args()
roots = {'game':args.game.resolve(), 'source':args.source.resolve(),
         'art':Path(__file__).resolve().parents[1]}
patterns = {
 'game':['AGENTS.md','.agents/skills/*/SKILL.md','docs/art-direction/*.md','docs/references/*.md',
         '.github/ISSUE_TEMPLATE/*.yml','project.godot','export_presets.cfg','tools/launch.gd',
         'tools/sandbox/user_dir_sandbox.gd','tests/run_all.*','tests/sandboxed_test.gd',
         'tools/build_parkour_scenes.gd','tools/export_woodland_assets.py','tools/woodland/*.py',
         'features/runner/chibi_runner.tscn','features/fairies/*.tscn','config/designer_placement_catalog.json',
         'assets/environment/woodland/manifest.json','features/terrain/woodland/woodland_terrain_starter.tscn',
         'features/terrain/woodland/woodland_terrain_material.tres','features/terrain/woodland/README.md','levels/first_steps/terrain/README.md'],
 'source':['AGENTS.md','.agents/skills/*/SKILL.md','docs/*.md','resources/characters/pip/pip.asset.json'],
 'art':['AGENTS.md','NORTH_STAR.md','SWEET_SPOT.md','VISUAL_LANGUAGE.md','story/*.md',
        'act-1/volume-*/*.md','act-1/volume-*/*.json','act-1/volume-*/*.tsv',
        'artwork/production/**/prompt.md','artwork/production/sheets/*/*.json',
        'artwork/studies/015-creatures/spider/**/prompt.md','tools/volume-*.mjs',
        'tools/volume-five-ui.js','tools/process_assets.py','tools/crop-sheet.mjs','tools/act-map.mjs']}
unsafe,missing,rows=[],[],[]
for owner,root in roots.items():
    files={p for pat in patterns[owner] for p in root.glob(pat) if p.is_file()}
    for skill in sorted(files):
        if skill.name!='SKILL.md' or skill.parent.name in ('desloppify','godot-version-migration'):
            continue
        for link in re.findall(r'\]\(([^)#]+)',skill.read_text()):
            if '://' in link: continue
            p=(skill.parent/link).resolve()
            if p.is_file() and p.suffix=='.md' and root in p.parents: files.add(p)
    for f in sorted(files):
        rel=f.relative_to(root).as_posix()
        digest=hashlib.sha256(f.read_bytes()).hexdigest()
        rows.append((owner,rel,digest))
        if f.suffix=='.md' and not rel.startswith('.agents/skills/godot-master/references/'):
            for link in re.findall(r'\]\(([^)#]+)',f.read_text()):
                url=urlsplit(link)
                if not url.scheme and not (f.parent/unquote(url.path)).exists():
                    missing.append(owner+' '+rel+' → '+link)
            if owner!='game': continue
            for n,line in enumerate(f.read_text().splitlines(),1):
                if re.search(r'--script\s+res://',line) and not re.search(r'--script res://(tests/run_all|tools/launch)\.gd',line):
                    unsafe.append(f'{rel}:{n}')
if args.inventory:
    print('repository\tpath\tsha256')
    for row in rows: print(*row,sep='\t')
    raise SystemExit
for owner,root in roots.items():
    print(owner,subprocess.check_output(['git','rev-parse','--short','HEAD'],cwd=root,text=True).strip(),
          sum(r[0]==owner for r in rows),'files')
baseline=roots['art']/'act-1/skills-audit/inventory.tsv'
expected={tuple(l.split('\t')[:2]):l.split('\t')[2] for l in baseline.read_text().splitlines()[1:]}
actual={(o,p):h for o,p,h in rows}
delta=sorted(k for k in expected.keys()|actual.keys() if expected.get(k)!=actual.get(k))
print('Changed inputs',len(delta),*delta,sep='\n')
print('Missing local paths',len(missing),*missing,sep='\n')
print('Direct script examples to review',len(unsafe),*unsafe,sep='\n')
v=roots['art']/'act-1'
def load(name): return json.loads((v/name).read_text())
site=load('volume-3/site.json')
trail=load('volume-3/trail.json')
records=load('volume-4/reconciliation.json')['records']
scenes=load('volume-4/manifests.json')['scenes']
def require(ok,message):
    if not ok: raise ValueError(message)
def length(points): return sum(map(math.dist,points,points[1:]))
for points,target in [(site['drive'],221.89),(site['walk'],86),(trail,165.43)]:
    require(abs(length(points)-target)<.01,'Recheck route lengths')
    print('Survey metres',round(length(points),3))
require(site['walk'][-1]==trail[0] and trail[-1]==[211,79],'Route seam changed')
require(site['slopeRun']==6 and site['slopeDrop']==2,'Recheck landing')
for x,h,expected_h in [(-120,18,-1.42),(-120,12,-1.48),(-60,0,-1.8)]:
    world=-site['slopeDrop']-(x/100)*site['slopeDrop']/site['slopeRun']+h/100
    require(math.isclose(world,expected_h),'Root or sigil mismatch')
    print('Bank x, h',217+x/100,round(world,2))
for key,status,iso,first,last,phrase in [
 ('home.brochure','missing','ready',4,15,'99 × 210 mm'),
 ('world.root','revise','covered',11,15,'18 cm'),
 ('world.ribbon','missing','ready',11,15,'52 cm'),
 ('world.sigil','missing','ready',11,12,'20 cm'),
 ('cast.pip','revise','ready',14,15,'4 cm tall against 5 cm Chibi'),
 ('cast.spider','review','ready',14,15,'daisy'),
 ('world.web','revise','ready',13,15,'7 cm')]:
    row=records[key]
    ids=[f'{i:02}' for i in range(first,last+1)]
    require((row['status'],row['isolation'])==(status,iso) and phrase in row['spec'],key)
    require(ids==row['scenes'].split(',')==sorted(i for i,items in scenes.items() if key in items),key)
    print(key,status,iso,len(ids),'consumers')
counts=collections.Counter()
for key,row in records.items():
    if row['isolation']=='ready':
        paths=[x[4:] for x in row['source'].split('|') if x.startswith('art:artwork/production/'+key+'/')]
        require(paths and paths[0].endswith('/render.png'), key+' image')
        folder=(roots['art']/paths[0]).parent
        require(all((folder/f).is_file() for f in ('render.png','prompt.md')), key+' pair')
        counts['pairs']+=1
    for item in row['source'].split('|'):
        kind,rel=item.split(':',1)
        if not (roots[kind]/rel).exists():
            print('Source unavailable',key,item)
            counts['unavailable']+=1
print(dict(counts))
print('Evidence only. Read the register before any readiness decision.')
