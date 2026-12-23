"""Sculpts the 3D muscle body (original model) and writes body-mesh.js.
Needs: pip install numpy scikit-image. Units: 1.0 = 10 cm, y up, z forward. Only x>=0 is stored; the app mirrors it."""
import numpy as np, base64, os, sys
from skimage.measure import marching_cubes
M=['skin','chest','shoulders','biceps','triceps','forearms','abs','obliques','traps','lats','lowback','glutes','quads','hamstrings','calves','adductors','neck']
I={m:i for i,m in enumerate(M)}
SPINDLE={'biceps','triceps','forearms','quads','hamstrings','calves','adductors'} # bellies that taper into tendon
P=[] # (label, a, b, ra, rb, flatten-z)
def cap(l,a,b,ra,rb=None,sz=1.0): P.append((I[l],np.array(a,float),np.array(b,float),ra,ra if rb is None else rb,sz))
# head / neck
cap('skin',(0,17.05,.12),(0,16.45,.2),.76,.6); cap('skin',(0,17.0,-.2),(0,16.9,-.15),.74)
cap('skin',(.74,16.75,0),(.76,16.55,0),.13)
cap('neck',(.16,15.9,.05),(.22,15.0,.0),.48,.52)
# torso core
cap('skin',(.35,14.4,0),(.35,12.2,0),1.0,.85,.8); cap('skin',(.4,11.6,0),(.45,10.0,0),.95,1.05,.8)
cap('skin',(.0,9.75,.05),(.3,9.6,.05),.8,.8,.9)
# front torso
cap('chest',(.5,13.75,.62),(1.35,13.95,.5),.62,.5,.8); cap('chest',(.45,13.3,.68),(1.2,13.4,.6),.5,.45,.8)
for y in (12.5,11.88,11.26): cap('abs',(.34,y,.78),(.42,y,.76),.32,.32,.75)
cap('abs',(.3,10.7,.7),(.2,9.95,.62),.36,.26,.75)
cap('obliques',(1.12,12.5,.35),(1.12,10.7,.3),.36,.42); cap('obliques',(1.25,12.75,.3),(.95,12.2,.55),.22,.2)
# back
cap('traps',(.35,15.15,-.25),(1.35,14.65,-.22),.4,.3); cap('traps',(.25,14.4,-.68),(.2,12.9,-.7),.42,.2,.7); cap('traps',(.3,14.2,-.68),(1.0,14.2,-.68),.4,.3,.7)
cap('lats',(1.35,13.5,-.4),(.75,11.8,-.52),.5,.3); cap('lats',(1.45,13.3,-.05),(1.15,12.0,-.2),.42,.3); cap('lats',(.75,13.2,-.68),(.55,12.2,-.62),.36,.3)
cap('lowback',(.3,12.0,-.62),(.32,10.6,-.62),.3,.34)
# shoulder + arm (A-pose)
cap('shoulders',(1.95,14.35,.12),(2.3,13.6,.08),.56,.36); cap('shoulders',(1.9,14.3,-.22),(2.25,13.7,-.1),.46,.3)
E=np.array([3.2,11.55,.0]); H=np.array([4.25,9.3,.35])
cap('skin',(2.05,14.1,0),E,.34,.32)
cap('biceps',(2.25,13.8,.16),(3.08,11.8,.16),.44,.34); cap('triceps',(2.25,13.8,-.2),(3.08,11.9,-.18),.46,.3); cap('triceps',(2.55,13.3,-.12),(2.85,12.6,-.15),.4,.34)
cap('forearms',(3.05,12.1,.06),(3.95,10.0,.22),.46,.28); cap('forearms',(3.75,10.4,.18),(4.1,9.6,.3),.25,.2,.9)
cap('skin',(4.15,9.5,.32),(4.35,8.95,.42),.23,.27)
for dx,dz,l in((-.13,.16,.62),(-.04,.06,.74),(.07,-.05,.7),(.16,-.15,.55)): cap('skin',(4.38+dx*.5,8.95,.42+dz),(4.5+dx*.6,8.9-l,.5+dz),.105,.075)
cap('skin',(4.2,9.2,.5),(4.1,8.65,.72),.12,.085)
# hips / legs
cap('glutes',(.62,9.95,-.55),(.78,9.4,-.6),.74,.68); cap('glutes',(1.15,10.35,-.25),(1.25,9.7,-.2),.48,.45)
K=(1.18,5.35,.08)
cap('skin',(.95,9.4,0),K,.78,.42)
cap('quads',(1.05,9.5,.38),(1.2,5.8,.36),.64,.46); cap('quads',(1.5,9.3,.12),(1.45,5.8,.22),.56,.4); cap('quads',(.85,7.8,.3),(.92,5.6,.3),.4,.42)
cap('adductors',(.45,9.2,.0),(.72,7.2,-.02),.48,.33)
cap('hamstrings',(.8,9.2,-.34),(.9,5.2,-.22),.56,.32); cap('hamstrings',(1.25,9.2,-.36),(1.48,5.2,-.18),.54,.3)
cap('skin',(1.18,5.6,.32),(1.18,5.3,.32),.3)
cap('skin',(1.2,5.2,.08),(1.28,1.0,-.05),.38,.24)
cap('calves',(1.0,5.3,-.2),(1.18,2.4,-.2),.52,.24); cap('calves',(1.4,5.3,-.2),(1.32,2.7,-.2),.48,.22); cap('calves',(1.45,4.9,.08),(1.35,1.9,.0),.32,.2)
cap('skin',(1.28,.95,-.12),(1.28,.45,-.3),.27,.27); cap('skin',(1.3,.42,.1),(1.5,.22,1.15),.33,.24); cap('skin',(1.2,.22,1.1),(1.7,.2,1.0),.2,.17)
h=float(sys.argv[1]) if len(sys.argv)>1 else .09
xs=np.arange(-.3,5.1,h);ys=np.arange(-.3,18.2,h);zs=np.arange(-1.9,1.9,h)
G=np.stack(np.meshgrid(xs,ys,zs,indexing='ij'),-1).astype(np.float32)
def d(g,p):
    l,a,b,ra,rb,sz=p; g=g*[1,1,1/sz]; a=a*[1,1,1/sz]; b=b*[1,1,1/sz]
    ab=b-a; t=np.clip(((g-a)@ab)/(ab@ab),0,1); r=ra+(rb-ra)*t
    if M[l] in SPINDLE: r=r*(.5+.58*np.sin(np.pi*(.12+.8*t))**.8)
    return (np.linalg.norm(g-a-t[...,None]*ab,axis=-1)-r)*min(1,sz)
def smin(a,b,k): q=np.clip(k-np.abs(a-b),0,None)/k; return np.minimum(a,b)-q*q*k*.25
def field(g):
    by={}
    for p in P: v=d(g,p); by[p[0]]=smin(by[p[0]],v,.3) if p[0] in by else v
    gm=np.abs(g*[1,1,1]); f=None
    for l,v in by.items(): f=v if f is None else smin(f,v,.17 if l!=0 else .3)
    return f,by
f,_=field(G)
f=f.astype(np.float32)
from scipy.ndimage import gaussian_filter
f=gaussian_filter(f,.7)
v,F,_,_=marching_cubes(f,0,spacing=(h,h,h)); v+=[xs[0],ys[0],zs[0]]
keep=(v[F][:,:,0].max(1)>0); F=F[keep]; v[:,0]=np.maximum(v[:,0],0)
u,inv=np.unique(F,return_inverse=True); v=v[u]; F=inv.reshape(F.shape)
# weld collapsed centre triangles away
a,b,c=v[F[:,0]],v[F[:,1]],v[F[:,2]]; F=F[np.linalg.norm(np.cross(b-a,c-a),axis=1)>1e-7]
_,by=field(v); ks=list(by); D=np.stack([by[k]-(0 if k else -.03) for k in ks],1); lab=np.array(ks)[D.argmin(1)].astype(np.uint8)
print(len(v),len(F)); assert len(v)<65536
q=np.round(v*1000).astype('<i2')
b=lambda x:base64.b64encode(x.tobytes()).decode()
out=os.path.join(os.path.dirname(__file__),'..','body-mesh.js')
open(out,'w').write('/* generated by tools/make_body.py */\nwindow.BODY={m:%s,v:"%s",f:"%s",l:"%s"};\n'%(str(M),b(q),b(F.astype('<u2')),b(lab)))
print(os.path.getsize(out))
