import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('../',import.meta.url)))
const path=name=>'artwork/originals/'+name+'.png',read=p=>fs.readFileSync(p,'utf8'),esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const pages=fs.readdirSync('chapters').filter(s=>s.endsWith('.md')).sort().map(file=>{
 const [head,intro,...rest]=read('chapters/'+file).trim().split(/\n\n+/), [title,meta]=head.split('\n'),[part,pic,note]=meta.split(' | '),test=rest.pop()
 if(!fs.existsSync(path(pic))||rest.length!==3||!test.startsWith('> '))throw Error(file)
 const details=rest.map(t=>{let [label,text]=t.split('\n'),[caption,xy]=label.slice(3).split(' | '),[x,y]=xy.split(' ').map(Number)
 if(!(x>0&&x<100&&y>0&&y<100&&text))throw Error(t)
 return {caption:esc(caption),text:esc(text),x,y}})
 return {id:file.slice(0,-3),title:esc(title.slice(2)),part:esc(part),pic,note:esc(note),intro:esc(intro),test:esc(test.slice(2)),details}
})
const sprig='<svg class="sprig" viewBox="0 0 80 52" fill="currentColor" aria-hidden="true"><path d="M39 46Q41 30 25 21M39 44Q43 28 56 21M39 41Q37 21 40 15" fill="none" stroke="currentColor" stroke-width="2"/><path d="M40 27C14 8 37 -4 40 9C47 -5 64 11 40 27M32 29C12 36 4 23 15 20C8 8 29 6 32 29M47 31C49 7 71 10 64 21C77 23 66 37 47 31"/></svg>'
const band=(a,b)=>'<div class="band"><span>'+a+'</span>'+sprig+'<span>'+b+'</span></div>'
const cover=`<section id="cover" class="sheet cover"><div class="bookname">${sprig}<div class="caps">The art of a little world</div><h1>Strawberry<br><em>Hollow</em></h1><div class="subtitle">A field guide to art direction</div></div><a href="#contents" class="open">Open the book ↓</a><div class="edition caps">Field edition &nbsp; № 01</div></section>`
const index=`<section class="sheet toc" id="contents">${band('Strawberry Hollow','Contents')}<div class="split"><div><h2>Down in<br>the <em>clover</em></h2><p class="lead">Remember being little enough to believe that something extraordinary might live beneath a stone?</p><p>Strawberry Hollow begins there. A fallen branch is a bridge. A leaf is a boat. A strawberry is almost too big to carry home.</p><p>Somewhere beneath the roots of an old tree, someone has left a lantern burning.</p><div class="hand">Sit quietly for a moment.</div></div><div class="links">${pages.map(p=>`<a href="#s${p.id}"><span>${p.id}</span>${p.title}<small>${p.part}</small></a>`).join('')}</div></div><footer>Seven original concepts · Twelve studies <span>Studio edition &nbsp; / &nbsp; 01</span></footer></section>`
function spread(p){
 const src=path(p.pic),self=p.pic==='Selfie', scale=self?2.35:3.2,centre=(v,z)=>Math.min(100,Math.max(0,(v*z-50)/(z-1)))
 return `<section class="sheet study" id="s${p.id}">${band('Strawberry Hollow &nbsp; / &nbsp; Art direction',p.id+' &nbsp; · &nbsp; '+p.part)}
 <h2>${p.title}</h2><div class="columns"><div class="plate"><div class="art ${self?'portrait':''}"><img src="${src}" alt="${p.pic} concept" loading="eager">${p.details.map((d,i)=>`<button class="pin" style="left:${d.x}%;top:${d.y}%" aria-label="Enlarge ${d.caption}">${i+1}</button>`).join('')}</div>
 <div class="crops">${p.details.map((d,i)=>`<button aria-label="Study ${d.caption}" class="crop" style="background-image:url('${src}');background-position:${centre(d.x,scale)}% ${centre(d.y,scale*1.86/(self?1:1.777))}%;background-size:${self?'235%':'320%'} auto"><b>${i+1}</b></button>`).join('')}</div>
 <div class="credit"><a href="${src}" target="_blank">Original concept &nbsp; / &nbsp; ${p.pic==='FirstSteps'?'First Steps':p.pic}</a><span class="web">Open original ↗</span></div>
${p.id==='03'?'<div class="palette" aria-label="Colours sampled from the painting"><span><i style="background:#69630B"></i>#69630B</span><span><i style="background:#A4A85E"></i>#A4A85E</span><span><i style="background:#8FD8C9"></i>#8FD8C9</span><span><i style="background:#FDC95D"></i>#FDC95D</span><span><i style="background:#FDCB9E"></i>#FDCB9E</span><span><i style="background:#BA4032"></i>#BA4032</span></div>':''}
 </div><div class="notes"><p class="lead">${p.intro}</p>${p.details.map((d,i)=>`<div class="entry"><b>${i+1}</b><div><h3>${d.caption}</h3><p>${d.text}</p></div></div>`).join('')}</div></div>
 <footer><div><span class="caps">In the field</span><p>${p.test}</p></div><div class="hand">${p.note}</div></footer></section>`
}
const end=`<section class="sheet closing" id="end"><div><div class="caps">Strawberry Hollow &nbsp; / &nbsp; Studio notes</div><h2>Keep the <em>wonder.</em></h2><p class="lead">A forest worth caring for gives us a reason to look closer, a place to linger and something worth coming back to see.</p><p>These seven early paintings guide the feeling of the world. The studies and suggested scenes are art direction. For scale, movement and contact, compare the work with Chibi in the playable game.</p><p class="web"><a href="artwork/studies/first-clover.md">First study brief ↗</a> &nbsp; <a href="#contents">Contents ↑</a></p>${sprig}</div></section>`
fs.writeFileSync('index.html',`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Strawberry Hollow · The Art of a Little World</title><link rel="stylesheet" href="tools/book.css"><body><main>${cover+index+pages.map(spread).join('')+end}</main>
<nav aria-label="Book navigation"><a href="#contents">☷ &nbsp; Contents</a><span id="where"></span><button id="prev" aria-label="Previous page">←</button><button id="next" aria-label="Next page">→</button><a href="Strawberry-Hollow.pdf">PDF ↓</a></nav>
<dialog><button class="close">Close ×</button><div class="detail"></div><h3></h3><p></p></dialog><script src="tools/view.js"></script></body></html>`)
