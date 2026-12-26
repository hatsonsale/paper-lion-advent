import {brush} from './detourArt.js?v=66';
import {drawAnyaSprite} from './sprites.js?v=57';
import {corgi} from './silvaArt.js?v=62';
import {people,colors,ink,snow,gold,mint,red,poly,oval,globe,parcel,shopper} from './mallArt.js?v=94';
export const scents=['Бергамот','Кедр','Ваниль','Табак','Инжир','Мандарин','Сандал','Морская соль'];
export const gear=[['Дождевик','Пуховик','Шуба'],['Кеды','Ботинки','Шпильки'],['Белый берет','Красный шарф','Синий капор']];
export const shelf=['Плед','Ваза','Чайник','Шарф','Свеча','Утюг','Часы','Зонт','Бусы','Рамка','Чашка','Тёрка'];
export const covers=['Сад','Север','Ночь','Мост','Дом','Снег','Окно','Сон','Глубина','Июнь','Море','Лес'];
const props=['Мяч','Носок','Кость','Лев'];
export const toy=j=>props[j];
export const swatches=['Клюква','Ель','Индиго','Сирень','Мандарин','Бирюза'];
export const targets=[[295,180],[490,128],[232,216],[425,200]];
function cabinet(c,i){
 const {r,txt,disk}=brush(c);
 r('#422839',0,0,640,360);
 for(let j=0;j<20;j++)r('#5e3746',j*34,0,4,320);
 r(ink,0,0,640,42);txt(people[i][1].toUpperCase(),320,28,18,gold);
 for(let j=0;j<19;j++)disk(j*34+14,43,3,j%2?mint:gold);
 r('#945748',0,285,640,80);r('#e6ab74',0,286,640,6);
}
export function board(c,x,y,v,k,s=1,stick=0){
 const {r,disk,txt}=brush(c);
 c.save();c.translate(x,y);c.scale(s,s);
 for(const u of [-115,115]){r(ink,u-13,24,26,34);disk(u,58,18,ink);disk(u,58,14,colors[k]);disk(u,58,5,snow);}
 r(ink,-146,-31,292,69);r(colors[v],-148,-31,296,62);
 for(const u of [-145,145])disk(u,0,31,colors[v]);
 r('#fff6de66',-148,-28,296,3);r(ink,-105,-27,6,56);r(ink,100,-27,6,56);
 txt(['★  Л Е В  ★','⚡  ⚡  ⚡','U R A L'][stick],0,10,26,snow);c.restore();
}
export function games(c,t,g){
 const {r,disk,txt,line,glow}=brush(c),i=g.i,m=g.m;
 cabinet(c,i);
 if(i===0){
  if(m.test){
   r('#48506d',0,51,640,239);
   for(let x=0;x<640;x+=2){const y=281-147*Math.pow((x-320)/320,2);r('#cc8462',x,y,2,322-y);r(snow,x,y,2,3);}
   r('#48ac83',473,56,98,10);r(gold,m.x,52,4,18);
   const x=m.x,y=272-147*Math.pow((x-320)/320,2)-m.jump;
   c.save();c.translate(x,y);c.rotate(-(x-320)/470);c.scale(2.5,2.5);drawAnyaSprite(c,0,0,0,1);c.restore();
   c.save();c.translate(x,y+6);c.rotate(-(x-320)/470+m.jump*.079);board(c,0,0,m.paint,m.rim,.23,m.stick);c.restore();
   txt(m.hit?'Кикфлип!':'Прыгай в зелёной зоне',320,342,17,snow);
  }else{
   board(c,320,164,m.paint,m.rim,1,m.stick);
   for(const [j,x] of [205,435].entries())for(const [n,y] of [150,178].entries()){
    const k=j*2+n;disk(x,y,10,ink);disk(x,y,7,m.bolts.includes(k)?mint:gold);txt(m.bolts.includes(k)?'✓':k+1,x,y+4,12,ink);
   }
   txt('Болты   '+m.bolts.length+' / 4',320,321,18,snow);
  }
 }else if(i===1){
  for(let j=0;j<64;j++)disk(j*73%637,56+(j*17+t*11)%221,1,'#eee8e0ad');
  c.save();c.translate(320,181);c.rotate(Math.sin(m.shake*23)*m.shake*.14);globe(c,0,0,1.14,m,t,m.shake);c.restore();
  txt('Королевство заката и рассвета',320,338,17,snow);
 }else if(i===2||i===4){
  for(let k=0;k<12;k++){
   const j=m.items[k],x=118+k%4*135,y=93+Math.floor(k/4)*96;
   r('#3a2231',x-65,y-37,130,86);r('#d18562',x-67,y+44,135,6);
   if(i===2){
    const picked=m.found.includes(j);
    r(picked?mint:'#985651',x-55,y-27,110,55);
    txt(picked?'✓':['🧶','🏺','🫖','🧣','🕯️','♨','⏰','☂','📿','🖼','☕','▥'][j],x,y+12,31,picked?ink:snow);
    txt(shelf[j],x,y+41,13,snow);
   }else{
    const blue=[1,4,8].includes(j),moon=[2,4,8,11].includes(j);
    r(blue?'#426dc5':colors[j%2?1:0],x-40,y-39,80,78);
    r(gold,x-34,y-38,2,74);txt(moon?'☾':'☀',x-15,y-15,23,gold);
    if([1,8,11].includes(j)){
     oval(c,x+3,y+3,19,9,mint);poly(c,mint,x+16,y+3,x+29,y-9,x+27,y+9);disk(x-7,y+1,2,ink);
    }else txt(j%2?'♠':'♣',x+8,y+10,25,snow);
    txt(covers[j],x,y+32,14,snow);
   }
   txt(k+1,x-53,y-13,13,gold);
  }
 }else if(i===3){
  for(let j=0;j<8;j++){
   const x=85+j%4*151,y=j<4?97:192;
   r(ink,x-53,y-40,106,82);r(colors[j%6],x-22,y-18,44,37);r(gold,x-8,y-28,16,11);
   r(snow,x-13,y-10,26,22);txt(m.drops.filter(d=>d===j).length,x,y+6,15,ink);
   txt(scents[j],x,y+34,12,snow);
  }
  for(let j=0;j<4;j++){disk(215+j*70,278,24,ink);disk(215+j*70,278,20,colors[m.drops[j]%6]||'#655770');}
  txt(m.name||'Eau de Décembre',320,333,20,gold);
 }else if(i===5){
  const [a,b,d]=m.look;
  glow(320,155,128);r(ink,220,294,200,9);
  for(const x of [272,365]){
   r(ink,x-12,204,24,68);r([snow,'#834639',red][b],x-16,b===1?238:268,31,b===1?52:21);
   if(b===2)r(gold,x-16,286,6,9);else r(ink,x-18,286,39,7);
  }
  disk(320,94,37,'#e4b088');r('#633943',285,61,73,23);
  for(const x of [307,336])disk(x,96,3,ink);
  const coat=['#e59837','#2a948c','#e4cba3'][a];
  poly(c,coat,275,119,365,119,395,223,246,223);
  for(const x of [236,367])r(coat,x,129,39,80);
  for(let j=0;j<4;j++){disk(320,143+j*22,4,ink);if(a===1)r('#12464555',247,151+j*22,145,3);}
  if(d===1){r(red,272,116,94,17);r(red,285,123,20,64);}
  else oval(c,319,66,50,16,d===0?snow:'#3b709d');
  for(let j=0;j<3;j++)txt(gear[j][m.look[j]],133+194*j,335,16,snow);
 }else if(i===6){
  r('#487779',30,65,580,207);
  for(let j=0;j<3;j++){
   const x=150+170*j;
   r(ink,x-72,114,144,82);r([gold,mint,red][j],x-66,120,132,70);
   txt(['ПИЩАЛКА','ТУННЕЛЬ','КАНАТ'][j],x,155,16,ink);txt(j<m.round?'✓':j+1,x,180,16,ink);
  }
  if(m.round===2){line(165,260,478,260,snow,7);r(red,301+m.pull*14,245,8,34);}
  const u=150+170*(m.round+m.ride);
  if(m.round===1)oval(c,310,230,54,30,'#143c53');
  corgi(c,m.round===2?430+15*m.bounce:u,269-23*m.bounce-32*Math.sin(m.ride*Math.PI),t*63,m.round===2?-1:1,m.bounce||m.moving?'run':'happy',2.2);
  if(m.round===1&&m.ride<.46){r('#2c7594',309,202,9,65);r('#bbbccb',313,208,3,51);}
  if(m.round===0&&m.moving)txt('ПИП!',155,91,19,gold);
  if(m.pull>=6){
    r('#7b4638',230,205,172,78);r('#e1a15a',235,210,162,69);
    corgi(c,312,246,t*64,1,'happy',2.4);r('#a26541',226,237,182,45);r(gold,299,238,28,44);txt('ДОМ',265,264,16,snow);
  }
  txt(m.pull>=6?'Коробка прошла проверку':m.round===2?'Тяни!  '+m.pull+' / 6':'Испытание  '+(m.round+1)+' / 3',320,334,17,snow);
 }else{
  r('#196071',50,60,540,225);r(ink,60,72,520,6);
  for(let j=0;j<4;j++){
   const x=120+j*130;
   if(j===m.caught)continue;
   const y=j===1||j===2?181:245;disk(x,y,30,'#113245');txt(['⚽','🧦','🦴','🦁'][j],x,y+14,37,snow);
   txt(props[j],x,311,15,snow);
  }
  const x=m.x+(m.drop!=null?Math.sin(t*9)*6:0),y=104+m.depth;
  if(m.drop==null){
   for(let k=0;k<8;k++)r('#fce9a7aa',x,133+k*(m.reach+7)/8,2,5);
   r(gold,x-15,139+m.reach,31,2);
  }
  r(gold,x-20,62,40,18);line(x,80,x,y,ink,4);disk(x,y,10,gold);
  for(const a of [-1,1]){line(x,y,x+28*a,y+21,snow,4);line(x+28*a,y+21,x+13*a,y+40,snow,4);}
  if(m.caught>=0)txt(['⚽','🧦','🦴','🦁'][m.caught],x,y+46,32,snow);
 }
}
export function queueArt(c,t,g){
 const {r,txt}=brush(c);
 cabinet(c,g.i);
 g.lines.forEach((v,j)=>{
  const x=123+j*196;
  r('#e1b992',x-81,59,162,260);r(ink,x-75,65,150,62);txt('КАССА '+(j+1),x,89,17,gold);
  txt(v.name,x,111,12,snow);
  r(colors[j],x-70,127,140,21);
  for(let n=0;n<v.left;n++)shopper(c,x+Math.sin(n)*15,178+n*30,n+2*j,t,1);
  if(g.lane===j){c.save();c.translate(x,189+v.left*30);c.scale(1.48,1.48);drawAnyaSprite(c,0,0,0,1);c.restore();}
  txt(v.left+' чел.',x,306,14,ink);
 });
}
export function wrapping(c,t,g,f){
 const {r,txt,line}=brush(c),p=g.wrap;
 r('#8a5343',0,0,640,360);
 for(let j=0;j<14;j++)r('#6b393c',0,j*26,640,2);
 r(colors[p.paper],90,65,460,230);
 for(let j=0;j<72;j++)txt(['✦','❄','◆'][p.paper%3],107+(j%12)*38,93+Math.floor(j/12)*37,14,'#fff7dd80');
 if(p.phase<2){r(ink,197,105,248,157);r('#f3c492',200,108,242,150);txt(f.bought[g.i].name,320,180,17,ink);}
 if(p.phase===1){
  for(let j=0;j<16;j++)r(snow,521,73+14*j,3,9);
  txt('✂',521,75+g.cut*205,29,ink);
 }
 if(p.phase===2){
  r(ink,185,97,270,169);r(colors[p.paper],189,101,262,161);
  poly(c,'#ffffff28',189,101,451,101,320,198);
  if(p.fold){
   poly(c,'#190d322e',185,97,320,181,185,262);poly(c,'#190d322e',455,97,320,181,455,262);
   line(187,97,320,181,snow);line(452,97,320,181,snow);
  }
  if(p.tape)r('#ffebaecc',272,171,96,23);
  else for(let j=0;j<8;j++)line(190+j*37,181,209+j*37,181,gold,2);
 }
 if(p.phase>=3){parcel(c,320,272,p.paper,7,p.band);r(snow,336,185,115,42);txt(people[g.i][0].split(' · ')[0],393,211,15,ink);}
 txt('УПАКОВАНО   '+f.wraps.length+' / 8',320,337,17,snow);
}
