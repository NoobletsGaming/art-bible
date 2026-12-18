from math import atan2,degrees,tan,radians
import json
from pathlib import Path
site=json.loads(Path('../../../../act-1/volume-3/site.json').read_text())
x,y,z=site['window']; eye=x-.8
def angle(p): return degrees(atan2(p[1]-y,p[0]-eye))
aim=angle(site['tree'])
for k in ('tree','goal','butterfly'):
 p=site[k]; h=p[2] if len(p)>2 else 4
 t=(x-eye)/(p[0]-eye)
 yy=y+t*(p[1]-y); zz=z+t*(h-z)
 print(k,round(angle(p),2),round(yy,3),round(zz,3))
 assert 1.4<yy<2.6 and 3.7<zz<5.2
for a in (aim-20,aim+20):assert 1.4<y+.8*tan(radians(a))<2.6
s=['<svg xmlns="http://www.w3.org/2000/svg" width="1400" height="1050" viewBox="0 0 1400 1050">']
add=s.append
ink='#23473e'; paper='#fffaf0'; wood='#e5be89'; rose='#b4415a';green='#dae9d6';blue='#479aaf'
def rect(x,y,w,h,c,b='none',r=6):add(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{c}" stroke="{b}" stroke-width="2"/>')
def line(d,c=ink,w=6):add(f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}"/>')
def txt(x,y,t,n=17,col=ink,anchor='middle'):add(f'<text x="{x}" y="{y}" font-family="Helvetica,Arial" font-size="{n}" font-weight="bold" text-anchor="{anchor}" fill="{col}">{t}</text>')
def dot(x,y,r,c):add(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}"/>')
rect(0,0,1400,1050,paper)
txt(64,42,'STRAWBERRY HOLLOW     /     017 B     •     INTERIOR PROPOSAL',17,ink,'start')
txt(62,91,'Two windows, one destination',39,ink,'start')
txt(1330,82,'10 × 8 m    /    North ↑    /    Field →',19,ink,'end')
for i,title in enumerate(['Ground floor   ·   Open living space','Upper floor   ·   Bedrooms']):
 add(f'<g transform="translate({65+i*680} 165)">')
 txt(0,-23,title,24,ink,'start')
 rect(0,0,580,464,'#f6e8d2',ink,0)
 line('M0 0H580V464H0Z')
 line('M85 464H175M418 464H510' if i else 'M85 464H175',blue,9)
 line('M580 313V383' if i else 'M580 134V216',blue,9)
 rect(182,104,122,174,'#fff6dc',ink,1)
 for j in range(9):line(f'M182 {162+j*14.5}h122',ink,1)
 line('M243 162V278',ink,3)
 txt(243,140,'Turn',15)
 txt(213,252,'↑',34);txt(273,252,'↓',34)
 if not i:
  rect(3,160,160,271,'#f4dfc6')
  rect(8,269,12,86,ink);rect(47,276,38,78,wood)
  rect(106,237,45,151,'#96bb9e');line('M143 240v145','#678f77',5)
  txt(83,206,'Lounge');txt(50,391,'TV off',14)
  rect(327,7,245,35,'#aacbb2');rect(540,36,32,88,'#aacbb2')
  txt(425,79,'Kitchen')
  for u in (378,451):
   for v in (117,224):rect(u,v,33,30,wood)
  rect(349,148,162,74,'#f4cf96','#af8053');txt(430,191,'Lunch')
  for j in range(3):rect(18+j*42,34,36,38,wood)
  txt(77,102,'Boxes',15)
  line('M435 464h58',paper,10);line('M493 464v-58',ink,3)
  line('M435 464 A58 58 0 0 1 493 406','#aa8254',2)
  rect(523,362,42,79,green);txt(537,345,'Shoes',14)
  line('M464 440V357Q464 327 433 327H217V286',rose,4)
  txt(375,381,'Open entry',16)
  txt(464,494,'Porch',17)
 else:
  line('M182 0V278M304 0V278M0 224H95M158 224H182M0 353H95M158 353H182V464')
  line('M304 278H326M390 278H580M304 348V464M304 348H410V341M410 281V278')
  txt(91,136,'Bath')
  rect(15,364,67,95,green);txt(49,413,'Spare',15)
  rect(391,19,106,125,green);txt(446,179,'Mum and Dad')
  rect(306,364,51,98,'#f8d371');rect(310,366,42,26,paper)
  txt(332,414,'Bed',14)
  rect(426,430,76,26,wood);txt(464,448,'Box',14)
  txt(461,307,'Chibi',18)
  dot(534,348,7,rose);line('M534 348L630 363M618 354L630 363L616 369',rose,4)
  txt(464,494,'Front curtain',17)
 add('</g>')
line('M65 690H1330','#c4ceba',2)
txt(65,734,'East casement   /   Chibi’s first look',24,ink,'start')
txt(65,770,'Eye height 1.25 m above the bedroom floor, 0.8 m inside the open window.',18,ink,'start')
txt(65,804,'Aim 8.6° south of east. Keep the flowerpot and curtain clear of the centre.',18,ink,'start')
txt(65,858,'The tree sits about 66 m away. A quiet gap in the canopy gives the pink',18,ink,'start')
txt(65,886,'blossoms a clear outline. Layers of woodland continue behind both sides.',18,ink,'start')
txt(65,959,'Blue marks key windows. Red marks the stair route and the view.',16,ink,'start')
txt(65,986,'Proposed door offset +3 m. Street edge at the bottom of both plans.',16,ink,'start')
rect(790,727,540,238,'#ddecf0')
rect(790,862,540,103,'#cde0a3')
for k,col in enumerate(['#95bda7','#679a80','#41795c']):
 for j in range(15):
  xx=811+j*35
  dot(xx,806+k*28+(j*13%19),21,col)
rect(790,874,540,30,'#81ad68')
rect(1055,833,10,64,'#855636')
for u,v in [(0,-20),(-20,0),(18,0),(0,10)]:dot(1060+u,837+v,25,'#ed8ba4')
line('M790 956H1330','#eac995',12)
txt(1060,998,'40° framing study   ·   illustrative canopy',16)
add('</svg>')
Path('plan.svg').write_text('\n'.join(s))
