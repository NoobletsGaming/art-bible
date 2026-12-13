import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
import {marked} from 'marked'
process.chdir(fileURLToPath(new URL('../', import.meta.url)))
const dir='artwork/studies/007-chibi/'
const [heading,...entries]=fs.readFileSync(dir+'book.md','utf8').trim().split(/^## /m)
const title=heading.slice(2).trim()
const number=n=>String(n).padStart(2,'0')
const chapters=entries.map((entry,i)=>{
  const [meta,picture,...copy]=entry.trim().split(/\n\n+/)
  const [label,name]=meta.split(' | ')
  const [,alt,path]=picture.match(/^!\[(.+)\]\((.+)\)$/)
  if(!name || !copy.at(-1).startsWith('> ') || !fs.existsSync(dir+path)) throw Error(meta)
  return {label,name,alt,src:dir+path,html:marked.parse(copy.join('\n\n')),id:'p'+number(i+3)}
})
const ornament='<svg width="40" height="28" viewBox="0 0 40 28" fill="currentColor" aria-hidden="true"><path d="M20 27Q19 9 2 7Q2 20 18 21L19 27M20 25Q18 4 38 1Q39 17 23 18L21 27"/></svg>'
const band=(left,right)=>`<header><span>${left}</span>${ornament}<span>${right}</span></header>`
const foot=n=>`<footer><a href="#contents">Contents</a><span>The Making of Chibi</span><span>${number(n)}</span></footer>`
const toc=chapters.map((c,i)=>`<a href="#${c.id}"><b>${number(i+3)}</b>${c.name}</a>`).join('')
const pages=chapters.map((c,i)=>`<section id="${c.id}" class="plate">
${band('Strawberry Hollow',c.label)}
<div class="layout"><figure><a href="${c.src}" target="_blank"><img src="${c.src}" alt="${c.alt}"></a></figure>
<article><h2>${c.name}</h2>${c.html}</article></div>
${foot(i+3)}</section>`).join('\n')
fs.writeFileSync('chibi.html',`<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><title>${title} · Strawberry Hollow</title>
<style>${fs.readFileSync('tools/chibi.css','utf8')}</style>
<main><section class="cover" id="cover">
<div>${ornament}<small>Strawberry Hollow</small><h1>The Making<br>of <em>Chibi</em></h1>
<p>A character in seven studies</p><a href="#contents">Open the book ↓</a></div></section>
<section id="contents">${band('Strawberry Hollow','Character bible')}
<div class="index"><aside><h2>There she is.</h2><p>Before you turn the page, picture her from behind. A lavender strap, a coral scarf and a little sprout leaning towards something you can’t quite see.</p>
<p>Start with the character card. Use each comparison for the feature named on its page. The last two pages look ahead to production.</p><p class="web">Select a picture to see the original. Use the arrow keys to turn pages.</p></aside><nav>${toc}</nav></div>${foot(2)}</section>
${pages}</main><script>
const pages=[...document.querySelectorAll('section')]
addEventListener('keydown',e=>{
 if(e.metaKey||e.ctrlKey||e.altKey||!['ArrowLeft','ArrowRight'].includes(e.key))return
 const current=pages.findLastIndex(p=>p.getBoundingClientRect().top<=innerHeight/3)
 const next=pages[current+(e.key==='ArrowRight'?1:-1)]
 if(next){e.preventDefault();location.hash=next.id}
})
</script></html>`)
