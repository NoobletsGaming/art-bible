from random import Random
r=Random(16)
s=['''<svg xmlns="http://www.w3.org/2000/svg" width="1500" height="1070" viewBox="0 0 1500 1070">
<defs><clipPath id="map"><rect x="30" y="108" width="1440" height="856" rx="16"/></clipPath></defs>
<rect width="1500" height="1070" fill="#faf8ee"/>''']
a=s.append
ink='#233f39'
def box(x,y,w,h,c,b='none',rad=0):a(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rad}" fill="{c}" stroke="{b}" stroke-width="2"/>')
def line(d,c,w):a(f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round"/>')
def label(x,y,t,n=17,c=ink,anchor='middle'):a(f'<text x="{x}" y="{y}" fill="{c}" font-family="Helvetica, sans-serif" font-size="{n}" font-weight="bold" text-anchor="{anchor}">{t}</text>')
def tag(x,y,t):
 w=len(t)*9+24;box(x-w/2,y-20,w,29,'#fffcf1','none',7);label(x,y,t,15)
def circle(x,y,d,c,b='none'):a(f'<circle cx="{x}" cy="{y}" r="{d}" fill="{c}" stroke="{b}" stroke-width="1.6"/>')
def tree(x,y,c=None):
 d=r.randint(14,23);circle(x+3,y+4,d,'#90b98a');circle(x,y,d,c or r.choice(['#91c17c','#77b187','#a7ca80','#69a686']),'#598e68');circle(x-4,y-4,4,'#d3e4a1')
label(36,36,'STRAWBERRY HOLLOW    /    016     •     GEOGRAPHY STUDY',15,'#527664','start')
label(34,81,'From the front door to the woods',35,ink,'start')
label(1448,63,'NORTH   ↑',18)
line('M1180 57H1320',ink,4)
for x,t in [(1180,'0'),(1250,'10'),(1320,'20 m')]:line(f'M{x} 51v12',ink,3);label(x,84,t,14)
a('<g clip-path="url(#map)">')
a('<g transform="translate(0 150)">')
box(30,-42,1440,856,'#dce9bd')
water='#91cfdb';road='#b6b8af';walk='#fff6d6';car='#275894';foot='#bb463d'
a(f'<path d="M-10 621 Q170 653 238 682 Q278 705 316 716 Q294 741 311 855 H0Z" fill="{water}"/>')
line('M290 718 C460 748 480 653 631 685 S876 762 985 689 S1190 642 1230 632 S1420 562 1520 582',water,32)
from math import hypot
trail=[(1100,520),(1145,520),(1173,511),(1200,491),(1232,482),(1265,483),(1293,470),(1310,443),(1337,428),(1371,430),(1400,414),(1430,377)]
def clear(x,y):
 for (u,v),(i,j) in zip(trail,trail[1:]):
  t=max(0,min(1,((x-u)*(i-u)+(y-v)*(j-v))/((i-u)**2+(j-v)**2)))
  if hypot(x-u-t*(i-u),y-v-t*(j-v))<39:return False
 return True
for i in range(830):
 x=r.randrange(26,1490);y=r.randrange(-50,825)
 if not clear(x,y):continue
 if (x>1144+32*r.random() and y<573-0.13*(x-1240)) or (x>1040 and y>738-.16*(x-1040)) or (y<158 and x>1000):tree(x,y)
for x in range(240,620,41):tree(x,328)
box(647,251,455,255,'#add18b','#678c54',5)
box(682,261,364,210,'#9bc979','#fcf9d8')
line('M864 261v210','#fcf9d8',2);circle(864,366,38,'none','#fcf9d8')
for x in [682,995]:box(x,310,51,112,'none','#fcf9d8')
for x in [670,1046]:box(x,344,12,44,'#fffbed','#78906b')
label(864,357,'SHARED FIELD',18);label(864,381,'52 × 30 m',16)
line('M0 110H1090',road,41);line('M170 -55V583',road,42)
line('M0 17H990',road,38)
for y in [-26,64]:
 for i,x in enumerate([68,234,310,386,462,538,614,690,766,842,918]):
  box(x-31,y-22,62,44,['#c0adc4','#d5a699','#a2b7c4'][i%3],'#fffcf1',4)
for x in range(1010,1130,36):tree(x,36)

line('M0 583H599',road,42);box(537,536,88,104,road,'none',8)
def house(x,y,main=False):
 box(x-43,y-38,86,76,'#f5efdb','#b2ba91',4)
 box(x-35,y-28,70,56,'#41677f' if main else r.choice(['#cf9373','#d2aa7b','#849fa5']),'#fff9df',3)
 line(f'M{x-32} {y}h64','#f9d8b0',2)
 if main:label(x,y-6,'CHIBI',15,'white');box(x+31,y+9,6,11,'#f6db56')
for x in range(224,1100,91):
 box(x-7,130,14,40,walk);house(x,181)
for x in [70,272,363,454,570]:
 box(x-7,485,14,35,walk);house(x,457,x==570)
 if x!=570:tree(x,391)
for x in range(220,590,47):tree(x,345)
for x in [49,100,243,309,515,692,756,836,1060]:tree(x,633 if x<600 else 592)
line('M514 567V465','#eee2cc',33)
box(503,483,22,37,'#fff3c4',ink,6)
box(395,602,78,31,'#e1d9bf');box(401,605,61,24,'#fffdf5',ink,4)
line('M161 -60V554Q161 592 199 592H476Q514 592 514 554V510',car,5)
for y in [56,243,438]:a(f'<path d="M151 {y}h20l-10 16z" fill="{car}"/>')
for x in [345]:a(f'<path d="M{x} 582l16 10 -16 10z" fill="{car}"/>')
a(f'<path d="M504 532l10 -16 10 16z" fill="{car}"/>')
line('M0 520H1096Q1118 520 1118 498V256Q1118 235 1097 235H652Q630 235 630 257V499Q630 520 652 520',walk,15)
line('M0 520H1100',walk,15)
d='M'+' L'.join(f'{x} {y}' for x,y in trail)
line('M161 505V535',car,5);line('M514 536V510',car,5)
line('M570 485V520H1100',foot,5)
a(f'<path d="{d}" fill="none" stroke="{foot}" stroke-width="5" stroke-linecap="round" stroke-dasharray="8 9"/>')
a(f'<path d="M1416 382l17 -9 -5 19z" fill="{foot}"/>')
for x in [666,873,1070]:a(f'<path d="M{x} 510l16 10 -16 10z" fill="{foot}"/>')
for x,y in [(570,485),(1025,520)]:circle(x,y,9,foot,'#fffdf1')
tree(1053,546,'#efa0a2')
line('M5 608Q146 608 259 668Q314 697 360 697L360 805Q510 820 650 773L794 808',walk,14)
box(345,689,30,60,'#bd8655','#805837',3)
for y in range(694,749,7):line(f'M347 {y}h26','#f8d6a4',2)
line('M170 632L151 701','#986b47',17);line('M128 696L175 706','#986b47',15)
tag(340,22,'City approach');tag(874,236,'Park loop');tag(1320,301,'Woodland');tag(1267,539,'Gap in underbrush')
tag(1001,573,'Butterfly');tag(430,659,'Van bay');tag(583,667,'Turn');tag(277,776,'Footbridge')
tag(334,554,'Residential street');tag(513,431,'Drive');tag(112,742,'Public pier')
tag(780,788,'Creek flows west to lake')
label(119,793,'LAKE',21,'#285772')
a('</g></g><g transform="translate(0 150)">')
for x,c,t in [(50,car,'Car arrival'),(285,foot,'Chibi on foot'),(510,'#dbc997','Paved paths')]:
 line(f'M{x} 854h46',c,6);label(x+60,860,t,17,ink,'start')
a(f'<path d="M735 854h46" stroke="{foot}" stroke-width="5" stroke-dasharray="8 7"/>')
label(799,860,'Off path',17,ink,'start')
label(1458,861,'Concept plan   /   North up   /   7 px per metre',16,ink,'end')
label(49,897,'B   /   The red dashes mark Chibi’s movement through open ground. The maintained path stays beside the rail.',16,'#526453','start')
a('</g></svg>')
open('plan.svg','w').write('\n'.join(s))
