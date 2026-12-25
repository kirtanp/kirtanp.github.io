# /// script
# dependencies = ["numpy","pillow","scipy"]
# ///
"""Draws the mountains on the homepage: the view from above Interlaken to the Eiger, Mönch and Jungfrau.

Only needed to change the picture. The result is committed in src/assets/. Run from the repo root:
    uv run scripts/mountains.py wide && uv run scripts/mountains.py tall
Elevation: Terrain Tiles on AWS (https://registry.opendata.aws/terrain-tiles/), downloaded on the first run.
"""
import sys,math,glob,json,os,tempfile,urllib.request,numpy as np
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
from scipy.ndimage import map_coordinates,gaussian_filter
cfg=dict(wide=dict(W=1440,over=420,top=300,fade=(560,700),cam=(46.745,7.90),h=5200,az=162.4,ppd=42,vex=1.35,far=48000,n=8500),
         tall=dict(W=390,over=200,top=252,fade=(385,455),cam=(46.745,7.90),h=5600,az=162.5,ppd=19,vex=2.3,far=48000,n=4200))
name=sys.argv[1]; C=cfg[name]; z=12
DEM=os.path.join(tempfile.gettempdir(),'homepage-elevation'); os.makedirs(DEM,exist_ok=True)
def fetch(t):
    f=f'{DEM}/{t[0]}_{t[1]}.png'
    if not os.path.exists(f): urllib.request.urlretrieve(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{t[0]}/{t[1]}.png',f)
with ThreadPoolExecutor(8) as pool: list(pool.map(fetch,[(x,y) for x in range(2134,2143) for y in range(1444,1450)]))
fs=[tuple(map(int,f.split('/')[-1][:-4].split('_'))) for f in glob.glob(f'{DEM}/*.png')]
X0,Y0=min(f[0] for f in fs),min(f[1] for f in fs); nx,ny=max(f[0] for f in fs)-X0+1,max(f[1] for f in fs)-Y0+1
D=np.zeros((ny*256,nx*256))
for x,y in fs:
    a=np.asarray(Image.open(f'{DEM}/{x}_{y}.png').convert('RGB')).astype(float); D[(y-Y0)*256:(y-Y0)*256+256,(x-X0)*256:(x-X0)*256+256]=a[...,0]*256+a[...,1]+a[...,2]/256-32768
D=gaussian_filter(D,1.0); n=2**z
def px(lat,lon): return ((lon+180)/360*n-X0)*256,((1-math.asinh(math.tan(math.radians(lat)))/math.pi)/2*n-Y0)*256
cx,cy=px(*C['cam']); mpp=40075017*math.cos(math.radians(46.6))/(256*n)
S=2 # samples per unit
W=C['W']+2*C['over']; cols=W*S
az=np.radians(C['az']+(np.arange(cols)/S-C['over']-C['W']/2)/C['ppd'])
dist=np.concatenate([np.arange(3500,16000,14),np.arange(16000,C['far'],24)])
P=C['ppd']*180/math.pi
R=np.outer(dist,np.ones(cols)); gx=cx+R*np.sin(az)/mpp; gy=cy-R*np.cos(az)/mpp
inside=(gx>1)&(gx<D.shape[1]-2)&(gy>1)&(gy<D.shape[0]-2)
Z=map_coordinates(D,[gy,gx],order=1,mode='nearest'); Zc=Z-R**2/(2*6371000)*.87
ys=-(Zc-C['h'])*C['vex']/R*P    # screen y, down positive
def scr(lat,lon,h):
    x,y=px(lat,lon); dx,dy=(x-cx)*mpp,-(y-cy)*mpp; r=math.hypot(dx,dy); a=math.degrees(math.atan2(dx,dy))%360
    return (a-C['az'])*C['ppd']+C['W']/2,-(h-r*r/12742000*.87-C['h'])*C['vex']/r*P
pk={k:scr(*v) for k,v in dict(eiger=(46.5776,8.0053,3967),monch=(46.5585,7.9973,4110),jungfrau=(46.5368,7.9626,4158)).items()}
off=C['top']-min(v[1] for v in pk.values()); ys+=off; 
def top(name,lat,lon):   # the summit as drawn: the highest visible point close to the real one
    x,y=px(lat,lon); r=math.hypot(x-cx,y-cy)*mpp; near=np.abs(dist-r)<900; c0=int((pk[name][0]+C['over'])*S); w=int(16*C['ppd']/42*S)
    q=ys[near][:,c0-w:c0+w].min(0); return int(round((c0-w+int(q.argmin()))/S-C['over'])),int(round(q.min()))
pk={'eiger':top('eiger',46.5776,8.0053),'monch':top('monch',46.5585,7.9973),'jungfrau':top('jungfrau',46.5368,7.9626)}
H=int((900 if name=='wide' else 700)*S*1.1)
# visible depth image, front to back
idx=np.full((H,cols),-1); 
run=np.minimum.accumulate(ys,axis=0)
for c in range(cols):
    # for each row, first distance whose run <= row
    r=np.searchsorted(-run[:,c],-(np.arange(H)/S)); idx[:,c]=np.where(r<len(dist),r,-1)
dep=np.where(idx>=0,dist[np.clip(idx,0,None)],1e9)
gyD,gxD=np.gradient(D,mpp); 
cc=np.arange(cols)[None,:].repeat(H,0); ii=np.clip(idx,0,None)
wx,wy=gx[ii,cc],gy[ii,cc]
sx=map_coordinates(gaussian_filter(gxD,.8),[wy,wx],order=1,mode='nearest'); sy=map_coordinates(gaussian_filter(gyD,.8),[wy,wx],order=1,mode='nearest')
hh=Z[ii,cc]; ok=inside[ii,cc]&(idx>=0)
nrm=np.sqrt(1+(1.6*sx)**2+(1.6*sy)**2); L=np.array([-.80,-.25,.55]);L/=np.linalg.norm(L)   # light from the west (sunset); screen right is west when looking south
lit=(-1.6*sx*L[0]-1.6*sy*L[1]+L[2])/nrm
slope=np.hypot(sx,sy)
# downslope direction on screen
A=az[None,:]; ex,ey=np.sin(A),-np.cos(A); rx,ry=np.cos(A),np.sin(A)   # forward / right in map px space (y down)
dmx,dmy=-sx,-sy
rt=dmx*rx+dmy*ry; fw=dmx*ex+dmy*ey; dz=-(slope**2)
R2=np.where(dep<1e8,dep,1)
ux=rt/R2*P; uy=(-dz*C['vex']/R2 - fw*(C['h']-hh)*C['vex']/R2**2)*P
m=np.hypot(ux,uy)+1e-12; ux/=m; uy/=m
rng=np.random.default_rng(4)
def simp(p,e=.35):
    if len(p)<3: return p
    a,b=np.array(p[0]),np.array(p[-1]); q=np.array(p); d=b-a; l=np.hypot(*d)+1e-9
    o=np.abs(d[0]*(q[:,1]-a[1])-d[1]*(q[:,0]-a[0]))/l; k=o.argmax()
    return simp(p[:k+1],e)[:-1]+simp(p[k:],e) if o[k]>e else [p[0],p[-1]]
bands={'a':[], 'b':[], 'c':[], 'r':[]}
occ=np.zeros((H,cols),bool)
low=np.clip((hh-1100)/1500,0,1)
want=np.clip((lit-.30)*1.9,0,1)*np.clip(slope*1.8,0,1)*(.25+.75*low)
f0,f1=C['fade']; fade=np.clip((f1-np.arange(H)/S)/(f1-f0),0,1)[:,None]; want=want*fade**1.5
cnt=0; tries=0; step=1.0
while tries<900000 and cnt<C['n']:
    tries+=1; x=rng.integers(2,cols-2); y=rng.integers(2,H-2)
    if not ok[y,x] or occ[y,x] or rng.random()>want[y,x]: continue
    p=[(x/S,y/S)]; fx,fy=float(x),float(y); d0=dep[y,x]; maxl=(9+22*want[y,x])*S*(.62 if name=='tall' else 1)*(.7+.6*rng.random()); l=0
    while l<maxl:
        i,j=int(fy),int(fx); fx+=ux[i,j]*step; fy+=uy[i,j]*step; l+=step; i,j=int(fy),int(fx)
        if not(2<i<H-2 and 2<j<cols-2) or not ok[i,j] or occ[i,j] or abs(dep[i,j]-d0)>450 or lit[i,j]<.28: break
        d0=dep[i,j]; p.append((fx/S,fy/S))
    if l<5*S*(.6 if name=='tall' else 1): continue
    g=3 if want[y,x]>.55 else 4
    if name=='tall': g-=1
    for a,b in p: occ[max(0,int(b*S)-1):int(b*S)+2,max(0,int(a*S)-g):int(a*S)+g+1]=True
    w=want[y,x]; bands['a' if w>.62 else 'b' if w>.3 else 'c'].append(simp(p)); cnt+=1
# ridges: depth jumps between rows, linked along columns
J=np.zeros((H,cols),bool); J[1:]=(dep[:-1]-dep[1:]>np.where(dep[1:]>15000,420,300))&ok[1:]
used=np.zeros_like(J)
for x in range(0,cols):
    for y in np.nonzero(J[:,x]&~used[:,x])[0]:
        if y/S>f0+(f1-f0)*.45: continue
        p=[(x/S,y/S)]; used[y,x]=1; yy=y; q=x
        while q+1<cols and yy/S<f0+(f1-f0)*.45:
            w=J[max(0,yy-4):yy+5,q+1]&~used[max(0,yy-4):yy+5,q+1]; k=np.nonzero(w)[0]
            if not len(k): break
            yy=max(0,yy-4)+k[np.abs(k+max(0,yy-4)-yy).argmin()]; q+=1; used[yy,q]=1; p.append((q/S,yy/S))
        if len(p)>(16 if name=='wide' else 10): bands['r'].append(simp(p,.4))
def d(ls):
    o=[]
    for p in ls:
        q=[(round((a-C['over'])*10),round(b*10)) for a,b in p]; s='M%g %g'%(q[0][0]/10,q[0][1]/10); s+='l'+' '.join('%g %g'%((q[i][0]-q[i-1][0])/10,(q[i][1]-q[i-1][1])/10) for i in range(1,len(q))); o.append(s)
    return ''.join(o).replace(' -','-')
out={k:d(v) for k,v in bands.items()}; out['peaks']=pk
json.dump(out,open(f'src/assets/mountains-{name}.json','w'))
print(name,pk)
