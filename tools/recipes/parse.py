import re,html,glob,json,os
cl=lambda s:re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>','',s.replace('<br />',' ')))).replace('º','°').strip()
R=[]
for bk,d,pat in(('Deliciously Healthy Dinners','din','cb2013_*'),('Deliciously Healthy Family Meals','fam','cb_*')):
    for f in sorted(glob.glob(d+'/OEBPS/'+pat+'.xhtml')):
        s=open(f,encoding='utf-8').read()
        if 'calories' not in s or 'yield' not in s:continue
        s=re.sub(r'<!--.*?-->','',s,flags=re.S)
        r={'src':bk,'f':f,'n':cl(re.search(r'<h2[^>]*>(.*?)</h2>',s,re.S).group(1)),'img':[d+'/OEBPS/'+x for x in re.findall(r'src="(image/[^"]+)"',s)]}
        m=re.search(r'<p class="maindsub">(.*?)</p>',s,re.S);r['d']=cl(m.group(1)) if m else ''
        r['time']=cl(re.search(r'<p class="prepcook">(.*?)</p>',s,re.S).group(1)) if 'prepcook' in s else ''
        L=[]
        for p in re.findall(r'<p class="orangeh3"[^>]*>(.*?)</p>',s,re.S):
            t=cl(p)
            if t:L.append(t)
        r['i']=L
        body=s[s.rfind('orangeh3'):s.find('class="sidebar"')]
        r['s']=[re.sub(r'^\d+\.\s*','',cl(p)) for p in re.findall(r'<p[^>]*>(.*?)</p>',body,re.S) if re.match(r'\s*\d+\.',cl(p))]
        r['extra']=[cl(p) for p in re.findall(r'<p[^>]*>(.*?)</p>',body,re.S) if not re.match(r'\s*\d+\.',cl(p)) and cl(p)]
        sb=cl(re.search(r'class="sidebar">(.*?)</div>',s,re.S).group(1));r['y']=sb
        r['nf']=[cl(p) for p in re.findall(r'class="Recipe-Nutrition-Facts"[^>]*>(.*?)</p>',s,re.S)]
        R.append(r)
json.dump(R,open('raw.json','w'),ensure_ascii=False,indent=1)
P=[r for r in R if r['img']]
print(len(R),'recipes',len(P),'with photos')
for r in P:print('#',r['n'],'|',r['time'],'|',r['y'],'|',len(r['i']),len(r['s']),'|',' '.join(r['nf'])[:150],'|',len(r['extra']))
from PIL import Image,ImageDraw
A=[(r['n'],x) for r in P for x in r['img']];W=170;C=12;o=Image.new('RGB',(W*C,(150)*((len(A)+C-1)//C)),'white');dr=ImageDraw.Draw(o)
for k,(n,x) in enumerate(A):
    im=Image.open(x).convert('RGB');sz=im.size;im.thumbnail((W-6,120));o.paste(im,(k%C*W,k//C*150));dr.text((k%C*W,k//C*150+122),os.path.basename(x)+' '+str(sz),fill='black');dr.text((k%C*W,k//C*150+134),n[:27],fill='black')
o.save('sheet.png');print(o.size)
