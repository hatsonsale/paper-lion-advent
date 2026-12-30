import {brush,ingredient,ink,cream,red,fir,gold,mint,blue,wood,dish,detail} from './feastArt.js?v=102';
import {folded} from './saturdayArt.js?v=69';
import {drawPaperLionSprite,drawNikitaSprite} from './sprites.js?v=57';
import {corgi} from './silvaArt.js?v=62';
import {picture} from './tvArt.js?v=100';
import {clamp} from './feastData.js?v=101';

function mat(c,t){
 const {box,oval,line,poly,at,star,grad,glow,floor,garland}=brush(c);
 floor(0);
 // Woven runner and sofa edge in the light of a floor lamp.
 box('#48233799',61,53,690,360);
 for(let i=0;i<32;i++)line('#f8dfac',48,56+i*11,758,61+i*11,4);
 box('#803546',68,40,667,365);
 for(const d of [6,12,30,35]){
  c.strokeStyle=d%2?gold:'#cd725f';c.lineWidth=3;c.strokeRect(68+d,40+d,667-2*d,365-2*d);
 }
 for(let j=0;j<20;j++)for(const y of [62,383])star('#e1976e',102+j*31,y,7);
 for(let j=0;j<35;j++){
  const u=145+j%7*85,v=109+Math.floor(j/7)*57;
  poly('#a2484d',u-35,v,u,v-26,u+35,v,u,v+26);star('#c06752',u,v,11);
 }
 box('#122b35',114,0,552,65);box('#245453',107,0,565,45);
 for(let j=0;j<3;j++){box('#377570',113+182*j,0,178,34);box('#69978a',114+182*j,31,175,3);}
 for(const x of [126,620])box('#432932',x,48,22,32);
 glow('#ffb53b66',77,120,199);
}
function vacuum(c,t,x,y,marks,coord){
 const {box,oval,line,at,poly,glow,text}=brush(c);mat(c,t);
 for(let j=0;j<10;j++){
  if(marks.includes(j))continue;
  const [u,v]=coord(j);oval('#4414265a',u,v,23,11);
  for(let k=0;k<11;k++){
   const a=j*7+k*34,b=u+Math.sin(k*14)*21,d=v+Math.cos(k*11)*11;
   line([mint,'#ffd9a8','#ff983a'][k%3],b,d,b+9*Math.sin(a),d+7*Math.cos(a),3);
  }
  if(j%2)poly(gold,u-10,v-7,u+10,v+7,u+10,v-7,u-10,v+7);
 }
 if(marks.length>=5){
  box(cream,342,58,18,23);box(red,345,61,15,19);box(cream,352,76,23,11);box(red,349,76,22,9);
  glow('#fff5b974',353,73,28);
 }
 const dx=clamp(x,30,758),dy=clamp(y,42,397);
 line(ink,dx,dy,dx+85,476,21);line('#b9c9cc',dx,dy,dx+85,476,12);
 const flap=Math.sin(t*7)*4;
 at(dx,dy,1,()=>{
  box(ink,-46,-22,92,42);box('#396980',-42,-19,84,31);box(mint,-40,-17,80,5);box('#142234',-39,4,78,6);
  for(let i=0;i<10;i++)box(cream,-36+8*i,14,4,3);
  for(let i=-1;i<=1;i++)line('#ffe4acaa',i*19,-31+flap,i*15,-22,3);
 });
 corgi(c,clamp(dx+(dx>540?-116:116),93,712),clamp(dy+49,147,409),t*51,dx>540?1:-1,'run',3.2);
}
function windows(c,t,marks,left){
 const {box,line,oval,grad,glow,star,text}=brush(c);
 box(grad(0,450,'#4c2835','#a5674b'),0,0,800,450);
 box(ink,100,21,600,378);box(grad(30,353,'#243460','#bb727d'),113,32,574,350);
 oval('#fff1bd',520,113,42);glow('#ffe29d82',520,113,95);
 for(let i=0;i<12;i++){
  const x=116+i*47,y=227+Math.sin(i*9)*32;
  box(ink,x,y,48,381-y);box(cream,x,y,48,6);
  for(let k=0;k<15;k++)box((k+i)%4?gold:blue,x+5+k%3*13,y+15+Math.floor(k/3)*18,8,11);
 }
 for(let j=0;j<102;j++)box('#fff7e79f',118+j*61.48%564,39+(t*22+j*99.2)%330,3,3);
 for(const x of [104,393,681])box(wood,x,32,14,359);
 for(const s of [47,676]){
  box('#e0b294',s,0,83,399);
  for(let i=0;i<6;i++)box('#f9d1a9',s+4+14*i,0,5,389);
 }
 box('#fbe4be',27,384,737,30);
 for(let i=0;i<3;i++){line(ink,300+i*104,34,300+i*104,84+i*42);folded(c,300+i*104,94+i*42,36,[1,3,0][i],Math.sin(t+i)*.15,6);}
 const colors=['#ff7159',mint,gold];
 for(let i=0;i<3;i++){
  const a=85+i*122,b=85+([1,2,0][i])*122,col=colors[i],lit=marks.includes(i);
  for(let j=0;j<26;j++){
   const pt=n=>[161+18*n,lit?a+(b-a)*n/26+27*Math.sin(n*.121):a+27*Math.sin(n*.121)];
   if(!lit&&j>7)break;
   const [x,y]=pt(j);line(ink,x,y,...pt(j+1),3);oval(lit?col:'#907c69',x,y+6,5);
   if(lit)glow(col+'bd',x,y+6,14+Math.cos(t*4+j)*5);
  }
  for(const [x,y] of [[160,a],[630,b]]){
   oval(ink,x,y,27);oval(col,x,y,21);text(lit?'✓':['★','◆','●'][i],x,y+8,22,ink,'system-ui');
   if(x===160&&i===left)glow('#fff687bb',x,y,61);
  }
 }
}
function cabinet(c,t,key,marks){
 const {box,oval,line,poly,tag,glow,at,grad}=brush(c);
 box(grad(0,450,'#214649','#3c7976'),0,0,800,450);
 for(let j=0;j<22;j++)box('#305452',j*38,0,3,450);
 box(wood,61,31,680,359);box('#492c37',79,51,643,309);
 for(let i=0;i<3;i++){
  const x=220+177*i,y=225;
  if(key==='search'){
   box('#a06842',x-74,236,145,54);box(gold,x-11,257,22,7);
   const shift=marks.includes(i)?-87:0;
   box([red,fir,blue][i],x-63,100+shift,126,150);box(cream,x-63,215+shift,126,12);
   for(let j=0;j<7;j++)box('#ffffff1d',x-55+j*16,100+shift,6,150);
   if(shift){oval(cream,x,214,21,29);oval('#8d724e',x,214,17,25);}
  }else if(key==='switch'){
   box(ink,x-49,110,98,195);box(cream,x-43,119,86,176);
   box('#403443',x-32,148,64,123);box(marks.includes(i)?mint:red,x-28,marks.includes(i)?155:210,56,56);
   oval(marks.includes(i)?mint:red,x,133,7);
  }else{
   if(marks.includes(i))ingredient(c,6,x,176,1.8);
   ingredient(c,[3,30,4][i],x,marks.includes(i)?290:228,marks.includes(i)?1.2:3.1);
  }
  tag(marks.includes(i)?'Проверено':['Слева','В центре','Справа'][i],x,321,149,marks.includes(i));
 }
 if(key==='switch'){
  box('#0e153983',0,0,800,450);for(let i=0;i<3;i++)if(marks.includes(i))glow('#ffedb880',220+i*177,145,148);
  glow('#fff6de91',235+marks.length*160,210,212);
 }
}
export function activityArt(c,t,key,f,x,y,q,coord,state){
 const {box,oval,line,ring,poly,star,at,text,grad,glow,tag}=brush(c);
 const marks=q.marks;
 if(key==='vacuum'){vacuum(c,t,x,y,marks,coord);return true;}
 if(key==='lights'){windows(c,t,marks,q.left);return true;}
 if(['reserve','search','switch'].includes(key)){cabinet(c,t,key,marks);return true;}
 if(key==='wipe'||key==='washup'){
  const sink=key==='washup';
  box('#d7ba8a',0,0,800,450);
  for(let i=0;i<11;i++)for(let j=0;j<6;j++)box(i%2===j%2?'#a2c3b4':'#e5e6bf',76*i,76*j,73,73);
  if(sink){
   box(ink,76,29,640,405);box('#7f9fa9',86,37,620,382);box('#36647e',109,67,577,330);
   for(let i=0;i<95;i++)ring('#c4faff81',130+i*179%545,90+(i*61+t*8)%280,4+i%11);
  }else{
   box(wood,0,326,800,124);box(red,60,319,128,76);box(cream,90,197,72,121);box('#f2b473',93,240,66,74);
   at(695,348,6,()=>drawPaperLionSprite(c,0,0,t*44));
  }
  for(let i=0;i<(sink?6:10);i++){
   const [u,v]=coord(i);
   if(sink){
    oval(cream,u,v,76,66);ring('#538e85',u,v,61,51,4);
    if(marks.includes(i)){star(gold,u,v,25);continue;}
   }
   if(!marks.includes(i))for(let j=0;j<16;j++)oval(sink?'#ad5631':'#d78244',u+25*Math.sin(j),v+18*Math.cos(j*2.7),15-j*.61);
  }
  box(fir,x-40,y-15,80,40);box(gold,x-40,y-20,80,34);for(let i=0;i<12;i++)oval('#fff8daca',x+Math.sin(i*5)*40,y+Math.cos(i)*20,4+i%6);
  return true;
 }
 if(key==='tv'){
  box(grad(0,450,'#183048','#754336'),0,0,800,450);box(wood,0,319,800,131);
  const channel=f.channel??0;
  box(ink,100,12,600,325);box(blue,119,28,559,290);
  c.save();c.beginPath();c.rect(119,28,559,290);c.clip();
  if(channel===2&&state.tv29?.final){
   const take=state.tv29.final;
   at(119,26,.7,()=>picture(c,t,take.look,{talk:true},take.edit));
  }else{
   box([blue,red,fir][channel],119,28,559,290);
   text(['−12°  /  СНЕГ','ГУСЬ  −40%','БЛ ТВ   23:59'][channel],400,108,38,cream);
   if(channel===1)ingredient(c,40,399,217,3.8);
   else at(400,265,9,()=>drawPaperLionSprite(c,0,0,t*44));
   if(!channel)for(let j=0;j<160;j++)box(cream,119+j*51.7%558,25+(j*34+t*48)%292,3,3);
  }
  c.restore();
  if(channel===2)tag('ЗАВТРА   23:59',395,280,279,true,22);
  for(let i=0;i<3;i++)tag(['Погода','Реклама','Лев ТВ'][i],220+i*180,367,151,marks.includes(i));
  return true;
 }
 if(key==='spoon'){
  mat(c,t);dish(c,f.finished[0]??0,400,220,4,detail(f,f.finished[0]));
  const a=400+Math.cos(t*2)*156;line(ink,a,213,a+95,72,16);oval(blue,a,213,36,47);oval('#b3d2e7',a,211,27,36);
  at(702,180,4.6,()=>drawNikitaSprite(c,0,0,0,-1));return true;
 }
 return false;
}
