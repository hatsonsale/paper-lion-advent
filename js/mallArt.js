import {brush} from './detourArt.js?v=66';
import {drawAnyaSprite,drawPaperLionSprite} from './sprites.js?v=57';
import {corgi} from './silvaArt.js?v=62';
import {neptune} from './watercolor.js?v=76';
import {folded} from './saturdayArt.js?v=69';
export const people=[
 ['Лев','Скейтшоп',2,7450,'Мам, я не знаю. А на какой доске удобнее делать кикфлип?','Скейт','Я вообще-то хотел такой же. Только теперь ещё и с моим рисунком!'],
 ['Марта','Мастерская',2,4100,'А бывает, что одновременно закат и рассвет? У меня в королевстве бывает!','Снежный шар','Смотри, если перевернуть, в моём королевстве снова зима!'],
 ['Мама','Всё для дома',3,3700,'Анечка, не траться. Вот сейчас заварю чай, укроюсь чем-нибудь и почитаю при свечах.','Уютный вечер','Я же сказала, ничего не надо… А плед-то какой мягкий!'],
 ['Подруга · аромат','Парфюмерия',1,3950,'Хочу пахнуть так, будто вышла за кофе в Копенгагене. Цитрус, дерево и чуть-чуть сладкого.','Духи','Ого. Я уже чувствую, сколько стоит здесь аренда.'],
 ['Подруга · книги','Книжный',2,2200,'Я тебе показывала весной. Она синяя, с луной. И, кажется, там был кит.','Книга','Та самая! Я уже третий месяц пытаюсь вспомнить название.'],
 ['Подруга · мода','Гардероб',3,5100,'Собираюсь гулять в снегопад. Хочется чего-то тёплого, без каблуков и обязательно с красным.','Зимний образ','Всё. Пошла выгуливать шарф.'],
 ['Сильва','Зоомагазин',1,1550,'Гав! Гав! Гав!\nЛев: уверенно опознаю слово «пищалка».','Канат и коробка','Из всех игрушек Сильва выбрала коробку. И канат. И, кажется, ещё одну коробку.'],
 ['Гася','Хватайка',2,1300,'Никита: если увидишь мячик или косточку, ты знаешь, кому это нужно.','Игрушка','Гася утащил добычу на лежанку. Возвращать не планирует.']
];
export const floors=[[3,6,'Ёлка','Упаковка','Кофейня','Хранение'],[0,1,'Ёлка',4,7,'Аркады'],[2,5,'Ёлка','Фудкорт','Массаж','Винил']];
export const titles=['Атриум','Игрушки и книги','Под крышей'];
export const pos=[116,341,568,799,1024,1249,1450];
export const label=id=>typeof id==='number'?people[id][1]:id;
export const colors=['#c83f50','#168579','#4766a6','#94528a','#d88232','#55a3ac'];
export const ink='#222137',snow='#fff3d4',gold='#ffd276',mint='#8df2d2',red='#c43a50';
export function oval(c,x,y,w,h,tone){
 c.fillStyle=tone;c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fill();
}
export function poly(c,f,...p){
 c.fillStyle=f;c.beginPath();for(let j=0;j<p.length;j+=2)c.lineTo(p[j],p[j+1]);c.closePath();c.fill();
}
export function parcel(c,x,y,j=0,size=1,band=gold){
 const {r,disk}=brush(c),col=colors[j];c.save();c.translate(x,y);c.scale(size,size);
 r(ink,-13,-20,26,21);r(col,-12,-19,24,19);r('#170e233d',-12,-16,24,4);r(col,-14,-21,28,5);
 r(band,-2,-21,4,21);r(band,-12,-10,24,3);
 for(const d of [-1,1]){disk(5*d,-24,5,band);disk(5*d,-24,2,col);}
 c.restore();
}
export function tree(c,x,y,s,t){
 const {r,disk,glow}=brush(c);c.save();c.translate(x,y);c.scale(s,s);
 r('#723948',-11,-30,22,32);
 for(let j=3;j>=0;j--){
  const w=30+j*15,h=-148+j*32;
  poly(c,'#123c42',-w,h+39,0,h-39,w,h+39,0,h+52);
  poly(c,'#226653',-w,h+32,0,h-39,w,h+32,0,h+43);
  poly(c,'#358369',-w,h+31,0,h-39,-8,h+30);
  for(let i=0;i<15;i++){
   const u=(i-7)*w/8,v=h+15+17*Math.sin(i*Math.PI/14);
   disk(u,v,i%3===0?4:2,[gold,red,snow,mint][(i+j)%4]);
   if(i%4===0)glow(u,v,10+Math.sin(t*4+i)*3);
  }
 }
 folded(c,0,-184,20,3,t*.1,5);glow(0,-184,31);c.restore();
}
export function mallMarker(c,t,f,lit){
 const {r,txt,glow}=brush(c);
 c.save();c.translate(66,3092);
 r('#8fabc9',-51,-2,103,7);r(ink,-46,-57,92,58);r('#ae4956',-43,-49,86,50);r(snow,-48,-59,96,5);
 r(ink,-50,-51,100,21);txt('ЕЩЁ 5 МИНУТ',0,-37,12,lit?gold:snow);
 for(let i=-3;i<=3;i++){r('#28516a',i*12-5,-26,10,26);r(lit?gold:snow,i*12-4,-23,8,17);}
 r(ink,-12,-23,24,24);r(mint,-9,-20,7,19);r(mint,2,-20,7,19);
 for(let j=0;j<13;j++){r(gold,j*8-48,-32,2,2);if(lit&&j%3===Math.floor(t*4)%3)glow(j*8-48,-32,8);}
 c.restore();
 if(f?.done){tree(c,277,3092,.42,t);f.wraps.forEach((v,j)=>parcel(c,246+j*9,3093+j%2*4,v.paper,.41,v.band));}
}
export function globe(c,x,y,s,g,t,shake=0){
 const {r,disk,txt,line}=brush(c);c.save();c.translate(x,y);c.scale(s,s);
 const bg=c.createLinearGradient(0,-94,0,94);
 bg.addColorStop(0,['#19204d','#a64776','#214667'][g.sky]);bg.addColorStop(1,['#da89a5','#ffc977','#7ed7c6'][g.sky]);
 disk(0,0,100,ink);disk(0,0,96,'#dcf8ff');disk(0,0,92,bg);
 c.save();c.beginPath();c.arc(0,0,91,0,Math.PI*2);c.clip();
 disk(36,-44,23,'#ffe693');disk(-31,-47,16,snow);disk(-25,-53,15,'#60517f');
 for(let i=0;i<39;i++)r(snow,(i*43)%174-87,(i*19)%120-87,2,2);
 oval(c,0,61,97,32,snow);oval(c,0,82,92,30,'#a9d8ec');
 for(const n of g.parts){
  if(n===0)for(let j=-1;j<=1;j++){
   const h=-23+Math.abs(j)*22,u=24*j;
   r('#a76087',u-13,h,26,43-h);r('#ffc2bd',u-10,h,15,43-h);
   poly(c,ink,u-17,h,u,h-25,u+17,h);r(gold,u,h+6,5,10);
   if(!j){r(ink,-6,25,12,18);r(snow,0,h-33,1,16);r(red,0,h-35,12,6);}
  }
  if(n===1){tree(c,-62,56,.29,t);tree(c,65,56,.34,t);}
  if(n===2){const u=31+4*Math.sin(t*3);oval(c,u,45,19,10,'#fffafa');r(snow,u+7,27,12,20);disk(u+16,27,8,snow);disk(u+19,25,2,ink);poly(c,gold,u+13,22,u+20,7,u+19,23);for(let i=-1;i<=1;i++)r(snow,u+10*i,50,4,12);line(u-18,44,u-25,55,'#af5ac5',5);}
  if(n===3){disk(-26,34,8,'#f8bc93');poly(c,red,-26,37,-39,65,-13,65);r(gold,-34,24,16,5);}
  if(n===4)for(let i=0;i<8;i++)folded(c,(i*54)%143-71,-56+(i*7)%45,6,3,t*.4,5);
 }
 for(let i=0;i<65;i++){const u=(i*41)%186-93+Math.sin(i+t)*(3+shake*16),v=(i*29+12*t+shake*i*9)%186-93;disk(u,v,1+i%2,creamSnow);}
 c.restore();r('#743f47',-69,79,138,26);r(gold,-72,78,144,5);r(ink,-73,103,146,5);txt('ЗАКАТ И РАССВЕТ',0,98,12,gold);
 oval(c,-69,-27,6,17,'#ffffff8a');c.restore();
}
const creamSnow='#fffaff';
export function shopper(c,x,y,i,t,s=1){
 const {r,disk}=brush(c),coat=colors[i%6],step=Math.floor(t*6+i)%2;
 c.save();c.translate(Math.round(x),Math.round(y));c.scale(s,s);
 oval(c,0,1,9,3,'#21152f47');r(ink,-5,-6,4,8-step*2);r(ink,2,-6,4,6+step*2);
 r(coat,-7,-19,15,15);r('#f1b58a',-5,-29,11,11);r(ink,-2,-25,1,2);r(ink,3,-25,1,2);
 r(ink,-6,-30,13,4);r(i%2?gold:ink,-8,-32,17,5);r(snow,-7,-19,15,3);
 if(i%3===0)disk(0,-34,3,creamSnow);
 if(i%4!==1){r('#723b43',8,-10,6,6);r(i%3?gold:snow,6,-8,11,10);}
 c.restore();
}
function shop(c,x,id,i,t,done){
 const {r,txt,line,disk}=brush(c),accent=colors[i%6];
 c.save();c.translate(x,0);
 r(ink,-105,49,210,136);r('#50364a',-101,53,202,129);
 r(accent,-103,50,206,35);r(snow,-103,84,206,3);txt(label(id),0,74,18,snow);
 for(const a of [-1,1]){
  const u=a*63;
  r('#293750',u-34,90,68,85);r('#684456',u-31,92,62,81);
  for(let j=0;j<2;j++){
   const h=130+j*37;
   r('#d79e74',u-32,h,64,3);
   for(let k=0;k<3;k++){
    const v=u-20+k*20,col=colors[(i+j+k)%6];
    if(id===4){for(let q=0;q<3;q++){r(colors[(j+q+k)%6],v-8+q*5,h-25,4,25);r(gold,v-8+q*5,h-19,4,1);}}
    else if(id===3){r(col,v-7,h-17,14,17);r(gold,v-3,h-23,6,7);r(snow,v-4,h-13,8,5);}
    else if(id===0){oval(c,v,h-17,7,16,col);r(snow,v-5,h-27,10,3);r(snow,v-5,h-10,10,3);}
    else if(id===5){disk(v,h-24,5,snow);poly(c,col,v,h-19,v-10,h-1,v+10,h-1);}
    else if(id===1){disk(v,h-13,9,'#94d4d7');folded(c,v,h-13,6,3,t*.3);r(gold,v-7,h-4,14,4);}
    else if(id==='Винил'){disk(v,h-13,10,ink);disk(v,h-13,4,col);}
    else parcel(c,v,h,(i+j+k)%6,.56);
   }
  }
  poly(c,'#caf8ff1e',u-30,168,u+15,93,u+30,93,u-15,168);
 }
 r('#ffa961',-26,92,52,89);r(ink,-21,97,42,84);r('#825155',-18,103,36,78);
 for(let j=0;j<6;j++){const v=-91+36*j;line(v,45,v+17,54,ink,1);line(v+17,54,v+35,45,ink,1);disk(v+17,54,3,gold);}
 if(done)txt('✓',0,143,28,mint);
 else if(typeof id==='number'){r(ink,38,151,66,21);txt(people[id][3].toLocaleString('ru-RU')+' ₽',71,166,13,gold);}
 c.restore();
}
export function mall(c,t,g,f){
 const {r,txt,line,glow,disk}=brush(c),cam=g.cam,hero=g.hero;
 r('#382b42',0,0,640,360);
 c.save();c.translate(-cam,0);
 r('#71485a',0,20,1560,169);
 for(let i=0;i<22;i++){r('#344b62',i*75,12,68,135);r('#648299',i*75,13,65,66);r(gold,i*75,40,67,2);}
 r('#e5b996',0,183,1560,177);
 for(let j=0;j<6;j++)for(let i=0;i<25;i++)r((i+j)%2?'#ecc9a2':'#dab38e',i*72,183+j*31,71,30);
 r('#aa4250',0,249,1560,51);r(gold,0,252,1560,2);r(gold,0,295,1560,2);
 floors[f.floor-1].forEach((id,j)=>{
  const x=pos[j];if(x<cam-115||x>cam+755)return;
  if(j!==2)shop(c,x,id,j+f.floor,t,!!f.bought[id]);
  else{
   oval(c,x,181,103,36,ink);oval(c,x,176,99,31,'#44949f');
   for(let a=-1;a<=1;a+=2)for(let n=0;n<40;n++)disk(x+a*(70+n*.58),172-61*Math.sin(n/39*Math.PI),2,'#b3f5ff');
   tree(c,x,181,.69,t);
   f.wraps.forEach((v,k)=>parcel(c,x-71+k*19,197,v.paper,.73,v.band));
  }
 });
 r(ink,1369,54,183,129);r('#638094',1376,60,67,120);r(gold,1409,61,2,120);
 txt('ЛИФТ',1410,84,13,snow);
 for(let i=0;i<12;i++){const z=(i+t*1.6)%12;r('#9cb7b8',1448+7*z,170-8*z,12,8);}
 line(1445,153,1530,55,gold,4);
 for(let i=0;i<42;i++){
  const x=(i*179+t*(17+i%8)*(i%2?1:-1)+156000)%1560;
  if(Math.abs(x-hero.x)<30||x<cam-30||x>cam+670)continue;
  const y=219+(i*43)%122;
  if(i===5){
   shopper(c,x,y,0,t,1.3);r(snow,x-9,y-22,18,14);r(red,x-9,y-44,18,6);disk(x+7,y-45,4,snow);
  }else if(i===6){neptune(c,x,y,.7,t);for(let j=0;j<4;j++)r(colors[j],x+12+j*3,y-20-j,3,19);}
  else shopper(c,x,y,i,t,.76+i%4*.11);
 }
 if(hero.x>cam-15&&g.mode!=='escalate'){
  const x=hero.x,y=hero.y;
  c.save();c.translate(x,y);c.scale(1.7,1.7);drawAnyaSprite(c,0,0,hero.frame,hero.dir);c.restore();
  drawPaperLionSprite(c,x-hero.dir*28,y-2,t*60);
  if(f.cart){line(x+6,y-23,x+14,y-14,ink,3);r(ink,x+12,y-19,43,20);r('#abbac4',x+14,y-17,39,14);disk(x+19,y+1,4,ink);disk(x+47,y+1,4,ink);}
  for(let i=0;i<g.bags;i++)parcel(c,x+(f.cart?20+i%4*10:(i%2?1:-1)*(12+i*1.6)),y-(f.cart?12:1)-Math.floor(i/4)*9,i%6,.49);
  poly(c,gold,x-6,y-59,x+6,y-59,x,y-51);
 }
 if(g.target){glow(g.target.x,213,28);txt('▼',g.target.x,225,19,ink);}
 c.restore();
 r(ink,0,0,640,34);txt(f.floor+' ЭТАЖ   /   '+titles[f.floor-1],141,23,15,gold);
 for(let j=0;j<7;j++)disk(380+35*j,17,5,j===g.focus?gold:'#846a73');
 disk(380+210*hero.x/1560,27,3,mint);
}
