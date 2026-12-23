import re,json,sys
exec(open('/tmp/claude-0/s/083385294910/scratchpad/usda/lib.py').read())
K='kcal p c f fib ca fe mg k zn b12 vc vd na b1 b2 b3 b5 b6 fol cho va ve vk ph cu mn se sug sat'.split()
FIX={}
RU=[]
for l in open('ing.txt'):
    q,s,c,e=l.rstrip('\n').rsplit('|',3)
    i=None
    if s not in('0','x'):
        r=find(s,3)
        if not r:print('NOFOOD',l.strip());
        else:i=r[0]
    RU.append((re.compile(q),i,float(c),float(e)))
    if i and '-v' in sys.argv:print(q,'->',name(i)[:80])
FR={'½':.5,'¼':.25,'¾':.75,'⅓':1/3,'⅔':2/3,'⅛':.125}
def qty(t):
    m=re.match(r'\s*(\d+)?\s*([½¼¾⅓⅔⅛])',t)
    if m:return float(m.group(1) or 0)+FR[m.group(2)],t[m.end():]
    m=re.match(r'\s*(?:(\d+)\s+)?(\d+)/(\d+)',t)
    if m:return float(m.group(1) or 0)+int(m.group(2))/int(m.group(3)),t[m.end():]
    m=re.match(r'\s*(\d+(?:\.\d+)?)(?:\s*[–-]\s*(\d+))?',t)
    if m:return (float(m.group(1))+float(m.group(2) or m.group(1)))/2,t[m.end():]
    return None,t
UN={'tbsp':1/16,'tsp':1/48,'c':1,'cup':1,'cups':1,'oz':28.35,'lb':453.6,'pound':453.6}
def grams(line):
    t=line.lower().replace('º','°');n,r=qty(t)
    core=re.sub(r'\(.*?\)','',r);m=re.match(r'\s*(tbsp|tsp|cups?|c|oz|lb|pound)\b\.?',core)
    u=m.group(1) if m else None
    nm=re.sub(r'\(.*?\)','',core[m.end():] if m else core);nm=nm.split(',')[0].strip()
    full=core
    hit=next((x for x in RU if x[0].search(nm)),None) or next((x for x in RU if x[0].search(full)),None)
    if not hit:return None,None,nm
    _,i,c,e=hit
    if i is None:return 0,None,nm
    if n is None:return 0,None,nm
    if u in('oz','lb','pound'):g=n*UN[u]
    elif u:
        g=n*UN[u]*(c or 150)
    else:
        w=re.search(r'\((?:about )?([^()]*?)\s*(oz|lb)\b\s*(each)?',r)
        q=qty(w.group(1))[0] if w else None
        if w and q:g=(n if w.group(3) or n<=1 or re.search(r'each|(cans?|bags?|pkgs?|boxes|jars?)\b',core) else 1)*q*UN[w.group(2)]
        else:
            if re.search(r'\bpinch|dash|sprig|\bleaf\b|leaves',core) and not e:g=n*1
            else:g=n*(e or 0)
        if re.search(r'^\s*cans?\b',core) and re.search('beans|chickpea|garbanzo|clams|tuna|pineapple|olives|chestnut',nm):g*=.62
    if re.search(r'^\s*(tbsp|tsp)\b',core) and re.search('dried (oregano|basil|parsley|dill|thyme)',nm):g*=.3
    return g,i,nm
if __name__=='__main__':
    R=json.load(open('raw.json'));S={}
    for r in R:
        s=open(r['f'],encoding='utf-8').read();t=cl=re.sub(r'\s+',' ',__import__('html').unescape(re.sub(r'<[^>]+>',' ',s)))
        y=re.search(r'yield:\s*(?:about )?(\d+)',t);r['sv']=int(y.group(1)) if y else None
        z=re.search(r'serving size:\s*(.*?)\s*(?:each serving|$)',t);r['ss']=z.group(1) if z else ''
        g=lambda k:(lambda m:float(m.group(1).replace(',','')) if m else None)(re.search(k+r':?\s*(?:less than )?([\d,.]+)',t[t.find('each serving'):]))
        r['of']={k:g(w) for k,w in dict(kcal='calories',f='total fat',sat='saturated fat',na='sodium',fib='total fiber',p='protein',c='carbohydrates',k='potassium').items()}
        v=[0]*len(K);un=[];bg=[]
        for l in r['i']:
            a,i,nm=grams(l)
            if a is None:un.append(l);continue
            if i:
                x=get(i)
                if a==0:un.append('0g '+l)
                for j,k in enumerate(K):v[j]+=num(x['vdu' if k=='vd' else 'va' if k=='va' else k])*a/100
                bg.append((round(num(x['kcal'])*a/100/(r['sv'] or 1)),round(a),nm[:22]))
        r['v']=[x/(r['sv'] or 1) for x in v];r['un']=un;k=r['of']['kcal'];d=r['v'][0]/k if k else 0
        if '-q' not in sys.argv:
            if not k or not r['sv']:print('MISSING',r['n'],r['sv'],r['of'])
            elif abs(d-1)>.22 or un:print(('%.2f'%d),r['n'][:44],'sv',r['sv'],'off',k,'calc',round(r['v'][0]),'P',r['of']['p'],round(r['v'][1]),'|',un,'|',sorted(bg)[::-1][:5] if abs(d-1)>.22 else '')
        S[r['n']]=d
    json.dump(R,open('calc.json','w'),ensure_ascii=False)
    import statistics;D=[x for x in S.values() if x];print('median ratio',round(statistics.median(D),2),'within 20%:',sum(abs(x-1)<=.2 for x in D),'of',len(D))
