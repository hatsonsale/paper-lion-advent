// The numbers describe actors in this scene. The game has no analytics connection.
import {brush,reader,lion,house,desk,cover,rooms,pine,ink,snow,clay,gold,fir} from './pressArt.js?v=99';
import {drawAnyaSprite} from './sprites.js?v=57';

export const orders=[
 [
  [1,'Прохожий','Искал расписание электричек и попал к вам. А можно про поезд?','Я всего на минутку зашёл. Уже две электрички пропустил.'],
  [0,'Мальчик в полосатом шарфе','А можно про снеговика? Я другу покажу. У нас во дворе такой же.','Можно я завтра вернусь? Только закладку мою не вынимайте.']
 ],[
  [2,'Бабушка','Внучка принесла кружки. Дайте нам «Чай в лесу», пожалуйста!','Как хорошо, что вы всё собрали в одном месте. Скинула дочке!'],
  [3,'Художница','Нас тут целая студия. Хотим вместе разглядывать парк.','Аня, у тебя такой глаз! Я бы половину деталей пропустила.']
 ],[
  [0,'Папа с дочкой','Вам мальчик в шарфе ничего не оставлял? Мы за снеговиком.','Она теперь сама мне читает. Вслух. С выражением. Спасибо!'],
  [2,'Книжный клуб','Нам бы «Чай в лесу» на весь клуб. Подвинемся, все влезут!','Девочки, я нашла, что мы будем читать в январе!'],
  [1,'Две подруги','Мы тоже хотим искать лошадь в поезде. Дайте две книжки!','Я раньше теряла твои посты. А теперь нашла даже тот, с лошадью!']
 ],[
  [3,'Преподаватель','Привёл весь курс. Покажете нам тот самый парк?','Ребята уже рисуют. Можно ссылку на сайт я оставлю всей группе?'],
  [1,'Пассажиры','Мы из соседнего вагона. У вас тут поезд ещё не ушёл?','Отправили в общий чат. Теперь весь вагон ищет лошадь.'],
  [0,'Знакомый шарф','Это опять я. А где моя книжка про снеговика?','О! Вы правда оставили мою закладку.']
 ]
];
export const sizes=[2,18,38,64];
export const voices=['Как тут красиво!','Уже в закладках ♥','Я из канала!','Аня, спасибо!','Скинула подруге!','Ещё книжек!','Можно с детьми?','Нашла ту статью!','Я тут надолго','Вот это подборка!'];
const short=['Снеговика!','Про поезд!','Чай в лесу!','Про парк!'];
const limit=v=>Math.max(0,Math.min(1,v));
const smooth=x=>{const v=limit(x);return v*v*(3-2*v);};
export function bubble(c,x,y,txt,featured=false,size=17){
 const {box,poly,text}=brush(c);
 c.font='bold '+size+'px Georgia,serif';
 const w=Math.ceil(c.measureText(txt).width)+22,u=Math.max(9,Math.min(711-w,x-w/2)),bg=featured?gold:snow;
 box(ink,u-2,y-2,w+4,32);box(bg,u,y,w,28);
 poly(ink,x-9,y+29,x,y+39,x+9,y+29);poly(bg,x-7,y+27,x,y+36,x+7,y+27);
 text(txt,u+w/2,y+20,size,ink);
}
function heart(c,x,y,k){
 const {at,poly,oval}=brush(c);
 at(x,y,k,()=>{oval(clay,-4,-3,5);oval(clay,4,-3,5);poly(clay,-9,-2,9,-2,0,9);});
}
function player(c,h,t,book){
 const {at,oval,poly}=brush(c);
 oval('#38202e77',h.x,h.y+6,23,6);
 at(Math.round(h.x),Math.round(h.y),2.85,()=>drawAnyaSprite(c,0,0,h.walk?Math.floor(t*9)%4:0,h.dir));
 if(book!=null)cover(c,h.x+13*h.dir,h.y-16,.45,book);
 const y=h.y-74+2*Math.cos(t*4);
 poly(ink,h.x-11,y,h.x+11,y,h.x,y+13);poly(gold,h.x-8,y+1,h.x+8,y+1,h.x,y+10);
}
export function portal(c,t,f,h,age){
 const a=smooth(age/1.1),scale=1+1.86*a;
 if(a<1){
  c.save();c.translate(360,200);c.scale(scale,scale);c.translate(-360,-201);desk(c,t,2);c.restore();
 }
 if(a>.12){
  c.save();c.translate(360,200);const k=.347*scale;c.scale(k,k);c.translate(-360,-200);
  c.globalAlpha=smooth((a-.12)/.77);house(c,t,f,0);player(c,h,t);lion(c,446,309,2.6,t);c.restore();
 }
}
export function draftArt(c,t,choice){
 const {box,oval,text,line,poly}=brush(c);
 desk(c,t,2);
 box('#111528ab',0,0,720,400);
 box(ink,114,11,492,378);box('#efe4cb',119,16,482,368);box('#214d51',119,16,482,59);
 oval(gold,155,45,20);lion(c,155,57,2,t);
 text('Бумажный Лев',192,45,23,snow,'Georgia','left');
 text('Черновик для канала',192,64,14,'#bee9d6','system-ui','left');
 box('#fffaf0',139,89,442,270);
 text('У нас теперь есть сайт!',360,123,25,ink);
 text('Собрала любимые книги и художников',360,153,18,ink);
 text('в одном месте. Заходите в гости.',360,178,18,ink);
 box('#ead2a8',161,198,398,103);
 for(let i=0;i<4;i++)cover(c,207+i*102,249,1.23,i);
 text('paperlion.ru',340,335,23,fir);
 poly(fir,470,325,494,314,489,339,480,332,477,337,477,330,490,318);
 if(choice)line(clay,266,344,407,344,2);
}
export function street(c,t,age){
 const {box,grad,text,oval,glow,poly,flakes}=brush(c);
 box(grad(0,400,'#192540','#76516c','#eca987'),0,0,720,400);
 oval(snow,595,64,31);glow('#ffeaaa55',595,64,76);
 for(let i=0;i<14;i++){
  const h=78+i*43%98,x=i*54;
  box(i%2?'#383556':'#474062',x,259-h,53,h);
  box('#c3ceda',x,259-h,53,4);
  for(let j=12;j<h-9;j+=20)for(let k=0;k<3;k++)box((k+i+j)%3?'#7b7189':gold,x+6+k*15,259-h+j,9,13);
 }
 box('#c7d6de',0,250,720,150);box('#91acc5',0,317,720,59);
 pine(c,24,280,2);pine(c,698,294,1.7);
 box(ink,70,53,322,211);box('#a74839',76,59,310,202);
 poly(ink,55,61,97,11,365,11,407,61);box(snow,93,9,277,8);box(snow,55,55,352,9);
 for(let j=0;j<2;j++)for(let i=0;i<5;i++){
  const x=86+i*60,y=74+j*108;
  box(ink,x,y,48,57);box(gold,x+4,y+4,40,49);
  if(age>1.3+(i*3+j)%5*.42)reader(c,x+25,y+52,1.4,i,0,true);
  box(ink,x+22,y,4,56);box(ink,x,y+13,45,4);box(snow,x-3,y+55,54,4);
 }
 box(ink,194,175,76,86);box(fir,200,179,64,82);
 const k=Math.round(smooth((age-.9)/.6)*28);
 box(gold,232-k,184,2*k,77);box(ink,227-k,184,4,77);box(ink,232+k,184,4,77);
 box(ink,61,131,340,43);box(fir,64,134,334,36);text('БУМАЖНЫЙ ЛЕВ',231,160,23,snow);
 lion(c,232,261,2.4,t);
 for(let j=0;j<52;j++){
  const p=smooth((age-1-j*.044)/1.44),row=Math.floor(j/16),v=j%16;
  const along=row%2?15-v:v;
  const x=747+v*11+(241+along*28-747-v*11)*p+5*Math.sin(j*73+t*.7);
  reader(c,x,278+row*32+7*Math.sin(j*11),1.44+j%4*.16,j*3+row,p===1?t*.12:t,j%6===4);
 }
 if(age>2.25)bubble(c,497,150,'Мы по ссылке!',true,20);
 if(age>3.32)bubble(c,600,263,'Я за книжками!');
 flakes(t,94);
}
export function hostPosition(wave,n){
 return wave===0||n%2===0?[267,353]:[454,168];
}
function crowd(c,t,wave,done,age,quiet){
 const total=sizes[wave]-2,already=sizes[wave-1]-2;
 // Groups arrive at the lift, then spill along both galleries.
 for(let layer=0;layer<2;layer++)for(let i=0;i<total;i++){
  const row=Math.floor(i/32);
  if(row!==layer)continue;
  const j=Math.floor(i/2)%16,upper=i%2===1,side=j%2===0?-1:1;
  const phase=i<already?1:smooth((age-(i-already)*.058)/1.3);
  if(!phase)continue;
  const slot=48+Math.floor(j/2)*38+(row?18:0);
  const sway=quiet?0:Math.sin(t*(.4+i%4*.19)+i*2.7);
  const x=360+side*slot*phase+6*Math.sin(i*17)+sway*(i%9?3:12);
  const y=(upper?168:353)-29+row*30+Math.sin(i*11)*7+sway*2;
  const size=1.15+(i*3%7)*.087+row*.16;
  reader(c,x,y,phase*size,i*7+row,quiet?0:t*(phase<1?1:.17),quiet||(i%5<=done&&i%7!==0));
 }
}
export function newsroom(c,t,f,h,scene){
 const {box,at,text,oval,glow,poly}=brush(c);
 const {prepared,wave,served,posted,phase,first}=f.launch;
 const {age,book,focus,quiet,thanks}=scene;
 house(c,t,f,prepared);
 if(prepared<3){
  for(const [x,y] of [[225,167],[486,351]]){
   box(ink,x-25,y-36,53,39);box('#cb8952',x-23,y-34,49,35);box('#fbc787',x-6,y-34,12,35);
   box(snow,x-18,y-22,27,13);text('↑ ↑',x-5,y-11,13,ink);
  }
  if(prepared<2)bubble(c,242,230,prepared?'А сесть где?':'Разберём коробки?');
 }
 if(first>=1)reader(c,515,344,2.08,1,0,true);
 if(first>=2&&phase!=='closing'&&!(wave===3&&served===2&&(phase==='order'||phase==='reply')))reader(c,204,345,1.96,0,0,true);
 if(posted)crowd(c,t,wave,served,age,quiet);
 if(f.launch.tea){
  box('#553039',422,332,67,10);box('#f2b74e',418,329,75,5);
  for(let i=0;i<3;i++){box(snow,425+21*i,316,15,13);oval('#ad6133',432+21*i,317,6,2);}
 }
 if(!quiet&&posted&&age>1.28){
  const shift=Math.floor(t/3.3);
  for(let j=0;j<2;j++){
   const x=j?530:166,y=j?240:58;
   bubble(c,x,y,voices[(shift+j*4+wave)%voices.length],false,16);
   heart(c,x+96,y-6+Math.sin(t*3)*4,.78);
  }
  if(wave===3)for(let i=0;i<8;i++)heart(c,60+i*85,185-((i*37+t*21)%119),.45+.23*Math.cos(i+t));
 }
 if(phase==='closing'){
  reader(c,272,348,2.15,0,0,true);heart(c,272,276,1.25);
 }
 if(phase==='order'||phase==='reply'||phase==='knock'){
  const [x,y]=hostPosition(wave,wave?served:first);
  const active=orders[wave][wave?served:first];
  const id=active?active[0]:0;
  oval(gold,x,y+1,23,6);glow('#ffb64770',x,y-30,44);
  reader(c,x,y-4,2.28,id,t*.13,thanks);
  bubble(c,x,y-105,thanks?'Спасибо!':phase==='knock'?'Тук-тук!':short[id],true,18);
 }
 const lx=f.launch.helper?368+Math.sin(t*1.6)*52:449;
 lion(c,lx,f.launch.helper?155:307,2.55,t);
 if(f.launch.helper)cover(c,lx-14,153,.28,2);
 if(focus!=null){
  const r=rooms[focus],y=r.y-111+Math.sin(t*4)*3;
  glow('#ffda7677',r.x,y,45);poly(gold,r.x-10,y,r.x+10,y,r.x,y+10);
 }
 player(c,h,t,book);
}
