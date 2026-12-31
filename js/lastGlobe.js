import {kit,ink,cream,snow,blue,gold,red,fir,mint,rose,sky,spruce,actors,tram,frameArt,lantern,ease} from './lastCity.js?v=103';
import {pine,cover} from './pressArt.js?v=99';
import {folded,apartment} from './saturdayArt.js?v=69';
import {drawAnyaSprite,drawPaperLionSprite} from './sprites.js?v=57';
import {winterNikita} from './detourArt.js?v=66';
import {corgi} from './silvaArt.js?v=62';

function penguin(c,x,y,k,t){
 const {at,oval,poly,glow,box}=kit(c);
 at(x,y,k,()=>{
  glow('#92edfc9c',0,-32,69);oval('#54658c66',0,1,29,6);
  for(let d of [-1,1])oval('#f5b477',d*9,Math.sin(t*7+d)*2,10,3);
  c.rotate(.077*Math.sin(t*6));
  oval('#7b95b6',0,-34,22,38);oval('#e2e8fa',0,-34,20,36);
  oval(cream,3,-27,15,26);oval('#bedfeb',-13,-34,7,23);
  oval('#ebcde4',-14,-46,6,9);oval(ink,7,-54,2.4);
  poly('#d2975b',16,-51,38,-46,16,-44);
 });
}
export function souvenir(c,i,t){
 const {oval,poly,box,at,line,star,text}=kit(c);
 if(i===0){box(red,-11,-14,22,26);box(cream,-14,-16,28,5);star(gold,0,0,7);}
 if(i===1){oval(ink,0,0,18);oval(blue,0,0,13);oval(ink,0,0,12);oval(red,0,0,7);oval(cream,0,0,2);}
 if(i===2){box(cream,-12,-15,24,30);box('#e18b26',-10,-9,20,21);box(cream,12,-11,6,19);}
 if(i===3)cover(c,0,0,.53,2);
 if(i===4){box(cream,-21,-14,43,29);box(red,-21,-14,43,5);text('31',0,9,17,red);}
 if(i===5)at(0,10,2.5,()=>drawPaperLionSprite(c,0,0,t*44));
 if(i===6){line(ink,0,-12,0,17,3);for(let n=0;n<4;n++)poly([rose,gold,mint,red][n],-22+n*11,0,0,-18,-11+n*11,0);}
 if(i===7){box(red,-22,-6,44,16);box(ink,-13,-13,28,9);for(let n of [-1,1])oval(ink,n*14,10,6);box(gold,17,-4,5,4);}
 if(i===8){oval('#ff852b',0,2,16);oval(fir,7,-14,9,5);oval(gold,-6,-5,4);}
 if(i===9)folded(c,0,0,22,3,t*.35,8);
}
function foxGoose(c,t){
 const {poly,box,line,oval,at,glow}=kit(c);
 for(const x of [-170,159]){
  box('#6f4143',x-24,-99,48,105);box('#cf8556',x-19,-94,38,61);box(ink,x-29,-40,63,8);
 }
 at(-143,-55,1,()=>{
  oval('#e3d3b9',0,-9,44,30);oval(cream,-10,-15,25,15);
  line('#ebdabf',16,-8,22,-109,24);oval('#f6e8cd',33,-109+2*Math.sin(t),25,25);oval(ink,40,-114,3);
  poly('#f5a447',54,-111,85,-97,51,-93);line('#ebdabf',23,-108,32,-117,20);
 });
 at(149,-64,1,()=>{
  oval('#d85a32',0,2,27,34);oval(cream,-5,6,13,23);
  poly('#ff883e',-30,-86,-8,-65,11,-63,31,-88,24,-42,-6,-21,-26,-43);
  poly(cream,-27,-46,-6,-22,23,-43,-4,-37);oval(ink,-5,-31,4);oval(ink,-15,-50,3);oval(ink,8,-51,3);
  poly('#ea6729',14,17,53,4,70,19,45,34,11,30);poly(cream,51,7,71,18,53,27);
 });
 for(const x of [-114,101])box(ink,x,-47,12,54);
 poly(ink,-153,-95,126,-95,163,-31,-177,-31);poly('#fff1d2',-150,-98,124,-98,157,-38,-174,-38);
 for(let j=0;j<6;j++){const x=[-111,-65,73,109,-26,34][j],y=j%2?-50:-80;box('#a4836d',x-10,y-26,21,30);box(j===0||j===3?gold:'#fff9e6',x-8,y-22,17,24);}
 glow('#ffcf7eae',0,-102,96);oval('#8db6ce',0,-98,28);oval('#d8eef4',-8,-108,6);box(wood,-30,-70,60,8);
}
const wood='#894534';
export function forest(c,t,n,travel,table=false){
 const {box,oval,line,poly,grad,glow,at,flakes,star,text}=kit(c);
 sky(c,t,travel);
 box(grad(257,193,'#8894b5','#283765'),0,257,800,193);
 for(let i=0;i<42;i++){
  const x=i*19.7,h=20+i*43%49;box(ink,x,257-h,22,h);
  for(let j=0;j<3;j++){box(gold,x+6,244-j*12,6,7);box('#ffc77a26',x+6,258,5,28+12*Math.sin(i));}
 }
 for(let i=0;i<120;i++)box('#b0e8ff48',(i*43.2+Math.cos(i+t)*7)%800,261+i*17%165,8+i%22,1);
 if(!table){
  poly('#d8e6f4',0,227,290,271,463,353,800,331,800,450,0,450);
  for(let l=0;l<3;l++)for(let j=0;j<9;j++){
   const x=(j*165+1600-(travel*(1+l*.42))%1485)%1485-170;
   const y=274+l*30+14*Math.cos(j*16);
   pine(c,x,y,1.3+l*1.35+j%3*.42);
   line(ink,x,y-180,x,y-104,1);
   const v=y-110+4*Math.sin(j+t);glow('#ffc6519a',x,v,44);folded(c,x,v,20+l*3,j%5,t*.15+j,8);
  }
  for(let j=0;j<30;j++)glow('#ffed9dde',j*71%800+9*Math.sin(t+j),173+j*13%201+15*Math.cos(t+j),4+3*Math.sin(j+t*.8));
  actors(c,215,391,t,{moving:true,dog:304});
  penguin(c,661,382,1.06,t);penguin(c,590,402,.57,t+.9);
  for(let i=0;i<n;i++)at(53+i*26,235+23*Math.sin(t*1.5+i*.5),.66,()=>{glow('#ffe174dc',0,0,35);souvenir(c,i,t);});
  if(n<10){const y=313+Math.sin(t*2)*8;glow('#ffc96ec9',446,y,63);star('#fff3bc9c',446,y,55);at(446,y,1.23,()=>souvenir(c,n,t));}
 }else{
  pine(c,25,371,4.7);pine(c,774,379,4.1);lantern(c,712,376,1.28,t);
  oval('#acc6e680',399,377,246,36);
  at(394,370,1.08,()=>foxGoose(c,t));
  penguin(c,117,379,.89,t);penguin(c,162,398,.52,t+.7);
  for(let i=0;i<10;i++)at(392+218*Math.cos(i*.628+t*.14),248+139*Math.sin(i*.628+t*.14),.56,()=>{glow('#ffde82ae',0,0,35);souvenir(c,i,t);});
 }
 flakes(t,110);
}
export const objects=['Дом','Лавка','Редакция','Бар','Трамвай','Ёлка','Промзона','Сильва','Никита','Аня','Лев'];
const layout=[[306,208],[383,196],[480,204],[550,227],[400,265],[249,253],[451,139],[338,317],[400,318],[455,318],[506,310]];
export const arrange=()=>layout.map(([x,y],id)=>({id,x,y}));
function model(c,id,t,on){
 const {box,oval,at,poly,line,text,glow,sign}=kit(c);
 if(id<4){
  const h=[60,43,71,47][id],w=[66,73,81,73][id];
  box(ink,-w/2,-h,w,h);box([red,blue,'#a95747',fir][id],-w/2+3,-h+3,w-6,h-5);
  poly(ink,-w/2-5,-h,0,-h-24,w/2+5,-h);poly(snow,-w/2-6,-h-2,0,-h-27,w/2+6,-h-2);
  for(let i of [-1,1]){box(ink,i*20-6,-27,14,19);box(on?gold:blue,i*20-4,-25,10,14);if(on)glow('#ffb8449a',i*20,-17,20);}
  box(ink,-6,-19,12,19);box(snow,-w/2-2,-4,w+5,4);
  if(id)text(['','КНИГИ','ЛЕВ','БАР'][id],0,-h+14,12,cream);
 }else if(id===4)tram(c,0,-4,.283,t);
 else if(id===5)spruce(c,0,0,.44,t);
 else if(id===6){
  box(ink,-38,-28,76,28);
  for(let j=-1;j<2;j++){box('#984a4d',j*19-6,-64,13,40);for(let i=0;i<3;i++)box(cream,j*19-6,-61+12*i,13,5);oval('#e7e1ee66',j*20+5*Math.sin(t+j),-74,7,8);}
 }else if(id===7)corgi(c,0,0,t*37,-1,'sit',1.06);
 else if(id===8)at(0,0,2.15,()=>winterNikita(c,0,0,0,1));
 else if(id===9)at(0,0,2.2,()=>drawAnyaSprite(c,0,0,0,-1));
 else at(0,0,2.5,()=>drawPaperLionSprite(c,0,0,t*40));
}
export function glass(c,t,g,selected=-1,shake=0){
 const {box,oval,ring,grad,glow,at,line,star,text,flakes}=kit(c);
 glow('#b9ecff4d',400,209,279);oval('#100f2a80',400,419,200,20);
 c.save();c.beginPath();c.arc(400,199,185,0,Math.PI*2);c.clip();
 box(grad(10,362,...[['#172952','#8f6692','#f8c892'],['#205369','#77cfb9','#d0f0ea'],['#54284c','#da7777','#ffe69e']][g.sky]),202,5,397,387);
 oval(cream,332,83,27);glow('#ffdd999b',332,83,53);
 for(let i=0;i<42;i++)star(cream,211+i*77%380,20+i*57%150,1+Math.cos(t+i)*1.6);
 for(let i=0;i<17;i++)pine(c,218+24*i,215+18*Math.cos(i),.84+i%3*.27);
 oval(snow,400,321,277,141);oval('#bbd2eb',366,308,265,80);
 for(let j=0;j<2;j++)box('#919cb9',200,254+7*j,400,3);
 for(let i=0;i<30;i++)box('#f1f8ff',240+i*17%315,278+i*13%63,11,2);
 for(const p of [...g.pieces].sort((a,b)=>a.y-b.y)){
  if(p.id===selected)ring(gold,p.x,p.y-22,36,37,2);
  at(p.x,p.y,1,()=>model(c,p.id,t,g.lights));
 }
 for(let i=0;i<[0,92,196][g.snow]+150*shake;i++){
  const u=400+Math.cos(i*13.8+t*1.6)*shake*41+(i*137.1%390-195),v=(i*78.24+t*(14+i%27)+92*shake*Math.sin(i+t*2)+390)%390;
  box(i%5?'#ffffffcc':cream,u,v,2,2);
 }
 c.restore();ring('#93b2d8',400,199,185,185,5);ring('#efffff',400,199,181,181,2);
 c.strokeStyle='#ffffff88';c.lineCap='round';c.lineWidth=9;c.beginPath();c.arc(400,199,167,3.54,4.28);c.stroke();
 c.lineWidth=5;c.beginPath();c.arc(400,199,173,.14,.63);c.stroke();c.lineCap='butt';
 oval('#c78b4b',400,362,129,19);box(ink,251,358,298,58);box('#7f4130',256,362,288,49);
 box('#b76840',248,361,304,8);box('#301f32',243,408,314,13);box(gold,243,408,314,4);
 box('#ffda90',274,375,252,25);text(g.title||'Декабрь 2026',400,393,Math.min(17,370/Math.max(1,g.title.length)),ink);
}
export function globeScene(c,t,g,selected,shake,art=null,age=0){
 const {box,grad,star,at,line,glow,oval,text}=kit(c);
 box(grad(0,450,'#0e1229','#282848','#823e50'),0,0,800,450);
 for(let i=0;i<112;i++)star(i%5?cream:gold,i*251%800,i*53%450,1.6+Math.sin(t+i));
 for(const x of [17,741])pine(c,x,471,4.57);
 if(art){
  const a=ease(age/4);
  for(let i=0;i<31;i++){
   const rad=i*Math.PI*2/31-Math.PI/2,dist=340+140*(1-a);
   const x=400+Math.cos(rad)*dist,y=217+Math.sin(rad)*(190+117*(1-a));
   glow('#ffc647ba',x,y,57);frameArt(c,art[i],x-18,y-18,36);
  }
 }
 at(400,215,art?.72:1,()=>{c.rotate(ShakeAngle(t,shake));c.translate(-400,-215);glass(c,t,g,selected,shake);});
}
function ShakeAngle(t,v){return Math.sin(t*22)*.05*v;}
export function roomEnd(c,t,s,state,age,morning=false){
 const {box,at,glow,oval,line,text,grad,star,flakes}=kit(c);
 const p=ease(age/5.5),scale=1+(1-p)*2.1;
 c.save();c.translate(400,225);c.scale(scale,scale);c.translate(-400+(400-131)*(p<1?1-p:0),-225+(225-145)*(1-p));
 const f={weather:morning?0:2,loose:true,tree:true,crystal:true,vinyl:false,blanket:true,garland:true,tv:!morning,light:morning?0:1,candle:true,bear:true,stars:state.saturday19?.stars||[]};
 at(0,0,5/3,()=>apartment(c,t,f,{x:163,y:195,frame:0,dir:-1},{x:85,y:197,dir:1,pose:'sit'},'home',-1,-1));
 box('#733c38',28,214,199,12);box('#fcc48b',23,210,210,5);
 glow('#ffc5808c',129,147,120);
 at(128,142,.335,()=>{c.translate(-400,-206);glass(c,t,s.globe);});
 box(cream,178,183,47,26);line('#ae6b51',178,184,202,199,2);line('#ae6b51',202,199,225,184,2);oval(red,202,199,4);
 if(!morning)at(626,361,2.96,()=>winterNikita(c,0,0,0,-1));
 if(morning){
  box('#294358',61,292,127,33);box('#588890',65,295,119,23);
  for(let i=0;i<7;i++)star('#ffd896',73+17*i,306,5);
  text('z',168,273+Math.cos(t*2)*4,15,cream);
  box('#ffde8c22',0,0,800,450);glow('#ffeda2aa',54,105,234);}
 c.restore();
}
export function postcard(g){
 const canvas=document.createElement('canvas');canvas.width=1920;canvas.height=1440;
 const c=canvas.getContext('2d');c.scale(2.4,2.4);
 const {box,grad,text,star}=kit(c);
 box(grad(0,600,ink,'#542c45'),0,0,800,600);
 c.save();c.translate(0,30);globeScene(c,1.4,g,-1,0);c.restore();
 box('#17182b',0,479,800,121);text('декабрь, который мы придумали друг другу.',400,532,29,cream);
 text('0 7 : 4 5    ✦    2 0 2 6',400,570,16,gold,'monospace');
 return canvas;
}
