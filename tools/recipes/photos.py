"""Adds Creative Commons photos of similar dishes to recipes that have no photo in the books.
Run after build.py: python3 -I photos.py <recipes.js> <folder with the original jpgs, or - to only add the credits>
photos.json: recipe name -> [Open Images id, photographer, Flickr page, title]. All are CC BY 2.0."""
import json,re,sys,os
P=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'photos.json')));f,src=sys.argv[1:3];t=open(f).read();m=re.search(r'const NIH=(.*);\n',t);N=json.loads(m[1]);n=0;own={}
by={r['n']:r for r in N}
for name,(i,a,u,_) in P.items():
    r=by.get(name) or own.setdefault(name,{});slug=re.sub(r'[^a-z0-9]+','-',name.lower().replace('ç','c')).strip('-');r['img']='c-'+slug+'.webp';r['cr']=[a,u];n+=1
    if src!='-':
        from PIL import Image
        im=Image.open(f'{src}/{i}.jpg').convert('RGB');k=min(im.size);w,h=im.size;im.crop(((w-k)//2,(h-k)//2,(w+k)//2,(h+k)//2)).resize((640,640),Image.LANCZOS).save(os.path.join(os.path.dirname(f),'recipes',r['img']),quality=72,method=6)
open(f,'w').write(t[:m.start(1)]+json.dumps(N,ensure_ascii=False,separators=(',',':'))+re.sub(r'const OWNPIC=.*\n','',t[m.end(1):])+'const OWNPIC='+json.dumps(own,ensure_ascii=False,separators=(',',':'))+';\n');print(n,'photos,',sum('img' not in r for r in N),'without')
