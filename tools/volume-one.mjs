import {preparePortablePrint} from './portable-print.mjs'
import fs from 'node:fs'
import {fileURLToPath, pathToFileURL} from 'node:url'
import {marked} from 'marked'
import {chromium} from 'playwright'

process.chdir(fileURLToPath(new URL('../', import.meta.url)))
const dir = 'act-1/volume-1'
const files = fs.readdirSync(dir).filter(f => /^\d{2}\.md$/.test(f)).sort()
if (files.length !== 24 || files.some((f,i) => Number(f.slice(0,2)) !== i+1)) throw Error('Expected chapters 01 through 24')
const escape = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const studies = {
  '01': ['artwork/studies/016-overview/revision-j/render.png','Atlas J · The road turns beside the pier.'],
  '02': ['artwork/studies/012-family/child-height/render.png','012 B · Her hand finds Mum while the adults look away.'],
  '03': ['artwork/studies/017-arrival/interior-review/window-b/render.png','017 · From the east window, the net and the flowering tree.'],
  '04': ['artwork/studies/021-lunch/revision-c/render.png','021 C · A pen beside the open map.'],
  '07': ['artwork/studies/017-arrival/revision-b/render.png','017 B · Arrival reference. Clear the car and boxes on departure.'],
  '08': ['artwork/studies/018-park/revision-c/render.png','018 C · Study the empty pitch just before the encounter.'],
  '10': ['artwork/studies/022-crossing/render.png','022 · The first climb.'],
  '11': ['artwork/studies/023-bank/render.png','023 · Ribbon and light reference. The movement follows the slope plan.'],
  '15': ['artwork/studies/024-clearing/revision-b/render.png','024 B · A smile across the moss.'],
  '17': ['artwork/studies/012-family/lineup/render.png','012 A · Compare their heights on level ground.'],
  '18': ['artwork/studies/015-creatures/butterfly-b/render.png','015 B · One butterfly seen at two scales.'],
  '05': ['artwork/studies/004-unpacked-bedroom/compact.png', 'Study 004 · The compact seated pose and morning light.'],
  '06': ['artwork/studies/005-shoes/second-shoe.png', 'Study 005 · A pose study. In the story, the goggles go on last.'],
  '09': ['artwork/studies/006-park/G.png', 'Study 006 · Park G. Leave clear sky around the butterfly.'],
  '13': ['artwork/studies/001-woodland-clover/2026-12-13/B.png', 'Study 001 · Clover B. Shelter beneath the rounded lobes.'],
  '12': ['artwork/studies/023-bank/render.png','Study 023 · The ribbon and the marked root. Compare their scale after the fall.'],
  '22': ['artwork/studies/021-lunch/revision-c/render.png','Study 021 C · The brochure and pen. Mum’s drawing comes later.'],
  '23': ['artwork/studies/024-clearing/revision-b/render.png','Study 024 B · The sheltered clearing and the two friends.'],
  '24': ['artwork/studies/008-a-little-courage-from-both/storyboard.png','Study 008 · Follow the six beats of the first meeting.'],
  '20': ['artwork/studies/007-chibi/courage.png', 'Study 007 · Look for the worry that remains in her brows.'],
  '21': ['artwork/studies/007-chibi/comfort.png', 'Study 007 · The scarf against her cheek. The canopy is an earlier exploration.'],
  '14': ['artwork/studies/008-a-little-courage-from-both/storyboard.png', 'Study 008 · Six beats of a first meeting. The fairy’s appearance is provisional.'],
  '16': ['artwork/studies/007-chibi/turnaround/everyday.png', 'Study 007 · Chibi’s everyday appearance.'],
  '19': ['artwork/studies/009-pip/wings-ABC.png', 'Study 009 · Explorations of Pip’s wings.']
}
const details = {
  '16': [['artwork/studies/007-chibi/courage.png', 'Study 007 · Courage with worried brows.']],
  '17': [
    ['artwork/studies/010-mum/smart-casual/render.png','Study 010 · Mum H is the centre figure.'],
    ['artwork/studies/011-dad/render.png','Study 011 · Dad C is the right figure.']
  ]
}
const chapters = files.map(file => {
  const raw = fs.readFileSync(dir + '/' + file, 'utf8').trim()
  const match = raw.match(/^## (\d{2}) · (.+)\n([\s\S]*)$/)
  if (!match || match[1] !== file.slice(0, 2)) throw Error('Invalid chapter: ' + file)
  const [, n, title, body] = match
  const study = studies[n]
  if (study && !fs.existsSync(study[0])) throw Error('Missing artwork: ' + study[0])
  return {n, title, body: marked.parse(body), study}
})
const sprig = '<svg class="sprig" viewBox="0 0 40 30" aria-hidden="true"><path fill="currentColor" d="M20 29Q19 10 2 8Q3 21 18 23L19 29M20 27Q18 6 38 2Q39 18 23 20L22 29"/></svg>'
const band = label => `<header class="band"><span>Strawberry Hollow</span>${sprig}<span>${label}</span></header>`
const foot = (n, prev, next) => `<footer><span class="page-no">Volume I · Page ${n}</span><nav aria-label="Page navigation"><a href="#${prev}">← Previous</a><a href="#contents">Contents</a>${next ? `<a href="#${next}">Next →</a>` : ''}</nav></footer>`
const toc = chapters.map(c => `<a href="#p${c.n}"><b>${c.n}</b><span>${escape(c.title)}</span></a>`).join('\n')
const pages = chapters.map((c, i) => {
  const figure = ([src, caption]) => {
    if (!fs.existsSync(src)) throw Error('Missing artwork: ' + src)
    return `<figure><a href="${src}" target="_blank" rel="noopener"><img src="${src}" alt="${escape(caption)}"></a><figcaption>${escape(caption)}</figcaption></figure>`
  }
  const art = c.study ? `<div class="art-stack ${c.n === '14' ? 'portrait' : ''}">${figure(c.study)}${details[c.n] ? '<div class="art-details">' + details[c.n].map(figure).join('') + '</div>' : ''}</div>` : ''
  return `<section class="sheet chapter ${art ? 'illustrated' : 'written'}" id="p${c.n}">
    ${band('Narrative direction')}
    <div class="chapter-body"><article><div class="eyebrow">Act 1 · ${c.n}</div><h2>${escape(c.title)}</h2><div class="copy">${c.body}</div></article>${art}</div>
    ${foot(String(i + 3).padStart(2, '0'), i ? 'p' + chapters[i-1].n : 'contents', chapters[i+1] ? 'p' + chapters[i+1].n : '')}
  </section>`
}).join('\n')
const css = `
*{box-sizing:border-box}
:root{--ink:#343e32;--berry:#963f35;--sage:#53654b;--line:#d8c7a4;--paper:#fff8e8}
body{margin:0;background:#303e33;color:var(--ink);font:19px/1.52 Georgia,serif}
a{color:inherit;text-underline-offset:4px}a:focus-visible{outline:3px solid #bd643e;outline-offset:4px}
main{max-width:1500px;margin:auto}
.sheet{background:radial-gradient(ellipse at top left,#fffdf5,transparent 68%),var(--paper);padding:28px 5% 30px;margin-bottom:14px;min-height:min(65vw,900px);display:flex;flex-direction:column;position:relative}
.band,footer,.eyebrow,figcaption,.caps,nav,.toc b,.cover-link{font:700 12px/1.35 -apple-system,BlinkMacSystemFont,'Avenir Next',Arial,sans-serif;letter-spacing:.12em;text-transform:uppercase}
.band,footer{display:flex;align-items:center;justify-content:space-between;gap:12px;color:var(--sage)}
.band{border-bottom:1px solid var(--line);padding-bottom:12px}
.sprig{width:37px;height:28px;flex:none}
footer{border-top:1px solid var(--line);padding-top:14px;margin-top:auto}
footer nav{display:flex;gap:18px;letter-spacing:.06em}
footer a{text-decoration:none;color:var(--berry)}footer a:hover{text-decoration:underline}
h1,h2{font-family:Baskerville,Georgia,serif;font-weight:400;letter-spacing:-.045em;line-height:1.02;margin:0;color:#344c38}
h2{font-size:clamp(40px,5vw,76px);margin:10px 0 22px}
.eyebrow,.caps{color:var(--berry)}
.chapter-body{flex:1;display:grid;align-items:center;padding:30px 0;gap:5%}
.illustrated .chapter-body{grid-template-columns:1fr 1fr}
.written .chapter-body{max-width:850px;width:100%;margin:auto}
#p01 .copy p:first-child,#p15 .copy p:last-child{color:var(--berry);font:italic 1.45em/1.25 Georgia,serif}
.copy p{margin:0 0 .82em}.copy p:last-child{margin-bottom:0}
.copy h3{font-size:1.3em;color:var(--berry);margin:1em 0 .4em}
.copy blockquote{margin:1em 0;padding-left:1em;border-left:3px solid var(--line);font-style:italic}
.copy a{color:var(--berry)}.copy ul,.copy ol{padding-left:1.3em}
figure{margin:0;min-width:0}figure img{display:block;width:100%;max-height:58vh;object-fit:contain;border-radius:12px}
figure a{display:block}figcaption{color:var(--sage);letter-spacing:.065em;text-transform:none;margin-top:10px;font-size:13px}
.art-stack{min-width:0;display:grid;gap:12px}
.art-details{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.art-details img{max-height:180px}
.portrait{width:min(100%,440px);margin:auto}.portrait img{max-height:590px}
.cover{isolation:isolate;justify-content:center;overflow:hidden;min-height:min(65vw,900px);color:#fff8e8;background:#304334 url('artwork/studies/006-park/G.png') center/cover}
.cover:before{content:'';position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,#26382cef 0%,#26382cce 34%,#26382c36 70%,transparent)}
.cover h1{font-size:clamp(58px,8vw,124px);color:#fff8e8;max-width:700px;margin:22px 0}
.cover .caps,.cover .sprig{color:#ffe1a8}.cover p{font:italic clamp(22px,2.5vw,36px)/1.2 Georgia,serif;margin:0 0 22px}
.cover-link{display:inline-block;border:1px solid #ffecbcab;border-radius:30px;padding:10px 18px;text-decoration:none;margin:8px 10px 0 0}
.cover .sprig{width:54px;height:42px;margin-bottom:12px}
.contents-body{display:grid;grid-template-columns:.7fr 1.3fr;gap:6%;align-items:center;flex:1;padding:28px 0}
.contents-body p{max-width:30em}.toc{columns:2;column-gap:28px}
.toc a{display:flex;gap:12px;align-items:baseline;padding:8px 0;border-bottom:1px solid var(--line);text-decoration:none;break-inside:avoid;font-size:17px;line-height:1.3}
.toc a:hover{color:var(--berry)}.toc b{color:var(--berry);letter-spacing:0;flex:none}
@media screen and (max-width:850px){
  .sheet{min-height:0;padding:22px 5%;margin-bottom:8px}
  .illustrated .chapter-body,.contents-body{grid-template-columns:1fr;gap:20px}
  .chapter-body{padding:25px 0}.illustrated figure{max-width:640px}
  .portrait{max-width:420px}.cover{min-height:65vw}
}
@media screen and (max-width:520px){
  body{font-size:17px}.band,footer,.eyebrow,.caps,nav,.cover-link{font-size:10px;letter-spacing:.06em}
  .band .sprig{width:26px}footer nav{gap:9px}.toc{columns:1}
  .cover{min-height:440px;justify-content:flex-end;background-position:62% center}
  .cover:before{background:linear-gradient(0deg,#26382cf5,#26382c9c 65%,#26382c1f)}
  .cover h1{font-size:52px}.cover .sprig{width:34px;height:26px}
  h2{font-size:39px}.chapter-body{padding:22px 0}
}
@page{size:1320px 860px;margin:0}
@media print{
 body{background:var(--paper);font-size:19px;line-height:1.42}
 main{max-width:none;margin:0}
 .sheet{width:1320px;height:860px;min-height:0;margin:0;padding:27px 55px;break-after:page;overflow:hidden}
 .sheet:last-child{break-after:auto}
 h2{font-size:61px;margin:10px 0 20px}
 .chapter-body{padding:22px 0}
 .illustrated .chapter-body{grid-template-columns:1.3fr .9fr}
 .illustrated .chapter-body{padding:12px 0}
 .illustrated .copy p{margin-bottom:.45em}
 .cover{padding:70px 80px}
 .cover h1{font-size:108px}.cover-link,footer nav{display:none}
 .cover p{font-size:32px}.cover .sprig{width:56px;height:42px}
 .contents-body{padding:20px 0}.toc a{font-size:17px;padding:8px 0}
 figure img{max-height:510px}.art-details img{max-height:155px}.portrait img{max-height:590px}
}
`
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Change can be scary… · Strawberry Hollow</title><style>${css}</style></head><body><main>
<section class="sheet cover" id="cover">${sprig}<div class="caps">Strawberry Hollow · Act 1 · Volume I</div>
<h1>Change can<br>be scary…</h1><p>Narrative direction</p>
<div><a class="cover-link" href="#contents">Open the volume ↓</a><a class="cover-link" href="Act-1.pdf" download>Download PDF ↓</a></div></section>
<section class="sheet contents" id="contents">${band('Volume I · Contents')}
<div class="contents-body"><aside><div class="eyebrow">Act 1</div><h2>Contents</h2><p>Read 01–15 for the story. Continue with the cast and performance notes. Chapter 22 reveals the eventual homecoming.</p></aside><div class="toc">${toc}</div></div>
${foot('Contents', 'cover', 'p' + chapters[0].n)}</section>
${pages}</main>
<script>
const sheets=[...document.querySelectorAll('.sheet')];
addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||!['ArrowLeft','ArrowRight'].includes(e.key)||/INPUT|TEXTAREA|BUTTON/.test(e.target.tagName))return;
 const current=sheets.findLastIndex(s=>s.getBoundingClientRect().top<=innerHeight/3);
 const next=sheets[current+(e.key==='ArrowRight'?1:-1)];
 if(next){e.preventDefault();location.hash=next.id}
});
</script></body></html>`
fs.writeFileSync('act-1.html', html)
const browser = await chromium.launch({channel:'chrome'})
try {
  const page = await browser.newPage({viewport:{width:1320,height:860}})
  await page.goto(pathToFileURL(process.cwd() + '/act-1.html').href)
  await page.evaluate(() => document.fonts.ready)
  const missing = await page.evaluate(() => [...document.images].filter(i => !i.naturalWidth).map(i => i.src))
  if (missing.length) throw Error('Images failed: ' + missing.join(', '))
  for (const width of [320,390,768,1024,1320]) {
    await page.setViewportSize({width,height:860})
    if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)) throw Error('Horizontal overflow at ' + width)
  }
  await page.emulateMedia({media:'print'})
  const crowded = await page.evaluate(() => [...document.querySelectorAll('.sheet')].filter(s => s.scrollHeight > s.clientHeight + 2 || s.scrollWidth > s.clientWidth + 2).map(s => s.id))
  if (crowded.length) throw Error('Crowded print pages: ' + crowded.join(', '))
  await preparePortablePrint(page)
  await page.pdf({path:'Act-1.pdf',printBackground:true,preferCSSPageSize:true,outline:true,tagged:true})
  console.log('Built act-1.html and Act-1.pdf with ' + chapters.length + ' source pages')
} finally { await browser.close() }
