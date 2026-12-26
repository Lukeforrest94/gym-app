// The plan: programme, exercise library, menu and targets.
// Claude edits this (or the synced plan/current doc, which wins when its v is higher).
(()=>{
const food={};
food.I={
 skyr:[61,10,4,.2,'Arla Skyr natural 100g'],banana:[105,1.3,27,.4,'banana'],berries:[32,.6,7,.2,'80g berries'],honey:[46,0,12,0,'15g honey'],
 flakes:[119,2.3,23.7,1.3,'30g GF honey nut flakes'],milk:[46,3.6,4.7,1.7,'100ml semi-skimmed'],egg:[78,6.3,.3,5.4,'large egg'],
 hash:[90,1,11,4.5,'GF hash brown'],beans:[150,9,26,.4,'½ can Branston beans'],bread:[75,1,12,2.5,'Schär GF slice'],
 oats:[187,5.5,30,4,'50g Quaker GF oats'],whey:[103,20,1.1,1.9,'25g MyProtein vanilla'],
 chk:[106,24,0,1.1,'100g chicken breast'],thigh:[150,19,0,8,'100g chicken thigh'],mince:[130,22,0,4.7,'100g 5% mince'],
 rump:[125,22,0,4,'100g rump steak'],salmon:[250,24,0,16.5,'salmon fillet'],basa:[90,14,0,3.5,'100g basa'],
 haddock:[100,23,0,.5,'100g smoked white fish'],tunast:[110,25,0,1,'100g tuna steak'],tunacan:[110,26,0,.8,'can tuna (drained)'],
 ff:[61,4,5,2.75,'GF fish finger'],fillet:[250,15,18,12,'GF breaded fillet'],mack:[240,17,3,18,'tin mackerel in tomato'],
 sard:[200,20,2,12,'tin sardines in tomato'],pot:[75,2,17,.1,'100g potato'],rice:[370,8,76,4,'Ben\u2019s rice pouch'],
 pasta:[355,7,78,1.5,'100g GF pasta (dry)'],passata:[30,1.3,5,.2,'100g passata'],tom:[22,1,3.5,.2,'100g chopped tomatoes'],
 veg:[50,3,7,.8,'100g frozen mixed veg'],broc:[35,3,3,.5,'100g broccoli'],peas:[70,5,10,1,'100g peas'],oil:[40,0,0,4.5,'1 tsp oil'],
 mayo:[40,0,1,4,'15g light mayo'],mball:[65,4.5,1,5,'GF meatball'],phd:[237,21,22,11,'PhD Smart Bar'],nuts:[120,5.4,2,10,'20g peanuts'],
 cash:[117,3.6,5.4,9.3,'20g cashews'],pretz:[80,1.3,16,1.3,'20g GF pretzels'],rcake:[35,.7,7.5,.3,'rice cake'],pb:[93,3.8,2,7.5,'15g peanut butter'],
 salad:[20,1,3,.2,'side salad'],swp:[86,1.6,20,.1,'100g sweet potato'],prawn:[70,15.5,0,.8,'100g king prawns'],cod:[80,18,0,.7,'100g cod'],turkey:[110,24,0,1.5,'100g 2% turkey mince'],wrap:[105,3,18,2.5,'GF wrap'],cott:[72,9,3,2.5,'100g cottage cheese'],
 green:[35,2.1,4,.4,'100g green beans'],soya:[155,12,6.5,7.6,'100g soya beans']
};
food.M=[
 ['b1','Skyr bowl','',['b'],[['skyr',3],['banana',1],['berries',1],['honey',1],['flakes',1]]],
 ['b2','Eggs, hash browns & beans','',['b'],[['egg',3],['hash',3],['beans',1],['bread',1]]],
 ['b3','Honey nut flakes + shake','',['b'],[['flakes',2],['milk',3],['whey',1],['banana',1]]],
 ['b4','Protein porridge','',['b'],[['oats',1.4],['milk',2.5],['whey',1],['banana',1],['honey',.7]]],
 ['b5','Scrambled eggs on toast','',['b'],[['egg',4],['bread',2],['beans',1]]],
 ['b6','Egg & bean breakfast wraps','',['b'],[['egg',3],['wrap',2],['beans',1]]],
 ['m1','Chicken, rice & veg','meat',['l','d','t'],[['chk',2],['rice',1],['veg',1.5],['oil',1]]],
 ['m2','Chicken thighs & air-fryer potatoes','meat',['l','d','t'],[['thigh',2],['pot',3],['oil',1],['broc',1],['green',1]]],
 ['m3','Mince chilli with rice','meat',['d','t'],[['mince',2],['tom',2],['beans',1],['rice',1]]],
 ['m4','Bolognese with GF pasta','meat',['d','t'],[['mince',2],['passata',2],['pasta',1]]],
 ['m5','Rump steak, jacket & veg','meat',['d','t'],[['rump',2.25],['pot',3],['veg',1.5],['green',1]]],
 ['m6','GF meatballs & pasta (1–2× a week)','meat',['d','t'],[['mball',6],['pasta',.8],['passata',1.5]]],
 ['m7','Chicken sandwich & salad','meat',['l','t'],[['chk',1.5],['bread',2],['mayo',1],['salad',1]]],
 ['m8','Turkey chilli & sweet potato','meat',['d','t'],[['turkey',2],['tom',2],['beans',1],['swp',2.5]]],
 ['m9','Turkey burrito wraps','meat',['l','d','t'],[['turkey',1.5],['wrap',2],['rice',.5],['tom',1],['salad',1]]],
 ['m10','Chicken wraps & salad','meat',['l','t'],[['chk',1.5],['wrap',2],['mayo',1],['salad',1]]],
 ['m11','Chicken & sweet potato wedges','meat',['l','d','t'],[['chk',2],['swp',3],['oil',1],['broc',1]]],
 ['f1','Salmon, rice & broccoli','fish',['l','d','t'],[['salmon',1],['rice',1],['broc',1],['green',1]]],
 ['f2','Basa, potatoes & veg','fish',['l','d','t'],[['basa',2.2],['pot',3],['oil',1],['veg',1.5]]],
 ['f3','Smoked white fish, jacket & beans','fish',['l','d','t'],[['haddock',2],['pot',3],['beans',1]]],
 ['f4','Tuna steak, rice & veg','fish',['d','t'],[['tunast',1.5],['rice',1],['veg',1],['soya',1],['oil',1]]],
 ['f5','Fish finger sandwich & beans','fish',['l','t'],[['ff',5],['bread',2],['beans',1]]],
 ['f6','GF fish fillets, chips & peas','fish',['d','t'],[['fillet',2],['pot',2],['oil',1],['peas',1]]],
 ['f7','Tuna jacket potato','fish',['l','t'],[['tunacan',1],['pot',3],['mayo',1],['salad',1]]],
 ['f8','Mackerel or sardines on toast','fish',['l','t'],[['mack',1],['bread',2],['salad',1]]],
 ['f9','Cod, sweet potato & peas','fish',['l','d','t'],[['cod',2.5],['swp',3],['peas',1],['oil',1]]],
 ['f10','Prawn stir-fry with rice','fish',['l','d','t'],[['prawn',2],['rice',1],['veg',1.5],['soya',1],['oil',1]]],
 ['f11','Prawn wraps','fish',['l','t'],[['prawn',1.5],['wrap',2],['mayo',1],['salad',1]]],
 ['f12','Cod tacos in GF wraps','fish',['l','d','t'],[['cod',2],['wrap',2],['tom',1],['mayo',1],['salad',1]]],
 ['s1','Protein shake with milk','',['s'],[['whey',1],['milk',3]]],
 ['s2','Protein shake with water','',['s'],[['whey',1]]],
 ['s3','PhD Smart Bar','warn',['s'],[['phd',1]]],
 ['s4','Nut & pretzel ramekin','',['s'],[['nuts',1],['cash',1],['pretz',1]]],
 ['s5','Skyr pot & banana','',['s'],[['skyr',1.5],['banana',1]]],
 ['s6','Rice cakes, peanut butter & banana','',['s'],[['rcake',2],['pb',1],['banana',1]]],
 ['s7','Cottage cheese & rice cakes','',['s'],[['cott',1.5],['rcake',2]]],
 ['s8','Banana','',['s'],[['banana',1]]]
];

// id:[name, muscle, equipment, region, options]
// equipment: bb barbell, db dumbbell (kg per hand), mc machine, cb cable, pl plate loaded, bw bodyweight
// options: jump = standard jump, small = smallest jump, rd = rounding, alias = other names in Strong, std = strength standard
const ex={
 dbbench:['Bench Press (Dumbbell)','Chest','db','u',{std:'dbbench'}],
 latpd:['Lat Pulldown (Cable)','Back','cb','u',{std:'latpd'}],
 sarow:['Seated Row (Cable, single arm)','Back','cb','u',{}],
 preacher:['Preacher Curl (Dumbbell)','Biceps','db','u',{}],
 triext:['Triceps Extension (Cable)','Triceps','cb','u',{alias:['Triceps Extension']}],
 latmc:['Lateral Raise (Machine)','Side delts','mc','u',{}],
 crunchmc:['Crunch (Machine)','Abs','mc','u',{}],
 legpress:['Leg Press','Quads','mc','l',{std:'legpress',rd:5}],
 dbrdl:['Romanian Deadlift (Dumbbell)','Hamstrings','db','l',{}],
 adductor:['Hip Adductor (Machine)','Adductors','mc','l',{}],
 legcurl:['Seated Leg Curl (Machine)','Hamstrings','mc','l',{}],
 legext:['Leg Extension (Machine)','Quads','mc','l',{}],
 legraise:['Hanging Leg Raise','Abs','bw','u',{}],
 chestpress:['Chest Press (Machine)','Chest','mc','u',{std:'chestpress'}],
 seatedohp:['Seated Overhead Press (Dumbbell)','Shoulders','db','u',{std:'dbohp'}],
 chestfly:['Chest Fly (Machine)','Chest','mc','u',{alias:['Chest Flight','Chest Fly']}],
 dip:['Chest Dip (Assisted)','Chest','mc','u',{assist:1}],
 latcb:['Lateral Raise (Cable)','Side delts','cb','u',{}],
 cabrow:['Seated Row (Cable)','Back','cb','u',{std:'cabrow'}],
 kneelpd:['Kneeling Pulldown (Band)','Back','cb','u',{alias:['Kneeling Pulldown']}],
 reardelt:['Rear Delt Machine','Rear delts','mc','u',{alias:['Reverse Fly (Machine)']}],
 shrug:['Shrug (Barbell)','Traps','bb','u',{}],
 cabcurl:['Bicep Curl (Cable)','Biceps','cb','u',{}],
 squat:['Squat (Barbell)','Quads','bb','l',{std:'squat'}],
 bbrdl:['Romanian Deadlift (Barbell)','Hamstrings','bb','l',{std:'bbrdl'}],
 dbohp:['Overhead Press (Dumbbell)','Shoulders','db','u',{std:'dbohp'}],
 tbar:['T Bar Row','Back','pl','u',{std:'tbar',small:1.25}],
 incdb:['Incline Bench Press (Dumbbell)','Chest','db','u',{std:'incdb'}],
 inccurl:['Incline Curl (Dumbbell)','Biceps','db','u',{}],
 skull:['Skullcrusher (Dumbbell)','Triceps','db','u',{}],
 cabcrunch:['Cable Crunch','Abs','cb','u',{}],
 frontsq:['Front Squat (Barbell)','Quads','bb','l',{std:'frontsq',phases:[10,6]}],
 plohp:['Shoulder Press (Plate Loaded)','Shoulders','pl','u',{std:'plohp'}],
 pecdeck:['Pec Deck (Machine)','Chest','mc','u',{}],
 csrow:['Chest-Supported Row (Machine)','Back','mc','u',{alias:['Seated Row (Machine)','Iso-Lateral Row (Machine)']}],
 salatpd:['Lat Pulldown (Single Arm)','Back','cb','u',{alias:['Lat Pulldown - Single Arm','Single Arm Lat Pulldown']}],
 // swaps, for when kit is busy
 hack:['Hack Squat','Quads','mc','l',{rd:5}],
 bbbench:['Bench Press (Barbell)','Chest','bb','u',{}],
 bbohp:['Overhead Press (Barbell)','Shoulders','bb','u',{}],
 incmc:['Incline Chest Press (Machine)','Chest','mc','u',{}],
 crossover:['Cable Crossover','Chest','cb','u',{}],
 bbrow:['Bent Over Row (Barbell)','Back','bb','u',{}],
 pullup:['Pull Up (Assisted)','Back','mc','u',{assist:1}],
 lyingcurl:['Lying Leg Curl (Machine)','Hamstrings','mc','l',{}],
 backext:['Back Extension','Hamstrings','bw','l',{}],
 dblat:['Lateral Raise (Dumbbell)','Side delts','db','u',{}],
 facepull:['Face Pull (Cable)','Rear delts','cb','u',{}],
 hammer:['Hammer Curl (Dumbbell)','Biceps','db','u',{}],
 pushdown:['Triceps Pushdown (Cable)','Triceps','cb','u',{alias:['Triceps Pushdown (Cable - Straight Bar)']}],
 dbshrug:['Shrug (Dumbbell)','Traps','db','u',{}],
 abwheel:['Ab Wheel','Abs','bw','u',{}]
};
// session exercise: [id, kind, sets, note]  kind: main | acc | abs. Main sets follow the phase.
const legs=[['squat','main'],['bbrdl','main',0,'Straps if grip goes first'],['adductor','acc',4],['legcurl','acc',4],['legext','acc',4]];
const sessions=[
 {id:'d1',name:'Upper A',ex:[['dbbench','main'],['latpd','main',0,'Underhand grip'],['sarow','acc',4],['preacher','acc',3],['triext','acc',3],['latmc','acc',3],['crunchmc','abs',3]]},
 {id:'d2',name:'Lower A',ex:[['legpress','main'],['dbrdl','acc',4],['adductor','acc',4],['legcurl','acc',4],['legext','acc',4],['legraise','abs',3,'Curl the pelvis up, no swinging']]},
 {id:'d3',name:'Push 1',sub:'Chest focus',ex:[['chestpress','main'],['seatedohp','main'],['chestfly','acc',4],['dip','acc',4,'kg = assistance. Less is harder'],['latcb','acc',4]]},
 {id:'d4',name:'Pull 1',ex:[['latpd','main'],['cabrow','main'],['kneelpd','acc',4],['reardelt','acc',4],['shrug','acc',4],['cabcurl','acc',4]]},
 {id:'d5',name:'Legs A',ex:legs},
 {id:'d6',name:'Upper B',ex:[['dbohp','main'],['tbar','main'],['incdb','acc',4],['inccurl','acc',4],['skull','acc',4],['latcb','acc',4],['cabcrunch','abs',3]]},
 {id:'d7',name:'Lower B',ex:[['frontsq','main'],['dbrdl','acc',4],['adductor','acc',4],['legcurl','acc',4],['legext','acc',4],['legraise','abs',3]]},
 {id:'d8',name:'Push 2',sub:'Shoulder focus',ex:[['plohp','main'],['incdb','main'],['pecdeck','acc',4],['latcb','acc',4],['triext','acc',4]]},
 {id:'d9',name:'Pull 2',ex:[['csrow','main'],['salatpd','acc',4],['kneelpd','acc',4],['reardelt','acc',4],['shrug','acc',4],['cabcurl','acc',4]]},
 {id:'d10',name:'Legs B',ex:legs}
];
// Routines to choose from. All follow the same rules, and a lift keeps its weight across them (per exercise and kind).
// ULPPL edits are saved in plan/current.sessions, edits to the others in plan/current.custom[id].
const T=(id,name,ex,sub)=>({id,name,ex:ex.map(x=>x.slice()),...(sub?{sub}:{})}),m=x=>[x,'main'],a=(x,n=3,note)=>note?[x,'acc',n,note]:[x,'acc',n],ab=x=>[x,'abs',3];
const progs={
 ulppl:{name:'ULPPL',wk:2,days:'5 days a week',about:'Upper, lower, push, pull, legs. Everything trained twice over a two-week rotation.',sessions},
 fb2:{name:'Full body x2',days:'2 days a week',about:'The whole body in two sessions. Best when you can only get in once or twice.',sessions:[
  T('fb2a','Full Body A',[m('legpress'),m('chestpress'),m('cabrow'),a('legcurl'),a('latcb'),a('cabcurl'),ab('crunchmc')]),
  T('fb2b','Full Body B',[m('bbrdl'),m('plohp'),m('latpd'),a('legext'),a('chestfly'),a('triext'),ab('legraise')])]},
 fb3:{name:'Full body x3',days:'3 days a week',about:'Squat, hinge and leg press days, each with a push and a pull. Leave a rest day between them.',sessions:[
  T('fb3a','Full Body A',[m('squat'),m('chestpress'),m('latpd'),a('latcb'),a('cabcurl'),ab('crunchmc')]),
  T('fb3b','Full Body B',[m('bbrdl'),m('plohp'),m('csrow'),a('legext'),a('triext'),ab('legraise')]),
  T('fb3c','Full Body C',[m('legpress'),m('incdb'),m('cabrow'),a('legcurl'),a('reardelt'),a('preacher'),a('latmc')])]},
 ul:{name:'Upper / Lower',days:'4 days a week',about:'Two upper and two lower days. Everything twice a week with three rest days.',sessions:[
  T('ul1','Upper 1',[m('dbbench'),m('latpd'),a('sarow'),a('latmc'),a('preacher'),a('triext')],'Chest and back'),
  T('ul2','Lower 1',[m('squat'),a('dbrdl',4),a('legext'),a('adductor'),ab('crunchmc')],'Squat focus'),
  T('ul3','Upper 2',[m('plohp'),m('csrow'),a('incdb'),a('reardelt'),a('latcb'),a('inccurl'),a('skull')],'Shoulders and back'),
  T('ul4','Lower 2',[m('bbrdl'),m('legpress'),a('legcurl'),a('adductor'),ab('legraise')],'Hinge focus')]},
 ppl:{name:'Push / Pull / Legs',days:'3 to 6 days a week',about:'Six sessions. Run them all in a week, or three a week over a fortnight.',sessions:[
  T('ppl1','Push A',[m('chestpress'),m('seatedohp'),a('chestfly'),a('latcb',4),a('triext')],'Chest focus'),
  T('ppl2','Pull A',[m('latpd'),m('cabrow'),a('kneelpd'),a('reardelt'),a('cabcurl',4)],'Lat focus'),
  T('ppl3','Legs A',[m('squat'),a('dbrdl',4),a('legext'),a('adductor'),ab('crunchmc')],'Squat focus'),
  T('ppl4','Push B',[m('plohp'),m('incdb'),a('pecdeck'),a('latcb',4),a('skull')],'Shoulder focus'),
  T('ppl5','Pull B',[m('csrow'),m('tbar'),a('salatpd'),a('shrug'),a('preacher',4)],'Upper back focus'),
  T('ppl6','Legs B',[m('bbrdl'),m('legpress'),a('legcurl'),a('adductor'),ab('legraise')],'Hinge focus')]},
 split:{name:'Body part split',days:'5 days a week',about:'Your old Strong split: one or two muscles a day, with an arms and weak points day at the end.',sessions:[
  T('bp1','Back & Biceps',[m('tbar'),m('latpd'),a('csrow',4),a('kneelpd'),a('hammer',4),a('cabcurl')]),
  T('bp2','Chest & Triceps',[m('chestpress'),m('incdb'),a('chestfly',4),a('crossover'),a('triext',4),a('skull')]),
  T('bp3','Legs & Abs',[m('squat'),m('bbrdl'),a('legext',4),a('legcurl',4),a('adductor'),ab('crunchmc')]),
  T('bp4','Shoulders & Traps',[m('plohp'),a('latcb',4),a('dblat'),a('reardelt',4),a('shrug',4)]),
  T('bp5','Arms & Weak Points',[a('incmc',4),a('latmc'),a('salatpd'),a('preacher',4),a('triext',4),a('cabcurl'),ab('legraise')])]},
 arnold:{name:'Arnold split',days:'3 or 6 days a week',about:'Chest with back, shoulders with arms, then legs. Pairs opposite muscles, so it suits supersets.',sessions:[
  T('ar1','Chest & Back',[m('chestpress'),m('cabrow'),m('incdb'),a('latpd'),a('chestfly'),a('kneelpd')]),
  T('ar2','Shoulders & Arms',[m('plohp'),a('latcb',4),a('reardelt'),a('preacher'),a('triext'),a('hammer'),a('skull')]),
  T('ar3','Legs & Abs',[m('squat'),m('bbrdl'),a('legext'),a('legcurl'),a('adductor'),ab('crunchmc')])]}
};
// Male 1RM standards by bodyweight, kg (strengthlevel.com, read 25 Dec 2026). Dumbbells per hand.
const std={bw:[70,75,80],
 squat:[[62,86,116,149,185],[69,94,124,159,196],[75,101,132,168,206]],
 dbbench:[[16,24,35,48,62],[17,26,37,51,65],[19,28,40,53,68]],
 latpd:[[42,57,77,99,123],[44,61,81,104,128],[47,64,85,108,133]],
 legpress:[[90,139,202,277,359],[100,151,216,293,377],[109,162,230,309,395]],
 bbrdl:[[54,79,110,145,184],[60,85,117,154,194],[65,92,125,163,203]],
 frontsq:[[50,69,92,119,147],[54,74,98,126,155],[59,79,104,133,163]],
 chestpress:[[33,53,80,112,147],[36,57,85,117,154],[39,61,89,123,160]],
 dbohp:[[12,19,27,37,48],[14,21,29,40,51],[15,22,31,42,54]],
 cabrow:[[40,57,78,102,128],[44,61,83,107,134],[47,65,87,112,140]],
 tbar:[[31,49,72,99,129],[35,53,77,105,136],[38,58,82,111,143]],
 plohp:[[23,42,66,97,131],[26,46,71,103,138],[29,50,76,109,145]],
 incdb:[[18,25,34,45,56],[20,27,37,48,59],[22,29,39,50,62]]};
// How to cook: [appliance, longest minutes (for the order), time shown, what to do]. Mostly Asda or brand pack times; "about" means a guide.
// Luke's kitchen rules: meat is always from the fridge, only fish is from the freezer. Chicken in the oven, then reheated in the air fryer; steak and mince in a pan; frozen fish in the oven; breaded food in the air fryer; rice and jackets in the microwave; chopped potato in the air fryer.
const foil='200°C (180°C fan). Oil lightly, wrap in foil on a tray, middle of the oven.';
const keep=' Saving some? Cool it, get it in the fridge within 2 hours and eat it within 48 hours.';
const again=['Air fryer',10,'about 8–10 min','If it is already cooked and from the fridge: 180°C until steaming hot all the way through. Reheat once only.'];
food.H={
 chk:[['Oven',43,'35–40 min','Raw from the fridge: brown it in a hot pan for 3 min first, then 200°C (180°C fan). Rest for 5 min.'+keep],again],
 thigh:[['Oven',30,'25–30 min','Raw from the fridge: 200°C (180°C fan) on a tray, turn halfway. Rest for 5 min.'+keep],again],
 basa:[['Oven',28,'24–28 min','From frozen, '+foil]],cod:[['Oven',26,'23–26 min','From frozen, '+foil]],salmon:[['Oven',28,'23–28 min','From frozen, '+foil]],
 haddock:[['Oven',25,'23–25 min','From frozen, '+foil]],tunast:[['Oven',35,'32–35 min','From frozen, '+foil]],
 rump:[['Frying pan',8,'about 2–4 min each side','From the fridge, patted dry. Hot pan, a little oil. For a 2cm steak: about 2 min a side for rare, 3 for medium, 4 or more for well done. Brown the edges too, then rest 5 min.']],
 mince:[['Hob',8,'about 6–8 min','From the fridge: hot pan, 1 tsp oil. Break it up until browned with no pink left.'+keep]],
 turkey:[['Hob',10,'8–10 min','From the fridge: hot pan, a little oil, then medium heat. Stir often until browned with no pink left.'+keep]],
 prawn:[['Hob',5,'about 4–5 min','Defrost in the fridge first. High heat until pink and hot all the way through.']],
 ff:[['Air fryer',8,'8 min','From frozen, 200°C. No more than 8 at once, shake halfway.']],
 fillet:[['Air fryer',16,'16 min','From frozen, 180°C. No more than 2 at once, turn halfway.']],
 mball:[['Air fryer',8,'8 min','From the fridge, 200°C in a single layer. If yours are frozen, use the pack time.']],
 hash:[['Air fryer',15,'about 12–15 min','From frozen, 200°C. Turn halfway, until golden and hot in the middle.']],
 pot:[['Air fryer',25,'about 20–25 min','Chopped into 2–3cm pieces with the oil, 200°C. Shake halfway.']],
 jacket:[['Microwave',9,'about 8 min at 800W','Prick all over. 4 min, turn, 4 min more, stand for 1 min. Add 2–3 min for each extra potato. Soft right through to the middle.']],
 swp:[['Air fryer',20,'about 18–20 min','Wedges or chunks with the oil, 200°C. Shake halfway.']],
 rice:[['Microwave',2,'2 min at 700W, 90 sec at 900W','Squeeze the pouch, tear the corner, heat. Check your pouch, as basmati takes longer. Eat it straight away and don\u2019t reheat it.']],
 pasta:[['Hob',12,'about 10–12 min','Plenty of boiling water. Check the pack, as gluten-free pasta goes soft quickly.']],
 veg:[['Microwave',5,'about 4–5 min','From frozen, covered, with 1 tbsp water. Stir halfway, until piping hot.']],broc:[['Microwave',5,'about 4–5 min','From frozen, covered, with 1 tbsp water. Stir halfway, until piping hot.']],
 peas:[['Microwave',4,'about 3–4 min','From frozen, covered, with 1 tbsp water. Stir halfway, until piping hot.']],
 green:[['Microwave',5,'4½ min at 700W, 3½ min at 900W','From frozen, covered, with 1 tbsp water. Stir halfway, stand for 1 min.']],
 soya:[['Microwave',5,'5 min at 800W','From frozen, covered, with 2 tbsp water. Stir halfway. Or boil for 2 min. Never eat them raw.']],
 beans:[['Microwave',2,'about 2 min','Covered, stir halfway, until piping hot.']],tom:[['Hob',10,'about 10 min','Simmer gently.']],passata:[['Hob',10,'about 10 min','Simmer gently.']],
 egg:[['Microwave',3,'about 2–3 min','Scrambled: beat, then stir every 30 sec until set.']],bread:[['Toaster',2,'about 2 min','Use a clean or gluten-free toaster.']],
 wrap:[['Microwave',1,'about 15–20 sec','Just to soften.']],oats:[['Microwave',3,'about 3 min','With the milk in a big bowl. Stir halfway, stand for 1 min.']]};
food.J=['m5','f3','f7']; // jacket potato meals
food.N={m3:'Brown the mince, add the tomatoes and beans, then simmer for about 15 minutes.',m4:'Brown the mince, add the passata, then simmer for about 15 minutes while the pasta cooks.',m6:'Warm the passata in a pan while the meatballs cook, then stir them through.',m8:'Brown the turkey, add the tomatoes and beans, then simmer for about 15 minutes.',m9:'Brown the turkey, add the tomatoes and simmer for 5–10 minutes, then fill the wraps.',f10:'Cook the prawns last, then stir the hot veg, soya beans and rice through the pan.'};
// What can be swapped or added, by kind of meal. Swaps stay inside one group, so milk never becomes rice.
food.G={
 main:{Carbs:['rice','pot','swp','pasta','bread','wrap'],Protein:['chk','thigh','turkey','mince','rump','mball','salmon','cod','basa','haddock','prawn','tunast','tunacan','mack','sard','ff','fillet','egg','cott'],'Veg and beans':['veg','broc','peas','green','soya','salad','beans'],Sauce:['tom','passata'],Extras:['oil','mayo']},
 cooked:{'Eggs and protein':['egg','cott','haddock','salmon'],'Bread and potatoes':['bread','wrap','hash','pot'],'Beans and veg':['beans','tom','veg','salad'],Extras:['oil','mayo']},
 sweet:{Cereal:['flakes','oats'],'Milk and yoghurt':['milk','skyr'],Fruit:['banana','berries'],Toppings:['honey','pb','nuts','cash'],'Protein powder':['whey']},
 snack:{'Milk and yoghurt':['milk','skyr','cott'],Fruit:['banana','berries'],'Nuts and crunch':['nuts','cash','pretz','rcake'],Toppings:['honey','pb'],Protein:['whey','phd','egg']}};
// Usual portion when something is swapped in or added (1 if not listed), and things counted in whole ones
food.D={pot:3,swp:3,bread:2,wrap:2,hash:3,chk:2,thigh:2,turkey:2,mince:2,rump:2,mball:6,cod:2,basa:2,haddock:2,prawn:2,tunast:1.5,ff:5,fillet:2,egg:3,cott:2,veg:1.5,tom:2,passata:2,milk:3,skyr:3,flakes:2,rcake:2};
// Shopping: ingredient -> [aisle, name, kind, amount per menu unit, word]. kind g | ml | n (count) | p (whole packs) | c (cupboard, no amount)
food.A={v:'Fruit and veg',m:'Meat',d:'Dairy and eggs',g:'Free from and cereal',t:'Tins, rice and sauces',s:'Snacks',c:'Check the cupboard',f:'Frozen'};
food.S={banana:['v','Bananas','n',1],berries:['v','Berries','g',80],pot:['v','Potatoes','g',100],swp:['v','Sweet potatoes','g',100],salad:['v','Salad','n',1,'portion'],
 chk:['m','Chicken breast','g',100],thigh:['m','Chicken thigh fillets','g',100],turkey:['m','Turkey mince (2%)','g',100],mince:['m','Beef mince (5%)','g',100],rump:['m','Rump steak','g',100],mball:['m','Gluten-free meatballs','n',1],
 skyr:['d','Arla Skyr natural','g',100],milk:['d','Semi-skimmed milk','ml',100],egg:['d','Large eggs','n',1],cott:['d','Cottage cheese','g',100],
 bread:['g','Schär gluten-free bread','n',1,'slice'],wrap:['g','Gluten-free wraps','n',1],pasta:['g','Gluten-free pasta','g',100],flakes:['g','GF honey nut flakes','g',30],oats:['g','Quaker gluten-free oats','g',50],pretz:['g','Gluten-free pretzels','g',20],
 beans:['t','Branston beans','p',.5,'tin'],tunacan:['t','Tuna','p',1,'tin'],mack:['t','Mackerel in tomato','p',1,'tin'],sard:['t','Sardines in tomato','p',1,'tin'],tom:['t','Chopped tomatoes (400g)','p',.25,'tin'],passata:['t','Passata (500g)','p',.2,'carton'],rice:['t','Ben\u2019s rice','p',1,'pouch'],
 nuts:['s','Peanuts','g',20],cash:['s','Cashews','g',20],rcake:['s','Rice cakes','n',1],phd:['s','PhD Smart Bars','n',1],
 honey:['c','Honey','c'],oil:['c','Oil','c'],mayo:['c','Light mayo','c'],pb:['c','Peanut butter','c'],whey:['c','MyProtein whey, vanilla','c'],
 veg:['f','Mixed veg','g',100],broc:['f','Broccoli','g',100],peas:['f','Peas','g',100],green:['f','Green beans','g',100],soya:['f','Soya beans','g',100],hash:['f','Gluten-free hash browns','n',1],ff:['f','Gluten-free fish fingers','n',1],fillet:['f','Gluten-free breaded fish fillets','n',1],salmon:['f','Salmon fillets','n',1],basa:['f','Basa fillets','g',100],cod:['f','Cod fillets','g',100],haddock:['f','Smoked white fish fillets','g',100],tunast:['f','Tuna steaks','g',100],prawn:['f','Raw king prawns','g',100]};
food.W=['bread','wrap','hash','mball','ff','fillet','egg','rcake'];
globalThis.PLAN={v:1,ex,sessions,progs,std,food:{...food,
 slots:[['b','Breakfast'],['l','Lunch'],['d','Dinner'],['t','Tea'],['s','Snacks']],
 targets:{k:2850,p:160,c:385,f:75}}};
})();
