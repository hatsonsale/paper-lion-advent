import {drawNikitaSprite} from './sprites.js?v=57';
import {initial,names,clock,clamp} from './feastData.js?v=101';
import {room,rooms,stops,brush,feastTable,accents,cloths,lightNames,musicNames,ink,cream,fir} from './feastArt.js?v=102';
import {supply} from './feastShop.js?v=102';
import {cooking} from './feastCook.js?v=102';
import {tasks} from './feastTasks.js?v=102';
import {soundtrack} from './tvMedia.js?v=100';
import {playChip} from './chip.js?v=63';

// An original little kitchen loop for the turntable.
const vinyl=[92,59,'dust','E--. H.J. L--- H.E. C--- E.H. G--. C... D--. G.J. H--- E.C. D.E. H.G. E-------','A--- H--- E--- A--- C--- G--- C--- G--- D--- J--- H--- E--- A--- H--- A-------','..E. ..H. ..E. ..H. ..G. ..C. ..G. ..C. ..D. ..J. ..H. ..E. ..E. ..H. ..E. ..H.'];
const messages=[
 ['10:37 · Никита','доброе утро. у нас какой план на завтра?'],
 ['Аня','в смысле?'],
 ['Никита','ну мы что-нибудь готовим?'],
 ['Аня','блять.']
];
const next={intro:'Читать переписку',menu:'Составить меню',fridge:'Проверить продукты',shop:'Открыть доставку',wait:'Проверить курьера',yard:'Провести курьера',entry:'К домофону',sort:'Разобрать пакеты',cook:'На кухню',table:'Сервировка',ending:'На диван',done:'Посмотреть стол'};
const node=(host,tag,label='',cls='')=>{
 const n=document.createElement(tag);n.className=cls;n.textContent=label;host.append(n);return n;
};
export function openFeast({state,sound,save:store,finish,leave,dinner}){
 const f=(!dinner&&state.feastDraft30)||(state.feast30??=initial()),dlg=node(document.body,'dialog');dlg.id='feast30';dlg.setAttribute('aria-label','Тазик на весь год');
 dlg.innerHTML=`<header><b>30 ДЕК　/　10:37</b><span></span><button class="audio"></button><button class="exit" aria-label="На карту">×</button></header>
 <article><div class="picture"><canvas width="800" height="450" tabindex="0"></canvas><div class="jobs"></div></div>
 <section><small></small><h2></h2><p aria-live="polite"></p><div class="extras"></div><nav></nav><footer></footer>
 <output hidden role="alert">Прогресс не записан. Проверь место в браузере или другие вкладки игры.</output></section></article>`;
 const el=q=>dlg.querySelector(q),canvas=el('canvas'),c=canvas.getContext('2d'),extra=el('.extras'),nav=el('nav'),foot=el('footer'),jobs=el('.jobs');
 let view={},stage='',frame,t=0,last=performance.now(),dead=false,held=new Set(),drag=null,muted=!sound.userWantsMusic,track=null,jobLabel='',target=null;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const hero={x:f.x,walk:false,dir:1};
 const stars=state.saturday19?.stars||[];
 const homeArt=(c,t)=>room(c,t,f,hero,stars,nearest());
 clearTimeout(sound.resumeTimer);sound.stopMusic(true);
 function ring(){if(!muted&&sound.ctx)sound.playPianoNote(738,.37,.042);}
 function audio(){
  track?.release?.();track?.pause?.();track=null;
  el('.audio').textContent=muted?'Звук выкл.':'Звук вкл.';
  if(muted||!f.music||dead)return;
  try{
   sound.ensureContext();
   if(f.music===1){track=soundtrack(sound.ctx,true);track.play();}
   else track=playChip(sound.ctx,vinyl,()=>{if(!dead&&f.music===2&&!muted)audio();});
  }catch{muted=true;el('.audio').textContent='Звук выкл.';}
 }
 function stats(){
  el('header b').textContent=dinner?'31 ДЕК　/　23:58':'30 ДЕК　/　'+clock(f);
  el('header span').textContent=dinner?'За минуту до эфира':f.done?'Стол накрыт':f.stage==='cook'?'На столе '+f.finished.length+' из 5':'Это на Новый год, не трогай!';
 }
 function save(){
  f.x=Math.round(hero.x);stats();const ok=store()!==false;el('output').hidden=ok===true;return ok;
 }
 function say(title,desc){el('h2').textContent=title;el('p').textContent=desc;canvas.setAttribute('aria-label',title+'. '+desc);}
 function stop(){held.clear();target=null;hero.walk=false;drag=null;}
 function page(id,title,desc,handler){
  stage=id;dlg.dataset.stage=id;view=handler;stop();
  for(const a of [nav,extra,foot])a.replaceChildren();
  el('small').textContent=dinner?'ЗА МИНУТУ ДО ЭФИРА':id==='flat'?'КВАРТИРА  /  '+rooms[f.room].toUpperCase():
   f.stage==='cook'?'КУХНЯ  /  '+f.finished.length+' ИЗ 5':f.stage==='wait'?'КУРЬЕР ЕДЕТ':'ТАЗИК НА ВЕСЬ ГОД';
  say(title,desc);canvas.focus({preventScroll:true});dlg.scrollTop=0;el('section').scrollTop=0;
  if(!dinner&&f.done&&id!=='flat')aux('Квартира',home);
  if(!f.done){
   const parts={intro:'Утро',menu:'Завтрашнее меню',fridge:'На кухне',shop:'Заказ',wait:'В ожидании курьера',yard:'Звонок со двора',entry:'У двери',sort:'Пакеты',cook:'Готовим вместе',table:'Последние штрихи',ending:'Тише, все спят'};
   el('small').textContent=parts[f.stage]||'30 декабря';
  }
  save();
 }
 function btn(name,fn,primary=false,where=nav){
  const b=node(where,'button',name,primary?'prime':'');b.type='button';b.onclick=()=>fn();return b;
 }
 function aux(name,fn){return btn(name,fn,false,foot);}
 function add(tag,txt='',cls=''){return node(extra,tag,txt,cls);}
 function go(key){f.stage=key;if(key==='yard')f.room=3;if(key==='table')f.room=1;resume();}
 function intro(){
  f.room=0;
  function advance(){if(++f.part===messages.length){f.room=2;go('menu');}else intro();}
  page('intro',...messages[f.part],{draw:(c,t)=>{
   room(c,t,f,{x:200,dir:1},stars,-1);const {box,tag,text,oval}=brush(c);
   box('#12132769',0,0,800,450);box(ink,375,36,356,370);box('#d1dfc2',385,46,336,350);
   tag('НИКИТА　·　онлайн',553,45,336,false,18);
   for(let j=0;j<=f.part;j++){
    const u=j%2?513:396,y=98+j*71;
    box(j%2?'#ace5a2':cream,u,y,j%2?191:308,55);
    const v=messages[j][1],split=v.length>27?v.lastIndexOf(' ',27):v.length;
    text(v.slice(0,split),u+9,y+22,16,ink,'system-ui','left');text(v.slice(split+1),u+9,y+44,16,ink,'system-ui','left');
   }
  },down:advance});
  btn(['Ответить Никите','Прочитать ответ','Посмотреть на часы','Пойти на кухню'][f.part],advance,true);
 }
 // A story transition plays once, even after reloading mid-recipe.
 function beat(id,r,x,title,line,label,next){
  f.story??={};
  if(f.story[id])return next();
  f.room=r;
  const dir=x<400?-1:1,from=x-dir*205;
  let elapsed=0;
  const advance=()=>{hero.x=x;f.story[id]=true;save();next();};
  page('scene',title,line,{tick:dt=>{elapsed+=dt;},draw:(c,t)=>{
   const p=reduced?1:Math.min(1,elapsed/.94);
   room(c,t,f,{x:from+(x-from)*p,dir,walk:p<1},stars,-1,true);
   const {oval,glow,star}=brush(c);
   if(p===1){const y=246+5*Math.sin(t*4);glow('#ffe0999c',x,y,34);star(cream,x,y,15);}
  },down:advance});
  btn(label,advance,true);
 }
 function nearest(){return stops[f.room].findIndex(([x])=>Math.abs(hero.x-x)<74);}
 function arrive(which){
  const key=stops[f.room][which][2];
  if(['vacuum','socks','lights','peel','tv','rest','swap','washup'].includes(key))return task(key);
  if(key==='music'){f.music=(f.music+1)%3;audio();save();say('Проигрыватель',musicNames[f.music]);return;}
  if(key==='sink')return task('washup');
  if(key==='phone'&&f.stage==='intro')return intro();
  if(key==='storage')return say('Балкон','Наш второй холодильник. '+(f.orders.length?'Здесь лежат мандарины и напитки.':'Пока здесь только пустые коробки.'));
  if(key==='fridge'&&f.stage!=='fridge')return say('Холодильник',f.finished.length?'«ЭТО НА НОВЫЙ ГОД». Внутри — '+f.finished.map(i=>names[i]).join(', ')+'.':'Сначала определимся с меню. Следующий шаг — «'+next[f.stage]+'».');
  if(key==='table'&&f.done)return display();
  resume();
 }
 function walk(j){target=j;held.clear();canvas.focus({preventScroll:true});}
 function home(){
  page('flat',rooms[f.room],'Нажми на предмет, иди стрелками или выбери комнату. Дальше — «'+next[f.stage]+'».',{
   draw:homeArt,down:x=>walk(stops[f.room].reduce((a,r,j)=>Math.abs(x-r[0])<Math.abs(x-stops[f.room][a][0])?j:a,0)),
   key:k=>{if(k==='Space'||k==='Enter'){const j=nearest();if(j>=0)arrive(j);else resume();}},
   tick:dt=>{
    const d=+(held.has('ArrowRight')||held.has('KeyD'))- +(held.has('ArrowLeft')||held.has('KeyA'));
    if(d)target=null;
    const dx=target==null?d*60:stops[f.room][target][0]-hero.x;
    hero.walk=Math.abs(dx)>1;
    if(hero.walk){hero.dir=Math.sign(dx);hero.x=clamp(hero.x+hero.dir*Math.min(dt*395,Math.abs(dx)),39,762);}
    if(target!=null&&Math.abs(dx)<=2){const n=target;target=null;arrive(n);}
   }
  });
  const list=add('div','','filters');
  rooms.forEach((v,j)=>btn(v,()=>{f.room=j;hero.x=396;home();},false,list).setAttribute('aria-pressed',String(j===f.room)));
  btn(next[f.stage],resume,true);aux('Никита',()=>task('help'));aux('Погладить Сильву',()=>task('rest'));
  aux('Статистика',()=>say('Домашние итоги','Полезных дел Никиты — '+f.help+'. Пакетов спасено от Сильвы — '+f.safe+'. Готово блюд — '+f.finished.length+'.'));
  if(f.done)aux('Сменить сервировку',table);
  if(state.feastDraft30)aux('Стол на 31-е',()=>{
   page('old','Стол на завтра','Новое меню заменит этот стол, когда будет готово.',{draw:(c,t)=>feastTable(c,t,state.feast30)});
   btn('Продолжить готовить',resume,true);
  });
 }
 function tickJobs(dt){
  for(const work of Object.values(f.jobs)){
   const a=work.left;work.left=Math.max(-10,a-dt);
   if(a>-9&&work.left<=-9)save();
   if(a>0&&work.left<=0){ring();save();}
  }
  const label=Object.entries(f.jobs).map(([id,q])=>names[id]+' · '+(q.left>0?Math.ceil(q.left)+' с':q.left<-9?'Лев выключил огонь':'Снимай!')).join('　');
  if(label!==jobLabel){
   jobLabel=label;jobs.replaceChildren();
   for(const [id,q] of Object.entries(f.jobs)){
    node(jobs,'span',names[id]+' · '+(q.left>0?Math.ceil(q.left)+' с':'Лев выключил огонь ✓'));
   }
  }
 }
 function defaults(){
  const p=[];
  for(let i=0;i<f.guests;i++){
   const j=i%2,n=Math.ceil((f.guests-j)/2),x=400+(Math.floor(i/2)-(n-1)/2)*148,y=j?359:90;
   p.push({id:-4,x,y},{id:-5,x:x+59,y},{id:-3,x,y});
  }
  for(const [i,id] of f.menu.entries())p.push({id,x:[171,399,624,289,510][i],y:i<3?189:273});
  if(f.assigned==='set')p.push({id:-6,x:343,y:135},{id:-6,x:461,y:135});
  p.push({id:-1,x:106,y:270},{id:-1,x:685,y:264},{id:-2,x:402,y:279},{id:-7,x:76,y:84},{id:-8,x:722,y:369},{id:-9,x:718,y:95},{id:-10,x:620,y:426});
  return p;
 }
 let selected=-1;
 function table(){
  if(!f.places.length)f.places=defaults();
  const pickAt=(x,y)=>{
   for(let j=f.places.length-1;j>=0;j--){
    const p=f.places[j];
    if(Math.hypot(x-p.x,y-p.y)<(p.id>=0?49:29))return j;
   }
   return -1;
  };
  function position(x,y){
   const item=f.places[selected];if(!item)return;
   item.x=clamp(x,53,747);item.y=clamp(y,42,item.id===-10?427:398);
  }
  function change(j){
   selected=j;
   const item=f.places[j];if(!item)return;
   say(item.id>=0?names[item.id]:accents[-item.id-1],'Перетащи или коснись свободного места. Стрелками можно подвинуть точнее.');
  }
  page('table','Накроем на стол','Перетаскивай блюда и украшения. Добавь свои детали или оставь как есть. Завтра всё будет на своих местах.',{
   draw:(c,t)=>feastTable(c,t,f,selected),
   down:(x,y)=>{const j=pickAt(x,y);if(j>=0)change(j);else if(selected>=0){position(x,y);save();}},
   move:position,up:save,key:k=>{const p=f.places[selected];if(!p||!k.startsWith('Arrow'))return;position(p.x+(k==='ArrowLeft'?-7:k==='ArrowRight'?7:0),p.y+(k==='ArrowUp'?-7:k==='ArrowDown'?7:0));save();}
  });
  function setting(label,values,key){
   const s=document.createElement('select');add('label',label,'field').append(s);
   values.forEach((v,j)=>s.add(new Option(v,j,false,j===f[key])));
   s.onchange=()=>{f[key]=+s.value;if(key==='music')audio();save();};
  }
  setting('Скатерть',cloths,'cloth');setting('Свет',lightNames,'lights');setting('Музыка',musicNames,'music');
  const group=add('div','','filters');
  accents.forEach((name,j)=>btn(name,()=>{
   const id=-1-j;const was=f.places.findIndex(p=>p.id===id);
   if(j>=6&&was>=0)return change(was);
   if(f.places.length>=80)return say('Лев','Подожди. Стол сейчас сложится пополам.');
   f.places.push({id,x:400,y:220});change(f.places.length-1);save();
  },false,group));
  btn('Готово',()=>{selected=-1;if(f.done)display();else{f.room=1;go('ending');}},true);
  aux('Убрать выбранное',()=>{
   if(selected<0||f.places[selected].id>=0)return say('Лев','Убрать можно приборы и украшения. А еду мы только что приготовили!');
   f.places.splice(selected,1);selected=-1;save();
  });
  aux('Накрыть заново',()=>{selected=-1;f.places=defaults();table();});
 }
 function ending(){
  page('ending','23:17 · На кухне что-то звякнуло','Аня: Никит. Поставь обратно.\nНикита: я просто посмотреть.\nАня: я слышу, как ты жуёшь.',{
   draw:(c,t)=>{room(c,t,{...f,room:2,noNikita:true},{x:605,dir:-1},stars,-1,true);const {line,oval,at,tag}=brush(c);
    at(243,362,3.8,()=>drawNikitaSprite(c,0,0,0,-1));const y=300+9*Math.sin(t*5);line(cream,226,344,203,y,6);oval(cream,203,y,11,7);tag('Я только попробую',226,211,228,true);}
  });
  for(const [j,label] of ['Отобрать ложку','Взять вторую ложку','Накрываем сейчас'].entries()){
   btn(label,()=>{f.end=j;f.done=true;f.stage='done';if(j)f.tasted=f.menu[0];if(state.feastDraft30){state.feast30=f;delete state.feastDraft30;}finish();display(true);},j===1);
  }
  aux('Ещё поправить стол',table);
 }
 function display(scene=false){
  const endingStart=t;
  const title=dinner?'Все за стол!':'★ Это на Новый год, не трогай!';
  const ending=['Ложка конфискована. Лев опечатал холодильник до полуночи.','Вы сели на пол у холодильника с двумя ложками. Лев принёс третью.','Праздник начался на день раньше. Сильва уже под столом.'][f.end];
  page(dinner?'reunion':'done',title,dinner?(state.tv29?.final?'Никита уже ищет пульт. До обращения Ани — одна минута.':'Стол готов, гирлянды горят. Слышишь? До полуночи совсем чуть-чуть.'):(ending+' Завтра соберёмся за этим столом.'),{draw:(c,t)=>{
    if(!scene||dinner||t-endingStart>4.75){feastTable(c,t,f);return;}
    room(c,t,{...f,room:2,noNikita:true},{x:f.end===0?218:317,dir:-1},stars,-1,true);
    const {at,tag,line,oval,box}=brush(c);
    at(243,362,3.8,()=>drawNikitaSprite(c,0,0,0,-1));
    if(f.end===0){box(ink,32,115,128,47);tag('ДО 31.12',96,124,115,true);tag('Я понял.',263,211,148,true);}
    else if(f.end===1){
     oval(fir,283,379,55,26);oval(cream,283,375,49,21);
     for(const d of [-1,1]){const x=282+d*31,y=337+11*Math.sin(t*4+d*3);line(ink,282,374,x,y,5);oval(cream,x,y,9);}
     tag('Лев: мне тоже!',596,126,207,true);
    }else{feastTable(c,t,f);tag('С наступающим!',400,22,282,true);}
   }});
  if(dinner){
   btn(state.tv29?.final?'Включить телевизор':'Встречать Новый год',()=>exit(true),true);
  }else{
   btn('Сменить сервировку',table);btn('На карту',exit,true);
   aux('Другое меню',()=>{
    page('again','Приготовить другой ужин?','Этот стол останется на 31 декабря, пока новый ужин не будет готов. Звезда за 30-е сохранится.',{draw:(c,t)=>feastTable(c,t,f)});
    btn('Вернуться',resume,true);btn('Начать заново',()=>{
     state.feastDraft30=initial();exit(false,true);openFeast({state,sound,save:store,finish,leave,dinner:false});
    });
   });
  }
 }
 const api={f,state,beat,page,btn,add,say,aux,home,go,save,ring,time:()=>reduced?0:t,resume,task:(...args)=>task(...args)};
 const task=tasks(api);
 const route={intro,...supply(api),cook:cooking(api),table,ending,done:display};
 function resume(){
  if(dinner)return display();
  const scene={
   menu:[2,657,'На кухне тихо','На столе лежит блокнот. На прошлогоднем списке знакомым почерком выведено «На этот раз поменьше».','Перевернуть страницу'],
   fridge:[2,103,'Аня','Сначала посмотрю, что у нас вообще есть. Вдруг за банками уже лежит готовый Новый год.','Открыть холодильник'],
   shop:[2,605,'Никита · голосовое','«Я могу сходить за продуктами». На заднем плане объявляют станцию в противоположном конце Москвы.','Заказать доставку'],
   yard:[3,139,'Звонит незнакомый номер','«Здравствуйте, это Артём. Я у подъезда». Из домофона тишина. «Может быть, не у вашего».','Посмотреть во двор'],
   sort:[3,388,'Сильва первая у двери','Артём вручил пакеты. Из последнего торчит что-то белое. Никита клянётся, что ничего больше не добавлял.','Развязать пакет'],
   table:[1,408,'Уже стемнело','На стекле отражаются огоньки. Никита сдвигает книги, Лев тащит салфетку, Сильва заняла лучшее место.','Расстелить скатерть'],
   ending:[1,108,'Наконец можно сесть','Аня вытянула ноги. Сильва положила голову на колени. За стеной тихо щёлкнул холодильник.','Заглянуть на кухню']
  }[f.stage];
  if(scene)return beat(f.stage,...scene,route[f.stage]);
  route[f.stage]();
 }
 function escape(){if(!f.done||dinner||stage==='done')exit();else if(stage==='flat')resume();else home();}
 function point(e){const a=canvas.getBoundingClientRect();return [(e.clientX-a.left)*800/a.width,(e.clientY-a.top)*450/a.height];}
 canvas.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return;drag=e.pointerId;canvas.setPointerCapture(drag);canvas.focus({preventScroll:true});view.down?.(...point(e));
 };
 canvas.onpointermove=e=>{if(e.pointerId===drag)view.move?.(...point(e));};
 canvas.onpointerup=canvas.onlostpointercapture=canvas.onpointercancel=e=>{if(e.pointerId===drag){drag=null;view.up?.();}};
 dlg.onkeydown=e=>{
  e.stopPropagation();
  if(e.code==='Escape'){e.preventDefault();if(!e.repeat)escape();return;}
  if(e.target.matches('input,select,textarea')||e.metaKey||e.ctrlKey||e.altKey)return;
  if(e.target.closest('button')&&['Space','Enter'].includes(e.code))return;
  if(!/^(Arrow(Up|Down|Left|Right)|Digit[0-9]|Space|Enter|Key[AD])$/.test(e.code))return;
  e.preventDefault();held.add(e.code);if(e.repeat)return;
  if(view.key)view.key(e.code);else if(e.code==='Space'||e.code==='Enter')nav.querySelector('.prime')?.click();
 };
 dlg.onkeyup=e=>held.delete(e.code);dlg.oncancel=e=>{e.preventDefault();escape();};
 function blur(){held.clear();if(drag!=null){drag=null;view.up?.();}}
 function exit(proceed=false,restart=false){
  if(dead)return;dead=true;cancelAnimationFrame(frame);window.removeEventListener('blur',blur);
  track?.release?.();track?.pause?.();save();dlg.close();dlg.remove();if(restart)return;
  if(!dinner&&sound.userWantsMusic&&(!proceed||!state.tv29?.final))sound.startMusic();leave(proceed);
 }
 function render(now){
  if(dead)return;
  const dt=document.hidden?0:Math.min(.07,(now-last)/1000);last=now;t+=dt;
  if(!dinner)tickJobs(dt);
  view.tick?.(dt);c.save();view.draw(c,reduced?0:t);c.restore();
  frame=requestAnimationFrame(render);
 }
 window.addEventListener('blur',blur);
 el('.audio').onclick=()=>{muted=!muted;audio();};el('.exit').onclick=()=>exit();
 dlg.showModal();audio();resume();frame=requestAnimationFrame(render);
}
