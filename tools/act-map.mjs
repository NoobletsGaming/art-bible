import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('../act-1/volume-3/',import.meta.url)))
const {door,eye,window:win,goal,butterfly:wing,tree,ball,pitch,southRail,walk,drive,photo,family}=JSON.parse(fs.readFileSync('site.json'))
const trail=JSON.parse(fs.readFileSync('trail.json'))
export const length = pts=>pts.slice(1).reduce((n,[x,y],i)=>n+Math.hypot(x-pts[i][0],y-pts[i][1]),0)
const [slipX,slipY]=trail.at(-1)
const green='#285444',red='#a44440',water='#a9d5df',leaf='#dce8cc',cream='#fffaf0',gold='#a36b23',blue='#246385'
let g,x0,y0,k
function begin(x,y,scale){
  x0=x;y0=y;k=scale
  g='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 520" font-family="Arial,sans-serif" font-size="18" fill="'+green+'"><rect width="900" height="520" fill="'+cream+'"/>'
}
const X=x=>+(x0+k*x).toFixed(2),Y=y=>+(y0-k*y).toFixed(2)
function box(x,y,w,h,fill,stroke=green){g+='<rect x="'+X(x)+'" y="'+Y(y+h)+'" width="'+w*k+'" height="'+h*k+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="1.6"/>'}
function line(pts,col=green,w=2,dash=''){g+='<polyline points="'+pts.map(([x,y])=>X(x)+','+Y(y)).join(' ')+'" stroke="'+col+'" stroke-width="'+w+'" stroke-dasharray="'+dash+'" fill="none" stroke-linejoin="round"/>'}
function dot([x,y],col=red,r=5){g+='<circle cx="'+X(x)+'" cy="'+Y(y)+'" r="'+r+'" fill="'+col+'"/>'}
function label(x,y,s,align='start',c=green,size=18){g+='<text x="'+X(x)+'" y="'+Y(y)+'" text-anchor="'+align+'" font-size="'+size+'" fill="'+c+'" stroke="'+cream+'" stroke-width="4" paint-order="stroke">'+s+'</text>'}
function save(name){fs.writeFileSync('site-'+name+'.svg',g+'</svg>\n')}
function key(x,y,m){
 line([[x,y],[x+m,y]],green,4);label(x+m/2,y+10/k,m+' m','middle')
 label(x,y+36/k,'N ↑')
}
function field(){
 box(...pitch,leaf);box(-5,0,10,8,'#efc5a1')
 box(11,-3,65,39,'none')
 line([[9,-5],[78,-5],[78,38],[9,38],[9,-5]],'#d3b690',Math.max(2,k))
 line([[68,14],[69,14],[69,20],[68,20]],green,2)
 dot(goal,green,3);dot(wing,red,4);dot(tree,'#cc7193',6)
}
function district(){
 box(-160,-44,92,89,water,water)
 box(-83,-7,16,2.5,'#d5ab79')
 line([[157,35],[133,10],[109,-22],[79,-35],[23,-30],[-69,-31]],water,8)
 box(-33,-35,2,8,'#d5ab79')
 for(const x of [-44,-31,-18])box(x,0,10,8,'#e8d8c5')
 for(let x=-36;x<=68;x+=13)box(x,43,10,7,'#e8d8c5')
 box(83,-9,162,110,leaf,leaf)
}
begin(343,336,2.10);district();field()
line(drive,blue,3);line([...walk,...trail],red,4);dot([slipX+6,slipY])
label(-110,19,'Lake','middle');label(-81,-17,'Pier','middle');label(-6,15,'Home','end')
label(41,21,'Field','middle');label(83,-17,'Brush gap');label(188,89,'Pip’s clearing','middle')
label(148,69,'Woodland','middle');label(-94,119,'Pastel city · NW','middle')
label(-117,65,'Car approach','middle',blue);label(36,-44,'Creek','middle',blue)
label(-140,-73,'Blue  /  family car      Red  /  Chibi on foot      Green  /  field and forest')
key(197,-49,40);save('world')
begin(556,330,3.7);district();field()
line(drive,'#ded4c4',18);line(drive,blue,3)
for(const i of [2,4,7,10])dot(drive[i],blue)
line([drive[4],[-78,-6]],blue,2,'5 5')
line([[-45,-20],[-45,-16]],green,4);line([[-45,-12],[-45,-8]],green,4)
label(-112,69,'From city ↘','middle',blue);label(-109,18,'Lake','middle')
label(-91,-13,'Pier','middle');label(-46,-25,'Gate','middle');label(-32,-41,'Footbridge','middle')
label(0,13,'Home','middle');label(43,18,'Empty field','middle')
label(-134,-33,'Arrival · NW to SE');key(59,-41,10);save('drive')
begin(174,320,7.6);field()
line(walk,red,4);line([eye,wing],blue,2,'7 4');line([eye,goal],blue,2,'7 4')
dot(tree,'#cc7193',8);dot(ball,gold);line([eye,tree],red,2,"3 5");dot(eye,blue);dot([84,-5])
label(-8,4,'Home','end');label(5,10,'Window','middle',blue)
label(42,22,'52 × 30 m pitch','middle');label(69,18,'Goal','start')
label(42,3,'Ball','middle',gold);label(35,-11,'1.8 m path · east →','middle',red)
label(63,-12,'Wing','middle',red);label(74,-15,'Tree','middle');label(84,0,'Trail','middle')
label(40,33,'Complete circuit outside fence','middle')
key(-19,-17,10);save('park')
begin(425,227,27)
box(-5,0,10,8,'#edd9be');box(-10,-9,4,14,'#e7e2d8')
box(-9,-7,2,4,'#c9dcdd');box(6,-10,8,2.5,'#ebdbc1')
box(2,-6,2,6,'#fffdf6');line([[3,-5],[17,-5]],red,4)
line([[0,-7],[-4,0],[4,0],[0,-7]],blue,2,'6 4')
for(const a of [-.95,0,.95])dot([a,-2],green,7)
dot(photo,blue);dot(door);dot([1,-2],gold)
g+='<circle cx="'+X(1)+'" cy="'+Y(-2)+'" r="81" stroke="'+gold+'" stroke-width="2" stroke-dasharray="4 6" fill="none"/>'
line([[6,-3],[6,7]],'#d3b690',9);line([[5,-2],[7,-2]],green,5);label(7,1,'Side gate');label(-8,2,'Drive','middle');label(-11,-5,'Car','end')
label(0,4,'Home · 10 × 8 m','middle');label(0,1.5,'South window at x 3','middle')
label(5,-1,'Mum · 3 m recall','start',gold);label(7,-4.5,'To field →','start',red)
label(1,-7.5,'Camera','start',blue);label(10,-9.05,'Moving truck','middle')
label(-14,-10.5,'Street edge');key(9,3,3);save('garden')
// Landscape A4 brochure, with two folds and a separate closed view.
g='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 520" font-family="Arial,sans-serif" fill="#285444"><rect width="900" height="520" fill="#fffaf0"/>'
g+='<text x="25" y="34" font-size="24" font-weight="bold">Lunch · the A4 brochure</text>'
g+='<rect x="35" y="65" width="570" height="403" rx="3" fill="#f4ebd8" stroke="#285444" stroke-width="2"/>'
for(const x of [225,415])g+='<path d="M'+x+' 65V468" stroke="#a36b23" stroke-width="2" stroke-dasharray="6 5"/>'
g+='<g font-size="18"><text x="50" y="93">Lake &amp; homes</text><text x="240" y="93">Field &amp; woods</text><text x="430" y="93">Clubs</text></g>'
g+='<path d="M50 112H125V225H50Z" fill="#a9d5df"/><path d="M82 248L155 190L202 188" stroke="#246385" stroke-width="5" fill="none"/>'
for(let i=0;i<3;i++)g+='<rect x="'+(132+i*24)+'" y="151" width="19" height="24" fill="#e5be89"/>'
g+='<rect x="250" y="125" width="136" height="83" fill="#dce8cc" stroke="#285444"/><path d="M260 217H386L401 245" stroke="#a36b23" stroke-width="3" fill="none"/>'
g+='<g fill="#dce8cc"><circle cx="272" cy="280" r="22"/><circle cx="313" cy="295" r="24"/><circle cx="363" cy="275" r="27"/></g>'
g+='<rect x="439" y="122" width="141" height="66" fill="#dce8cc"/><text x="449" y="161" font-size="17">Golf</text><rect x="439" y="202" width="141" height="66" fill="#c5ddd8"/><text x="449" y="241" font-size="17">Tennis</text>'
g+='<g stroke="#246385" stroke-width="3" fill="none" stroke-linecap="round"><path d="M265 395L285 375L306 395V425H265Z M280 425V406H292V425"/><circle cx="352" cy="400" r="25"/><path d="M352 381V400L365 407"/></g>'
g+='<text x="240" y="451" font-size="15">Mum’s house &amp; 4 o’clock</text>'
g+='<rect x="650" y="65" width="190" height="403" rx="5" fill="#e8d8c5" stroke="#285444" stroke-width="2"/><text x="671" y="141" font-size="18">Folded</text><text x="671" y="165" font-size="15">99 × 210 mm</text><path d="M674 200H811 M674 208H811" stroke="#a36b23"/>'
g+='<text x="35" y="496" font-size="16">297 × 210 mm open · two folds · leave the centre panel margin clear for ink</text>'
save('brochure')
const crossing=win[2]+(wing[2]-win[2])*(southRail[1]-win[1])/(wing[1]-win[1])
if(crossing<southRail[3]||length(walk.slice(0,3))!==67||length([walk.at(-1),trail[0]])!==0) throw Error('Broken route')
console.log({drive:length(drive),park:length(walk),trail:length(trail),railClearance:crossing-southRail[3]})
begin(85,422,12)
function section([x,y,h]){return [x-eye[0],h*6]}
line([[0,0],[64,0]],green,3)
line([[.8,0],[.8,3.7*6]],green,9)
line([section(eye),section(wing)],blue,3)
line([section(eye),section(goal)],gold,3,'8 6')
const rx=60.8*5/7
line([[rx,0],[rx,.85*6]],green,8)
line([[rx+1,.85*6],[rx+1,crossing*6]],red,2,'4 3')
dot(section(eye),blue);dot(section(wing),blue);dot(section(goal),gold)
label(0,29,'East window · eye 4.25 m')
label(1,9,'Sill 3.70 m');label(9,19,'Wing ray','start',blue)
label(24,23,'Goal ray','start',gold);label(43,16,'1.33 m clear','middle',red)
label(43,-2.5,'Fence · y −3','middle')
label(60,11,'Wing 1.35 m','end',blue);label(63,4,'Goal 1.20 m','end',gold)
label(0,-6,'Projected east from the eye  /  6× vertical exaggeration  /  63.8 m to goal plane')
save('rays')
begin(283,263,36)
box(-5,0,10,8,'#eee3d5');box(2,-6,2,6,cream)
box(1,-5.9,16,1.8,'#e2ead4')
line([[16,-5],[3,-5],door],red,4)
line([[16,-4.5],[9,-4.5],[8,1],[6,2],[5,2]],blue,3,'7 4')
line([[11,-3],[17,-3]],green,4);line([[5,1],[5,3]],blue,6)
dot(win,blue);dot(door);dot([9,-4.5],blue)
label(-3,4,'House');label(3,1,'Door','middle');label(6,3,'East sill','start',blue)
label(9,0,'Side garden');label(12,-2.5,'Rail')
label(3,-3,'Outside flight','start',blue);label(8,-6.5,'Walk west ←','middle',red)
key(-6,-5,2);save('return')
begin(87,351,6.7)
line(drive,'#e4dfd7',20)
box(11,-3,65,39,leaf);box(...pitch,'#cedebe')
for(let x=-8;x<65;x+=14) box(x,41,9,6,'#e4dfd7')
box(-5,0,10,8,'#f0c590')
box(84,-10,35,44,leaf,leaf)
line([[3,0],[3,-5],[84,-5],[101,-5],[115,2]],red,11)
line([[11,-3],[76,-3]],green,2)
line([[84,-5],[84,8]],green,2,'4 4')
dot(wing,cream);dot([115,2],cream)
label(1,11,'House','middle');label(43,19,'Visible field · no entry','middle')
label(42,8,'Ball lies beyond rail','middle')
label(40,-15,'Planted verge · no road','middle')
label(43,49,'Distant houses · scenery','middle')
label(101,22,'Trail · walk back','middle')
label(84,11,'Gap','middle');label(65,-1,'Wing','middle');label(115,6,'Log','middle')
label(-9,-22,'Red  /  playable path, width exaggerated      Ochre  /  interior access      Grey  /  scenery')
save('access')
begin(222,420,49)
line([[0,0],[0,6],[-4,7.5]],green,4)
line([[0,0],[7.5,0]],green,2)
line([[2,0],[2,1.25]],red,7)
line([[0,3.7],[0,5.2]],blue,10)
line([[7,1.1],[-4,7.5]],gold,3)
line([[7,1.1],[0,6]],gold,3)
line([[7,1.1],[2,0]],gold,3)
line([[7,1.1],[0,2.976]],green,2,'5 4')
dot([7,1.1],red,7)
label(-1.9,8,'Ridge h 7.5');label(.3,4.35,'Window');label(2,-.6,'Family','middle')
label(7,-.6,'Camera','middle');label(8,6.8,'3∶2 still · north-facing')
label(8,5.8,'Eaves required  +35.0°');label(8,5,'Feet required  −12.4°')
label(8,4.2,'Aim  +15°');label(8,3.4,'Vertical span  58.4°')
label(8,2.1,'Match this frame')
label(8,1.55,'on the return.')
label(0,-1.55,'Side section  /  south is right  /  camera 7 m from façade at h 1.1')
save('photo')

// Guard the printed measurements against drift when the centreline is edited.
const near=(actual,target,tolerance=.01)=>{
  if(Math.abs(actual-target)>tolerance) throw Error('Review linked plates: '+actual+' vs '+target)
}
near(length(trail),165.43)
near(length(trail.slice(0,3)),32.65)
near(length(drive),221.89)
near(slipX+6,217)
near(slipY,79)
near(Math.atan2(goal[1]-win[1],goal[0]-eye[0])*180/Math.PI,13.23,.05)
near(Math.atan2(wing[1]-win[1],wing[0]-eye[0])*180/Math.PI,-6.57,.05)
const heightAngle=(distance,h)=>Math.atan2(h-photo[2],distance)*180/Math.PI
const halfVertical=Math.atan(Math.tan(40*Math.PI/180)/1.5)*180/Math.PI
if(heightAngle(family[1]-photo[1],0)<15-halfVertical || Math.max(heightAngle(-photo[1],6),heightAngle(4-photo[1],7.5))>15+halfVertical)
  throw Error('Photograph crop loses feet or roof')
const shot=[63,-7], bearing=p=>Math.atan2(p[1]-shot[1],p[0]-shot[0])*180/Math.PI
for(const p of [goal,wing]) if(Math.abs(bearing(p)-55)>35) throw Error('018 subject outside frame')
for(const p of [ball,tree]) if(Math.abs(bearing(p)-55)<=35) throw Error('018 reveal needs revised blocking')
near(length([[0,0],[55,20],[115,45],[185,45],[220,55]]),230,1)
