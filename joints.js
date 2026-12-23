/* What's inside each joint. k: key in j-<area>.js, n: name, a: anatomical name, d: what it does,
   t: a gentle self-test, h: seconds to hold (0 = none), y: which way to face (0 front, 1.57 outside, 3.14 back), x: exercises, gentlest first, g: drawn see-through until tapped */
const JOINT=(()=>{const J=s=>s.trim().split('\n').map(r=>{const [k,n,a,d,t,h,y,x,g]=r.split('|');return {k,n,a,d,t,h:+h,y:+y,x:x.split(','),g:!!g}});return {
shoulder:{side:1,y:2.6,m:J(`
supra|Top cuff|Supraspinatus|Starts lifting your arm. It's the cuff muscle that gets sore most often.|Raise a straight arm halfway, slightly in front of you, thumb up. Press down on your wrist with your other hand.|5|2.5|Thumbs-up arm raise,Wall slide
infra|Back cuff|Infraspinatus and teres minor|Turns your arm outward and holds the ball in its socket.|Bend your elbow and tuck it at your side. Push the back of your hand out into your other hand.|5|3.1|Band external rotation,Side-lying external rotation,Face pull
subscap|Front cuff|Subscapularis|Turns your arm inward. It sits under your shoulder blade, against your ribs.|Put your palm on your belly with your elbow a little forward. Press into your belly and keep your elbow from drifting back.|5|.35|Band internal rotation,Push-up plus
serratus|Boxer's muscle|Serratus anterior|Holds your shoulder blade flat on your ribs when you reach.|Hands on a wall, arms straight. Push the wall away. Feel weak, or does a shoulder blade stick out?|5|1.3|Wall slide,Scapular push-up,Push-up plus
ltrap|Lower traps|Middle and lower trapezius|Pulls your shoulder blade down and back so your arm has room to lift.|Lie face down, arms in a Y, thumbs up. Lift your arm an inch off the floor.|5|3.14|Wall slide,Prone Y raise,Face pull
rhom|Between the shoulder blades|Rhomboids|Squeezes your shoulder blade toward your spine.|Sit tall and squeeze your shoulder blades together.|10|3.14|Band pull-apart,Band row,Chest-supported row
bic|Biceps tendon|Biceps brachii|Its long tendon runs through the front of your shoulder joint.|Elbow bent, palm up. Press down on your hand with your other hand.|5|.5|Band curl,Dumbbell curl
delt|Outer shoulder|Deltoid|Does the heavy lifting once your arm is moving.|Elbow bent at your side. Push your elbow out into a wall.|5|1.57|Thumbs-up arm raise,Lateral raise|1`)},
neck:{y:.7,m:J(`
dnf|Deep neck flexors|Longus colli and longus capitis|Hold your head up from the inside. Often weak with neck pain.|Lie on your back. Nod your chin slightly, as if saying yes, and hold it without shaking.|10|.5|Chin tuck
scm|Front neck|Sternocleidomastoid|Turns and bends your head.|Put your palm on your forehead. Press gently and don't let your head move.|5|.9|Neck isometric hold
scal|Side neck|Scalenes|Bend your neck to the side and help you breathe in.|Hand on the side of your head. Press gently and don't let it move.|5|1.4|Neck side press,Upper trap stretch
ext|Back of the neck|Splenius and semispinalis|Hold your head up when you look down.|Hands behind your head. Press back gently and don't let it move.|5|2.7|Neck isometric hold,Chin tuck
lev|Neck to shoulder blade|Levator scapulae|Lifts your shoulder blade. Gets tight from sitting at a screen.|Turn your head halfway and look down at your armpit. Is it tight or sore?|0|2.4|Upper trap stretch,Band pull-apart
ltrap|Mid and lower traps|Trapezius|Takes load off your neck by holding your shoulder blades.|Sit tall. Slide your shoulder blades down and back.|10|3.14|Band pull-apart,Wall slide,Prone Y raise
utrap|Upper traps|Upper trapezius|Shrugs your shoulders.|Shrug halfway up and hold.|5|2.9|Upper trap stretch|1`)},
elbow:{side:1,y:1.2,m:J(`
wext|Outer forearm|Wrist extensors|Bend your wrist back. The sore spot in tennis elbow.|Arm straight, make a fist, palm down. Press down on the back of your hand with your other hand.|5|2.2|Wrist extensor lowering,Reverse curl
wflex|Inner forearm|Wrist flexors|Grip, and bend your wrist forward. The sore spot in golfer's elbow.|Elbow bent, palm up. Press your fingers down with your other hand.|5|.2|Towel squeeze,Wrist flexor lowering
sup|Palm-up turner|Supinator|Turns your palm up.|Elbow at your side, thumb up. Hold your wrist and try to turn your palm up.|5|1.9|Forearm rotation,Hammer curl
pron|Palm-down turner|Pronator teres and quadratus|Turns your palm down.|Elbow at your side, thumb up. Hold your wrist and try to turn your palm down.|5|.2|Forearm rotation
bic|Elbow benders|Biceps and brachialis|Bend your elbow.|Elbow bent, palm up. Press down on your forearm with your other hand.|5|.4|Band curl,Hammer curl
tri|Elbow straightener|Triceps|Straightens your elbow.|Elbow bent, fist on a table. Push down.|5|3|Triceps pushdown`)},
back:{y:2.7,m:J(`
es|Long back muscles|Erector spinae|Keep your spine tall and steady.|Lie face down, arms by your sides. Lift your chest a little.|10|3.14|Bird dog,Superman
obl|Side abs|External oblique|Stop your back bending and twisting.|Side plank from your knees.|10|1.4|Dead bug,Side plank,Pallof press
psoas|Deep hip flexor|Psoas and iliacus|Runs from your spine to your thigh. Pulls on your back when it's tight.|Sit tall. Lift one knee and press it down with your hand.|5|.3|Hip flexor stretch,Dead bug
gmax|Glutes|Gluteus maximus|Take the load off your back when you lift.|Bridge up on both feet, then straighten one leg. Do your hips stay level?|10|2.9|Glute bridge,Single-leg glute bridge,Bird dog`)},
hip:{side:1,y:2.2,m:J(`
gmed|Side glutes|Gluteus medius and minimus|Keep your hips level when you're on one leg.|Hold on to something and stand on one leg. Does the other hip drop?|10|1.9|Side-lying hip abduction,Banded clamshell,Band side step
rot|Deep rotators|Piriformis and its neighbors|Hold the ball in your hip socket.|Sit down. Push the inside of your foot in against your other foot.|5|3|Banded clamshell
gmax|Big glute|Gluteus maximus|Drives your hip back to stand and climb.|Bridge up, then straighten one leg. Do your hips stay level?|10|2.9|Glute bridge,Single-leg glute bridge|1
psoas|Hip flexors|Psoas and iliacus|Lift your knee.|Sit tall. Lift your knee and press it down with your hand.|5|.3|Hip flexor stretch,Standing knee raise
add|Groin|Adductors|Pull your legs together. Where groin strains happen.|Lie down, knees bent. Squeeze a fist or pillow between your knees.|5|.1|Ball squeeze,Adductor machine
tfl|Outer hip|TFL and IT band|Steadies your hip and knee.|Lie on your side. Lift your top leg straight up.|5|1.3|Side-lying hip abduction,Band side step
ham|Hamstrings|Hamstrings|Pull your hip back and bend your knee.|Sit down. Dig your heel back into the chair leg.|5|3.14|Glute bridge,Slider leg curl`)},
knee:{side:1,y:.5,m:J(`
vmo|Inner thigh, above the knee|Vastus medialis|Guides your kneecap.|Sit with your leg straight. Tighten your thigh and push the back of your knee down.|5|-.4|Quad set,Terminal knee extension,Straight leg raise
quad|Front thigh|Quadriceps|Straightens your knee and absorbs landings.|Sit down. Straighten your knee all the way.|10|.5|Straight leg raise,Terminal knee extension,Wall sit
ham|Hamstrings|Hamstrings|Bend your knee and protect the ACL.|Sit down. Dig your heel back into the chair leg.|5|3|Heel slide,Glute bridge,Slider leg curl
pop|Knee unlocker|Popliteus|A small muscle deep behind your knee that starts the bend.|Sit down, foot flat. Turn your toes in and hold.|5|3.3|Heel slide
calf|Calf|Gastrocnemius|Crosses the back of your knee.|Hold a wall. Rise onto the toes of one foot.|5|3|Bodyweight calf raise
tfl|IT band|Iliotibial tract|A thick band down the outside of your thigh. Sore in runner's knee.|Press the outside of your knee while you bend and straighten it. Is it sore?|0|1.57|Side-lying hip abduction,Band side step`)},
ankle:{side:1,y:1.2,m:J(`
per|Outside ankle|Fibularis longus and brevis|Stop your ankle rolling. Weak after most sprains.|Sit down. Push the outside of your foot out against your other foot.|5|1.8|Band ankle eversion,Single-leg balance
tpost|Arch lifter|Tibialis posterior|Holds up the arch of your foot.|Sit down. Push the inside of your foot in against your other foot.|5|3.5|Band ankle inversion,Towel scrunch
tib|Shin|Tibialis anterior|Pulls your toes up so you don't trip.|Pull your toes up. Press down on the top of your foot.|5|.6|Tibialis raise
sol|Lower calf|Soleus|Does most of the work when you walk and run.|Hold a wall. Bend your knees and rise onto your toes.|5|2.7|Bent-knee calf raise,Seated calf raise
calf|Calf and Achilles|Gastrocnemius and Achilles tendon|Push you off the ground.|Hold a wall. Rise onto the toes of one foot.|5|3.14|Wall calf stretch,Bodyweight calf raise|1
toe|Toe flexors|Flexor hallucis and digitorum|Grip the ground and support your arch.|Stand and press your big toe into the floor.|5|3.6|Towel scrunch,Single-leg balance`)}}})();
