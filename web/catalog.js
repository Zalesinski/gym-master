'use strict'
// Source references are row numbers (zero based) in the pinned Free Exercise DB snapshot in docs/catalog.md.
// Stable ID, name, primary group, equipment, description, source row, optional search terms.
const EX={}
function group(types,mode,rows) {
  for(const [id,name,muscle,equipment,description,source,aliases=''] of rows){
    EX[id]={id,name,muscle,equipment,description,types,mode,source,aliases}
  }
}
group(['Strength','Powerlifting'],'lift',[
 ['bench','Bench press','Chest','Barbell','Lie on a flat bench with feet planted. Lower the bar to the chest, then press it back above the shoulders.',45,'flat bench'],
 ['squat','Back squat','Quads','Barbell','Rest the bar across the upper back. Bend at the hips and knees, then push through both feet to stand.',65],
 ['dead','Deadlift','Glutes','Barbell','Start with the bar over midfoot. Push the floor away and stand with the bar close to your legs. Hinge to lower it.',48,'conventional'],
 ['sumo','Sumo deadlift','Hamstrings','Barbell','Take a wide stance and grip inside the knees. Extend the knees and hips together to stand with the bar.',817]
])
group(['Strength'],'lift',[
 ['incline','Incline dumbbell press','Chest','Dumbbells','With your back on an incline bench, press both weights above the chest. Lower them beside the upper chest.',351],
 ['dbbench','Dumbbell bench press','Chest','Dumbbells','Lie flat with the weights beside the chest. Press up together and lower slowly.',225],
 ['fly','Dumbbell fly','Chest','Dumbbells','Lie flat with the weights above you. Open the arms in an arc with a slight elbow bend, then bring them together.',230,'flyes'],
 ['crossover','Cable crossover','Chest','Cable','Stand between two pulleys. Sweep the handles forward in an arc to meet in front of the chest, then open slowly.',114,'fly'],
 ['chestpress','Chest press','Chest','Machine','Align the grips with the chest. Press the handles forward and return with the back supported.',468],
 ['ohp','Overhead press','Shoulders','Barbell','Start with the bar at shoulder level. Press overhead and lower to the same position.',60,'military shoulder ohp'],
 ['press','Shoulder press','Shoulders','Dumbbells','Sit upright with a weight beside each shoulder. Press the weights overhead, then lower to shoulder level.',247],
 ['lateral','Lateral raise','Shoulders','Dumbbells','Lift the weights out to the sides with slightly bent elbows. Pause around shoulder height, then lower.',682,'side raise'],
 ['rear','Reverse fly','Shoulders','Dumbbells','Hinge forward and open both arms out to the sides. Lower the weights under control.',601,'rear delt'],
 ['face','Face pull','Shoulders','Cable','Pull a high rope attachment toward the face, spreading the ends as the elbows move back. Return slowly.',270],
 ['row','Bent-over row','Back','Barbell','Hinge forward and keep the torso steady. Draw the bar to the lower ribs and lower until the arms extend.',81],
 ['dbrow','One-arm row','Back','Dumbbells','Support one hand on a bench. Draw a dumbbell toward the hip, lower it, then repeat on the other side.',495],
 ['cableRow','Seated cable row','Back','Cable','Sit facing the pulley. Pull the handle to your lower ribs with the elbows close, then extend the arms.',641],
 ['lat','Lat pulldown','Back','Cable','Sit beneath the bar. Draw the elbows down to bring the bar toward the upper chest, then return slowly.',881,'lats wide grip'],
 ['shrug','Shrug','Traps','Barbell','Hold the bar in front with straight arms. Raise the shoulders, pause briefly, then lower.',61],
 ['curl','Biceps curl','Biceps','Dumbbells','With palms forward, bend the elbows to bring the weights up. Keep the upper arms still as you lower.',227],
 ['hammer','Hammer curl','Biceps','Dumbbells','Hold the weights with palms facing inward. Keep that grip as you curl and lower them.',313],
 ['bbcurl','Barbell curl','Biceps','Barbell','Use an underhand grip. Curl the bar toward your shoulders, then extend the elbows under control.',46],
 ['pushdown','Rope pushdown','Triceps','Cable','Stand facing a high pulley. Keep your elbows by your sides as you push the rope down. Bend the elbows to return.',848,'rope pressdown'],
 ['barPush','Bar pushdown','Triceps','Cable','Take an overhand grip on a high cable bar. Press it toward the thighs while the upper arms stay still, then return.',847,'pressdown'],
 ['extension','Overhead extension','Triceps','Cable','Face away from the pulley with the rope behind the head. Extend the elbows overhead, then bend them slowly.',129],
 ['closebench','Close-grip bench press','Triceps','Barbell','Use a narrower grip on the bar. Lower to the chest with elbows close to the torso, then press up.',174],
 ['front','Front squat','Quads','Barbell','Rest the bar on the front of the shoulders. Maintain lifted elbows as you squat and stand.',289],
 ['goblet','Goblet squat','Quads','Kettlebell','Hold the bell against the chest. Sit down between the hips, then push through the feet to stand.',306],
 ['reverse','Reverse lunge','Quads','Dumbbells','Hold weights at the sides. Step back, bend both knees, then push through the front foot to return. Alternate legs.',243],
 ['split','Bulgarian split squat','Quads','Dumbbells','Rest the rear foot on a bench and hold the weights at your sides. Bend the front knee to descend and press back up. Switch legs.',750,'rear foot elevated'],
 ['abduct','Hip abduction','Glutes','Machine','Sit with the pads outside your knees. Press your thighs apart, pause, and bring them back together slowly.',837,'abductors'],
 ['legpress','Leg press','Quads','Machine','Keep the back against the pad. Press the platform away with both feet, then bend the knees to return.',424],
 ['legext','Leg extension','Quads','Machine','Sit with the roller in front of the lower shins. Straighten the knees, then lower the roller steadily.',422],
 ['curlleg','Seated leg curl','Hamstrings','Machine','Position the roller behind the lower legs. Bend the knees to pull the roller down and back, then release slowly.',659],
 ['lyingCurl','Lying leg curl','Hamstrings','Machine','Lie face down with the roller behind the ankles. Curl the heels toward your hips and lower again.',460,'prone'],
 ['stiff','Stiff-leg deadlift','Hamstrings','Barbell','Stand with the bar at your thighs. Hinge at the hips with a small, fixed knee bend, then return to standing.',808,'stiff legged'],
 ['rdl','Romanian deadlift','Hamstrings','Barbell','From standing, move the hips back with a small bend in the knees. Keep the bar close, then extend the hips to stand.',616,'rdl'],
 ['hip','Hip thrust','Glutes','Barbell','Support the upper back on a bench with the bar across your hips. Drive the hips up, pause, then lower.',53],
 ['calf','Standing calf raise','Calves','Machine','Stand with the balls of your feet on the platform. Lift the heels, pause, then lower slowly.',770],
 ['swing','One-arm swing','Hamstrings','Kettlebell','Hinge to let the bell swing between your legs. Extend the hips to swing it forward. Repeat on the other side.',510]
])
group(['Strength'],'body',[
 ['bandPull','Band pull-apart','Shoulders','Resistance band','Hold a band in front at shoulder level. Open the arms to stretch the band across the chest and return slowly.',41,'rear delts']
])
group(['Calisthenics','Strength'],'body',[
 ['gluteBridge','Glute bridge','Glutes','Bodyweight','Lie down with knees bent and feet planted. Lift the hips until torso and thighs line up, then lower to the floor.',111],
 ['pullup','Pull-up','Back','Bodyweight','Hang from a bar with palms facing away. Pull the elbows down until the chin clears the bar, then lower.',572,'pull up lats'],
 ['chin','Chin-up','Back','Bodyweight','Grip a bar with palms facing you. Pull the chin above the bar and lower under control.',163],
 ['pushup','Push-up','Chest','Bodyweight','Start in a high plank. Bend the elbows to lower the chest and press back up with the torso and hips moving together.',580,'press up'],
 ['dips','Parallel bar dip','Triceps','Bodyweight','Support yourself on parallel bars. Bend the elbows to lower, then press down on the bars to rise.',213,'dips'],
 ['airsquat','Bodyweight squat','Quads','Bodyweight','Reach the arms forward. Bend the knees and hips together, then stand again.',96,'air squat'],
 ['lunge','Walking lunge','Quads','Bodyweight','Step forward, lower the rear knee, then drive through the leading foot and step through with the other leg.',97],
 ['crunch','Crunch','Core','Bodyweight','Lie on your back with knees bent. Curl your shoulders off the floor, then lower them slowly.',192,'abs'],
 ['situp','Sit-up','Core','Bodyweight','Lie down with knees bent. Raise the torso to a seated position and return slowly.',704,'abs'],
 ['legraise','Hanging leg raise','Core','Bodyweight','Hang from a bar. Raise the legs in front without swinging, then lower them slowly.',323,'abs'],
 ['jump','Jump squat','Quads','Bodyweight','Lower into a squat, jump vertically, then land softly and bend the knees for the next repetition.',286],
 ['inverted','Inverted row','Back','Bodyweight','Lie under a fixed bar, heels down. Pull your chest up to the bar with your body straight and lower.',363]
])
group(['Calisthenics','Cardio'],'body',[
 ['burpee','Burpee','Full body','Bodyweight','Place hands on the floor, move the feet back into a plank, bring them forward and jump up.',108],
 ['climb','Mountain climber','Core','Bodyweight','In a high plank, alternate drawing one knee toward the chest while the other leg extends back.',480]
])
group(['Calisthenics','Strength'],'hold',[
 ['plank','Forearm plank','Core','Bodyweight','Rest on forearms and toes with the shoulders above the elbows. Hold a line from head to heels.',551,'abs'],
 ['side','Side plank','Core','Bodyweight','Support yourself on one forearm and the sides of the feet. Lift the hips and hold. Repeat on the other side.',679]
])
group(['Cardio'],'cardio',[
 ['tread','Treadmill run','Quads','Machine','Run on the moving belt at a steady cadence. Record the elapsed minutes and optional distance.',628,'running jogging'],
 ['walk','Treadmill walk','Quads','Machine','Walk on the belt with a natural stride. Use the machine display for time and distance.',868,'walking incline'],
 ['run','Outdoor run','Quads','Bodyweight','Run at a comfortable rhythm. Enter the time and, if known, your route distance.',627,'running jogging'],
 ['bike','Stationary bike','Quads','Machine','Settle onto the saddle and pedal in a smooth rhythm. Record the time and distance on the display.',90,'cycling bicycle spin'],
 ['erg','Rowing machine','Full body','Machine','Drive with the legs, lean back slightly, then pull the handle in. Extend the arms before sliding forward.',624,'ergometer'],
 ['elliptical','Elliptical','Quads','Machine','Move both pedals in a continuous oval stride. Match the handles to the opposite leg.',263,'cross trainer']
])
group(['Cardio'],'time',[
 ['stairs','Stair climber','Glutes','Machine','Step from one moving stair to the next at an even pace. Record the total minutes.',758,'stairmaster'],
 ['rope','Jump rope','Calves','Jump rope','Turn the rope with the wrists and use small hops to clear it. Record the minutes of skipping.',620,'skipping'],
 ['jacks','Jumping jacks','Full body','Bodyweight','Jump the feet apart while raising the arms overhead. Jump back to the start and repeat.',378],
 ['knees','High knees','Quads','Bodyweight','Run in place, alternating raised knees with opposite arm swings. Record the time.',328]
])
group(['Yoga'],'hold',[
 ['dog','Downward-facing dog','Hamstrings','Bodyweight','From hands and knees, lift the hips up and back. Lengthen the spine and let the knees soften as needed.',null,'adho mukha svanasana'],
 ['warrior','Warrior II','Quads','Bodyweight','Take a wide stance. Turn the front foot outward and bend the front knee. Reach both arms out at shoulder level. Switch sides.',null,'virabhadrasana 2'],
 ['child','Child’s pose','Back','Bodyweight','Kneel and sit the hips toward the heels. Fold forward, reaching both hands out and resting the forehead.',null,'balasana'],
 ['tree','Tree pose','Glutes','Bodyweight','Stand on one leg. Rest the other foot against the inner calf or thigh. Bring palms together and hold, then switch.',null,'vrksasana'],
 ['cobra','Cobra pose','Back','Bodyweight','Lie face down with hands beside the ribs. Lift the chest gently while keeping the pelvis on the mat.',null,'bhujangasana'],
 ['bridge','Bridge pose','Glutes','Bodyweight','Lie on your back with feet planted and knees bent. Press down through the feet to lift and hold the hips up.',null,'setu bandha'],
 ['chair','Chair pose','Quads','Bodyweight','From standing, bend the knees and shift the hips back. Reach the arms up as you hold.',null,'utkatasana'],
 ['triangle','Triangle pose','Core','Bodyweight','From a wide stance, reach toward the turned-out front foot and rest a hand on the shin. Extend the opposite arm up. Switch sides.',null,'trikonasana']
])
if(typeof module!=='undefined')module.exports=EX
