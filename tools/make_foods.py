#!/usr/bin/env python3
"""Builds nutri.js (every nutrient for the app's own foods, per 100 g) and usda.js
(searchable food table) from the USDA National Nutrient Database SR28, public domain.
Usage: npm pack fda-nutrient-database, unpack it, then
  python3 -I tools/make_foods.py path/to/package/data"""
import sys,json,os,re
D=sys.argv[1];OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
rd=lambda f:[[c.strip('~') for c in l.rstrip('\r\n').split('^')] for l in open(os.path.join(D,f),encoding='latin-1') if l.strip()]
des={r[0]:r for r in rd('FOOD_DES.txt')};ab={r[0].zfill(5):r for r in rd('ABBREV.txt')}
C='ndb desc water kcal p f ash c fib sug ca fe mg ph k na zn cu mn se vc b1 b2 b3 b5 b6 ft fa ff fol cho b12 vaiu va ret ac bc bx ly lz ve vdu vd vk sat mono poly chol g1 d1 g2 d2 ref'.split()
KEYS='kcal p c f fib ca fe mg k zn b12 vc vd na b1 b2 b3 b5 b6 fol cho va ve vk ph cu mn se sug sat'.split()
IX=[C.index(k) for k in KEYS]
def row(i):
    r=ab[i];o=[]
    for j in IX:
        try:o.append(float(r[j]))
        except (ValueError,IndexError):o.append(0.0)
    if i=='15047':o[KEYS.index('vd')]=float(ab['15046'][C.index('vd')])   # cooked mackerel has no vitamin D figure: use raw
    return o
g=lambda x:float('%.3g'%x) if x else 0
sh=lambda x:('%g'%g(x)).replace('0.','.',1) if 0<x<1 else '%g'%g(x)
# app food -> USDA number, or a mix as number*share
M='''Eggs|01123
Egg whites|01124
Chicken breast, cooked|05064
Salmon, cooked|15237
Ground beef 90% lean, cooked|23564
Sirloin steak, lean, cooked|23588
Tuna, canned in water|15121
Sardines in oil|15088
Greek yogurt, 2%|01287
Cottage cheese, 2%|01015
Milk, whole|01077
Milk, 2%|01079
Cheddar cheese|01009
Whey protein (check your label)|14058
Tofu, firm, calcium-set|16426
Black beans, cooked|16015
Lentils, cooked|16070
Hummus|16158
Oats, dry|08120
White rice, cooked|20045
Brown rice, cooked|20037
Whole wheat pasta, cooked|20125
Whole wheat bread|18075
Bagel, plain|18406
Potato, baked with skin|11674
Sweet potato, baked|11508
Banana|09040
Apple|09003
Orange|09200
Blueberries|09050
Strawberries|09316
Raisins|09298
Spinach, raw|11457
Broccoli, cooked|11091
Red bell pepper|11821
Avocado|09037
Peanut butter|16398
Almonds|12061
Pumpkin seeds|12014
Olive oil|04053
Pizza|21299
Hamburger|21108
French fries|21138
Hot dog|21118
Sandwich|21155
Grilled cheese sandwich|18075*.55 01009*.4 01145*.05
Burrito|18364*.3 16015*.25 23564*.2 20045*.2 01009*.05
Tacos|21486
Quesadilla|36052
Nachos|21080
Caesar salad|11251*.75 43015*.15 01032*.05 18075*.05
Green salad|11251*.6 11529*.2 11205*.15 04053*.05
Greek salad|11529*.35 11205*.3 01019*.15 11251*.15 04053*.05
Pasta with tomato sauce|20121*.55 11549*.42 04053*.03
Pasta with creamy sauce|20121*.65 01053*.15 01032*.06 01123*.1 10862*.04
Lasagna|36041
Mac and cheese|36040
Fried rice|36602
Noodle stir-fry|36625
Pad thai|20134*.6 15151*.12 01123*.1 16426*.1 11043*.08
Ramen|20134*.25 01123*.06 10089*.06 11090*.03
Pho|20134*.2 23588*.07 11043*.04
Soup|06468
Curry|05064*.35 12118*.2 11529*.2 11282*.1
Sushi|20045*.65 15237*.2 11205*.08 11037*.05
Dumplings|22953
Spring rolls|22955
Fried chicken|21469
Chicken wings|21472
Fried fish|36033
Grilled shrimp|15151
Pork chop|10212
Ribs|10089
Bacon|10862
Sausage|07089
Omelette|01130
Pancakes|18293
Waffles|18367
French toast|18269
Breakfast cereal|08352*.15 01079*.85
Donut|18255
Croissant|18239
Muffin|18274
Cake|18141
Chocolate cake|18096
Cheesecake|18147
Ice cream|19095
Cookies|18159
Chocolate|19120
Potato chips|19411
Mashed potatoes|11934
Corn|11168
Green beans|11053
Carrots|11124
Tomatoes|11529
Cucumber|11205
Asparagus|11012
Mushrooms|11260
Grapes|09132
Watermelon|09326
Pineapple|09266
Mango|09176
Granola|08037
Smoothie|09040*.25 09316*.25 01079*.5
Falafel|16138
Coffee with milk|14209*.85 01079*.15
Orange juice|09206
Soda|14147'''
# more nutrient-rich foods: name|serving|grams|USDA number
P='''Beef liver, cooked|3 oz|85|13327
Oysters, cooked|3 oz|85|15169
Clams, cooked|3 oz|85|15160
Mussels, cooked|3 oz|85|15165
Crab, cooked|3 oz|85|15137
Rainbow trout, cooked|5 oz|142|15241
Mackerel, cooked|3 oz|88|15047
Sockeye salmon, cooked|5 oz|142|15086
Herring, cooked|3 oz|85|15040
Yellowfin tuna, cooked|5 oz|142|15221
Halibut, cooked|5 oz|142|15037
Cod, cooked|5 oz|142|15016
Tilapia, cooked|5 oz|142|15262
Turkey breast, roasted|5 oz|142|05220
Pork tenderloin, roasted|5 oz|142|10061
Lamb leg, lean, roasted|5 oz|142|17018
Chicken thigh, roasted|1 thigh|116|05098
Kale, raw|2 cups|42|11233
Kale, cooked|1 cup|130|11234
Collard greens, cooked|1 cup|190|11162
Swiss chard, cooked|1 cup|175|11148
Spinach, cooked|1 cup|180|11458
Brussels sprouts, cooked|1 cup|156|11099
Cabbage, raw|1 cup|89|11109
Cauliflower, raw|1 cup|107|11135
Romaine lettuce|2 cups|94|11251
Butternut squash, baked|1 cup|205|11486
Pumpkin, canned|1 cup|245|11424
Green peas, cooked|1 cup|160|11305
Edamame|1 cup|155|11212
Beets, cooked|½ cup|85|11081
Artichoke, cooked|1 medium|120|11008
Okra, cooked|1 cup|160|11279
Onion, raw|½ cup|80|11282
Parsley, fresh|¼ cup|15|11297
Shiitake mushrooms, cooked|1 cup|145|11269
Portobello, UV-treated, grilled|1 cup|121|11939
Tomato paste|¼ cup|66|11546
Chickpeas, cooked|1 cup|164|16057
Kidney beans, cooked|1 cup|177|16033
Pinto beans, cooked|1 cup|171|16043
White beans, cooked|1 cup|179|16050
Lima beans, cooked|1 cup|188|16072
Soybeans, cooked|1 cup|172|16109
Tempeh|3 oz|85|16114
Quinoa, cooked|1 cup|185|20137
Bulgur, cooked|1 cup|182|20013
Barley, cooked|1 cup|157|20006
Wheat germ|2 tbsp|14|20078
Sunflower seeds|1 oz|28|12037
Chia seeds|1 oz|28|12006
Flaxseed|2 tbsp|20|12220
Hemp seeds|3 tbsp|30|12012
Sesame seeds|1 oz|28|12024
Walnuts|1 oz|28|12155
Cashews|1 oz|28|12087
Pistachios|1 oz|28|12151
Brazil nut|1 nut|5|12078
Pecans|1 oz|28|12142
Hazelnuts|1 oz|28|12120
Peanuts|1 oz|28|16390
Kiwi|2 fruits|138|09148
Papaya|1 cup|145|09226
Cantaloupe|1 cup|160|09181
Guava|1 fruit|55|09139
Grapefruit|½ fruit|123|09112
Raspberries|1 cup|123|09302
Blackberries|1 cup|144|09042
Dried apricots|¼ cup|33|09032
Prunes|¼ cup|44|09291
Dates|2 dates|48|09421
Pomegranate seeds|½ cup|87|09286
Swiss cheese|1 oz|28|01040
Parmesan cheese|1 oz|28|01033
Mozzarella cheese, part skim|1 oz|28|01028
Ricotta cheese, part skim|½ cup|124|01037
Yogurt, plain, nonfat|1 cup|245|01118
Soy drink, fortified|1 cup|243|16139
Orange juice, fortified|1 cup|249|09210
Cod liver oil|1 tsp|4.5|04589
Dark chocolate, 70-85%|1 oz|28|19904'''
N={}
for l in M.split('\n'):
    n,q=l.split('|');v=[0]*len(KEYS)
    for t in q.split():
        i,_,s=t.partition('*')
        assert i in ab,(n,i)
        if '-v' in sys.argv and '*' in t or '-v' in sys.argv and n in('Sandwich','French toast','Chocolate cake','Cookies','Soda'):print(n,'<-',des[i][2][:60],s)
        for k,x in enumerate(row(i)):v[k]+=x*float(s or 1)
    N[n]=v
open(OUT+'/nutri.js','w').write('/* USDA National Nutrient Database SR28 (public domain), per 100 g. Made by tools/make_foods.py */\nconst NUT={'+',\n'.join(json.dumps(n,ensure_ascii=False)+':['+','.join(sh(x) for x in v)+']' for n,v in N.items())+'};\nconst POOL=[\n'+',\n'.join(json.dumps([a,b,float(c)],ensure_ascii=False)[:-1]+',['+','.join(sh(x) for x in row(d))+']]' for a,b,c,d in (l.split('|') for l in P.split('\n')))+'];\n')
SKIP={'0300','3500'};L=[]
for i,r in des.items():
    if i not in ab or r[1] in SKIP:continue
    n=r[2];v=row(i)
    if sum(1 for x in v[14:28] if x)<4 and r[1] not in('0400','1400','1900'):continue   # no vitamin data at all
    a=ab[i];gw,gd=a[C.index('g1')],a[C.index('d1')]
    n=n.replace('|','/');gd=gd.replace('|','/')
    try:gw=float(gw)
    except ValueError:gw=100;gd=''
    L.append(n+'|'+('%g'%gw)+'|'+gd+'|'+','.join(sh(x) if x else '' for x in v))
open(OUT+'/usda.js','w',encoding='utf-8').write('/* USDA National Nutrient Database SR28 (public domain): name|grams|serving|values per 100 g in NKEYS order */\nwindow.USDA='+json.dumps('\n'.join(L),ensure_ascii=False)+';\n')
print(len(N),'foods',len(L),'searchable')
