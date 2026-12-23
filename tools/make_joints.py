"""Builds j-<area>.js, the 3D joint models on the injury pages, from BodyParts3D
((c) The Database Center for Life Science, CC BY 4.0) as packed in @dagno/anatomy-model 0.1.2.
python3 -I tools/make_joints.py <anatomy-model/model folder>     needs numpy, fast-simplification"""
import json,gzip,sys,os,re,base64,numpy as np,fast_simplification as fs
D=sys.argv[1];A=json.load(open(D+'/atlas.json'));OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
CH={};PT={}
for p in A['parts']:PT.setdefault(p['name'].lower(),p)
def mesh(n):
    p=PT[n.lower()];c=p['chunk']
    if c not in CH:CH[c]=gzip.open(D+'/'+A['chunks'][c]['gzip']).read()
    v=np.frombuffer(CH[c],'<f4',p['vertexCount']*3,p['positions']).reshape(-1,3)*1000
    f=None
    for t in('<u4','<u2'):
        f=np.frombuffer(CH[c],t,p['indexCount'],p['indices']).reshape(-1,3).astype(int)
        if f.max()<len(v):break
    q,i=np.unique(np.round(v,2),axis=0,return_inverse=True);f=i.reshape(-1)[f];f=f[(f[:,0]!=f[:,1])&(f[:,1]!=f[:,2])&(f[:,0]!=f[:,2])]
    return q.astype(np.float32),f.astype(np.int32)
R=lambda s:['right '+x for x in s.split(',')]
trap=lambda k:k+' part of right trapezius'
delt=[k+' part of right deltoid' for k in('acromial','clavicular','spinal')]
thor=['%s thoracic vertebra'%x for x in('First','Second','Third','Fourth','Fifth','Sixth','Seventh','Eighth')]
ribs=['Right %s rib'%x for x in('first','second','third','fourth','fifth','sixth','seventh','eighth')]
lum=['%s lumbar vertebra'%x for x in('First','Second','Third','Fourth','Fifth')]+['Intervertebral disk of %s lumbar vertebra'%x for x in('first','second','third','fourth','fifth')]
cer=[p['name'] for p in A['parts'] if re.search('cervical vertebra|^(atlas|axis)$',p['name'],re.I)and'disk'not in p['name'].lower()]
cdisk=[p['name'] for p in A['parts'] if re.search('intervertebral disk of (axis|.*cervical)',p['name'],re.I)]
foot=[p['name'] for p in A['parts'] if p['system']=='skeletal' and (re.search(r'right (first|second|third|fourth|fifth) metatarsal bone|of right (big|little|second|third|fourth) toe',p['name'],re.I) or p['name'].lower() in('navicular bone of right foot','right cuboid bone','right calcaneus','right talus','right intermediate cuneiform bone','right lateral cuneiform bone','right medial cuneiform bone'))]
hand=[p['name'] for p in A['parts'] if p['system']=='skeletal' and re.search(r'metacarpal bone|phalanx of right .*(finger|thumb)|right (scaphoid|lunate|triquetral|pisiform|trapezium|trapezoid|capitate|hamate)',p['name'],re.I) and 'left' not in p['name'].lower()]
bi=['long head of right biceps brachii','short head of right biceps brachii'];tri=[k+' head of right triceps brachii' for k in('long','lateral','medial')]
ham=R('semimembranosus,semitendinosus')+['long head of right biceps femoris','short head of right biceps femoris']
gas=['medial head of right gastrocnemius','lateral head of right gastrocnemius']
es=R('longissimus thoracis,iliocostalis lumborum,iliocostalis thoracis')
# area: bones, muscles by key, box (x0,x1,y0,y1) in mm, triangles to aim for
J={
'shoulder':(R('scapula,humerus,clavicle')+ribs+thor+['Manubrium'],{'supra':R('supraspinatus'),'infra':R('infraspinatus muscle,teres minor'),'subscap':R('subscapularis'),'serratus':R('serratus anterior'),'ltrap':[trap('ascending'),trap('transverse')],'rhom':R('rhomboid major,rhomboid minor'),'bic':bi,'delt':delt},(-260,40,1130,1480)),
'neck':(cer+cdisk+['Mandible','Occipital bone','Right temporal bone','Right parietal bone','Left temporal bone','Left parietal bone','Frontal bone','Right clavicle','Manubrium','Right scapula']+thor[:4]+ribs[:2],{'dnf':['*left longus capitis','*superior oblique part of left longus colli','*inferior oblique part of left longus colli','*vertical intermediate part of left longus colli'],'scm':R('sternocleidomastoid'),'scal':R('scalenus anterior,scalenus medius,scalenus posterior'),'ext':R('splenius capitis,semispinalis capitis,splenius cervicis'),'lev':R('levator scapulae'),'utrap':[trap('descending')],'ltrap':[trap('ascending'),trap('transverse')]},(-190,95,1290,1790)),
'elbow':(R('humerus,radius,ulna')+hand,{'wext':R('extensor carpi radialis longus,extensor carpi radialis brevis,extensor carpi ulnaris,extensor digitorum'),'wflex':['humeral head of right flexor carpi ulnaris','ulnar head of right flexor carpi ulnaris']+R('flexor carpi radialis,palmaris longus,flexor digitorum superficialis'),'sup':R('supinator'),'pron':['humeral head of right pronator teres']+R('pronator quadratus'),'bic':bi+R('brachialis'),'tri':tri},(-420,0,700,1240)),
'back':(lum+thor[5:]+['Ninth thoracic vertebra','Tenth thoracic vertebra','Eleventh thoracic vertebra','Twelfth thoracic vertebra','Sacrum','Right hip bone','Left hip bone','Right femur']+['Right %s rib'%x for x in('seventh','eighth','ninth','tenth','eleventh','twelfth')],{'es':es,'obl':R('external oblique'),'psoas':R('psoas major,iliacus'),'gmax':R('gluteus maximus')},(-240,190,790,1300)),
'hip':(['Sacrum','Right hip bone','Left hip bone','Right femur']+lum[3:5],{'gmed':R('gluteus medius,gluteus minimus'),'rot':R('piriformis,gemellus superior,gemellus inferior,obturator internus,quadratus femoris'),'gmax':R('gluteus maximus'),'psoas':R('psoas major,iliacus'),'add':R('adductor longus,adductor brevis,adductor magnus,pectineus,gracilis'),'tfl':R('tensor fasciae latae,iliotibial tract'),'ham':ham},(-240,150,650,1110)),
'knee':(R('femur,tibia,fibula,patella'),{'quad':R('rectus femoris,vastus lateralis,vastus intermedius'),'vmo':R('vastus medialis'),'ham':ham,'pop':R('popliteus'),'calf':gas,'tfl':R('iliotibial tract')},(-240,20,310,690)),
'ankle':(R('tibia,fibula')+foot,{'tib':R('tibialis anterior'),'per':R('fibularis longus,fibularis brevis'),'tpost':R('tibialis posterior'),'calf':gas+R('calcaneal tendon'),'sol':R('soleus'),'toe':R('flexor hallucis longus,flexor digitorum longus,flexor digitorum brevis')},(-240,20,-20,480)),
}
b64=lambda a:base64.b64encode(a.tobytes()).decode()
for k,(bones,mus,box) in J.items():
    L=[('bone',n) for n in bones]+[(m,n) for m,l in mus.items() for n in l];raw=[];miss=[]
    for m,n in L:
        mir=n[0]=='*';n=n.lstrip('*')
        if n.lower() not in PT:miss.append(n);continue
        v,f=mesh(n)
        if mir:v=v*[-1,1,1];f=f[:,::-1]
        c=v[f].mean(1);f=f[(c[:,0]>box[0])&(c[:,0]<box[1])&(c[:,1]>box[2])&(c[:,1]<box[3])]
        if len(f):raw.append((m,v.astype(np.float32),f.astype(np.int32)))
    tot={g:sum(len(f) for m,_,f in raw if (m=='bone')==g) for g in(True,False)};V=[];F=[];P=[];n=0
    for m,v,f in raw:
        cut=max(0,1-(11000 if m=='bone' else 15000)/tot[m=='bone'])
        if cut>0 and len(f)>60:v,f=fs.simplify(v,f.astype(np.int32),target_reduction=min(cut,.96))
        u,i=np.unique(f,return_inverse=True);v=v[u];f=i.reshape(-1,3);V.append(v);F.append(f+n);P.append([m,len(v),len(f)]);n+=len(v)
    V=np.concatenate(V);F=np.concatenate(F);lo,hi=V.min(0),V.max(0);c=(lo+hi)/2;s=(hi-lo).max()/2;assert n<65536,n
    q=np.round((V-c)/s*32000).astype('<i2')
    open(f'{OUT}/j-{k}.js','w').write('/* BodyParts3D, (c) The Database Center for Life Science, CC BY 4.0, simplified. Made by tools/make_joints.py */\n(window.JM=window.JM||{}).'+k+'='+json.dumps({'p':P,'v':b64(q),'f':b64(F.astype('<u2'))},separators=(',',':'))+';\n')
    print(k,n,len(F),'mm',(hi-lo).round(),os.path.getsize(f'{OUT}/j-{k}.js')//1024,'KB missing',miss)
