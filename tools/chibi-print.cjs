module.exports=async function printChibi(p,url){
  await p.emulateMedia({media:'screen'})
  await p.goto(url)
  await p.evaluate(()=>document.fonts.ready)
  await p.evaluate(()=>{
    if(document.querySelectorAll('.plate').length<25)throw Error('Incomplete book')
    for(const link of document.querySelectorAll('a[href^="#"]'))
      if(!document.getElementById(link.hash.slice(1)))throw Error(link.href)
    for(const img of document.images)if(!img.naturalWidth)throw Error(img.src)
  })
  for(const width of [320,390,768,1024,1320]){
    await p.setViewportSize({width,height:860})
    if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth))throw Error('Chibi overflow '+width)
  }
  await p.emulateMedia({media:'print'})
  const crowded=await p.evaluate(()=>[...document.querySelectorAll('section')].filter(s=>s.scrollHeight>s.clientHeight+1||s.scrollWidth>s.clientWidth+1).map(s=>s.id))
  if(crowded.length)throw Error('Crowded pages '+crowded)
  await p.evaluate(()=>document.querySelectorAll('figure a').forEach(a=>a.removeAttribute('href')))
  await p.pdf({path:'The-Making-of-Chibi.pdf',printBackground:true,preferCSSPageSize:true,outline:true,tagged:true})
}
