import {desk,house,rooms,attic,evening,panes} from './pressArt.js?v=99';
import {orders,sizes,newsroom,draftArt,portal,street,hostPosition} from './pressGames.js?v=99';

const site='https://paperlion.ru/';
const articles=[
 ['Другой Улисс','ulysse/'],
 ['Зачем искать лошадь в «Поезде»','poezd-shvarts-ermolaeva/'],
 ['Чай в зимнем лесу','chay-v-zimnem-lesu/'],
 ['Миры Сыци Чжан','siqi-zhang-illustrator/'],
 ['Лучшие книги с картинками 2026 года','luchshie-knigi-s-kartinkami-2026/'],
 ['Фиренце Лаи','firenze-lai/']
];

const intro=[
 ['Никита','Ань, ну что, покажем сайт?'],
 ['Аня','А если я всем про него расскажу, а туда вообще никто не придёт?'],
 ['Бумажный лев','Давай сначала зайдём сами. Нажми на экран.']
];
const scenes=[
 ['Уже поздно','В квартире погас верхний свет. Мама читает вслух. Из-под одеяла в третий раз просят «ещё одну страницу».'],
 ['На кухне','На обороте старого чека художница рисует колесо обозрения. Потом людей в кабинках. У каждого своя история.'],
 ['Знакомый пассажир','Человек из поезда уже дома. Давно пора спать, а он всё ещё ищет лошадку.']
];
const note='ань, я так долго донимал тебя этим сайтом, что теперь даже не знаю, чем тебя донимать.\n\nвчера я читал, как тебе отвечали, и очень за тебя радовался. я всё представлял, что если бы у сайта была настоящая дверь, ты бы за весь вечер так и не успела её закрыть.\n\nя бы, кстати, у двери и остался. придерживал бы.\n\nочень тобой горжусь. никита';
const furnishings=[['seat','Кресла'],['lamp','Торшеры'],['plant','Растения'],['shelves','Стеллажи'],['lights','Гирлянда']];
const opening=()=>({phase:'intro',intro:0,prepared:0,first:0,posted:false,wave:0,served:0,attic:false,helper:false,tea:false,windows:[]});
const keys={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',KeyW:'up',KeyS:'down',KeyA:'left',KeyD:'right',Space:'space',Enter:'space'};
const empty=()=>({read:[],decor:{},done:false,x:360,y:353});
export function openPress({state,save,sound,finish,leave}){
 const f=state.press28??=empty();
 // Keep the original reading history, achievements and furniture on upgrades.
 const s=f.launch??=opening();
 const dlg=document.createElement('dialog');dlg.id='press28';dlg.setAttribute('aria-label','Редакция Бумажного льва');
 dlg.innerHTML=`<article><header><div><small>28 ДЕКАБРЯ　 /　 ВЫПУСК 01</small><h2>Бумажный Лев</h2></div>
 <span class="stats28"></span><button class="audio28"></button><button class="close28" aria-label="На карту" title="На карту">×</button></header>
 <canvas width="720" height="400" tabindex="0"></canvas>
 <section><strong></strong><p aria-live="polite"></p><nav></nav><footer></footer>
 <div role="alert" hidden>Не удалось сохранить игру. Проверь доступ к хранилищу и другие вкладки.</div></section></article>`;
 document.body.append(dlg);
 const el=q=>dlg.querySelector(q),canvas=el('canvas'),c=canvas.getContext('2d'),nav=el('nav'),foot=el('footer');
 const held=new Set(),h={x:f.x,y:f.y,dir:-1,walk:false},reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let frame,t=0,last=performance.now(),stage='',view={},drag=null,stopped=false,tipOpen=false;
 let target=null,previous=null;
 let carrying=null,busy=false,age=0,focus=null;
 const current=()=>orders[s.wave][s.wave?s.served:s.first];
 const doneOrders=()=>s.wave?s.served:s.first;
 const currentSize=()=>s.posted?sizes[s.wave]:Math.min(2,s.first+Number(['knock','order','reply'].includes(s.phase)));
 const visitLabel=n=>n+' '+(n%10===1&&n!==11?'читатель':n%10>=2&&n%10<=4&&(n<12||n>14)?'читателя':'читателей');
 function status(){
  const titles={reply:'Спасибо!',order:'Книги читателям',intro:'До анонса',setup:'Обустройство',knock:'Первые гости',draft:'Черновик',rush:'Ссылка в канале',closing:'Вечереет',dark:'После закрытия',windows:'Вечер',panorama:'Вечер',letter:'Письмо',free:'Редакция'};
  el('header small').textContent='28 ДЕК  /  '+(stage==='letter'?'Письмо':titles[s.phase]||(s.posted?'После анонса':'Первые гости')).toUpperCase();
  const stats=el('.stats28');
  stats.textContent=s.phase==='setup'?'Готово '+s.prepared+'/3':s.phase==='intro'||stage==='letter'?'paperlion.ru':
    ['dark','windows','letter','panorama'].includes(s.phase)?'paperlion.ru':visitLabel(currentSize());
 }
 const remember=()=>{
  f.x=Math.round(h.x);f.y=h.y;
  status();
  el('[role=alert]').hidden=save()!==false;
 };
 const ring=()=>{if(sound.userWantsMusic)sound.playChime();};
 function audio(){el('.audio28').textContent=sound.userWantsMusic?'Звук вкл.':'Звук выкл.';}
 function say(title,line){
  el('strong').textContent=title;el('p').textContent=line;canvas.setAttribute('aria-label',title+'. '+line);
 }
 function stop(){held.clear();h.walk=false;target=null;drag=null;carrying=null;busy=false;focus=null;}
 function page(id,title,line,handler={}){
  stage=id;dlg.dataset.stage=id;view=handler;age=0;stop();tipOpen=false;
  nav.replaceChildren();foot.replaceChildren();say(title,line);
  canvas.focus({preventScroll:true});dlg.scrollTop=0;el('section').scrollTop=0;remember();
 }
 function btn(name,fn,primary=false,where=nav){
  const b=document.createElement('button');b.type='button';b.textContent=name;
  if(primary)b.className='prime';b.onclick=()=>{if(busy)return;if(tipOpen)toggleTip();fn();};where.append(b);return b;
 }
 function extra(name,fn){return btn(name,fn,false,foot);}
 function link(i=null){
  const a=document.createElement('a');a.target='_blank';a.rel='noopener noreferrer';
  a.href=site+(i==null?'':articles[i][1]);a.textContent=i==null?'paperlion.ru ↗':'Читать на сайте ↗';foot.append(a);
 }
 function toggleTip(){
  if(busy||!view.tip)return;
  if(tipOpen){say(...previous);tipOpen=false;}
  else {previous=[el('strong').textContent,el('p').textContent];say('Лев подсказывает',view.tip);tipOpen=true;held.clear();}
  el('.tip28').textContent=tipOpen?'Понятно':'Подсказка';
 }
 function hints(){
  const b=document.createElement('button');b.textContent='Подсказка';b.className='tip28';b.onclick=toggleTip;foot.append(b);
 }
 function draw(c,time){
  newsroom(c,time,f,h,{age:stage==='arrivals'&&!reduce?age:10,book:carrying,focus,quiet:['closing','decor'].includes(stage),thanks:stage==='reply'});
 }
 function walk(x,y,arrive){
  busy=true;held.clear();target={x,y,arrive};canvas.focus({preventScroll:true});
 }
 function move(dt){
  const manual=Number(held.has('right'))-Number(held.has('left'));
  const dest=target?(target.y===h.y?target.x:360):h.x+manual*90;
  const delta=dest-h.x;
  h.walk=Math.abs(delta)>1;
  if(h.walk){
   h.dir=Math.sign(delta);
   h.x=Math.max(34,Math.min(686,h.x+Math.min(Math.abs(delta),dt*475)*h.dir));
  }
  if(!target||Math.abs(h.x-dest)>1)return;
  if(target.y!==h.y){h.y=target.y;return;}
  const complete=target.arrive;
  target=null;h.walk=false;busy=false;complete();
 }
 function introScene(){
  s.phase='intro';
  const next=()=>{
   if(s.intro<2){s.intro++;introScene();return;}
   h.x=360;h.y=353;s.phase='setup';
   page('portal','По ту сторону ссылки','Смотри, каждая страница сайта — целый зал редакции!',{
    draw:(c,t)=>portal(c,t,f,h,age),tick:()=>{if(age>1.3||reduce)setup();}
   });
  };
  page('intro',...intro[s.intro],{draw:(c,t)=>desk(c,t,2),down:(x,y)=>{if(x>198&&x<525&&y>95&&y<304)next();}});
  btn(s.intro===2?'Войти в экран':'Дальше',next,true);
  if(f.done||f.read.length)extra('Сразу к анонсу',()=>{
   s.first=2;s.prepared=3;f.decor.seat||=1;f.decor.lamp=1;f.decor.shelves=1;draft();
  });
  if(f.done)extra('К письму',()=>letter(false));
 }
 function setup(){
  s.phase='setup';
  const steps=[
   ['Сайт изнутри','Лев: вот она, наша редакция. Пока пустовато. Куда поставим стеллажи с книгами?','К стенам','К окнам'],
   ['Где будут читать?','Аня: вот сюда я бы сама села с книжкой. Какие кресла возьмём?','Вишнёвые','Зелёные'],
   ['Последний штрих','Никита: ну теперь расскажешь про сайт?\nАня: погоди. Мне ещё свет не нравится.','Зажечь торшеры','Повесить гирлянду']
  ];
  const i=s.prepared,[title,line,left,right]=steps[i];
  const arrange=rightSide=>walk(rightSide?502:218,i===1?168:353,()=>{
   if(i===0){f.decor.shelves=1;f.shelfWall=rightSide;}
   if(i===1)f.seatColor=f.decor.seat=rightSide?2:1;
   if(i===2)f.decor[rightSide?'lights':'lamp']=1;
   s.prepared++;ring();
   if(s.prepared===3)knock();else setup();
  });
  page('setup',title,line,{draw,tick:move,down:x=>arrange(x>360)});
  btn(left,()=>arrange(false),true);btn(right,()=>arrange(true));
 }
 function knock(){
  s.phase='knock';
  page('knock','Тук-тук','Аня: это Никита опять обновляет страницу.\nНикита: я вообще-то здесь. А у двери кто-то стоит.',{
   draw,tick:move,down:()=>welcomeGuest()
  });
  function welcomeGuest(){walk(313,353,order);}
  btn('Открыть дверь',welcomeGuest,true);
 }
 function order(){
  s.phase='order';
  const [id,who,request]=current();
  const tip='Нажми «'+rooms[id].name+'» под картинкой или на самой полке. Аня принесёт книгу читателю с жёлтым облачком.';
  page('order',who+' · '+(doneOrders()+1)+' из '+orders[s.wave].length,request+(!s.wave&&!s.first?' Выбери нужную полку.':''),{
   draw,tick:move,tip,
   down:(x,y)=>{
    if(x<222||x>498)return serve((y>195?0:2)+(x>360?1:0));
    const [u,v]=hostPosition(s.wave,doneOrders());
    if(Math.abs(x-u)<66&&Math.abs(y-v+56)<70)return serve(id);
    walk(x,y>195?353:168,()=>{});
   },
   key:key=>{
    if(key==='space')serve(id);
    else if(key==='up'||key==='down')walk(360,key==='up'?168:353,()=>{});
    else if(/^[1-4]$/.test(key))serve(+key-1);
   }
  });
  rooms.forEach(({name},j)=>btn(name,()=>serve(j),j===id&&s.wave===0));
  extra('Обустроить',furnish);hints();
  if(s.attic)extra('Мансарда',loft);
  if(s.posted)extra('Отзывы',responses);
 }
 function serve(j){
  const [id,name]=current();
  if(j!==id){focus=id;say(name,'Спасибо, я за другой книгой. Нужна полка «'+rooms[id].name+'».');return;}
  focus=id;
  const room=rooms[id], [x,y]=hostPosition(s.wave,doneOrders());
  say('Аня идёт за книгой','«'+articles[id][0]+'». Лев придерживает дверь.');
  walk(room.x,room.y,()=>{
   carrying=id;focus=null;
   walk(x+(x<360?48:-48),y,()=>{
    carrying=null;
    if(!f.read.includes(id))f.read.push(id);
    ring();reply();
   });
  });
 }
 function reply(){
  s.phase='reply';
  const [id,name,,line]=current(),last=doneOrders()===orders[s.wave].length-1;
  const next=()=>{
   if(!s.wave){s.first++;if(last)draft();else order();return;}
   s.served++;
   if(last)intermission();else order();
  };
  page('reply',name+'  ♥',line,{draw});
  const label=!last?'Следующий читатель':!s.wave?'Написать анонс':s.wave===1?'Осмотреться':s.wave===2?'Позвать Льва':'Оглянуться вокруг';
  btn(label,next,true);link(id);
 }
 function draft(){
  s.phase='draft';
  page('draft','Аня · Перед публикацией',s.edited?'Лев: кресло прекрасно. Оно уже само хочет, чтобы ты рассказала про сайт.':'Нас нашли двое, хотя мы даже ссылку не давали. Ладно. Расскажем остальным?',{
   draw:(c,t)=>draftArt(c,t,s.edited),down:(x,y)=>{if(x>420&&x<562&&y>296&&y<355)publish();}
  });
  btn('Опубликовать анонс',publish,true);
  btn('Ещё чуть-чуть поправлю',()=>{s.edited=true;furnish();});
 }
 function publish(){
  s.posted=true;s.phase='rush';s.wave=1;s.served=0;
  rush();
 }
 function rush(){
  let last=-1;
  page('rush','Пост опубликован','Аня: ну вот. Тишина.',{
   draw:(c,t)=>street(c,t,reduce?6:age),
   tick:()=>{
    const k=reduce?6:age;
    const n=Math.min(52,Math.max(0,Math.floor((k-1)*23)));
    if(n!==last){el('.stats28').textContent='В очереди · '+n;last=n;}
    if(k>1.35&&!door){door=true;ring();say('Лев, кто там?','Сначала я решил, что это ещё один случайный прохожий…');}
    if(k>3.7&&open.hidden){ring();say('Очередь уже за углом','Лев: Ань, ты помнишь, как боялась, что никто не придёт? Открывай вторую дверь!');open.hidden=false;}
   }
  });
  let door=false;
  const open=btn('Впустить читателей',arrivals,true);open.hidden=true;
 }
 function arrivals(){
  s.phase='arrivals';
  const texts=[
   ['Все по ссылке!','Лев: я успел спросить, кто последний. Теперь я последний. Поможем всем найти книги?'],
   ['Мансарда открыта','Ссылку переслали в книжный клуб. Пока ты раздаёшь книги, Лев освободит места у окон.'],
   ['В редакции битком!','Лев: я беру на себя чай и стопку книг. А тебя кто-то очень просит у лифта.']
  ];
  page('arrivals',...texts[s.wave-1],{draw,tick:()=>{
   const n=reduce?1:Math.min(1,age/3.2);
   const from=sizes[s.wave-1],stats=el('.stats28');
   const label=visitLabel(Math.round(from+(sizes[s.wave]-from)*n));
   if(stats.textContent!==label)stats.textContent=label;
   if(n>=.9&&go.disabled)go.disabled=false;
  }});
  const go=btn('Раздать книги',order,true);go.disabled=true;
 }
 function intermission(){
  s.phase='break';
  const texts=[
   ['Лев, а где все стулья?','Лев: на них сидят. На коробках тоже. И один человек читает стоя в лифте.','Открыть мансарду'],
   ['У нас просят ещё книг','Лев: буду разносить чай и книжки. У меня теперь официально есть работа!','Взять Льва в помощники'],
   ['Аня, посмотри','Лев: утром мы с тобой выбирали, где поставить одно кресло. А теперь посмотри, сколько народу читает.','Послушать читателей']
  ];
  const [title,line,label]=texts[s.wave-1];
  page('break',title,line,{draw});
  btn(label,()=>{
   if(s.wave===3){responses();return;}
   if(s.wave===1){s.attic=true;f.decor.plant=1;}
   else {s.tea=true;s.helper=true;}
   s.wave++;s.served=0;ring();arrivals();
  },true);
  extra('Обустроить',furnish);
 }
 function responses(){
  const ending=s.phase==='break'&&s.wave===3;
  const comments=[
   ['Читательница у окна','Аня, у тебя получилось место, где хочется остаться. Я уже три раза собиралась уходить.'],
   ['Гость с рюкзаком','Я всегда терял посты в канале. А тут открыл одну статью и нашёл ещё пять. Спасибо, что сделала сайт!'],
   ['Девушка с альбомом','Смотришь на картинку, читаешь, что ты про неё написала, и хочется посмотреть ещё раз.'],
   ['Мальчик в полосатом шарфе','Аня, а это теперь каждый день будет открыто?']
  ];
  let j=0;
  function show(){
   page('reviews','♥  '+comments[j][0],comments[j][1],{draw});
   btn(j===comments.length-1?(ending?'Да. И завтра тоже.':'Вернуться'):'Ещё голос из зала',()=>{
    if(++j<comments.length)show();else if(ending)closing();else resume();
   },true);
   if(j<comments.length-1)extra(ending?'К вечеру':'Вернуться',ending?closing:resume);
  }
  show();
 }
 function furnish(){
  page('decor','Обустроить редакцию','Нажми на предмет, чтобы поставить его или убрать. Изменения сохранятся.',{
   draw:(c,t)=>house(c,t,f,3)
  });
  for(const [id,title] of furnishings){
   const visible=f.decor[id];
   btn((visible?'✓ ':'+ ')+title,()=>{
    f.decor[id]=visible?0:id==='seat'?(f.seatColor||1):1;furnish();
   }).setAttribute('aria-pressed',String(!!visible));
  }
  if(f.decor.shelves)extra(f.shelfWall?'Стеллажи к креслам':'Стеллажи к окнам',()=>{f.shelfWall=!f.shelfWall;furnish();});
  if(f.decor.seat)extra('Сменить обивку',()=>{f.seatColor=f.decor.seat=f.decor.seat===1?2:1;furnish();});
  btn(s.phase==='draft'?'К черновику':'Готово',resume,true);
 }
 function closing(){
  s.phase='closing';
  page('closing','Тихо-то как','Аня: почему так тихо? Уже минут десять никто ни на что не нажимает.\nЛев: Ань. Они читают.',{draw});
  btn('Выглянуть в окно',()=>{s.phase='windows';windows();},true);
 }
 function windows(index=-1){
  const [title,line]=index<0?['Вечер · По ту сторону экрана','За каждой открытой страницей кто-то сидит. Загляни в три окна напротив.']:scenes[index];
  page('windows',title,line,{draw:(c,t)=>evening(c,t,s.windows),down:(x,y)=>{
   const i=panes.findIndex(([u,v])=>Math.abs(u-x)<96&&Math.abs(v-y)<73);if(i>=0)look(i);
  }});
  function look(i){
   if(!s.windows.includes(i)){s.windows.push(i);ring();}
   windows(i);
  }
  if(s.windows.length===3)btn('Увидеть весь город',()=>panorama(false),true);
  panes.forEach((_,i)=>btn((s.windows.includes(i)?'✓ ':'')+'Окно '+(i+1),()=>look(i)));
 }
 function panorama(replay=false){
  if(!replay)s.phase='panorama';
  page('panorama','По ту сторону экрана','Лев: а помнишь, ты думала, что это Никита всё время обновляет страницу?',{
   draw:(c,t)=>{const a=reduce?1:Math.min(1,age/3.8);evening(c,t,[0,1,2],a*a*(3-2*a));}
  });
  btn('Записка от Никиты',()=>letter(!replay),true);if(replay)extra('В редакцию',resume);
 }
 function letter(complete){
  if(complete){
   s.phase='free';
   if(!f.done){f.done=true;finish();}
  }
  page('letter','★ 28 декабря · К нам кто-то пришёл',note,{draw:(c,t)=>evening(c,t,[0,1,2],1)});
  btn(complete||s.phase==='free'?'В редакцию':'К началу',resume,true);btn('На карту',exit);link();
 }
 function free(){
  page('free','Редакция открыта','Можно послушать читателей, изменить интерьер или выбрать полку и открыть статью на сайте Ани.',{
   draw,tick:move,down:(x,y)=>{
    if(Math.abs(x-360)<52&&y<45)return loft();
    if(x<222||x>498)return shelf((y>195?0:2)+(x>360?1:0));
    walk(x,y>195?353:168,()=>{});
   },key:k=>{
    if(k==='up'||k==='down')walk(360,k==='up'?168:353,()=>{});
    if(k==='space')shelf((h.y===353?0:2)+(h.x>360?1:0));
   }
  });
  btn('Отзывы',responses,true);btn('Обустроить',furnish);btn('Мансарда',loft);btn('Мастерская',studio);
  extra('Вечерние окна',()=>panorama(true));extra('Письмо',()=>letter(false));extra('Повторить анонс',()=>{s.first=2;s.posted=false;s.wave=0;s.served=0;s.windows=[];s.helper=s.tea=s.attic=false;draft();});link();
 }
 function shelf(i){
  const r=rooms[i];
  walk(r.x,r.y,()=>{
   page('shelf',articles[i][0],'Лев: я подержу закладку, пока ты читаешь.',{draw});
   btn('В редакцию',resume,true);link(i);
  });
 }
 function loft(){
  page('attic','Мансарда · Книги года','Читатель: я уже всё прочитал. А когда следующая статья?\nЛев: там тридцать четыре книги! Когда вы успели?',{draw:(c,t)=>attic(c,t,f)});
  btn('В редакцию',resume,true);link(4);
  btn(f.studio?'К художникам':'Открыть мастерскую',studio);
 }
 function studio(){
  f.studio=true;
  const line=f.feature===3?'На стене теперь афиша парка. В кабинках колеса у каждого своя история.':'На стене теперь пейзаж. Лев попросил оставить для него место у окна.';
  page('studio','Мастерская · Художники',f.feature!=null?line:'Собери выставку для следующего гостя. Выбери афишу, а потом загляни в статью Ани.',{draw:(c,t)=>attic(c,t,f,true)});
  btn('Парк',()=>{f.feature=3;studio();},f.feature===3);
  btn('Пейзаж',()=>{f.feature=5;studio();},f.feature===5);
  extra('В редакцию',resume);extra('Мансарда',loft);if(f.feature!=null)link(f.feature);
 }

 function resume(){
  const phases={intro:introScene,setup,knock,order,reply,draft,rush,arrivals,break:intermission,closing,windows,panorama,free};
  (phases[s.phase]||introScene)();
 }
 function back(){
  if(tipOpen){toggleTip();return;}
  if(['attic','studio','decor','shelf','reviews'].includes(stage)||stage==='panorama'&&s.phase==='free')resume();
  else exit();
 }
 function point(e){
  const b=canvas.getBoundingClientRect();return [(e.clientX-b.left)*720/b.width,(e.clientY-b.top)*400/b.height];
 }
 canvas.onpointerdown=e=>{
  if(busy||!e.isPrimary||e.button!==0)return;
  if(tipOpen)toggleTip();canvas.focus({preventScroll:true});
  drag=e.pointerId;canvas.setPointerCapture(drag);view.down?.(...point(e));
 };
 canvas.onpointermove=e=>{if(drag===e.pointerId)view.move?.(...point(e));};
 canvas.onpointerup=canvas.onlostpointercapture=canvas.onpointercancel=()=>{drag=null;};
 dlg.onkeydown=e=>{
  e.stopPropagation();
  if(e.ctrlKey||e.altKey||e.metaKey)return;
  if(e.code==='Escape'){e.preventDefault();if(!e.repeat)back();return;}
  if(busy){e.preventDefault();return;}
  if(e.code==='KeyH'&&!e.repeat){toggleTip();return;}
  if(e.target.closest('button,a')&&keys[e.code]==='space')return;
  const k=keys[e.code]||(/^(Digit|Numpad)[1-4]$/.test(e.code)?e.code.slice(-1):'');
  if(!k)return;
  e.preventDefault();if(e.repeat)return;
  if(tipOpen){toggleTip();if(k==='space')return;}
  held.add(k);
  if(k==='space'&&!view.key)nav.querySelector('.prime:not([hidden])')?.click();
  else view.key?.(k);
 };
 dlg.onkeyup=e=>held.delete(keys[e.code]);
 dlg.oncancel=e=>{e.preventDefault();back();};
 function exit(){
  if(stopped)return;
  stopped=true;cancelAnimationFrame(frame);window.removeEventListener('blur',stop);
  stop();remember();dlg.close();dlg.remove();leave();
 }
 function render(now){
  if(stopped)return;
  const dt=document.hidden?0:Math.min(.06,(now-last)/1000);last=now;t+=dt;
  if(!tipOpen){age+=dt;view.tick?.(dt);}
  c.save();view.draw(c,reduce?0:t);c.restore();
  frame=requestAnimationFrame(render);
 }
 window.addEventListener('blur',stop);
 el('.audio28').onclick=()=>{sound.toggleMusic();audio();canvas.focus({preventScroll:true});};
 el('.close28').onclick=exit;
 dlg.showModal();audio();
 resume();
 frame=requestAnimationFrame(render);
}
