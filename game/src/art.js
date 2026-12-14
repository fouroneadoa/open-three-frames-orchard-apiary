// Hand-drawn orchard art: directed late-afternoon sun from the left,
// long shadows falling right, grain + hatch texture on every surface.
export function rng(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
export function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
export function txt(c,s,x,y,size,color,align='left',weight=700,font='Georgia,serif'){
  c.fillStyle=color;c.font=`${weight} ${size}px ${font}`;c.textAlign=align;c.textBaseline='alphabetic';c.fillText(s,x,y);}
export function shadow(c,x,y,w){ // sun low at left: every shadow stretches right
  c.fillStyle='rgba(64,38,14,.42)';c.beginPath();
  c.ellipse(x+w*.55,y+5,w*.95,w*.17,-.10,0,7);c.fill();
  c.fillStyle='rgba(64,38,14,.30)';c.beginPath();
  c.ellipse(x+w*1.05,y+3,w*.55,w*.11,-.14,0,7);c.fill();}
export function grain(c,x,y,w,h,n,seed,alpha=.10){
  const r=rng(seed);c.save();c.beginPath();c.rect(x,y,w,h);c.clip();
  for(let i=0;i<n;i++){const gx=x+r()*w,gy=y+r()*h,l=3+r()*9;
    c.strokeStyle=r()>.5?`rgba(255,244,200,${alpha})`:`rgba(70,40,10,${alpha})`;
    c.lineWidth=1+r()*1.4;c.beginPath();c.moveTo(gx,gy);c.lineTo(gx+l,gy+l*.28);c.stroke();}
  c.restore();}
export function panel(c,x,y,w,h,fill,edge='#5b3418',lw=3){
  c.fillStyle='rgba(74,44,18,.28)';rr(c,x+5,y+7,w,h,16);c.fill();
  c.fillStyle=fill;rr(c,x,y,w,h,16);c.fill();c.strokeStyle=edge;c.lineWidth=lw;rr(c,x,y,w,h,16);c.stroke();}
export function plate(c,s,x,y,fill='#fff6dc',color='#40260e',size=15){
  c.font=`700 ${size}px Georgia,serif`;const w=c.measureText(s).width+22;
  c.fillStyle='rgba(74,44,18,.30)';rr(c,x-w/2+3,y-19,w,27,9);c.fill();
  c.fillStyle=fill;rr(c,x-w/2,y-22,w,27,9);c.fill();c.strokeStyle='#5b3418';c.lineWidth=2;rr(c,x-w/2,y-22,w,27,9);c.stroke();
  txt(c,s,x,y,size,color,'center');return w;}
function limb(c,x1,y1,x2,y2,w,color){c.strokeStyle=color;c.lineCap='round';c.lineWidth=w;
  c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();}
// A keeper with face, hair, hat + veil, coloured suit, scarf, belt and boots.
// h is full height in px; (x,y) is the ground point between the boots.
export function person(c,x,y,h,o={}){
  const suit=o.suit||'#e8a13a',skin=o.skin||'#f2b98a',hair=o.hair||'#4a2a16',scarf=o.scarf||'#b83a2e';
  shadow(c,x,y,h*.42);
  const hip=y-h*.46,sh=y-h*.78,headR=h*.115,headY=y-h+headR*1.15;
  // legs + boots
  limb(c,x-h*.07,hip,x-h*.11,y-h*.05,h*.105,o.trousers||'#5d4a2f');
  limb(c,x+h*.07,hip,x+h*.13,y-h*.05,h*.105,o.trousers||'#5d4a2f');
  c.fillStyle='#3d2812';
  rr(c,x-h*.20,y-h*.055,h*.17,h*.055,4);c.fill();rr(c,x+h*.045,y-h*.055,h*.18,h*.055,4);c.fill();
  // torso: tapered jacket with sunlit left edge
  c.fillStyle=suit;c.beginPath();
  c.moveTo(x-h*.17,sh);c.lineTo(x+h*.17,sh);c.lineTo(x+h*.145,hip+h*.03);c.lineTo(x-h*.145,hip+h*.03);c.closePath();c.fill();
  c.fillStyle='rgba(255,236,170,.55)';c.beginPath();
  c.moveTo(x-h*.17,sh);c.lineTo(x-h*.085,sh);c.lineTo(x-h*.07,hip+h*.03);c.lineTo(x-h*.145,hip+h*.03);c.closePath();c.fill();
  c.strokeStyle='rgba(70,40,10,.35)';c.lineWidth=Math.max(1.5,h*.012);
  for(let i=0;i<3;i++){const yy=sh+h*(.10+i*.09);c.beginPath();c.moveTo(x-h*.13,yy);c.lineTo(x+h*.13,yy+h*.012);c.stroke();}
  c.fillStyle='#40260e';c.fillRect(x-h*.15,hip-h*.015,h*.30,h*.045);
  c.fillStyle='#f6c453';rr(c,x-h*.035,hip-h*.012,h*.07,h*.04,3);c.fill();
  c.fillStyle='rgba(255,246,220,.9)';rr(c,x+h*.045,sh+h*.13,h*.085,h*.075,3);c.fill();
  // arms by pose
  const pose=o.pose||'point';
  if(pose==='frame'){limb(c,x-h*.15,sh+h*.04,x-h*.30,sh+h*.24,h*.085,suit);
    limb(c,x+h*.15,sh+h*.04,x+h*.34,sh+h*.20,h*.085,suit);
    c.fillStyle=skin;c.beginPath();c.arc(x+h*.36,sh+h*.20,h*.045,0,7);c.arc(x-h*.32,sh+h*.25,h*.045,0,7);c.fill();}
  else if(pose==='cheer'){limb(c,x-h*.15,sh+h*.04,x-h*.32,sh-h*.20,h*.085,suit);
    limb(c,x+h*.15,sh+h*.04,x+h*.32,sh-h*.22,h*.085,suit);
    c.fillStyle=skin;c.beginPath();c.arc(x-h*.34,sh-h*.22,h*.045,0,7);c.arc(x+h*.34,sh-h*.24,h*.045,0,7);c.fill();}
  else if(pose==='smoke'){limb(c,x-h*.15,sh+h*.04,x-h*.26,hip,h*.085,suit);
    limb(c,x+h*.15,sh+h*.04,x+h*.38,sh+h*.30,h*.085,suit);
    c.fillStyle=skin;c.beginPath();c.arc(x+h*.40,sh+h*.31,h*.045,0,7);c.fill();}
  else{limb(c,x-h*.15,sh+h*.04,x-h*.27,hip+h*.02,h*.085,suit);
    limb(c,x+h*.15,sh+h*.04,x+h*.33,sh+h*.10,h*.085,suit);
    c.fillStyle=skin;c.beginPath();c.arc(x+h*.35,sh+h*.10,h*.045,0,7);c.arc(x-h*.28,hip+h*.03,h*.045,0,7);c.fill();}
  // scarf
  c.fillStyle=scarf;c.beginPath();c.ellipse(x,sh-h*.015,h*.13,h*.05,0,0,7);c.fill();
  c.beginPath();c.moveTo(x+h*.06,sh);c.lineTo(x+h*.16,sh+h*.16);c.lineTo(x+h*.03,sh+h*.17);c.closePath();c.fill();
  // head, hair, face
  c.fillStyle=skin;c.beginPath();c.arc(x,headY,headR,0,7);c.fill();
  c.fillStyle=hair;c.beginPath();c.arc(x,headY-headR*.28,headR*1.02,Math.PI*1.02,Math.PI*1.98);c.fill();
  if(o.bun){c.beginPath();c.arc(x+headR*.95,headY-headR*.75,headR*.42,0,7);c.fill();}
  if(o.braid){for(let i=0;i<4;i++){c.beginPath();c.arc(x-headR*1.02,headY+headR*(.2+i*.55),headR*.34,0,7);c.fill();}}
  c.fillStyle='rgba(240,120,90,.45)';
  c.beginPath();c.arc(x-headR*.58,headY+headR*.38,headR*.24,0,7);c.arc(x+headR*.58,headY+headR*.38,headR*.24,0,7);c.fill();
  c.fillStyle='#2c1a0c';
  c.beginPath();c.arc(x-headR*.36,headY+headR*.05,Math.max(1.6,headR*.11),0,7);
  c.arc(x+headR*.36,headY+headR*.05,Math.max(1.6,headR*.11),0,7);c.fill();
  c.strokeStyle='#2c1a0c';c.lineWidth=Math.max(1.4,headR*.09);c.lineCap='round';
  c.beginPath();c.moveTo(x-headR*.55,headY-headR*.30);c.lineTo(x-headR*.18,headY-headR*.38);c.stroke();
  c.beginPath();c.moveTo(x+headR*.18,headY-headR*.38);c.lineTo(x+headR*.55,headY-headR*.30);c.stroke();
  c.beginPath();c.moveTo(x,headY+headR*.12);c.lineTo(x-headR*.08,headY+headR*.42);c.stroke();
  c.beginPath();c.arc(x,headY+headR*.48,headR*.42,.25,Math.PI-.25);c.stroke();
  // beekeeper hat + veil
  c.fillStyle=o.hat||'#f3d98b';c.beginPath();c.ellipse(x,headY-headR*.82,headR*1.75,headR*.42,-.04,0,7);c.fill();
  c.strokeStyle='#8a5a20';c.lineWidth=2;c.stroke();
  c.beginPath();c.arc(x,headY-headR*.82,headR*1.02,Math.PI,0);c.closePath();c.fillStyle=o.hat||'#f3d98b';c.fill();c.stroke();
  c.fillStyle='rgba(255,250,230,.20)';c.beginPath();
  c.moveTo(x-headR*1.55,headY-headR*.75);c.lineTo(x+headR*1.55,headY-headR*.75);
  c.lineTo(x+headR*1.25,sh+h*.02);c.lineTo(x-headR*1.25,sh+h*.02);c.closePath();c.fill();
}
export function honeyFrame(c,x,y,w,h){
  shadow(c,x+w/2,y+h,w*.5);
  c.fillStyle='#8a5a20';rr(c,x,y,w,h,8);c.fill();
  c.fillStyle='#f6b73c';rr(c,x+8,y+8,w-16,h-16,6);c.fill();
  const r=rng(77);c.strokeStyle='rgba(160,90,10,.55)';c.lineWidth=1.6;
  for(let i=0;i<7;i++)for(let j=0;j<6;j++){const cx=x+18+i*(w-36)/6,cy=y+18+j*(h-36)/5;
    c.beginPath();for(let k=0;k<6;k++){const a=k*Math.PI/3+.5;
      const px=cx+Math.cos(a)*9,py=cy+Math.sin(a)*9;k?c.lineTo(px,py):c.moveTo(px,py);}c.closePath();c.stroke();}
  c.fillStyle='#e8890c';
  for(let i=0;i<4;i++){const dx=x+w*(.18+i*.22);c.beginPath();
    c.moveTo(dx-5,y+h-4);c.lineTo(dx+5,y+h-4);c.lineTo(dx,y+h+16+r()*14);c.closePath();c.fill();}
  c.fillStyle='rgba(255,240,180,.75)';rr(c,x+12,y+10,w*.3,10,5);c.fill();
}
export function hive(c,x,y,w,body='#f0e2c4',roof='#b83a2e'){
  shadow(c,x+w/2,y,w*.55);const bh=w*.24;
  for(let i=0;i<3;i++){const yy=y-bh*(i+1);
    c.fillStyle=i%2?'#e6cf9e':body;rr(c,x,yy,w,bh-3,5);c.fill();
    c.strokeStyle='#8a5a20';c.lineWidth=2.5;rr(c,x,yy,w,bh-3,5);c.stroke();
    c.fillStyle='rgba(255,240,190,.6)';c.fillRect(x+4,yy+3,w*.22,bh-9);}
  c.fillStyle=roof;c.beginPath();c.moveTo(x-10,y-bh*3);c.lineTo(x+w/2,y-bh*3-w*.30);c.lineTo(x+w+10,y-bh*3);c.closePath();c.fill();
  c.strokeStyle='#5b3418';c.lineWidth=3;c.stroke();
  c.fillStyle='#40260e';rr(c,x+w*.38,y-bh*.42,w*.24,12,6);c.fill();
  bees(c,x+w/2,y-bh*1.6,w*.8,9);
}
export function bees(c,x,y,spread,n=8){
  const r=rng(41);for(let i=0;i<n;i++){const bx=x+(r()-.5)*spread,by=y+(r()-.5)*spread*.55;
    c.fillStyle='rgba(255,255,255,.75)';c.beginPath();c.ellipse(bx-4,by-5,6,3,-.6,0,7);c.ellipse(bx+4,by-5,6,3,.6,0,7);c.fill();
    c.fillStyle='#f6b73c';c.beginPath();c.ellipse(bx,by,7,5,0,0,7);c.fill();
    c.fillStyle='#40260e';c.fillRect(bx-2,by-5,3,10);c.fillRect(bx+3,by-4,2,8);}}
export function tree(c,x,y,h,seed=3,apples=true){
  shadow(c,x,y,h*.34);const r=rng(seed);
  c.strokeStyle='#5d3a1a';c.lineCap='round';c.lineWidth=h*.07;
  c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+h*.03,y-h*.3,x-h*.02,y-h*.52);c.stroke();
  c.lineWidth=h*.035;
  for(const d of[-1,1]){c.beginPath();c.moveTo(x,y-h*.42);
    c.quadraticCurveTo(x+d*h*.2,y-h*.55,x+d*h*.3,y-h*.68);c.stroke();}
  const greens=['#5d8f3e','#6fa348','#4c7a34','#86b457'];
  for(let i=0;i<16;i++){const a=r()*6.28,d=r()*h*.30;
    c.fillStyle=greens[i%4];c.beginPath();
    c.arc(x+Math.cos(a)*d,y-h*.72+Math.sin(a)*d*.62,h*(.13+r()*.09),0,7);c.fill();}
  c.fillStyle='rgba(255,220,140,.35)';c.beginPath();c.arc(x-h*.16,y-h*.84,h*.20,0,7);c.fill();
  if(apples){c.fillStyle='#c93a2e';for(let i=0;i<12;i++){const a=r()*6.28,d=r()*h*.32;
    c.beginPath();c.arc(x+Math.cos(a)*d,y-h*.72+Math.sin(a)*d*.62,Math.max(3,h*.028),0,7);c.fill();}}
}
export function sunflower(c,x,y,h){
  shadow(c,x,y,h*.30);
  c.strokeStyle='#4c7a34';c.lineWidth=Math.max(3,h*.035);c.lineCap='round';
  c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+h*.08,y-h*.5,x,y-h);c.stroke();
  c.fillStyle='#5d8f3e';
  for(const d of[-1,1]){c.beginPath();c.ellipse(x+d*h*.16,y-h*.45,h*.20,h*.075,d*.6,0,7);c.fill();}
  const cy=y-h;c.fillStyle='#f6b73c';
  for(let i=0;i<14;i++){const a=i/14*6.28;c.beginPath();
    c.ellipse(x+Math.cos(a)*h*.17,cy+Math.sin(a)*h*.17,h*.13,h*.05,a,0,7);c.fill();}
  c.fillStyle='#6b4218';c.beginPath();c.arc(x,cy,h*.145,0,7);c.fill();
  c.fillStyle='#8a5a20';const r=rng(9);
  for(let i=0;i<22;i++){c.beginPath();c.arc(x+(r()-.5)*h*.2,cy+(r()-.5)*h*.2,2.2,0,7);c.fill();}
}
export function bear(c,x,y,h){
  shadow(c,x,y,h*.5);const fur='#7a4a26',dark='#5d3719';
  limb(c,x-h*.16,y-h*.34,x-h*.20,y-h*.04,h*.15,dark);limb(c,x+h*.16,y-h*.34,x+h*.22,y-h*.04,h*.15,dark);
  c.fillStyle=fur;c.beginPath();c.ellipse(x,y-h*.52,h*.30,h*.34,0,0,7);c.fill();
  c.fillStyle='#a9743f';c.beginPath();c.ellipse(x,y-h*.46,h*.19,h*.24,0,0,7);c.fill();
  limb(c,x-h*.26,y-h*.68,x-h*.44,y-h*.38,h*.13,fur);limb(c,x+h*.26,y-h*.68,x+h*.46,y-h*.86,h*.13,fur);
  c.fillStyle=dark;c.beginPath();c.arc(x+h*.48,y-h*.88,h*.075,0,7);c.fill();
  c.strokeStyle='#fff6dc';c.lineWidth=3;
  for(let i=-1;i<2;i++){c.beginPath();c.moveTo(x+h*.48+i*9,y-h*.93);c.lineTo(x+h*.50+i*10,y-h*.99);c.stroke();}
  c.fillStyle=fur;c.beginPath();c.arc(x-h*.15,y-h*.94,h*.085,0,7);c.arc(x+h*.15,y-h*.94,h*.085,0,7);c.fill();
  c.fillStyle='#c99a63';c.beginPath();c.arc(x-h*.15,y-h*.94,h*.04,0,7);c.arc(x+h*.15,y-h*.94,h*.04,0,7);c.fill();
  c.fillStyle=fur;c.beginPath();c.arc(x,y-h*.84,h*.21,0,7);c.fill();
  c.fillStyle='#e8c491';c.beginPath();c.ellipse(x,y-h*.76,h*.12,h*.085,0,0,7);c.fill();
  c.fillStyle='#2c1a0c';c.beginPath();c.ellipse(x,y-h*.795,h*.045,h*.032,0,0,7);c.fill();
  c.beginPath();c.arc(x-h*.085,y-h*.875,h*.026,0,7);c.arc(x+h*.085,y-h*.875,h*.026,0,7);c.fill();
  c.strokeStyle='#2c1a0c';c.lineWidth=3.5;c.lineCap='round';
  c.beginPath();c.moveTo(x-h*.14,y-h*.93);c.lineTo(x-h*.03,y-h*.905);c.stroke();
  c.beginPath();c.moveTo(x+h*.14,y-h*.93);c.lineTo(x+h*.03,y-h*.905);c.stroke();
  c.beginPath();c.arc(x,y-h*.72,h*.055,.3,Math.PI-.3);c.stroke();
}
export function wasp(c,x,y,h,crown=false){
  shadow(c,x,y,h*.4);
  c.fillStyle='rgba(255,255,255,.65)';
  c.beginPath();c.ellipse(x-h*.26,y-h*.72,h*.30,h*.11,-.7,0,7);c.fill();
  c.beginPath();c.ellipse(x+h*.26,y-h*.72,h*.30,h*.11,.7,0,7);c.fill();
  c.fillStyle='#f6b73c';c.beginPath();c.ellipse(x,y-h*.48,h*.20,h*.30,.25,0,7);c.fill();
  c.fillStyle='#40260e';
  for(let i=0;i<3;i++){c.save();c.translate(x,y-h*(.34+i*.16));c.rotate(.25);c.fillRect(-h*.19,-h*.035,h*.38,h*.07);c.restore();}
  c.beginPath();c.moveTo(x+h*.10,y-h*.16);c.lineTo(x+h*.22,y-h*.02);c.lineTo(x+h*.02,y-h*.14);c.closePath();c.fill();
  c.fillStyle='#f6b73c';c.beginPath();c.arc(x,y-h*.84,h*.17,0,7);c.fill();
  c.fillStyle='#40260e';c.beginPath();c.arc(x-h*.07,y-h*.86,h*.045,0,7);c.arc(x+h*.07,y-h*.86,h*.045,0,7);c.fill();
  c.strokeStyle='#40260e';c.lineWidth=3;c.lineCap='round';
  c.beginPath();c.moveTo(x-h*.05,y-h*.98);c.quadraticCurveTo(x-h*.16,y-h*1.10,x-h*.24,y-h*1.08);c.stroke();
  c.beginPath();c.moveTo(x+h*.05,y-h*.98);c.quadraticCurveTo(x+h*.16,y-h*1.10,x+h*.24,y-h*1.08);c.stroke();
  c.beginPath();c.arc(x,y-h*.76,h*.07,.3,Math.PI-.3);c.stroke();
  if(crown){c.fillStyle='#f6c453';c.beginPath();
    c.moveTo(x-h*.16,y-h*1.0);c.lineTo(x-h*.16,y-h*1.18);c.lineTo(x-h*.05,y-h*1.06);
    c.lineTo(x,y-h*1.22);c.lineTo(x+h*.05,y-h*1.06);c.lineTo(x+h*.16,y-h*1.18);c.lineTo(x+h*.16,y-h*1.0);c.closePath();c.fill();
    c.strokeStyle='#8a5a20';c.lineWidth=2;c.stroke();}
}
export function critter(c,x,y,h,kind){
  shadow(c,x,y,h*.42);
  if(kind==='fox'){c.fillStyle='#d96c2c';c.beginPath();c.ellipse(x,y-h*.38,h*.30,h*.20,0,0,7);c.fill();
    c.beginPath();c.moveTo(x+h*.24,y-h*.44);c.quadraticCurveTo(x+h*.62,y-h*.30,x+h*.55,y-h*.05);
    c.quadraticCurveTo(x+h*.34,y-h*.12,x+h*.22,y-h*.30);c.fill();
    c.fillStyle='#fff0d8';c.beginPath();c.arc(x+h*.55,y-h*.08,h*.09,0,7);c.fill();
    limb(c,x-h*.16,y-h*.24,x-h*.18,y,h*.07,'#8a4218');limb(c,x+h*.14,y-h*.24,x+h*.16,y,h*.07,'#8a4218');
    c.fillStyle='#d96c2c';c.beginPath();c.arc(x-h*.30,y-h*.58,h*.17,0,7);c.fill();
    c.beginPath();c.moveTo(x-h*.44,y-h*.68);c.lineTo(x-h*.40,y-h*.92);c.lineTo(x-h*.28,y-h*.72);c.closePath();c.fill();
    c.beginPath();c.moveTo(x-h*.22,y-h*.72);c.lineTo(x-h*.12,y-h*.92);c.lineTo(x-h*.10,y-h*.66);c.closePath();c.fill();
    c.fillStyle='#fff0d8';c.beginPath();c.ellipse(x-h*.42,y-h*.50,h*.11,h*.07,0,0,7);c.fill();
    c.fillStyle='#2c1a0c';c.beginPath();c.arc(x-h*.34,y-h*.62,3.4,0,7);c.arc(x-h*.52,y-h*.50,3.6,0,7);c.fill();}
  else if(kind==='crow'){c.fillStyle='#33354d';c.beginPath();c.ellipse(x,y-h*.45,h*.24,h*.30,-.3,0,7);c.fill();
    c.fillStyle='#454a6e';c.beginPath();c.ellipse(x+h*.06,y-h*.48,h*.16,h*.22,-.5,0,7);c.fill();
    c.fillStyle='#33354d';c.beginPath();c.arc(x-h*.16,y-h*.78,h*.15,0,7);c.fill();
    c.fillStyle='#f6b73c';c.beginPath();c.moveTo(x-h*.29,y-h*.80);c.lineTo(x-h*.48,y-h*.72);c.lineTo(x-h*.28,y-h*.68);c.closePath();c.fill();
    c.fillStyle='#fff';c.beginPath();c.arc(x-h*.20,y-h*.82,4.5,0,7);c.fill();
    c.fillStyle='#2c1a0c';c.beginPath();c.arc(x-h*.21,y-h*.82,2.4,0,7);c.fill();
    limb(c,x-h*.05,y-h*.18,x-h*.07,y,4,'#8a5a20');limb(c,x+h*.08,y-h*.18,x+h*.10,y,4,'#8a5a20');}
  else{const fur=kind==='badger'?'#8b8b93':'#6b4a8a';
    c.fillStyle=fur;c.beginPath();c.ellipse(x,y-h*.36,h*.32,h*.22,0,0,7);c.fill();
    limb(c,x-h*.18,y-h*.2,x-h*.2,y,h*.08,'#3d3d45');limb(c,x+h*.18,y-h*.2,x+h*.2,y,h*.08,'#3d3d45');
    c.fillStyle=kind==='badger'?'#e8e8ec':'#8a68b0';c.beginPath();c.arc(x-h*.34,y-h*.52,h*.16,0,7);c.fill();
    if(kind==='badger'){c.fillStyle='#333';c.beginPath();c.ellipse(x-h*.40,y-h*.56,h*.055,h*.13,.4,0,7);c.fill();}
    c.fillStyle='#2c1a0c';c.beginPath();c.arc(x-h*.40,y-h*.56,3.4,0,7);c.arc(x-h*.50,y-h*.46,3.6,0,7);c.fill();}
}
