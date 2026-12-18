import fs from 'node:fs'
import {fileURLToPath,pathToFileURL} from 'node:url'
import {marked} from 'marked'
import {chromium} from 'playwright'
import './act-map.mjs'
process.chdir(fileURLToPath(new URL('../',import.meta.url)))
const dir='act-1/volume-3/',read=f=>fs.readFileSync(f,'utf8')
const sections={district:'The neighbourhood',house:'The family house',trail:'The woodland',small:'Under the leaves',shots:'The camera book',handoff:'Concept briefs & review'}
const pages=Object.entries(sections).flatMap(([name,label])=>read(dir+name+'.md').trim().split(/\n---\s*\n/).map((page,i)=>{
 const [,title,body]=page.trim().match(/^## (.+)\n([\s\S]+)$/)
 const src=body.match(/!\[.*?\]\((.*?\.svg)\)/)?.[1]
 const markup=marked.parse(body.replace(/!\[.*?\]\(.*?\.svg\)/,''))
 return {key:name+(i+1),name,label,title,src,markup}
}))
const count=pages.length+2
const z=n=>String(n).padStart(2,'0')
const header=t=>`<header>Strawberry Hollow <span>Act 1　 /　 Volume III</span></header><small>${t}</small>`
const sectionsHtml=pages.map((p,i)=>`<section id="${p.key}">${header(p.label+'　 /　 '+z(i+1))}<h2>${p.title}</h2>
${p.src?`<a class="plate" aria-label="Open ${p.title} at full size" href="${dir+p.src}" target="_blank"><img alt="${p.title}" src="${dir+p.src}"></a>`:''}
<article>${p.markup}</article><footer><nav><a href="#${pages[i-1]?.key||'contents'}">← Back</a><a href="#contents">Contents</a><a href="#${pages[i+1]?.key||'cover'}">${i+1===pages.length?'Cover':'Next →'}</a></nav><span>${z(i+3)}</span></footer></section>`).join('\n')
const toc=Object.entries(sections).map(([name,label])=>`<div><h3>${label}</h3>${pages.map((p,i)=>p.name===name?`<a href="#${p.key}"><b>${z(i+3)}</b> ${p.title}</a>`:'').join('')}</div>`).join('')
const out='act-1-volume-iii.html'
fs.writeFileSync(out,`<!doctype html><html lang="en-GB"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>From car to clearing · Strawberry Hollow</title><style>${read('tools/volume-two.css')}${read('tools/volume-three.css')}</style>
<main><section id="cover" class="cover"><img src="artwork/studies/016-overview/revision-j/render.png" alt="Atlas J · Strawberry Hollow">
<div class="covertext"><small>Strawberry Hollow　 /　 Act 1</small><h1>From car<br>to clearing</h1><p>Volume III　 ·　 Geography and layout</p><nav><a href="#contents">Read the plans</a><a download href="Act-1-Volume-III.pdf">Download PDF</a></nav></div></section>
<section id="contents">${header('Working plans　 /　 Review edition')}<h2>Contents</h2><p>Read north upwards in plan. Open any diagram for a closer look. Dimensions are proposed for visual review.</p><div class="index">${toc}</div><footer><a href="#cover">Cover</a><span>02</span></footer></section>
${sectionsHtml}</main><script>
const sheets=[...document.querySelectorAll('section')]
addEventListener('keydown',e=>{
 if(e.metaKey||e.ctrlKey||e.altKey||!['ArrowLeft','ArrowRight'].includes(e.key))return
 const i=sheets.findLastIndex(s=>s.getBoundingClientRect().top<innerHeight/3)
 const next=sheets[i+(e.key==='ArrowRight'?1:-1)]
 if(next){e.preventDefault();location.hash=next.id}
})
</script></html>`)
const browser=await chromium.launch({channel:'chrome'})
try{
 const p=await browser.newPage()
 await p.goto(pathToFileURL(process.cwd()+'/'+out).href)
 const errors=await p.evaluate(()=>[...[...document.links].filter(a=>a.hash&&!document.getElementById(a.hash.slice(1))).map(a=>a.href),...[...document.images].filter(i=>!i.naturalWidth).map(i=>i.src)])
 if(errors.length)throw Error('Broken links '+errors)
 for(const width of [320,390,768,1024,1320]){
  await p.setViewportSize({width,height:850})
  if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth))throw Error('Screen overflow '+width)
 }
 await p.emulateMedia({media:'print'})
 const excess=await p.evaluate(()=>[...document.querySelectorAll('section')].filter(e=>e.scrollHeight>e.clientHeight+1).map(e=>[e.id,e.scrollHeight-e.clientHeight]))
 if(excess.length)throw Error('Print overflow '+JSON.stringify(excess))
 await p.pdf({path:'Act-1-Volume-III.pdf',printBackground:true,preferCSSPageSize:true,outline:true,tagged:true})
 console.log(count+' pages, '+pages.filter(p=>p.src).length+' diagrams')
}finally{await browser.close()}
