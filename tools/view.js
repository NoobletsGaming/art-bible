const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s))
const pages=all('.sheet'),viewer=$('dialog')
for(const p of all('.study')){
 const img=p.querySelector('img')
 p.querySelectorAll('.pin,.crop').forEach((b,i)=>{
  const index=i%3,entry=p.querySelectorAll('.entry')[index],pin=p.querySelectorAll('.pin')[index]
  b.onclick=()=>{
   const box=$('.detail')
   $('dialog h3').textContent=entry.querySelector('h3').textContent
   $('dialog p').textContent=entry.querySelector('p').textContent
   box.style.backgroundImage='url("'+img.src+'")'
   viewer.showModal()
   const w=Math.max(box.clientWidth*2.35,box.clientHeight*img.naturalWidth/img.naturalHeight*1.4),h=w*img.naturalHeight/img.naturalWidth
   const centre=(a,b,p)=>Math.min(0,Math.max(a-b,a/2-b*parseFloat(p)/100))+'px'
   box.style.backgroundSize=w+'px auto'
   box.style.backgroundPosition=centre(box.clientWidth,w,pin.style.left)+' '+centre(box.clientHeight,h,pin.style.top)
  }
 })
}
$('.close').onclick=()=>viewer.close()
viewer.onclick=e=>{if(e.target===viewer)viewer.close()}
let current=0
function sync(){
 current=pages.findLastIndex(p=>p.getBoundingClientRect().top<=innerHeight*.36)
 current=Math.max(0,current)
 $('#where').textContent=(current+1)+' / '+pages.length
 $('#next').disabled=current===pages.length-1
 $('#prev').disabled=current===0
}
$('#next').onclick=()=>pages[current+1]?.scrollIntoView()
$('#prev').onclick=()=>pages[current-1]?.scrollIntoView()
addEventListener('scroll',sync);addEventListener('load',sync);sync()
addEventListener('keydown',e=>{if(viewer.open||e.metaKey||e.ctrlKey||e.altKey)return
 if(e.key==='ArrowLeft')$('#prev').click()
 if(e.key==='ArrowRight')$('#next').click()
})
