const fs=require('node:fs'),{marked}=require('marked')
process.chdir(__dirname+'/..')
const files=['NORTH_STAR.md',...fs.readdirSync('story').filter(f=>/^\d+.*\.md$/.test(f)).sort().map(f=>'story/'+f)]
const chapters=files.map((file,i)=>{
 const text=fs.readFileSync(file,'utf8')
 return {title:text.split('\n')[0].slice(2),body:marked.parse(text),id:'chapter-'+i}
})
const art=['FirstSteps','Environment Style','Inside the Grotto','Clover Bank Study 01','Underwater']
fs.writeFileSync('story.html',`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Strawberry Hollow · Story Bible</title>
<style>
*{box-sizing:border-box}body{background:#fbf5e7;color:#343f32;margin:0;font:20px/1.6 Georgia,serif}header,section{max-width:860px;margin:auto;padding:32px 6%}header{padding-bottom:0}header>a,section>a,small{font:600 13px system-ui;letter-spacing:.08em}nav{margin-top:1em;display:flex;gap:8px 24px;flex-wrap:wrap;font:16px/1.5 system-ui}a{color:#874137;text-underline-offset:4px}img{display:block;width:100%;border-radius:45% 45% 0 0 / 9% 9% 0 0;margin-bottom:24px}h1,h2,h3{line-height:1.12;font-weight:400}h1{font-size:clamp(36px,5vw,60px);margin:16px 0}h2{color:#874137;margin-top:1.5em}h3{font-style:italic;margin-top:2em}blockquote{margin:2em 0;padding-left:1em;border-left:3px solid #c59458;color:#874137}blockquote p{margin:.2em 0}li{margin:.6em 0}table{width:100%;border-collapse:collapse;font:16px/1.4 system-ui;overflow-wrap:anywhere}td,th{padding:8px 5px;text-align:left;border-bottom:1px solid #d5c7a7} @media(max-width:540px){body{font-size:17px}table{font-size:13px}}@media print{nav,a{display:none}section{break-before:page;padding:0}section:first-of-type{break-before:auto}h1,h2,h3,img,small{break-after:avoid}tr,blockquote{break-inside:avoid}body{font-size:13pt}}
</style><header id="top"><a href="index.html">← Strawberry Hollow · Art Bible</a><h1>Story Bible</h1><nav>${chapters.map(c=>'<a href="#'+c.id+'">'+c.title+'</a>').join('')}</nav></header>
${chapters.map((c,i)=>'<section id="'+c.id+'"><img src="artwork/originals/'+art[i]+'.png" alt=""><small>'+(i?'CHAPTER 0'+i:'OUR NORTH STAR')+'</small>'+c.body+'<a href="#top">Contents ↑</a></section>').join('')}</html>`)
