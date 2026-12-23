import json,re,os,html
from PIL import Image
R=json.load(open('calc.json'));O='/home/user/gym-app/';os.makedirs(O+'recipes',exist_ok=True)
BAD={'beef steak with light tomato mushroom sauce','cornbread-crusted turkey','turkey mole','turkey bolognese with shell pasta','lentils with brown rice and kale','tofu stir-fry with spicy sauce','thai-style chicken curry'}
PROP='mediterranean japanese moroccan thai asian hawaiian mexican tuscan greek caribbean spanish french dijon parmesan veronique provencal picadillo maui caesar cobb'.split()
KEEP={'veronique','picadillo'}
def title(n):
    n=n.replace('dunkin’','dunkin\'').replace('’',"'").replace('“','"').replace('”','"').replace('provencal','provençal')
    for p in PROP:
        if p not in KEEP and p!='provencal':n=re.sub(r'\b'+p+r'\b',p.capitalize(),n)
    n=re.sub(r'^(["(]*)(\w)',lambda m:m.group(1)+m.group(2).upper(),n);return n
def mins(t,w):
    i=t.find(w+' time:')
    if i<0:return 0
    x=t[i+len(w)+6:][:110];x=re.split(r'cook time|yield|serving',x)[0];x=re.sub(r'\(.*?\)','',x)
    h=re.match(r'\s*(\d+)?\s*(½)?\s*hour',x);k=re.match(r'\s*(?:(?:\d+\s*½?|½)\s*hours?(?: and|,)?\s*)?(?:(\d+)\s*[–-]\s*)?(\d+)\s*(?:minutes|min)',x)
    return (60*float(h.group(1) or 0)+(30 if h.group(2) else 0) if h else 0)+(int(k.group(2)) if k else 0)
MEAT=re.compile(r'chicken|beef|steak|salmon|tuna|turkey|pork|shrimp|scallop|clams|\bcod\b|snapper|\bfish\b|anchov|bacon|broth|worcestershire|caesar',re.I)
DA=re.compile(r'milk|yogurt|cheese|cream|butter\b(?! *beans)|parmesan|feta|pesto|ranch|margarine',re.I);EG=re.compile(r'\beggs?\b|mayonnaise|caesar',re.I)
out=[];seen=set();tot=0
for r in R:
    if r['n'] in seen or not r['of']['kcal'] or not r['s']:
        print('skip',r['n'],r['of']['kcal'],len(r['s']));continue
    seen.add(r['n']);v=r['v'];k=r['of']['kcal'];d=v[0]/k
    if d>1.2:v=[x/d for x in v]
    of=r['of'];ks='kcal p c f fib ca fe mg k zn b12 vc vd na b1 b2 b3 b5 b6 fol cho va ve vk ph cu mn se sug sat'.split()
    for q in('kcal','p','c','f','fib','k','na','sat'):
        if of.get(q) is not None:v[ks.index(q)]=of[q]
    t=re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>',' ',re.sub(r'<!--.*?-->','',open(r['f'],encoding='utf-8').read(),flags=re.S)))).lower()
    p,c=mins(t,'prep'),mins(t,'cook')
    ing=[re.sub(r'\s*\(?\*\)?$','',x.replace(' ,',',')).replace(' \t',' ') for x in r['i']]
    low=' ; '.join(x for x in ing if not re.search(r'or vegetable broth|skewers',x,re.I)).lower();low=re.sub(r'peanut butter|coconut milk|butternut|buttons|cream of tartar|eggplant','',low)
    code=re.search(r'_\d+_([a-z]+)',r['f']).group(1);kind='side' if code in('vsd','gsd','vs','gs') else 'snack' if code=='sn' else 'main'
    slug=re.sub(r'[^a-z0-9]+','-',r['n'].replace('ñ','n')).strip('-');img=''
    if r['img'] and r['n'] not in BAD:
        im=Image.open(r['img'][0]).convert('RGB');w,h=im.size;m=min(w,h);im=im.crop(((w-m)//2,(h-m)//2,(w+m)//2,(h+m)//2)).resize((640,640),Image.LANCZOS)
        img='r-'+slug+'.webp';im.save(O+'recipes/'+img,quality=74,method=6);tot+=os.path.getsize(O+'recipes/'+img)
    tip=[x for x in r['extra'] if re.match(r'(tip|note)',x,re.I) and len(x)<260]
    o={'n':title(r['n']),'d':r['d'],'k':kind,'t':int(p+c),'sv':r['sv'],'ss':re.split(r'\s+(?:each|calories)',r['ss'])[0].strip(),'i':ing,'s':r['s'],'v':[float('%.3g'%x) for x in v],'b':0 if 'Dinners' in r['src'] else 1}
    if img:o['img']=img
    if tip:o['tip']=re.sub(r'^(tip|note)s?:\s*','',tip[0],flags=re.I)
    o['m']=(1 if MEAT.search(low) else 0)|(2 if DA.search(low) else 0)|(4 if EG.search(low) else 0)|(8 if 'honey' in low else 0)
    if not o['t']:print('no time',o['n'])
    out.append(o)
open(O+'recipes.js','w').write("/* Recipes and photos: Keep the Beat Recipes, National Heart, Lung, and Blood Institute (NIH). Made by tools/recipes */\nconst NIH="+json.dumps(out,ensure_ascii=False,separators=(',',':'))+";\n")
print(len(out),sum('img' in o for o in out),'photo KB',tot//1024,os.path.getsize(O+'recipes.js')//1024)
for o in out:print(o['n'],o['t'],o['k'],o['m'],o['ss'][:40],'|',(o.get('tip')or'')[:50])
