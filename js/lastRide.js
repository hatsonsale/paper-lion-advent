import {kit,ink,cream,snow,blue,gold,red,fir,mint,clamp,sky,spruce,actors,tram,frameArt,lantern} from './lastCity.js?v=103';
import {stops} from './december.js?v=103';
import {reader,pine,cover} from './pressArt.js?v=99';
import {drawAnyaSprite} from './sprites.js?v=57';
import {folded} from './saturdayArt.js?v=69';
import {corgi} from './silvaArt.js?v=62';

function household(c,j,t){
 const {box,oval,line,at,star,text,garland}=kit(c);
 box(j%2?'#ce8260':'#f3bf85',0,0,162,112);box('#87544b',0,89,162,23);
 const person=(x,i=1,k=2.55)=>reader(c,x,96,k,i,t*.37,j===4);
 if(!j){person(58);box('#623942',15,70,133,33);oval(cream,105,73,28,12);for(let n=0;n<40;n++)box([fir,gold,red][n%3],84+n*16%43,66+n*13%14,4,4);line(ink,114,71,143,41+9*Math.sin(t*5),4);}
 if(j===1){const dx=16*Math.sin(t*2);person(62+dx,4);person(99+dx,0);text('♫',37,38+5*Math.sin(t*3),24,ink);}
 if(j===2){person(90,1,1.8);box(blue,14,76,138,26);oval(ink,126,26,17);oval(cream,126,26,15);line(ink,126,26,134,25,2);line(ink,126,26,121,15,2);text('z  z',69,32,14,ink);}
 if(j===3){spruce(c,105,96,.4,t);person(49,4);star(cream,77+5*Math.sin(t),51,7);}
 if(j===4){person(65);box('#703645',70,75,90,25);box(ink,81,39,68,35);box(cream,85,43,60,26);text('БЛ',115,63,18,red);}
 if(j===5){person(85);if(Math.sin(t*2)>-.6)garland(5,9,155,t,21,12);box(wood,61,89,47,19);}
 if(j===6){person(35);person(82,3);corgi(c,118,92,t*44,-1,'sit',1.33);}
 if(j===7){box('#386457',12,53,138,51);person(66,4);person(101,2);box('#7f3650',16,70,128,34);for(let n=0;n<6;n++)star(gold,n*20+31,83,6);}
}
export function courtyard(c,t,index,age=0){
 const {box,at,text,grad,oval,glow,flakes,garland}=kit(c);
 box(grad(0,450,'#191a32','#946355'),0,0,800,450);
 for(let i=0;i<8;i++){
  const x=27+(i%4)*193,y=38+Math.floor(i/4)*176;
  box(ink,x-6,y-6,174,128);
  c.save();c.beginPath();c.rect(x,y,162,112);c.clip();c.translate(x,y);household(c,i,t);c.restore();
  box(ink,x,y+11,162,4);box(snow,x-9,y+114,180,7);
  if(i===index)glow('#ffb34466',x+81,y+35,114);
  oval(i===index?gold:ink,x+82,y+129,15);text(i+1,x+82,y+135,16,i===index?ink:cream);
 }
 if(index>=0){
  const k=clamp(age*2.7),d=1+1.4*k;
  const x=27+index%4*193,y=38+Math.floor(index/4)*176;
  box('#0b1129aa',0,0,800,450);
  at(x+(319-x)*k-81*(d-1),y+(120-y)*k-56*(d-1),d,()=>{
   box(ink,-6,-6,174,124);box(gold,-3,-3,168,118);
   c.beginPath();c.rect(0,0,162,112);c.clip();household(c,index,t);
  });
 }
 garland(0,1,816,t,19,32);box('#bdcadd',0,392,800,58);actors(c,390,428,t,{k:2.47,coffee:true});flakes(t);
}
const wood='#7c4538';
export function arrival(c,t,p){
 const {box,line,at,flakes,sign}=kit(c);
 sky(c,t);for(let i=0;i<14;i++)pine(c,i*67,333,2.4+i%4*.4);
 box('#b7c3df',0,308,800,142);
 for(let j=0;j<2;j++){box(ink,0,322+j*13,800,4);line(ink,0,83+j*3,800,83+j*3,2);}
 for(const x of [72,739]){box(ink,x,44,7,294);box(ink,x-41,74,90,9);}
 tram(c,1055-634*p,317,.99,t,p>.98);
 actors(c,247,391,t,{coffee:true});lantern(c,89,389,1.55,t);
 sign('31    ДЕКАБРЬ — ЯНВАРЬ',399,32,302,ink,gold,21);flakes(t);
}
export function viewOutside(c,t,i,travel,state){
 const {box,at,oval,text,line,poly,grad,glow,sign,flakes,garland}=kit(c);
 sky(c,t,travel);

 box('#a5b7d7',0,312,800,138);
 for(let j=0;j<16;j++)pine(c,((j*93-travel*.27)%1240+1240)%1240-120,312+j%3*12,1+j%4*.45);
 if(i===0){
  for(let j=0;j<13;j++){const u=156+j*39;box('#64434a',u,246,14,77);box(cream,u-2,241,18,8);}
  box(wood,150,258,498,12);box(snow,149,253,501,5);
  lantern(c,395,325,1.56,t);oval(red,405,235+Math.sin(t*4)*6,13,9);oval(ink,414,234+Math.sin(t*4)*6,5);
  for(let j=0;j<3;j++)oval(ink,398+j*4,231+Math.sin(t*4)*6+j*3,2);
 }else if(i===1){
  box('#9c473b',212,163,358,156);poly(fir,182,165,233,85,548,85,596,165);
  box('#9a483e',496,61,98,258);box(snow,493,58,106,9);
  for(const u of [495,567])poly(ink,u,62,u+13,12,u+28,62);
  for(let j=0;j<6;j++){const u=241+j*58;oval(ink,u,214,21,39);oval(gold,u,214,16,32);box(ink,u-1,177,3,69);glow('#ffbf5870',u,214,49);}
  for(let j=0;j<11;j++){box('#93413d',216+j*33,290,29,25);box('#7d3234',216+j*33,290,27,3);}
  box(ink,507,89,13,42);box(ink,538,89,13,42);box(ink,569,89,13,42);
  sign('ГЭС-2',124,248,112,fir);sign('КНИГИ',678,257,119,red);text('♪',473,136+Math.sin(t)*9,36,cream);
 }else if(i===2){
  for(let j=0;j<4;j++){box('#4a465b',40+j*42,90+j*14,22,221);for(let n=0;n<6;n++)oval('#ecebf447',54+j*42+n*8,88+j*14-(t*15+n*11)%72,13);}
  box('#464455',241,61,359,268);
  for(let j=0;j<9;j++)for(let n=0;n<9;n++){
   const lit=[12,19,37,42,59,68].slice(0,travel<0?6:1+Math.floor(travel/7)).includes(j*9+n),u=255+n*38,v=71+j*27;
   box(lit?gold:'#29314c',u,v,24,17);if(lit)glow('#ffcf6591',u+8,v+9,28);
  }
  sign('РОДОНИТОВАЯ',547,272,168,blue);
 }else if(i<7){
  const shade=[null,null,null,'#91404a','#546065','#226456','#23334d'][i];
  box(ink,180,93,460,236);box(shade,189,102,442,218);box(snow,168,90,484,12);
  for(let j=0;j<4;j++){
   const u=208+104*j;box(ink,u,165,93,116);box('#ffc77d',u+5,171,83,102);
   if(i===4)folded(c,u+43,213,29,j,Math.sin(t+j)*.5);
   if(i===5){reader(c,u+34,272,3,j,t,true);cover(c,u+69,238,.56,j);}
   if(i===6){box('#142138',u+7,176,79,91);at(u+48,238,1.95,()=>drawAnyaSprite(c,0,0,0,1));text('23:59',u+46,258,15,gold);}
   if(i===3)reader(c,u+41,271,3.8,j,t);
   box(ink,u+44,165,4,36);box(snow,u-3,275,99,5);glow('#ffaa534a',u+42,209,59);
  }
  if(i===4)for(let k=0;k<6;k++)box(['#fd6e6e88','#ffa24f88','#ffe33388','#63cf8488','#28bff488','#af9eff88'][k],341+k*9,260+Math.sin(t)*9,10,39);
  sign(i===3?'ПО ОДНОЙ И ДОМОЙ':i===4?'ЛЕНИВАЯ СУББОТА':i===5?'БУМАЖНЫЙ ЛЕВ':'АНЯ   /   31 ДЕКАБРЯ',410,118,324,ink,gold,23);
  garland(180,88,465,t,17,28);
  if(i===3){for(let j=0;j<5;j++)reader(c,270+j*75+8*Math.sin(t*3+j),348+5*Math.sin(j+t*4),2.6,j,t);oval(snow,603,313,28);oval(snow,603,274,19);box(ink,580,256,47,6);}
 }else for(let j=0;j<14;j++)pine(c,45+j*59,352,2.7+j%4*.63);
 if(i<7){spruce(c,112,354,.83,t);lantern(c,675,353,1.53,t);}
 for(let j=0;j<9;j++)box('#abc2df',0,358+j*13,800,2);
 flakes(t);
}
export const carStarts=[0,10,20];
export function gallery(c,t,s,art,g){
 const {box,oval,line,at,sign,grad,text,glow,star}=kit(c),v=g.car,move=g.motion;
 const sway=2*Math.sin(t*3),bg=['#723439','#2f524b','#4a3852'][v];
 box(bg,0,0,800,450);
 c.save();c.beginPath();c.rect(25,145,750,136);c.clip();
 at(0,86,1,()=>{
  c.translate(0,-95);viewOutside(c,t,s.stop,move,null);
  for(let i=0;i<6;i++)box('#1e2d4d',((i*272-move)%1632+1632)%1632-36,0,11,330);
 });c.restore();
 for(let i=0;i<6;i++){
  const x=16+i*130;
  box(ink,x,137,13,145);box('#d59965',x+3,141,5,131);
  box('#f3cdbf35',x+13,137,116,140);line('#fff3c82e',x+20,248,x+83,146,11);
 }
 box(ink,0,122,800,27);box('#bf8762',0,134,800,10);
 box('#4d3031',0,272,800,178);
 for(let i=0;i<18;i++)box('#784737',i*46,318,44,132);
 for(let j=0;j<6;j++){
  const x=19+j*131;
  box('#201c31',x,251,110,85);box('#ab603b',x+5,257,100,71);
  for(let k=0;k<5;k++)box('#ce8550',x+6,258+k*12,98,7);
  box(ink,x-3,316,117,43);box('#bf7344',x,319,111,12);
  if(j<6-s.stop)reader(c,x+49,337+sway,2.65,j+v*2,t*.28,j%2===0);
 }
 for(let x of [11,779]){
  box('#ecba68',x,139,7,236);box(ink,x-4,350,15,20);
 }
 for(let j=0;j<6;j++){const x=j*129+75;box('#ffedab',x-24,8,47,6);glow('#ffc2539a',x,10,53);}
 const count=v===2?11:10;
 for(let j=0;j<count;j++){
  const n=carStarts[v]+j,x=(j+.5)*800/count;
  box(ink,x-33,28,66,92);box('#c89159',x-31,30,62,88);
  frameArt(c,art[n],x-26,36,52);
  box(ink,x-28,94,56,22);text(n+1,x,111,16,s.read.includes(n)?mint:gold,'monospace');
  if(s.read.includes(n))star(mint,x+19,106,6);
 }
 actors(c,g.x,398,t,{moving:g.walk,dir:g.dir,k:2.82,dog:clamp(g.x+75,53,750)});
 sign('ВАГОН  '+(v+1)+' / 3    •    '+(s.stop<7?stops[s.stop][0].toUpperCase():'ЛЕС'),400,414,447,ink,gold,16);
}
export function ticket(c,t,s){
 const {box,grad,text,oval,line,at,star}=kit(c);
 box(grad(0,450,'#21364a','#502e3c'),0,0,800,450);
 for(let i=0;i<24;i++)box('#8d594b',0,335+i*6,800,5);
 at(394,200,1,()=>{
  c.rotate(-.05);box(ink,-300,-114,626,250);box('#ffdfa5',-312,-126,624,250);
  box(red,-312,-126,624,47);text('ГОРОДСКОЙ ЭЛЕКТРОТРАНСПОРТ',-66,-96,17,cream,'monospace');
  text('Декабрь — Январь',-44,-19,42,ink);text('07 45   /   31.12.26',-53,22,22,ink,'monospace');
  text('1  2  3    3  2  1',-55,91,36,red,'monospace');
  for(let j=0;j<19;j++)box(ink,200,-122+j*13,2,7);
  text('31',255,5,53,red);
  if(s.punch)for(let i=0;i<5;i++)oval(ink,255+22*Math.cos(i*1.257),63+22*Math.sin(i*1.257),6);
  else star(red,252,67,15+Math.sin(t*3)*6);
 });
}
