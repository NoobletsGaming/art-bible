import {preparePortablePrint} from './portable-print.mjs'
import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath, pathToFileURL} from 'node:url'
import {chromium} from 'playwright'

process.chdir(fileURLToPath(new URL('../',import.meta.url)))
const dir='act-1/volume-4', out='act-1-volume-iv.html'
const read=f=>fs.readFileSync(f,'utf8')
const fail=m=>{throw Error(m)}
const scenes=JSON.parse(read(dir+'/scenes.json'))
const sceneIds=[...Array.from({length:15},(_,i)=>String(i+1).padStart(2,'0')),'card']
if(!Array.isArray(scenes)||scenes.map(s=>s.id).join(',')!==sceneIds.join(','))fail('Expected scenes 01–15 and card in order')
for(const s of scenes)for(const k of ['title','image','beat','check'])if(typeof s[k]!=='string'||!s[k].trim())fail('Missing scene '+s.id+' '+k)
const roots={
 art:process.cwd(),
 source:path.resolve(process.env.SOURCE_ART_ROOT||path.join('..','source-art')),
 game:path.resolve(process.env.GAME_ROOT||path.join('..','strawberry-hollow'))
}
for(const [kind,key] of [['source','SOURCE_ART_ROOT'],['game','GAME_ROOT']]){
 if(!fs.existsSync(roots[kind])){
  if(process.env[key])fail('Missing configured root '+key)
  console.warn('Skipping '+kind+' file validation. Set '+key+' to the checkout root to enable it.')
 }
}
const exists=(root,f)=>fs.existsSync(path.join(root,f))&&fs.statSync(path.join(root,f)).isFile()
function verifyPath(ref){
 const m=/^(art|source|game):(.+)$/.exec(ref)
 if(!m||path.isAbsolute(m[2])||m[2].split(/[\\/]/).includes('..'))fail('Invalid source '+ref)
 const [,kind,f]=m
 if(kind==='art'||fs.existsSync(roots[kind])){
  if(!exists(roots[kind],f))fail('Missing source '+ref)
 }
 return {kind,f}
}
for(const s of scenes)verifyPath('art:'+s.image)
const fields='id name owner status source scenes variants spec check concept isolation evidence'.split(' ')
const ids=new Set(),names=new Set(),assets=[]
const files=fs.readdirSync(dir).filter(f=>f.endsWith('.tsv')).sort()
for(const f of ['cast','home','world','presentation','sound'])if(!files.includes(f+'.tsv'))fail('Missing catalogue '+f)
for(const file of files){
 const lines=read(dir+'/'+file).replace(/^\uFEFF/,'').trimEnd().split(/\r?\n/)
 if(lines.shift()!==fields.join('\t'))fail('Invalid header '+file)
 for(const [i,line] of lines.entries()){
  const values=line.split('\t'),label=file+':'+(i+2)
  if(values.length!==fields.length||values.some(v=>!v.trim()))fail('Missing field '+label)
  const a=Object.fromEntries(fields.map((f,i)=>[f,values[i]]))
  if(!/^[a-z][a-z0-9_]*(\.[a-z][a-z0-9_]*)+$/.test(a.id)||ids.has(a.id))fail('Invalid or duplicate ID '+label+' '+a.id)
  const name=a.name.toLocaleLowerCase('en-GB')
  if(names.has(name))fail('Duplicate name '+a.name)
  ids.add(a.id);names.add(name)
  if(!['reusable','revise','missing','review'].includes(a.status))fail('Invalid status '+label)
  if(!['approved','reference','brief'].includes(a.concept))fail('Invalid concept '+label)
  if(!['ready','needed','covered','defer','na'].includes(a.isolation))fail('Invalid isolation '+label)
  if(a.isolation==='ready'){
   const folder='artwork/production/'+a.id
   if(!exists(roots.art,folder+'/render.png')||!exists(roots.art,folder+'/prompt.md'))fail('Missing isolated pair '+a.id)
  }
  a.refs=a.source.split('|');a.refs.forEach(verifyPath)
  a.sceneIds=a.scenes.split(',')
  if(new Set(a.sceneIds).size!==a.sceneIds.length||a.sceneIds.some(s=>!sceneIds.includes(s)))fail('Invalid scenes '+label)
  a.group=file.slice(0,-4);assets.push(a)
 }
}
const byScene=Object.fromEntries(sceneIds.map(id=>[id,assets.filter(a=>a.sceneIds.includes(id)).map(a=>a.id)]))
for(const id of sceneIds)if(!byScene[id].length)fail('Empty scene '+id)
for(const [id,expected] of Object.entries({'home.brochure':sceneIds.slice(3,15),'cast.pip':['14','15'],'ui.butterfly.objective':['09','10','11'],'world.ribbon':sceneIds.slice(10,15),'ui.development.card':['card']})){
 const used=sceneIds.filter(s=>byScene[s].includes(id))
 if(used.join()!==expected.join())fail('Review continuity for '+id)
}
const manifest={version:1,scenes:byScene}
fs.writeFileSync(dir+'/manifests.json',JSON.stringify(manifest,null,2)+'\n')
const isolationQueue=assets.filter(a=>a.isolation==='needed'&&a.status!=='review')
const inspectFirst=assets.filter(a=>a.isolation==='needed'&&a.status==='review')
const reconciliation={version:1,isolationQueue:isolationQueue.map(a=>a.id),inspectFirst:inspectFirst.map(a=>a.id),records:Object.fromEntries(assets.map(a=>[a.id,Object.fromEntries(fields.map(f=>[f,a[f]]))]))}
fs.writeFileSync(dir+'/reconciliation.json',JSON.stringify(reconciliation,null,2)+'\n')
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const z=n=>String(n).padStart(2,'0')
const chunk=(a,n)=>Array.from({length:Math.ceil(a.length/n)},(_,i)=>a.slice(i*n,(i+1)*n))
const pages=[], add=(id,kicker,title,body)=>pages.push({id,kicker,title,body})
const groups=files.map(f=>f.slice(0,-4))
const groupTitle=g=>g[0].toUpperCase()+g.slice(1)
const counts=Object.fromEntries(['reusable','revise','missing','review'].map(s=>[s,assets.filter(a=>a.status===s).length]))
const tally=(field,values)=>Object.fromEntries(values.map(v=>[v,assets.filter(a=>a[field]===v).length]))
const concepts=tally('concept',['approved','reference','brief'])
const isolations=tally('isolation',['ready','needed','covered','defer','na'])
const sceneAssets=id=>assets.filter(a=>a.sceneIds.includes(id))
const catalogue=Object.fromEntries(groups.map(g=>[g,chunk(assets.filter(a=>a.group===g),2)]))
const assetLink=a=>'#asset-'+a.id
// These revisions replace the earlier isolated views in the approved gallery.
const revisedRenders=new Set(['world.cottage','home.frontdoor','world.web'])
const coveredRenders=new Set(['home.fridge','home.diningchairs','home.pen'])
const illustrated=assets.filter(a=>a.isolation==='ready'||coveredRenders.has(a.id))
for(const id of coveredRenders){
 const a=assets.find(a=>a.id===id)
 if(!a||a.isolation!=='covered'||a.concept!=='approved')fail('Invalid covered reference '+id)
}
const renderPath=a=>`artwork/production/${a.id}/${revisedRenders.has(a.id)?'revision-b/':''}render.png`
const galleryBatches=groups.flatMap(g=>chunk(illustrated.filter(a=>a.group===g),2).map(batch=>({g,batch})))
const galleryLink=new Map(galleryBatches.flatMap(({batch},i)=>batch.map(a=>[a.id,'#gallery-'+i])))
add('contents','Catalogue','Contents',`<p>Act I covers fifteen scenes and a separate development card. The catalogue records ${assets.length} assets across ${groups.length} disciplines.</p>
<div class="toc"><h3>Scenes</h3>${scenes.map(s=>`<a href="#scene-${s.id}"><b>${s.id}</b> ${esc(s.title)}</a>`).join('')}</div>
<div class="toc"><h3>Catalogue</h3><a href="#gallery-0">Illustrated gallery · ${illustrated.length}</a>${groups.map(g=>`<a href="#group-${esc(g)}">${esc(groupTitle(g))} · ${assets.filter(a=>a.group===g).length}</a>`).join('')}<a href="#coverage">Status guide</a><a href="#isolation-queue">Isolation backlog · ${isolationQueue.length}</a><a href="#isolation-review">Inspect first · ${inspectFirst.length}</a><a href="#template">Asset specification template</a></div>`)
add('coverage','Coverage','Production assessment',`<p>Each record separates production suitability, concept direction and isolated reference needs. Review the evidence on each entry.</p>
<div class="stats">${Object.entries(counts).map(([s,n])=>`<div><b>${n}</b><span>${s}</span></div>`).join('')}</div>
<p><strong>Reusable</strong> means the existing material meets this requirement. <strong>Revise</strong> identifies a known change to a candidate. <strong>Missing</strong> means no suitable production match was identified. <strong>Review</strong> names a candidate that needs a specific test.</p>
<p>These counts include cues, effects, text and off-camera items. Review each record before commissioning work.</p>
<p><a href="#concept-guide">Concept and isolation guide</a> · <a href="#isolation-queue">Isolation backlog</a></p>`)
add('concept-guide','Coverage','Concept and isolation',`<div class="stats three">${Object.entries(concepts).map(([s,n])=>`<div><b>${n}</b><span>${s}</span></div>`).join('')}</div>
<p><strong>Approved</strong> records specific approved direction. <strong>Reference</strong> identifies a study or illustration. <strong>Brief</strong> records written direction.</p>
<div class="stats">${Object.entries(isolations).map(([s,n])=>`<div><b>${n}</b><span>${s}</span></div>`).join('')}</div>
<p><strong>Ready</strong> has an isolated render and prompt. <strong>Needed</strong> calls for a dedicated reference. <strong>Covered</strong> uses a shared reference or parent asset. The illustrated gallery includes ${coveredRenders.size} approved covered references. <strong>Defer</strong> waits for a later visible need. <strong>NA</strong> has no visual isolation task.</p>
<p><a href="#isolation-queue">Isolation backlog · ${isolationQueue.length}</a> · <a href="#isolation-review">Inspect first · ${inspectFirst.length}</a> · <a href="${dir}/reconciliation.json">Machine-readable assessment</a> · <a href="${dir}/measurements.md">Mesh measurements</a> · <a href="${dir}/candidate-review.html">Phase 3 comparison</a></p>`)
function addQueue(id,title,list,description){
 const batches=chunk(list,24)
 if(!batches.length){
  add(id,'Isolation',title,'<p>No records currently belong to this list.</p>')
  return
 }
 batches.forEach((batch,i)=>add(i?id+'-'+i:id,'Isolation',title,`<p>${description} ${list.length} records.</p><div class="assetlist">${batch.map(a=>`<a href="${assetLink(a)}"><b>${esc(a.id)}</b><span>${esc(a.name)}</span></a>`).join('')}</div>`))
}
addQueue('isolation-queue','Isolation backlog',isolationQueue,'Proposed dedicated references awaiting owner review.')
addQueue('isolation-review','Inspect existing candidates first',inspectFirst,'Inspect the production candidate before committing to a dedicated visual reference.')
for(const s of scenes){
 const list=sceneAssets(s.id)
 const batches=chunk(list,26)
 add('scene-'+s.id,'Scene '+s.id,esc(s.title),`<a class="sceneimage" href="${esc(s.image)}"><img src="${esc(s.image)}" alt="${esc(s.title)}"></a>
 <p><strong>Beat</strong> ${esc(s.beat)}</p><p><strong>Check</strong> ${esc(s.check)}</p>
 <p><a href="#${batches.length?'list-'+s.id+'-0':'coverage'}">${list.length} linked assets →</a></p>`)
 batches.forEach((batch,i)=>add('list-'+s.id+'-'+i,'Scene '+s.id+' · Assets',esc(s.title),`<div class="assetlist">${batch.map(a=>`<a href="${assetLink(a)}"><b>${esc(a.id)}</b><span>${esc(a.name)}</span></a>`).join('')}</div>`))
}
for(const [i,{g,batch}] of galleryBatches.entries()){
 add('gallery-'+i,'Illustrated gallery · '+groupTitle(g),'Isolated references',`<div class="gallery">${batch.map(a=>{
  const image=renderPath(a)
  verifyPath('art:'+image)
  return `<figure><a href="${esc(image)}"><img src="${esc(image)}" alt="Isolated reference: ${esc(a.name)}"></a><figcaption><a href="${assetLink(a)}"><b>${esc(a.name)}</b> · ${esc(a.id)} ${a.isolation==='covered'?'· Covered reference ':''}<span class="pageref" data-page="asset-${esc(a.id)}"></span></a></figcaption></figure>`
 }).join('')}</div>`)
}
for(const g of groups){
 const batches=catalogue[g]
 batches.forEach((batch,i)=>add(i?'group-'+g+'-'+i:'group-'+g,'Catalogue · '+groupTitle(g),groupTitle(g),batch.map(a=>`
 <article class="asset" id="asset-${esc(a.id)}"><h3>${esc(a.name)}</h3><div class="meta">${esc(a.id)} · ${esc(a.owner)} · ${esc(a.status)}</div>${galleryLink.has(a.id)?`<p><a href="${galleryLink.get(a.id)}">Illustrated reference <span class="pageref" data-page="${galleryLink.get(a.id).slice(1)}"></span></a></p>`:''}
 <p><strong>Scenes</strong> ${a.sceneIds.map(id=>`<a href="#scene-${id}">${id}</a>`).join(', ')}</p>
 <p><strong>Concept</strong> ${esc(a.concept)} · <strong>Isolation</strong> ${esc(a.isolation)}</p>
 <p><strong>Evidence</strong> ${esc(a.evidence)}</p>
 <p><strong>Variants</strong> ${esc(a.variants)}</p><p><strong>Specification</strong> ${esc(a.spec)}</p>
 <p><strong>Check</strong> ${esc(a.check)}</p>
 <div class="sources"><strong>Sources</strong>${a.refs.map(ref=>{const {kind,f}=verifyPath(ref);return kind==='art'?`<a href="${esc(f)}">${esc(ref)}</a>`:`<span>${esc(ref)}</span>`}).join('')}</div></article>`).join('')))
}
add('template','Production reference','Asset specification template',`<p>Each row names one reusable asset and records its owner, current status and source. List every scene that uses it, including optional returns.</p>
<p>Use the stable ID for the future folder under <strong>artwork/production/</strong>. Each folder holds <strong>render.png</strong> and <strong>prompt.md</strong>. Preserve the original study and source master.</p>
<h3>Brief sections</h3><p><strong>Identity</strong> Record the ID, owner, status, scenes and reference paths.</p>
<p><strong>Dimensions and appearance</strong> Give physical size, materials, palette, views and lighting. Chibi is 5 cm and Pip is 4 cm in miniature scenes.</p>
<p><strong>States and interactions</strong> Describe variants, pivots, attachment points, timing and export needs.</p>
<p><strong>Prompt and acceptance</strong> Record the exact instructions, references and observable checks. Note unresolved decisions.</p>
<p><a href="${dir}/template.md">Read the editable template</a></p>`)
const css=read('tools/volume-two.css')+read('tools/volume-four.css')
const footer=(i)=>`<footer><nav><a href="#${pages[i-1]?.id||'cover'}">← Back</a><a href="#contents">Contents</a><a href="#${pages[i+1]?.id||'cover'}">Next →</a></nav><span>${z(i+2)}</span></footer>`
const pageNumbers=new Map(pages.map((p,i)=>[p.id,i+2]))
for(const [i,p] of pages.entries())for(const id of p.body.matchAll(/id="(asset-[^"]+)"/g))pageNumbers.set(id[1],i+2)
const html=pages.map((p,i)=>`<section id="${p.id}"><header>Strawberry Hollow <span>Act 1　/　Volume IV</span></header><small>${esc(p.kicker)}</small><h2>${p.title}</h2><div class="body">${p.body.replace(/<span class="pageref" data-page="([^"]+)"><\/span>/g,(_,id)=>{if(!pageNumbers.has(id))fail('Missing page '+id);return `p. ${pageNumbers.get(id)}`})}</div>${footer(i)}</section>`).join('\n')
fs.writeFileSync(out,`<!doctype html><html lang="en-GB"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Act I · Asset catalogue</title><style>${css}</style>
 <main><section id="cover" class="cover"><img src="artwork/studies/016-overview/revision-j/render.png" alt="Strawberry Hollow neighbourhood"><div class="covertext"><small>Strawberry Hollow　/　Act 1</small><h1>Asset catalogue</h1><p>Volume IV · Shared assets and scene requirements</p><nav><a href="#contents">Read the catalogue</a><a href="Act-1-Volume-IV.pdf" download>Download PDF</a></nav></div></section>${html}</main>
 <script>const sheets=[...document.querySelectorAll('section')];addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey||!['ArrowLeft','ArrowRight'].includes(e.key))return;const i=sheets.findLastIndex(s=>s.getBoundingClientRect().top<innerHeight/3),n=sheets[i+(e.key==='ArrowRight'?1:-1)];if(n){e.preventDefault();location.hash=n.id}})</script></html>`)
const browser=await chromium.launch({channel:'chrome'})
try{
 const p=await browser.newPage()
 await p.goto(pathToFileURL(path.resolve(out)).href)
 const broken=await p.evaluate(async()=>{
  await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})))
  return [...[...document.images].filter(i=>!i.naturalWidth).map(i=>i.src),...[...document.links].filter(a=>a.hash&&!document.getElementById(a.hash.slice(1))).map(a=>a.href)]
 })
 if(broken.length)fail('Broken reader links '+broken.slice(0,10))
 for(const width of [320,390,768,1024,1320]){
  await p.setViewportSize({width,height:850})
  if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth))fail('Screen overflow '+width)
 }
 await p.emulateMedia({media:'print'})
 const overflow=await p.evaluate(()=>[...document.querySelectorAll('section')].filter(e=>e.scrollHeight>e.clientHeight+2).map(e=>[e.id,e.scrollHeight-e.clientHeight]))
 if(overflow.length)fail('Print overflow '+JSON.stringify(overflow.slice(0,15)))
 await preparePortablePrint(p)
 await p.pdf({path:'Act-1-Volume-IV.pdf',printBackground:true,preferCSSPageSize:true,outline:true,tagged:true})
 console.log(assets.length+' assets, '+scenes.length+' scene manifests, '+(pages.length+1)+' pages')
}finally{await browser.close()}
