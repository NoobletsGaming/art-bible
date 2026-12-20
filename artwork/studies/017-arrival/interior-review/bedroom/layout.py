from math import atan2,degrees,tan,radians
import json
from pathlib import Path
site=json.loads(Path('../../../../../act-1/volume-3/site.json').read_text())
x,y,z=site['window']; eye=x-.8
def angle(p): return degrees(atan2(p[1]-y,p[0]-eye))
aim=-3
for k in ('tree','goal','butterfly'):
 p=site[k]; h=p[2] if len(p)>2 else 4
 t=(x-eye)/(p[0]-eye)
 yy=y+t*(p[1]-y); zz=z+t*(h-z)
 print(k,round(angle(p),2),round(yy,3),round(zz,3))
 assert 1.4<yy<2.6 and 3.7<zz<5.2
for a in (aim-28,aim+28):assert 1.4<y+.8*tan(radians(a))<2.6
s=['<svg xmlns="http://www.w3.org/2000/svg" width="1400" height="1050" viewBox="0 0 1400 1050">']
add=s.append
ink='#23473e'; paper='#fffaf0'; wood='#e5be89'; rose='#b4415a';green='#dae9d6';blue='#479aaf'
def rect(x,y,w,h,c,b='none',r=6):add(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{c}" stroke="{b}" stroke-width="2"/>')
def line(d,c=ink,w=6):add(f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}"/>')
def txt(x,y,t,n=17,col=ink,anchor='middle'):add(f'<text x="{x}" y="{y}" font-family="Helvetica,Arial" font-size="{n}" font-weight="bold" text-anchor="{anchor}" fill="{col}">{t}</text>')
def dot(x,y,r,c):add(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}"/>')
rect(0,0,1400,1050,paper)
txt(64,42,'STRAWBERRY HOLLOW     /     017 B     •     INTERIOR PROPOSAL',17,ink,'start')
txt(62,91,'A larger bedroom and a shared study',39,ink,'start')
txt(1330,82,'10 × 8 m    /    North ↑    /    Field →',19,ink,'end')
for i,title in enumerate(['Ground floor   ·   Open living space','Upper floor   ·   Bedrooms']):
 add(f'<g transform="translate({65+i*680} 165)">')
 txt(0,-23,title,24,ink,'start')
 rect(0,0,580,464,'#f6e8d2',ink,0)
 line('M0 0H580V464H0Z')
 line('M85 464H175M418 464H510' if i else 'M85 464H175',blue,9)
 line('M580 313V383' if i else 'M580 134V216',blue,9)
 rect(76,3,246.5,61,'#fff6dc',ink,0)
 for j in range(1,17):line(f'M{76+14.5*j} 3v61',ink,1)
 rect(122,17,151,32,paper)
 txt(197,39,'Up east →' if not i else '← Down west',16)
 txt(359,38,'Top' if i else '',14)
 if not i:
  rect(3,160,160,271,'#f4dfc6')
  rect(8,269,12,86,ink);rect(47,276,38,78,wood)
  rect(106,237,45,151,'#96bb9e');line('M143 240v145','#678f77',5)
  txt(83,222,'Lounge');txt(50,391,'TV off',14)
  rect(401,7,171,35,'#aacbb2');rect(540,36,32,88,'#aacbb2')
  txt(463,79,'Kitchen')
  for u in (378,451):
   for v in (117,224):rect(u,v,33,30,wood)
  rect(349,148,162,74,'#f4cf96','#af8053');txt(430,191,'Lunch')
  for j in range(3):rect(146+j*42,82,36,38,wood)
  txt(208,147,'Boxes',15)
  line('M435 464h58',paper,10);line('M493 464v-58',ink,3)
  line('M435 464 A58 58 0 0 1 493 406','#aa8254',2)
  rect(523,362,42,79,green);txt(537,345,'Shoes',14)
  line('M464 440V357Q464 327 433 327H210Q191 327 191 307V193Q191 173 171 173H57Q38 173 38 154V32H72',rose,4)
  line('M60 22L72 32L60 42',rose,4)
  txt(375,381,'Open entry',16)
  txt(464,494,'Porch',17)
 else:
  line('M0 68H8M68 68H322M322 68V90M322 151V218H0M400 0V112M400 176V260H580')
  line('M222 218V248M222 310V328H306M306 464V260H318M371 260H400')
  rect(4,5,68,58,wood);txt(38,38,'Linen',14);txt(151,144,'Bath')
  rect(5,282,116,99,green)
  for v in (289,335):rect(11,v,26,40,paper)
  for v in (239,391):rect(6,v,31,30,wood)
  rect(265,336,37,122,wood)
  txt(151,417,'Mum and Dad',17)
  for v in (12,171):
   rect(532,v,41,76,wood)
   rect(495,v+18,32,40,green,ink)
   rect(556,v+12,6,52,ink)
  txt(497,132,'Shared study',16)
  line('M446 0H537',blue,9)
  rect(377,265,110,56,'#f8d371');rect(380,269,23,48,paper)
  txt(444,301,'Bed',14)
  rect(311,349,27,76,wood);txt(361,400,'Box',14)
  txt(425,363,'Chibi',18)
  line('M318 260L331 311','#a5754c',3)
  dot(534,348,7,rose);line('M534 348L630 353M618 344L630 353L616 361',rose,4)
  txt(464,494,'Front curtain',17)
 add('</g>')
line('M65 690H1330','#c4ceba',2)
txt(65,734,'East casement   /   Chibi’s first look',24,ink,'start')
txt(65,770,'Eye height 1.25 m above the bedroom floor, 0.8 m inside the open window.',18,ink,'start')
txt(65,804,'Aim 3° south of east. A 56° view includes both the net and the tree.',18,ink,'start')
txt(65,858,'The far goal sits left of centre. The pink tree stands about 66 m away',18,ink,'start')
txt(65,886,'on the right, with the woodland stretching across the horizon.',18,ink,'start')
txt(65,959,'Blue marks key windows. Red marks the stair route and the view.',16,ink,'start')
txt(65,986,'18 rises of 16.7 cm   /   17 treads of 25 cm   /   4.25 m run   /   3 m rise',16,ink,'start')
rect(790,727,540,238,'#ddecf0')
rect(790,862,540,103,'#cde0a3')
for k,col in enumerate(['#95bda7','#679a80','#41795c']):
 for j in range(15):
  xx=811+j*35
  dot(xx,806+k*28+(j*13%19),21,col)
rect(790,874,540,30,'#81ad68')
rect(1105,833,10,64,'#855636')
for u,v in [(0,-20),(-20,0),(18,0),(0,10)]:dot(1110+u,837+v,25,'#ed8ba4')
for g in range(9):line(f'M{868+g*8} 849v27','#f8f8e9',1)
for v in range(4):line(f'M868 {849+8*v}h64','#f8f8e9',1)
line('M868 876V849H932V876','#ffffff',4)
line('M790 956H1330','#eac995',12)
txt(1060,998,'56° framing study   ·   illustrative canopy',16)
add('</svg>')
Path('plan.svg').write_text('\n'.join(s))
