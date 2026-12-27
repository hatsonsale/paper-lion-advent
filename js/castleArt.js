import {sign} from './skySign.js?v=96';
import {pen,ink,ivory,mist,aqua,gold,flag,pupil,candle,castle,sparkle,snow,owl} from './magicArt.js?v=95';
import {greenhouse,archive} from './practicalArt.js?v=95';
import {drawPaperLionSprite,drawNikitaSprite} from './sprites.js?v=57';
import {corgi} from './silvaArt.js?v=62';
import {houses,clamp} from './magicRules.js?v=95';
import {locations,charms,active,cupScores,seals,onFloor,floors,lock} from './termRules.js?v=96';

export const wood='#935747',wine='#822b46',brass='#c8874b',deep='#0e1328',lilac='#bca2fe',green='#368e78';
const spice=['#df7967','#68c9ab','#ffd687','#ab93e2','#84bdf0','#e793c8'];
export function chest(c,x,y,open,s=1){
 const {at,box,oval,line,glow,star}=pen(c);
 at(x,y,s,()=>{
  box(ink,-31,-12,62,34);box(wood,-29,-10,58,29);
  for(let i=0;i<4;i++)box('#4c263a',-28,-5+i*6,56,1);
  box(ink,-32,open?-42:-24,64,open?32:22);box(open?'#4b294f':'#a45a3d',-30,open?-40:-22,60,open?28:17);
  for(const a of [-20,16])box(brass,a,open?-41:-23,5,open?61:43);
  box(gold,-31,-6,62,4);box(gold,-6,-7,12,12);oval(ink,0,-2,2);
  if(open){glow('#ffb95dbb',0,-14,48);star(ivory,0,-22,14);}
 });
}
export function crystal(c,x,y,color,s=1){
 const {at,poly,glow}=pen(c);
 at(x,y,s,()=>{
  glow(color+'88',0,0,24);
  poly(color,0,-19,11,-4,7,9,0,17,-8,8,-11,-4);
  poly('#ffffffa6',0,-19,-2,-2,-10,-4);poly('#28083955',0,-1,11,-4,0,17);
 });
}
export function openBook(c,x,y,k=1){
 const {at,poly,line}=pen(c);
 at(x,y,k,()=>{
  for(const a of [-1,1]){
   poly(wine,0,-13,28*a,-19,30*a,13,0,20);
   poly(ivory,0,-14,25*a,-18,25*a,9,0,16);
   for(let j=0;j<4;j++)line(wood,a*4,-9+j*5,a*20,-11+j*5);
  }
  line(gold,0,-14,0,20,2);
 });
}
export function bottle(c,x,y,k,s=1){
 const {at,box,oval,glow,star}=pen(c);
 at(x,y,s,()=>{
  box(brass,-6,-26,12,6);box(mist,-5,-20,10,14);
  oval(ink,0,2,16,16);oval(mist,0,1,14,15);oval(k,0,3,12,11);glow(k+'88',0,3,24);star(ivory,-6,-4,5);
 });
}
export function broomstick(c,x,y,index,s=1){
 const {line,at,poly,box,glow}=pen(c);
 at(x,y,s,()=>{
  const col=[brass,'#e5a078','#68cfb3'][index+1];
  line('#402035',-28,7,56,-8,7);line(col,-28,6,56,-9,4);line(ivory,-26,4,50,-10);
  poly('#a85837',-20,7,-53,-5,-62,21,-24,14);
  for(let i=0;i<6;i++)line(i%2?gold:brass,-58,17-i*4,-23,10-i,2);
  box(col,-28,1,5,14);box(ink,-21,1,3,12);
  if(index>=0)glow(col+'ae',-55,7,24);
 });
}
function jar(c,x,y,v,cap,id,s){
 const {at,box,oval,line,text,glow,ring}=pen(c),h=houses[id];
 at(x,y,s,()=>{
  box('#0e1828',-26,-75,52,84);box('#6f8294',-23,-71,46,74);box('#232637',-21,-70,42,71);
  for(let j=0;j<Math.ceil(v/cap*60);j++){
   const k=j%6,u=-16+k*6,l=-4-Math.floor(j/6)*6;
   box(h.light,u,l,5,5);box(ivory,u,l,2,1);
  }
  if(v)glow(h.light+'4a',0,-21,35);
  box('#f3e8db88',-19,-67,4,62);box('#f3e8db55',15,-64,2,57);
  for(const u of [-77,3]){box(brass,-29,u,58,7);box(gold,-29,u,58,2);}
  oval(h.base,0,-83,27,6);ring(h.trim,0,-83,27,6);
  box(ink,-18,-37,36,23);text(v,0,-20,16,ivory);line(h.trim,-6,-85,6,-85,3);
 });
}
function cups(c,x,y,t,f,r,big=false){
 const {at,box,oval,line,glow,star,ring,poly,text}=pen(c);
 const scores=cupScores(r,f),cap=Math.max(60,...scores);
 at(x,y,big?1:.52,()=>{
  scores.forEach((v,i)=>{
   const u=(i-1.5)*134;
   jar(c,u,45,v,cap,i,1.21);
   text(houses[i].name,u,78,15,houses[i].trim);
   if(i===f.house)star(gold,u,94,8);
  });
  box(brass,-18,-21,36,6);box(gold,-4,-74,8,56);
  for(const a of [-1,1])ring(gold,21*a,-80,14,14,4);
  poly(gold,-27,-100,27,-100,19,-68,0,-54,-18,-68);
  poly('#ce824a',0,-100,27,-100,19,-68,0,-54);
  oval('#7c422f',0,-100,27,5);glow('#ffc054bc',0,-93,44);
  for(let j=0;j<6;j++){
   const a=j*Math.PI/3+t*.12;star(seals(r)[j]?gold:'#646684',Math.cos(a)*51,-101+Math.sin(a)*31,7);
  }
 });
}
function spireWindow(c,x,y,w,h,tone){
 const {box,poly,grad,oval,line}=pen(c);
 for(const [d,f] of [[6,ink],[3,brass],[0,grad(y-h,h,'#142d52',tone)]]){
  poly(f,x-w-d,y,x-w-d,y-h*.74,x,y-h-d,x+w+d,y-h*.74,x+w+d,y);
 }
 for(let i=0;i<4;i++)line('#bdc6ee33',x-w,y-h*.7+i*h*.15,x+w,y-h*.63+i*h*.15);
 box(ink,x-2,y-h+1,4,h);box(ink,x-w,y-h*.4,2*w,4);
 oval(gold,x-w*.43,y-h*.6,5);box('#422c3d',x-w-10,y,2*w+20,7);
}
function fireplace(c,x,y,s,t,fire){
 const {at,box,poly,glow}=pen(c);
 at(x,y,s,()=>{
  box('#6e4141',-75,-117,150,117);box('#231b2a',-55,-81,110,81);
  box('#372438',-82,-108,164,18);box(gold,-85,-110,170,4);
  for(let j=0;j<8;j++){
   box('#a86a54',-73,-84+j*10,14,8);box('#a86a54',59,-84+j*10,14,8);
  }
  if(fire){
   for(let i=0;i<12;i++){
    const u=-40+i*7,v=35+Math.cos(i*13+t*6)*17;
    poly(i%2?'#ff602e':gold,u-8,-6,u+4,-v,u+8,-7);
   }
   glow('#ef69227a',0,-26,91);
  }
 });
}
function framed(c,x,y,id,t,on){
 const {box,oval,at,poly,star}=pen(c);
 at(x,y,1,()=>{
  box(ink,-35,-42,70,89);box(brass,-32,-39,64,81);box(gold,-30,-37,60,78);
  box(['#233452','#77254c','#0c4c51'][id],-26,-33,52,70);
  const a=on?Math.round(Math.sin(t*2)*4):0;
  oval('#563550',a,-6,18,22);oval('#e59578',a,-7,14,16);
  poly(spice[id+1],-24,35,-14,10,14,10,24,35);
  if(id===1)oval('#d88846',a,-20,21,9);
  if(id===0)poly('#6a8579',a-21,-15,a,-31,a+22,-15);
  if(id===2)box('#375434',a-17,-30,37,15);
  for(const s of [-1,1])box(ink,a+s*6-1,-10,3,t%4<.22?1:4);
  box(wine,a-3,1,7,on?3+Math.sin(t*6)*2:1);
  for(const d of [-1,1])star(ivory,d*30,-36,4);
 });
}
function walls(c,id,t,r,f){
 const {box,poly,line,oval,ring,glow,grad,text,star,at}=pen(c);
 const outside=['yard','lake','pitch','sky'].includes(id);
 const below=locations[id].floor==='Подземелья';
 const h=houses[f.house];
 if(outside){
  castle(c,r.trophy);
  if(id==='sky')box('#0c0a23aa',0,0,640,360);
  if(id==='lake'||id==='pitch'){
   box(grad(167,193,id==='lake'?'#345387':'#213441','#0a152a'),0,167,640,193);
   for(let i=0;i<80;i++)box('#b0e8ff48',i*91%640+Math.cos(t+i)*4,174+i*47%93,34,2);
  }
  if(id==='yard'){box('#97bed4',0,191,640,149);snow(c,t);}
  for(const x of [30,610]){
   box(ink,x-4,69,8,181);
   flag(c,x,59,f.house,.93);star(gold,x,57,9);
  }
 }else{
  box(grad(0,320,below?'#0c1826':'#232039',below?'#274553':'#75424c'),0,0,640,360);
  for(let j=0;j<14;j++)for(let k=0;k<15;k++)box('#0a0a234f',k*49-24*(j%2),j*18,48,17);
  for(const x of [42,231,410,598]){
   box(ink,x-10,0,20,238);box('#efbca33a',x-6,0,6,225);
   for(let n=0;n<6;n++)box('#7f6670',x-16,38+n*36,32,5);
  }
  for(const x of [118,321,522])spireWindow(c,x,185,52,158,below?'#235c6c':'#a27088');
  if(below){
   for(let i=0;i<44;i++)poly('#101729',i*15,0,i*15+6,30+17*Math.cos(i*17),i*15+13,0);
   for(let j=0;j<4;j++)glow('#4cb1c253',30+j*193,153,67);
  }
 }
 if(id==='library'||id==='ruin')archive(c);
 if(id==='plants')greenhouse(c,t);
 if(id==='dorm'){
  flag(c,344,9,f.house,.98);
  for(const x of [55,251]){
   box('#3c1b2b',x,92,155,148);box(h.base,x+7,105,141,123);
   box(ivory,x+14,138,125,51);box(h.base,x+10,165,136,51);box(h.trim,x+10,171,136,4);
   for(const u of [x,x+144]){box(wood,u,65,11,166);oval(gold,u+5,65,6);}
   box(h.base,x-9,63,172,26);box(h.trim,x-9,89,172,2);
  }
  if(r.items.includes(2)){oval(gold,455,65,18);oval('#24243f',462,60,16);sparkle(c,t,427,56,57,94,18);}
 }
 if(id==='court'){
  for(let j=0;j<4;j++)flag(c,202+j*78,10,j,.82);
  for(let j=0;j<16;j++)candle(c,14+j*41,62+18*Math.sin(t+j),t,.7);
  cups(c,320,137,t,f,r);
 }
 if(id==='kitchen'){
  fireplace(c,327,211,1.35,t,r.objects.kitchen0?.fire);
  for(let j=0;j<8;j++){
   const x=65+73*j,u=40+Math.sin(j)*18;
   line(brass,x,0,x,u,2);oval('#a8633b',x,u+11,13,14);ring(gold,x,u+11,11,12);
  }
 }
 if(id==='store'||id==='lab'){
  for(const x of [144,456]){
   box('#382134',x-106,57,220,165);
   for(let j=0;j<3;j++){
    box('#aa6950',x-106,102+j*43,219,6);
    for(let i=0;i<6;i++){
      const u=x-87+35*i,y=87+42*j;
      if(id==='store'&&j===0){box(h.base,u-12,y-11,28,21);box(gold,u-7,y,16,3);}
      else bottle(c,u,y,spice[(i+j)%6],.7);
    }
   }
  }
  if(id==='store')broomstick(c,320,94,1,1.45);
 }
 if(id==='nest'){
  for(let i=0;i<9;i++){
   const x=45+i*69,y=87+28*(i%2);
   box(wood,x-23,y,49,6);owl(c,x,y-18,1.29,t+i);
  }
 }
 if(id==='mirrors'){
  for(let j=0;j<3;j++){
   const x=109+j*211;oval(gold,x,128,64,86);oval(ink,x,128,61,83);
   oval(grad(38,180,'#634282','#439296'),x,128,56,78);
   poly('#e3f7ff44',x-48,141,x+6,55,x+22,66,x-43,173);
   if(j===1&&!r.quests.includes('mirrors1')){
    line(ink,x-26,65,x+12,115,3);line(ink,x+12,115,x-17,196,3);line(ink,x+11,115,x+53,115,2);
   }else pupil(c,x,164,0,j===2?-1:1,f.house,t,2.4,f.wand);
  }
 }
 if(id==='stairs'){
  for(let j=0;j<3;j++)for(let i=0;i<11;i++){
   const x=73+j*166+(j%2?10-i:i)*16+Math.sin(t+j)*20;
   box('#303654',x,213-i*13,29,18);box('#bd916d',x,213-i*13,29,4);
  }
 }
 if(id==='portraits'){
  for(let j=0;j<5;j++){
   const x=105+j*109,y=64+14*Math.cos(j*2.7);line(ink,x-20,y,x,29);line(ink,x+20,y,x,29);
   oval(ink,x,y+19,36,32);ring(brass,x,y+19,34,30,4);star(gold,x,y+19,14);
  }
 }
 if(id==='duels'||id==='fears'||id==='charms'){
  for(let j=0;j<4;j++)flag(c,98+j*147,12,j,.68);
  if(id==='fears'){box(ink,252,95,134,143);box(wood,260,100,118,130);box(gold,318,100,2,123);oval(gold,307,149,4);}
  else{ring(h.trim,320,145,54,54,3);star(h.trim,320,145,43);glow(h.light+'77',320,145,67);}
 }
 if(id==='secret'){
  for(let i=0;i<16;i++){const x=i*46-25;line(brass,x,0,x,53+i%4*11);star(spice[i%6],x,53+i%4*11,16);}
 }
 if(id==='water'||id==='lake'){
  box('#2c8399ab',0,176,640,65);
  for(let j=0;j<45;j++)box(mist,11+j*127%613,181+j*13%59+Math.cos(j+t)*3,21,1);
  if(r.earned.cross&&id==='water')for(let j=0;j<8;j++)oval('#aae6f6',40+j*80,222-j*3,40,9);
 }
 if(id==='pitch')for(const x of [100,490]){line(gold,x,217,x,118,5);ring(gold,x,92,28,28,4);}
 if(id==='vault'){
  for(let j=0;j<13;j++)box('#142435',155+j*27,62,9,162);

 }
 if(id==='maze'){
  for(let i=0;i<12;i++){box(ink,i*57,110+i%3*25,48,38);box('#415465',i*57+2,112+i%3*25,44,32);}
 }
 if(id==='ruin'){
  box(wood,176,55,290,101);box('#1e4345',182,61,278,89);
  text(r.quests.includes('ruin0')?'L U M O S   •   2 7':'?   ?   ?',321,112,20,mist);
 }
 detailing(c,id,t,r,f);
 box(grad(235,130,below?'#426072':'#664457',ink),0,235,640,125);
 for(let j=0;j<13;j++)line('#24193185',j*50,235,(j-6)*100+320,360,2);
 for(let j=0;j<5;j++)box('#1b1a2c89',0,237+j*j*8,640,2);
 if(!outside&&!below){
  oval(h.base,315,285,238,41);ring(h.trim,315,285,232,38);
 }
}
function detailing(c,id,t,r,f){
 const {at,poly,box,oval,line,ring,star,text,grad,glow}=pen(c);
 if(id==='court'){
   for(let j=0;j<23;j++){
    const u=j*30,y=60+11*Math.cos(j*.85);
    line('#142936',u-30,60+11*Math.cos((j-1)*.85),u,y,5);oval(j%2?gold:'#f2836c',u,y+4,3);
   }
   for(const x of [98,550]){
    box(wood,x-7,210,14,24);
    for(let n=0;n<3;n++){
     const w=30+n*15,v=143+n*36;
     poly(n%2?green:'#194e46',x-w,v,x,v-74,x+w,v);
     for(let i=0;i<6;i++)oval((i+n)%2?gold:wine,x+(i-2.5)*w/3,v-8-i%2*4,4);
    }
    star(gold,x,72,17);glow('#ffb45477',x,73,34);
   }
 }
 if(id==='yard'){
   for(const x of [62,219,415,584]){
    box(ink,x-4,117,8,109);box(gold,x-10,96,20,30);poly(ink,x-18,98,x,75,x+18,98);
    box(ink,x-13,122,26,5);glow('#ffd86499',x,111,39);
   }
   for(let j=0;j<19;j++)oval('#eafaff',j*38,215,35,13+Math.cos(j)*8);
   pupil(c,414,229,0,-1,(f.house+1)%4,t,2.1,1);
   if(r.quests.includes('yard1')||r.earned.chick)owl(c,379,214,1.3,t,true);
 }
 if(id==='court'&&r.objects.court2?.high){
   for(let j=0;j<3;j++){
    const u=142+174*j,v=66+Math.sin(j*4+t*2)*9;
    box(wood,u-57,v,114,10);
    for(const a of [-1,1])box(brass,u+a*46,v+9,6,16);
    oval(ivory,u,v-3,16,5);oval(gold,u,v-6,10,5);
   }
 }
 if(id==='library'){
  for(let j=0;j<9;j++){
   const x=(j*155+t*(12+j))%760-65,y=68+Math.sin(j*4+t)*22;
   at(x,y,.51,()=>{c.rotate(.27*Math.cos(t+j));openBook(c,0,0);});
  }
 }
 if(id==='nest'){
  for(let j=0;j<23;j++){
   const a=j*47%632,v=32+(j*34+t*32)%191,x=a+Math.sin(j+t*2)*16;
   at(x,v,.45,()=>{c.rotate(t+j);poly('#f7d8af',-10,11,0,-19,11,-12,7,5);line(gold,-8,17,5,-12,3);});
  }
 }
 if(id==='water'||id==='vault'||id==='maze'){
  for(let j=0;j<12;j++){
    const x=j*56+7,v=(t*80+j*234)%180;
    line('#637ea566',x,32,x,65+j%4*10,3);oval(aqua,x,38+v,1.3,4);
    if(v>141)ring('#77e3ff88',x,221,(v-140)*.57,3);
    if(j%3===0)glow('#60cbee66',x,222,32);
  }
  if(id==='water'){
    for(let i=0;i<6;i++){
      const x=75+i*91;
      line('#262b43',x,48,x,133,4);
      ring(brass,x,138,7,7,3);oval('#e2ad62',x,124,3);
      if(i%2===0)crystal(c,x,84+Math.cos(t+i)*4,aqua,.72);
    }
    if(!r.quests.includes('water1')&&!r.earned.cross)for(let i=0;i<4;i++){
      const x=314+Math.sin(t*.46+i*3)*230;
      poly('#ea9467',x,216,x-12,209,x-12,222);oval('#efaa78',x+5,216,10,5);
    }
  }else if(id==='vault'){
   for(let j=0;j<60;j++){
    const x=j*43%614;
    oval('#e3ab4f',x,226-(j%6)*3,8,3);
   }
   for(const [j,key] of ['key','cross','chalk'].entries()){
     const x=222+j*98;
     box(ink,x-39,46,78,72);crystal(c,x,73,r.earned[key]?gold:'#646d8a');
     text(['Ключ','Лёд','Мел'][j],x,107,14,ivory);
   }
  }else{
   for(let j=0;j<8;j++){
    const x=26+j*85,y=34+j%3*13;
    box('#0b1528',x,y,20,43);box('#44647b',x+4,y,5,39);
    if(j%2===0)candle(c,x+10,y+23,t,.9);
   }
   for(const x of [196,415]){line(gold,x,45,x,201,1);sparkle(c,t,x-21,146,42,76,15,mist);}
  }
 }
 if(id==='secret'){
   for(let j=0;j<17;j++){
    const x=(82*j+28)%640,y=180+23*Math.sin(j*4.4);
    box('#412739',x-24,y-62,48,70);box(wood,x-20,y-59,41,62);
    box('#58323e',x-11,y-34,28,8);box(gold,x-2,y-31,9,2);
   }
   for(let i=0;i<4;i++){
    const x=92+150*i;box(ivory,x-27,56,55,47);
    box(['#773451','#4c7b93','#254c43','#463582'][i],x-24,59,49,35);
    star(gold,x,76,14);
   }
 }
 if(id==='pitch'){
  for(let i=0;i<90;i++){const x=i*7,y=129+Math.sin(i+t*4)*6;box(ink,x,y,7,21);oval(i%3?gold:aqua,x,y-2,3);}
  for(let j=0;j<5;j++){
   const x=(85+j*263+t*(44+j*4))%860-64,y=81+Math.sin(t+j)*24;
   broomstick(c,x,y,j%2,.42);pupil(c,x,y-4,0,1,j%4,t,.92,null);
  }
 }
 if(id==='sky'){
   const cx=320,cy=229;
   for(let a=0;a<15;a++){
    const u=a*Math.PI/14,rad=267;
    line('#98876688',cx+rad*Math.cos(u),cy-rad*Math.sin(u),cx+rad*.56*Math.cos(u),cy-rad*.56*Math.sin(u),3);
   }
   ring(brass,cx,cy,230,177,3);ring(gold,cx,cy,246,192,1);
   for(let k=0;k<8;k++){
     const x=135+k*53,y=62+Math.sin(k*2)*21;
     if(k)line('#dde6ff77',x-53,62+Math.sin((k-1)*2)*21,x,y);
     star(ivory,x,y,6);glow('#6ee6ff6a',x,y,18);
   }
 }
 if(id==='dorm'){
   box('#614152',417,203,201,23);box(brass,417,200,201,4);
   for(let j=0;j<8;j++)box(spice[j%6],463+j*15,165+j%4*6,13,35-j%4*6);
   if(r.trophy){
    ring(gold,435,153,15,12,4);ring(gold,472,153,15,12,4);
    poly(gold,425,135,482,135,472,169,454,181,436,169);
    line(brass,454,182,454,197,6);box(gold,436,194,39,6);
    star(ivory,454,151,12);glow('#ffbe5993',452,144,60);
   }
   if(r.owl>=0)owl(c,381,99,1.6,t);
   for(let j=0;j<20;j++){
     const x=j*32;line(ink,x,44,x,53+j%4*4);oval(j%3?gold:mist,x,56+j%4*4,3);
   }
 }
 if(id==='kitchen'){
  for(let j=0;j<9;j++)box(wood,j*82,191,73,36);
  for(const x of [61,185,481,528]){
    oval('#5d3734',x,185,22,6);oval('#e88549',x,181,20,8);
    for(let j=-1;j<2;j++)line(ivory,x+j*9-1,178,x+j*9+2,183);
   }
  if(r.earned.breakfast)for(let j=0;j<13;j++)oval(gold,j*31+105,221+j%3*4,2);
 }
 if(id==='duels'){
  for(const x of [70,570]){line(wood,x,84,x,217,5);poly(wine,x-34,99,x+34,99,x+24,139,x,155,x-24,139);star(gold,x,120,21);}
  sparkle(c,t,161,53,320,182,32,gold);
 }
 if(id==='lab'){
  for(let j=0;j<6;j++){
    const x=72+j*101;line(ink,x,32,x,69,2);
    oval(gold,x,71,7);glow('#fab66c88',x,71,27);
  }
  for(let i=0;i<26;i++)ring('#acffce88',311+Math.cos(i+t)*41,180-(t*32+i*21)%145,3+i%3);
 }
 if(id==='stairs'){
   for(let i=0;i<4;i++){
    const x=53+i*171;
    for(let j=0;j<9;j++)ring('#a5825a99',x,50+j*14,5,9,1.8);
   }
 }
}

export const propX=[116,319,525];
export function center(r,id,n){
 const o=r.objects[id+n]||{};
 if(o.near)return [243+n*82,260];
 return [propX[n]+(o.dx||0),191+(o.high?-48:0)+(o.dy||0)];
}
export function drawProp(c,r,f,id,i,t,selected=false){
 const {box,poly,line,star,ring,at,oval,text,glow}=pen(c);
 const [x,y]=center(r,id,i),k=id+i,o=r.objects[k]||{},name=locations[id].props[i];
 const v=y+(o.high?Math.sin(t*3)*6:0);
 if(!o.near&&!o.high&& !['yard','lake','water','pitch','maze','portraits','vault','dorm','court','kitchen','stairs','nest','sky'].includes(id)){
  box(ink,x-47,208,94,27);box(wood,x-51,206,102,7);box(gold,x-50,206,100,2);
 }
 if(o.fire||o.shine||o.ice||selected||active(r,1))glow(o.ice?'#69bfffcc':selected?'#fff5b079':'#fba646ab',x,v,64);
 const one=(a)=>a.includes(name);
 at(x,v,o.scale||1,()=>{
  if(o.funny){
   if(name==='Преподаватель'){box(wood,-21,-14,41,9);for(const d of [-1,1])box(brass,d*12,-6,5,25);}
   else{oval('#f9b252',0,0,24,18);oval('#f9d456',11,-13,14);oval(ink,14,-16,3);box('#f07242',21,-13,14,6);}
  }
  else if(name==='Стеллаж'){
   box('#3a2133',-44,-48,88,68);
   for(let j=0;j<2;j++){
    for(let n=0;n<9;n++){
     const h=12+(j*5+n*17)%14;
     box(spice[(j*2+n)%6],-39+n*9,13-j*29-h,7,h);box(gold,-38+n*9,15-j*29-h,5,1);
    }
    box('#ca8461',-46,14-j*29,92,5);
   }
  }else if(name==='Ступка'||name==='Кастрюля'){
    oval('#38405d',0,-2,31,22);oval(mist,0,-15,33,12);oval(ink,0,-15,28,8);
    if(name==='Ступка')line('#c98453',-4,-12,26,-42,10);
    else{oval('#e87647',0,-15,23,6);for(let n=0;n<8;n++)oval('#fff9dd77',Math.sin(t*2+n)*13,-20-(n*6+t*12)%28,3);}
  }else if(name==='Письмо'){
    box('#e5b57d',-30,-26,60,44);poly(ivory,-30,-26,30,-26,0,0);oval(wine,0,-4,7);
    if(o.near||o.high)sparkle(c,t,-31,-45,60,46,12,gold);
  }else if(name==='Глобус'){
    ring(gold,0,-7,31,31,2);oval('#1a447b',0,-7,26);
    for(let j=0;j<5;j++)ring(aqua,0,-7,6+4*j,26);
    line(gold,-26,8,27,-26,2);star(gold,0,-7,9);
  }else if(name==='Телескоп'){
    for(const a of [-1,1])line(wood,0,-12,24*a,24,5);
    line(ink,-31,6,28,-33,22);line(brass,-31,6,28,-33,15);oval(gold,28,-33,12);oval('#346a87',28,-33,8);star(ivory,28,-33,6);
  }else if(name==='Мяч'){
    oval(wine,0,-7,20);ring(gold,0,-7,20,20,3);star(ivory,0,-7,13);glow('#fbb65988',0,-7,39);
  }else if(name==='Лейка'){
   ring(mintTone,18,-2,16,14,4);box(green,-21,-19,44,37);poly(aqua,-18,6,-45,-22,-9,-5);star(gold,0,0,10);
  }else if(name==='Флаконы'){
   for(let j=-1;j<=1;j++){
    if(r.broken)poly(mist,j*23,10,j*23+10,1,j*23+8,15);
    else bottle(c,j*24,Math.abs(j)*8-8,spice[j+1],.76);
   }
  }else if(name==='Вентиль'||name==='Маховик'){
   ring(brass,0,-7,27,27,6);oval(gold,0,-7,6);
   for(let n=0;n<6;n++)line(wood,0,-7,25*Math.cos(n*1.047+t*.45),25*Math.sin(n*1.047+t*.45)-7,4);
  }else if(name==='Решётка'){
    box(ink,-32,-37,64,55);for(let n=0;n<6;n++)box(mist,-28+n*11,-37,3,55);
    box(brass,-32,-15,65,6);box(gold,-7,-13,15,13);
  }else if(name==='Люк'){
    oval(ink,0,5,38,13);if(!o.open){oval(wood,0,2,34,11);ring(gold,0,-4,11,4,2);}
  }else if(name==='Плёнка'){
    oval(ink,0,-5,25);ring(mist,0,-5,24,24,4);for(let i=0;i<6;i++)oval(mist,15*Math.cos(i*1.047),15*Math.sin(i*1.047)-5,5);
  }else if(name==='Витрина'){
    box(ink,-37,-43,74,60);box('#517589',-33,-39,66,51);for(let i=-1;i<=1;i++)crystal(c,i*21,-12,spice[1+i],.69);
  }else if(name==='Билет'){
    box(gold,-37,-23,74,36);text('02 · 27',0,1,16,ink);
  }else if(name==='Подушка'){oval(ivory,0,-3,36,19);star(gold,0,-3,13);}
  else if(one(['Сундук','Шкаф','Сейф']))chest(c,0,-2,o.open,.91);
  else if(name==='Камин'){
    fireplace(c,0,18,.74,t,o.fire);
  }else if(one(['Свечи','Канделябр','Горелка','Фонарь','Факел','Лампа'])){
   if(o.fire||o.shine)candle(c,0,-16,t,1.7);
   else{box('#c89962',-11,12,22,6);box('#f2d5a4',-6,-16,12,29);box(ink,-1,-21,2,6);}
  }else if(name==='Метла')broomstick(c,0,-3,r.broom,.84);
  else if(name==='Снеговик'){
   oval(mist,0,2,17);oval(ivory,0,-18,12);box(ink,-14,-30,28,4);box(ink,-8,-39,16,11);box(redTone,-15,-9,29,6);
   oval(ink,-4,-19,2);oval(ink,4,-19,2);poly('#ee7232',0,-17,13,-14,0,-13);
  }else if(one(['Стеллаж','Словарь','Карта','Плёнка','Билет','Доска','Письмо']))openBook(c,0,-2,.93);
  else if(one(['Перо','Перья','Плющ','Росток'])){
   line(mintTone,0,14,0,-22,3);
   for(let j=0;j<3;j++)for(const d of [-1,1])poly(j%2?green:aqua,0,7-10*j,16*d,4-j*10,23*d,-7-j*10,7*d,-4-j*10);
   if(name==='Росток')star(gold,0,-24,11);
  }else if(one(['Певица','Садовник','Картограф']))framed(c,0,-8,i,t,o.open||o.shine);
  else if(one(['Преподаватель','Чучело'])){at(0,13,2.1,()=>drawNikitaSprite(c,0,0,0,-1));box('#642635',-14,-35,31,9);}
  else if(one(['Вентиль','Телескоп','Глобус','Колокол','Гонг','Маховик','Кольцо','Мяч','Стекло','Рама','Трещина','Щит'])){
   oval(ink,0,-4,21);ring(gold,0,-4,21,21,3);ring(spice[i],0,-4,14);star(ivory,0,-4,11);

  }else if(one(['Фонтан','Вода','Сугроб'])){
   oval(o.ice?mist:'#4995ae',0,6,39,12);
   if(name==='Сугроб')oval(snowTone,0,-1,33,13);
   if(name==='Фонтан'&&!o.ice)for(let j=0;j<15;j++)for(const a of [-1,1])oval(aqua,j*2*a,6-31*Math.sin(j/14*Math.PI),2);
  }else if(name==='Лодка'){
   poly(wood,-39,-9,37,-9,22,13,-25,13);line(gold,-35,-7,33,-7,3);poly(snowTone,0,-10,1,-37,26,-11);
   if(!r.quests.includes('lake0'))box(blackTone,-16,-4,9,9);
  }else if(name==='Круассан'){
   for(let j=-3;j<=3;j++)oval(j%2?gold:brass,j*8,j*j-6,11-Math.abs(j)*1.5);
  }else if(one(['Стол','Парта','Насест','Подушка','Плита'])){
   box(wood,-28,-14,56,10);for(const a of [-1,1])box(brass,a*21,-4,4,20);
   if(name==='Подушка')oval(mist,0,-18,28,13);
  }else if(name==='Флаг')flag(c,0,-33,f.house,.5);
  else if(name==='Ключ'){ring(gold,-16,-10,9,9,5);line(gold,-9,-5,19,13,5);box(gold,12,0,6,9);}
  else if(name==='Кристаллы')crystal(c,0,0,aqua);
  else bottle(c,0,0,spice[(i+2)%6],1.2);
  if(o.ice)for(let j=0;j<9;j++)star(aqua,j*7-29,9*Math.cos(j+t),7);
  if(o.fire&&!one(['Горелка','Свечи','Камин']))for(let j=0;j<5;j++)poly(gold,-18+j*7,16,-14+j*7,-2+Math.cos(t*7+j)*7,-10+j*7,16);
  if(o.open)star(gold,25,-20,7);
 });
 const tag=selected?gold:ink;
 const titleY=id==='court'&&i===1&&!o.high?154:clamp(v-72,39,243);
 box(tag,x-54,titleY,108,22);text(name,x,titleY+16,13,selected?ink:ivory);
 if(o.high)sparkle(c,t,x-24,v+16,48,70,13,mist);
 if(active(r,1)&&['Сундук','Сейф','Люк','Письмо','Ключ','Шкаф'].includes(name)){
  ring(gold,x,v-3,44,40,2);star(ivory,x+32,v-32,8);
 }
}
const redTone='#ce4753',snowTone='#dfeeff',mintTone='#75ce97',blackTone='#271735';
export function companion(c,r,f,x,y,t,scale=1){
 const {at,box,line,text,star}=pen(c);
 const q=r.objects.lion||{};
 at(x,y,scale*(q.scale||1),()=>{
  if(active(r,8))c.filter='hue-rotate(95deg)';
  drawPaperLionSprite(c,0,0,t*44);
  c.filter='none';
  if(r.items.includes(4)){box(houses[f.house].base,-5,-5,10,2);box(gold,-1,-5,2,2);}
  if(q.funny)text('♫',4,-13,8,gold);
  if(q.shine)star(gold,0,-14,3);
 });
}
export function walkArt(c,t,f,r,g){
 const {at,box,line,text,star,glow}=pen(c),id=r.room,room=locations[id];
 walls(c,id,t,r,f);
 for(let i=0;i<3;i++)drawProp(c,r,f,id,i,t,g.chosen===i);
 const h=g.hero,x=h.x,y=h.y;
 const o=r.objects.self||{},lift=active(r,3)||o.high?25+Math.cos(t*3)*4:0;
 const size=active(r,5)?3.1:o.scale?1.8*o.scale:1.88;
 c.save();
 if(active(r,0))c.globalAlpha=.4;
 if(active(r,4))corgi(c,x,y,t*44,h.dir,'run',1.55);
 else pupil(c,x,y-lift,h.walk,h.dir,f.house,t,size,f.wand);
 c.restore();
 if(o.shine)glow('#f7ffaeaf',x,y-lift-23,36);
 if(o.open)star(gold,x-15,y-lift-22,7);
 if(active(r,6))for(const d of [-1,1])line(ink,x,y-lift-size*13,x+d*size*7,y-lift-size*14,3);
 if(r.items.includes(5))sparkle(c,t,x-22,y-lift,45,19,10,gold);
 if(r.items.includes(3))sparkle(c,t,x-44,y-67,88,68,16,gold);
 if(active(r,4)&&!r.earned.nose&&id==='yard')for(let j=0;j<7;j++){
   const k=(j+.4*Math.sin(t*4))/7;
   oval('#ffb097',x+(319-x)*k,y+(181-y)*k,3,2);
 }
 companion(c,r,f,x-36*h.dir,y+4-(r.objects.lion?.high?42:0),t,1.95);
 if(r.owl>=0){
  c.save();
  if(r.owl===1)c.filter='grayscale(90%) brightness(1.45)';
  if(r.owl===2)c.filter='brightness(.63) hue-rotate(70deg)';
  owl(c,clamp(x+42*h.dir,38,602),y-60+Math.cos(t*4)*6,1,t,true);
  c.restore();
 }
 if(r.trophy&&id==='court')sparkle(c,t,161,53,316,140,51,gold);
 const pulse=Math.max(0,1-(g.now-g.castAt)/.73);
 if(pulse){
  const u=g.castX,v=g.castY;
  line('#fff0cddd',x+h.dir*25,y-24,u,v,pulse*4);glow('#fffaaeaa',u,v,pulse*87);
  for(let i=0;i<18;i++)star(spice[i%6],u+Math.cos(i*2.7)*(1-pulse)*65,v+Math.sin(i*2.7)*(1-pulse)*59,pulse*8);
 }
 if(g.walkTo)star(aqua,g.walkTo.x,g.walkTo.y,9);
 box('#141329ec',0,0,640,34);text(room.name,13,24,18,ivory,'Georgia,serif','left');
 text(g.spell==null?'✦  Исследование':'✦  '+charms[g.spell][0],627,23,15,g.spell==null?mist:gold,'Georgia,serif','right');
 box('#15132cec',0,320,640,40);
 text('‹  '+g.left,15,346,15,ivory,'Georgia,serif','left');
 text(g.right+'  ›',625,346,15,ivory,'Georgia,serif','right');
 text('◆  '+room.floor,320,346,15,gold);
}
export function routeMap(c,t,f,r,level){
 const {box,oval,text,star,line,grad}=pen(c);
 box(grad(0,360,'#161c3c','#372e4c','#191627'),0,0,640,360);
 sparkle(c,t,0,5,640,310,50);

 for(let j=0;j<4;j++){
  const y=70+j*72;
  box(level===j?'#ad7a47':'#624365',22,y-24,596,48);box(level===j?'#47314a':'#221d39',24,y-22,592,44);
  const a=onFloor(floors[j]);
  text(floors[j],40,y+6,16,level===j?gold:mist,'Georgia,serif','left');
  line('#9a786c',175,y,590,y,2);
  a.forEach((room,i)=>{
   const x=181+402*i/(a.length-1);
   oval(ink,x,y,18);
   if(room.id===r.room)star(gold,x,y,27);
   oval(lock(r,room.id)?'#55516a':r.seen.includes(room.id)?'#369783':wood,x,y,14);
   text((i+1),x,y+5,14,ivory);
  });
 }
 text('Открыто  '+r.seen.length+' / '+Object.keys(locations).length,320,26,17,gold);
 text('Нажми на этаж, затем выбери дверь',320,346,16,ivory);
}
export function scoreArt(c,t,f,r,ceremony){
 const {box,text,star,grad,at}=pen(c);
 box(grad(0,360,'#181330','#603a48','#1f1931'),0,0,640,360);
 for(let i=0;i<4;i++)flag(c,119+i*134,0,i,.86);
 sparkle(c,t,0,15,639,285,ceremony?135:32);
 cups(c,320,216,t,f,r,true);
 text(ceremony?'К У Б О К    Т В О Й':'К У Б О К    Ф А К У Л Ь Т Е Т О В',320,343,ceremony?21:15,gold);
 if(ceremony){pupil(c,29,270,0,1,f.house,t,1.82,null);companion(c,r,f,612,270,t,1.75);}
}
export function certificate96(c,t,r,f){
 const {box,poly,text,at,star,line,oval,ring,grad,glow}=pen(c);
 const h=houses[r.champion],scores=cupScores(r,{...f,house:r.champion});
 box(grad(0,360,'#100d24','#292440',h.base),0,0,640,360);
 for(let i=0;i<60;i++){
  const x=i*113%640,y=i*173%360;star('#fff0dcb0',x,y,i%3+1);
 }
 for(let i=0;i<2;i++){
  const x=13+5*i,y=13+5*i;
  for(const a of [-1,1]){
    line(h.trim,x,180+(180-y)*a,640-x,180+(180-y)*a);
    line(h.trim,320+(320-x)*a,y,320+(320-x)*a,360-y);
    for(const d of [-1,1])star(h.trim,320+(320-x)*a,180+(180-y)*d,12);
  }
 }
 for(const x of [70,570])flag(c,x,16,r.champion,1.08);
 text('В Е Ч Е Р Н Е Е   О Т Д Е Л Е Н И Е',320,61,15,h.trim);
 text('Кубок факультетов',320,109,37,ivory);
 line('#947855',135,128,505,128);
 text('Аня  ·  '+h.name,320,168,28,h.trim);
 text('Шесть испытаний     ✦     '+scores[r.champion]+' очк.',320,201,17,ivory);
 if(r.starsign){
  sign(c,r.starsign.points,243,216,154,57,t,true);
  text('«'+r.starsign.name+'»',320,296,15,ivory);
 }
 text('27  •  XII  •  2026',320,324,13,h.trim,'monospace');
 pupil(c,109,284,0,1,r.champion,0,3.8,f.wand);
 companion(c,r,{...f,house:r.champion},57,285,0,2.4);
 glow('#ffbc4c8a',530,226,76);
 for(const d of [-1,1])ring(gold,530+d*35,214,20,19,6);
 box(brass,525,238,10,37);box(gold,504,271,52,7);
 poly(gold,491,193,569,193,553,237,530,248,507,237);
 poly('#b06b32',530,193,569,193,553,237,530,248);
 oval('#844b35',530,193,39,7);ring(gold,530,193,39,7,2);
 star(ivory,530,216,14);
 for(let j=0;j<6;j++)star(gold,468+j*25,170-16*Math.sin(j/5*Math.PI),6);
}
