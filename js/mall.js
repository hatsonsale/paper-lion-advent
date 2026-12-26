import {people,floors,pos,label,colors,ink,snow,gold,mint,red,mall,tree,parcel,shopper,globe} from './mallArt.js?v=94';
import {games,queueArt,wrapping,shelf,scents,gear,swatches,toy} from './giftGames.js?v=94';
import {drawAnyaSprite,drawPaperLionSprite} from './sprites.js?v=57';
import {brush,clamp} from './detourArt.js?v=66';
import {playChip} from './chip.js?v=63';

const opening=[
 ['Бумажный лев','Ну что, сколько подарков осталось купить?'],
 ['Аня','Все. А магазины ещё открыты?'],
 ['Бумажный лев','Пока да. Я составил список. Большинство ответило «мне ничего не надо».'],
 ['Никита · сообщение','Если что, сертификат тоже подарок. И пакет. Смотря какой пакет.']
];
const ending=[
 ['Лев','Лев, Марта, мама, подруги, Сильва, Гася… Аня?'],
 ['Аня','Что Аня?'],
 ['Лев','Ане-то что купили?'],
 ['Аня','Мне ничего не надо.'],
 ['Лев','Господи, да что ж вы все такие. Держи. Я взял, пока ты стояла на кассе.']
];
const ads=['Покупатели, сохраняйте спокойствие. Мандаринов хватит всем.','Водитель А020, прекратите дрифтовать на парковке.','В отделе текстиля женщина просто прилегла. Всё в порядке.','Дед Мороз на техническом перерыве до конца бороды.','Гражданин с трезубцем, ваш набор карандашей на стойке информации.','На эскалаторе держите Льва на руках.'];
const gifts=['День без уведомлений','Ещё одна суббота','Бесконечная книжная полка','Всегда без очереди','Домик у моря'];
const money=v=>v.toLocaleString('ru-RU')+' ₽';
const song=[115,60,'disco','E.H.J..M L.J.H.E. F..J.H.E C.D.E... H.J.M..Q M.L.J.H. F.H.J..E D.E.A---','A..A.H.. F..F.H.. D..D.F.. H..H.H.. A..A.H.. F..F.H.. D..D.F.. H..H.A..','..H...M. ..J...H. ..F...H. ..E...D. ..H...M. ..J...H. ..F...H. ..E...A.'];
const shuffle=values=>{
 const a=values.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;
};
export function shopping({state,save,sound,finish,leave}){
 const f=state.mall26??={intro:0,floor:1,x:568,bought:{},wraps:[],patience:100,minutes:240,cash:35000,stored:0,cart:false,done:false};
 const dlg=document.createElement('dialog');dlg.id='mall26';dlg.setAttribute('aria-label','ТЦ Ещё пять минут');
 dlg.innerHTML='<header><b>26 ДЕК · ЕЩЁ 5 МИНУТ</b><button class="audio"></button><button class="exit" aria-label="На карту">✕</button></header><aside></aside><canvas width="640" height="360" tabindex="0" aria-label="Торговый центр"></canvas><section><strong></strong><p aria-live="polite"></p><nav></nav><footer></footer></section>';
 document.body.append(dlg);
 const el=q=>dlg.querySelector(q),canvas=el('canvas'),c=canvas.getContext('2d'),nav=el('nav'),foot=el('footer');
 const hero={x:f.x,y:263,frame:0,dir:1},g={hero,focus:2,cam:0,target:null},held=new Set(),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let frame,t=0,last=performance.now(),muted=!sound.userWantsMusic,record=null,ann=0,drag=null;
 const count=()=>Object.keys(f.bought).length;
 const free=()=>f.cash-people.reduce((v,p,i)=>v+(f.bought[i]?0:p[3]),0);
 clearTimeout(sound.resumeTimer);sound.stopMusic(true);sound.ensureContext();
 function audio(){
  record?.pause();record=null;el('.audio').textContent=muted?'Звук выкл.':'Звук вкл.';
  if(!muted)record=playChip(sound.ctx,song,audio);
 }
 function note(n=72){if(!muted)sound.playPianoNote(440*2**((n-69)/12),.4,.054);}
 function status(){
  g.bags=count()-f.stored;
  const time=f.minutes>0?'До закрытия '+Math.floor(f.minutes/60)+':'+String(f.minutes%60).padStart(2,'0'):'После закрытия';
  el('aside').textContent='Подарки '+count()+'/8   ·   '+money(f.cash)+'   ·   Терпение '+f.patience+'%   ·   '+time;
 }
 function saveHere(){f.x=Math.round(hero.x);status();save();}
 function say(title,desc){el('strong').textContent=title;el('p').textContent=desc;}
 function stop(){g.target=null;hero.frame=0;held.clear();}
 function page(mode,title,desc){
  stop();drag=null;g.mode=mode;g.since=t;dlg.dataset.stage=mode;nav.replaceChildren();foot.replaceChildren();
  say(title,desc);canvas.focus({preventScroll:true});dlg.scrollTop=0;saveHere();
 }
 function button(text,fn,primary=false,where=nav){
  const b=document.createElement('button');b.textContent=text;if(primary)b.className='main';b.onclick=fn;where.append(b);return b;
 }
 function aux(text,fn){return button(text,fn,false,foot);}
 function back(){aux('В ТЦ',hall);}
 function intro(){
  page('intro',...opening[f.intro]);button(f.intro<3?'Дальше':'Открыть список',()=>{f.intro++;if(f.intro===4)phone();else intro();},true);
 }
 function phone(){
  page('phone','Список Ани · '+count()+' / 8','Выбери получателя, чтобы прочитать сообщение и найти магазин. На покупки осталось '+money(f.cash)+'.');
  people.forEach(([who],i)=>button((f.bought[i]?'✓ ':'')+who,()=>contact(i)));
  if(count()===8)button('К упаковке',()=>route(1,3),true);
  aux('Карта этажей',directory);back();
 }
 function contact(i){
  const [who,shop,floor,price,text,,response]=people[i],b=f.bought[i];
  page('contact',who,b?'Куплено · '+b.name+' · '+money(b.cost)+'\n'+(b.tag?'Бирка: '+b.tag+'\n':'')+'«'+response+'»':text+'\nЛев: заглянем в «'+shop+'»? Этаж '+floor+', '+money(price)+'.');
  button(b?'Посмотреть подарок':'Идти в магазин',()=>b?preview(i):route(floor,floors[floor-1].indexOf(i)),true);
  if(b)button('Сыграть ещё',()=>start(i));aux('Список',phone);back();
 }
 function directory(){
  page('map','Карта торгового центра','Нажми на магазин. Аня сама дойдёт до лифта и найдёт нужную витрину.');
  floors.forEach((items,j)=>items.forEach((id,k)=>button((j+1)+' · '+label(id),()=>route(j+1,k))));
  aux('Телефон',phone);back();
 }
 function hall(){
  if(!f.patience){rest('Лавочка');return;}
  page('mall','Этаж '+f.floor+' · Пакеты '+g.bags+(f.cart?' · Тележка':''),count()===8?'Пора упаковать покупки. Стойка рядом с ёлкой на первом этаже.':'Нажми на витрину или иди стрелками. У входа — пробел. Телефон подскажет, где искать подарок.');
  ann=t+9;
  button(count()===8?'К упаковке':'Телефон · список',count()===8?()=>route(1,3):phone,true);
  button('Карта',directory);button('Лифт',()=>walk(6));
  button(f.cart?'Вернуть тележку':'Взять тележку',()=>{f.cart=!f.cart;hall();});
  if(count()===8)aux('Список',phone);
  aux('Сесть на лавочку',()=>rest('Лавочка'));aux('Хранение',()=>route(1,5));
  if(f.done)aux('Мой сертификат',certificate);
 }
 function route(floor,j){hall();if(g.mode!=='mall')return;if(floor===f.floor)walk(j);else walk(6,{floor,j});}
 function walk(j,via){
  held.clear();canvas.focus({preventScroll:true});g.target={j,x:pos[j],y:214,via};
  say('Идём · '+(j===6?'Лифт':label(floors[f.floor-1][j])),via?'Сначала на '+via.floor+' этаж.':'Лев: я за тобой. И за пакетами.');
 }
 function lift(floor,j){
  f.minutes=Math.max(0,f.minutes-2);f.floor=floor;hero.x=pos[6];hero.y=221;
  hall();note();if(j!=null)walk(j);
 }
 function move(dt){
  const key=(a,b)=>Number(held.has(a)||held.has(b));
  let dx=key('ArrowRight','KeyD')-key('ArrowLeft','KeyA'),dy=key('ArrowDown','KeyS')-key('ArrowUp','KeyW');
  const target=g.target;if(target){dx=target.x-hero.x;dy=target.y-hero.y;}
  const d=Math.hypot(dx,dy),delta=dt*(f.cart?465:315-14*g.bags);
  if(target&&d<=delta+1){
   hero.x=target.x;hero.y=target.y;stop();
   if(target.via)lift(target.via.floor,target.via.j);else if(target.j>=0)visit(target.j);return;
  }
  if(d){hero.x=clamp(hero.x+delta*dx/d,26,1530);hero.y=clamp(hero.y+delta*dy/d,205,340);hero.frame=Math.floor(t*10)%4;if(dx)hero.dir=Math.sign(dx);}
  else hero.frame=0;
  g.focus=pos.findIndex(x=>Math.abs(hero.x-x)<96);
  if(t>ann&&!target){say('Объявление',ads[Math.floor(t/9)%ads.length]);ann=t+9;}
 }
 function visit(j){
  if(j===6){
   page('lift','Лифт и эскалаторы','Где продолжим поиски?');
   for(let i=1;i<=3;i++)button(i+' этаж',()=>lift(i),f.floor!==i);
   if(f.floor<3)button('Эскалатор ↑',()=>escalate(1));
   if(f.floor>1)button('Эскалатор ↓',()=>escalate(-1));back();return;
  }
  const id=floors[f.floor-1][j];
  if(typeof id==='number'){
   if(f.pending?.i===id)return checkout();
   if(f.bought[id])return contact(id);
   page('shop',people[id][1]+' · '+people[id][0],people[id][4]);
   button('Выбрать подарок',()=>start(id),true);back();
  }else if(id==='Хранение'){
   page('locker','Камера хранения','Уже в ячейке '+f.stored+' пакетов. К упаковке их принесут сами.');
   button('Оставить пакеты',()=>{f.stored=count();hall();},true);back();
  }else if(id==='Упаковка'||id==='Ёлка'){
   if(count()<8){page('tree','Ёлка · первый этаж','До упаковки осталось подарков — '+(8-count)+'.');button('Телефон',phone,true);back();}
   else packing();
  }else rest(id);
 }
 function escalate(d){page('escalate','Эскалатор','Лев: лапки я убрал.');g.escalator=d;}
 function rest(place){
  const lines={'Лавочка':'Аня: всё. Я здесь живу теперь.','Массаж':'У кресла три режима. Спина, ноги и вежливый отказ консультанту.','Фудкорт':'Последнее свободное место было за столиком с Нептуном. Он уже купил карандаши.','Кофейня':'Бариста узнал Льва и сделал ему какао в напёрстке.','Винил':'Здесь можно послушать пластинку без новогодних колокольчиков.','Аркады':'Никита пытается побить твой рекорд на трассе в Нижнем.'};
  page('rest',place,lines[place]);
  button('Передохнуть · 5 минут',()=>{f.patience=Math.min(100,f.patience+40);f.minutes=Math.max(0,f.minutes-5);hall();},true);
  if(f.patience)back();
 }
 function start(i){
  if(f.pending&&f.pending.i!==i&&!f.bought[i]){page('pending','Остался товар у кассы',f.pending.name+' · '+people[f.pending.i][0]);button('К кассе',checkout,true);button('Вернуть на полку',()=>{f.pending=null;start(i);});back();return;}
  g.i=i;g.replay=!!f.bought[i];
  g.m={paint:0,rim:2,bolts:[],sky:0,parts:[],shake:0,found:[],items:shuffle(Array.from({length:12},(_,k)=>k)),drops:[],name:'',stick:0,ride:0,look:[0,0,0],round:0,bounce:0,pull:0,x:100,depth:0,caught:-1,reach:105};
  game();
 }
 function game(){
  const {m,i}=g;
  page('game',people[i][0]+' · '+people[i][1],people[i][4]);
  const choose=(v,fn,on)=>button(v,fn).setAttribute('aria-pressed',String(on));
  if(i===0){
   if(m.test){
    say('Тест на рампе','Нажми «Прыжок», когда доска в зелёной зоне справа.');
    button('Прыжок',()=>{if(m.hit)return;if(m.x>=464&&m.x<=580){m.hit=true;m.flight=t;note(83);}else say('Ещё круг','Лев: доска пока уехала без нас. Жди зелёную полоску.');},true);
   }else{
    say('Скейт Льва','Выбери цвета и закрути четыре болта прямо на доске или по номерам.');
    button('Дека · '+swatches[m.paint],()=>{m.paint=(m.paint+1)%6;game();});
    button('Колёса · '+swatches[m.rim],()=>{m.rim=(m.rim+1)%6;game();});
    button('Наклейка · '+['Лев','Молния','Урал'][m.stick],()=>{m.stick=(m.stick+1)%3;game();});
    for(let n=0;n<4;n++)choose('Болт '+(n+1),()=>bolt(n),m.bolts.includes(n));
    if(m.bolts.length===4)button('На рампу',()=>{m.test=true;m.x=40;m.jump=0;game();},true);
   }
  }else if(i===1){
   say('Королевство заката и рассвета','Собери шар из трёх или больше деталей. Проведи по шару, чтобы пошёл снег.');
   ['Замок','Ёлки','Единорог','Принцесса','Звёзды'].forEach((v,n)=>choose(v,()=>{m.parts=m.parts.includes(n)?m.parts.filter(k=>k!==n):[...m.parts,n];game();},m.parts.includes(n)));
   button('Небо · '+['Сумерки','Закат','Север'][m.sky],()=>{m.sky=(m.sky+1)%3;game();});
   if(m.parts.length>=3)button('Встряхнуть',shake,true);
  }else if(i===2){
   say('Мама · найдено '+m.found.length+'/3','«Заварю чай, укроюсь чем-нибудь и почитаю при свечах». Найди три нужные вещи.');
   m.items.forEach((v,n)=>choose(shelf[v],()=>search(n),m.found.includes(v)));
  }else if(i===3){
   say('Парфюмер · '+m.drops.length+'/4','Нужны 4 капли. Две цитрусовых, одна древесная и одна ванили.');
   scents.forEach((v,n)=>button(v,()=>{if(m.drops.length<4){m.drops.push(n);note(60+n);game();}}));
   button('Очистить флакон',()=>{m.drops=[];game();});
   const input=document.createElement('input');input.placeholder='Название аромата';input.value=m.name;input.maxLength=21;input.oninput=()=>{m.name=input.value;};foot.append(input);
   if(m.drops.length===4)button('Смешать',()=>{
    const citrus=m.drops.filter(v=>[0,5].includes(v)).length;
    if(citrus===2&&m.drops.includes(2)&&m.drops.some(v=>[1,6].includes(v)))ready(m.name.trim()||'Eau de Décembre');
    else say('Лев','Пахнет мебельным магазином. Попробуй бергамот, мандарин, кедр и ваниль.');
   },true);
  }else if(i===4){
   say('Книжный · «Она вроде была синяя»','Подружка: на обложке точно были луна и кит. Найди книгу на витрине.');
   m.items.forEach((_,n)=>button(n+1,()=>search(n)));
   button('Спросить продавца',()=>say('Продавец','«Глубина». Всё время переставляем, извините.'));
  }else if(i===5){
   say('Стилист','Подружка: хочу тёплое пальто или пуховик, зимние ботинки и красный акцент.');
   gear.forEach((row,n)=>button(row[m.look[n]]+' ↻',()=>{m.look[n]=(m.look[n]+1)%3;game();}));
   button('Примерить',()=>{if(m.look[0]&&m.look[1]===1&&m.look[2]===1)ready(m.look[0]===1?'Пуховик и шарф':'Шуба и шарф');else say('Лев',!m.look[0]?'Дождевик тонковат.':m.look[1]!==1?'В этой обуви до первого сугроба.':'Шарф забыли!');},true);
  }else if(i===6){
   say('Сильва · испытание '+(m.round+1)+'/3',['Нажми на жёлтую пищалку.','Теперь беги в мятный тоннель.','Шесть раз потяни канат. Сильва не сдаётся!'][m.round]);
   ['Пищалка','Тоннель','Тянуть канат'].forEach((s,n)=>button(s,()=>dog(n),n===m.round));
  }else{
   say('Хватайка','Мяч лежит внизу, кость повыше. Выбери глубину и нажми «Опустить» над игрушкой. Можно прицелиться касанием или стрелками.');
   for(const [text,reach] of [['Верх · кость',41],['Низ · мяч',105]]){
    const b=button(text,()=>{if(m.drop==null){m.reach=reach;for(const btn of nav.querySelectorAll('[data-reach]'))btn.setAttribute('aria-pressed',String(+btn.dataset.reach===reach));}});
    b.dataset.reach=reach;b.setAttribute('aria-pressed',String(m.reach===reach));
   }
   button('Опустить клешню',drop,true);const slow=button('Медленнее',()=>{m.slow=!m.slow;slow.setAttribute('aria-pressed',String(m.slow));});
  }
  back();
 }
 function bolt(n){if(!g.m.bolts.includes(n)){g.m.bolts.push(n);note(62+n*2);game();}}
 function shake(){if(g.m.parts.length<3||g.m.shaken)return;g.m.shake=1;g.m.shaken=true;note(80);}
 function search(n){
  const {m,i}=g,k=m.items[n];if(k==null)return;
  if(i===4){
   if(k===8)ready('«Глубина»');
   else say('Продавец',[1,4].includes(k)?'Цвет правильный. Нужны и кит, и луна.':'На всякий случай напомню — она синяя.');
  }else if([0,2,4].includes(k)){
   if(!m.found.includes(k)){m.found.push(k);note(65+m.found.length);if(m.found.length===3)ready('Плед, чайник и свеча');else game();}
  }else say('Мама','Ты цены-то видела? Лучше что-нибудь для чая, тепла и света.');
 }
 function dog(n){
  const m=g.m;if(n!==m.round)return;
  if(n<2&&m.moving)return;
  m.bounce=1;note(68+4*n);
  if(n<2){
   m.moving=true;m.started=t;
   el('p').textContent=n===0?'Пи-и-ип! Сильва уносится в тоннель.':'Лев: неужели она пройдёт мимо каната?';
   return;
  }
  if(++m.pull===6){
   page('testdog','Сильва сделала выбор','Сотрудник принёс коробку, чтобы сложить игрушки. Сильва уже внутри.');
   button('Забрать коробку с канатом',()=>ready('Канат и коробка'),true);
  }
 }
 function drop(){if(g.m.drop==null){g.m.drop=t;note(56);}}
 function animateGame(dt){
  const m=g.m;
  if(g.i===0&&m.test){
   if(!m.hit)m.x=320-274*Math.cos((t-g.since)*(reduced?1:1.75));
   else{m.jump=77*Math.sin(Math.min(1,t-m.flight)*Math.PI);if(t-m.flight>1)ready('Скейт «Лев»');}
  }
  if(g.i===1&&m.shaken){m.shake=Math.max(0,m.shake-dt*.72);if(!m.shake)ready('Шар Марты');}
  if(g.i===6){
   m.bounce=Math.max(0,m.bounce-dt*3);
   if(m.moving){
    m.ride=Math.min(1,(t-m.started)*1.5);
    if(m.ride>=1){m.ride=0;m.moving=false;m.round++;game();}
   }
  }
  if(g.i===7){
   if(m.drop==null){if(!m.manual)m.x=310+202*Math.sin((t-g.since)*((m.slow||reduced)?.75:1.69));}
   else{
    const p=(t-m.drop)/1.4;m.depth=m.reach*Math.sin(Math.min(1,p)*Math.PI);
    const n=Math.round((m.x-120)/130);
    if(p>=.5&&m.reach===([105,41,41,105][n])&&Math.abs(m.x-120-n*130)<41)m.caught=n;
    if(p>=1){
     if(m.caught===0||m.caught===2){m.depth=0;ready(toy(m.caught)+' для Гаси');}
     else{say('Ещё попытка',m.caught===1?'Никита: я этот носок две недели ищу.':m.caught===3?'Лев: поставь меня обратно!':'Почти! Включи медленный режим.');m.drop=null;m.caught=-1;m.manual=false;}
    }
   }
  }
 }
 function ready(name){
  const {m,i}=g;
  const item={i,name,cost:people[i][3],model:JSON.parse(JSON.stringify(m))};
  if(g.replay){
   page('view','Повтор · '+name,'Деньги второй раз не списываются. Можно заменить прежний вариант подарка.');
   button('Заменить',()=>{Object.assign(f.bought[i],{name,model:item.model});hall();},true);back();
  }else{f.pending=item;checkout();}
 }
 function preview(i){
  g.i=i;g.m=f.bought[i].model;
  page('view',people[i][0]+' · '+f.bought[i].name,people[i][5]);button('К списку',phone,true);back();
 }
 function checkout(){
  const item=f.pending;
  g.i=item.i;g.m=item.model;
  page('checkout',item.name+' · '+money(item.cost),'У какой кассы встать? Смотри, кто впереди. Свободно сверх списка — '+money(free())+'.');
  g.lines=shuffle([{name:'Возврат с чеком',left:1,pace:4.7},{name:'Только открытки',left:3,pace:.85},{name:'Ищут карту',left:2,pace:1.75}]);
  g.event=false;g.lane=-1;g.wait=0;g.elapsed=0;g.switches=0;
  g.lines.forEach((v,j)=>button('Касса '+(j+1),()=>{
   if(g.lane===j)return;
   if(g.lane>=0){g.lines[g.lane].left=0;g.switches++;say('Лев','Стоило нам уйти, как очередь сразу закончилась.');}
   else say('Очередь · касса '+(j+1),['«Я только спросить». За женщиной подтянулось ещё три человека.','Перед нами оплачивают мелочью. Лев помогает считать.','Кассир: «Карта магазина есть? А приложение? А желание жить?»'][g.i%3]);
   g.wait=0;g.lane=j;[...nav.children].forEach((el,k)=>el.setAttribute('aria-pressed',String(j===k)));
  }));
  const skip=f.wish===gifts[3]?0:750;
  button(skip?'Экспресс +750 ₽':'Без очереди',()=>pay(skip)).disabled=free()<skip;
  back();
 }
 function pay(extra){
  if(g.mode!=='checkout'||extra>free())return;
  const b=f.pending,cost=b.cost+extra;
  const wait=extra?2:Math.round(4+g.elapsed*1.6);
  f.minutes=Math.max(0,f.minutes-wait-8);
  const penalty=extra?3:Math.min(33,8+Math.round(g.elapsed*1.7)+g.switches*4);
  f.patience=Math.max(0,f.patience-penalty);
  f.cash-=cost;f.bought[b.i]={...b,cost};f.pending=null;
  note(84);page('paid','Чек №'+count()+' · '+money(cost),people[b.i][0]+' · '+b.name+'\nТерпение −'+penalty+'%. '+(f.minutes===0?'Лев договорился с охраной. Можно спокойно закончить покупки.':ads[b.i%ads.length]));
  button(!f.patience?'На лавочку':count()===8?'Упаковать подарки':'К списку',()=>{if(!f.patience)hall();else if(count()===8)route(1,3);else phone();},true);back();
 }
 function tickQueue(dt){
  if(g.lane<0)return;
  const q=g.lines[g.lane];g.wait+=dt;g.elapsed+=dt;
  if(g.elapsed>=1.2&&[2,4,6].includes(g.i)&&!g.event){
   g.event=true;
   const event=[
    ['Мужчина с миксером','Я только спросить, можно перед вами?','Пропустить','Мягко отказать'],
    ['Бонусная карта','Назовите номер телефона, пять любимых книг и девичью фамилию вашей первой учительницы.','У меня есть время','Нет, спасибо'],
    ['Чужая тележка','Из тележки торчит очень знакомый хвост.','Забрать Сильву','Позвать Льва']
   ][g.i/2-1];
   page('incident',event[0],event[1]);
   for(let j=0;j<2;j++)button(event[2+j],()=>{
    if(!j){f.minutes=Math.max(0,f.minutes-8);f.patience=Math.min(100,f.patience+4);}
    else g.switches++;
    page('checkout',q.name,!j?'Стало спокойнее. Ушло ещё восемь минут.':'Кассир уже пробивает покупки.');
    aux('В ТЦ',hall);
   });
   return;
  }
  if(g.wait>q.pace){g.wait=0;q.left--;note(63);}
  if(q.left<=0)pay(0);
 }
 function packing(){
  f.stored=count();
  if(f.wraps.length===8){if(f.done)certificate();else finale();return;}
  page('wrapList','Упаковщик отошёл. Будет в январе.','Упаковано '+f.wraps.length+'/8. Выбери, чей подарок завернуть. Можно повторить оформление предыдущей коробки.');
  people.forEach(([who],i)=>{if(!f.wraps.some(p=>p.i===i))button(who,()=>{g.i=i;g.cut=0;g.wrap={i,paper:i%6,band:gold,phase:0};wrap();});});
  back();
 }
 function wrap(){
  const p=g.wrap;
  page('wrap',people[g.i][0]+' · '+f.bought[g.i].name,['Выбери бумагу.','Проведи вниз по пунктиру или возьми ножницы.','Загни края, заклей скотчем и выбери ленту.','Подпиши открытку. Можно оставить подпись Льва.'][p.phase]);
  if(p.phase===0){
   swatches.forEach((v,i)=>button(v,()=>{p.paper=i;wrap();}).setAttribute('aria-pressed',String(i===p.paper)));
   button('К раскрою',()=>{p.phase=1;wrap();},true);
   if(f.wraps.length)button('Как прошлую',()=>{const prev=f.wraps.at(-1);p.band=prev.band;p.paper=prev.paper;p.phase=3;wrap();});
  }else if(p.phase===1){
   button('Отрезать',()=>{g.cut=1;p.phase=2;note();wrap();},true);
  }else if(p.phase===2){
   if(!p.fold)button('Загнуть края',()=>{p.fold=true;note(57);wrap();},true);
   else if(!p.tape)button('Приклеить скотч',()=>{p.tape=true;note(65);wrap();},true);
   else [gold,mint,snow].forEach((col,j)=>button(['Золотой бант','Мятный бант','Белый бант'][j],()=>{p.band=col;p.phase=3;wrap();}));
  }else{
   const tag=document.createElement('input');tag.placeholder='С Новым годом!';tag.maxLength=55;tag.setAttribute('aria-label','Подпись открытки');nav.append(tag);
   button('Под ёлку',()=>{
    if(f.wraps.some(v=>v.i===p.i))return;
    f.bought[p.i].tag=tag.value.trim()||'С Новым годом!';
    f.wraps.push({...p});f.minutes=Math.max(0,f.minutes-4);note(78);
    if(f.wraps.length===8){g.step=0;finale();}else packing();
   },true);
  }
  aux('К подаркам',packing);
 }
 function finale(){
  g.step??=0;
  page('final',...ending[g.step]);button(g.step===4?'Открыть коробочку':'Дальше',()=>{if(g.step<4){g.step++;finale();}else wish();},true);
 }
 function wish(){
  page('wish','Сертификат на одно желание','Теперь твоя очередь. Можно выбрать из списка или написать своё желание. Оно останется в альбоме на этом устройстве.');
  gifts.forEach(v=>button(v,()=>pick(v)));
  const input=document.createElement('input');input.placeholder='А я хочу…';input.maxLength=90;input.setAttribute('aria-label','Своё желание');foot.append(input);
  aux('Загадать',()=>{if(input.value.trim())pick(input.value.trim());else input.focus();});
 }
 function pick(v){
  g.wish=v;page('confirm','Для Ани','«'+v+'»');
  button('Получить сертификат',()=>{f.wish=v;if(!f.done){f.done=true;finish();}certificate();},true);
  button('Выбрать другое',wish);
 }
 function certificate(){
  page('certificate','★ Мне ничего не надо','Сертификат Ани · «'+f.wish+'»\nЛев: на всякий случай я чек не взял. Возврату не подлежит.');
  button('На карту',exit,true);button('Посмотреть подарки',phone);button('Гулять по ТЦ',hall);
 }
 function paint(){
  g.cam=clamp(hero.x-320,0,920);const motion=reduced?0:t;
  const {r,txt,disk}=brush(c);
  if(['game','view','testdog'].includes(g.mode)){games(c,motion,g);return;}
  if(g.mode==='checkout'||g.mode==='incident'){queueArt(c,motion,g);return;}
  if(g.mode==='wrap'){wrapping(c,motion,g,f);return;}
  if(['final','wish','confirm','certificate'].includes(g.mode)){
   r('#1a1933',0,0,640,360);
   for(let j=0;j<20;j++){r('#354166',j*34,12,30,208);disk(16+j*34,65+Math.sin(j*.68)*21,3,gold);}
   r('#34324a',0,220,640,140);tree(c,320,268,1.22,motion);
   c.save();c.translate(205,282);c.scale(3,3);drawAnyaSprite(c,0,0,0,1);c.restore();
   c.save();c.translate(433,281);c.scale(3,3);drawPaperLionSprite(c,0,0,motion*50);c.restore();
   f.wraps.forEach((p,j)=>parcel(c,154+47*j,330-j%2*13,p.paper,1.48,p.band));
   if(g.mode!=='final'||g.step===4)parcel(c,388,275,3,1.2,mint);
   if(g.mode==='final'){
    const u=(motion*70)%800-80;
    r('#89adad',u,218,58,18);r(ink,u+8,236,48,4);r(gold,u+38,212,15,7);
    r('#9695a7',u+20,191,4,32);r(mint,u+4,188,23,5);
   }
   if(g.mode==='confirm'||g.mode==='certificate'){r(gold,55,61,530,94);r(ink,59,65,522,86);txt('✦  ДЛЯ АНИ  ✦',320,89,15,gold);txt('ОДНО ЖЕЛАНИЕ',320,127,25,snow);}
   for(let j=0;j<48;j++)r('#ffeedf99',j*73%640,(j*103+motion*16)%350,2,2);
   return;
  }
  mall(c,motion,g,f);
  if(g.mode==='paid'){
   r('#100a21aa',0,0,640,360);r(snow,174,49,292,244);
   for(let j=0;j<18;j++)r(snow,174+j*16,291,9,6);
   txt('ЕЩЁ ПЯТЬ МИНУТ',320,89,20,ink);txt('КАССОВЫЙ ЧЕК   № '+count(),320,117,13,ink);
   txt(people[g.i][0],320,153,16,ink);txt(money(f.bought[g.i].cost),320,191,23,red);
   for(let j=0;j<49;j++)r(ink,220+j*4,223,1+(j*13%3),28);
   txt('Приходите ещё!',320,277,14,ink);
  }
  if(g.mode==='phone'||g.mode==='map'||g.mode==='contact'){
   r('#12122bc9',0,0,640,360);r('#282130',137,13,366,334);r('#fff0d6',143,19,354,322);
   txt(g.mode==='map'?'ЭТАЖИ':'СПИСОК ПОКУПОК',320,52,19,ink);
   if(g.mode==='map'){
    floors.forEach((items,j)=>{
     txt((j+1)+' ЭТАЖ',320,81+j*84,14,red);
     items.forEach((id,k)=>{const x=210+110*(k%3),y=98+84*j+25*Math.floor(k/3);
      r('#ead6b9',x-53,y-11,106,22);txt(label(id),x,y+5,12,ink);});
    });
   }else people.forEach(([name,shop,floor],i)=>{
    const y=85+31*i;r('#e5ccac',161,y+7,316,1);txt(f.bought[i]?'✓':'○',175,y,16,colors[i%6]);txt(name,263,y,14,ink);txt(shop+' · '+floor,414,y,13,'#784a4f');
   });
  }
  if(g.mode==='escalate'){
   const k=clamp((t-g.since)/1.3,0,1);
   c.save();c.translate(526+89*(g.escalator>0?k:1-k),171-94*(g.escalator>0?k:1-k));c.scale(1.7,1.7);drawAnyaSprite(c,0,0,0,1);c.restore();
  }
  if(g.mode==='rest'){r(ink,158,73,325,69);txt('ПЯТЬ МИНУТ ТИШИНЫ',320,101,17,gold);txt('Терпение +40%',320,125,14,mint);}
 }
 function point(e){
  const b=canvas.getBoundingClientRect();return [(e.clientX-b.left)*640/b.width,(e.clientY-b.top)*360/b.height];
 }
 canvas.onpointerdown=e=>{
  e.preventDefault();canvas.focus({preventScroll:true});const [x,y]=point(e);
  if(g.mode==='mall'){
   const u=x+g.cam,j=pos.findIndex(v=>Math.abs(v-u)<108);
   if(j>=0&&y<212)walk(j);else{held.clear();g.target={j:-1,x:clamp(u,26,1530),y:clamp(y,205,340)};}
  }else if(g.mode==='map'&&x>=155&&x<485&&y>=86&&y<304){
   const fIndex=Math.floor((y-86)/84),row=Math.floor(((y-86)%84)/25);
   if(row<2)route(fIndex+1,row*3+Math.floor((x-155)/110));
  }else if(g.mode==='phone'&&Math.abs(x-320)<180&&y>65&&y<313)contact(clamp(Math.round((y-85)/31),0,7));
  else if(g.mode==='game'){
   const m=g.m;
   if(g.i===0){
    if(m.test)el('.main')?.click();else if(Math.abs(x-320)<153&&Math.abs(y-164)<66)bolt((x<320?0:2)+(y<164?0:1));
   }else if(g.i===1){drag=[x,y];canvas.setPointerCapture(e.pointerId);}
   else if(g.i===2||g.i===4){
    const j=Math.round((x-118)/135),k=Math.round((y-93)/96);if(j>=0&&j<4&&k>=0&&k<3)search(j+4*k);
   }else if(g.i===3){
    const j=Math.round((x-85)/151),k=Math.round((y-97)/95);if(j>=0&&j<4&&k>=0&&k<2)nav.children[j+4*k].click();
   }else if(g.i===5)nav.children[clamp(Math.floor((y-100)/65),0,2)].click();
   else if(g.i===6)dog(clamp(Math.round((x-150)/170),0,2));
   else if(g.i===7&&m.drop==null){m.x=clamp(x,95,540);nav.children[y<212?0:1].click();drop();}
  }else if(g.mode==='checkout')nav.children[clamp(Math.floor((x-25)/196),0,2)]?.click();
  else if(g.mode==='wrap'&&g.wrap.phase===1&&Math.abs(x-521)<70){drag=[x,y];canvas.setPointerCapture(e.pointerId);}
 };
 canvas.onpointermove=e=>{
  if(!drag)return;
  const [x,y]=point(e);
  if(g.mode==='game'&&g.i===1&&Math.hypot(x-drag[0],y-drag[1])>42)shake();
  if(g.mode==='wrap'&&g.wrap.phase===1){g.cut=clamp((y-75)/205,0,1);if(g.cut===1&&drag[1]<123){g.wrap.phase=2;wrap();}}
 };
 canvas.onpointerup=canvas.onpointercancel=()=>{drag=null;};
 function escape(){
  if(['intro','mall','certificate'].includes(g.mode))exit();else hall();
 }
 dlg.onkeydown=e=>{
  e.stopPropagation();
  if(e.code==='Escape'){e.preventDefault();if(!e.repeat)escape();return;}
  if(e.target.matches('input'))return;
  if(g.mode==='game'&&g.i===7&&e.code.startsWith('Arrow')){
   e.preventDefault();const m=g.m;
   if(m.drop!=null)return;
   if(e.code==='ArrowUp'||e.code==='ArrowDown')nav.children[e.code==='ArrowUp'?0:1].click();
   else{m.manual=true;m.x=clamp(m.x+(e.code==='ArrowLeft'?-15:15),90,530);}
   canvas.focus();return;
  }
  if(g.mode==='game'&&g.i===6&&!e.repeat){
   const key=['ArrowUp','ArrowRight','Space'].indexOf(e.code);
   if(key>=0){e.preventDefault();dog(key);return;}
  }
  if(g.mode==='mall'&&/^(Arrow(Left|Right|Up|Down)|Key[WASD])$/.test(e.code)){
   e.preventDefault();held.add(e.code);g.target=null;canvas.focus();return;
  }
  if(!e.repeat&&e.target===canvas&&['Space','Enter'].includes(e.code)){
   e.preventDefault();if(g.mode==='mall'&&g.focus>=0)walk(g.focus);
   else if(g.mode==='game'&&g.i===7)drop();else el('.main')?.click();
  }
 };
 dlg.onkeyup=e=>held.delete(e.code);
 function exit(){
  cancelAnimationFrame(frame);window.removeEventListener('blur',stop);record?.pause();saveHere();dlg.close();dlg.remove();
  if(sound.userWantsMusic)sound.startMusic();leave();
 }
 function loop(now){
  const dt=document.hidden?0:clamp((now-last)/1000,0,.1);last=now;t+=dt;
  if(g.mode==='mall')move(dt);
  else if(g.mode==='escalate'&&t-g.since>1.3)lift(f.floor+g.escalator);
  else if(g.mode==='game')animateGame(dt);
  else if(g.mode==='checkout')tickQueue(dt);
  paint();frame=requestAnimationFrame(loop);
 }
 window.addEventListener('blur',stop);
 dlg.oncancel=e=>{e.preventDefault();escape();};
 el('.audio').onclick=()=>{muted=!muted;sound.ensureContext();audio();canvas.focus();};el('.exit').onclick=exit;
 dlg.showModal();audio();
 if(f.intro<4)intro();else if(f.done)certificate();else if(f.pending)checkout();else if(f.wraps.length===8)finale();else hall();
 frame=requestAnimationFrame(loop);
}
