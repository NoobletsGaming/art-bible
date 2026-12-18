import fs from 'node:fs'
import {fileURLToPath,pathToFileURL} from 'node:url'
import {marked} from 'marked'
import {chromium} from 'playwright'

process.chdir(fileURLToPath(new URL('../',import.meta.url)))
const read = path => fs.readFileSync(path,'utf8')
const pad = n => String(n).padStart(2,'0')
const roles = ['Staging','Performance','Player paths']
const scenes = []
const cues = read('act-1/volume-2/cues.md').split('\n').filter(line=>/^\| \d{2} /.test(line)).map(line=>line.split('|').slice(1,-1).map(cell=>cell.trim()))
if(cues.length!==15 || cues.some((row,i)=>row[0]!==pad(i+1)||row.length!==4)) throw Error('Expected three rehearsal cues per scene')
function load(name,count) {
  const parts = read('act-1/volume-2/'+name+'.md').trim().split(/\n---\s*\n/)
  if (parts.length !== count) throw Error('Page count in '+name)
  return parts.map((part,i) => {
    const [,id,title,copy] = part.trim().match(/^## (\d\d|[A-E]) · (.+)\n([\s\S]*)$/) || []
    if (!title || id !== (count===3?name:'ABCDE'[i])) throw Error('Heading in '+name)
    return {id,title,copy:marked.parse(copy),key:'s'+id+(count===3?'-'+i:''),role:count===3?roles[i]:'Reading notes'}
  })
}
for(let i=1;i<=15;i++) scenes.push(load(pad(i),3))
const [intro,...notes] = load('notes',5)
const pages = [intro,...scenes.flat(),...notes]
const url = key => '#'+key
const link = (key,label) => '<a href="'+url(key)+'">'+label+'</a>'
const cover = `<section id="cover" class="cover">
<img src="artwork/studies/020-bedroom/revision-e/render.png" alt="Chibi looking out from beside her open moving box">
<div class="covertext"><small>Strawberry Hollow　 /　 Act 1</small>
<h1>Change can<br>be scary...</h1><p>Volume II　 ·　 Directing the wordless scenes</p>
<nav>${link('contents','Open the book')}<a download href="Act-1-Volume-II.pdf">Download PDF</a></nav></div></section>`
const header = label => `<header>Strawberry Hollow <span>Act 1　 /　 Volume II</span></header><small>${label}</small>`
const entries = pages.map((page,i) => ({...page,num:pad(i+3)}))
const contents = `<section id="contents">${header('Scene direction')}<h2>Contents</h2>
<div class="listing">${entries.filter(p=>p.role!==roles[1]&&p.role!==roles[2]).map(p=>link(p.key,'<b>'+p.id+'</b><span>'+p.title+'</span><i>'+p.num+'</i>')).join('')}</div>
<footer>${link('cover','Cover')}<span>02</span></footer></section>`
const html = entries.map(({id,num,title,role,copy,key},i) => {
  const scene = Number(id)
  const tabs = scene ? roles.map((name,j)=>link('s'+id+'-'+j,name===role?'<b>'+name+'</b>':name)).join('') : ''
  const cue = scene ? `<aside><b>${['Hold the frame','Try another take','Edge case'][roles.indexOf(role)]}</b>${cues[scene-1][roles.indexOf(role)+1]}</aside>` : ''
  const zone = !scene?'Companion':scene<7?'The new house':scene<11?'Beyond the fence':'Under the leaves'
  return `<section id="${key}" class="page phase${scene<7?1:scene<11?2:3}">
  ${header(zone+'　 /　 '+(scene?'Scene ':'Note ')+id+'　 /　 '+role)}
  <h2>${title}</h2><nav class="tabs">${tabs}</nav><article>${copy}</article>${cue}
  <footer><nav>${link(entries[i-1]?.key||'contents','← Back')}${link('contents','Contents')}${link(entries[i+1]?.key||'cover',entries[i+1]?'Next →':'Cover')}</nav><span>${num}</span></footer></section>`
}).join('\n')
const out='act-1-volume-ii.html'
fs.writeFileSync(out,`<!doctype html><html lang="en-GB"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Change can be scary... · Volume II</title><style>${read('tools/volume-two.css')}</style>
<main>${cover}${contents}${html}</main>
<script>
const sheets=Array.from(document.querySelectorAll('section'))
addEventListener('keydown',event=>{
 if(event.metaKey||event.ctrlKey||event.altKey||!['ArrowLeft','ArrowRight'].includes(event.key))return
 const i=sheets.findLastIndex(s=>s.getBoundingClientRect().top<innerHeight/3)
 const target=sheets[i+(event.key==='ArrowRight'?1:-1)]
 if(target){event.preventDefault();location.hash=target.id}
})
</script></html>`)
const browser = await chromium.launch({channel:'chrome'})
try {
  const p=await browser.newPage()
  await p.goto(pathToFileURL(process.cwd()+'/'+out).href)
  const errors=await p.evaluate(()=>[...document.links].filter(a=>a.hash&&!document.getElementById(a.hash.slice(1))).map(a=>a.href))
  if(errors.length||!await p.locator('img').evaluate(el=>el.naturalWidth))throw Error('Broken destinations or cover '+errors)
  for(const width of [320,390,768,1024,1320]){
    await p.setViewportSize({width,height:860})
    if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth))throw Error('Overflow at '+width)
  }
  await p.emulateMedia({media:'print'})
  const excess=await p.evaluate(()=>Array.from(document.querySelectorAll('section')).filter(el=>el.scrollHeight>el.clientHeight+1||el.scrollWidth>el.clientWidth+1).map(el=>[el.id,el.scrollHeight-el.clientHeight]))
  if(excess.length)throw Error('Print overflow '+JSON.stringify(excess))
  await p.pdf({path:'Act-1-Volume-II.pdf',printBackground:true,preferCSSPageSize:true,outline:true,tagged:true})
  console.log('Checked links, cover, five widths and print layout for '+(pages.length+2)+' pages')
} finally {await browser.close()}
