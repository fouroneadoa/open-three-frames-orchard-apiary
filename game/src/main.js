// OPEN 3 FRAMES — turn-based orchard apiary tactics.
// Each opened frame: +12 honey, +13% queen risk. Smoke + close banks purse +18.
// Hold 5 hives for 14 turns; Bruno Bear smashes Hive-3 when his clock hits 0.
import {drawScene,KEEPERS,FOES} from './scenes.js';

const cv=document.getElementById('game'),ctx=cv.getContext('2d');
const status=document.getElementById('status');
cv.width=1280;cv.height=800;
const params=new URLSearchParams(location.search);
let shot=params.has('shot')?Math.max(0,Math.min(3,parseInt(params.get('shot'),10)||0)):0;

const KPOS=[[205,612],[97,482],[400,594],[97,594],[787,482],[395,482]];
const FPOS=[[742,594],[455,544],[511,594],[680,482],[649,594],[812,540]];
let st;
function reset(){
  st={selected:null,turn:7,purse:72,banked:72,routed:9,hives:2,clock:2,queen:true,over:false,
    khp:[18,14,12,15,11,13],fhp:FOES.map(f=>f.hp),kpos:KPOS.map(p=>[...p]),
    msg:'Lina holds the third frame — +36 honey, but 39% the queen leaves. Smoke banks 90.'};}
reset();
function score(){return st.banked*20+st.routed*120+st.hives*300;}
function say(m){st.msg=m;status.textContent=m;render();}
function render(){drawScene(ctx,shot,st);}
function beep(f=660){try{const a=beep.a||(beep.a=new (window.AudioContext||window.webkitAudioContext)());
  const o=a.createOscillator(),g=a.createGain();o.frequency.value=f;g.gain.value=.05;
  o.connect(g);g.connect(a.destination);o.start();g.gain.exponentialRampToValueAtTime(.001,a.currentTime+.18);
  o.stop(a.currentTime+.2);}catch(e){}}
function choose(n){
  if(st.over)return;
  if(n===1){const got=st.purse+18;st.banked=got;st.purse=got;st.hives=Math.min(5,st.hives+1);
    say(`Smoked and closed: banked ${got} secured, queen safe. Score ${score().toLocaleString('en-US')}.`);beep(520);}
  else if(n===2){st.purse+=12;say(`Opened 1 frame: purse ${st.purse}, queen risk 13%. Queen Mia stays — this time.`);beep(740);}
  else{st.purse+=36;say(`Opened 3 frames: purse ${st.purse} at 39% queen risk. Smoke (B) to bank ${st.purse+18}.`);beep(880);}
  shot=0;render();}
function endTurn(){
  if(st.over)return;st.turn++;st.clock--;
  if(st.clock<=0){st.purse=Math.max(0,st.purse-42);st.clock=3;st.hives=Math.max(0,st.hives-1);
    say(`Bruno smashed Hive-3 Thyme: −42 honey. Purse ${st.purse}. His clock resets to 3 turns.`);beep(220);}
  else say(`Turn ${st.turn}/14. Bruno reaches Hive-3 in ${st.clock} turn${st.clock>1?'s':''} — smoke before then.`);
  if(st.turn>=14){st.over=true;shot=3;
    say(`Orchard held. Final score ${score().toLocaleString('en-US')} — the queen stayed.`);}
  render();}
cv.addEventListener('click',e=>{
  const r=cv.getBoundingClientRect();
  const x=(e.clientX-r.left)*1280/r.width,y=(e.clientY-r.top)*800/r.height;
  if(st.over){shot=(shot+1)%4;render();return;}
  // select a keeper
  for(let i=0;i<6;i++){const[px,py]=st.kpos[i];
    if(Math.abs(x-px)<55&&y>py-150&&y<py+24){st.selected=i;shot=0;
      say(`${KEEPERS[i].name}, ${KEEPERS[i].role} — ${KEEPERS[i].skill}. Click a tile to move, a foe to strike.`);return;}}
  // strike a foe
  for(let i=0;i<6;i++){const[px,py]=FPOS[i];
    if(st.fhp[i]>0&&Math.abs(x-px)<58&&y>py-150&&y<py+24){
      if(st.selected==null)st.selected=0;const dmg=4+(st.selected%4);st.fhp[i]-=dmg;shot=0;
      if(st.fhp[i]<=0){st.routed++;say(`${KEEPERS[st.selected].name} routes ${FOES[i].name} (+120). Routed ${st.routed}/18.`);}
      else say(`${KEEPERS[st.selected].name} hits ${FOES[i].name} for ${dmg} — ${st.fhp[i]} HP left.`);
      beep(440);render();return;}}
  // move selected keeper to a tile
  if(x>28&&x<856&&y>424&&y<610){if(st.selected==null)st.selected=0;
    const col=Math.floor((x-28)/138),row=Math.floor((y-424)/62);
    st.kpos[st.selected]=[28+col*138+69,424+row*62+56];shot=0;
    say(`${KEEPERS[st.selected].name} moves — tile ${col+1},${row+1}. Bruno clock: ${st.clock} turns.`);render();}});
addEventListener('keydown',e=>{
  const k=e.key.toLowerCase();
  if(k==='1'||k==='2'||k==='3')choose(+k);
  else if(k==='b')choose(1);
  else if(k===' '){e.preventDefault();endTurn();}
  else if(k==='r'){reset();shot=0;say('New afternoon. Lina holds the third frame — +36 honey, 39% queen risk.');}
  else if(k>='4'&&k<='9'){st.selected=+k-4;shot=0;
    say(`${KEEPERS[st.selected].name} selected — ${KEEPERS[st.selected].skill}.`);}
  else if(k==='tab'){e.preventDefault();shot=(shot+1)%4;render();}});
render();
