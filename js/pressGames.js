import {brush,reader,pine,ink,snow,clay,gold,mint,fir} from './pressArt.js?v=98';

const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const close=(x,y,u,v,r)=>Math.hypot(x-u,y-v)<r;

// Original winter street. The lights are warm only in the circular footprints.
export function shadows({data,page,say,btn,save,ring,win,held}){
 const s=data.street??={found:[],x:53,y:221};
 const stars=[[240,299],[439,149],[625,268]];
 const lights=[141,341,539];
 let time=0,target=null,heat=0,cooling=0;
 const advice='Собери три снежинки и дойди до синей арки справа. В золотых пятнах снег тает.';
 function counts(){return 'В тени · '+s.found.length+' / 3';}
 function warm(i){return 222+113*Math.sin(time*(1.12+i*.16)+i*2.7);}
 function aim(x,y){target=[clamp(x,30,688),clamp(y,112,335)];}
 function next(){const i=stars.findIndex((a,j)=>!s.found.includes(j));return i===-1?[676,188]:stars[i];}
 function tick(dt){
  time+=dt;cooling=Math.max(0,cooling-dt);
  let dx=+held.has('right')-held.has('left'),dy=+held.has('down')-held.has('up');
  if(dx||dy)target=null;
  if(target){dx=target[0]-s.x;dy=target[1]-s.y;}
  const dist=Math.hypot(dx,dy),delta=target?Math.min(dt*176,dist):dt*176;
  if(dist>0){s.x=clamp(s.x+dx/dist*delta,30,688);s.y=clamp(s.y+dy/dist*delta,112,335);}
  if(target&&dist<=delta+1)target=null;
  const hot=!cooling&&lights.some((x,i)=>close(x,warm(i),s.x,s.y,54));
  heat=clamp(heat+dt*(hot?1.48:-.54),0,1);
  if(heat>=1){
   [s.x,s.y]=s.found.length?stars[s.found.at(-1)]:[53,221];
   heat=0;cooling=3;target=null;say(counts(),'Фух, остыл! Снежинки остались. Три секунды можно идти сквозь свет.');return;
  }
  for(const [i,[x,y]] of stars.entries()){
   if(!s.found.includes(i)&&close(s.x,s.y,x,y,30)){
    s.found.push(i);ring();heat=0;save();say(counts(),s.found.length===3?'Все три! Теперь к синей арке справа.':advice);
   }
  }
  if(close(s.x,s.y,676,188,39)&&s.found.length===3)win();
 }
 function draw(c,t){
  const {box,oval,glow,poly,line,grad,at,star,text,ring,flakes}=brush(c);
  box(grad(0,400,'#283753','#739db1','#a2bdd1'),0,0,720,400);
  for(let i=0;i<11;i++){
   const x=i*69-11,y=10+(i*31)%35;box(i%2?'#5c5265':'#3e4b66',x,y,68,109-y);
   box('#e8e7d8',x,y,67,4);
   for(let j=0;j<3;j++){box(ink,x+7+20*j,y+14,13,31);box((i+j)%3?gold:'#657f91',x+9+20*j,y+17,9,23);box(ink,x+8+20*j,y+26,10,3);}
  }
  box('#e4ebea',0,94,720,10);
  for(let i=0;i<84;i++)box('#dceaf347',i*61%708,110+i*37%230,6+i%13,2);
  for(const x of [18,79,261,383,607,698])pine(c,x,122,.78+x%9*.06);
  for(const [i,x] of lights.entries()){
   box(ink,x-4,38,8,66);box(gold,x-11,28,22,17);box(ink,x-14,24,28,6);
   const v=warm(i);
   poly('#ffdf7433',x-11,43,x+11,43,x+51,v,x-51,v);glow('#ffb033ab',x,v,84);
   oval('#fad46ba8',x,v,54);ring('#fff0b2',x,v,54,54,2);
  }
  oval(fir,676,164,34);box(fir,642,164,68,45);oval('#223757',676,164,25);box('#223757',651,164,50,45);
  box('#daeee7',640,207,72,5);text('→',676,185,29,snow);
  stars.forEach(([x,y],i)=>{
   if(s.found.includes(i)){text('✓',x,y,19,fir);return;}
   glow('#96feff',x,y,38);oval('#154d68',x,y,21);
   for(let j=0;j<3;j++){const a=j*Math.PI/3+t*.42,u=15*Math.cos(a),v=15*Math.sin(a);line(snow,x-u,y-v,x+u,y+v,3);}
   star(snow,x,y,10);
  });
  if(target)ring(snow,...target,12,12,2);
  at(s.x,s.y,1,()=>{
   oval('#22395d66',0,4,22,7);
   line(ink,-7,-13,-23,-25,3);line(ink,7,-13,22,-24,3);
   oval('#bdd1df',0,-11,17,17);oval(snow,-2,-13,15);oval(snow,0,-34,14);
   box(clay,-13,-25,27,6);box(clay,-9,-22,6,14);box(ink,-5,-37,3,4);box(ink,6,-37,3,4);
   poly('#ec7536',0,-33,17,-29,0,-28);box(fir,-12,-50,24,9);box(mint,-15,-45,30,5);oval(snow,4,-53,5);
   if(cooling)ring(mint,0,-22,29,39,3);
  });
  flakes(t,63);box(ink,0,353,720,47);
  text('Таяние',65,382,17,snow);box('#514a60',114,370,163,12);box(heat>.6?clay:gold,114,370,heat*163,12);
  text(cooling?'Холодный щит':s.found.length===3?'Синяя арка →':'Снежинки  '+s.found.length+' / 3',533,382,18,cooling?mint:snow);
 }
 page('street',counts(),advice,{draw,tick,down:aim,move:aim,tip:'Коснись снега или иди стрелками. Дождись, пока свет уйдёт с дороги. Если сложно, включи щит.'});
 btn('Холодный щит · 6 с',()=>{cooling=6;heat=0;});
 btn('К следующей цели',()=>aim(...next()));
}

const lost=[['Зонт',94,270],['Лимон',558,214],['Письмо',904,105],['Часы',1132,235],['Лошадка',1588,215],['Очки',2024,92]];
function luggage(c,i,x,y){
 const {at,box,line,oval,poly,ring}=brush(c);
 at(x,y,1,()=>{
  if(i===0){line(ink,0,-18,0,20,3);ring(ink,5,21,5,5,3);oval(clay,0,-7,23,14);box('#f57646',-23,-9,46,5);box(gold,-3,-23,6,6);}
  if(i===1){oval(gold,0,0,19,12);oval('#e67636',17,1,3);oval('#459e6d',5,-14,9,5);box(snow,-10,-6,9,3);}
  if(i===2){box(ink,-21,-14,42,28);box(snow,-19,-12,38,24);line(clay,-18,-10,0,3,2);line(clay,18,-10,0,3,2);oval(clay,0,3,4);}
  if(i===3){oval(ink,0,0,20);oval(gold,0,0,17);oval(snow,0,0,14);line(ink,0,-10,0,0,2);line(ink,0,0,9,3,2);box(gold,-5,-24,10,5);}
  if(i===4){
   box('#a5422c',-18,-6,31,16);box('#a5422c',5,-18,10,17);box('#a5422c',6,-22,19,10);
   poly(ink,7,-19,7,-29,13,-21);box(ink,14,-20,3,3);box(gold,-12,-6,12,8);
   for(let j of [-15,8])box('#752f2f',j,5,5,15);
   line(ink,-16,-4,-27,9,5);line(ink,-26,9,-30,4,3);
  }
  if(i===5){for(let j of [-12,12]){oval('#80c2d8',j,0,9);ring(ink,j,0,10,10,4);}line(ink,-3,-4,3,-4,3);}
 });
}
export function train({data,page,say,btn,save,ring,win}){
 const s=data.train??={car:0,found:[]};
 let hint=-1;
 const car=i=>Math.floor(lost[i][1]/720);
 const todo=()=>lost.map((_,i)=>i).filter(i=>car(i)===s.car&&!s.found.includes(i));
 function status(line){
  say('Вагон '+(s.car+1)+' из 3 · '+s.found.length+'/6',line||(todo().length?'Найди в вагоне — '+todo().map(i=>lost[i][0].toLowerCase()).join(' и ')+'.':'Здесь всё нашлось. Перейди в другой вагон.'));
 }
 function turn(d){hint=-1;s.car=(3+s.car+d)%3;status();save();}
 function down(x,y){
  const i=todo().find(k=>Math.hypot(lost[k][1]%720-x,lost[k][2]-y)<35);
  if(i==null){status('Лев: это пусть едет дальше. Ещё ищем — '+todo().map(k=>lost[k][0].toLowerCase()).join(', ')+'.');if(!todo().length)status();return;}
  hint=-1;s.found.push(i);ring();save();
  if(s.found.length===6)return win();
  status();
 }
 function draw(c,t){
  const {box,oval,line,grad,text,at,star,ring,glow}=brush(c);
  const a=s.car;
  box(grad(0,400,'#162441','#85949f'),0,0,720,400);
  const hue=['#813d44','#185659','#574164'][a];
  box(hue,0,0,720,350);
  for(let i=0;i<4;i++){
   const x=17+i*174;
   box(ink,x,64,160,169);box('#fbd097',x+5,69,150,159);box('#8eafbe',x+10,79,140,138);
   c.save();c.beginPath();c.rect(x+10,77,140,143);c.clip();
   box('#e3e7df',x+10,182,140,38);
   for(let j=0;j<7;j++)pine(c,x+((j*64+i*19+t*62)%252)-45,208,.72+(j%3)*.6);
   c.restore();box('#694041',x+10,140,140,6);
   for(let v of [0,132]){
    box('#cb7552',x+v,72,29,143);box('#f09d5d',x+v+6,72,5,143);box(gold,x+v,146,29,11);
   }
   for(let j=0;j<3;j++){
    const u=x+6+j*51,v=37-8*((i+j+a)%3);
    box(ink,u+11,v-8,20,13);box(ink,u,v,48,62-v);box(['#b8663b','#325655','#c49257','#9d4848'][(i+j+a)%4],u+2,v+2,44,58-v);
    box(gold,u+9,v+2,3,56-v);box('#6f4244',u+32,v+2,5,56-v);
   }
   box('#fcce8b',x-4,60,172,6);box(ink,x-4,66,172,4);
   box(ink,x,231,161,94);box(['#486976','#9c503a','#467269'][a],x+4,235,153,80);
   box('#ffdda9',x+16,237,42,22);box('#ffdda9',x+100,237,42,22);
   for(let k=0;k<2;k++){
    const j=i*2+k;
    if((j+2*a)%7===0)continue;
    reader(c,x+40+k*79,300,2.4+(j%3)*.37,(j+a)%5,t*.33,j%2!==0);
   }
   box('#572e33',x+21,295,119,10);box('#dea46a',x+17,289,127,7);
   box(ink,x+74,305,11,33);box(snow,x+86,273,19,16);oval('#854832',x+96,274,9,3);
   for(let j=0;j<3;j++)oval('#fff3dd88',x+94+Math.cos(t*2+j)*6,269-((t*10+j*5)%18),3);
   if(i%2===0){box('#234545',x+61,278,22,10);box(gold,x+64,269,15,9);}
  }
  box(ink,0,340,720,60);box(gold,0,341,720,2);
  lost.forEach(([name,x,y],i)=>{
   const u=x%720,done=s.found.includes(i);
   if(car(i)===a&&!done){
    luggage(c,i,u,y);
    if(i===hint){ring(gold,u,y,31+3*Math.sin(t*5),31,3);star(snow,u+25,y-24,10);}
   }
   const v=i*119+59;
   if(car(i)===a)box('#443348',v-57,350,114,42);
   text((done?'✓ ':'')+name,v,377,17,done?mint:car(i)===a?gold:'#c9bfc4');
  });
 }
 page('train','Вагон','',{draw,down,key:k=>{if(k==='left'||k==='right')turn(k==='left'?-1:1);},tip:'В каждом вагоне спрятаны две вещи. Нажми на сами вещи. Внизу золотом отмечен список для этого вагона.'});
 btn('← Вагон',()=>turn(-1));btn('Дальше →',()=>turn(1));
 btn('Лев, где искать?',()=>{if(!todo().length)turn(1);if(!todo().length)turn(1);hint=todo()[0];status('Смотри, где блеснула звезда!');});status();
}

function animal(c,x,y,k,i){
 const {at,box,oval,poly,line}=brush(c),fur=['#e59b56','#e7e4dc','#936044','#987b6b'][i];
 at(x,y,k,()=>{
  oval('#23303d55',0,2,38,7);oval(fur,0,-28,28,33);
  for(const d of [-1,1]){
   if(i===1){oval(fur,d*11,-89,8,26);oval('#e7a091',d*11,-91,3,17);}
   else if(i===0)poly(fur,d*24,-61,d*27,-95,d*4,-75);
   else{oval(fur,d*21,-77,11);oval('#693d35',d*21,-77,6);}
  }
  oval(fur,0,-58,30,27);oval(snow,0,-49,17,13);oval(ink,0,-53,6,4);
  for(let d of [-1,1]){
   oval(ink,d*14,-63,3);oval(snow,d*14+1,-64,1);oval('#f1816d',d*20,-55,4,2);
   oval(fur,d*16,-4,12,6);oval(snow,d*22,-24,7,6);
  }
  box(i%2?clay:fir,-24,-39,48,9);box(gold,-6,-37,10,5);
 });
}
const treats=['Бублик','Яблоко','Мёд','Печенье'];
function sweet(c,x,y,i,s){
 const {box,oval,ring,line,at}=brush(c);
 at(x,y,s,()=>{
  oval('#f0d7b5',0,9,38,12);oval(snow,0,6,36,10);
  if(i===0){ring('#a9512e',0,-2,18,12,13);ring('#f8ab46',0,-5,18,12,9);for(let n=0;n<10;n++)oval(snow,19*Math.cos(n*1.73),-5+11*Math.sin(n*1.73),1.5);}
  if(i===1){oval(clay,-7,-7,14,17);oval('#dc5133',6,-6,14,17);line(ink,0,-16,3,-31,4);oval('#65902e',9,-26,9,4);oval('#ffcb9c',-11,-13,4,5);}
  if(i===2){box('#8e4422',-18,-20,36,29);box('#f2a22c',-15,-16,30,22);box(gold,-19,-25,38,7);box(snow,-10,-10,20,10);box(clay,-4,-8,8,6);}
  if(i===3){oval('#9c522a',0,-3,25,17);oval('#e4ad55',0,-7,24,16);for(let j=0;j<7;j++)oval('#593234',j*35%34-13,(j*17)%19-16,3);}
 });
}
export function tea({data,page,say,btn,save,ring,win}){
 const s=data.tea??={guest:0,served:false};
 const guests=['Лис','Заяц','Медведь','Мышка'],foods=[0,1,2,3],marks=[.61,.4,.82,.53];
 const wants=['Мне то, через что луну видно.','Что-нибудь с ветки. Хочу похрустеть.','А ложечка есть? Я прямо из банки.','Мне то, что крошится. С шоколадом!'];
 let amount=0,pouring=false;
 const level=()=>marks[s.guest];
 function choose(i){
  if(i!==foods[s.guest]){say(guests[s.guest],'Очень вкусно, но я про другое. '+wants[s.guest]);return;}
  s.served=true;ring();save();show();
 }
 function check(){
  pouring=false;
  if(Math.abs(amount-level())<=.091){
   ring();s.served=false;s.guest++;save();
   if(s.guest>=4)return win();
   amount=0;show();return;
  }
  if(amount>level()){amount=0;say('Лев','Я перелил лишнее себе. Давай ещё раз, теперь чуть поменьше.');}
  else say(guests[s.guest],'Ещё чуть-чуть. Можно долить по глотку.');
 }
 function pour(){if(pouring)check();else pouring=true;}
 function show(){
  const k=s.guest;
  page('tea',guests[k]+' · '+(k+1)+' / 4',s.served?'Нажми на чайник, затем ещё раз, когда чай дойдёт до зелёной полоски.':wants[k],
   {draw,tick:dt=>{if(pouring){amount+=dt*.32;if(amount>=1)check();}},
    down:(x,y)=>{if(s.served){if(x>395&&y>109)pour();}else if(y>268)choose(clamp(Math.floor((x-38)/161),0,3));},
    key:code=>{if(code==='space'&&s.served)pour();},tip:'Угадай угощение по просьбе. Затем наполни чашку до отметки. Второе нажатие останавливает струю. Спешить некуда.'});
  if(!s.served)treats.forEach((v,i)=>btn(v,()=>choose(i)));
  else {
   const b=btn('Налить чай',pour,true);
   const adjust=()=>{const msg=pouring?'Стоп':amount?'Долить':'Налить чай';if(b.textContent!==msg)b.textContent=msg;};
   updateLabel=adjust;
   btn('По глотку',()=>{pouring=false;amount+=.08;if(amount>=level()-.06)check();});
  }
 }
 let updateLabel=()=>{};
 function draw(c,t){
  const {box,oval,grad,poly,glow,flakes,at,text,line,ring}=brush(c);
  box(grad(0,400,'#283957','#bd9d9a','#fbdaaf'),0,0,720,400);
  glow('#ffe6ae80',365,74,128);oval('#ffe8b5',365,74,42);
  box('#cfdcd7',0,209,720,191);
  for(let j=0;j<2;j++)for(let i=0;i<13;i++){
   const x=i*68-34*j;if(j&&x>214&&x<496)continue;
   pine(c,x,213+j*59,.8+Math.abs(i-6)*.16+j*.97);
  }
  for(let i=0;i<25;i++){
   const x=i*30,y=31+26*Math.sin(i*.26);if(i)line(ink,x-30,31+26*Math.sin((i-1)*.26),x,y,2);
   oval(gold,x,y+5,4);glow('#ffe757a9',x,y+5,15);
  }
  flakes(t,80,254);
  for(let j=0;j<4;j++)if(j!==s.guest)animal(c,43+j*68,228,.8,j);
  animal(c,318,247+Math.sin(t*2)*2,1.52,s.guest);
  box('#663b36',0,246,720,154);box('#b55b40',0,248,720,127);
  for(let n=0;n<18;n++)box('#feda9c21',n*42,248,18,126);
  for(let n=0;n<4;n++)box('#feda9c22',0,248+n*35,720,14);
  if(!s.served){
   treats.forEach((_,j)=>sweet(c,118+j*161,319,j,1.61));
  }else{
   updateLabel();sweet(c,128,321,s.guest,1.8);
   at(353,339,1,()=>{
    oval('#63363877',0,0,113,19);oval(snow,0,-9,109,16);
    ring(snow,65,-51,31,21,10);box(ink,-65,-105,130,97);box('#f3d9b3',-60,-100,120,88);
    box('#b5572b',-60,-12-amount*87,120,amount*87);
    box('#52976f88',-65,-20-level()*87,130,16);
    box('#17534a',-70,-14-level()*87,140,3);
    box(snow,-70,-108,140,8);
   });
   if(pouring)line('#ffac46',405,178,382,235,6);
   else for(let j=0;j<3;j++)oval('#fff2d88c',336+16*j+Math.sin(t*2+j)*6,228-((t*18+j*10)%38),4,7);
   at(535,215,1,()=>{
    if(pouring)c.rotate(-.27);
    ring(fir,65,-4,38,36,16);poly(fir,-47,-21,-101,pouring?-71:-53,-121,pouring?-71:-53,-62,21);
    oval(fir,0,0,74,59);oval(mint,-5,-49,52,10);oval(gold,-6,-62,13,9);
    for(let i=0;i<7;i++)oval(gold,31*Math.cos(i*.9),17*Math.sin(i*.9),4);
   });
   text(pouring?'Стоп':'Чайник',534,322,22,snow);
  }
 }
 show();
}

const episodes=[
 ['Воздушный змей','Ветер крепчает. От размотанной катушки до высоты над крышами.'],
 ['Зимняя почта','Как письмо попало в почтовый ящик? Проследи путь конверта.'],
 ['Снежный великан','Начни с маленького кома. В конце у него появится шляпа.']
];
function vignette(c,id,v){
 const {box,poly,line,oval,at,star}=brush(c);
 if(id===0){
  reader(c,-24,0,1.43,0);
  const x=-7+v*45,y=-9-v*52;
  line(ink,-20,-14,x,y);poly(clay,x-12,y,x,y-18,x+12,y,x,y+13);poly(gold,x-12,y,x,y-18,x,y+13);
  line(clay,x,y+11,x+10,y+17);line(clay,x+10,y+17,x+5,y+24);
 }else if(id===1){
  reader(c,-38,0,1.6,2);box(ink,14,-49,37,48);box(clay,16,-47,33,45);box(ink,20,-42,25,6);
  if(v>.95){box('#8d2a27',21,-30,24,24);star(snow,33,-17,9);}
  at(-25+58*v,-12-27*v-Math.sin(v*3.14)*14,1,()=>{
   box(ink,-12,-8,24,16);box(snow,-11,-7,22,14);line(clay,-10,-6,0,3,2);line(clay,10,-6,0,3,2);
  });
 }else{
  oval('#7c94a5',0,-2,31,5);oval(snow,0,-12,13+v*10);
  if(v>.25)oval(snow,0,-37,15);
  if(v>.7){
   box(ink,-13,-59,26,10);box(ink,-20,-52,40,4);box(clay,-14,-44,4,4);box(ink,-6,-41,3,3);
   box(clay,-16,-29,33,6);line(ink,11,-22,35,-40,3);
  }
  reader(c,-40,2,1.34,1);
 }
}
export function park({data,page,say,btn,save,ring,win}){
 const s=data.park??={round:0,order:[2,0,1]};
 let selected=-1,play=0,keys=[],continueBtn;
 function status(){
  const [name,tip]=episodes[s.round];
  say(name+' · '+(s.round+1)+' / 3',tip+' Выбери два кадра, чтобы поменять их местами.');
 }
 function pick(j){
  if(play)return;
  if(selected<0){selected=j;keys[j].setAttribute('aria-pressed','true');say('Кадр '+(j+1)+' выбран','Теперь нажми на тот, с которым нужно его поменять.');return;}
  keys[selected].setAttribute('aria-pressed','false');
  [s.order[selected],s.order[j]]=[s.order[j],s.order[selected]];selected=-1;save();
  if(s.order.every((v,i)=>v===i))animate();else status();
 }
 function animate(){
  play=1;ring();keys.forEach(b=>b.hidden=true);continueBtn.hidden=false;
  say('Получилось!',['Смотри, как высоко! У нас теперь есть собственный флаг.','В ящике прибавилось одно письмо. Бумажное, как я.','Теперь в парке есть кому охранять сугробы.'][s.round]);
 }
 function next(){
  s.round++;s.order=s.round===1?[1,2,0]:[2,1,0];save();
  if(s.round===3)return win();
  play=0;show();
 }
 function draw(c,t){
  const {box,grad,oval,line,poly,at,flakes,ring,label,text}=brush(c);
  box(grad(0,200,'#78aabf','#fbd8b5'),0,0,720,400);
  oval('#fff1bd',469,55,34);
  for(let i=0;i<18;i++){
   const x=i*43,h=35+i*15%58;
   box(['#bf896e','#a2695e','#648084'][i%3],x,118-h,41,h);
   for(let j=0;j<3;j++)box(gold,x+6+j*11,127-h,6,12);
   box(snow,x-1,116-h,44,4);
  }
  const theta=t*.35;
  line(ink,549,127,585,62,5);line(ink,621,127,585,62,5);ring(ink,585,62,51,51,3);
  for(let i=0;i<10;i++){
   const x=585+51*Math.cos(i*.628+theta),y=62+51*Math.sin(i*.628+theta);
   line(fir,585,62,x,y,2);box(i%2?clay:gold,x-9,y,18,11);box(ink,x-6,y+2,12,4);
  }
  box('#dae5de',0,120,720,124);
  for(const x of [13,48,180,422,650,702])pine(c,x,143,.71+x%5*.17);
  oval('#8ebbc5',325,156,132,27);
  for(let i=0;i<8;i++){
   const r=t*(.35+.06*i)+i*.78;
   reader(c,326+105*Math.cos(r),155+19*Math.sin(r),.85,i%5,t,true);
  }
  for(let j=0;j<3;j++){
   const x=123+j*234,live=j<s.round||(j===s.round&&play);
   at(x,214,1.37,()=>vignette(c,j,live?(t*.43)%1:0));
   if(!live)label(j===s.round?'● Монтаж':'Ⅱ',x,102,j===s.round?116:38,j===s.round,16);
  }
  flakes(t,48,220);box(ink,0,232,720,168);box(gold,0,232,720,3);
  for(let k=0;k<3;k++){
   const x=18+231*k;
   box(k===selected?gold:play?mint:'#7e6a68',x,249,220,137);box('#99b7c2',x+4,253,212,129);
   box('#e7e6d9',x+4,346,212,36);pine(c,x+191,352,.8);
   at(x+106,352,1.17,()=>vignette(c,s.round,s.order[k]*.5));
   oval(ink,x+25,274,16);text(k+1,x+25,280,18,snow);
  }
 }
 function show(){
  page('park','','',{draw,down:(x,y)=>{if(y>235)pick(clamp(Math.floor((x-14)/231),0,2));},
   key:key=>{if(['1','2','3'].includes(key))pick(+key-1);},tip:'На нижней полоске три кадра одной истории. Поставь начало слева, середину по центру и конец справа. Наверху сцена оживёт.'});
  keys=[0,1,2].map(j=>btn('Кадр '+(j+1),()=>pick(j)));continueBtn=btn(s.round<2?'Следующая сцена':'Вернуться к читателю',next,true);continueBtn.hidden=true;
  status();if(s.order.every((v,i)=>v===i))animate();
 }
 show();
}
