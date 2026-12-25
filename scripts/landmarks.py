"""Draws the five landmarks on the homepage as lines. Run from the repo root: python3 scripts/landmarks.py
The result is committed in src/assets/landmarks.json. Each stands on the point 0,0 at its bottom centre.
`back` hides what is behind, `bold`, `line` and `fine` are three weights of line."""
import math,random,json
def f(v): return ('%.1f'%v).rstrip('0').rstrip('.')
def pl(p,close=False): return 'M'+'L'.join(f(x)+' '+f(y) for x,y in p)+('Z' if close else '')
def hatch(x0,y0,x1,y1,step,lean=0): # vertical strokes
    n=int((x1-x0)/step); return ''.join(pl([(x0+step*(i+.5),y0),(x0+step*(i+.5)+lean,y1)]) for i in range(n))
def rows(x0,x1,y0,y1,step): return ''.join(pl([(x0,y0+step*i),(x1,y0+step*i)]) for i in range(int((y1-y0)/step)+1))
A={}
# 1. The Sidi Saiyyed jali, Ahmedabad. Trunk, palm and main scrolls follow a photo, in its pixels.
rnd=random.Random(5)
K=.2; T=lambda x,y:((x-487)*K,(y-752)*K)
def arch(w,h,sp,base=0,n=26):   # pointed arch
    P=[]
    for i in range(n+1):
        t=i/n; P.append((-w*math.cos(t*math.pi/2)**.92,-(sp+(h-sp)*math.sin(t*math.pi/2)**1.0)-(3.2*(t**9))))
    return [(-w,base)]+P+[(-x,y) for x,y in P[::-1]]+[(w,base)]
inner=arch(71,91,20)
def inside(x,y,m=0):
    if y>-m or abs(x)>71-m: return False
    if y>-20: return True
    u=min(1,(-y-20+m)/(71)); return abs(x)<71*math.cos(math.asin(u))**.92-m
main=[];mid=[];tips=[]
def scroll(q,cx,cy,r,turn,turns=1.45,end=.3):
    """A branch that leaves q, meets the circle smoothly and curls inwards."""
    dx,dy=q[0]-cx,q[1]-cy; d=math.hypot(dx,dy); a0=math.atan2(dy,dx)+turn*math.acos(min(1,r/d))
    P=[(q[0]+(cx+r*math.cos(a0)-q[0])*t/4,q[1]+(cy+r*math.sin(a0)-q[1])*t/4) for t in range(4)]
    n=int(30*turns)
    for i in range(n+1):
        t=i/n; a=a0+turn*t*turns*2*math.pi; w=r*(1-(1-end)*t**1.6); P.append((cx+w*math.cos(a),cy+w*math.sin(a)))
    return P
def curl(x,y,a,turn,size):
    """A leaf stem: a short arc that tightens."""
    P=[(x,y)]
    for k in range(9): a+=turn*(.22+.09*k); x+=size*.24*math.cos(a)*(1-k*.06); y+=size*.24*math.sin(a)*(1-k*.06); P.append((x,y))
    return P
def soft(p):
    g=lambda v:f(v).replace('0.','.',1) if abs(v)<1 else f(v)
    x,y=round(p[0][0],1),round(p[0][1],1); d='M%s %sq'%(f(x),f(y))
    for i in range(1,len(p)-1):
        u,v=round((p[i][0]+p[i+1][0])/2,1),round((p[i][1]+p[i+1][1])/2,1)
        d+='%s %s %s %s '%(g(p[i][0]-x),g(p[i][1]-y),g(u-x),g(v-y)); x,y=u,v
    return d.strip().replace(' -','-')
scrolls=[((492,522),(410,577),80,-1),((372,502),(428,447),60,1),((368,492),(268,535),70,-1),((204,512),(208,622),60,-1),((238,672),(314,692),48,1),((345,652),(425,694),50,1),((287,472),(316,405),54,1),((362,405),(395,350),40,1),
((532,445),(612,485),78,1),((690,535),(618,640),82,-1),((690,515),(752,558),58,1),((778,612),(790,684),48,1),((664,672),(708,706),42,1),((650,420),(692,402),40,1),((534,436),(560,352),40,1),((522,622),(562,560),30,1),((516,655),(549,704),36,1),((612,368),(642,345),30,1),((172,690),(216,714),32,1)]
main=[]
for q,c,r_,d_ in scrolls:
    P=[]
    for pt in scroll(T(*q),*T(*c),r_*K,d_):
        if not inside(*pt,.6): break
        P.append(pt)
    if len(P)>5: main.append(P)
trunk=[T(*p) for p in [(476,750),(490,690),(512,630),(510,580),(486,525),(486,478),(522,435),(556,392),(606,362)]]
trunk2=[T(*p) for p in [(508,750),(518,690),(532,625),(530,575),(508,520),(509,484),(544,450),(574,404),(614,372)]]
palm=[T(488,750),T(484,600),T(488,370)]; hx,hy=T(488,368)
fr=[]
for a in range(-172,-5,14):
    a=math.radians(a); fr.append([(hx+13*t*math.cos(a),hy+13*t*math.sin(a)+4*t*t*abs(math.cos(a))) for t in(0,.35,.7,1)])
for a in(160,20): a=math.radians(a); fr.append([(hx,hy),(hx+7*math.cos(a),hy+1),(hx+11*math.cos(a),hy+6)])
grid={}
def put(x,y): grid.setdefault((int(x//2),int(y//2)),[]).append((x,y))
def free(x,y,d): return all((x-a)**2+(y-b)**2>=d*d for i in range(-2,3) for j in range(-2,3) for a,b in grid.get((int(x//2)+i,int(y//2)+j),()))
for P in main+[trunk,trunk2,palm]+fr:
    for (x,y),(u,v) in zip(P,P[1:]):
        for t in(0,.5): put(x+(u-x)*t,y+(v-y)*t)
sprigs='';leaves=''
def grow(x,y,a,turn,size,gap):
    P=curl(x,y,a,turn,size)
    if any(not inside(*p,.9) or not free(*p,gap) for p in P[3:]): return ''
    for p in P: put(*p)
    return soft(P)
for size in(5.2,4,3):                       # stems that branch off the scrolls, larger ones first
    for P in main:
        for i in range(2,len(P)-1,2):
            (x,y),(u,v)=P[i-1],P[i+1]; a=math.atan2(v-y,u-x)
            for side in(1,-1): leaves+=grow(*P[i],a+side*.7,side,size,1.15)
for _ in range(16000):                      # small curls in what is left
    x,y=rnd.uniform(-71,71),rnd.uniform(-93,-1)
    if inside(x,y,1) and free(x,y,.9): sprigs+=grow(x,y,rnd.uniform(0,6.28),rnd.choice((1,-1)),2.5,.85)
for P in main:                              # a flower at the end of each scroll
    x,y=P[-1]
    for k in range(6): b=k*1.047; leaves+=f'M{f(x)} {f(y)}l{f(1.9*math.cos(b))} {f(1.9*math.sin(b))}'
rose=''
for sx in(-1,1):
    for r_ in(6.4,4.2,1.8): rose+=f'M{f(sx*73-r_)} -101a{r_} {r_} 0 1 0 {f(2*r_)} 0a{r_} {r_} 0 1 0 {f(-2*r_)} 0'
    for k in range(12): a=k*math.pi/6; rose+=pl([(sx*73+4.2*math.cos(a),-101+4.2*math.sin(a)),(sx*73+6.4*math.cos(a),-101+6.4*math.sin(a))])
o1,o2=arch(73.5,94,20),arch(82,103,22)
vous=''.join(pl([o2[i],((o2[i][0])*1.13,o2[i][1]*1.08 if abs(o2[i][1])<88 else o2[i][1]-7)]) for i in range(4,len(o2)-4,4))
frieze=''.join(f'M{f(x)} -122l1.300 3.200l-1.300 3.200l-1.300 -3.200z' for x in range(-90,91,5))
A['gujarat']=dict(back=pl([(-94,0),(-94,-126),(94,-126),(94,0)],True),
 bold=pl(o1)+pl([(-94,0),(-94,-126),(94,-126),(94,0),(-94,0)])+soft(trunk)+soft(trunk2)+''.join(soft(P) for P in main)+pl([(0,-100),(0,-107)])+pl([(-2.5,-105),(0,-102.5),(2.5,-105)]),
 line=pl(o2)+leaves+''.join(soft(P) for P in fr)+pl(palm)+pl([(-94,-113),(94,-113)])+pl([(-86,0),(-86,-110),(86,-110),(86,0)]),
 fine=sprigs+rose+vous+frieze+rows(-94,-86,-104,-6,14)+rows(86,94,-104,-6,14)+''.join(pl([t,(t[0]+2.6,t[1]+.8)]) for t in trunk[:7]))
# 2. A camera on a tripod
A['kanpur']=dict(back='M-26 -100H26V-66H-26Z M-4 -66L-30 0H30L4 -66Z',
 bold='M-26 -98H-14L-10 -106H10L14 -98H26V-66H-26Z'+pl([(-5,-60),(-32,0)])+pl([(5,-60),(32,0)])+pl([(0,-58),(3,3)])+'M-14 -82a14 14 0 1 0 28 0a14 14 0 1 0 -28 0',
 line='M-10 -82a10 10 0 1 0 20 0a10 10 0 1 0 -20 0M-5 -82a5 5 0 1 0 10 0a5 5 0 1 0 -10 0M-8 -66V-60H8V-66M-26 -92H-15M15 -92H26M17 -96h6v-3h-6M-24 -101h7v3'+pl([(-1.5,-58),(-27,0)])+pl([(1.5,-58),(27,0)])+pl([(-17,-32),(2,-28),(17,-32)]),
 fine=hatch(-25,-91,-15,-67,1.9)+hatch(15,-91,25,-67,1.9)+rows(-8,8,-104,-99,1.7)+'M-7 -86a8 8 0 0 1 5 -4M-5 -88a7 7 0 0 1 3 -2'+rows(-40,-14,2,8,3)+rows(4,42,3,9,3))
# 3. A lateen-rigged barque of Lake Geneva
def sail(p0,p1,p2,n):
    out=''
    for i in range(1,n): t=i/n; a=(p0[0]+(p1[0]-p0[0])*t,p0[1]+(p1[1]-p0[1])*t); b=(p2[0]+(p1[0]-p2[0])*t,p2[1]+(p1[1]-p2[1])*t); out+=f'M{f(a[0])} {f(a[1])}Q{f((a[0]+b[0])/2)} {f((a[1]+b[1])/2+4)} {f(b[0])} {f(b[1])}'
    return out
wat=''
for i,y in enumerate(range(0,22,3)):
    rr=random.Random(i); x=-92+i*5
    while x<92-i*5: l=rr.uniform(9,30); wat+=f'M{f(x)} {y}q{f(l/4)} -1 {f(l/2)} 0t{f(l/2)} 0'; x+=l+rr.uniform(4,13)
A['lausanne']=dict(back='M-50 -10L-58 -84L-2 -14ZM4 -12L16 -112L58 -14ZM-54 -10H62L48 2H-42Z',
 bold='M-60 -13C-40 -6 40 -6 66 -16C62 -6 54 1 46 3H-40C-50 1 -57 -5 -60 -13Z M-62 -92Q-34 -58 -1 -16L-48 -18Q-50 -58 -62 -92Z M12 -118Q34 -66 62 -19L6 -17Q14 -66 12 -118Z',
 line='M-28 -10V-68M26 -10V-92M-57 -8C-40 -2 40 -2 60 -9M-28 -68L-58 -14M26 -92L62 -17'+'M-28 -68l-7 -3v5z M26 -92l-8 -3v5z',
 fine=sail((-48,-18),(-62,-92),(-1,-16),13)+sail((6,-17),(12,-118),(62,-19),17)+rows(-44,48,-1,2,1.6)+wat)
# 4. The Frauenkirche, Munich
b=l=n=''
for c in(-24,24):
    b+=f'M{c-13} 0V-96H{c+13}V0M{c-14.5} -96H{c+14.500}M{c-14} -96C{c-16} -110 {c-9} -116 {c-4} -121C{c-3} -124 {c+3} -124 {c+4} -121C{c+9} -116 {c+16} -110 {c+14} -96M{c} -124V-137'
    l+=''.join(f'M{c-13} {y}H{c+13}' for y in(-80,-62,-44,-26))+f'M{c-4} -121H{c+4}M{c-2} -133H{c+2}M{c-7} -96C{c-8} -110 {c-4} -117 {c-2} -121M{c+7} -96C{c+8} -110 {c+4} -117 {c+2} -121M{c} -96V-122'
    for y in(-84,-66,-48,-30,-8): l+=f'M{c-7} {y+1}v-8a2.500 3 0 0 1 5 0v8M{c+2} {y+1}v-8a2.500 3 0 0 1 5 0v8'
    n+=hatch(c+8.5,-95,c+13,0,1.3)+f'M{c-5} -89a5 5 0 1 0 .1 0'*0+''.join(f'M{f(c+9+i*1.3)} -98Q{f(c+11+i*.9)} -108 {f(c+5+i*.7)} -116' for i in range(4))
b+='M-11 0V-52L0 -74L11 -52V0M37 0V-34H74V0M37 -34L43 -62H70L74 -34M-86 0'
l+='M-5 0V-14a5 7 0 0 1 10 0V0M-4 -36a4 5 0 1 0 8 0a4 5 0 1 0 -8 0'+''.join(f'M{x} -4V-22a2.500 4 0 0 1 5 0V-4' for x in(43,52,61))
n+=hatch(43,-61,70,-35,2)+hatch(-10,-50,-6,0,1.4)+rows(-60,-40,2,6,3)+rows(-10,86,3,9,3)
A['munich']=dict(back='M-37 0V-98Q-24 -146 -11 -98V-52L0 -74L11 -52V-98Q24 -146 37 -98V-60H70L74 -34V0Z',bold=b,line=l,fine=n)
# 5. The tower of the cathedral in Fribourg, above its houses
b='M-15 0V-84H15V0M-17 -84H17M-13 -84V-118H13V-84M-14.500 -118H14.500'
l=''.join(f'M-15 {y}H15' for y in(-56,-28))
for x in(-14,-7,0,7,14): b+=f'M{x-1.500} -118V-125L{x} -133L{x+1.500} -125V-118'
for x in(-15,15): b+=f'M{x-2} -84V-96L{x} -106L{x+2} -96V-84'
l+='M-5 -32V-48a5 6 0 0 1 10 0V-32ZM0 -32V-54M-6 -88V-106a6 8 0 0 1 12 0V-88ZM0 -88V-113M-2 -88V-110M2 -88V-110M-8 -60V-74a3 4 0 0 1 6 0V-60ZM2 -60V-74a3 4 0 0 1 6 0V-60ZM-6 0V-12a6 8 0 0 1 12 0V0M-10 -8a0 0 0 0 1 0 0'
n=hatch(8.5,-83,15,0,1.4)+hatch(7.5,-117,13,-85,1.4)+rows(-13,13,-122,-119.5,1.5)
bk='M-15 0V-118L0 -133L15 -118V0Z'
for x,w,h,r in((-70,26,24,13),(-44,24,32,12),(22,25,30,13),(47,30,22,14)):
    bk+=f'M{x} 0V{-h}L{x+w/2} {-h-r}L{x+w} {-h}V0Z'; b+=f'M{x} 0V{-h}M{x+w} 0V{-h}M{x-2} {-h+1}L{f(x+w/2)} {-h-r}L{x+w+2} {-h+1}Z'
    for i in range(2 if w<30 else 3):
        for y in range(6,h-4,9): l+=f'M{x+5+i*9} {-y}v-5h3.500v5z'
    n+=hatch(x+w-5,-h+1,x+w,0,1.4)
b+='M-76 0H82'; n+=rows(-66,-20,4,10,3)+rows(0,74,4,10,3)
A['fribourg']=dict(back=bk,bold=b,line=l,fine=n)
json.dump(A,open('src/assets/landmarks.json','w'))
print({k:sum(map(len,v.values())) for k,v in A.items()})
