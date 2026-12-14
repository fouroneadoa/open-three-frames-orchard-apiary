// Four story frames of one golden-afternoon orchard apiary.
// One mechanism everywhere: each opened frame +12 honey and +13% queen risk;
// smoking and closing banks the purse +18 secured. Score is always
// banked honey x20 + routed foes x120 + hives held x300 (+ par/keepers at end).
import {rr,txt,grain,panel,plate,person,honeyFrame,hive,bees,tree,sunflower,bear,wasp,critter,rng} from './art.js';

export const KEEPERS=[
 {name:'Lina',role:'queen-keeper',skill:'Smoke Veil',suit:'#e8890c',hair:'#3a2110',scarf:'#b83a2e',bun:true,skin:'#c97e4e'},
 {name:'Mateo',role:'frame-lifter',skill:'Honey Frame',suit:'#2e7d6b',hair:'#1d1d24',scarf:'#f6c453',skin:'#a86438'},
 {name:'June',role:'bee-whisperer',skill:'Bee Brush',suit:'#c94f7c',hair:'#7a3a16',scarf:'#fff0d8',braid:true,skin:'#f2b98a'},
 {name:'Rosa',role:'orchard guard',skill:'Sunflower Screen',suit:'#7a4a9e',hair:'#241118',scarf:'#f6b73c',bun:true,skin:'#8a5632'},
 {name:'Theo',role:'ladder runner',skill:'Orchard Ladder',suit:'#2e5f9e',hair:'#d9a441',scarf:'#e8f2ff',skin:'#f2c49a'},
 {name:'Mina',role:'queen catcher',skill:'Queen Cage',suit:'#4c8a3a',hair:'#101418',scarf:'#ffd9e0',braid:true,skin:'#d99a68'}];
export const FOES=[
 {name:'Bruno Bear',hp:24},{name:'Wasp Queen Vex',hp:16},{name:'Hornet Pip',hp:9},
 {name:'Crow Kett',hp:8},{name:'Fox Sable',hp:11},{name:'Badger Moss',hp:13}];
export const PRESETS=[
 {score:'3,120',turn:'7/14',routed:'9/18',hives:'2/5',purse:72,banked:72,clock:2},
 {score:'4,140',turn:'9/14',routed:'11/18',hives:'3/5',purse:96,banked:96,clock:2},
 {score:'5,100',turn:'11/14',routed:'13/18',hives:'3/5',purse:132,banked:132,clock:1},
 {score:'7,200',turn:'14/14',routed:'15/18',hives:'5/5',purse:168,banked:168,clock:0}];

function fit(c,s,x,y,size,color,maxW,align='center'){
  let z=size;c.font=`800 ${z}px Georgia,serif`;
  while(c.measureText(s).width>maxW&&z>20){z-=2;c.font=`800 ${z}px Georgia,serif`;}
  txt(c,s,x,y,z,color,align,800);return z;}
function topStrip(c,p,title){
  c.fillStyle='#3d2c14';c.fillRect(0,0,1280,54);
  c.fillStyle='#f6b73c';c.fillRect(0,54,1280,4);
  txt(c,title,22,36,21,'#fff3d0');
  txt(c,`SCORE ${p.score}   TURN ${p.turn}   ROUTED ${p.routed}   HIVES ${p.hives}   BANKED ${p.banked}`,
    1258,36,20,'#ffd98a','right');}
function headline(c,main,sub,size=54){
  panel(c,18,66,1244,94,'#fff3d0','#b83a2e',4);
  fit(c,main,640,122,size,'#40260e',1190);
  txt(c,sub,640,150,21,'#8a3a12','center');}
function footer(c,line1,line2){
  c.fillStyle='#3d2c14';rr(c,18,722,1244,62,14);c.fill();
  txt(c,line1,640,750,20,'#fff3d0','center');
  txt(c,line2,640,776,16,'#ffd98a','center',600);}
function world(c,seed=5){
  const g=c.createLinearGradient(0,160,0,730);
  g.addColorStop(0,'#ffe9b8');g.addColorStop(.42,'#ffd98f');g.addColorStop(.62,'#cfe0a0');g.addColorStop(1,'#7fae4e');
  c.fillStyle=g;c.fillRect(0,160,1280,562);
  // sun low at left, rays; every shadow in the game falls to the right
  c.save();c.translate(112,252);c.fillStyle='rgba(255,190,70,.35)';
  for(let i=0;i<12;i++){c.rotate(Math.PI/6);c.beginPath();c.moveTo(0,0);c.lineTo(210,-16);c.lineTo(210,16);c.closePath();c.fill();}
  c.restore();
  c.fillStyle='#ffdf7e';c.beginPath();c.arc(112,252,52,0,7);c.fill();
  c.strokeStyle='#e8890c';c.lineWidth=5;c.stroke();
  // far hills in warm haze (atmospheric perspective)
  c.fillStyle='rgba(150,170,120,.55)';c.beginPath();c.moveTo(0,392);
  c.quadraticCurveTo(260,300,520,372);c.quadraticCurveTo(820,300,1280,380);c.lineTo(1280,470);c.lineTo(0,470);c.closePath();c.fill();
  c.fillStyle='rgba(110,150,84,.65)';c.beginPath();c.moveTo(0,440);
  c.quadraticCurveTo(380,368,760,428);c.quadraticCurveTo(1040,384,1280,436);c.lineTo(1280,520);c.lineTo(0,520);c.closePath();c.fill();
  c.fillStyle='rgba(255,248,225,.85)';
  for(const[cx,cy,cs]of[[300,205,1],[700,190,.8],[1080,215,.9]]){
    c.beginPath();c.ellipse(cx,cy,62*cs,20*cs,0,0,7);c.ellipse(cx+42*cs,cy+6*cs,44*cs,16*cs,0,0,7);
    c.ellipse(cx-44*cs,cy+7*cs,40*cs,15*cs,0,0,7);c.fill();}
  c.strokeStyle='rgba(90,60,25,.8)';c.lineWidth=2.5;c.lineCap='round';
  for(const[bx,by]of[[520,215],[565,198],[905,205]]){
    c.beginPath();c.moveTo(bx-11,by);c.quadraticCurveTo(bx-4,by-8,bx,by);
    c.quadraticCurveTo(bx+4,by-8,bx+11,by);c.stroke();}
  txt(c,'FAR HILLS · late gold',1050,300,16,'rgba(90,70,30,.75)','center',600);
  // mid orchard tree rows
  tree(c,70,470,190,11);tree(c,330,452,168,12);tree(c,590,462,180,13);
  tree(c,845,450,164,14);tree(c,1105,466,186,15);tree(c,1245,452,150,16);
  grain(c,0,160,1280,562,900,seed,.07);}
function tiles(c,x,y,cols,rows,w,h,labels=[]){
  const colsArr=['#a8c86a','#97bd58','#b7d47e','#8fb44f'];
  for(let r=0;r<rows;r++)for(let col=0;col<cols;col++){
    const tx=x+col*w,ty=y+r*h;
    c.fillStyle=colsArr[(r+col)%4];rr(c,tx+3,ty+3,w-6,h-6,12);c.fill();
    c.strokeStyle='rgba(70,90,30,.55)';c.lineWidth=2.5;rr(c,tx+3,ty+3,w-6,h-6,12);c.stroke();
    c.fillStyle='rgba(255,240,180,.28)';rr(c,tx+8,ty+7,w*.34,12,6);c.fill();
    const tr=rng(100+r*17+col*31);
    c.strokeStyle='rgba(70,110,40,.6)';c.lineWidth=2;
    for(let i=0;i<6;i++){const gx=tx+14+tr()*(w-28),gy=ty+h-12-tr()*16;
      c.beginPath();c.moveTo(gx,gy);c.lineTo(gx-3,gy-9);c.moveTo(gx,gy);c.lineTo(gx+3,gy-11);c.stroke();}
    for(let i=0;i<3;i++){const fx=tx+16+tr()*(w-32),fy=ty+30+tr()*(h-44);
      c.fillStyle=['#fff3d0','#f2a7c3','#ffd98a'][i%3];c.beginPath();c.arc(fx,fy,3.4,0,7);c.fill();
      c.fillStyle='#e8890c';c.beginPath();c.arc(fx,fy,1.5,0,7);c.fill();}
    const lab=labels[r*cols+col];
    if(lab)txt(c,lab,tx+12,ty+24,15,'rgba(52,66,20,.85)');}
  grain(c,x,y,cols*w,rows*h,650,23,.08);}
function keeperAt(c,i,x,y,h,pose='point'){
  const k=KEEPERS[i];person(c,x,y,h,{...k,pose});
  plate(c,k.name,x,y+16,'#fff6dc','#40260e',16);}
function foePlate(c,i,x,y){plate(c,`${FOES[i].name.split(' ')[0]} ${FOES[i].hp} HP`,x,y+16,'#5b2a1a','#ffe9c9',15);}
function speech(c,x,y,w,s1,s2){
  panel(c,x,y,w,66,'#ffffff','#40260e',3);
  c.fillStyle='#ffffff';c.beginPath();c.moveTo(x+40,y+64);c.lineTo(x+18,y+92);c.lineTo(x+74,y+64);c.closePath();c.fill();
  txt(c,s1,x+w/2,y+28,19,'#40260e','center');
  txt(c,s2,x+w/2,y+53,19,'#40260e','center');}

// Action HUD strip under the grid: selected keeper, three priced buttons,
// turn order + two named log lines. All text >=14px, nothing overlaps.
function hud(c,bank,quote,log1,log2){
  panel(c,18,618,1244,96,'#3d2c14','#f6b73c',3);
  // selected keeper card
  panel(c,30,628,292,76,'#fff6dc','#b83a2e',3);
  person(c,66,696,56,{...KEEPERS[0],pose:'point'});
  txt(c,'SELECTED · Lina 18 HP',104,652,18,'#b83a2e');
  txt(c,'MOVE 4 · RANGE 2 · HIT 85%',104,676,15,'#40260e');
  txt(c,quote,104,697,14,'#8a3a12');
  // three priced action buttons (same prices as the decision panel)
  const btns=[['1 SMOKE + CLOSE',`bank ${bank} secured ✓`,'#2e6b3a'],
    ['2 OPEN 1 FRAME','+12 honey · risk 13%','#8a5a10'],
    ['3 OPEN 3 FRAMES','+36 honey · risk 39%','#b83a2e']];
  btns.forEach((b,i)=>{const x=332+i*198;
    panel(c,x,628,190,76,'#fff6dc',b[2],4);
    txt(c,b[0],x+95,660,17,b[2],'center');
    txt(c,b[1],x+95,688,15,'#40260e','center');});
  // turn order + event log
  panel(c,928,628,322,76,'#2c1e0e','#f6b73c',2);
  txt(c,'TURN Lina→Mateo→June→Rosa→Theo→Mina',942,650,14,'#ffd98a');
  txt(c,log1,942,674,15,'#fff3d0');
  txt(c,log2,942,697,15,'#ffb26b');}
// Winding dirt path + flower drifts so no tile reads empty.
function pathFlowers(c){
  c.strokeStyle='rgba(214,178,110,.85)';c.lineWidth=26;c.lineCap='round';
  c.beginPath();c.moveTo(20,602);c.quadraticCurveTo(300,566,520,592);
  c.quadraticCurveTo(700,612,862,584);c.stroke();
  c.strokeStyle='rgba(150,110,55,.5)';c.lineWidth=3;c.setLineDash([14,18]);
  c.beginPath();c.moveTo(20,602);c.quadraticCurveTo(300,566,520,592);
  c.quadraticCurveTo(700,612,862,584);c.stroke();c.setLineDash([]);
  const r=rng(57);
  for(let i=0;i<70;i++){const fx=36+r()*812,fy=432+r()*168;
    c.fillStyle=['#fff3d0','#f2a7c3','#ffd98a','#e8890c'][i%4];
    c.beginPath();c.arc(fx,fy,3.6,0,7);c.fill();
    c.fillStyle='#b83a2e';c.beginPath();c.arc(fx,fy,1.6,0,7);c.fill();}
}

function frame0(c,st){
  const p=PRESETS[0];world(c);
  topStrip(c,p,'OPEN 3 FRAMES · ORCHARD APIARY');
  headline(c,'OPEN 3: +36 HONEY, 39% LOSE THE QUEEN',
    'three frames open · SMOKE + CLOSE NOW: 72 + 18 = 90 SECURED · open: 72 + 36 = 108 at risk',56);
  sunflower(c,24,612,118);sunflower(c,868,612,132);
  tiles(c,28,424,6,3,138,62);
  pathFlowers(c);
  // props filling tiles: orchard ladder (Theo), apiary gate (Mina), stone well
  c.strokeStyle='#8a5a20';c.lineWidth=6;c.lineCap='round';
  c.beginPath();c.moveTo(282,484);c.lineTo(306,404);c.moveTo(318,484);c.lineTo(342,404);c.stroke();
  c.lineWidth=5;for(let i=0;i<4;i++){c.beginPath();c.moveTo(289+i*6,462-i*20);c.lineTo(325+i*6,462-i*20);c.stroke();}
  c.lineWidth=7;c.beginPath();c.moveTo(322,484);c.lineTo(322,416);c.moveTo(424,484);c.lineTo(424,416);
  c.moveTo(314,424);c.lineTo(432,424);c.stroke();
  c.fillStyle='#9a958c';rr(c,700,456,52,28,6);c.fill();c.strokeStyle='#5d574e';c.lineWidth=2.5;rr(c,700,456,52,28,6);c.stroke();
  c.strokeStyle='#8a5a20';c.lineWidth=5;c.beginPath();c.moveTo(704,456);c.lineTo(704,428);c.moveTo(748,456);c.lineTo(748,428);c.stroke();
  c.fillStyle='#b83a2e';c.beginPath();c.moveTo(694,430);c.lineTo(726,412);c.lineTo(758,430);c.closePath();c.fill();
  hive(c,468,484,86,'#f0e2c4','#2e7d6b');
  hive(c,606,546,86,'#f6e8c8','#b83a2e');
  // every keeper and foe on the map (Theo, Fox, Badger included)
  person(c,97,482,84,{...KEEPERS[1],pose:'point'});
  person(c,395,482,84,{...KEEPERS[5],pose:'point'});
  critter(c,680,482,68,'crow');
  critter(c,812,540,54,'badger');
  wasp(c,455,544,76,true);
  critter(c,649,594,62,'fox');
  wasp(c,511,594,64);
  person(c,97,594,110,{...KEEPERS[3],pose:'point'});
  person(c,400,594,104,{...KEEPERS[2],pose:'point'});
  bear(c,742,594,132);
  person(c,787,482,84,{...KEEPERS[4],pose:'point'}); // Theo, top-right tile
  // hero moment: Lina, 200px foreground, holding the dripping third frame
  person(c,205,612,200,{...KEEPERS[0],pose:'frame'});
  honeyFrame(c,272,440,108,84);
  bees(c,320,420,170,11);
  wasp(c,452,318,72,true);
  speech(c,500,196,330,'“Three frames, then we smoke —','the queen stays with us.”');
  // all name plates last, clear of roofs and heads
  plate(c,'Apple Row',150,404,'#fff6dc','#40260e',15);
  plate(c,'Apiary Gate',373,378,'#fff6dc','#40260e',15);
  plate(c,'Stone Well',760,378,'#fff6dc','#40260e',15);
  plate(c,'Hive-2 Poppy',511,390,'#fff6dc','#40260e',15);
  plate(c,'Hive-3 Thyme',649,452,'#fff6dc','#40260e',15);
  plate(c,'Queen Mia',452,342,'#f6c453','#40260e',16);
  plate(c,'Mateo',97,498,'#fff6dc','#40260e',16);
  plate(c,'Theo 11 HP',787,498,'#fff6dc','#40260e',15);
  plate(c,'Mina',395,492,'#fff6dc','#40260e',16);
  plate(c,'Crow 8 HP',680,424,'#5b2a1a','#ffe9c9',15);
  plate(c,'Vex 16 HP',455,560,'#5b2a1a','#ffe9c9',15);
  plate(c,'Badger 13 HP',800,556,'#5b2a1a','#ffe9c9',15);
  plate(c,'Rosa',97,610,'#fff6dc','#40260e',16);
  plate(c,'Lina 18 HP',205,612,'#b83a2e','#fff3d0',16);
  plate(c,'June',400,610,'#fff6dc','#40260e',16);
  plate(c,'Hornet 9 HP',511,610,'#5b2a1a','#ffe9c9',15);
  plate(c,'Fox 11 HP',630,610,'#5b2a1a','#ffe9c9',15);
  plate(c,'Bruno 24 HP',758,610,'#5b2a1a','#ffe9c9',15);
  if(st&&st.selected!=null){const kp=(st.kpos&&st.kpos[st.selected])||
      [[205,612],[97,482],[400,594],[97,594],[787,482],[395,482]][st.selected];
    c.strokeStyle='#ffffff';c.lineWidth=5;
    c.beginPath();c.ellipse(kp[0],kp[1]+4,54,15,0,0,7);c.stroke();
    c.strokeStyle='#b83a2e';c.lineWidth=2.5;
    c.beginPath();c.ellipse(kp[0],kp[1]+4,62,18,0,0,7);c.stroke();}
  // decision panel
  panel(c,892,172,370,262,'#fff6dc','#b83a2e',4);
  txt(c,'THE PRICED DECISION — TURN 7',910,200,20,'#b83a2e');
  txt(c,'1  SMOKE + CLOSE',910,232,20,'#2e6b3a');
  txt(c,'72 + 18 = 90 secured · queen safe',934,256,18,'#40260e');
  txt(c,'2  OPEN 1 FRAME',910,290,20,'#8a5a10');
  txt(c,'72 + 12 = 84 purse · 13% queen risk',934,314,18,'#40260e');
  txt(c,'3  OPEN 3 FRAMES',910,348,20,'#b83a2e');
  txt(c,'72 + 36 = 108 purse',934,372,18,'#40260e');
  txt(c,'3 × 13% = 39% queen leaves',934,394,18,'#b83a2e');
  txt(c,'AUDIT 72×20+9×120+2×300 = 3,120 ✓',910,422,17,'#8a5a10');
  // intent + clock
  panel(c,892,442,370,168,'#3d2c14','#f6b73c',3);
  txt(c,'INTENTS · CLOCK 2 TURNS',910,470,20,'#ffd98a');
  txt(c,'Bruno Bear reaches Hive-3 Thyme',910,496,18,'#fff3d0');
  txt(c,'in 2 turns → smash, lose 42 honey',910,518,18,'#ffb26b');
  txt(c,'unless Lina smokes it first.',910,540,18,'#fff3d0');
  txt(c,'Wasp Queen Vex stings June for 7.',910,564,18,'#fff3d0');
  txt(c,'June Bee Brush · Mateo Honey Frame',910,590,17,'#fff3d0');
  hud(c,90,'Smoke Veil — “Queen stays.”',
    '▸ Theo crossed Clover Path · Ladder Bay','▸ Mina Queen Cage · Poppy Patch');
  footer(c,st&&st.msg?st.msg:'Lina holds the third frame — +36 honey, but 39% the queen leaves. Smoke banks 90.',
    'ONE RULE: each frame +12 honey, +13% queen risk · smoke banks purse +18 · Bee Lane · keys 1/2/3 · B · Space');}

function frame1(c,st){
  const p=PRESETS[1];world(c,6);
  topStrip(c,p,'CHOOSE THE NEXT HIVE · ORCHARD APIARY');
  headline(c,'SMOKE SAFE FOR 114 — OR OPEN RICH FOR 132?',
    'banked 96 + 18 = 114 secured   ·   open 3: 96 + 36 = 132, queen risk 39%',46);
  tiles(c,28,238,6,3,204,118,['','','','','','',
    '','APIARY GATE','','','','',
    '','LADDER BAY','','','','']);
  {const r=rng(71); // flower drifts + dirt path so no big tile reads empty
   c.strokeStyle='rgba(214,178,110,.8)';c.lineWidth=24;c.lineCap='round';
   c.beginPath();c.moveTo(16,578);c.quadraticCurveTo(420,540,820,572);
   c.quadraticCurveTo(1050,590,1264,560);c.stroke();
   for(let i=0;i<110;i++){const fx=36+r()*1208,fy=248+r()*338;
     c.fillStyle=['#fff3d0','#f2a7c3','#ffd98a','#e8890c'][i%4];
     c.beginPath();c.arc(fx,fy,3.8,0,7);c.fill();
     c.fillStyle='#b83a2e';c.beginPath();c.arc(fx,fy,1.7,0,7);c.fill();}}
  hive(c,76,470,112,'#f0e2c4','#2e7d6b');plate(c,'Hive-1 Clover',132,492);
  hive(c,484,470,112,'#f6e8c8','#b83a2e');plate(c,'Hive-2 Poppy',540,492);
  hive(c,892,470,112,'#f0e2c4','#7a4a9e');plate(c,'Hive-3 Thyme',900,492);
  keeperAt(c,0,336,348,122,'frame');honeyFrame(c,398,262,92,72);
  keeperAt(c,1,132,348,112);keeperAt(c,2,540,348,110);keeperAt(c,3,744,348,112);
  keeperAt(c,4,948,348,110);keeperAt(c,5,1152,348,112);
  wasp(c,744,486,88,true);plate(c,'Wasp 16 HP',744,502,'#5b2a1a','#ffe9c9',15);
  critter(c,1180,460,84,'crow');foePlate(c,3,1180,460);
  critter(c,132,584,86,'badger');foePlate(c,5,132,584);
  critter(c,540,584,88,'fox');foePlate(c,4,540,584);
  wasp(c,744,592,76);foePlate(c,2,744,592);
  bear(c,1050,592,162);foePlate(c,0,1050,592);
  // props on the two empty tiles: apiary gate + orchard ladder
  c.strokeStyle='#8a5a20';c.lineWidth=8;c.lineCap='round';
  c.beginPath();c.moveTo(300,470);c.lineTo(300,392);c.moveTo(392,470);c.lineTo(392,392);
  c.moveTo(292,400);c.lineTo(400,400);c.stroke();
  c.lineWidth=6;c.beginPath();c.moveTo(306,588);c.lineTo(348,492);c.moveTo(366,588);c.lineTo(408,492);c.stroke();
  c.lineWidth=5;for(let i=0;i<4;i++){c.beginPath();c.moveTo(316+i*10,564-i*24);c.lineTo(376+i*10,564-i*24);c.stroke();}
  speech(c,470,164,340,'“Hive-3 is heavy, Lina —','smoke it or open it?”');
  hud(c,114,'Smoke Veil — “Hive-3 is heavy.”',
    '▸ Theo set the Ladder Bay','▸ Bruno circled Hive-3 · clock 2');
  footer(c,'Audit 96×20 + 11×120 + 3×300 = 4,140 ✓ · Bruno reaches Hive-3 in 2 turns unless Lina smokes it.',
    'Click a keeper, then a tile to move or a foe to strike · 1/2/3 choose the price · B smoke · Space end turn · R restart');}

function frame2(c,st){
  const p=PRESETS[2];world(c,7);
  topStrip(c,p,'ONE TURN TO THE SMASH · ORCHARD APIARY');
  headline(c,'BRUNO IS 1 TURN FROM HIVE-3 — SMOKE OR LOSE 42',
    'smoke now: 132 + 18 = 150 secured   ·   wait: Bruno smashes Hive-3, −42 honey',46);
  tiles(c,28,424,6,3,138,62);
  pathFlowers(c);
  hive(c,500,610,110,'#f6e8c8','#b83a2e');
  person(c,97,482,84,{...KEEPERS[1],pose:'point'});
  person(c,373,482,84,{...KEEPERS[3],pose:'point'});
  person(c,455,482,84,{...KEEPERS[5],pose:'point'});
  critter(c,90,594,62,'badger');
  person(c,400,594,104,{...KEEPERS[2],pose:'point'});
  wasp(c,640,500,72,true);
  // Lina smoking, big foreground, left of the hive
  person(c,205,612,200,{...KEEPERS[0],pose:'smoke'});
  c.fillStyle='#8a5a20';rr(c,292,522,48,56,10);c.fill();
  c.fillStyle='#5d3719';c.beginPath();c.moveTo(292,522);c.lineTo(316,494);c.lineTo(340,522);c.closePath();c.fill();
  const r=rng(31);for(let i=0;i<9;i++){c.fillStyle=`rgba(255,252,240,${.75-i*.06})`;
    c.beginPath();c.arc(362+i*20,492-i*11+(r()-.5)*14,15+i*4,0,7);c.fill();}
  txt(c,'SMOKE!',470,438,30,'#5b3418','center',800);
  speech(c,120,196,340,'“Smoke first, Bruno —','this hive is not your lunch.”');
  // Bruno huge, paw raised, right side
  bear(c,735,612,205);
  sunflower(c,24,612,118);
  plate(c,'Apple Row',150,404,'#fff6dc','#40260e',15);
  plate(c,'Mateo',97,498,'#fff6dc','#40260e',16);
  plate(c,'Rosa',373,498,'#fff6dc','#40260e',16);
  plate(c,'Mina',455,498,'#fff6dc','#40260e',16);
  plate(c,'Vex 16 HP',640,516,'#5b2a1a','#ffe9c9',15);
  plate(c,'Badger 13 HP',80,610,'#5b2a1a','#ffe9c9',14);
  plate(c,'Lina · Smoke Veil',215,612,'#b83a2e','#fff3d0',16);
  plate(c,'June',400,610,'#fff6dc','#40260e',16);
  plate(c,'Hive-3 · 42 inside',555,600,'#b83a2e','#fff3d0',16);
  plate(c,'Bruno 24 HP',735,610,'#5b2a1a','#ffe9c9',15);
  c.fillStyle='#b83a2e';c.beginPath();c.arc(1146,300,66,0,7);c.fill();
  c.strokeStyle='#fff3d0';c.lineWidth=6;c.stroke();
  txt(c,'1',1146,318,54,'#ffffff','center',800);
  txt(c,'TURN',1146,348,22,'#ffffff','center',800);
  panel(c,892,428,370,112,'#3d2c14','#f6b73c',3);
  txt(c,'INTENT — CLOCK 1 TURN',910,454,20,'#ffd98a');
  txt(c,'Bruno Bear smashes Hive-3 Thyme',910,478,18,'#fff3d0');
  txt(c,'next turn → lose 42 honey.',910,500,18,'#ffb26b');
  txt(c,'Wasp Queen Vex stings June for 7.',910,524,18,'#fff3d0');
  panel(c,892,548,370,62,'#fff6dc','#2e6b3a',4);
  txt(c,'SMOKE NOW (B) · 132 + 18 = 150 secured',910,576,18,'#2e6b3a');
  txt(c,'AUDIT 132×20+13×120+3×300 = 5,100 ✓',910,600,16,'#40260e');
  hud(c,150,'Smoke Veil — “Not your lunch.”',
    '▸ Lina lit the Smoke Veil','▸ Bruno raised his paw · clock 1');
  footer(c,'The priced choice at the cliff edge: bank 150 now, or gamble the 42 inside Hive-3 against Bruno’s paw.',
    'ONE RULE: each frame +12 honey, +13% queen risk · smoke + close banks purse +18 · B smoke · Space end turn');}

function frame3(c,st){
  const p=PRESETS[3];world(c,8);
  topStrip(c,p,'THE ORCHARD HOLDS · ORCHARD APIARY');
  headline(c,'THE QUEEN STAYS — EVERY HIVE HELD',
    'Queen Mia never left · Bruno went home hungry · 5 of 5 hives standing',46);
  // trophy: golden hive cup
  c.fillStyle='rgba(255,220,120,.45)';c.beginPath();c.arc(330,430,190,0,7);c.fill();
  hive(c,245,560,170,'#f6e8c8','#b83a2e');
  c.strokeStyle='#c9930a';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.arc(238,452,52,Math.PI*.55,Math.PI*1.45);c.stroke();
  c.beginPath();c.arc(422,452,52,-Math.PI*.45,Math.PI*.45);c.stroke();
  wasp(c,330,356,104,true);plate(c,'Queen Mia · stayed',330,382,'#f6c453','#40260e',17);
  txt(c,'★',330,640,54,'#c9930a','center',800);
  plate(c,'Hive-5 Linden · last held',330,686,'#fff6dc','#40260e',16);
  keeperAt(c,4,138,498,112,'cheer');keeperAt(c,5,522,498,112,'cheer');
  keeperAt(c,0,110,700,152,'cheer');keeperAt(c,1,215,700,138,'cheer');
  keeperAt(c,2,448,700,138,'cheer');keeperAt(c,3,540,700,142,'cheer');
  sunflower(c,28,716,150);
  panel(c,640,190,612,238,'#fff6dc','#c9930a',5);
  txt(c,'FINAL SCORE',946,240,26,'#8a5a10','center',800);
  txt(c,'7,200',946,336,100,'#40260e','center',800);
  txt(c,'GRADE A · par 6,800 beaten by 400',946,382,21,'#2e6b3a','center');
  const rows=[['Honey banked 168 × 20','3,360'],['Foes routed 15 × 120','1,800'],
    ['Hives held 5 × 300','1,500'],['Keepers standing 6 × 40','240'],['Par bonus (14 turns)','300']];
  panel(c,640,444,612,258,'#3d2c14','#f6b73c',3);
  rows.forEach((r,i)=>{txt(c,r[0],672,484+i*34,20,'#fff3d0');
    txt(c,r[1],1218,484+i*34,20,'#ffd98a','right');});
  txt(c,'3,360 + 1,800 + 1,500 + 240 + 300 = 7,200 ✓',946,682,20,'#ffd98a','center');
  footer(c,'168 honey banked frame by frame — every +12 was priced against the queen, and the queen stayed.',
    'OPEN 3 FRAMES · 6 keepers · 6 foe kinds · 5 hives · 14 turns · click / keys 1-3 / B / Space · R restart');}

export function drawScene(c,shot,st={}){
  c.clearRect(0,0,1280,800);
  [frame0,frame1,frame2,frame3][shot](c,st);
  grain(c,0,0,1280,800,500,99,.045);}
