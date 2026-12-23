/* Exercises, injury rules, plan templates, strength standards and foods. */
/* name | group | equipment | muscles (main first) | rep label | how-to */
const LIB=`
Back squat|Legs|bb|quads,glutes||Bar on your upper back, brace, sit down between your hips, drive up.
Front squat|Legs|bb|quads,glutes||Bar across the front of your shoulders, elbows high, stay upright.
Leg press|Legs|m|quads,glutes||Feet mid-platform. Lower until just before your hips tuck under.
Goblet squat|Legs|db|quads,glutes||Hold one dumbbell at your chest, elbows inside your knees.
Goblet box squat|Legs|db|quads,glutes||Sit back to a box at knee height or higher, pause, stand.
Bodyweight squat|Legs|bw|quads,glutes||Sit back and down, chest tall, heels heavy.
Sit to stand|Legs|bw|quads,glutes||From a chair, lean forward, stand without using your hands, lower slowly.
Deadlift|Legs|bb|hamstrings,glutes,lowback||Bar over mid-foot, flat back, push the floor away.
Romanian deadlift|Legs|bb|hamstrings,glutes||Soft knees, push your hips back until your hamstrings pull, then stand.
Dumbbell Romanian deadlift|Legs|db|hamstrings,glutes||Dumbbells slide down your thighs, flat back, hips go back.
Hip thrust|Legs|bb|glutes,hamstrings||Shoulders on a bench, chin tucked, drive through your heels.
Cable pull-through|Legs|m|glutes,hamstrings||Face away from the cable and hinge. No heavy grip or neck load.
Glute bridge|Legs|bw|glutes||Squeeze your glutes at the top, ribs down.
Single-leg glute bridge|Legs|bw|glutes|/side|One foot down, keep your hips level.
Bulgarian split squat|Legs|db|quads,glutes|/side|Back foot on a bench, drop straight down.
Walking lunge|Legs|db|quads,glutes|/side|Long calm steps, back knee nearly touches.
Step-up|Legs|db|quads,glutes|/side|Low box, drive through the top foot, lower slowly.
Leg extension|Legs|m|quads||Squeeze at the top, slow on the way down.
Lying leg curl|Legs|m|hamstrings||Hips stay down, slow on the way down.
Seated leg curl|Legs|m|hamstrings||Curl fully, let it back slowly.
Slider leg curl|Legs|bw|hamstrings||Bridge up, slide your heels out slowly on a towel, pull back in.
Seated calf raise|Legs|m|calves||Full stretch, pause at the top.
Calf raise|Legs|m|calves||Full stretch, pause at the top.
Bodyweight calf raise|Legs|bw|calves||Off a step, full stretch, pause at the top.
Hip abduction machine|Legs|m|glutes||Push out, control the way back.
Bench press|Chest|bb|chest,triceps||Shoulder blades pinched, lower to mid-chest, press.
Incline bench press|Chest|bb|chest,shoulders||Bench at 30°, lower to upper chest.
Dumbbell bench press|Chest|db|chest,triceps||Stop at chest level, elbows about 45°.
Incline dumbbell press|Chest|db|chest,shoulders||Bench at 30°, stop at chest level.
Dumbbell floor press|Chest|db|chest,triceps||Lie on the floor, palms facing. The floor limits the depth.
Machine chest press|Chest|m|chest,triceps||Set the seat so the handles start level with your chest.
Cable fly|Chest|m|chest||Slight elbow bend, hug a barrel, don't overstretch.
Push-up|Chest|bw|chest,triceps||Straight body, elbows tucked about 45°.
Incline push-up|Chest|bw|chest,triceps||Hands on a bench or counter. Higher is easier.
Dip|Chest|bw|chest,triceps||Lower until your upper arms are level, press up.
Barbell row|Back|bb|lats,traps||Hinge over, flat back, pull to your belly.
Chest-supported row|Back|m|lats,traps||Chest on the pad, pull elbows toward your hips.
Seated cable row|Back|m|lats,traps||Tall chest, neutral handle, neck relaxed.
One-arm dumbbell row|Back|db|lats|/side|Hand and knee on a bench, pull to your hip.
Band row|Back|band|lats,traps||Anchor at chest height, squeeze your shoulder blades.
Prone Y raise|Back|bw|traps,shoulders||Face down, lift your arms in a Y, thumbs up.
Superman|Back|bw|lowback,glutes||Face down, lift arms and legs a little, hold 2 seconds.
Lat pulldown|Back|m|lats,biceps||Pull to your upper chest, shoulders down.
Neutral-grip lat pulldown|Back|m|lats,biceps||Palms facing, pull to the upper chest, skip the full stretch.
Pull-up|Back|bw|lats,biceps||Start from a dead hang, chin over the bar.
Chin-up|Back|bw|lats,biceps||Palms facing you, chin over the bar.
Band pulldown|Back|band|lats||Anchor overhead, pull your elbows to your sides.
Overhead press|Shoulders|bb|shoulders,triceps||Brace, press straight up, head through at the top.
Seated dumbbell press|Shoulders|db|shoulders,triceps||Back supported, press up and slightly in.
Lateral raise|Shoulders|db|shoulders||Lead with your elbows, stop at shoulder height.
Pike push-up|Shoulders|bw|shoulders,triceps||Hips high, lower the top of your head toward the floor.
Face pull|Shoulders|m|shoulders,traps||Rope at chest height, pull toward your eyes.
Rear delt fly|Shoulders|db|shoulders,traps||Hinge over, open your arms wide, light weight.
Incline T raise|Shoulders|db|traps,shoulders||Chest on an incline bench, arms out in a T, thumbs up.
Dumbbell curl|Arms|db|biceps||Elbows still, slow on the way down.
Barbell curl|Arms|bb|biceps||Elbows still, no swinging.
Hammer curl|Arms|db|biceps,forearms||Palms facing each other.
Band curl|Arms|band|biceps||Stand on the band, elbows still.
Triceps pushdown|Arms|m|triceps||Elbows at your sides, lock out fully.
Skull crusher|Arms|bb|triceps||Lower toward your forehead, elbows in.
Overhead triceps extension|Arms|db|triceps||Elbows by your ears, full stretch.
Close-grip push-up|Arms|bw|triceps,chest||Hands under your chest, elbows brush your ribs.
Plank|Core|bw|abs|sec|Elbows under shoulders, ribs down, squeeze your glutes.
Side plank|Core|bw|obliques|sec|Straight line from head to feet. Swap sides halfway.
Dead bug|Core|bw|abs|/side|Low back pressed into the floor, move slowly.
Bird dog|Core|bw|lowback,glutes|/side|Reach long, keep your hips level.
Pallof press|Core|m|obliques,abs|/side|Resist the cable turning you, arms at chest height.
Cable crunch|Core|m|abs||Curl your ribs to your hips. Don't pull on your head.
Hanging leg raise|Core|bw|abs||Curl your hips up, no swinging.
Ab wheel|Core|bw|abs||Ribs down, go only as far as you can hold flat.
Stationary bike|Cardio|c|quads|min|Easy pace: you can talk in full sentences.
Incline treadmill walk|Cardio|c|glutes,calves|min|Brisk, hands off the rails.
Rowing machine|Cardio|c|lats,quads|min|Push with your legs first, then pull.
Brisk walk|Cardio|c|calves|min|Fast enough that you're slightly out of breath.
Chin tuck|Neck|bw|neck||Glide your head straight back, hold 3 seconds.
Neck isometric hold|Neck|bw|neck|sec|Press your palm gently against your head and don't let it move.
Upper trap stretch|Neck|bw|traps,neck|sec|Tip your ear toward your shoulder. Light pull only.
Thoracic extension on foam roller|Neck|bw|traps||Hands support your head, extend over the roller.
Band pull-apart|Shoulder|band|shoulders,traps||Light band at chest height, squeeze your shoulder blades.
Band external rotation|Shoulder|band|shoulders|/side|Elbow at your side with a small towel under it, rotate out.
Wall slide|Shoulder|bw|shoulders,traps||Forearms on a wall, slide up only as far as it's comfortable.
Pendulum swing|Shoulder|bw|shoulders|sec|Lean over, let your arm hang and make small circles.
Scapular push-up|Shoulder|bw|chest,shoulders||Straight arms, let your shoulder blades meet, then push them apart.
Wrist extensor lowering|Elbow & wrist|db|forearms|/side|Palm down, lift with your other hand, lower for 4 seconds.
Wrist flexor lowering|Elbow & wrist|db|forearms|/side|Palm up, lift with your other hand, lower for 4 seconds.
Towel squeeze|Elbow & wrist|bw|forearms|sec|Squeeze a rolled towel at a gentle, steady effort.
Cat-cow|Low back|bw|lowback,abs||On hands and knees, slowly round and arch.
Pelvic tilt|Low back|bw|abs,lowback||On your back, flatten your low back into the floor.
Press-up on elbows|Low back|bw|lowback|sec|Face down, prop on your elbows. Stop if pain moves down your leg.
Side-lying hip abduction|Hip|bw|glutes|/side|Top leg slightly behind you, toes forward.
Banded clamshell|Hip|band|glutes|/side|Feet together, open your knees without rolling back.
Hip flexor stretch|Hip|bw|quads|sec|Half kneeling, tuck your tailbone, lean forward a little.
Band side step|Hip|band|glutes|/side|Band above your knees, small steps, stay low.
Quad set|Knee|bw|quads||Leg straight, tighten your thigh, hold 5 seconds.
Straight leg raise|Knee|bw|quads|/side|Thigh tight, lift to the height of your other knee.
Wall sit|Knee|bw|quads|sec|Slide down only as deep as it's comfortable.
Heel slide|Knee|bw|hamstrings,quads|/side|On your back, slide your heel in and out.
Ankle alphabet|Ankle|bw|calves|sec|Draw letters in the air with your big toe.
Band ankle eversion|Ankle|band|calves|/side|Turn your foot outward against the band.
Single-leg balance|Ankle|bw|calves,glutes|sec|Soft knee. Stand near a wall.
Wall calf stretch|Ankle|bw|calves|sec|Back leg straight, heel down.`.trim().split('\n').map(r=>{const [n,g,e,m,rl,how]=r.split('|');return {n,g,e,m:m.split(','),rl,how}});
const PTG=['Neck','Shoulder','Elbow & wrist','Low back','Hip','Knee','Ankle'];
const EQ={bb:'Barbell',db:'Dumbbells',m:'Machine / cable',bw:'Bodyweight',band:'Band',c:'Cardio',kb:'Kettlebell',o:'Other'};
const MUS={chest:'Chest',shoulders:'Shoulders',biceps:'Biceps',triceps:'Triceps',forearms:'Forearms',abs:'Abs',obliques:'Obliques',traps:'Traps',lats:'Back',lowback:'Lower back',glutes:'Glutes',quads:'Quads',hamstrings:'Hamstrings',calves:'Calves',adductors:'Inner thigh',neck:'Neck'};

/* Which movements load a sore area. avoid = left out of plans, care = shown with a warning. */
const AREAS={neck:'Neck',shoulder:'Shoulder',elbow:'Elbow or wrist',back:'Low back',hip:'Hip',knee:'Knee',ankle:'Ankle'};
const RISK={
neck:[/back squat|barbell (full )?squat|good morning|shrug|behind the neck|neck press|neck bridge|headstand|handstand|upright row|front squat/i,/^deadlift|barbell row|bent over|cable crunch|sit-?up|standing calf|^calf raise|romanian/i],
shoulder:[/overhead|seated dumbbell press|shoulder press|military|\bdips?\b|pull-?ups?|chin-?up|hanging|upright row|snatch|jerk|behind the neck|ab wheel|handstand|pike push|arnold|pullover|clean and press|push press/i,/bench press|incline .*press|fly|skull|lateral raise|lat pulldown|^push-?ups?|barbell curl|dumbbell curl/i],
elbow:[/skull|\bdips?\b|chin-?up|close-grip|barbell curl|triceps press/i,/curl|push-?up|pull-?up|pushdown|deadlift|row/i],
back:[/^deadlift|barbell deadlift|good morning|barbell row|bent over|back squat|barbell (full )?squat|sit-?up|clean|snatch|kettlebell swing|stiff/i,/romanian|leg press|front squat|hip thrust|rowing machine|superman|overhead press|walking lunge/i],
hip:[/back squat|full squat|front squat|hanging leg|bulgarian|pistol|deep squat|sumo/i,/lunge|leg press|step-?up|rowing machine|romanian|goblet squat|hip flexor|straight leg/i],
knee:[/lunge|jump|pistol|bulgarian|full squat|hop|bound|sprint|sissy/i,/back squat|front squat|leg extension|step-?up|leg press|goblet squat|running|wall sit/i],
ankle:[/jump|hop|bound|sprint|running|skipping/i,/calf raise|lunge|treadmill|brisk walk|step-?up/i]};

const GOALS={
muscle:{t:'Build muscle',s:'Add size with steady, hard sets',sets:3,reps:10,rest:90,kcal:300},
lose:{t:'Lose fat',s:'Keep your muscle, burn more, eat a bit less',sets:3,reps:12,rest:60,kcal:-400},
strong:{t:'Get stronger',s:'Heavier weights, longer rests',sets:4,reps:5,rest:150,kcal:150},
rehab:{t:'Recover from an injury',s:'Gentle rehab first, then rebuild',sets:2,reps:12,rest:45,kcal:0},
fit:{t:'Get fit and healthy',s:'A bit of everything',sets:3,reps:10,rest:60,kcal:0}};
const EQUIP={gym:['Full gym',['bb','db','m','bw','band','c','kb','o']],db:['Dumbbells at home',['db','bw','band','c']],bw:['No equipment',['bw','band','c']]};
const LEVELS=['New to it','Some experience','Experienced'];
/* first match that suits the equipment and injuries wins; B days start further down the list */
const SLOT={
squat:['Back squat','Leg press','Goblet squat','Goblet box squat','Bodyweight squat','Sit to stand'],
hinge:['Romanian deadlift','Hip thrust','Dumbbell Romanian deadlift','Cable pull-through','Single-leg glute bridge','Glute bridge'],
heavy:['Deadlift','Hip thrust','Dumbbell Romanian deadlift','Single-leg glute bridge','Glute bridge'],
push:['Bench press','Dumbbell bench press','Machine chest press','Dumbbell floor press','Push-up','Incline push-up'],
push2:['Incline dumbbell press','Machine chest press','Dumbbell floor press','Incline push-up'],
over:['Overhead press','Seated dumbbell press','Lateral raise','Pike push-up','Wall slide'],
row:['Barbell row','Seated cable row','Chest-supported row','One-arm dumbbell row','Band row','Prone Y raise'],
row2:['Chest-supported row','One-arm dumbbell row','Band row','Prone Y raise'],
pull:['Lat pulldown','Neutral-grip lat pulldown','One-arm dumbbell row','Band pulldown'],
single:['Bulgarian split squat','Walking lunge','Step-up','Single-leg glute bridge','Side-lying hip abduction'],
ham:['Lying leg curl','Slider leg curl','Glute bridge'],ham2:['Seated leg curl','Slider leg curl','Glute bridge'],
quad:['Leg extension','Wall sit','Quad set'],
calf:['Calf raise','Seated calf raise','Bodyweight calf raise','Band ankle eversion'],
delt:['Lateral raise','Band pull-apart'],rear:['Face pull','Rear delt fly','Band pull-apart'],
bi:['Dumbbell curl','Hammer curl','Band curl'],tri:['Triceps pushdown','Overhead triceps extension','Close-grip push-up'],
core:['Plank','Dead bug'],core2:['Pallof press','Dead bug','Bird dog'],side:['Side plank','Bird dog'],
cardio:['Incline treadmill walk','Stationary bike','Brisk walk'],bike:['Stationary bike','Brisk walk']};
const DAY={
fullA:['Full body A','squat push row ham core'],fullB:['Full body B','hinge over pull single core2'],fullC:['Full body C','single push2 row2 hinge side'],
upA:['Upper A','push row over pull bi tri'],loA:['Lower A','squat hinge ham calf core'],
upB:['Upper B','push2 row2 pull delt rear tri'],loB:['Lower B','heavy single quad ham2 calf core2'],
cond:['Conditioning','cardio core2 side core'],
pushD:['Push','push over push2 delt tri'],pullD:['Pull','row pull rear bi core'],legD:['Legs','squat hinge quad ham calf'],
pushE:['Push 2','push2 push delt rear tri'],pullE:['Pull 2','pull row2 rear bi core2'],legE:['Legs 2','heavy single ham2 quad calf']};
const SPLIT={2:['fullA','fullB'],3:['fullA','fullB','fullC'],4:['upA','loA','upB','loB'],5:['upA','loA','cond','upB','loB'],6:['pushD','pullD','legD','pushE','pullE','legE']};
const DAYS={2:[1,4],3:[1,3,5],4:[1,2,4,5],5:[1,2,3,4,5],6:[1,2,3,4,5,6]};
const COLORS=['#1f4dff','#0f9d6b','#e5532d','#8a3ffc','#c98a00','#0b8fb3','#d7262e','#1f5fbf','#f2c230','#2e8b57','#7a7d82','#e07a1f'];
/* Six-week course: sets added, weight factor */
const WEEKS=[['Learn it','Easy weights, clean form',-1,.9],['Settle in','Full sets, still comfortable',0,1],['Build','Add a little weight',0,1.03],['Push','Hard but clean',0,1.05],['Peak','Your biggest week',1,1.05],['Recover','Lighter, so you come back stronger',-1,.8]];
const COURSES=[
{id:'base',t:'Strength base',s:'Big lifts, long rests',goal:'strong',days:3,eq:'gym'},
{id:'size',t:'Muscle builder',s:'Upper and lower split',goal:'muscle',days:4,eq:'gym'},
{id:'lean',t:'Lean down',s:'Full body plus cardio',goal:'lose',days:4,eq:'gym'},
{id:'back',t:'Back in motion',s:'Rehab first, then rebuild',goal:'rehab',days:3,eq:'gym'},
{id:'home',t:'Home with dumbbells',s:'No gym needed',goal:'fit',days:3,eq:'db'},
{id:'zero',t:'Zero equipment',s:'Just you and the floor',goal:'fit',days:3,eq:'bw'},
{id:'ppl',t:'Push, pull, legs',s:'Six days, high volume',goal:'muscle',days:6,eq:'gym'}];
/* starting weight as a share of bodyweight for a new male lifter, per hand for dumbbells */
const START={'Back squat':.5,'Front squat':.4,'Leg press':.8,'Goblet squat':.2,'Goblet box squat':.17,'Deadlift':.6,'Romanian deadlift':.45,'Dumbbell Romanian deadlift':.17,'Hip thrust':.6,'Cable pull-through':.25,'Bulgarian split squat':.08,'Walking lunge':.08,'Step-up':.08,'Leg extension':.3,'Lying leg curl':.28,'Seated leg curl':.3,'Seated calf raise':.35,'Calf raise':.45,'Hip abduction machine':.4,'Bench press':.4,'Incline bench press':.33,'Dumbbell bench press':.15,'Incline dumbbell press':.13,'Dumbbell floor press':.15,'Machine chest press':.35,'Cable fly':.08,'Barbell row':.35,'Chest-supported row':.35,'Seated cable row':.4,'One-arm dumbbell row':.18,'Lat pulldown':.4,'Neutral-grip lat pulldown':.38,'Overhead press':.27,'Seated dumbbell press':.1,'Lateral raise':.045,'Face pull':.14,'Rear delt fly':.04,'Incline T raise':.03,'Dumbbell curl':.08,'Barbell curl':.2,'Hammer curl':.09,'Triceps pushdown':.18,'Skull crusher':.17,'Overhead triceps extension':.1,'Pallof press':.1,'Cable crunch':.25};
/* One-rep max as a multiple of bodyweight: novice, intermediate, advanced, elite, world class. Rough guides. */
const TIERS=['Below average','Novice','Intermediate','Advanced','Elite','World class'];
const TCOL=['#8fa3c4','#5fb4e8','#1f9d8a','#1f4dff','#8a3ffc','#f0a400'];
const STD={
bench:{m:[.5,.9,1.3,1.7,2.1],f:[.3,.55,.8,1.1,1.5]},squat:{m:[.8,1.25,1.7,2.3,2.9],f:[.5,.9,1.3,1.75,2.3]},
dead:{m:[1,1.5,2.1,2.7,3.3],f:[.65,1.1,1.55,2.1,2.8]},press:{m:[.35,.55,.8,1.05,1.35],f:[.2,.35,.5,.7,.95]},
row:{m:[.5,.75,1.05,1.4,1.8],f:[.3,.45,.65,.9,1.2]},pull:{m:[.55,.8,1.1,1.45,1.8],f:[.35,.55,.75,1,1.3]},
chin:{m:[1,1.15,1.4,1.7,2],f:[.85,1,1.15,1.4,1.7]},curl:{m:[.2,.4,.6,.85,1.1],f:[.12,.22,.35,.5,.7]},
ext:{m:[.25,.45,.7,1,1.3],f:[.15,.28,.45,.65,.9]},leg:{m:[.35,.6,.9,1.25,1.6],f:[.25,.45,.65,.95,1.25]},
calf:{m:[.6,1,1.5,2.1,2.8],f:[.45,.75,1.15,1.6,2.2]}};
/* lift -> [standard, factor that converts it to that standard] */
const LIFT={'Bench press':['bench',1],'Incline bench press':['bench',1.2],'Dumbbell bench press':['bench',2.35],'Incline dumbbell press':['bench',2.7],'Dumbbell floor press':['bench',2.35],'Machine chest press':['bench',.9],
'Back squat':['squat',1],'Front squat':['squat',1.2],'Goblet squat':['squat',2],'Leg press':['squat',.55],'Deadlift':['dead',1],'Romanian deadlift':['dead',1.25],'Dumbbell Romanian deadlift':['dead',2.7],'Hip thrust':['dead',.85],
'Overhead press':['press',1],'Seated dumbbell press':['press',2.25],'Barbell row':['row',1],'Chest-supported row':['row',1],'Seated cable row':['row',.92],'One-arm dumbbell row':['row',1.9],
'Lat pulldown':['pull',1],'Neutral-grip lat pulldown':['pull',1],'Pull-up':['chin',1],'Chin-up':['chin',.97],'Barbell curl':['curl',1],'Dumbbell curl':['curl',2.2],'Hammer curl':['curl',2.05],'Triceps pushdown':['ext',1],'Skull crusher':['ext',1.1],
'Leg extension':['leg',.75],'Lying leg curl':['leg',1],'Seated leg curl':['leg',.92],'Seated calf raise':['calf',1.2],'Calf raise':['calf',1]};

const DIETS={
high:['High protein','Keeps you full and protects muscle','any'],med:['Mediterranean','Fish, olive oil, beans and plants','any'],bal:['Balanced','A bit of everything','any'],
veg:['Vegetarian','No meat or fish','veg'],vegan:['Vegan','No animal products','vegan'],df:['Dairy free','No milk, yogurt or cheese','df']};
const MENU={
high:[['Breakfast','Eggs:1.5,Oats, dry:1,Blueberries:1'],['Lunch','Chicken breast, cooked:1,Brown rice, cooked:1,Broccoli, cooked:1'],['Snack','Greek yogurt, 2%:1,Almonds:1'],['Dinner','Salmon, cooked:1,Potato, baked with skin:1,Spinach, raw:1']],
med:[['Breakfast','Greek yogurt, 2%:1,Strawberries:1,Almonds:1'],['Lunch','Lentils, cooked:1,Olive oil:1,Red bell pepper:1,Whole wheat bread:1'],['Snack','Hummus:1,Orange:1'],['Dinner','Salmon, cooked:1,Whole wheat pasta, cooked:1,Spinach, raw:1,Olive oil:1']],
bal:[['Breakfast','Oats, dry:1,Milk, 2%:1,Banana:1'],['Lunch','Tuna, canned in water:1,Whole wheat bread:1,Avocado:1'],['Snack','Apple:1,Peanut butter:1'],['Dinner','Chicken breast, cooked:1,Sweet potato, baked:1,Broccoli, cooked:1']],
veg:[['Breakfast','Eggs:1,Whole wheat bread:1,Avocado:1'],['Lunch','Black beans, cooked:1,Brown rice, cooked:1,Red bell pepper:1'],['Snack','Greek yogurt, 2%:1,Pumpkin seeds:1'],['Dinner','Tofu, firm, calcium-set:1.5,Whole wheat pasta, cooked:1,Spinach, raw:1']],
vegan:[['Breakfast','Oats, dry:1,Peanut butter:1,Blueberries:1'],['Lunch','Lentils, cooked:1,Brown rice, cooked:1,Red bell pepper:1'],['Snack','Hummus:1,Pumpkin seeds:1,Orange:1'],['Dinner','Tofu, firm, calcium-set:2,Sweet potato, baked:1,Broccoli, cooked:1']],
df:[['Breakfast','Eggs:1.5,Oats, dry:1,Banana:1'],['Lunch','Chicken breast, cooked:1,White rice, cooked:1,Avocado:1'],['Snack','Almonds:1,Orange:1'],['Dinner','Sirloin steak, lean, cooked:1,Potato, baked with skin:1,Spinach, raw:1']]};
const MEAT=/chicken|beef|steak|salmon|tuna|sardine/i,DAIRY=/yogurt|milk|cheese|whey/i,EGG=/egg/i;

/* foods: name, serving, then NKEYS per serving (approx. USDA) */
const NKEYS=['kcal','p','c','f','fib','ca','fe','mg','k','zn','b12','vc','vd','na'];
const FOODS=[
['Eggs','2 large',143,12.6,0.7,9.5,0,56,1.8,12,138,1.3,0.9,0,82,142],
['Egg whites','1 cup',126,26,1.8,0.4,0,17,0.2,27,396,0.1,0.2,0,0,403],
['Chicken breast, cooked','6 oz',280,53,0,6,0,26,1.8,49,435,1.7,0.6,0,9,126],
['Salmon, cooked','6 oz',350,37.5,0,21,0,26,0.6,51,653,0.7,4.8,0,894,104],
['Ground beef 90% lean, cooked','6 oz',369,44,0,20,0,20,4.9,39,630,10.7,4.2,0,7,129],
['Sirloin steak, lean, cooked','6 oz',306,51,0,11,0,34,3.4,49,600,9.4,2.6,0,0,100],
['Tuna, canned in water','1 can drained',139,30.6,0,1,0,13,1.8,32,284,0.9,3,0,56,400],
['Sardines in oil','1 can drained',191,22.6,0,10.5,0,351,2.7,36,365,1.2,8.2,0,177,282],
['Greek yogurt, 2%','1 cup',166,23,9,4.5,0,260,0.2,25,320,1.2,1.7,0,0,80],
['Cottage cheese, 2%','1 cup',183,24,11,5,0,251,0.3,20,282,1.1,1.1,0,0,696],
['Milk, whole','1 cup',149,7.7,11.7,7.9,0,276,0.1,24,322,0.9,1.1,0,124,105],
['Milk, 2%','1 cup',122,8.1,11.7,4.8,0,293,0.1,27,342,1.2,1.3,0,120,115],
['Cheddar cheese','1 oz',115,6.5,0.4,9.5,0,201,0.1,8,21,1,0.3,0,7,180],
['Whey protein (check your label)','1 scoop',120,24,3,1.5,0,120,0.3,20,150,0.6,0.5,0,0,50],
['Tofu, firm, calcium-set','½ cup',181,21.8,3.5,11,2.9,861,3.4,73,299,2,0,0,0,18],
['Black beans, cooked','1 cup',227,15.2,40.8,0.9,15,46,3.6,120,611,1.9,0,0,0,2],
['Lentils, cooked','1 cup',230,17.9,39.9,0.8,15.6,38,6.6,71,731,2.5,0,3,0,4],
['Hummus','¼ cup',102,4.9,8.9,6,3.7,24,1.5,44,141,1.1,0,0,0,236],
['Oats, dry','½ cup',152,5.3,27,2.6,4,21,1.7,55,145,1.5,0,0,0,1],
['White rice, cooked','1 cup',205,4.3,44.5,0.4,0.6,16,1.9,19,55,0.8,0,0,0,2],
['Brown rice, cooked','1 cup',218,4.5,45.8,1.6,3.5,20,0.8,86,154,1.2,0,0,0,2],
['Whole wheat pasta, cooked','1 cup',174,7.5,37,0.8,6,21,1.5,42,62,1.1,0,0,0,4],
['Whole wheat bread','2 slices',160,8,28,2.2,4,100,1.6,50,160,1.2,0,0,0,290],
['Bagel, plain','1 medium',277,11,55,1.4,2.4,20,3.6,25,101,0.9,0,0,0,450],
['Potato, baked with skin','1 medium',161,4.3,36.6,0.2,3.8,26,1.9,48,926,0.6,0,16.6,0,17],
['Sweet potato, baked','1 medium',103,2.3,23.6,0.2,3.8,43,0.8,31,542,0.4,0,22,0,41],
['Banana','1 medium',105,1.3,27,0.4,3.1,6,0.3,32,422,0.2,0,10.3,0,1],
['Apple','1 medium',95,0.5,25,0.3,4.4,11,0.2,9,195,0.1,0,8.4,0,2],
['Orange','1 medium',62,1.2,15.4,0.2,3.1,52,0.1,13,237,0.1,0,70,0,0],
['Blueberries','1 cup',84,1.1,21,0.5,3.6,9,0.4,9,114,0.2,0,14.4,0,1],
['Strawberries','1 cup',49,1,11.7,0.5,3,24,0.6,20,233,0.2,0,89,0,2],
['Raisins','¼ cup',120,1.2,32,0.2,1.5,20,0.7,13,300,0.1,0,1,0,4],
['Spinach, raw','2 cups',14,1.7,2.2,0.2,1.3,59,1.6,47,335,0.3,0,17,0,47],
['Broccoli, cooked','1 cup',55,3.7,11.2,0.6,5.1,62,1,33,457,0.7,0,101,0,64],
['Red bell pepper','1 medium',31,1.2,7.2,0.4,2.5,8,0.5,14,251,0.3,0,152,0,5],
['Avocado','½ fruit',120,1.5,6.4,11,5,9,0.4,22,364,0.5,0,7.5,0,5],
['Peanut butter','2 tbsp',190,7,7,16,2,17,0.6,54,190,0.9,0,0,0,140],
['Almonds','1 oz',164,6,6.1,14.2,3.5,76,1,76,208,0.9,0,0,0,0],
['Pumpkin seeds','1 oz',163,8.5,4.2,13.9,1.8,15,2.3,156,223,2.2,0,0,0,5],
['Olive oil','1 tbsp',119,0,0,13.5,0,0,0.1,0,0,0,0,0,0,0]];
const MICRO=[['fib','Fiber','g'],['ca','Calcium','mg'],['fe','Iron','mg'],['mg','Magnesium','mg'],['k','Potassium','mg'],['zn','Zinc','mg'],['b12','Vitamin B12','µg'],['vc','Vitamin C','mg'],['vd','Vitamin D','IU'],['na','Sodium (limit)','mg']];
