const {chromium}=require('playwright'),{pathToFileURL}=require('node:url')
process.chdir(__dirname+'/..')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
 const p=await browser.newPage({viewport:{width:1280,height:900}}),errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.goto(pathToFileURL(process.cwd()+'/index.html').href)
 await p.evaluate(()=>document.fonts.ready)
 await p.evaluate(()=>{for(const b of document.querySelectorAll(".pin,.crop")){b.click();if(!document.querySelector("dialog[open] h3")?.textContent)throw Error("Missing detail");document.querySelector(".close").click()}})
 await p.locator('#s02 .pin').first().click()
 await p.locator('dialog[open]').waitFor({timeout:2000})
 await p.keyboard.press('Escape')
 for(let width of [320,390,768,1024,1280]){
 await p.setViewportSize({width,height:900})
 if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth))errors.push('overflow '+width)
 }
 await p.emulateMedia({media:'print'})
 const check=await p.evaluate(()=>[...document.querySelectorAll('.study,.toc')].map(s=>[s.id,Math.round(s.querySelector('footer').getBoundingClientRect().top-s.querySelector('.columns,.split').getBoundingClientRect().bottom)]))
 console.log(check)
 for(const [id,gap] of check)if(gap<4)errors.push('crowded '+id)
 if(await p.evaluate(()=>[...document.images].some(i=>!i.naturalWidth)))errors.push('missing image')
 if(errors.length)throw Error(errors.join(', '))
 await p.evaluate(()=>document.querySelectorAll("a").forEach(a=>{if(!a.hash)a.removeAttribute("href")}))
 await p.pdf({path:'Strawberry-Hollow.pdf',printBackground:true,preferCSSPageSize:true,outline:true,tagged:true})
 await p.goto(pathToFileURL(process.cwd()+'/story.html').href)
 await p.evaluate(()=>document.fonts.ready)
 if(!await p.evaluate(()=>document.querySelectorAll('section').length>=5 && [...document.images].every(i=>i.naturalWidth)))throw Error('Incomplete Story Bible')
 if(errors.length)throw Error(errors.join(', '))
 await p.pdf({path:'Story-Bible.pdf',width:'230mm',height:'340mm',margin:{top:'14mm',bottom:'14mm',left:'17mm',right:'17mm'},printBackground:true,outline:true,tagged:true})
 await require('./chibi-print.cjs')(p,pathToFileURL(process.cwd()+'/chibi.html').href)
 if(errors.length)throw Error(errors.join(', '))
 }finally{await browser.close()}
})()
