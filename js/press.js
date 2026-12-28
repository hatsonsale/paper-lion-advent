import {desk,house,rooms,attic,evening,panes} from './pressArt.js?v=98';
import {shadows,train,tea,park} from './pressGames.js?v=98';

const site='https://paperlion.ru/';
const articles=[
 ['Другой Улисс','ulysse/',shadows],
 ['Зачем искать лошадь в «Поезде»','poezd-shvarts-ermolaeva/',train],
 ['Чай в зимнем лесу','chay-v-zimnem-lesu/',tea],
 ['Миры Сыци Чжан','siqi-zhang-illustrator/',park],
 ['Лучшие книги с картинками 2026 года','luchshie-knigi-s-kartinkami-2026/'],
 ['Фиренце Лаи','firenze-lai/']
];
const visitors=[
 ['Мальчик в полосатом шарфе','А у вас есть что-нибудь про зиму? Только чтобы снеговик не растаял. А то они всё время тают.','Я завтра ещё приду. Можно я оставлю закладку?'],
 ['Случайный прохожий','Я на минутку, пока жду электричку. Мне бы что-нибудь такое, где надо долго разглядывать вагон.','А сколько сейчас? Ой. Я, кажется, уже на следующей поеду.'],
 ['Бабушка','А покрупнее можно? Спасибо. Хочу почитать внучке про зверей. Хорошо бы ещё с чаем.','Запишу-ка я этот адрес на бумажке. В телефоне у меня всё куда-то девается.'],
 ['Художница','Весь день перед белым листом. Покажите мне место, где в каждом углу происходит своя маленькая история.','А можно я у вас посижу ещё? Я, кажется, знаю, что хочу нарисовать.']
];
const intro=[
 ['Бумажный лев','Ань, помнишь, ты вчера дала ссылку на сайт? Слышишь звонок? К нам кто-то пришёл!'],
 ['Аня','Это Никита, наверное. Он постоянно обновляет страницу.'],
 ['Никита','Вообще-то я здесь.'],
 ['Бумажный лев','Тогда у нас настоящий посетитель. Подожди… кажется, уже двое.']
];
const scenes=[
 ['Уже поздно','В квартире погас верхний свет. Мама читает вслух. Из-под одеяла в третий раз просят «ещё одну страницу».'],
 ['На кухне','На обороте старого чека художница рисует колесо обозрения. Потом людей в кабинках. У каждого своя история.'],
 ['Знакомый пассажир','Человек из поезда уже дома. Давно пора спать, а он всё ещё ищет лошадку.']
];
const note='ань, я так долго донимал тебя этим сайтом, что теперь даже не знаю, чем тебя донимать.\n\nвчера я читал, как тебе отвечали, и очень за тебя радовался. а сегодня думаю, что кто-то зайдёт на минутку, заварит чай, откроет ещё одну статью и обнаружит, что чай давно остыл. мне очень нравится, что у тебя теперь есть такое место.\n\nочень тобой горжусь. никита';
const furnishings=[['seat','Кресла',3],['lamp','Торшеры',2],['plant','Растения',2],['shelves','Стеллажи',3],['lights','Гирлянда',2]];
const keys={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',KeyW:'up',KeyS:'down',KeyA:'left',KeyD:'right',Space:'space',Enter:'space'};
const empty=()=>({intro:0,met:false,read:[],active:null,games:{},decor:{},owned:[],windows:[],end:0,done:false,x:360,y:353});
export function openPress({state,save,sound,finish,leave}){
 const f=state.press28??=empty();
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
 const count=()=>f.read.length;
 const balance=()=>3*count()-furnishings.reduce((n,[id,,cost])=>n+(f.owned.includes(id)?cost:0),0);
 const remember=()=>{
  f.x=Math.round(h.x);f.y=h.y;
  el('.stats28').textContent='Истории '+count()+'/4　✦ '+balance();
  el('[role=alert]').hidden=save()!==false;
 };
 const ring=()=>{if(sound.userWantsMusic)sound.playChime();};
 function audio(){el('.audio28').textContent=sound.userWantsMusic?'Звук вкл.':'Звук выкл.';}
 function say(title,line){
  el('strong').textContent=title;el('p').textContent=line;canvas.setAttribute('aria-label',title+'. '+line);
 }
 function stop(){held.clear();h.walk=false;target=null;drag=null;}
 function page(id,title,line,handler={}){
  stage=id;dlg.dataset.stage=id;view=handler;stop();tipOpen=false;
  nav.replaceChildren();foot.replaceChildren();say(title,line);
  canvas.focus({preventScroll:true});dlg.scrollTop=0;el('section').scrollTop=0;remember();
 }
 function btn(name,fn,primary=false,where=nav){
  const b=document.createElement('button');b.type='button';b.textContent=name;
  if(primary)b.className='prime';b.onclick=()=>{if(tipOpen)toggleTip();fn();};where.append(b);return b;
 }
 function extra(name,fn){return btn(name,fn,false,foot);}
 function link(i=null){
  const a=document.createElement('a');a.target='_blank';a.rel='noopener noreferrer';
  a.href=site+(i==null?'':articles[i][1]);a.textContent=i==null?'paperlion.ru ↗':'Читать на сайте ↗';foot.append(a);
 }
 function toggleTip(){
  if(!view.tip)return;
  if(tipOpen){say(...previous);tipOpen=false;}
  else {previous=[el('strong').textContent,el('p').textContent];say('Лев подсказывает',view.tip);tipOpen=true;held.clear();}
  el('.tip28').textContent=tipOpen?'Понятно':'Подсказка';
 }
 function hints(){
  const b=document.createElement('button');b.textContent='Подсказка';b.className='tip28';b.onclick=toggleTip;foot.append(b);
 }
 function welcome(){
  page('intro',...intro[f.intro],{draw:(c,t)=>desk(c,t,f.intro)});
  btn(f.intro<3?'Дальше':'Открыть редакцию',()=>{f.intro++;if(f.intro===4){ring();hall();}else welcome();},true);
 }
 function guide(){
  const i=count();
  if(i===4)return f.done?'Любую историю можно переиграть. В мансарде теперь есть мастерская.':'Все устроились. Подойди к Льву справа от лифта, чтобы погасить свет.';
  if(!f.met)return 'У входа новый гость. Подойди к нему или нажми на восклицательный знак.';
  if(f.active===i)return 'Читатель ждёт в зале «'+rooms[i].name+'». Продолжим с того же места.';
  return visitors[i][1];
 }
 function hall(){
  const i=count();
  page('hall',i===4?'Редакция «Бумажного льва»':f.met?visitors[i][0]:'Звонок у двери · '+(i+1)+'/4',guide(),{
   draw:(c,t)=>house(c,t,f,h,target?.index??(f.active??-1)),
   tick:move,down:touch,key:hallKey,
   tip:i===4?'Чтобы увидеть город, нажми «Погасить свет». В мансарде есть ещё один читатель.':!f.met?'Гость ждёт на первом этаже слева от лифта. Нажми «Встретить гостя», и Аня подойдёт.':'Веди гостя в зал «'+rooms[i].name+'». Нажми на его вывеску или выбери название под картинкой. По этажам можно ходить стрелками ↑ и ↓.'
  });
  if(i<4&&!f.met)btn('Встретить гостя',reception,true);
  else if(i===4&&!f.done)btn('Погасить свет',closing,true);
  else if(f.active!=null&&!f.done)btn('Продолжить · '+rooms[f.active].name,()=>goRoom(f.active),true);
  else rooms.forEach(({name},j)=>btn((f.read.includes(j)?'✓ ':'')+name,()=>goRoom(j)));
  extra('Обустроить',furnish);
  if(i>=2)extra('Мансарда',loft);
  if(i>=3)extra('Мастерская',studio);
  if(f.done){extra('Вечерние окна',()=>panorama(true));extra('Письмо',()=>letter());link();}
  if(!f.done)hints();
 }
 function walk(x,y,arrive,index=-1){
  target={x,y,arrive,index};held.clear();canvas.focus({preventScroll:true});
 }
 function reception(){walk(296,353,()=>{
  f.met=true;ring();hall();
 });}
 function goRoom(j){
  if(count()<4&&!f.met)return reception();
  const r=rooms[j];walk(r.x,r.y,()=>{
   if(!f.done&&count()===4)return closing();
   if(!f.done&&j!==count()){
    say(visitors[count()][0],'Загляну сюда в другой раз. '+visitors[count()][1]);
    return;
   }
   if(f.done&&f.games[j])return start(j);
   if(f.done){page('shelf',articles[j][0],'Переиграть историю или открыть публикацию Ани?',{draw:(c,t)=>house(c,t,f,h,j)});
    btn('Сыграть ещё',()=>start(j,true),true);extra('В редакцию',hall);link(j);return;}
   start(j);
  },j);
 }
 function move(dt){
  const direction=Number(held.has('right'))-Number(held.has('left'));
  if(direction)target=null;
  const x=target?(target.y===h.y?target.x:360):h.x+direction*100;
  const distance=x-h.x,step=dt*340;
  h.walk=Math.abs(distance)>1;
  if(h.walk){h.dir=Math.sign(distance);h.x=Math.max(32,Math.min(688,h.x+Math.min(Math.abs(distance),step)*h.dir));}
  if(!target||Math.abs(h.x-x)>1)return;
  if(target.y!==h.y){h.y=target.y;ring();return;}
  const dest=target;target=null;h.walk=false;dest.arrive();
 }
 function hallKey(k){
  if(k==='up'||k==='down')walk(360,k==='up'?168:353,remember);
  if(k!=='space')return;
  if(count()<4&&!f.met)return reception();
  if(count()===4&&!f.done)return closing();
  if(h.x>235&&h.x<485){
   if(!f.done)return goRoom(count());
   return walk(360,h.y===168?353:168,remember);
  }
  goRoom((h.y===353?0:2)+(h.x>360?1:0));
 }
 function touch(x,y){
  if(count()>=2&&Math.abs(x-360)<52&&y<45)return loft();
  if(count()<4&&!f.met&&Math.abs(x-263)<61&&y>224)return reception();
  if(count()===4&&!f.done&&Math.abs(x-449)<58&&y>210)return closing();
  const floor=y<194?168:353;
  if(x<222||x>498)return goRoom((floor===353?0:2)+(x>360?1:0));
  if(x>309&&x<410)return walk(360,h.y===353?168:353,remember);
  walk(x,floor,remember);
 }
 function start(j,again=false){
  if(again||!f.games[j])f.games[j]={};
  f.active=j;
  articles[j][2]({data:f.games[j],page,say,btn,save:remember,ring,win:()=>reward(j),held});
  extra('В редакцию',hall);hints();
 }
 function reward(j){
  const fresh=!f.read.includes(j);
  if(fresh){f.read.push(j);f.met=false;}
  f.active=null;delete f.games[j];ring();
  page('read',fresh?'✦ +3 внимания · '+visitors[j][0]:articles[j][0],visitors[j][2]+(fresh&&count()===2?' Лев открыл читальный зал в мансарде.':''),{draw:(c,t)=>house(c,t,f,h,j)});
  btn(!fresh?'В редакцию':count()===4?'К Льву':'Встретить следующего',()=>{hall();if(count()<4)reception();else if(fresh)closing();},true);
  btn('Обустроить',furnish);link(j);if(fresh)extra('В редакцию',hall);
 }
 function furnish(){
  page('decor','Обустроить редакцию · ✦ '+balance(),'За каждую историю ты получаешь 3 очка внимания. Купленные вещи можно убрать и вернуть бесплатно.',{draw:(c,t)=>house(c,t,f,h,-1,true)});
  for(const [id,title,cost] of furnishings){
   const owned=f.owned.includes(id),visible=f.decor[id];
   const name=owned?(visible?'✓ ':'+ ')+title:title+' · '+cost;
   const b=btn(name,()=>{
    if(!owned){
     if(balance()<cost)return;
     f.owned.push(id);ring();
    }
    f.decor[id]=visible?0:id==='seat'?(f.seatColor||1):1;furnish();
   });
   b.disabled=!owned&&balance()<cost;
   if(owned)b.setAttribute('aria-pressed',String(!!visible));
  }
  if(f.decor.shelves)extra(f.shelfWall?'Стеллажи к креслам':'Стеллажи к окнам',()=>{f.shelfWall=!f.shelfWall;furnish();});
  if(f.decor.seat)extra('Сменить обивку',()=>{f.seatColor=f.decor.seat=f.decor.seat===1?2:1;furnish();});
  if(count()>=2)extra('Мансарда',loft);
  btn('Готово',hall,true);
 }
 function loft(){
  page('attic','Мансарда · Книги года','Читатель: я уже всё прочитал. А когда следующая статья?\nЛев: там тридцать четыре книги! Когда вы успели?',{draw:(c,t)=>attic(c,t,f)});
  btn('В редакцию',hall,true);link(4);
  if(count()>=3)btn(f.studio?'К художникам':'Открыть мастерскую',studio);
 }
 function studio(){
  f.studio=true;
  const line=f.feature===3?'На стене теперь афиша парка. В кабинках колеса у каждого своя история.':'На стене теперь пейзаж. Лев попросил оставить для него место у окна.';
  page('studio','Мастерская · Художники',f.feature!=null?line:'Собери выставку для следующего гостя. Выбери афишу, а потом загляни в статью Ани.',{draw:(c,t)=>attic(c,t,f,true)});
  btn('Парк',()=>{f.feature=3;studio();},f.feature===3);
  btn('Пейзаж',()=>{f.feature=5;studio();},f.feature===5);
  extra('В редакцию',hall);extra('Мансарда',loft);if(f.feature!=null)link(f.feature);
 }
 function closing(){
  walk(421,353,()=>{
   f.end=1;
   page('closing','Перед закрытием','Лев: помнишь мальчика в полосатом шарфе? Он снова здесь. Я ему закладку подержал.',{draw:(c,t)=>house(c,t,f,h,-1)});
   btn('Выключить монитор',dark,true);extra('Ещё побуду здесь',()=>{f.end=0;hall();});
  });
 }
 function dark(){
  f.end=2;
  page('dark','Аня','А этот человек уже минут десять ничего не нажимает. Он ещё здесь?',{draw:(c,t)=>desk(c,t,3,true)});
  btn('Посмотреть в окно',()=>{f.end=3;windows();},true);
 }
 function windows(index=-1){
  const n=f.windows.length;
  const [title,line]=index<0?['Бумажный лев','Ань. Он читает.\nЗагляни в три окна напротив.']:scenes[index];
  page('windows',title,line,{draw:(c,t)=>evening(c,t,f.windows),down:(x,y)=>{
   const i=panes.findIndex(([u,v])=>Math.abs(u-x)<96&&Math.abs(v-y)<73);if(i>=0)look(i);
  }});
  function look(i){
   if(!f.windows.includes(i)){f.windows.push(i);ring();}
   windows(i);
  }
  if(n===3)btn('Увидеть весь город',()=>panorama(false),true);
  panes.forEach((_,i)=>btn((f.windows.includes(i)?'✓ ':'')+'Окно '+(i+1),()=>look(i)));
 }
 function panorama(replay){
  let zoom=reduce?1:0;
  if(!replay)f.end=4;
  page('panorama','По ту сторону экрана','Лев: пока мы с тобой тут разговаривали, ещё у кого-то на кухне остыл чай.',{
   tick:dt=>{zoom=Math.min(1,zoom+dt/4);},draw:(c,t)=>evening(c,t,[0,1,2],zoom*zoom*(3-2*zoom))
  });
  btn('Записка от Никиты',()=>letter(),true);if(replay)extra('В редакцию',hall);
 }
 function letter(){
  if(!f.done){f.done=true;f.end=0;finish();}
  page('letter','★ 28 декабря · К нам кто-то пришёл',note,{draw:(c,t)=>evening(c,t,[0,1,2],1)});
  btn('В редакцию',hall,true);btn('На карту',exit);link();
 }
 function back(){
  if(tipOpen){toggleTip();return;}
  if(stage==='hall'||stage==='intro'||stage==='letter')exit();
  else if(['closing','dark','windows','panorama'].includes(stage)){f.end=0;hall();}
  else hall();
 }
 function point(e){
  const b=canvas.getBoundingClientRect();return [(e.clientX-b.left)*720/b.width,(e.clientY-b.top)*400/b.height];
 }
 canvas.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return;
  if(tipOpen)toggleTip();canvas.focus({preventScroll:true});
  drag=e.pointerId;canvas.setPointerCapture(drag);view.down?.(...point(e));
 };
 canvas.onpointermove=e=>{if(drag===e.pointerId)view.move?.(...point(e));};
 canvas.onpointerup=canvas.onlostpointercapture=canvas.onpointercancel=()=>{drag=null;};
 dlg.onkeydown=e=>{
  e.stopPropagation();
  if(e.ctrlKey||e.altKey||e.metaKey)return;
  if(e.code==='Escape'){e.preventDefault();if(!e.repeat)back();return;}
  if(e.code==='KeyH'&&!e.repeat){toggleTip();return;}
  if(e.target.closest('button,a')&&keys[e.code]==='space')return;
  const k=keys[e.code]||(/^(Digit|Numpad)[1-3]$/.test(e.code)?e.code.slice(-1):'');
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
  if(!tipOpen)view.tick?.(dt);
  c.save();view.draw(c,reduce?0:t);c.restore();
  frame=requestAnimationFrame(render);
 }
 window.addEventListener('blur',stop);
 el('.audio28').onclick=()=>{sound.toggleMusic();audio();canvas.focus({preventScroll:true});};
 el('.close28').onclick=exit;
 dlg.showModal();audio();
 if(f.intro<4){welcome();if(!f.intro)ring();}
 else if(f.active!=null)start(f.active);
 else if(f.end===4)panorama(false);
 else if(f.end===3)windows();
 else if(f.end===2)dark();else if(f.end===1){hall();closing();}
 else hall();
 frame=requestAnimationFrame(render);
}
