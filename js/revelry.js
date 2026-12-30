import {pen} from './magicArt.js?v=95';
import {pine} from './pressArt.js?v=99';
import {corgi} from './silvaArt.js?v=62';
import {folded} from './saturdayArt.js?v=69';
import {winterNikita} from './detourArt.js?v=66';
import {paints} from './rally.js?v=71';
import {drawPaperLionSprite} from './sprites.js?v=57';

const ink='#1c2440',snow='#fff8e9',gold='#ffd276',red='#bf3747',fir='#16504b',mint='#87e6cc',plum='#713451';
const palette=[red,'#45788c','#e48c41','#895183',fir,'#b74569','#4860a0'];
const bulbs=['#ffaf51','#fff5a8','#8bf9cf','#ff7082'];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const memories=[
 ['race',104,3150,'Машина из «Байта»',20,'Мы же договорились, что багажник только для подарков. А ёлку кто привязал на крышу?','Включить неон','Нитро отключили. Гирлянда работает от прикуривателя. До Нижнего хватит.'],
 ['ice',323,3252,'Зонтик на льду',23,'Лев: Нептун обещал больше не заливать город. Оставил немного воды для катка.','Раскрыть зонтик','Над катком пошёл конфетти-снег. Лев впервые за неделю снял резиновые сапоги.'],
 ['pub',55,3335,'Знакомая вывеска',18,'Никита: я просто зайду поздравить бармена. Одной ногой.','Заглянуть в бар','Бармен: а вторую ногу мы вам со вчерашнего вечера под стойкой храним.'],
 ['stars',156,3350,'Бумажные звёзды',19,'Аня, смотри, на ёлке те самые звёзды, которые ты складывала в субботу.','Зажечь звёзды','Одну всё-таки оставили дома. Без неё люстра теперь выглядит раздетой.'],
 ['band',322,3420,'Концерт на снегу',13,'Два места в первом ряду свободны. Сильва придержала их для нас лапами.','Заказать бис','Сильва взяла верхнюю ноту. У органиста запотели очки.'],
 ['turn',125,3514,'Никитин указатель',17,'До маяка двести метров, до промзоны четыре километра. Угадай, в какую сторону он показывает.','Развернуть стрелку','Аня: впервые за весь декабрь мы придём туда, куда собирались.']
];
export const eveFinds=memories.map(([eve,x,y,label,n,text,action,reply],i)=>({
 eve,x,y,label,id:'eve-'+eve,tag:'ДЕКАБРЬ  /  ВСПОМНИТЬ '+n+'-Е',text,action,reply,name:i===2?'Никита':'Бумажный лев',speaker:i===2?'colleague':'lion',
 radius:[30,31,26,27,32,23][i],markerOffset:[42,42,60,94,58,48][i]
}));
function pineLot(c,x,y,k,t,lights=false){
 const {at,box,line,poly,star,glow,oval}=pen(c);
 at(x,y,k,()=>{
  oval('#23375444',0,1,25,5);box('#704642',-3,-17,6,17);
  for(let j=0;j<5;j++){
   const h=-8-j*12,w=30-j*4.4;
   poly('#142f43',-w,h,0,h-34,w,h,4,h+4);
   poly(j%2?'#165050':'#22665a',-w,h-3,0,h-35,w-3,h-2,1,h);
   poly('#b0d0e7',-w,h-6,0,h-35,w,h-6,w*.55,h-9,w*.31,h-6,0,h-12,-w*.46,h-7);
   poly(snow,-w+2,h-7,0,h-34,w-2,h-8,0,h-14,-w*.55,h-9);
   if(lights)for(let i=-2;i<=2;i++){
    const a=bulbs[(i+j+3)%4],u=i*w*.37,v=h-3-Math.abs(i)*2;
    oval(a,u,v,i%2?1.7:2.1);glow(a+'90',u,v,6+2*Math.cos(t*3+i+j));
   }
  }
  if(lights){glow('#ffb73aaf',0,-93,22);star(gold,0,-93,11);star(snow,0,-93,6);}
 });
}
function parcel(c,x,y,w,n){
 const {box,oval,line}=pen(c),k=palette[n%7];
 box(ink,x-w/2-1,y-w-1,w+2,w+2);box(k,x-w/2,y-w,w,w);
 box(gold,x-w/2,y-w*.74,w,2);box(snow,x-1,y-w,2,w);
 for(let d of [-1,1])line(gold,x,y-w,x+d*3,y-w-3,2);
}
function festoon(c,x,y,w,t,sag=7){
 const {box,glow,line}=pen(c);
 const len=Math.max(5,Math.round(w/8));
 for(let j=0;j<len;j++){
  const u=x+j*w/len,v=y+Math.sin(j/len*Math.PI)*sag,h=y+Math.sin((j+1)/len*Math.PI)*sag;
  line('#123635',u,v,u+w/len,h,2);box('#216256',u,v-1,5,4);
  const a=bulbs[j%4];box(a,u,v+2,2,3);glow(a+'c9',u+1,v+4,6+3*Math.sin(t*3+j*.9));
 }
}
function lamp(c,x,y,t){
 const {box,poly,glow,oval}=pen(c);
 oval('#26355744',x,y,9,3);box(ink,x-2,y-39,4,40);box(ink,x-5,y-3,10,5);
 box(ink,x-6,y-49,12,15);box(gold,x-4,y-48,8,11);box(snow,x-2,y-46,4,8);
 poly(ink,x-8,y-48,x,y-56,x+8,y-48);box(snow,x-7,y-50,14,2);
 glow('#ffc461ad',x,y-41,25+2*Math.sin(t*2));glow('#ffbe535e',x,y,29);
 box(red,x-5,y-30,10,4);box(fir,x-4,y-32,8,3);
}
function shop(c,x,y,n,t,lit,state){
 const {box,oval,poly,line,text,glow,star,at}=pen(c);
 const brick=n===28?'#a44642':n===29?'#245473':'#a35b3f',w=n===29?49:48;
 at(x,y,1,()=>{
  oval('#57769768',2,2,w+9,8);
  box(ink,-w,-67,w*2,69);box(brick,2-w,-65,w*2-4,63);
  for(let j=0;j<21;j++)box('#57273f4d',-44+(j*53)%78,-61+(j*17)%55,8,2);
  if(n===29){
   for(const a of [-1,1])line(ink,0,-106,12*a,-61,2);
   for(let j=0;j<5;j++)box(j%2?snow:red,-2-j*1.6,-101+j*8,5+j*3,3);
   box(ink,-12,-88,24,7);box(mint,-10,-87,20,2);
   if(lit){oval('#ff424a',0,-108,2);glow('#ff424acc',0,-108,9+4*Math.sin(t*5));}
   box(ink,-w-2,-67,2*w+4,7);box(snow,-w-3,-69,2*w+6,5);
  }else{
   const u=n===28?27:-31;
   box(ink,u,-89,11,24);box(brick,u+2,-87,7,20);box(snow,u-2,-90,15,4);
   for(let j=0;j<6&&lit;j++){
    const v=(j*5+t*9)%30;c.save();c.globalAlpha=.6-v*.018;oval('#fff8e9',u+5+Math.sin(v*.2)*4+v*.45,-92-v,3+v*.19);c.restore();
   }
   poly(ink,-54,-61,-32,-86,32,-86,54,-61);
   poly('#40516b',-50,-64,-31,-83,31,-83,50,-64);
   for(let j=-4;j<=4;j++)line('#60708a',j*7,-82,j*9,-65,2);
   box(snow,-35,-87,70,6);box(snow,-52,-65,104,5);
   poly('#efd599',-14,-65,0,-82,14,-65);box(ink,-7,-74,14,12);box(lit?gold:blue,-5,-72,10,8);
  }
  for(const d of [-1,1]){
   const u=d*29-13;
   for(let j=0;j<2;j++){
    const v=j===0?-58:-28;
    box(ink,u,v,26,23);box(lit?'#f7ae57':'#567397',u+2,v+2,22,18);
    box(lit?'#ffe9a7':'#6d87a8',u+2,v+2,22,8);
    if(n===28)for(let a=0;a<5;a++)box(palette[(a+j)%7],u+3+a*4,v+13-a%3,3,7+a%3);
    if(n===29){box(ink,u+2,v+3,22,16);for(let a=0;a<6;a++)box(bulbs[(a+j+Math.floor(t))%4],u+4+a*3,v+5,3,8);box(lit?mint:ink,u+4,v+15,17,1);}
    if(n===30&&lit){
     if(j===0)folded(c,u+13,v+9,7,d+2,Math.sin(t)*.18,6);
     else{box('#9e4042',u+2,v+15,21,5);oval(snow,u+14,v+13,7,2);for(let a=0;a<4;a++)box(a%2?fir:red,u+7+a*3,v+10,3,3);}
    }
    if(n!==29){box('#613941',u+12,v+2,2,18);box('#613941',u+2,v+8,22,1);}
    box(snow,u-1,v+21,28,2);
    if(lit)glow('#ffc25355',u+12,v+13,22);
   }
  }
  box(ink,-12,-28,24,30);box(lit?gold:blue,-9,-24,18,23);
  box('#6e4143',-1,-23,2,24);box(ink,-13,1,26,3);box(snow,-16,4,32,2);
  box(ink,-w-2,-40,w*2+4,14);box(n===29?'#9e2039':fir,-w,-39,w*2,12);
  text(n===28?'БУМАЖНЫЙ ЛЕВ':n===29?'◆  ЛЕВ ТВ  ◆':'ТАЗИК НА ГОД',0,-30,10,cream,'Georgia');
  if(lit){
   festoon(c,-44,-63,92,t,3);glow('#ffc46073',0,3,22);
   if(n===28)at(0,-2,1.3,()=>drawPaperLionSprite(c,0,0,t*44));
   if(n===29&&state.tv29?.final)box('#ff4356',-4,-22,8,4);
   if(n===30){oval(ink,0,-1,18,7);oval(cream,0,-3,17,6);for(let i=0;i<17;i++)box([red,gold,fir][i%3],i*7%26-14,-8+(i*3%7),3,3);}
   for(let i=0;i<3;i++)parcel(c,-43+i*10,5,8+i%2*4,i+1);
  }
 });
}
const cream='#fff1cc',blue='#6a8eab';
function person(c,x,y,i,t,kind='shop',dir=1){
 const {box,oval,line,at,star}=pen(c);
 const coat=palette[i%7],hat=palette[(i*4+3)%7],phase=t*4+i;
 const dancing=kind==='dance',cheers=kind==='toast',moving=kind==='shop'||kind==='skate';
 const bob=Math.round(Math.abs(Math.sin(phase*1.5))*(dancing?4:1.6));
 oval('#26366346',x,y,7,2);
 at(Math.round(x),Math.round(y-bob),1,()=>{
  const step=Math.round(Math.sin(phase*1.5)*(moving?2:1));
  for(let a of [-1,1]){box(ink,a*2-1,-5+a*step,3,5);if(kind==='skate')box(snow,a*2-2,a*step,6,1);}
  c.rotate((cheers?.19:dancing?.31:.06)*Math.sin(phase));c.scale(dir,1);
  box(ink,-5,-15,11,12);box(coat,-4,-14,9,10);box('#ffffff42',-3,-13,2,7);
  box(ink,-5,-21,10,9);box('#ffc297',-4,-20,8,7);box('#e06d5d',-3,-16,2,2);
  box(ink,0,-18,1,2);box(ink,3,-18,1,2);box(ink,1,-15,2,1);
  box(hat,-5,-24,10,6);box(i%2?cream:gold,-6,-21,12,3);box(snow,-2,-26,4,3);
  box(i%2?gold:cream,-5,-14,11,3);box(i%2?gold:cream,-7,-11,3,6);
  for(const d of [-1,1]){
   const lift=dancing?-9+Math.round(4*Math.sin(phase+d)):cheers&&d===1?-6+Math.round(Math.sin(t*3)*3):2;
   line(coat,d*4,-11,d*7,-9+lift,3);box(ink,d*7-1,-10+lift,3,3);
  }
  if(cheers){
   const b=Math.round(Math.sin(t*3)*3);
   box(snow,8,-20+b,6,7);box('#e79028',8,-18+b,5,5);box(snow,13,-18+b,2,4);
   if(b<-1)star(gold,13,-24,4);
  }else if(kind==='shop'){
   const u=8+step;
   box(ink,u-3,-7,7,6);box(snow,u-2,-6,5,4);box(palette[(i+2)%7],u-6,-4,12,9);
   box(gold,u-1,-4,2,9);box(cream,u-6,-2,12,2);
   if(i%3===0){box(fir,-13,-6,10,10);box(red,-10,-7,5,4);box(gold,-9,-6,2,10);}
  }
 });
}
function vignette(c,id,t,state,active=false){
 const {at,box,line,text,poly,oval,ring,star,glow}=pen(c);
 if(id==='race'){
  const paint=paints[state.club20?.kit?.paint]||red;
  oval('#19315158',0,1,44,6);glow('#fc4082ad',0,0,active?37:16);
  poly(ink,-39,-4,-38,-17,-22,-19,-9,-30,18,-30,30,-18,42,-14,44,-4);
  box(paint,-38,-16,79,12);poly(paint,-24,-14,-8,-28,17,-28,30,-15);
  box(ink,0,-27,15,10);box(blue,2,-26,11,7);box(snow,-14,-30,32,3);
  for(const x of [-23,25]){oval(ink,x,-4,8);oval('#b8d2dc',x,-4,4);oval(ink,x,-4,2);}
  box(gold,37,-12,6,4);glow('#ffb6479c',44,-10,active?27:13);
  at(27,-33,.69,()=>{c.rotate(-1.57);pine(c,0,0,.92);});
  box(red,-6,-45,3,17);text('20',5,-6,9,cream, 'monospace');
  if(active)for(let i=0;i<8;i++)star(mint,-40-(t*32+i*4)%30,-8+Math.cos(i)*7,2);
 }else if(id==='ice'){
  const colors=['#ff815e','#eda52c','#ff6170','#8071ca'];
  if(active){oval('#e0625a',0,-15,23,9);for(let i=0;i<12;i++)star(bulbs[i%4],i*11%64-32,-41+(t*12+i*7)%34,2);}
  for(let i=0;i<4;i++)poly(colors[i],-23+i*11,-14,-11+i*11,-14,0,-29);
  box(ink,0,-14,2,19);line(ink,0,5,-4,3,2);oval(gold,0,-29,2);
 }else if(id==='pub'){
  box(ink,-37,-41,74,45);box('#8d443a',-35,-36,70,37);box('#ffb769',-31,-32,62,20);
  box(ink,-23,-29,45,17);for(let j=0;j<7;j++){
   const x=-19+6*j;box(j%2?mint:gold,x,-22,4,9);box(cream,x+1,-25,2,4);
  }
  box('#602d39',-39,-11,78,13);box(gold,-39,-13,78,3);
  for(let i=0;i<10;i++){box(i%2?red:snow,-40+i*8,-42,8,7);}
  box(fir,-33,-53,66,13);text('ПО ОДНОЙ',0,-43,10,cream);
  box(snow,-35,-56,70,4);glow('#ffa34261',0,-13,33);
  for(const s of [-26,23]){box(red,s,-20,7,8);box(snow,s,-21,8,2);for(let j=0;j<3;j++)oval('#ffffff9a',s+3+Math.sin(j+t*3)*3,-22-(j*5+t*12)%16,2);}
 }else if(id==='stars'){
  pineLot(c,0,0,.99,t,true);
  for(let i=0;i<3;i++){const u=(i-1)*15,v=-29-(i%2)*23;folded(c,u,v,8,[3,1,2][i],t*.22,6);if(active)glow('#fff05da8',u,v,16);}
  for(let i=0;i<5;i++)parcel(c,i*14-28,6,i%2?9:13,i);
 }else if(id==='band'){
  box(ink,-47,-10,94,15);box('#ab4a47',-46,-9,92,11);box('#f7dc9b',-45,-7,91,2);
  for(const s of [-1,1]){
   box(ink,s*39-4,-35,12,30);for(const h of [-28,-15]){oval(blue,s*39+2,h,5);oval(gold,s*39+2,h,3);}
   for(let j=0;j<4;j++)box('#d29c50',s*(26-j*6),-50+j*6,5,39-j*6);
  }
  box('#482538',-28,-17,56,9);for(let i=0;i<15;i++)box(cream,-27+4*i,-16,3,5);
  corgi(c,0,-10,t*39,1,'happy',.95);
  for(let i=0;i<4;i++)text(i%2?'♫':'♪',-29+19*i+Math.cos(t+i)*4,-32-(t*(active?19:8)+9*i)%20,11,ink);
 }else if(id==='turn'){
  box(ink,-2,-43,5,45);box(snow,-38,-40,72,5);
  for(const j of [0,1]){
   const y=-36+j*15,d=(active?1:-1)*(j?1:-1);
   box(j?fir:'#823d39',-34,y,68,13);poly(j?fir:'#823d39',d*34,y,d*44,y+6,d*34,y+13);
   text(j?'МАЯК':'ПРОМЗОНА',0,y+10,9,cream);
  }
 }
}
export function openWinterFind(host,egg,change,state){
 const canvas=document.createElement('canvas'),b=document.createElement('button');
 canvas.width=280;canvas.height=106;canvas.className='quiet-art';canvas.setAttribute('aria-label',egg.label);
 b.className='choice-btn';b.textContent=egg.action;host.append(canvas,b);
 const c=canvas.getContext('2d'),{box,grad,at,star,text}=pen(c);
 let on=false,frame;
 b.onclick=()=>{on=!on;b.textContent=on?'Ещё раз':egg.action;change(on?egg.reply:egg.text);};
 function draw(ms){
  const t=reduce?0:ms*.001;
  box(grad(0,105,'#111a35','#616595'),0,0,280,106);
  for(let j=0;j<64;j++)box('#fff7ccc9',j*119.3%280,(j*17+t*16)%102,1.5,1.5);
  box('#adcbe1',0,84,280,22);
  for(const x of [13,52,225,270])pineLot(c,x,92,.61+x%7*.04,t,true);
  const k=egg.eve==='stars'?.85:1.28;
  at(140,90,k,()=>vignette(c,egg.eve,t,state,on));
  if(egg.eve==='pub'||egg.eve==='band')for(const s of [-1,1])at(140+s*69,98,1.35,()=>person(c,0,0,2+s,t,egg.eve==='pub'?'toast':'dance',-s));
  if(egg.eve==='turn')winterNikita(c,206,92,0,-1);
  if(on)for(let j=0;j<9;j++)star(gold,56+21*j,16+6*Math.cos(t*2+j),3);
  frame=requestAnimationFrame(draw);
 }
 draw(0);return ()=>cancelAnimationFrame(frame);
}

function rink(c,t){
 const {box,oval,ring,line,glow}=pen(c);
 oval('#738eb7',320,3244,78,34);oval(snow,320,3241,78,34);oval('#67a4c4',320,3241,73,30);
 ring('#acdeed',320,3241,70,27,2);
 for(let i=0;i<27;i++){const x=i*59%106-55,y=i*31%36-18;box('#c1e6f4a8',312+x,3241+y,12,1);}
 for(let j=0;j<5;j++){
  const a=t*(.48+j*.07)+j*1.25,x=320+59*Math.cos(a),y=3242+21*Math.sin(a);
  line(snow,x-9,y+2,x+7,y,1);person(c,x,y,j,t,'skate',Math.sin(a)<0?1:-1);
 }
}
function ground(c,top,bottom){
 const {box,oval}=pen(c);
 for(let i=0;i<120;i++){
  const y=3044+i*37%491;if(y<top-13||y>bottom+14)continue;
  const x=i*83%480;
  box('#edf6ff99',x,y,i%3*3+3,1);box('#8daacf66',x+3,y+1,4,1);
 }
 for(let j=0;j<4;j++){
  const s=[[127,3252,50,3273],[320,3344,412,3360],[158,3434,75,3450],[337,3518,387,3528]][j];
  for(let i=0;i<23;i++){
   const u=i/23,x=s[0]+(s[2]-s[0])*u,y=s[1]+(s[3]-s[1])*u;
   if(y<top-5||y>bottom+5)continue;
   oval('#7491b16e',x,y+(i%2?3:-2),2,1.2);
  }
 }
}
function houseLights(c,t,x,y){
 const {box,oval,glow}=pen(c);
 oval('#6482a577',x,y,38,5);
 for(let i=0;i<3;i++){
  box(i%2?plum:fir,x-34+i*22,y-45+i*6,23,45-i*6);
  for(let b=0;b<2;b++)for(let r=0;r<3;r++)box((b+r+i)%3?gold:ink,x-31+i*22+b*10,y-35+10*r+i*3,6,6);
  box(snow,x-36+i*22,y-46+i*6,26,4);
 }
 glow('#ff9f3f42',x,y-12,31);
}
function scatter(c,t,x,y){
 const {box}=pen(c);
 for(let i=0;i<17;i++){
  const v=(t*.59+i*.31)%1;
  box(bulbs[i%4],x+Math.sin(i*81)*v*32,y-52*Math.sin(v*Math.PI)+i%4,2,3);
 }
}
const walkers=[
 [280,426,3088,0],[36,210,3103,2],[210,330,3138,5],[175,246,3182,1],
 [143,230,3203,4],[178,246,3256,3],[393,458,3233,0],[219,368,3280,1],
 [170,291,3321,4],[184,270,3351,2],[116,155,3371,6],[225,270,3360,5],
 [179,290,3457,1],[57,139,3471,5],[172,291,3524,0],[270,332,3542,4]
];
export function festivities(c,tick,top,h,state,player,fields,night,unlocked){
 const bottom=top+h;
 if(bottom<3035)return;
 const t=reduce?0:tick/60;
 const show=(y,up=65,down=14)=>top<y+down&&bottom>y-up;
 const {box,oval,glow,line,text,at,star}=pen(c);
 c.save();ground(c,top,bottom);
 for(let j=0;j<2;j++)for(let i=0;i<12;i++){
  const y=3063+i*42,x=j?466:14;
  if(show(y,64)&&!(j===0&&[3070,3265,3346,3445].some(v=>y>v-66&&y<v+29))&&!(j===1&&[3187,3352,3514].some(v=>y>v-61&&y<v+23)))pineLot(c,x,y,.43+(i*19%5)*.045,t,i%4===0);
 }
 for(const [x,y,k] of [[288,3080,.7],[436,3096,.58],[50,3175,.77],[184,3176,.53],[210,3261,.48],[249,3224,.46],[383,3220,.39],[455,3285,.75],[115,3322,.47],[366,3434,.5],[437,3453,.91],[207,3532,.91],[264,3546,.52],[29,3521,.66]]){
  if(show(y,105))pineLot(c,x,y,k,t,k>.64);
 }
 if(show(3086))houseLights(c,t,359,3074);
 if(show(3188,95))festoon(c,50,3178,336,t,15);
 if(show(3244))rink(c,t);
 if(show(3268,125))shop(c,62,3268,28,t,unlocked(28),state);
 if(show(3352,123))shop(c,410,3352,29,t,unlocked(29),state);
 if(show(3443,125))shop(c,72,3443,30,t,unlocked(30),state);
 for(const [x,y] of [[152,3157],[239,3268],[398,3268],[97,3358],[274,3405],[357,3452],[48,3516],[292,3540],[450,3537]])if(show(y))lamp(c,x,y,t);
 if(show(3291,43,23))festoon(c,106,3276,289,t,15);
 if(show(3390,54))festoon(c,102,3359,353,t,15);
 if(show(3475,48))festoon(c,76,3452,315,t,20);
 for(const e of eveFinds){
  if(!show(e.y,114))continue;
  at(e.x,e.y,1,()=>vignette(c,e.eve,t,state,state.discoveries.includes(e.id)));
  if(!state.discoveries.includes(e.id)){
   const v=e.y-e.markerOffset+Math.sin(t*3)*2;
   glow('#ffe89cb7',e.x,v,13);oval(ink,e.x,v,6);star(gold,e.x,v,5);
  }
 }
 if(show(3520)){winterNikita(c,82,3519,0,1);corgi(c,179,3515,t*45,-1,'sniff',.64);}
 if(show(3357)){
  for(let j=0;j<4;j++)person(c,27+j*19,3355+j%2*4,j+1,t,'toast',j%2?-1:1);
  if(Math.sin(t*3)<-.72)star(gold,55,3336,5);
 }
 if(show(3447)){
  for(let j=0;j<5;j++)person(c,283+j*20,3445+Math.sin(j)*4,j+1,t,'dance',j<2?1:-1);
  scatter(c,t,322,3406);
 }
 for(const [i,[lo,hi,y,n]] of walkers.entries()){
  if(!show(y,30))continue;
  const z=(t*(.25+i%4*.06)+i*3.1),x=lo+(hi-lo)*(.5+.5*Math.sin(z));
  let u=x,v=y+Math.cos(z*1.8)*4;
  if(y>3185&&y<3270&&x<119)continue;
  if([[132,3250],[326,3340],[160,3430],[344,3520],[316,3160],[154,3070]].some(([a,b])=>Math.abs(a-x)<26&&Math.abs(b-v-8)<27))continue;
  const dist=Math.hypot(u-player.x,v-player.y);
  if(dist<26){u+=Math.sign(u-player.x||1)*(26-dist);v+=9;}
  if(fields.some(a=>Math.hypot(a.x-u,a.y-v)<62))v-=28+Math.sin(z*7)*4;
  person(c,u,v,n,t+i*.51,'shop',Math.cos(z)>0?1:-1);
 }
 c.restore();
}
export function winterLights(c,top,h,tick){
 if(top+h<3040)return;
 const {glow,box}=pen(c);
 c.save();c.globalCompositeOperation='screen';
 for(const [x,y] of [[62,3241],[412,3325],[72,3412],[55,3315],[156,3309],[320,3401],[396,3466],[357,3063],[95,3122]]){
  if(y<top-66||y>top+h+66)continue;
  glow('#ff9f3c70',x,y,65);glow('#ffeb9860',x,y,21+3*Math.sin(reduce?0:tick/26));
 }
 for(const [x,y,w] of [[106,3276,289],[102,3359,353],[76,3452,315]]){
  for(let i=0;i<24;i++)glow('#ffc56484',x+w*i/24,y+4+13*Math.sin(i/24*Math.PI),8);
 }
 c.restore();
}
export function streetSnow(c,tick,top,height){
 if(top+height<750)return;
 const {box}=pen(c),t=reduce?0:tick/60;
 const count=Math.ceil(height*.50);
 for(let i=0;i<count;i++){
  const front=i%5===0,sz=front?2:1;
  const x=(i*173.12+500+Math.sin(i*13+t*.9)*11+Math.cos(i*.33+t*.43)*18)%480;
  const y=(i*89.937+t*(front?26+i%19:11+i%15))%(height+12)-6;
  if(y+top<750||y+top<2980&&i%3!==0)continue;
  box(front?'#fffdf3ed':i%3?'#fffaffb0':'#e9ffff80',x,y,sz,sz);
 }
}
