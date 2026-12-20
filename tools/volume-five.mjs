import {preparePortablePrint} from './portable-print.mjs'
import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import {fileURLToPath,pathToFileURL} from 'node:url'
import {marked} from 'marked'
import {chromium} from 'playwright'
process.chdir(fileURLToPath(new URL('../',import.meta.url)))
const read=f=>fs.readFileSync(f,'utf8'),json=f=>JSON.parse(read(f))
const dir='act-1/volume-5/', iv='act-1/volume-4/',out='act-1-volume-v.html'
const scenes=json(iv+'scenes.json'),notes=json(dir+'scenes.json')
const {scenes:manifest}=json(iv+'manifests.json')
const {records,isolationQueue,inspectFirst}=json(iv+'reconciliation.json')
const keys=o=>Object.keys(o).sort()
const rows={}
for(const file of ['cast','home','world','presentation','sound']){
 const [header,...lines]=read(iv+file+'.tsv').trimEnd().split(/\r?\n/)
 const fields=header.split('\t')
 for(const line of lines){
   const values=line.split('\t')
   assert.equal(values.length,fields.length,file)
   assert(!rows[values[0]],values[0])
   rows[values[0]]=Object.fromEntries(fields.map((key,i)=>[key,values[i]]))
 }
}
assert.deepEqual(keys(records),keys(rows),'Rebuild IV after changing catalogue membership')
for(const [id,row] of Object.entries(rows)){
 for(const [key,value] of Object.entries(row))assert.equal(records[id][key],value,'Rebuild IV for '+id+' '+key)
}
assert.deepEqual(keys(notes),keys(manifest))
assert.deepEqual(scenes.map(s=>s.id).sort(),keys(notes))
for(const s of scenes){
  assert(fs.existsSync(s.image),s.image)
  assert.deepEqual([...manifest[s.id]].sort(),keys(records).filter(k=>records[k].scenes.split(',').includes(s.id)))
  const n=s.id==='card'?'15':s.id
  for(const p of ['1/'+n,'2/'+n,'3/'+notes[s.id][2]])assert(fs.existsSync('act-1/volume-'+p+'.md'),p)
}
for(const a of Object.values(records)){
  for(const id of a.scenes.split(','))assert(manifest[id]?.includes(a.id),a.id)
  for(const f of a.source.split('|'))if(f.startsWith('art:'))assert(fs.existsSync(f.slice(4)),f)
}
assert.equal(records['copy.butterfly'].status,'reusable')
assert.equal(records['copy.butterfly'].scenes,'09,10,11')
assert.equal(records['home.brochure'].status,'missing')
assert.equal(records['home.brochure'].isolation,'ready')
assert.equal(records['home.brochure'].scenes,'04,05,06,07,08,09,10,11,12,13,14,15')
const groups={direction:'Direction',continuity:'Author record',desk:'Orchestration',roles:'Review briefs',assets:'The shared library',areas:'Area handoffs',review:'Verification'}
const split=name=>read(dir+name+'.md').trim().split(/\n---\s*\n/).map(x=>x.trim())
const pages=Object.entries(groups).flatMap(([name,label])=>split(name).map((md,i)=>{
 const [,title,body]=md.match(/^## (.+)\n([\s\S]+)$/)
 const html=marked.parse(body).replace(/(src|href)="([^"]+)"/g,(m,k,u)=>{
  if(u.startsWith('https:'))return m
  const url=path.posix.normalize(dir+u)
  assert(url.startsWith('act-1-volume-v.html#')||fs.existsSync(url),url)
  return k+'="'+url+'"'
 })
 return {key:name+(i+1),name,label,title,html}
}))
const illustrations={
 '01':['world.car'], '02':['world.cottage','revision-b'], '03':['home.eastwindow'],
 '04':['home.brochure'], '05':['home.television'], '06':['cast.chibi.goggles'],
 '07':['home.frontdoor','revision-b'], '08':['world.tree'], '09':['cast.butterfly'],
 '10':['world.log'], '11':['world.sigil'], '12':['world.ribbon'],
 '13':['world.web','revision-b'], '14':['cast.pip'],
 '15':['../studies/024-clearing/revision-b/render.png'],
 card:['ui.development.card']
}
function beat(s){
 const [known,control,plan]=notes[s.id], [id,revision]=illustrations[s.id]
 const src=id.startsWith('../')?'artwork/'+id.slice(3):
   'artwork/production/'+id+'/'+(revision?revision+'/':'')+'render.png'
 const caption=s.id==='15'?'024 B · Shared smile':id+(revision?' · '+revision:'')
 assert(fs.existsSync(src),src)
 return '<div class="beat"><h3>'+s.id+' · '+s.title+'</h3>'+
   '<figure><a href="'+src+'" target="_blank"><img src="'+src+'" alt="'+caption+'"></a><figcaption>'+caption+'</figcaption></figure>'+
   '<p>'+known+' '+control+'</p><p class="test">'+s.check+' <a href="act-1/volume-3/'+plan+'.md">Plan</a></p></div>'
}
for(let i=0;i<scenes.length;i+=2){
 const group=scenes.slice(i,i+2)
 pages.push({key:'register'+group[0].id,name:'register',label:'Scene register',title:'Player knowledge · '+group[0].id+'–'+group.at(-1).id,html:'<div class="beatpair">'+group.map(beat).join('')+'</div>'})
}
groups.register='Scene register'
const excerpts=Object.fromEntries(scenes.map(({id})=>{
  const n=id==='card'?'15':id
  return [id,[1,2].map(volume=>read('act-1/volume-'+volume+'/'+n+'.md').trim()).join('\n\n')]
}))
const data={scenes,notes,manifest,records,excerpts,roles:split('roles'),secret:read(dir+'continuity.md').replace('../../story/','story/')}
const summary=keys(records).length+' records · '+scenes.length+' manifests · '+Object.values(records).filter(a=>a.isolation==='ready').length+' pairs · '+isolationQueue.length+' to isolate · '+inspectFirst.length+' to inspect'
const form=`<div class="form"><label>Scene<select id="scene"></select></label><label>Review assignment<select id="role"></select></label><label>Shared ID<select id="asset"></select></label>
<label>Issue, revisions, recipient and return location<input id="context"></label><label>One decision needed<input id="question"></label></div>
<label><input id="excerpt" type="checkbox"> Append I and II scene text for a reader without checkout access</label>
<label><input id="author" type="checkbox"> Include the author record for internal review</label>
<p id="notice"></p><label>Draft brief<textarea id="packet" readonly rows="15"></textarea></label>
<button type="button" id="copy">Copy draft</button> <span id="feedback" role="status"></span>`
pages.push({key:'dispatch',name:'dispatch',label:'Local worksheet',title:'Prepare a brief',html:`<p>${summary}</p><p>Choose one assignment. Fill in both fields, review the text and supply the cited inputs. Nothing is sent. Narrative reviews always include the author record.</p><div class="screen">${form}</div><div class="paper"><h3>Paper worksheet</h3>${['Issue, revisions and recipient','Scene, shared ID and owner','Question and permitted output','Inputs and neighbouring states','Visible knowledge and control','Checks, evidence and return path','Owner decision and follow-up'].map(t=>'<p>'+t+'</p>').join('')}</div>`})
groups.dispatch='Worksheet'
const num=n=>String(n).padStart(2,'0')
const toc=Object.entries(groups).map(([name,label])=>'<div><h3>'+label+'</h3>'+pages.map((p,i)=>p.name===name?'<a href="#'+p.key+'"><b>'+num(i+3)+'</b>'+p.title+'</a>':'').join('')+'</div>').join('')
const header=t=>'<header>Strawberry Hollow <span>Act I　 /　 Volume V</span></header><small>'+t+'</small>'
const chapters=pages.map((p,i)=>`<section id="${p.key}">${header(p.label)}<h2>${p.title}</h2><article>${p.html}</article><footer><nav><a href="#${pages[i-1]?.key||'contents'}">← Back</a><a href="#contents">Contents</a><a href="#dispatch">Brief</a><a href="#${pages[i+1]?.key||'cover'}">Next →</a></nav><span>${num(i+3)}</span></footer></section>`).join('\n')
fs.writeFileSync(out,`<!doctype html><html lang="en-GB"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>From page to play · Volume V</title><style>${['two','three','five'].map(n=>read('tools/volume-'+n+'.css')).join('\n')}</style>
<main><section class="cover" id="cover"><img src="artwork/studies/018-park/revision-c/render.png" alt="Chibi follows the butterfly beside the empty field"><div class="covertext"><small>Act I　 /　 Volume V　 ·　 Review edition</small><h1>From page to play</h1><p>Production handoffs and verification</p><nav><a href="#contents">Read the handbook</a><a href="#dispatch">Prepare a brief</a><a download href="Act-1-Volume-V.pdf">Download PDF</a></nav></div></section>
<section id="contents">${header('Production planning')}<h2>Contents</h2><div class="index">${toc}</div><footer><a href="#cover">Cover</a><span>02</span></footer></section>${chapters}</main>
<script type="application/json" id="data">${JSON.stringify(data).replaceAll('<','\\u003c')}</script><script>${read('tools/volume-five-ui.js')}</script></html>`)
const browser=await chromium.launch({channel:'chrome'})
try{
 const p=await browser.newPage()
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.goto(pathToFileURL(process.cwd()+'/'+out).href)
 const links=await p.evaluate(()=>[...document.links].map(a=>a.href))
 for(const href of links.filter(f=>f.startsWith('file:'))){
   const file=fileURLToPath(href),hash=new URL(href).hash
   if(!file.endsWith('Act-1-Volume-V.pdf'))assert(fs.existsSync(file),file)
   if(hash)assert(await p.locator(hash).count()===1,hash)
 }
 assert(await p.evaluate(()=>[...document.images].every(i=>i.naturalWidth>0)))
 for(const width of [320,390,768,1024,1320]){
   await p.setViewportSize({width,height:850})
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Overflow '+width)
 }
 await p.setViewportSize({width:390,height:844})
 await p.click('#cover a[href="#dispatch"]')
 await p.selectOption('#role','1')
 await p.selectOption('#scene','09')
 await p.selectOption('#asset','copy.butterfly')
 const packet=()=>p.inputValue('#packet')
 assert.match(await packet(),/Follow the butterfly/)
 assert.doesNotMatch(await packet(),/human world freezes/)
 await p.selectOption('#scene','04')
 await p.selectOption('#asset','home.brochure')
 assert.match(await packet(),/Production missing · concept approved · isolation ready/)
 await p.check('#excerpt')
 assert.match(await packet(),/Takeaway cartons/)
 await p.uncheck('#excerpt')
 await p.check('#author')
 assert.match(await packet(),/human world freezes/)
 await p.uncheck('#author')
 await p.selectOption('#role','0')
 assert.match(await packet(),/human world freezes/)
 await p.selectOption('#scene','card')
 assert.match(await packet(),/Scene card/)
 assert.deepEqual(errors,[])
 const checked=await p.evaluate(()=>{
   let total=0
   el('role').value='1'
   for(const s of scenes){
     el('scene').value=s.id
     choose()
     for(const id of manifest[s.id]){
       el('asset').value=id
       update()
       const value=el('packet').value
       if(!value.includes(id+' · ')||value.includes('human world freezes')||value.includes('undefined'))throw Error(s.id+' '+id)
       total++
     }
   }
   return total
 })
 console.log(checked,'scene and ID combinations')
 await p.emulateMedia({media:'print'})
 await p.setViewportSize({width:794,height:1123})
 const over=await p.evaluate(()=>[...document.querySelectorAll('section')].filter(e=>e.scrollHeight>e.clientHeight+1||e.scrollWidth>e.clientWidth+1||e.querySelector('footer')?.getBoundingClientRect().bottom>e.getBoundingClientRect().bottom-20).map(e=>[e.id,e.scrollHeight-e.clientHeight]))
 assert.deepEqual(over,[])
 await preparePortablePrint(p)
 await p.pdf({path:'Act-1-Volume-V.pdf',printBackground:true,preferCSSPageSize:true,outline:true,tagged:true})
 console.log(pages.length+2,'pages.',summary)
}finally{await browser.close()}
