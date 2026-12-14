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

function frame0(c,st){
  const p=PRESETS[0];world(c);
  topStrip(c,p,'OPEN 3 FRAMES · ORCHARD APIARY');
  headline(c,'OPEN 3: +36 HONEY, 39% LOSE THE QUEEN',
    'three frames open · SMOKE + CLOSE NOW: 72 + 18 = 90 SECURED · open: 72 + 36 = 108 at risk',56);
  sunflower(c,24,716,132);sunflower(c,868,716,148);
  plate(c,'Apple Row',150,404,'#fff6dc','#40260e',15);
  plate(c,'Sunflower Wall',442,404,'#fff6dc','#40260e',15);
  plate(c,'Stone Well',724,404,'#fff6dc','#40260e',15);
  tiles(c,28,428,6,3,138,92);
  hive(c,318,590,104,'#f0e2c4','#2e7d6b');plate(c,'Hive-2 Poppy',370,472,'#fff6dc','#40260e',15);
  hive(c,588,618,112,'#f6e8c8','#b83a2e');
  keeperAt(c,1,97,512,104);keeperAt(c,5,649,512,102);
  critter(c,787,508,82,'crow');foePlate(c,3,787,508);
  wasp(c,511,596,92,true);plate(c,'Vex 16 HP',540,612,'#5b2a1a','#ffe9c9',15);
  keeperAt(c,3,110,700,138);keeperAt(c,2,435,700,142);
  wasp(c,580,688,82);foePlate(c,2,580,688);
  bear(c,742,700,158);foePlate(c,0,742,700);
  // hero moment: Lina, 238px, holding the dripping third frame
  person(c,245,712,238,{...KEEPERS[0],pose:'frame'});
  honeyFrame(c,312,492,124,98);
  plate(c,'Lina 18 HP',245,714,'#b83a2e','#fff3d0',16);
  bees(c,340,470,190,11);
  wasp(c,452,318,72,true);plate(c,'Queen Mia',452,342,'#f6c453','#40260e',16);
  speech(c,500,196,330,'“Three frames, then we smoke —','the queen stays with us.”');
  if(st&&st.selected!=null){const kp=(st.kpos&&st.kpos[st.selected])||
      [[208,712],[97,512],[373,512],[511,512],[649,512],[787,512]][st.selected];
    c.strokeStyle='#ffffff';c.lineWidth=5;
    c.beginPath();c.ellipse(kp[0],kp[1]+4,54,15,0,0,7);c.stroke();
    c.strokeStyle='#b83a2e';c.lineWidth=2.5;
    c.beginPath();c.ellipse(kp[0],kp[1]+4,62,18,0,0,7);c.stroke();}
  // decision panel
  panel(c,892,172,370,254,'#fff6dc','#b83a2e',4);
  txt(c,'THE PRICED DECISION — TURN 7',910,204,20,'#b83a2e');
  txt(c,'1  SMOKE + CLOSE',910,240,20,'#2e6b3a');
  txt(c,'72 + 18 = 90 secured · queen safe',934,266,18,'#40260e');
  txt(c,'2  OPEN 1 FRAME',910,302,20,'#8a5a10');
  txt(c,'72 + 12 = 84 purse · 13% queen risk',934,328,18,'#40260e');
  txt(c,'3  OPEN 3 FRAMES',910,364,20,'#b83a2e');
  txt(c,'72 + 36 = 108 purse',934,390,18,'#40260e');
  txt(c,'3 × 13% = 39% queen leaves',934,414,18,'#b83a2e');
  // intent + clock + audit
  panel(c,892,440,370,268,'#3d2c14','#f6b73c',3);
  txt(c,'INTENTS · CLOCK 2 TURNS',910,472,20,'#ffd98a');
  txt(c,'Bruno Bear reaches Hive-3 Thyme',910,502,18,'#fff3d0');
  txt(c,'in 2 turns → smash, lose 42 honey',910,526,18,'#ffb26b');
  txt(c,'unless Lina smokes it first.',910,550,18,'#fff3d0');
  txt(c,'Wasp Queen Vex stings June for 7.',910,582,18,'#fff3d0');
  txt(c,'Theo ladders · Fox + Badger circle',910,610,17,'#fff3d0');
  txt(c,'AUDIT 72×20 + 9×120 + 2×300',910,648,18,'#ffd98a');
  txt(c,'= 1,440 + 1,080 + 600 = 3,120 ✓',910,676,18,'#ffd98a');
  footer(c,st&&st.msg?st.msg:'Lina holds the third frame — +36 honey, but 39% the queen leaves. Smoke banks 90.',
    'ONE RULE: each frame +12 honey, +13% queen risk · smoke + close banks purse +18 · click keeper/tile/foe · keys 1/2/3 · B smoke · Space end turn');}

function frame1(c,st){
  const p=PRESETS[1];world(c,6);
  topStrip(c,p,'CHOOSE THE NEXT HIVE · ORCHARD APIARY');
  headline(c,'SMOKE SAFE FOR 114 — OR OPEN RICH FOR 132?',
    'banked 96 + 18 = 114 secured   ·   open 3: 96 + 36 = 132, queen risk 39%',46);
  tiles(c,28,238,6,3,204,118,['','','','','','',
    '','APIARY GATE','','','','',
    '','LADDER BAY','','','','']);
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
  bear(c,1050,598,168);foePlate(c,0,1050,598);
  // props on the two empty tiles: apiary gate + orchard ladder
  c.strokeStyle='#8a5a20';c.lineWidth=8;c.lineCap='round';
  c.beginPath();c.moveTo(300,470);c.lineTo(300,392);c.moveTo(392,470);c.lineTo(392,392);
  c.moveTo(292,400);c.lineTo(400,400);c.stroke();
  c.lineWidth=6;c.beginPath();c.moveTo(306,588);c.lineTo(348,492);c.moveTo(366,588);c.lineTo(408,492);c.stroke();
  c.lineWidth=5;for(let i=0;i<4;i++){c.beginPath();c.moveTo(316+i*10,564-i*24);c.lineTo(376+i*10,564-i*24);c.stroke();}
  speech(c,470,164,340,'“Hive-3 is heavy, Lina —','smoke it or open it?”');
  const cards=[['1 · SMOKE + CLOSE','96 + 18 = 114 secured','#2e6b3a'],
    ['2 · OPEN 1 FRAME','96 + 12 = 108 · 13% risk','#8a5a10'],
    ['3 · OPEN 3 FRAMES','96 + 36 = 132 · 39% risk','#b83a2e']];
  cards.forEach((k,i)=>{const x=28+i*418;panel(c,x,622,394,86,'#fff6dc',k[2],4);
    txt(c,k[0],x+197,656,21,k[2],'center');txt(c,k[1],x+197,688,19,'#40260e','center');});
  footer(c,'Turn order: Lina → Mateo → June → Rosa → Theo → Mina → Bruno in 2 turns. Audit 96×20 + 11×120 + 3×300 = 4,140 ✓',
    'Click a keeper, then a tile to move or a foe to strike · 1/2/3 choose the price · B smoke · Space end turn · R restart');}

function frame2(c,st){
  const p=PRESETS[2];world(c,7);
  topStrip(c,p,'ONE TURN TO THE SMASH · ORCHARD APIARY');
  headline(c,'BRUNO IS 1 TURN FROM HIVE-3 — SMOKE OR LOSE 42',
    'smoke now: 132 + 18 = 150 secured   ·   wait: Bruno smashes Hive-3, −42 honey',46);
  plate(c,'Apple Row',150,404,'#fff6dc','#40260e',15);
  tiles(c,28,428,6,3,138,92);
  hive(c,520,636,142,'#f6e8c8','#b83a2e');plate(c,'Hive-3 · 42 inside',560,660,'#b83a2e','#fff3d0',16);
  keeperAt(c,1,97,512,104);keeperAt(c,3,373,512,102);keeperAt(c,5,455,512,102);
  keeperAt(c,2,435,700,132);
  wasp(c,511,596,88,true);plate(c,'Vex 16 HP',540,612,'#5b2a1a','#ffe9c9',15);
  critter(c,97,686,76,'badger');foePlate(c,5,97,686);
  // Lina smoking, big, left of the hive
  person(c,238,714,252,{...KEEPERS[0],pose:'smoke'});
  plate(c,'Lina · Smoke Veil',238,716,'#b83a2e','#fff3d0',16);
  c.fillStyle='#8a5a20';rr(c,330,560,54,64,10);c.fill();
  c.fillStyle='#5d3719';c.beginPath();c.moveTo(330,560);c.lineTo(357,528);c.lineTo(384,560);c.closePath();c.fill();
  const r=rng(31);for(let i=0;i<9;i++){c.fillStyle=`rgba(255,252,240,${.75-i*.06})`;
    c.beginPath();c.arc(402+i*24,516-i*13+(r()-.5)*16,16+i*4,0,7);c.fill();}
  txt(c,'SMOKE!',560,440,30,'#5b3418','center',800);
  speech(c,120,196,340,'“Smoke first, Bruno —','this hive is not your lunch.”');
  // Bruno huge, paw raised, right side
  bear(c,725,700,300);foePlate(c,0,725,700);
  c.fillStyle='#b83a2e';c.beginPath();c.arc(1146,300,66,0,7);c.fill();
  c.strokeStyle='#fff3d0';c.lineWidth=6;c.stroke();
  txt(c,'1',1146,318,54,'#ffffff','center',800);
  txt(c,'TURN',1146,348,22,'#ffffff','center',800);
  panel(c,892,428,370,150,'#3d2c14','#f6b73c',3);
  txt(c,'INTENT — CLOCK 1 TURN',910,460,20,'#ffd98a');
  txt(c,'Bruno Bear smashes Hive-3 Thyme',910,490,18,'#fff3d0');
  txt(c,'next turn → lose 42 honey.',910,514,18,'#ffb26b');
  txt(c,'Wasp Queen Vex stings June for 7.',910,546,18,'#fff3d0');
  panel(c,892,592,370,116,'#fff6dc','#2e6b3a',4);
  txt(c,'SMOKE NOW (B)',910,626,21,'#2e6b3a');
  txt(c,'132 + 18 = 150 secured',910,654,19,'#40260e');
  txt(c,'AUDIT 132×20+13×120+3×300=5,100 ✓',910,684,17,'#40260e');
  sunflower(c,24,716,128);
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
