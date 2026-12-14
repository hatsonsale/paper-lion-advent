import {isNight} from './night.js?v=57';
import {drawAnyaSprite, drawPaperLionSprite, drawPineTree, drawSnowBench} from './sprites.js?v=50';

export const colors=['#ffc16b','#a6e2c6','#ff9175','#f6a4c4'];
const ink='#201d33', snow='#fff5df', gold='#ffd580', red='#ac4540', pine='#255956';
const icons=[
  ['   xx  ','  xxxx ',' xxxxxx','xxx xxx','xx xxx ',' x xx  ','  xx   '],
  ['   xx  ','  xx   ',' xxxx  ','xxxxxx ','   xx  ','  xx   ','  x    '],
  ['   x   ','   xx  ',' x xxx ',' xxxxxx','xxxxxxx',' xxxxx ','  xxx  '],
  [' xx xx ','xxxxxxx','xxxxxxx',' xxxxx ','  xxx  ','   x   ','       '],
];
export function artist(c){
  function box(color,x,y,w,h) {
    c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),w,h);
  }
  function glow(x,y,r,color='#ffb34277') {
    const g=c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,color);g.addColorStop(1,'transparent');
    box(g,x-r,y-r,2*r,2*r);
  }
  return {box,glow};
}
export function icon(c,n,x=0,y=0) {
  c.fillStyle=colors[n];
  icons[n].forEach((row,j)=>{for(let i=0;i<7;i++) if(row[i]==='x') c.fillRect(x+i,y+j,1,1);});
}
function steam(r,x,y,t){
  for(let i=0;i<3;i++){
    const a=(t/6+6*i)%18;
    r('rgba(255,251,232,'+(.82-a/23)+')',x+Math.sin(a/3)*2,y-a,2,3);
  }
}
function cat(c,x,y,t){
  const r=artist(c).box;
  r('#894629',x-6,y-5,13,6);r('#e4914f',x-6,y-6,11,6);
  r('#ffc987',x-3,y-3,6,3);
  for(let i=0;i<6;i++) r('#dc8642',x+5+i,y-1-i*.8+Math.sin(t/18)*i*.4,2,2);
  r('#ea944f',x-7,y-10,9,7);
  for(const dx of [-7,-1]){
    r('#e4914f',x+dx,y-12,3,3);
    r('#fdbe94',x+dx+1,y-11,1,2);
  }
  r(snow,x-5,y-6,5,3);
  for(const dx of [-6,-1]) r(ink,x+dx,y-8,2,t%160<12?1:2);
  r(red,x-3,y-6,1,1);
}
export function fire(c,x,y,t){
  const {box:r,glow}=artist(c);
  glow(x,y-8,32,'#ff942ccd');
  for(let i=-5;i<=5;i++){
    const h=Math.round(7+Math.sin(i*12+t/5)*3+9-Math.abs(i)*2);
    r('#db5535',x+2*i,y-h,2,h);
    r(gold,x+2*i,y-h*.65,2,Math.ceil(h*.65));
    if(i%2) r('#fcac55',x+i*2+Math.sin(t/15+i)*3,y-15-(t/4+i*12+100)%22,1,2);
  }
  for(const j of [-1,1]) for(let i=-6;i<=6;i++) r(j>0?'#532c31':'#86503b',x+2*i,y+i*.5*j,2,4);
}
export function drawStop(c,s,t,frozen=false){
  c.save();c.translate(s.x,s.y);
  const {box:r,glow}=artist(c);
  if(s.kind==='cart'){
    r('#9babcb',-20,1,42,4);
    for(const i of [-14,14]){
      r(ink,i-3,-4,7,7);r(gold,i-1,-2,3,3);
      r('#78393a',i,-26,2,22);
    }
    glow(0,-16,26);
    r(pine,-18,-13,37,10);r('#3c7770',-16,-11,32,5);r(gold,-19,-14,39,2);
    for(let i=0;i<7;i++){
      r(i%2?snow:red,-20+i*6,-28,6,7);
      r(i%2?snow:red,-19+i*6,-21,4,2);
    }
    r('#f5fcff',-21,-30,44,3);r('#f5fcff',-16,-32,23,2);
    for(const dx of [-11,-5,1]){
      r('#b86432',dx,-17,5,3);r('#ffca70',dx+1,-18,3,2);
    }
    r(snow,8,-19,5,5);steam(r,10,-20,t);
    for(const dx of [-16,17]) {r(gold,dx,-21,2,5);glow(dx,-19,8);}
  } else if(s.kind==='cat'||s.kind==='pier'){
    c.save();c.scale(1.65,1.65);drawSnowBench(c,0,-4);c.restore();
    if(s.kind==='cat') cat(c,7,-5,t);
    else { r(red,7,-14,4,9);r(snow,7,-15,4,2);steam(r,8,-16,t); }
    r(ink,-23,-29,2,30);r(ink,-27,-34,10,8);
    if(!frozen){r(gold,-25,-33,6,6);glow(-22,-29,20);}
    r(snow,-28,-36,12,3);
  } else if(s.kind==='fire'){
    for(let i=0;i<14;i++){
      const a=i*Math.PI/7;
      r('#7484a1',17*Math.cos(a)-3,7*Math.sin(a)-2,7,4);
      r(snow,17*Math.cos(a)-3,7*Math.sin(a)-3,6,2);
    }
    if(!frozen)fire(c,0,0,t);
  }
  if(frozen){c.restore();return;}
  const h=-s.h-10;
  r('#1a233b',-7,h-6,15,13);r('#1a233b',-2,h+7,5,2);
  r(colors[s.icon],-6,h-6,13,1);icon(c,s.icon,-3,h-3);
  c.restore();
}
export function drawFeeling(c,p,v,t,boost){
  const r=artist(c).box;
  const x=Math.round(p.x), y=Math.round(p.y);
  if(v[2]<35) {
    steam(r,x+5*p.dir,y-11,t);
    for(const side of [-1,1]) r('#dd8153',x+side*3-1,y-8+Math.sin(t/3),3,3);
  }
  if(Math.round(v[1])<=30 && t%(v[1]<=15.49?110:180)<80) {
    r('#6c3926',x-3,y-14,2,1);r('#6c3926',x+1,y-14,2,1);
    r('#88433c',x-1,y-12,2,2);
  }
  const n=boost?1:v[0]<35?0:v[2]<35?2:v[1]<30?1:v[3]<35||v[3]>90?3:-1;
  if(n>=0 && v[3]>=15.5 && t%245<104) {
    const h=y-36-Math.round(Math.sin(t/12)*2);
    r(ink,x-6,h-6,13,12);r(ink,x-1,h+6,3,2);icon(c,n,x-3,h-3);
  }
}

// A miniature scene for each break, painted at 288 × 100 logical pixels.
export function postcard(c,s,t,action,age){
  const {box:r,glow}=artist(c);
  const room=['cafe','inn','tea'].includes(s.kind);
  const night=isNight()||s.kind==='pier'||s.kind==='fire';
  r(night?'#101937':'#23345a',0,0,288,100);
  r(night?'#2a4167':'#4b6091',0,30,288,50);
  for(let i=0;i<32;i++) r(snow,(i*73)%288,(i*37)%37,1,1);
  r('#fff4cc',194,11,13,13);r('#fff4cc',192,13,17,9);glow(201,18,24);
  for(let i=0;i<22;i++){
    const x=i*14,y=37+i*17%18;
    r('#1b294b',x,y,13,33);
    r('#adbfd8',x,y,13,2);
    for(let j=0;j<8;j++) if((i+j)%3) r('#ffd890',x+2+j%3*4,y+5+Math.floor(j/3)*5,2,2);
  }
  if(s.kind==='pier'){
    r('#172342',0,49,288,30);
    for(let i=0;i<50;i++) r(i%7?'#5977a8':gold,(i*47+t/7)%280,50+(i*17)%19,7,1);
    r(snow,65,21,10,31);r(red,65,29,10,5);r(red,65,40,10,5);r(ink,62,15,16,8);r(gold,65,17,10,4);glow(70,19,30);
  }
  r('#bfcee8',0,67,288,33);
  for(const x of [6,32,235,274]) drawPineTree(c,x,72,x%3+1);
  for(let i=0;i<75;i++) r('#e4eaff',(i*87+t/11)%288,(i*53+t/4)%84,1,1);
  if(room){
    const wall=s.kind==='cafe'?'#25504c':s.kind==='inn'?'#643934':'#55395a';
    for(const x of [0,222]){
      r(wall,x,0,66,100);
      for(let j=0;j<5;j++) {
        r('#342637',x,18+j*15,66,3);
        for(let i=0;i<9;i++){
          const h=7+(i*7+j)%6;
          r([gold,'#be625a','#78b596','#b7837a'][(j+i)%4],x+4+i*7,18+j*15-h,5,h);
        }
      }
    }
    for(const x of [64,112,171,218]) r('#382437',x,0,6,69);
    r('#382437',66,30,156,3);r('#442932',0,66,288,34);r('#ad684b',0,66,288,3);
    for(const x of [87,197]){
      r(ink,x,0,1,17);r('#da7643',x-6,13,13,4);r(gold,x-9,17,19,3);glow(x,21,32);
    }
  } else {
    for(let i=0;i<288;i++){
      const y=4+Math.sin(i/90)*11;
      r('#253143',i,y,1,1);
      if(i%16===0){ r(i%32?gold:'#f28d76',i,y,3,5);glow(i,y,8); }
    }
  }
  if(s.kind==='inn'){
    r('#282032',10,25,48,41);
    for(let i=0;i<5;i++) r('#9d503b',9+i*10,19,9,7);
    r('#aa6046',6,17,56,4);fire(c,34,59,t);
  }
  if(s.kind==='tea'){
    const train=(t*.9)%440-180;
    for(let j=0;j<3;j++){
      const left=train-j*45;
      if(left<69 || left>173)continue;
      r(red,left,47,43,17);r(snow,left,47,43,2);
      for(let k=0;k<4;k++)r(gold,left+3+k*10,51,7,6);
    }
  }
  c.save();c.scale(2,2);
  drawAnyaSprite(c,63,40,0,1);
  drawPaperLionSprite(c,93,39,t);
  c.restore();
  if(s.kind==='fire') fire(c,157,86,t);
  else if(['cat','pier'].includes(s.kind)){
    r('#493044',69,77,145,5);r('#ab6950',69,76,145,2);
    for(const x of [77,202]) r(ink,x,81,5,16);
    c.save();c.scale(2,2);
    if(s.kind==='cat')cat(c,78,38,t);
    c.restore();
  } else {
    r('#5e3433',0,78,288,22);r('#bc714d',0,76,288,5);r('#f2aa66',0,76,288,1);
    for(let i=0;i<9;i++) r('#45262a',i*33,82,2,18);
    r(snow,66,73,30,3);
    for(const x of [69,79,86]){r('#c57c37',x,68,9,5);r(gold,x+1,66,6,3);}
    r('#fff1cd',145,64,14,12);r(red,146,68,12,4);r(gold,159,66,4,6);
    steam(r,151,63,t);
    if(s.kind==='cart'||s.kind==='market'){
      for(let i=0;i<18;i++) r(i%2?snow:s.kind==='market'?pine:red,i*16,0,16,11+i%2*3);
    }
  }
  if(!action)return;
  const {id,stat}=action;
  if(['coffee','tea','thermos','cocoa'].includes(id)){
    const y=61-Math.round(Math.max(0,Math.sin(age/12))*9);
    r(snow,131,y,10,9);r(red,131,y+4,10,3);r(gold,141,y+2,3,5);steam(r,135,y,t);
  }else if(id==='cat'){
    r('#f8c1a1',137,49+Math.sin(t/6)*2,10,4);
    icon(c,3,153,42);
  }else if(id==='bench'||id==='nap'){
    r('#aa4b41',109,63,31,16);
    for(let j=0;j<4;j++)r('#e19364',112+j*8,63,2,16);
    for(let j=0;j<2;j++)r('#ffc87b',109,66+j*7,31,1);
    if(id==='nap'){
      r('#f5d4be',119,48,14,6);
      r(ink,122,51,4,1);r(ink,130,51,4,1);
      for(let i=0;i<3;i++){
        const x=141+i*7,y=42-i*7+Math.sin(t/12);
        r(snow,x,y,5,1);r(snow,x+2,y+2,1,1);r(snow,x,y+4,5,1);
      }
    }
  }else if(id==='book'){
    for(let j=0;j<2;j++) {
      r('#d1644d',108+j*18,59,18,16);
      r(snow,110+j*17,59,15,14);
      for(let k=0;k<3;k++)r('#b57a5a',112+j*17,61+k*3,11,1);
    }
  }else if(id==='marsh'){
    for(let j=0;j<22;j++)r('#bc8452',133+j,62-j/2,2,1);
    r(snow,152,48,7,7);
  }else if(id==='orange'){
    for(const x of [133,169]){r('#ef8a3d',x,69,8,7);r('#86ce80',x+3,67,4,2);}
  }else if(id==='soup'){
    r('#d07641',106,69,35,3);r(snow,107,72,33,5);steam(r,115,68,t);
  }else if(stat===0){
    r('#994431',128,56,11,6);r('#fac37b',129,54,10,5);r(gold,130,52,6,2);
  }
  if(age<100)for(let i=0;i<3;i++)icon(c,stat,102+i*23,Math.round(32-age/4+Math.sin(i*3+age/8)*3));
}
