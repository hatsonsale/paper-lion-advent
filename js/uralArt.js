import {drawAnyaSprite,drawNikitaSprite,drawPaperLionSprite,drawPineTree,drawSnowBench} from './sprites.js?v=57';
import {corgi} from './silvaArt.js?v=62';

const ink='#14182d',snow='#e9f4ff',cream='#ffefc9',gold='#ffd27c',red='#aa4848',jade='#20806b',mint='#84ebbb',pink='#ee91a6',wood='#804441';
function pen(c){
  function r(color,x,y,w,h){c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),w,h);}
  function disc(x,y,d,color){
    for(let i=-d;i<=d;i++){
      const n=Math.floor(Math.sqrt(d*d-i*i));r(color,x-n,y+i,n*2+1,1);
    }
  }
  function glow(x,y,size,color='#ffbb5377'){
    const g=c.createRadialGradient(x,y,0,x,y,size);g.addColorStop(0,color);g.addColorStop(1,'transparent');
    r(g,x-size,y-size,size*2,size*2);
  }
  function text(s,x,y,size=9,col=cream){
    c.fillStyle=col;c.textAlign='center';c.font='bold '+size+'px monospace';c.fillText(s,x,y);
  }
  function wash(a,b,y=0,h=210){
    const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,a);g.addColorStop(1,b);r(g,0,y,420,h);
  }
  return {r,disc,glow,text,wash};
}
function star(c,x,y,col=cream){
  const {r}=pen(c);r(col,x-2,y,5,1);r(col,x,y-2,1,5);
}
function cup(c,x,y,t){
  const {r}=pen(c);
  r(ink,x-6,y-15,12,16);r(gold,x-5,y-14,10,10);
  r('#a3b6c3',x-6,y-8,12,7);r(snow,x-3,y-8,2,7);r(cream,x-7,y,14,2);
  r('#899cac',x+6,y-12,4,9);r(ink,x+6,y-10,2,5);
  for(let i=0;i<5;i++)r('#fff8d892',x+Math.sin(t*2+i)*2,y-17-(t*9+i*4)%21,2,3);
}
export function station(c,x,y,t){
  const {r,disc,text,glow}=pen(c);
  c.save();c.translate(x,y);
  r('#8096b5',-42,0,85,5);r(ink,-38,-34,76,35);r('#456b68',-36,-32,72,30);
  r(snow,-40,-36,80,5);r('#37615e',-14,-47,28,47);
  for(let j=0;j<7;j++)r(snow,-17+2*j,-46-j*2,34-4*j,2);
  disc(0,-38,7,ink);disc(0,-38,5,cream);r(ink,0,-42,1,5);r(ink,0,-38,4,1);
  for(const dx of [-31,-20,12,23]){
    r(ink,dx,-16,9,13);r(gold,dx+1,-15,7,11);r(wood,dx+4,-15,1,11);
  }
  r(ink,-34,-29,68,11);text('ВОКЗАЛ',0,-20,8);
  r(ink,-9,-16,18,17);r(gold,-6,-14,12,14);r(wood,0,-14,1,14);glow(0,-7,22);
  for(let i=0;i<5;i++)r('#fff7e9ad',29+Math.sin(i+t)*3,-38-(i*4+t*8)%20,3,3);
  c.restore();
}
export function mistress(c,x,y,frame=0,dir=1){
  const {r}=pen(c);
  c.save();c.translate(Math.round(x),Math.round(y));
  drawAnyaSprite(c,0,0,frame,dir);
  c.translate(0,-(frame%2));
  for(let i=0;i<13;i++){
    const w=4+Math.floor(Math.abs(i-3)/2);
    r('#103f3d',-w,i-10,w*2+1,1);r('#197456',-w+1,i-10,w+1,1);
    if(i>8)r(mint,-w+2,i-10,1,1);
  }
  r('#2c9274',-6,-10,13,3);r(gold,-5,-5,11,1);r(pink,-1,-9,3,3);
  r('#f5d4be',-4,-13,8,3);r('#b45b50',-1,-12,3,1);
  r('#52ae8b',-5,-3,2,3);r('#52ae8b',3,-3,2,3);
  r(gold,-6,-14,1,3);r(gold,5,-14,1,3);
  r(gold,-7,1,15,1);
  r('#653526',-6,-21,12,3);
  for(let j=0;j<7;j++){const w=6-Math.floor(j/1.3);r(gold,-w,-22-j,2*w+1,1);if(w>1)r('#137158',1-w,-22-j,w*2-1,1);}
  r(gold,0,-30,1,4);r(mint,-1,-25,3,3);
  c.restore();
}
export function lizard(c,x,y,t){
  const {r}=pen(c);
  for(let j=0;j<13;j++)r('#126553',x-j,y+2*Math.sin(j/2+t*5),2,2);
  r('#0c473c',x-4,y-2,9,4);r(mint,x-2,y-2,6,2);
  r(gold,x+2,y-4,3,2);r(ink,x+3,y-1,1,1);
  for(const dx of [-4,0])for(const dy of [-3,2])r(jade,x+dx,y+dy,2,2);
}
function weather(c,t){
  const {r}=pen(c);
  for(let i=0;i<91;i++)r('#eafaffb0',(i*43+420-t*7%420)%420,(i*17+t*(9+i%9))%210,i%6?1:2,2);
}
function night(c,t,shift){
  const {r,disc,glow,wash}=pen(c);
  wash('#101730','#966d8a',0,155);
  for(let i=0;i<58;i++)r(cream,i*67%420,i*29%72,1,1);
  glow(327,38,33);disc(327,38,13,cream);
  for(let i=0;i<110;i++){
    const x=(i*4+440-shift*.12%440)%440-8;
    const top=80+Math.sin(i/7)*13+Math.cos(i/4)*5;
    r('#485478',x,top,5,86);r('#263651',x,top+22+Math.cos(i/6)*13,5,78);
  }
  r('#c2d7ee',0,131,420,79);
}
export function cabin(c,t,tea){
  const {r,disc,text,glow}=pen(c);
  night(c,t,t*36);
  for(let j=0;j<15;j++){
    const x=(j*44+660-t*65%660)%660-60;
    drawPineTree(c,Math.round(x),128,1+(j%4)*.45);
  }
  weather(c,t);
  for(const x of [0,339]){
    r('#502d35',x,0,81,210);
    for(let i=0;i<5;i++)r('#683942',x+4+i*16,0,2,190);
  }
  r('#362539',0,0,420,21);r(wood,0,21,420,6);
  for(const x of [80,207,333])r('#332739',x,24,7,104);
  for(let i=0;i<5;i++)r('#adc1d538',95+i*5,31,2,83);
  r('#452538',0,124,420,86);r('#d19b76',0,124,420,4);
  for(const x of [0,290]){
    r('#813949',x,116,130,62);r('#b15755',x,115,130,5);
    r('#4d2633',x,171,130,27);r('#c15b5c',x,159,130,13);
    for(let j=0;j<5;j++)r('#733542',x+9+j*26,119,2,40);
  }
  for(const x of [65,327])for(let i=0;i<4;i++)r(i%2?'#224743':'#396962',x+i*6,27,6,98);
  r(ink,11,39,45,54);r('#e6d4ad',14,42,39,48);text('16',34,68,17,red);text('ДЕК',34,81,8,ink);
  r('#271d2d',165,3,90,8);r('#f1b962',171,11,78,3);glow(210,14,86);
  c.save();c.scale(2,2);drawAnyaSprite(c,48,80,0,1);drawNikitaSprite(c,163,80,0,-1);drawPaperLionSprite(c,123,71,t*53);c.restore();
  r('#332031',145,151,134,59);r('#c28e6c',130,144,164,9);r('#f5d9bb',130,144,164,2);
  r(cream,187,136,35,7);r(ink,192,138,22,1);r(red,212,137,6,5);
  if(tea){cup(c,157,142,t);cup(c,274,142,t+.2);}
  corgi(c,100,196,t*55,1,'sit',1.45);
  r('#644435',357,143,45,34);r('#ad7950',363,139,33,6);
  for(const x of [367,389])r(gold,x,145,3,31);
  disc(374,159,6,pink);text('СВ',380,102,12,gold);
}
export const points=[118,352,589,848];
export const names=['Родонитовая','Лицей','Плотинка','Биеннале'];
function block(c,x,y){
  const {r,glow}=pen(c);
  r('#373b52',x,y,169,129);r('#717988',x+3,y+1,158,126);
  r(snow,x-3,y-3,175,5);
  for(let j=0;j<9;j++){
    r('#9298a0',x+3,y+j*13+2,158,1);
    for(let k=0;k<8;k++){
      const lit=[3,9,22,37,42,63].includes(j*8+k);
      const wx=x+9+k*19,wy=y+5+j*13;
      r('#494e61',wx-1,wy-1,13,10);r(lit?gold:'#313956',wx,wy,11,8);
      r('#555565',wx+5,wy,1,8);
      if(lit)glow(wx+4,wy+5,11);
    }
  }
  r(ink,x+67,y+111,21,18);r(snow,x+64,y+110,27,3);
}
function mansion(c,x,y){
  const {r,disc}=pen(c);
  r('#ba5951',x-78,y-67,156,67);
  for(let i=0;i<10;i++)r('#326a67',x-83+i*2,y-70-i*2,166-i*4,2);
  for(let i=0;i<9;i++){
    const dx=x-72+i*16;
    r(cream,dx,y-58,14,51);r(jade,dx+2,y-55,10,46);
    for(const dy of [-49,-27]){disc(dx+7,y+dy,4,gold);r(gold,dx+3,y+dy,9,12);r('#845846',dx+7,y+dy-3,1,15);}
  }
  for(const dy of [-70,-61,-32,-4])r(cream,x-80,y+dy,160,3);
  disc(x,y-83,22,jade);r('#27615e',x-21,y-83,43,15);
  r(gold,x-1,y-118,3,15);r(gold,x-4,y-114,8,2);
  r(red,x-21,y-67,43,66);r(cream,x-15,y-64,31,64);
  for(let i=-1;i<2;i++){r(jade,x+i*9-3,y-58,7,42);r(gold,x+i*9-2,y-51,5,26);}
  r(ink,x-7,y-14,15,14);
}
export function city(c,t,p,visited,photo=false){
  const {r,text,glow}=pen(c),cam=Math.round(Math.max(0,Math.min(560,p.x-210)));
  night(c,t,cam);
  for(let i=0;i<26;i++){
    const x=(i*22+572-cam*.4%572)%572-38,y=79+i*19%46;
    r('#434962',x,y,22,134-y);
    for(let j=0;j<9;j++)if((i+j)%3)r('#ce9969',x+3+j%3*6,y+5+Math.floor(j/3)*8,3,4);
  }
  c.save();c.translate(-cam,0);
  block(c,35,13);
  r('#9d6357',274,49,157,91);r(snow,271,46,164,5);
  for(let i=0;i<3;i++)for(let j=0;j<9;j++){
    r(cream,282+j*16,57+i*25,11,18);r('#4b667a',283+j*16,58+i*25,9,15);r('#ceb479',283+j*16,61+i*25,9,2);
  }
  r('#704137',330,103,44,37);r(ink,337,114,30,26);r(cream,331,99,42,4);
  r(ink,320,36,64,15);text('ЛИЦЕЙ',352,47);
  r('#608ca9',453,105,281,37);
  for(let j=0;j<70;j++)r('#a9d8e6',453+j*19%270,108+j*13%32,8,1);
  mansion(c,589,120);
  for(let x=452;x<736;x+=12)r(ink,x,128,2,14);
  r(ink,452,127,284,3);
  if(!photo){
    c.save();c.beginPath();c.rect(453,95,282,48);c.clip();
    const tx=744-(t*32)%383;
    r(ink,tx,103,84,24);r('#bb4a42',tx+1,104,82,20);r(cream,tx,104,84,3);
    for(let i=0;i<8;i++)r(gold,tx+4+i*10,108,7,9);
    r(cream,tx,119,84,2);r(ink,tx+28,107,9,17);text('16',tx+69,116,7,ink);
    c.restore();
  }
  for(const x of [803,923]) {
    r(wood,x,25,17,82);
    for(let j=0;j<4;j++)r(cream,x,28+j*15,17,6);
    for(let j=0;j<6;j++)r('#d5b9c277',x+j*5,19-(j*5+t*4)%30,10+j,6);
  }
  r('#87483e',769,77,180,66);
  for(let i=0;i<3;i++){
    for(let j=0;j<30;j++)r(wood,769+i*60+2*j,51+j,2,30-j);
    r('#332637',778+i*60,87,41,49);
    for(let j=0;j<9;j++)r(j%2?gold:'#d58965',780+i*60+j%3*13,89+Math.floor(j/3)*15,10,12);
  }
  r(ink,792,64,106,16);text('I  БИЕННАЛЕ',845,75,10,cream);
  r('#e2e8f3',0,142,980,68);
  for(let i=0;i<140;i++)r('#b6cde3',i*89%977,146+i*29%61,5+i%8,1);
  // A pair of tram tracks and an overhead wire, running through the districts.
  for(const y of [195,201])r('#96a9c2',0,y,980,2);
  for(let x=0;x<980;x+=2)r('#384052',x,12+4*Math.sin(x/73),2,1);
  for(const x of [10,240,462,747,965])drawPineTree(c,x,157,1.9);
  for(const x of [208,432,689,935]){
    r(ink,x,116,3,49);r(ink,x-5,106,13,14);r(gold,x-3,108,9,10);glow(x,111,25);drawSnowBench(c,x-26,159);
  }
  if(photo){c.restore();weather(c,t);return;}
  for(let i=0;i<4;i++){
    const x=points[i],y=143;
    r(ink,x-44,y-2,88,14);text(names[i],x,y+8,9,visited.includes(i)?mint:gold);
    text(visited.includes(i)?'✓':'◆',x,y-8+Math.sin(t*3)*2,12,visited.includes(i)?mint:pink);
  }
  drawAnyaSprite(c,p.x,179,p.frame,p.dir);
  corgi(c,p.x-22*p.dir,184,t*58,p.dir,p.frame?'run':'sit',.87);
  drawPaperLionSprite(c,p.x+16*p.dir,185,t*60);
  c.restore();weather(c,t);
}

export function object(c,id,x,y){
  const {r,disc,text}=pen(c);c.save();c.translate(x,y);
  if(id==='book'){
    for(let i=0;i<3;i++){r([jade,red,'#595395'][i],-15+i*2,5-i*8,29,8);r(cream,-12+i*2,6-i*8,25,5);}
  }else if(id==='coffee')cup(c,0,9,0);
  else if(id==='dog')corgi(c,-2,11,0,1,'happy',.83);
  else if(id==='vinyl'){disc(0,0,15,ink);disc(0,0,12,slate);disc(0,0,10,ink);disc(0,0,5,pink);disc(0,0,1,cream);}
  else if(id==='stone'){
    for(let j=0;j<24;j++){
      const w=Math.min(15,6+j,29-j);
      r(j%6===0?'#87444e':j%3?'#ee8e97':'#d87690',-w,j-12,w*2,1);
      r('#572e45',Math.sin(j*.3)*7,j-12,2,1);
    }
    star(c,-7,-7);
  }else if(id==='banana'){
    for(let i=0;i<25;i++)r('#f6b93c',i-12,Math.sin(i/8)*10-6,2,6);
    r('#989cb4',-3,-8,6,21);
  }else if(id==='case'){
    r(ink,-7,-11,15,7);r(wood,-15,-7,31,20);
    for(const dx of [-10,8])r(gold,dx,-7,3,20);
  }else if(id==='clock'){
    disc(0,0,14,ink);disc(0,0,12,cream);r(ink,0,-10,2,12);r(ink,0,0,7,2);r(red,0,0,2,9);
  }else if(id==='key'){
    disc(-9,0,7,gold);disc(-9,0,4,ink);r(gold,-3,-1,18,4);r(gold,11,2,4,6);
  }else{
    r('#315379',-12,-15,24,30);r(cream,-9,-12,18,23);text('№',0,4,12,ink);
  }
  c.restore();
}
export function conveyor(c,t,items,selection,count,stamp){
  const {r,disc,text,glow,wash}=pen(c);
  wash('#14212b','#5b403d');
  for(let x=0;x<420;x+=18){
    r('#31414a',x,21,15,64);r('#53626a',x+2,21,1,64);
    for(let i=0;i<3;i++)r('#1c2a35',x,26+i*23,18,3);
  }
  for(const x of [44,373]){
    r(ink,x,0,2,32);r('#71432c',x-11,28,25,7);r(gold,x-10,34,22,3);glow(x,36,49);
  }
  r(ink,104,1,212,24);text('УРАЛ  /  ЦЕХ  16',210,16,11,gold);
  r(ink,0,48,420,9);r('#8f6749',0,48,420,2);
  const x=83+127*selection;
  r('#7d8e93',x-7,50,14,17+stamp);r('#ad5741',x-27,60+stamp,54,10);
  for(let i=0;i<6;i++)r(gold,x-25+i*9,67+stamp,4,3);
  r(ink,0,128,420,31);r('#62727c',0,134,420,20);
  for(let i=0;i<22;i++){
    const dx=i*21;disc(dx,144,9,ink);disc(dx,144,6,'#a3abb3');
    r(ink,dx+Math.cos(t*3)*4,144+Math.sin(t*3)*4,2,2);
  }
  for(let i=0;i<42;i++)r(gold,(i*12+t*24)%504-54,128,7,3);
  items.forEach((id,i)=>{
    const dx=83+i*127;
    r(i===selection?gold:'#637481',dx-35,78,70,50);r('#203440',dx-33,80,66,46);
    object(c,id,dx,101);text(i+1,dx,123,8);
  });
  r('#252438',0,158,420,52);
  drawNikitaSprite(c,x,192,0,1);
  drawPaperLionSprite(c,32,193,t*60);
  for(let j=0;j<5;j++){disc(302+20*j,173,6,ink);disc(302+20*j,173,4,j<count?mint:'#655067');}
  text('ОТК  /  '+count+' ИЗ 5',342,194,9);
}

export const crystals=[[98,152],[98,63],[213,63],[213,142],[319,142],[319,48]];
export function cave(c,t,turns,solved){
  const {r,disc,text,glow,wash}=pen(c);
  wash('#0a1828','#155353');
  for(let i=0;i<85;i++){
    const h=12+Math.sin(i*.18)*9+Math.cos(i*.72)*7;
    r('#061f2c',5*i,0,5,h);
    r('#163c41',5*i,192-h*.6,5,50);
  }
  for(let i=0;i<30;i++){
    const x=i*15,y=i%2?194:9,h=12+i*17%33;
    for(let j=0;j<h;j++){
      const w=Math.ceil(6*(h-j)/h);
      r('#226856',x-w,y+(i%2?-1:1)*j,w*2,1);r('#379982',x-w,y+(i%2?-1:1)*j,w,1);
    }
  }
  for(let i=0;i<37;i++)r('#a1ebde',i*53%420,Math.round(30+(i*61+t*7)%145),1,1);
  object(c,'stone',32,152);glow(32,152,34,'#e7458c88');
  lizard(c,49,185,t);
  const points=[[32,152],...crystals,[388,48]];
  let through=true;
  const lit=[];
  for(let i=1;i<points.length&&through;i++){
    const [x,y]=points[i], [a,b]=points[i-1];
    lit.push(i-1);
    const dx=Math.sign(x-a),dy=Math.sign(y-b);
    const segment=(x0,y0,x1,y1)=>{
      c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.lineWidth=7;c.strokeStyle='#ff9ec73a';c.stroke();c.lineWidth=2;c.strokeStyle='#ffd9e2';c.stroke();
    };
    segment(a,b,x,y);
    if(i===points.length-1)break;
    const sign=turns[i-1]?1:-1;
    const [nx,ny]=points[i+1];
    if(Math.sign(nx-x)!==dy*sign||Math.sign(ny-y)!==dx*sign){
      through=false;segment(x,y,x+dy*sign*38,y+dx*sign*38);
      glow(x+dy*sign*38,y+dx*sign*38,12,'#fc6b9777');
    }
  }
  crystals.forEach(([x,y],i)=>{
    const on=lit.includes(i);if(on)glow(x,y,32,'#7bfccc88');
    disc(x,y,20,on?mint:'#527f85');disc(x,y,18,ink);disc(x,y,15,'#174f50');
    for(let j=-10;j<=10;j++)r(on?cream:'#89c0ce',x+j,y+(turns[i]?j:-j),2,3);
    disc(x-17,y-18,10,ink);text(i+1,x-17,y-13,14,on?gold:snow);
  });
  r('#372f38',369,42,38,26);r(jade,370,43,36,22);r(gold,370,50,36,3);r(gold,385,49,6,8);
  if(solved){glow(388,44,55,'#fff78aaf');star(c,389,34);}
}

export function coronation(c,t){
  const {r,text,glow,disc,wash}=pen(c);wash('#071624','#124444');
  for(let j=0;j<80;j++){
    const h=18+13*Math.cos(j*.46)+17*Math.cos(j/5+t*.25);
    for(let i=0;i<6;i++)r('#4be4ae22',j*6,27+h+i*5,6,6);
  }
  for(let j=0;j<21;j++){
    const x=j*21,h=30+Math.round(63*Math.abs(Math.cos(j*.28)));
    if(x>151&&x<266)continue;
    for(let dy=0;dy<h;dy++){
      const w=Math.min(12,Math.floor(dy*.4));
      r('#0c503e',x-w,182-h+dy,w*2,1);r('#24866b',x-w,182-h+dy,w,1);r(mint,x-w,182-h+dy,1,1);
    }
  }
  r('#092737',0,182,420,28);glow(210,108,100,'#5bfac677');
  for(let i=0;i<40;i++)star(c,35+i*79%350,30+(i*29+Math.floor(t*4))%143,i%2?gold:mint);
  c.save();c.translate(210,168);c.scale(4,4);mistress(c,0,0,0,1);c.restore();
  c.save();c.scale(2,2);drawNikitaSprite(c,62,86,0,1);drawPaperLionSprite(c,147,86,t*60);c.restore();
  corgi(c,163,175,t*55,1,'happy',1.45);lizard(c,250,176,t);
  text('Х О З Я Й К А   М Е Д Н О Й   Г О Р Ы',210,25,10,gold);
  for(let i=0;i<24;i++)r('#78d7ba88',85+i*59%237,186+i*7%22,6+i%15,1);
  disc(210,133,4,pink);
}
export function home(c,t,page){
  const {r,disc,glow,wash}=pen(c);wash('#382137','#89443c');
  for(let i=0;i<21;i++)r('#5f303a',i*21,0,3,174);
  r('#1a1728',122,9,176,112);r('#253653',127,14,166,99);
  for(let i=0;i<12;i++){
    const y=49+i*17%30;r('#152338',127+14*i,y,13,113-y);
    for(let k=0;k<4;k++)r(k%3?gold:'#506583',129+14*i,y+4+k*9,5,4);
  }
  for(let i=0;i<95;i++)r('#b9dae477',129+i*61%162,15+(t*61+i*29)%90,1,6);
  r('#502832',207,9,6,106);r('#502832',122,43,176,6);r('#cf9b79',116,112,189,6);
  for(const x of [6,329]){
    r('#382331',x,15,83,159);
    for(let j=0;j<5;j++)for(let k=0;k<10;k++){
      const h=18+(j*19+k*7)%10;
      r([jade,red,'#cf985b','#7b5776','#45728d'][k*7%5],x+4+k*8,46+j*30-h,6,h);
      r(cream,x+4+k*8,38+j*30,6,2);
    }
  }
  r('#492435',0,173,420,37);r('#824048',44,182,337,25);
  r('#22494a',96,117,220,60);r('#39625e',99,115,214,44);
  for(let i=0;i<3;i++)r('#497b69',100+70*i,153,67,13);
  r(ink,83,110,4,68);r('#ae613c',62,74,45,33);r(gold,59,103,51,6);glow(84,108,71);
  c.save();c.scale(2,2);drawAnyaSprite(c,93,76,0,1);drawNikitaSprite(c,132,76,0,-1);drawPaperLionSprite(c,63,76,t*50);c.restore();
  r('#953745',160,148,128,22);
  for(let i=0;i<14;i++)r('#c15b53',160+i*9,148,3,22);
  for(let j=0;j<3;j++)r('#e39d69',160,149+j*8,128,2);
  for(let i=0;i<2;i++){
    r(wood,166+20*i,132,20,19);r(cream,167+20*i,131,18,17);
    for(let j=0;j<4;j++)r('#98795d',170+20*i,134+3*j,12,1);
  }
  corgi(c,218,191,t*36,-1,'sit',1.15);
  cup(c,321,183,t);disc(138,186,6,pink);r(mint,137,178,4,4);
  // A drawing held to the window by a strip of tape.
  c.save();c.translate(143,66);c.rotate(-.08);
  r(cream,0,0,36,36);r('#e9cc8d',10,-2,15,4);
  r('#d39c5f',10,18,14,12);r('#ba5543',16,22,4,8);
  for(let j=0;j<10;j++)r('#af5651',7+j,18-j,20-j*2,1);
  disc(28,7,3,'#ecae48');r('#729966',2,30,31,2);
  c.restore();
  if(page>0)star(c,244,34,gold);
}

export function certificate(c,wear){
  const {r,text,disc,wash}=pen(c);
  wash('#16463e','#0f262c');
  for(let i=0;i<60;i++)r('#f3d98255',i*113%420,i*41%210,2,2);
  r('#081e25',35,17,354,183);r('#ead8ad',32,13,354,182);
  r('#935437',38,19,342,170);r('#fff0c8',39,20,340,168);
  r('#417467',42,23,334,162);r('#f1e4be',43,24,332,160);
  for(const x of [49,367])for(const y of [30,176])disc(x,y,3,'#9b7954');
  text('С Д Е Л А Н О   Н А   У Р А Л Е',210,44,12,'#214c44');
  r('#997b55',65,51,290,1);
  r('#a88356',64,59,91,110);r('#193b3c',66,61,87,106);
  c.save();c.translate(110,150);c.scale(2.7,2.7);
  if(wear)mistress(c,0,0);else drawAnyaSprite(c,0,0,0);
  c.restore();
  text('АННА',262,78,18,ink);
  text('Екатеринбург',262,94,11,'#3b555a');
  text('Серия     01 / 01',256,116,10,'#684130');
  text('Знак качества',236,140,10,'#285947');
  text('Лапа Сильвы',236,154,10,'#285947');
  c.save();c.translate(333,144);c.rotate(-.27);
  disc(0,0,25,'#9b3c3b');disc(0,0,23,'#eed4b2');disc(0,0,20,'#9b3c3b');disc(0,0,19,'#eed4b2');
  disc(0,5,7,'#9b3c3b');for(const x of [-10,-4,4,10])disc(x,Math.abs(x)-14,3,'#9b3c3b');
  c.restore();
}
