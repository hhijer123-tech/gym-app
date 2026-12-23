/* Exercises, injury rules, plan templates, strength standards and foods. */
/* name | group | equipment | muscles (main first) | rep label | how-to */
const LIB=`
Back squat|Legs|bb|quads,glutes,adductors||Bar on your upper back, brace, sit down between your hips, drive up.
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
Copenhagen plank|Legs|bw|adductors,obliques|sec|Side plank with your top leg on a bench. Bend that knee to make it easier.
Ball squeeze|Hip|bw|adductors||On your back, knees bent, squeeze a ball or pillow between your knees for 5 seconds.
Adductor machine|Legs|m|adductors||Start narrow, squeeze in, open slowly.
Side lunge|Legs|bw|adductors,quads|/side|Step wide, sit into one hip, keep the other leg straight.
Tibialis raise|Legs|bw|tibialis||Lean your back on a wall, heels forward, pull your toes up.
Bent-knee calf raise|Legs|bw|calves||Knees bent the whole time, rise onto your toes.
Standing knee raise|Hip|band|hipflex|/side|Band around your foot, lift your knee to hip height, lower slowly.
Push-up plus|Shoulder|bw|chest,shoulders||At the top of a push-up, push the floor away a bit more.
Shrug|Back|db|traps||Lift straight up toward your ears, pause, lower slowly.
Reverse curl|Arms|db|forearms,biceps||Palms down, elbows still.
Kettlebell and band curl|Arms|kb|biceps||Stand on the band and hold it with the kettlebell. Slow on the way down.
Band reverse fly|Shoulders|band|shoulders,traps||Arms nearly straight, open wide at chest height, squeeze your shoulder blades.
Kettlebell side bend|Core|kb|obliques|/side|Weight in one hand, bend toward it, stand tall again.
Single-arm farmer's walk|Core|kb|obliques,forearms,traps|m|Walk tall and don't lean. 30 to 40 metres, then swap hands.
Banded glute kickback|Legs|band|glutes|/side|Band around your ankle, push your heel straight back, ribs down.
Banded hip abduction|Legs|band|glutes|/side|Stand tall, move your leg out to the side, no leaning.
Single-arm band fly|Chest|band|chest|/side|Band anchored to the side, sweep your arm across your chest.
Pallof press circles|Core|band|obliques,abs|/side|Hold the band out front and draw slow circles. Don't let it twist you.
Single-arm band row|Back|band|lats,traps|/side|Pull to your ribs without turning your body.
Rotational band punch|Core|band|obliques,chest|/side|Turn from your back foot and punch forward.
Half-kneeling kettlebell press|Shoulders|kb|shoulders,triceps|/side|One knee down, squeeze that glute, press straight up.
Kettlebell woodchopper|Core|kb|obliques,shoulders|/side|Swing diagonally from hip to opposite shoulder, turning your feet.
Push-up to mountain climber|Chest|bw|chest,abs||One push-up, then drive each knee in. Keep your hips low.
Kettlebell V-up|Core|kb|abs,hipflex||Hold a light kettlebell and fold up, hands to feet.
Back hyperextension|Back|bw|lowback,glutes||Hinge at your hips and rise to a straight line, no higher.
Back extension with rotation|Back|bw|lowback,obliques|/side|Rise to a straight line, then turn gently to one side.
Dead bug with punch|Core|bw|abs|/side|Opposite arm and leg, punch up as your leg reaches out.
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
Wall calf stretch|Ankle|bw|calves|sec|Back leg straight, heel down.
Thumbs-up arm raise|Shoulder|db|shoulders|/side|Very light weight. Lift slightly in front of you, thumb up, to shoulder height only.
Side-lying external rotation|Shoulder|db|shoulders|/side|Lie on your good side, elbow tucked on a towel, lift your hand toward the ceiling.
Band internal rotation|Shoulder|band|shoulders|/side|Elbow at your side, pull the band across your belly.
Neck side press|Neck|bw|neck|sec|Hand on the side of your head. Press gently and don't let it move.
Forearm rotation|Elbow & wrist|db|forearms|/side|Hold one end of a light dumbbell, elbow at your side. Turn palm up, then palm down, slowly.
Terminal knee extension|Knee|band|quads|/side|Band behind your knee, pull your knee straight and squeeze your thigh.
Band ankle inversion|Ankle|band|calves|/side|Turn the sole of your foot inward against the band.
Towel scrunch|Ankle|bw|calves|sec|Bare foot on a towel. Pull it toward you with your toes.`.trim().split('\n').map(r=>{const [n,g,e,m,rl,how]=r.split('|');return {n,g,e,m:m.split(','),rl,how}});
const PTG=['Neck','Shoulder','Elbow & wrist','Low back','Hip','Knee','Ankle'];
const EQ={bb:'Barbell',db:'Dumbbells',m:'Machine / cable',bw:'Bodyweight',band:'Band',c:'Cardio',kb:'Kettlebell',o:'Other'};
const MUS={chest:'Chest',shoulders:'Shoulders',biceps:'Biceps',triceps:'Triceps',forearms:'Forearms',abs:'Abs',obliques:'Obliques',traps:'Traps',lats:'Back',lowback:'Lower back',glutes:'Glutes',quads:'Quads',hamstrings:'Hamstrings',calves:'Calves',adductors:'Groin',neck:'Neck'};

MUS.tibialis='Shins';MUS.hipflex='Hip flexors';
/* every muscle on the 3D body: name | anatomical name | parent group | view | what it does | exercises, best first */
const PARTS=Object.fromEntries(`
uchest|Upper chest|Pectoralis major, clavicular head|chest|f|Lifts your arms forward and up.|Incline dumbbell press,Incline bench press,Incline push-up
chest|Chest|Pectoralis major|chest|f|Pushes things away and brings your arms together.|Bench press,Dumbbell bench press,Machine chest press,Push-up
fdelt|Front shoulder|Anterior deltoid|shoulders|f|Raises your arm in front of you.|Overhead press,Seated dumbbell press,Pike push-up,Machine chest press
sdelt|Side shoulder|Lateral deltoid|shoulders|f|Raises your arm out to the side. Makes you look wider.|Lateral raise,Seated dumbbell press,Overhead press
rdelt|Rear shoulder|Posterior deltoid|shoulders|b|Pulls your arm back and helps your posture.|Face pull,Rear delt fly,Band pull-apart
biceps|Biceps|Biceps brachii|biceps|f|Bends your elbow and turns your palm up.|Dumbbell curl,Barbell curl,Chin-up,Band curl
brach|Outer arm|Brachialis|biceps|f|Bends your elbow and makes your arm look thicker.|Hammer curl,Reverse curl
triceps|Triceps|Triceps brachii|triceps|b|Straightens your elbow. It's most of your upper arm.|Triceps pushdown,Overhead triceps extension,Close-grip push-up,Skull crusher
fflex|Inner forearm|Wrist flexors|forearms|f|Grips and bends your wrist.|Wrist flexor lowering,Towel squeeze,Hammer curl
fext|Outer forearm|Wrist extensors|forearms|b|Bends your wrist back. Often sore in tennis elbow.|Wrist extensor lowering,Reverse curl
uabs|Upper abs|Rectus abdominis, upper|abs|f|Curls your ribs toward your hips.|Cable crunch,Dead bug,Plank
labs|Lower abs|Rectus abdominis, lower|abs|f|Tilts your pelvis and keeps your low back steady.|Hanging leg raise,Dead bug,Pelvic tilt,Plank
obliques|Obliques|External and internal obliques|obliques|f|Twists your trunk, and stops it twisting.|Pallof press,Side plank
serratus|Serratus|Serratus anterior|serratus|f|Holds your shoulder blade against your ribs when you reach.|Push-up plus,Scapular push-up,Wall slide
utraps|Upper traps|Upper trapezius|traps|b|Shrugs your shoulders and supports your neck.|Shrug,Face pull,Upper trap stretch
mtraps|Mid back|Middle trapezius and rhomboids|traps|b|Squeezes your shoulder blades together.|Chest-supported row,Seated cable row,Incline T raise,Band pull-apart
ltraps|Lower traps|Lower trapezius|traps|b|Pulls your shoulder blades down. Key for healthy shoulders.|Prone Y raise,Wall slide,Face pull
cuff|Rotator cuff|Infraspinatus and teres minor|cuff|b|Keeps your arm centred in its socket.|Band external rotation,Face pull
lats|Lats|Latissimus dorsi|lats|b|Pulls your arms down and back. Gives your back its width.|Lat pulldown,Neutral-grip lat pulldown,Pull-up,One-arm dumbbell row,Band pulldown
lowback|Lower back|Erector spinae|lowback|b|Keeps your spine straight when you lift.|Bird dog,Superman,Romanian deadlift
glutes|Glutes|Gluteus maximus|glutes|b|Drives your hips forward to stand, climb and sprint.|Hip thrust,Glute bridge,Cable pull-through,Single-leg glute bridge
gmed|Side glute|Gluteus medius|glutes|b|Keeps your hips level when you're on one leg.|Side-lying hip abduction,Banded clamshell,Band side step,Hip abduction machine
hipflex|Hip flexor|Iliopsoas|hipflex|f|Lifts your knee toward your chest.|Standing knee raise,Hip flexor stretch
tfl|Outer hip|Tensor fasciae latae|hipside|f|Moves your leg out and steadies your knee.|Band side step,Side-lying hip abduction
rectus|Front thigh|Rectus femoris|quads|f|Straightens your knee and helps lift your hip.|Leg extension,Back squat,Goblet squat,Bodyweight squat
vlat|Outer thigh|Vastus lateralis|quads|f|Straightens your knee with a lot of force.|Leg press,Back squat,Walking lunge,Wall sit
vmed|Inner thigh, above the knee|Vastus medialis|quads|f|Straightens your knee and guides your kneecap.|Leg extension,Step-up,Quad set,Wall sit
adductors|Groin|Adductors|adductors|f|Pulls your legs together and steadies your hips.|Ball squeeze,Adductor machine,Copenhagen plank,Side lunge
hamin|Inner hamstring|Semitendinosus and semimembranosus|hamstrings|b|Bends your knee and pulls your hip back.|Romanian deadlift,Lying leg curl,Slider leg curl,Dumbbell Romanian deadlift
hamout|Outer hamstring|Biceps femoris|hamstrings|b|Bends your knee and powers sprinting.|Seated leg curl,Romanian deadlift,Slider leg curl,Dumbbell Romanian deadlift
calves|Calf|Gastrocnemius|calves|b|Pushes you onto your toes with a straight knee.|Calf raise,Bodyweight calf raise
soleus|Lower calf|Soleus|calves|b|Pushes you onto your toes with a bent knee.|Seated calf raise,Bent-knee calf raise
tibialis|Shin|Tibialis anterior|tibialis|f|Pulls your toes up. Helps prevent shin splints.|Tibialis raise
peroneal|Outer lower leg|Peroneals|ankleout|f|Steadies your ankle so it doesn't roll.|Band ankle eversion,Single-leg balance
neck|Neck|Sternocleidomastoid and deep neck flexors|neck|f|Turns, bends and steadies your head.|Chin tuck,Neck isometric hold`.trim().split('\n').map(r=>{const [k,n,a,g,v,d,x]=r.split('|');return [k,{n,a,g,v,d,x:x.split(',')}]}));
const partOf=m=>PARTS[m]?PARTS[m].g:m;

/* Which movements load a sore area. avoid = left out of plans, care = shown with a warning. */
const AREAS={neck:'Neck',shoulder:'Shoulder',elbow:'Elbow or wrist',back:'Low back',hip:'Hip',knee:'Knee',ankle:'Ankle'};
const RISK={
neck:[/half-kneeling|back squat|barbell (full )?squat|good morning|shrug|behind the neck|neck press|neck bridge|headstand|handstand|upright row|front squat/i,/farmer|v-up|^deadlift|barbell row|bent over|cable crunch|sit-?up|standing calf|^calf raise|romanian/i],
shoulder:[/overhead|seated dumbbell press|shoulder press|military|\bdips?\b|pull-?ups?|chin-?up|hanging|upright row|snatch|jerk|behind the neck|half-kneeling|woodchop|ab wheel|handstand|pike push|arnold|pullover|clean and press|push press/i,/punch|mountain climber|bench press|incline .*press|fly|skull|lateral raise|lat pulldown|^push-?ups?|barbell curl|dumbbell curl/i],
elbow:[/skull|\bdips?\b|chin-?up|close-grip|barbell curl|triceps press/i,/curl|push-?up|pull-?up|pushdown|deadlift|row/i],
back:[/v-up|extension with rotation|^deadlift|barbell deadlift|good morning|barbell row|bent over|back squat|barbell (full )?squat|sit-?up|clean|snatch|kettlebell swing|stiff/i,/side bend|woodchop|hyperextension|farmer|romanian|leg press|front squat|hip thrust|rowing machine|superman|overhead press|walking lunge/i],
hip:[/v-up|jackkni|back squat|full squat|front squat|hanging leg|bulgarian|pistol|deep squat|sumo/i,/lunge|leg press|step-?up|rowing machine|romanian|goblet squat|hip flexor|straight leg/i],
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
/* ready-made workouts: exercise:reps:weight in lb */
const WORKOUTS=[{id:'hero',t:'Superhero circuit',s:'17 moves with bands and kettlebells',c:'#a8326e',rest:15,note:'One round, moving straight from one exercise to the next. Rest a few minutes and go again if you feel good.',ex:"Kettlebell and band curl:10:20,Band reverse fly:10,Kettlebell side bend:10:25,Single-arm farmer's walk:35:35,Banded glute kickback:12,Banded hip abduction:12,Single-arm band fly:10,Pallof press circles:6,Single-arm band row:10,Rotational band punch:10,Half-kneeling kettlebell press:10:20,Kettlebell woodchopper:10:15,Push-up to mountain climber:20,Kettlebell V-up:10:10,Back hyperextension:12,Back extension with rotation:8,Dead bug with punch:10"}];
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
const MEAT=/chicken|beef|steak|salmon|tuna|sardine|turkey|pork|lamb|trout|mackerel|herring|halibut|^cod|tilapia|oyster|clam|mussel|crab|shrimp|bacon|sausage|ribs|fish/i,DAIRY=/yogurt|milk|cheese|whey/i,EGG=/egg/i;

/* foods: name, serving, then NKEYS per serving (approx. USDA) */
const NKEYS=['kcal','p','c','f','fib','ca','fe','mg','k','zn','b12','vc','vd','na','b1','b2','b3','b5','b6','fol','cho','va','ve','vk','ph','cu','mn','se','sug','sat'];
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
/* key, name, unit, group (v vitamin, m mineral, o other), what it does */
const MICRO=`va|Vitamin A|µg|v|Helps you see in low light, and keeps your skin and immune system working.
b1|B1 (thiamine)|mg|v|Helps turn carbs into energy your muscles and nerves can use.
b2|B2 (riboflavin)|mg|v|Helps release energy from food and keeps skin and eyes healthy.
b3|B3 (niacin)|mg|v|Helps turn food into energy and supports your nerves and skin.
b5|B5 (pantothenic acid)|mg|v|Helps your body make and break down fats and release energy.
b6|B6 (pyridoxine)|mg|v|Helps you use protein and make brain chemicals such as serotonin.
b12|Vitamin B12|µg|v|Needed for red blood cells and healthy nerves. Found almost only in animal foods, so vegans usually need fortified food or a supplement.
fol|Folate|µg|v|Needed to make new cells. It matters most before and during early pregnancy.
cho|Choline|mg|v|Used for memory, muscle control and moving fat out of the liver.
vc|Vitamin C|mg|v|Helps build collagen for tendons and skin, and helps you absorb iron from plants.
vd|Vitamin D|IU|v|Helps you absorb calcium and keeps bones and muscles strong. Sunlight makes it too, so food isn't your only source.
ve|Vitamin E|mg|v|Protects your cells from damage.
vk|Vitamin K|µg|v|Needed for blood to clot and for strong bones. If you take warfarin, keep your intake steady and ask your doctor before changing it.
ca|Calcium|mg|m|Builds bones and teeth and helps muscles contract.
fe|Iron|mg|m|Carries oxygen in your blood. Low iron can leave you tired and short of breath.
mg|Magnesium|mg|m|Helps muscles relax and supports sleep, nerves and energy.
ph|Phosphorus|mg|m|Works with calcium in your bones, and is part of how cells store energy.
k|Potassium|mg|m|Balances sodium, supports healthy blood pressure and helps muscles contract. If you have kidney disease, ask your doctor how much is right.
zn|Zinc|mg|m|Helps with healing, immunity and building protein.
cu|Copper|mg|m|Helps you use iron and build connective tissue.
mn|Manganese|mg|m|Helps with bone, cartilage and using carbs.
se|Selenium|µg|m|Supports your thyroid and protects cells.
fib|Fiber|g|o|Feeds your gut, keeps you regular and helps you feel full.
na|Sodium|mg|x|This one is a limit. Most of it comes from packaged and restaurant food.
sug|Total sugar|g|i|Includes the natural sugar in fruit and milk, so there's no set target. It's added sugar that's worth keeping low.
sat|Saturated fat|g|x|This one is a limit: about a tenth of your calories. It's mostly in butter, cheese, fatty meat and pastries.`.split('\n').map(r=>r.split('|'));
/* key|benefits|signs you may be low|caution */
const BENEFIT=Object.fromEntries(`va|Keeps your night vision working;Strengthens the lining of your lungs and gut, your first defense against infection;Helps skin and other cells grow and repair|Trouble seeing in dim light, dry eyes|Liver is so rich in vitamin A that once a week is plenty. If you're pregnant, avoid liver and high-dose vitamin A. Too much can harm a baby.
b1|Turns the carbs you eat into energy;Keeps your nerves and heart muscle working|Tiredness, irritability, weak muscles
b2|Helps release energy from food;Works with other B vitamins to make red blood cells;Keeps skin, lips and eyes healthy|Cracks at the corners of your mouth, sore throat
b3|Turns food into usable energy;Helps repair DNA;Keeps skin and nerves healthy|Rough skin, tiredness, headaches
b5|Releases energy from fat and carbs;Helps make hormones and cholesterol your body needs|Running low is very rare
b6|Helps you use the protein you eat to build muscle;Makes brain chemicals that affect mood and sleep;Helps make hemoglobin, which carries oxygen|Cracked lips, low mood, anemia
b12|Makes healthy red blood cells;Protects the coating around your nerves;Needed to make DNA|Tiredness, numb or tingling hands and feet, memory trouble
fol|Makes new cells and DNA;Lowers the risk of serious birth defects when taken before and early in pregnancy;Prevents one type of anemia|Tiredness, mouth sores|If you could become pregnant, 400 µg of folic acid a day from a supplement or fortified food is recommended.
cho|Makes the brain chemical used for memory and muscle control;Moves fat out of your liver;Supports a baby's brain in pregnancy|Muscle or liver problems, though this is uncommon
vc|Builds collagen for tendons, skin and healing wounds;Helps you absorb iron from plants;Protects cells and supports your immune system|Bleeding gums, slow healing, easy bruising
vd|Helps you absorb calcium for strong bones;Supports muscle strength;Helps your immune system work|Bone or muscle aches and weakness. A blood test can check it.
ve|Protects your cells from damage;Supports your immune system;Helps keep blood vessels open|Running low is rare, and mostly affects people who can't absorb fat well
vk|Lets your blood clot when you're cut;Helps put calcium into your bones|Easy bruising or bleeding|If you take warfarin, keep your intake steady and talk to your doctor before changing it.
ca|Builds and keeps strong bones and teeth;Lets muscles contract, including your heart;Helps nerves send signals|Often no early signs. Over years, bones get weaker.
fe|Carries oxygen to your muscles and brain;Supports energy and workout stamina;Helps the immune system|Tiredness, short of breath, pale skin, feeling cold|Don't take iron pills unless a test shows you're low. Too much is harmful.
mg|Helps muscles contract and relax;Supports steady blood sugar and blood pressure;Helps build bone and release energy|Muscle cramps, tiredness, poor appetite
ph|Builds bones and teeth with calcium;Helps store and use energy in every cell|Running low is rare|If you have kidney disease, ask your doctor how much is right.
k|Helps lower blood pressure by balancing sodium;Keeps your heartbeat steady;Helps muscles contract|Weakness, cramps, constipation|If you have kidney disease or take blood pressure pills, ask your doctor how much is right.
zn|Helps wounds heal;Supports your immune system;Helps build protein and keep your sense of taste|Slow healing, getting sick often, loss of taste
cu|Helps you absorb and use iron;Builds connective tissue and blood vessels;Supports nerves and immunity|Tiredness, pale skin. Very high zinc doses can cause it.
mn|Helps form bone and cartilage;Helps you use carbs and protein;Protects cells from damage|Running low is very rare
se|Helps your thyroid control your metabolism;Protects cells from damage;Supports your immune system|Running low is rare in the US|Stick to 1 or 2 Brazil nuts a day. Eating many, often, can give you too much selenium.
fib|Keeps you regular;Helps lower LDL ("bad") cholesterol;Steadies blood sugar and keeps you full longer|Constipation, getting hungry soon after eating|Add fiber gradually and drink plenty of water.
p|Builds and repairs muscle after training;Keeps you full;Helps you hold on to muscle while losing weight|Losing muscle, slow recovery|If you have kidney disease, ask your doctor how much is right.`.split('\n').map(r=>{const [k,b,l,c]=r.split('|');return [k,{b:b.split(';'),l,c}]}));
/* how well today's food covers the nutrients each thing depends on */
const WELL={muscle:['Muscle','p mg k zn vd ca','#1f4dff','M4 9v6M7 6v12M17 6v12M20 9v6M7 12h10','Protein to build with, plus the minerals muscles need to contract and repair.'],
energy:['Energy','fe b1 b2 b3 b5 b6 b12 mg','#c46a00','M13 3 5 14h6l-1 7 8-11h-6z','Iron to carry oxygen, and the B vitamins that turn food into fuel.'],
rest:['Recovery','p mg vc zn b6 k','#5b3fd6','M20 14.500A8.500 8.500 0 1 1 9.500 4a7 7 0 0 0 10.500 10.500z','Protein, magnesium and vitamin C to repair and wind down after training.'],
brain:['Brain','cho b12 fol b6 fe zn','#a72f8f','M12 5a3 3 0 0 0-5.500 1.500A3.200 3.200 0 0 0 5 12a3.200 3.200 0 0 0 2.500 5A3 3 0 0 0 12 18.500zM12 5a3 3 0 0 1 5.500 1.500A3.200 3.200 0 0 1 19 12a3.200 3.200 0 0 1-2.500 5A3 3 0 0 1 12 18.500','Choline, iron and B vitamins used for memory and focus.'],
bone:['Bones','ca vd vk ph mg','#0b7f8c','M8 16 16 8M6.500 13.500a2.200 2.200 0 1 0 .5 3.500 2.200 2.200 0 1 0 3.500.5M17.500 10.500a2.200 2.200 0 1 0-.5-3.500 2.200 2.200 0 1 0-3.500-.5','Calcium, and the vitamins that put it into bone.'],
immune:['Immunity','vc vd va zn se b6','#0b7d55','M12 3.500 5 6v6c0 4.500 3 7 7 8.500 4-1.500 7-4 7-8.500V6z','Vitamins A, C and D, zinc and selenium.'],
skin:['Skin and hair','va vc ve zn cu p','#c2385b','M12 3.500l1.800 5.200 5.200 1.800-5.200 1.800L12 17.500l-1.800-5.200L5 10.500l5.200-1.800zM18.500 16v4M16.500 18h4','Protein and vitamins A, C and E for skin, hair and nails.']};

/* grams in one serving of each basic food, and what to call it when recognising photos */
const GRAMS={'Eggs':[100,'eggs'],'Egg whites':[243,'egg whites'],'Chicken breast, cooked':[170,'grilled chicken breast'],'Salmon, cooked':[170,'grilled salmon'],'Ground beef 90% lean, cooked':[170,'cooked ground beef'],'Sirloin steak, lean, cooked':[170,'steak'],'Tuna, canned in water':[120,'canned tuna'],'Sardines in oil':[92,'sardines'],'Greek yogurt, 2%':[227,'yogurt'],'Cottage cheese, 2%':[226,'cottage cheese'],'Milk, whole':[244,'a glass of milk'],'Milk, 2%':[244,''],'Cheddar cheese':[28,'cheese'],'Whey protein (check your label)':[31,'a protein shake'],'Tofu, firm, calcium-set':[126,'tofu'],'Black beans, cooked':[172,'black beans'],'Lentils, cooked':[198,'lentils'],'Hummus':[62,'hummus'],'Oats, dry':[40,'oatmeal'],'White rice, cooked':[158,'white rice'],'Brown rice, cooked':[202,'brown rice'],'Whole wheat pasta, cooked':[140,'plain pasta'],'Whole wheat bread':[64,'sliced bread'],'Bagel, plain':[105,'a bagel'],'Potato, baked with skin':[173,'a baked potato'],'Sweet potato, baked':[114,'sweet potato'],'Banana':[118,'a banana'],'Apple':[182,'an apple'],'Orange':[131,'an orange'],'Blueberries':[148,'blueberries'],'Strawberries':[152,'strawberries'],'Raisins':[41,'raisins'],'Spinach, raw':[60,'spinach leaves'],'Broccoli, cooked':[156,'broccoli'],'Red bell pepper':[119,'bell pepper'],'Avocado':[75,'avocado'],'Peanut butter':[32,'peanut butter'],'Almonds':[28,'almonds'],'Pumpkin seeds':[28,'pumpkin seeds'],'Olive oil':[13.5,'']};
/* common dishes, typical values per 100 g: name|what to look for|typical grams|kcal|protein|carbs|fat|fiber|sodium mg */
const DISHES=`Pizza|pizza|210|266|11|33|10|2.3|598
Hamburger|a hamburger|220|254|13|24|12|1.4|400
French fries|french fries|120|312|3.4|41|15|3.8|210
Hot dog|a hot dog|150|290|10|24|17|1|800
Sandwich|a sandwich|200|250|12|27|10|2|520
Grilled cheese sandwich|a grilled cheese sandwich|140|330|13|28|19|1.5|700
Burrito|a burrito|300|206|9|24|8|3|430
Tacos|tacos|200|226|9|20|12|3|400
Quesadilla|a quesadilla|180|290|13|24|16|1.5|600
Nachos|nachos|200|306|7|32|17|4|450
Caesar salad|caesar salad|250|150|7|7|11|1.8|330
Green salad|a green salad|200|50|1.5|6|2.5|2|120
Greek salad|greek salad with feta|250|105|3.5|5|8|1.6|300
Pasta with tomato sauce|spaghetti with red sauce|300|130|5|20|3.5|2|220
Pasta with creamy sauce|spaghetti carbonara|300|190|8|20|9|1.2|300
Lasagna|lasagna|280|135|8|12|6|1.3|330
Mac and cheese|macaroni and cheese|250|164|7|19|7|1|300
Fried rice|fried rice|250|168|5|24|6|1.2|400
Noodle stir-fry|fried noodles|300|160|6|22|5.5|1.6|420
Pad thai|pad thai|300|170|8|22|6|1.5|430
Ramen|a bowl of ramen|550|80|4.5|9|3|.6|420
Pho|a bowl of pho|600|45|3.5|5.5|1|.4|320
Soup|a bowl of soup|350|50|2.5|6|2|1|330
Curry|chicken curry|300|125|9|6|7.5|1.5|350
Sushi|sushi|220|145|6|28|1|.9|350
Dumplings|dumplings|180|210|9|25|8|1.5|450
Spring rolls|spring rolls|150|220|6|26|10|2|450
Fried chicken|fried chicken|180|270|22|10|16|.5|500
Chicken wings|chicken wings|180|260|22|4|17|.3|550
Fried fish|fish and chips|250|230|13|20|11|1.5|350
Grilled shrimp|shrimp|120|115|22|1.5|2|0|500
Pork chop|a pork chop|170|231|26|0|14|0|60
Ribs|barbecue ribs|250|290|20|8|20|.3|480
Bacon|bacon|25|540|37|1.4|42|0|1700
Sausage|sausages|100|300|13|2|27|0|800
Omelette|an omelette|180|155|11|1.5|12|0|300
Pancakes|pancakes|180|227|6|28|10|1|440
Waffles|waffles|150|291|8|33|14|1.5|510
French toast|french toast|150|229|8|25|11|1.2|480
Breakfast cereal|a bowl of cereal with milk|250|150|5|28|2|2.5|200
Donut|donuts|60|420|5|49|22|1.5|350
Croissant|a croissant|60|406|8|46|21|2.6|420
Muffin|a muffin|110|370|5|52|16|1.5|330
Cake|a slice of cake|100|370|4|52|17|1|300
Chocolate cake|chocolate cake|100|370|5|51|17|2.5|320
Cheesecake|cheesecake|120|321|5.5|26|23|.4|300
Ice cream|ice cream|130|207|3.5|24|11|.7|80
Cookies|cookies|45|480|5|65|23|2|330
Chocolate|a chocolate bar|40|540|7|58|31|5|70
Potato chips|potato chips|40|536|7|53|35|4.8|530
Mashed potatoes|mashed potatoes|200|113|2|17|4.2|1.5|320
Corn|corn|100|96|3.4|21|1.5|2.4|5
Green beans|green beans|125|35|1.9|7.9|.3|3.2|5
Carrots|carrots|80|41|.9|9.6|.2|2.8|69
Tomatoes|tomatoes|120|18|.9|3.9|.2|1.2|5
Cucumber|cucumber|100|15|.7|3.6|.1|.5|2
Asparagus|asparagus|120|22|2.4|4|.2|2|14
Mushrooms|mushrooms|80|28|2.2|5|.5|2.2|2
Grapes|grapes|150|69|.7|18|.2|.9|2
Watermelon|watermelon|280|30|.6|7.6|.2|.4|1
Pineapple|pineapple|165|50|.5|13|.1|1.4|1
Mango|mango|165|60|.8|15|.4|1.6|1
Granola|granola|60|471|10|64|20|7|26
Smoothie|a smoothie|350|60|1.5|13|.4|1.4|20
Falafel|falafel|100|333|13|32|18|5|294
Coffee with milk|a cup of coffee with milk|240|20|1.2|2|.8|0|18
Orange juice|a glass of orange juice|250|45|.7|10|.2|.2|1
Soda|a glass of cola|355|42|0|10.6|0|0|4`.split('\n').map(r=>{const [n,q,g,...v]=r.split('|');return {n,q,g:+g,v:v.map(Number)}});

/* original recipes. name|minutes|serves-one ingredients (food:grams)|extras|steps|plate drawing */
const RECIPES=`Salmon rice bowl|25|Salmon, cooked:150;White rice, cooked:180;Avocado:60;Cucumber:80;Spinach, raw:30|Soy sauce, lemon, sesame seeds|Cook the rice.>Season the salmon and sear it skin side down for 5 minutes, then 3 minutes on the other side.>Slice the cucumber and avocado.>Put the rice and spinach in a bowl, flake the salmon on top, and add the vegetables.>Finish with a little soy sauce and lemon.|rice,salmon,avocado,cucumber
Chicken, rice and broccoli|25|Chicken breast, cooked:170;White rice, cooked:200;Broccoli, cooked:150;Olive oil:10|Garlic, paprika, lemon|Cook the rice.>Flatten the chicken so it's even, then rub it with oil, paprika and garlic.>Pan-fry over medium-high heat for 5 to 6 minutes a side, until it's 165°F (74°C) in the middle.>Steam the broccoli for 4 minutes.>Slice the chicken, plate everything and squeeze over some lemon.|rice,chicken,broccoli
Steak and sweet potato|35|Sirloin steak, lean, cooked:150;Sweet potato, baked:200;Asparagus:150;Olive oil:10|Rosemary, garlic, black pepper|Cube the sweet potato, toss with half the oil and roast at 425°F (220°C) for 25 minutes.>Add the asparagus to the tray for the last 10 minutes.>Sear the steak for 3 to 4 minutes a side, then rest it for 5 minutes.>Slice across the grain and serve.|sweet,steak,asparagus
Turkish-style eggs|12|Eggs:150;Greek yogurt, 2%:200;Whole wheat bread:64;Olive oil:10|Garlic, chili flakes, dill|Stir a little grated garlic into the yogurt and spread it on a plate.>Poach or soft-fry the eggs.>Warm the oil with the chili flakes for 30 seconds.>Put the eggs on the yogurt, drizzle with chili oil and serve with toast.|yogurt,egg,bread
Peanut butter banana oats|8|Oats, dry:60;Milk, 2%:250;Banana:118;Peanut butter:32;Blueberries:60|Cinnamon|Simmer the oats in the milk for 5 minutes, stirring.>Stir in the cinnamon.>Top with sliced banana, blueberries and peanut butter.|oats,banana,berry,peanut
Berry protein yogurt bowl|5|Greek yogurt, 2%:250;Strawberries:120;Blueberries:80;Almonds:20;Pumpkin seeds:15|Honey|Spoon the yogurt into a bowl.>Slice the strawberries.>Top with the fruit, nuts and seeds, and a little honey.|yogurt,straw,berry,nuts
Tuna and white bean-style salad|10|Tuna, canned in water:120;Black beans, cooked:120;Tomatoes:120;Cucumber:100;Olive oil:12|Red onion, lemon, parsley|Drain the tuna and rinse the beans.>Chop the tomatoes, cucumber and onion.>Toss everything with the oil and lemon.|greens,tuna,beans,tomato
Lentil and pepper stew|35|Lentils, cooked:250;Red bell pepper:120;Spinach, raw:60;Tomatoes:150;Olive oil:12|Onion, garlic, cumin|Soften the onion, garlic and pepper in the oil for 8 minutes.>Add the cumin and tomatoes and cook for 5 minutes.>Stir in the lentils and a splash of water and simmer for 15 minutes.>Fold in the spinach until it wilts.|stew,pepper,greens
Crispy tofu noodle-free stir-fry|25|Tofu, firm, calcium-set:200;Brown rice, cooked:180;Broccoli, cooked:120;Red bell pepper:100;Olive oil:10|Soy sauce, ginger, garlic|Press the tofu dry and cube it.>Fry it in the oil for 8 to 10 minutes until golden, then set it aside.>Stir-fry the vegetables with the ginger and garlic for 4 minutes.>Return the tofu, add soy sauce and serve over the rice.|rice,tofu,broccoli,pepper
Loaded bean sweet potato|15|Sweet potato, baked:250;Black beans, cooked:150;Avocado:75;Tomatoes:80|Lime, coriander, chili powder|Prick the sweet potato and microwave it for 8 to 10 minutes, until it's soft.>Warm the beans with the chili powder.>Split the potato, fill it with beans, and top with avocado, tomato and lime.|sweet,beans,avocado,tomato
Lean beef pasta|25|Ground beef 90% lean, cooked:140;Whole wheat pasta, cooked:200;Tomatoes:200;Spinach, raw:60|Onion, garlic, oregano|Boil the pasta.>Brown the beef with the onion and garlic, about 8 minutes, until no pink is left.>Add chopped tomatoes and oregano and simmer for 10 minutes.>Stir in the spinach and pasta.|pasta,beef,greens
Shrimp and avocado salad|12|Grilled shrimp:180;Avocado:90;Tomatoes:100;Cucumber:100;Spinach, raw:60;Olive oil:10|Lime, chili flakes|Pan-fry the shrimp for 2 minutes a side, until they're pink all the way through.>Chop the vegetables and toss them with the oil and lime.>Top with the shrimp.|greens,shrimp,avocado,tomato
Hummus veggie plate|10|Hummus:90;Whole wheat bread:64;Carrots:100;Cucumber:100;Red bell pepper:80;Eggs:100|Paprika, lemon|Boil the eggs for 8 minutes, then cool and halve them.>Cut the vegetables into sticks.>Spread the hummus, dust it with paprika, and arrange everything around it.|hummus,egg,carrot,cucumber
Cottage cheese pancakes|15|Cottage cheese, 2%:150;Eggs:100;Oats, dry:50;Strawberries:100|Vanilla, cinnamon|Blend the cottage cheese, eggs, oats and vanilla until smooth.>Cook small pancakes over medium heat for 2 to 3 minutes a side.>Top with strawberries.|pancake,straw`.split('\n').map(r=>{const [n,t,i,x,s,d]=r.split('|');return {n:n.replace('white bean-style','bean').replace('noodle-free ',''),t:+t,i:i.split(';').map(q=>{const k=q.lastIndexOf(':');return [q.slice(0,k),+q.slice(k+1)]}),x,s:s.split('>'),d:d.split(',')}});

