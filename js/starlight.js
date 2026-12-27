import {sign} from './skySign.js?v=96';
import {pen,ink,ivory,aqua,gold,mist,sparkle} from './magicArt.js?v=95';
import {clamp} from './magicRules.js?v=95';
import {drawPaperLionSprite,drawNikitaSprite} from './sprites.js?v=57';
import {corgi} from './silvaArt.js?v=62';

import {award,step} from './termRules.js?v=96';
import {broomstick,openBook,brass,wood,wine} from './castleArt.js?v=96';

export const atlas=[
 ['Большая Сильва',205,173,[[-84,-10],[-45,-23],[20,-17],[42,-61],[60,-12],[88,3],[46,13],[25,50]]],
 ['Гасин хвост',622,158,[[-82,-43],[-60,-24],[-58,12],[-45,49],[32,17],[72,-31],[83,2]]],
 ['Бумажный лев',987,164,[[-68,-39],[-17,-54],[54,-34],[66,29],[3,52],[-69,16],[-13,-11]]],
 ['Кружка',207,508,[[-49,-62],[40,-62],[39,60],[-46,60],[-49,-15],[69,-21],[79,21],[49,23]]],
 ['Оранжевая шапка',608,506,[[-79,28],[-50,-27],[-9,-62],[46,-36],[73,26],[63,53],[-64,53]]],
 ['Опять свернули',1002,506,[[-83,50],[-29,11],[4,53],[51,3],[24,-38],[-21,-42],[-14,-9]]]
];
function skyArt(c,t,r,b){
  const {box,oval,line,ring,star,text,grad,glow}=pen(c);
  box(grad(0,360,'#0d1127','#252040','#353056'),0,0,640,360);
  if(b.mode==='draw'){
    for(let i=0;i<80;i++)box('#c8cbf4aa',(i*87)%640,(i*37)%360,1,1);
    for(let i=0;i<5;i++)ring('#7d719166',320,173,50+i*65,26+i*32);
    sign(c,b.points,30,31,580,273,t);
    text('ЗВЁЗДЫ   '+b.points.length+' / 24',320,339,15,gold);
    return;
  }
  const [name,x,y,points]=atlas[b.target];
  const project=(u,v)=>[320+(u-b.x)*b.zoom,180+(v-b.y)*b.zoom];
  c.save();c.beginPath();c.arc(320,180,158,0,Math.PI*2);c.clip();
  box(grad(30,300,'#181638','#233876','#301844'),150,21,340,320);
  for(let i=0;i<22;i++){
    const [u,v]=project(i*135%1150,i*93%634);
    glow(i%2?'#a8489133':'#4794ab40',u,v,104);
  }
  for(let i=0;i<1000;i++){
    const [u,v]=project((i*57.17)%1260,(i*117.41)%720);
    if(u<155||u>485||v<18||v>342)continue;
    if(i%36===0)star(mist,u,v,3);else box('#ffffff88',u,v,1.4,1.4);
  }
  atlas.forEach(([,a,d,stars],j)=>{
    const [u,v]=project(a,d);
    stars.forEach(([dx,dy],k)=>{
      const p=u+dx*b.zoom,q=v+dy*b.zoom;
      const done=r.stars.includes(j)&&j!==b.target;
      const lit=j===b.target;
      if(k&&(done||lit&&k<b.n))line(aqua,u+stars[k-1][0]*b.zoom,v+stars[k-1][1]*b.zoom,p,q,2);
      star(lit?gold:mist,p,q,lit?7:4);
      if(lit&&b.locked&&k>=b.n){
        oval(k===b.n?gold:ink,p,q,14);text(k+1,p,q+5,15,k===b.n?ink:ivory);
      }
    });
  });
  const [u,v]=project(x,y);if(!b.locked){
    line('#d9c89077',149,180,491,180);line('#d9c89077',320,20,320,344);ring(gold,320,180,36);
  }
  c.restore();
  ring(brass,320,180,161,161,6);ring(gold,320,180,166);
  for(let i=0;i<72;i++){
    const a=i*Math.PI/36,d=i%6===0?153:158;line(gold,320+166*Math.cos(a),180+166*Math.sin(a),320+d*Math.cos(a),180+d*Math.sin(a));
  }
  text('СЕВЕР',73,63,14,gold);text('×'+b.zoom.toFixed(1),73,282,22,aqua);
  text('АТЛАС',555,62,15,gold);text(r.stars.length+' / 6',555,88,18,ivory);
  if(!b.locked){
    const a=Math.atan2(v-180,u-320);
    ring(brass,75,175,48);
    line(gold,75-17*Math.cos(a),175-17*Math.sin(a),75+33*Math.cos(a),175+33*Math.sin(a),5);
    star(aqua,75+33*Math.cos(a),175+33*Math.sin(a),11);
    text(Math.round(Math.hypot(x-b.x,y-b.y))+'′',555,185,21,gold);
    if(Math.hypot(x-b.x,y-b.y)<35)glow('#f7cb6c82',320,180,42);
  }else text(b.n+' / '+points.length,555,185,20,mist);
  if(r.stars.includes(b.target)&&b.n===points.length){
    if(b.target===0)corgi(c,552,282,t*36,1,'happy',1.8);
    else if(b.target===1){
      // A dog with floppy ears and an excited tail.
      c.save();c.translate(550,272);
      for(let j=0;j<20;j++)oval('#a2643b',14+j*1.6,-4-j*(.7+.35*Math.sin(6*t)),4);
      oval('#bd8044',3,0,31,14);
      for(const x of [-18,-8,14,24]){box('#a6653c',x,-1,7,23);box(ivory,x-3,17,10,5);}
      oval('#d49454',-20,-13,17,21);oval('#eec69a',-35,-9,16,9);
      oval(ink,-46,-13,6);oval(ink,-27,-20,3);oval('#78402b',-9,-14,8,18);
      box('#9c394e',-30,-2,21,5);oval(gold,-25,3,4);c.restore();
    }
    else if(b.target===2){c.save();c.translate(553,285);c.scale(4,4);drawPaperLionSprite(c,0,0,t*44);c.restore();}
    else text(['☕','♦','↝'][b.target-3],554,281,43,gold);
  }
}
export function starlight(api){
 const {r,screen,button,extra,say,note,save,room,score}=api;
 const b={mode:'find',x:552,y:325,zoom:1,target:0,n:0,locked:false,points:[],drag:null};
 const v={draw:(c,t)=>skyArt(c,t,r,b),down,move,up:()=>{b.drag=null;},key};
 const center=()=>atlas[b.target].slice(1,3);
 function list(){
  b.mode='list';b.locked=false;b.n=0;
  b.target=Math.max(0,atlas.findIndex((_,i)=>!r.stars.includes(i)));
  screen('sky','Обсерватория · '+r.stars.length+' из 6','Для Кубка найди три созвездия и нарисуй своё. В телескопе стрелка компаса указывает, куда двигать взгляд.',v);
  atlas.forEach(([name],i)=>button((r.stars.includes(i)?'✓ ':'')+name,()=>find(i)));
  button('Своё созвездие',create,true);extra('В башню',room);extra('Кубок',score);
 }
 function find(i){
  Object.assign(b,{mode:'find',locked:false,n:0,target:i,zoom:.85,drag:null});
  screen('sky',atlas[i][0],'Совмести цель с перекрестием. Перетаскивай небо или двигай телескоп стрелками. Когда расстояние станет меньше 35′, наведи резкость.',v);
  for(const [name,x,y] of [['←',-1,0],['↑',0,-1],['↓',0,1],['→',1,0]])button(name,()=>pan(61*x,61*y));
  button('Резкость',focus,true);extra('Зум',()=>{b.zoom=b.zoom<1?1.5:.85;});
  extra('Навести по компасу',()=>{[b.x,b.y]=center();note(68);});extra('Атлас',list);
 }
 function pan(x,y){b.x=clamp(b.x+x,120,1100);b.y=clamp(b.y+y,80,610);}
 function focus(){
  const [x,y]=center();
  if(Math.hypot(x-b.x,y-b.y)>35){say(atlas[b.target][0],'Ещё чуть-чуть. Следуй за стрелкой, пока справа не останется меньше 35′.');return;}
  Object.assign(b,{x,y,locked:true,zoom:1.41,mode:'link'});
  screen('sky',atlas[b.target][0],'Зажигай звёзды в порядке номеров. Касайся точек в окуляре или используй цифры.',v);
  atlas[b.target][3].forEach((_,i)=>button(String(i+1),()=>connect(i)));
  extra('Атлас',list);
 }
 function connect(i){
  if(i!==b.n){say('Звездочёт','Следующая звезда — '+(b.n+1));return;}
  note(65+i*2);b.n++;
  if(b.n<atlas[b.target][3].length){api.nav.children[i].disabled=true;return;}
  if(!r.stars.includes(b.target))r.stars.push(b.target);
  const reward=award(r,'astro'+b.target,atlas[b.target][0],9);
  b.mode='found';step(r);
  screen('sky',atlas[b.target][0],['На небе стало на два уха больше.','Гася первым делом обнюхал Малую Медведицу.','Лев: ого. Я выше, чем на фотографии!','Бесконечная. Держать строго за ручку.','Согревает целую галактику.','Лев: тут даже звёзды не знают обратной дороги.'][b.target]+' '+reward,v);
  button('В атлас',list,true);button('Своё созвездие',create);extra('В башню',room);
 }
 function create(){
   b.mode='draw';b.points=r.starsign?.points.slice()||[];b.drag=null;
   screen('starDraw','Нарисуй созвездие','Поставь от 3 до 24 звёзд и дай им имя. Созвездие появится над городом после открытия окна.',v);
   const field=document.createElement('input');field.maxLength=29;field.placeholder='Название';field.value=r.starsign?.name||'';field.setAttribute('aria-label','Имя созвездия');api.nav.append(field);
   button('Сохранить',()=>{
    if(b.points.length<3||!field.value.trim()){say('Ещё немного','Нужны хотя бы три звезды и название.');return;}
    r.starsign={name:field.value.trim(),points:b.points.slice()};award(r,'signed','Своё созвездие',11);note(79);
    list();say('«'+r.starsign.name+'»','Твой рисунок сохранён. Лев: я первым его увидел!');
   },true);
   extra('Убрать звезду',()=>b.points.pop());extra('Очистить',()=>{b.points=[];});
   extra('Добавить звезду',()=>{
    const n=b.points.length;if(n<24)b.points.push([.5+.34*Math.sin(n*2.35),.5+.35*Math.cos(n*2.35)]);
   });extra('В атлас',list);
 }
 function down(x,y){
  if(b.mode==='draw'){
   if(b.points.length<24){b.points.push([clamp((x-30)/580,0,1),clamp((y-31)/273,0,1)]);note(57+b.points.length%13);}
  }else if(b.mode==='find')b.drag=[x,y];
  else if(b.mode==='link'){
   const [u,v]=atlas[b.target][3][b.n];if(Math.hypot(320+u*b.zoom-x,180+v*b.zoom-y)<29)connect(b.n);
  }
 }
 function move(x,y){if(b.mode==='find'&&b.drag){pan((b.drag[0]-x)/b.zoom,(b.drag[1]-y)/b.zoom);b.drag=[x,y];}}
 function key(code){
  if(b.mode==='link'&&code.startsWith('Digit'))connect(Number(code.at(-1))-1);
  if(b.mode==='find'){
   const j=['ArrowLeft','ArrowUp','ArrowDown','ArrowRight'].indexOf(code);
   if(j>=0)api.nav.children[j].click();else if(code==='Space')focus();
  }
 }
 list();
}

const scares=[
 ['Есть минутка созвониться?','Я собиралась только проверить время.',['Чайник со свистком','Маленький диско-шар'],['Созвон кипит. Автоматически закончится через три минуты.','Камеру можно выключить. Танцевать обязательно.']],
 ['Таблица до горизонта','Лев: в ней добавилась ещё одна вкладка. Прямо сейчас.',['Плед в клетку','Плитка шоколада'],['Наконец-то таблицей можно укрыться.','Никита: я удалил две строки. Извините, был голодный.']],
 ['Небольшие правки','Во вложении восемьдесят четыре страницы.',['Конфетти','Бумажный самолёт'],['Лев: зато по делу. И очень празднично.','Согласование отправлено в открытое окно.']],
 ['Пустая книжная полка','Даже у Льва закончились слова.',['Пирог с корицей','Книги с ножками'],['Свободного места опять нет.','По ночам они сами уходят к читателям.']],
 ['«Старое кино я не смотрю»','На экране всё, что снято до вчерашнего вечера, стало чёрно-белым.',['Ретрокамера','Танцующая кассета'],['Камера снимает только старое кино. Теперь придётся смотреть.','Кассета сама перемоталась на самое интересное.']],
 ['«Я знаю короткую дорогу»','Никита показывает на развязку. Из-за неё торчат трубы.',['Компас на диван','Летающая метла'],['Стрелка уверенно показывает в сторону пледа.','Никита: а можно мы над промзоной пролетим?']]
];
function fright(c,t,i,answer){
 const {box,ring,grad,oval,text,line,poly,glow,star,at}=pen(c);
 box(grad(0,360,'#16162e','#63324d','#1b1837'),0,0,640,360);
 box(ink,139,17,362,297);box(wood,148,27,344,280);box('#351830',173,49,294,245);
 for(const d of [-1,1]){
  const x=d<0?61:473;
  poly(wood,x,13,x+105,40,x+105,289,x,319);box('#512b3b',x+10,65,84,196);oval(gold,x+54,160,6);
 }
 const done=answer>=0;
 glow(done?'#ffc354cc':'#a35bb1aa',320,166,171);
 at(320,171+Math.sin(t*3)*6,1,()=>{
  if(!done){
   if(i===0){box(ink,-46,-94,92,181);box('#637593',-40,-79,80,136);oval(aqua,0,32,14);text('☎',0,40,22,ink);text('01:00',0,-34,19,ivory);}
   if(i===1){box(ivory,-120,-72,240,136);for(let n=0;n<10;n++){box(greenTone,-120,-72+n*14,240,1);box(ink,-120+24*n,-72,1,136);}box(greenTone,-120,-72,240,14);}
   if(i===2){for(let j=0;j<10;j++){box(ink,j*7-86,j*4-100,121,147);box(ivory,j*7-84,j*4-98,117,143);}text('84',40,24,41,wine);}
   if(i===3)for(let j=0;j<3;j++){box(ink,-112,j*63-96,224,55);box(brass,-112,j*63-42,224,9);}
   if(i===4){box(ink,-113,-74,226,137);box(mist,-107,-68,214,124);text('Ч / Б',0,11,36,ink);}
   if(i===5){at(-50,49,5,()=>drawNikitaSprite(c,0,0,0,1));box(gold,11,-52,91,46);text('→',58,-19,42,ink);}
   return;
  }
  switch(i*2+answer){
   case 0: oval(gold,0,8,66,50);ring(gold,0,-12,49,61,6);poly(gold,40,-9,101,-51,49,36);box(ink,-19,-44,38,12);break;
   case 1:for(let j=0;j<12;j++){const a=j*Math.PI/6+t;line(j%2?gold:aqua,0,0,138*Math.cos(a),119*Math.sin(a),2);}oval(aqua,0,0,48);star(ivory,0,0,44);break;
   case 2:case 3:
    for(let j=0;j<24;j++)box(answer?'#643828':(j%2+j%5)%2?wine:gold,-100+j%6*34,-67+Math.floor(j/6)*34,32,32);
    if(answer)box('#351830',70,-67,32,68);break;
   case 4:for(let j=0;j<75;j++)box(j%2?gold:aqua,j*53%212-106,(j*23+t*65)%206-100,5,9);break;
   case 5:poly(ivory,-104,-72,118,0,-42,60,-4,4);poly(mist,-104,-72,-4,4,-47,34);break;
   case 6:oval(brass,0,0,100,61);oval(gold,0,-13,87,46);for(let j=0;j<8;j++)line(wood,-76+j*19,-34,-48+j*16,22,4);break;
   case 7:for(let j=-1;j<2;j++){const y=12*Math.sin(t*5+j);box(ink,j*73-12,y+7,5,28);box(ink,j*73+10,y+7,5,28);openBook(c,j*73,y,1.04);}break;
   case 8:box(ink,-85,-9,125,83);oval(mist,-50,-44,31);oval(mist,13,-44,31);poly(gold,39,20,88,-2,88,61,39,38);break;
   case 9:c.rotate(.39*Math.sin(5*t));box(ink,-74,-41,148,88);box(wine,-69,-35,137,68);for(const x of [-35,35])oval(ivory,x,0,18);break;
   case 10:ring(gold,0,0,67,67,8);poly(aqua,-15,0,0,-60,14,0);text('ДИВАН',0,32,18,ivory);break;
   case 11:broomstick(c,0,0,1,1.88);
  }
 });
 if(done)sparkle(c,t,116,36,380,251,47,gold);
 text(done?scares[i][2][answer]:'Шкаф №'+(i+1),320,341,18,ivory);
}
const greenTone='#31886f';
export function fears(api){
 const {r,screen,button,extra,room,invoke,score}=api;
 function list(){
  const total=Object.keys(r.fears).length;
  screen('fearList','Шкаф страхов · '+total+' / 6','Открой три разные дверцы, нарисуй Риддикулус и придумай страху другое окончание.',{draw:(c,t)=>fright(c,t,0,-1)});
  scares.forEach(([title],i)=>button((r.fears[i]!=null?'✓ ':'')+title,()=>offer(i)));
  extra('В кабинет',room);extra('Кубок',score);
 }
 function offer(i){
  const [title,line,options,answers]=scares[i];
  const v={draw:(c,t)=>fright(c,t,i,-1)};
  screen('fear',title,line,v);
  button('Риддикулус',()=>invoke(9,()=>{
    screen('fear','Во что превратим?',line,v);
    options.forEach((opt,k)=>button(opt,()=>{
      r.fears[i]=k;step(r);
      const points=award(r,'fear'+i,'Страх · '+(i+1),9,4);
      screen('laugh',opt,answers[k]+' '+points,{draw:(c,t)=>fright(c,t,i,k)});
      button('Следующий страх',list,true);extra('В кабинет',room);extra('Кубок',score);
    }));
    extra('К шкафу',list);
  }),true);extra('К шкафу',list);
 }
 list();
}
