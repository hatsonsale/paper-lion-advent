import {feastTable} from './feastArt.js?v=101';
import {clothes,stages,hair,jewelry,lipstick,formats,styles,lines,ratings,cues,responses,fresh,timing,story} from './tvScript.js?v=100';
import {foyer,doors,pos,motorcade,makeup,newsroom,picture,control,tapeArt,livingRoom,cityViewers,brush} from './tvArt.js?v=100';
import {recorder,voiceOK,readVoice,writeVoice,eraseVoice,fileName,soundtrack} from './tvMedia.js?v=100';

const opening=[
 ['Бумажный лев','Анна, добрый день. У нас к вам государственное дело.'],
 ['Аня','Что я сделала?'],
 ['Бумажный лев','Спасли город от наводнения, раскрыли преступление, освоили магию и открыли собственное медиа.'],
 ['Бумажный лев','В этом году новогоднее обращение записываете вы.'],
 ['Аня','А отказаться можно?'],
 ['Бумажный лев','Машина уже прогрета.']
];
const prompts=['Оденься для эфира.','Выбери, откуда поздравишь город.','Составь обращение из восьми фраз.','Камеры готовы. Пора снять дубль.','Посмотри запись, добавь голос и утверди кассету.'];
const clone=o=>JSON.parse(JSON.stringify(o));
const stamp=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(Math.floor(n%60)).padStart(2,'0');
const clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
function node(parent,tag,txt='',cls=''){
 const e=document.createElement(tag);e.className=cls;e.textContent=txt;parent.append(e);return e;
}
export function openTV({state,save,sound,finish,leave,broadcast=false,watch=false}){
 const f=state.tv29??=fresh(),held=new Set(),tiny=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const dlg=node(document.body,'dialog');dlg.id='tv29';dlg.setAttribute('aria-label','Бумажный лев ТВ');
 dlg.innerHTML=`<header><b><i>БЛ</i> ТЕЛЕЦЕНТР</b><span></span><button class="audio"></button><button class="close" aria-label="Закрыть">×</button></header>
 <article><canvas width="800" height="450" tabindex="0"></canvas>
 <section><small></small><h2></h2><p aria-live="polite"></p><div class="extra"></div><nav></nav><footer></footer>
 <output role="alert" hidden>Не удалось сохранить. Проверь место в браузере и другие вкладки игры.</output></section></article>`;
 const el=q=>dlg.querySelector(q),canvas=el('canvas'),c=canvas.getContext('2d'),nav=el('nav'),foot=el('footer'),extra=el('.extra');
 let stage='',view={},dead=false,age=0,time=0,last=performance.now(),frame,muted=!sound.userWantsMusic,epoch=0;
 let hot=null,voicePlayer=null,downloadURL=null,theme=null;
 const h={x:398,dir:1,walk:false},picked=()=>f.takes.find(a=>a.n===f.pick)||f.takes.at(-1);
 const ready=()=>[...f.ready,!!f.takes.length,!!f.final];
 const task=()=>{const j=ready().findIndex(x=>!x);return j<0?4:j;};
 clearTimeout(sound.resumeTimer);sound.stopMusic(true);
 const context=()=>{try{sound.ensureContext();return sound.ctx;}catch{return null;}};
 context();
 function beep(hz=820){if(!muted&&sound.ctx)sound.playPianoNote(hz,.24,.055);}
 function persist(){const ok=save()!==false;el('output').hidden=ok;return ok;}
 function release(){
  held.clear();h.walk=false;
  if(hot){hot.stop();hot=null;}
  if(downloadURL){URL.revokeObjectURL(downloadURL);downloadURL=null;}
  if(voicePlayer){voicePlayer.onerror=null;voicePlayer.pause();voicePlayer.removeAttribute('src');voicePlayer.load();voicePlayer=null;}
  theme?.release();theme=null;
 }
 function audioLabel(){el('.audio').textContent=muted?'Звук выкл.':'Звук вкл.';el('.audio').setAttribute('aria-pressed',String(!muted));}
 function say(title,desc){
  el('h2').textContent=title;el('p').textContent=desc;canvas.setAttribute('aria-label',title+'. '+desc);
 }
 function page(id,label,title,desc,handler){
  release();epoch++;stage=id;age=0;view=handler;dlg.dataset.stage=id;
  for(const a of [nav,foot,extra])a.replaceChildren();
  el('small').textContent=label;el('header span').textContent=broadcast?'31 ДЕК  /  ЭФИР':'29 ДЕК  /  '+(f.final?'УТВЕРЖДЕНО':'В ПРОИЗВОДСТВЕ');
  say(title,desc);dlg.scrollTop=0;el('section').scrollTop=0;canvas.focus({preventScroll:true});persist();
 }
 function btn(name,fn,primary=false,where=nav){
  const b=node(where,'button',name,primary?'primary':'');b.type='button';b.onclick=()=>fn();return b;
 }
 const aux=(name,fn)=>btn(name,fn,false,foot);
 const back=()=>aux('В коридор',hub);
 function pick(where,arr,value,set){
  arr.forEach((v,i)=>btn(v,()=>set(i),false,where).setAttribute('aria-pressed',String(value===i)));
 }
 function select(label,arr,value,set){
  const wrap=node(extra,'label',label,'field'),s=node(wrap,'select');
  for(const [i,v] of arr.entries()){const o=node(s,'option',v);o.value=i;o.selected=i===value;}
  s.onchange=()=>set(+s.value);return s;
 }
 function intro(){
  const next=()=>{f.intro++;if(f.intro<opening.length)intro();else hub();};
  page('intro','Специальное поручение  /  '+(f.intro+1)+' из 6',...opening[f.intro],{draw:motorcade,down:next});
  btn(f.intro===5?'В телецентр':'Дальше',next,true);aux('Сразу в студию',()=>{f.intro=6;hub();});
 }
 function hub(){
  const j=task(),done=ready(),enter=[dress,set,writer,brief,edit];
  let goal=null;
  function walk(i){
   if(i===4&&!f.takes.length){say('В монтажной пусто','Сначала загляни в съёмочный павильон и запиши дубль.');return;}
   goal=i;held.clear();canvas.focus({preventScroll:true});
  }
  page('hub','Студия 29  /  Бумажный лев ТВ',f.final?'Кассета хранится в монтажной':doors[j]+' · '+(j+1)+' / 5',f.final?'Пересъёмка не изменит эфир, пока ты не утвердишь новый монтаж.':prompts[j]+' Нажми на дверь или подойди стрелками и нажми пробел.',{
   draw:(c,t)=>foyer(c,t,h,done,goal??j),
   down:x=>walk(clamp(Math.round((x-87)/156),0,4)),
   key:k=>{if(k==='Space'||k==='Enter')walk(clamp(Math.round((h.x-87)/156),0,4));},
   tick:dt=>{
    const dir=+(held.has('ArrowRight')||held.has('KeyD'))- +(held.has('ArrowLeft')||held.has('KeyA'));
    if(dir)goal=null;
    const dx=goal==null?dir*80:pos[goal]-h.x;h.walk=!!dx;
    if(dx){h.dir=Math.sign(dx);h.x=clamp(h.x+h.dir*Math.min(Math.abs(dx),dt*474),40,762);}
    if(goal!=null&&Math.abs(pos[goal]-h.x)<2){const n=goal;goal=null;beep();enter[n]();}
   }
  });
  doors.forEach((v,i)=>btn((done[i]?'✓ ':'')+v,()=>walk(i),i===j));
  if(f.final)aux('▶ В эфире',()=>play(f.final,hub));
 }
 function dress(){
  const l=f.look;
  page('dress','01  /  Образ','Гримёрка','Собери образ. Примерять можно сколько угодно.',{draw:(c,t)=>makeup(c,t,l)});
  const grid=node(extra,'div','','choices');pick(grid,clothes,l.suit,i=>{l.suit=i;dress();});
  for(const [name,id,arr] of [['Волосы','hair',hair],['Украшения','jewel',jewelry],['Помада','lip',lipstick]])
   select(name,arr,l[id],i=>{l[id]=i;persist();});
  btn('На площадку →',()=>{f.ready[0]=true;set();},true);back();
 }
 function set(){
  page('set','02  /  Декорации',stages[f.look.set],'Посмотри в объектив и выбери фон для обращения.',{
   draw:(c,t)=>picture(c,t,f.look,{}, {title:'АНЯ  /  ПРОБА КАДРА'}),
   down:()=>{f.look.set=(f.look.set+1)%6;set();}
  });
  pick(node(extra,'div','','choices'),stages,f.look.set,i=>{f.look.set=i;set();});
  btn('К тексту →',()=>{f.ready[1]=true;writer();},true);aux('Гримёрка',dress);back();
 }
 function writer(){
  const i=f.part,ratingsNow=()=>ratings(f.choices);
  page('text','03  /  Редакция   ·   Фраза '+(i+1)+' из 8',lines[i][0],'Выбери вариант или отредактируй фразу прямо в суфлёре.',{draw:(c,t)=>newsroom(c,t,i,ratingsNow())});
  const field=node(extra,'textarea');field.rows=3;field.maxLength=160;field.value=f.script[i];field.setAttribute('aria-label','Моя фраза');
  const group=node(extra,'div','','options');
  function mark(){
   [...group.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(f.choices[i]===j)));
  }
  styles.forEach((name,j)=>{
   const b=btn(lines[i][j+1],()=>{field.value=f.script[i]=lines[i][j+1];f.choices[i]=j;mark();persist();},false,group);
   b.title=name;
  });mark();
  field.oninput=()=>{f.script[i]=field.value;f.choices[i]=4;mark();persist();};
  function turn(n){
   if(!field.value.trim()){field.focus();say(lines[i][0],'Заполни фразу или выбери готовый вариант.');return;}
   f.script[i]=field.value.trim();
   if(n===8)return proof();
   f.part=n;writer();
  }
  if(i)btn('← Назад',()=>turn(i-1));
  btn(i===7?'Вся речь':'Дальше →',()=>turn(i+1),true);
  if(i<7)aux('Вся речь',()=>turn(8));back();
 }
 function proof(){
  page('proof','Проверка суфлёра','Дорогие друзья…','Выбери строку для правки. Примерное время в кадре — '+stamp(f.script.reduce((a,b)=>a+timing(b),0))+'.',{draw:(c,t)=>newsroom(c,t,-1,ratings(f.choices))});
  const list=node(extra,'div','','proof');
  f.script.forEach((line,i)=>btn((i+1)+'. '+(line.trim()||'Заполни строку'),()=>{f.part=i;writer();},false,list));
  btn('Утвердить текст',()=>{
   const empty=f.script.findIndex(v=>!v.trim());if(empty>=0){f.part=empty;writer();return;}
   f.ready[2]=true;brief();
  },true);back();
 }
 function brief(){
  if(f.script.some(text=>!text.trim()))f.ready[2]=false;
  const missing=f.ready.indexOf(false);
  if(missing>=0){
   page('brief','04  /  Съёмка','Почти готовы',prompts[missing],{draw:(c,t)=>picture(c,t,f.look)});
   btn(doors[missing],[dress,set,writer][missing],true);back();return;
  }
  page('brief','04  /  Павильон А','Камера, мотор!','Следи за помехой в кадре. Выбери реакцию, затем в зелёной зоне переключи строку пробелом. Пропущенные шутки останутся в дубле. Голос добавим в монтажной.',{draw:(c,t)=>picture(c,t,f.look,{}, {title:'КАМЕРА 01'})});
  btn('Начать дубль',shoot,true);aux('Текст',proof);aux('Декорации',set);
  if(f.takes.length)aux('В монтажную',edit);back();
 }
 function shoot(){
  const take={n:f.serial+1,look:{...f.look},lines:f.script.slice(),cuts:[],events:[],duration:0,edit:{style:0,title:'АНЯ',titles:true,music:true,hideDog:false}};
  const order=cues.map((_,i)=>i);
  for(let i=7;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]];}
  let i=0,elapsed=0,paused=false,ev,holdAt=0;
  const ratio=()=>elapsed/timing(take.lines[i]);
  function next(){
   elapsed=0;take.cuts.push(take.duration);ev={kind:order[i],fix:null,hit:false};
   take.events.push(ev);say('Суфлёр · '+(i+1)+' / 8',take.lines[i]);hint.textContent='Приготовься…';
   hint.className='signal';controls.forEach(b=>b.disabled=false);bar.style.width='0%';
  }
  function advance(auto=false){
   if(paused)return;
   if(!auto&&ratio()<.62){hint.textContent='Ещё рано. Дождись зелёной зоны.';return;}
   ev.hit=!auto&&ratio()<=.96;
   ev.span=Math.min(1,ratio());
   take.duration+=elapsed;
   if(++i===8){
    f.serial=take.n;f.pick=take.n;f.takes.push(take);beep(960);edit();return;
   }
   next();
  }
  function react(j){
   if(paused||ev.fix!=null)return;
   if(ratio()<.12){hint.textContent='Жди помеху в кадре.';return;}
   if(responses[j]!==cues[ev.kind][1]){hint.textContent='Попробуй «'+cues[ev.kind][1]+'»';return;}
   if(ev.kind===4)el('p').textContent=take.lines[i];
   ev.fix=ratio();controls.forEach(b=>b.disabled=true);hint.textContent=ratio()>=.62?'Сейчас! Пробел или «Следующая строка»':'✓ Держишь кадр. Теперь следи за полоской.';beep(660);
  }
  function pause(force=false){
   if(!paused)holdAt=time;
   paused=force||!paused;pauseButton.textContent=paused?'Продолжить':'Пауза';held.clear();
   if(paused)hint.textContent='Пауза. Суфлёр остановлен.';
   else if(ratio()>=.62)hint.textContent='Сейчас! Пробел или «Следующая строка»';
   else hint.textContent=ratio()>=.12&&ev.fix==null?cues[ev.kind][0]+' → '+cues[ev.kind][1]:'Следи за полоской.';
   canvas.focus({preventScroll:true});
  }
  page('shoot','04  /  Дубль '+take.n,'','',{
   draw:(c,t)=>picture(c,paused?holdAt:t,take.look,{ev,i,ratio:ratio(),shooting:true,talk:!paused}),
   tick:dt=>{
    if(paused)return;
    const prev=ratio();elapsed+=dt;const v=ratio();bar.style.width=Math.min(100,v*100)+'%';
    if(prev<.12&&v>=.12){
     hint.textContent=cues[ev.kind][0]+' → '+cues[ev.kind][1];
     if(ev.kind===4)el('p').textContent='Отварите три картофелины. Добавьте зелёный горошек…';
    }

    if(prev<.62&&v>=.62){hint.textContent='Сейчас! Пробел или «Следующая строка»';hint.className='signal go';}
    if(v>=1)advance(true);
   },
   key:k=>{if(k==='KeyP')pause();else if(k==='Space'||k==='Enter')advance();else if(/^Digit[1-4]$/.test(k))react(+k.slice(-1)-1);},
   blur:()=>pause(true)
  });
  const hint=node(extra,'div','','signal'),bar=node(node(extra,'div','','meter'),'div');
  const controls=responses.map((v,j)=>btn((j+1)+' · '+v,()=>{react(j);canvas.focus({preventScroll:true});}));
  btn('Следующая строка',advance,true);
  const pauseButton=aux('Пауза',()=>pause());aux('Переснять',brief);next();
 }
 function edit(){
  const take=picked();if(!take)return hub();
  const cfg=take.edit,beats=take.events.filter(e=>e.hit).length,fixes=take.events.filter(e=>e.fix!=null).length;
  const length=stamp(take.voice?.duration||take.duration);
  page('edit','05  /  Монтажная','Дубль №'+take.n+' · '+length,(take.voice?'Голос записан. ':'Без голоса. ')+'Суфлёр '+beats+'/8 · Реакции '+fixes+'/8. '+(fixes===8?'Лев требует премию.':cues[take.events.find(e=>e.fix==null).kind][2]),{draw:(c,t)=>control(c,t,take)});
  const strip=node(extra,'div','','strip');
  for(const a of f.takes){
   const b=btn('№'+a.n+(a.voice?' ●':'')+(f.final?.n===a.n?' ★':''),()=>{f.pick=a.n;edit();},false,strip);
   b.setAttribute('aria-pressed',String(take===a));b.title=stages[a.look.set]+' · '+clothes[a.look.suit];
  }
  select('Заставка',formats,cfg.style,j=>{cfg.style=j;persist();});
  const field=node(node(extra,'label','Подпись','field'),'input');field.maxLength=29;field.value=cfg.title;field.oninput=()=>{cfg.title=field.value;persist();};
  const toggles=node(extra,'div','','choices');
  for(const [key,name] of [['titles','Титры'],['music','8 бит'],['hideDog','Убрать Сильву']]){
   const b=btn('',()=>{cfg[key]=!cfg[key];sync();persist();},false,toggles);
   function sync(){b.textContent=(cfg[key]?'✓ ':'')+name;b.setAttribute('aria-pressed',String(!!cfg[key]));}sync();
  }
  btn('▶ Просмотр',()=>play(take,edit));btn(take.voice?'Мой голос':'Записать голос',voiceRoom);
  btn('Утвердить эфир',approve,true);
  aux('По сценам',()=>scenes(take));aux('Новый дубль',brief);aux('Изменить образ',dress);aux('Убрать дубль',()=>discard(take));back();
  if(f.final)aux('Готовая кассета',cassette);
 }
 async function collect(id){
  if(id&&f.final?.voice?.id!==id&&!f.takes.some(a=>a.voice?.id===id))await eraseVoice(id);
 }
 function scenes(take,i=0){
  const cfg=take.edit,hidden=cfg.hidden??=[],ev=take.events[i];
  const cut=hidden.includes(i),dog=ev.kind===0&&cfg.hideDog;
  page('scenes','Монтаж по строкам  /  '+(i+1)+' из 8',cues[ev.kind][0],
   take.lines[i]+'\n'+(cut||dog?'Помеха скрыта. ':'Помеха в кадре. ')+(ev.hit?'Суфлёр вовремя.':'Суфлёр без подсказки.'),{
    draw:(c,t)=>picture(c,t,take.look,{ev,i,ratio:(age%3)/3,talk:true},cfg)
   });
  const row=node(extra,'div','','shots');
  take.events.forEach((v,n)=>{
   const icon=hidden.includes(n)||v.kind===0&&cfg.hideDog?'○':'●';
   const b=btn((n+1)+' '+icon,()=>scenes(take,n),false,row);
   b.setAttribute('aria-pressed',String(n===i));b.title=cues[v.kind][0];
  });
  btn(dog?'Вернуть Сильву':cut?'Вернуть помеху':'Убрать помеху',()=>{
   if(dog)cfg.hideDog=false;
   if(cut)hidden.splice(hidden.indexOf(i),1);else if(!dog)hidden.push(i);
   scenes(take,i);
  });
  btn('Готово',edit,true);aux('▶ Весь дубль',()=>play(take,()=>scenes(take,i)));
 }
 function discard(take,onlyVoice=false){
  const approved=f.final?.voice?.id&&take.voice?.id===f.final.voice.id;
  page('discard','Монтажная','Удалить '+(onlyVoice?'озвучку':'дубль №'+take.n)+'?',approved&&onlyVoice?'Эта запись звучит в утверждённом эфире. Если удалить голос, кассета останется с текстом.':'Это действие нельзя отменить. Утверждённая версия сохранится.',{draw:(c,t)=>control(c,t,take)});
  btn('Отмена',edit,true);
  btn('Удалить',async()=>{
   const id=take.voice?.id;
   if(id&&(!approved||onlyVoice)){
    try{await eraseVoice(id);}catch{say('Не удалось удалить голос','Проверь доступ к хранилищу и повтори.');return;}
    if(approved)delete f.final.voice;
    delete take.voice;
   }
   if(!onlyVoice){f.takes=f.takes.filter(a=>a!==take);f.pick=f.takes.at(-1)?.n||0;}
   persist();if(!dead)edit();
  });
 }
 function approve(){
  const take=picked();
  page('approve','Контрольная копия','Отправить в эфир на 31 декабря?',stages[take.look.set]+' · '+clothes[take.look.suit]+(take.voice?' · С голосом':' · Только текст')+'. Кассета остаётся в этом браузере. '+(f.final?'Новая версия заменит утверждённую.':''),{draw:(c,t)=>picture(c,t,take.look,{talk:true},take.edit)});
  btn('Да, в эфир!',()=>{
   const old=f.final;f.final=clone(take);
   if(!persist()){f.final=old;return;}
   collect(old?.voice?.id).catch(()=>{});
   finish();cassette();
  },true);btn('Проверить',()=>play(take,approve));aux('Назад',edit);
 }
 function cassette(){
  page('tape','Кассета №'+f.final.n+'  /  31 декабря','Эфир назначен на 23:59','Лев: увидит весь город.\nАня: блядь.\nВ последний день декабря открой станцию №31 в этом браузере. Эфир начнётся по игровым часам.',{draw:(c,t)=>tapeArt(c,t,f.final)});
  btn('▶ Посмотреть',()=>play(f.final,cassette),true);btn('В монтажную',edit);btn('На карту',exit);back();
  if(f.final.voice)aux('Голос кассеты',()=>savedVoice(f.final));
 }
 function file(blob){
  downloadURL=URL.createObjectURL(blob);
  const a=node(foot,'a','Скачать голос');a.href=downloadURL;a.download=fileName(blob);
 }
 async function savedVoice(take){
  page('savedVoice','Личная запись','Голос кассеты','Хранится на этом устройстве. Удаление выключит голос и в дубле с тем же файлом.',{draw:(c,t)=>control(c,t,take)});
  btn('Назад',cassette,true);
  const id=take.voice.id,token=epoch;
  btn('Удалить голос…',()=>{
   page('discard','Кассета','Удалить голос с устройства?','Из кассеты и соответствующего дубля исчезнет звуковая дорожка. Текст и картинка останутся.',{draw:(c,t)=>control(c,t,take)});
   btn('Отмена',cassette,true);
   btn('Удалить',async()=>{
    try{await eraseVoice(id);}catch{say('Ошибка удаления','Проверь хранилище браузера.');return;}
    for(const a of [f.final,...f.takes])if(a?.voice?.id===id)delete a.voice;
    persist();if(!dead)cassette();
   });
  });
  const blob=await readVoice(id).catch(()=>null);if(token===epoch&&blob)file(blob);
 }
 function voiceRoom(){
  const take=picked(),ok=voiceOK();
  page('voice','Звукозапись  /  №'+take.n,'Озвучить обращение',ok?'До 2 минут. Читай текст и переключай строки пробелом. Можно говорить своими словами. Микрофон включится только по кнопке. Запись хранится в этом браузере.':'В этом браузере запись недоступна. Можно оставить обращение с титрами.',{draw:(c,t)=>control(c,t,take)});
  if(ok)btn(take.voice?'Записать заново':'Включить микрофон',begin,true);
  if(take.voice){
   btn('▶ Прослушать',()=>play(take,voiceRoom));aux('Удалить озвучку',()=>discard(take,true));
   const token=epoch;readVoice(take.voice.id).then(b=>{if(token===epoch&&b)file(b);}).catch(()=>{});
  }
  btn('К монтажу',edit);
 }
 async function begin(){
  const take=picked();
  page('access','Звукозапись','Разреши доступ к микрофону','Запись начнётся после разрешения. Камера не используется.',{draw:(c,t)=>control(c,t,take)});
  btn('Отмена',voiceRoom);
  const token=epoch;
  const mic=hot=recorder(context());
  try{await mic.begin(()=>{if(hot===mic)end();});}catch(e){
   if(epoch!==token)return;
   hot=null;
   const why=e.name==='NotAllowedError'?'Браузер не разрешил доступ. Можно разрешить микрофон в настройках сайта или продолжить без голоса.':e.name==='NotFoundError'?'Микрофон не найден. Подключи его и попробуй снова.':'Проверь микрофон и доступ к хранилищу браузера. Можно продолжить без записи.';
   voiceRoom();say('Микрофон выключен',why);return;
  }
  if(epoch!==token)return;
  // Transfer ownership across the screen change without closing the new stream.
  hot=null;
  let i=0,level=0,ending=false;
  const marks=[0],envelope=[];
  function advance(){
   if(i>=take.lines.length-1||ending)return;
   marks.push(mic.elapsed());i++;say('Строка '+(i+1)+' / 8',take.lines[i]);peek.textContent=i<7?'Далее — '+take.lines[i+1]:'Это последняя строка. Нажми «Стоп», когда закончишь.';
   if(i===take.lines.length-1){more.hidden=true;stop.className='primary';}
  }
  async function end(){
   if(ending||hot!==mic)return;
   ending=true;
   const duration=mic.elapsed(),result=mic.stop();hot=null;
   page('saving','Микрофон выключен','Собираю запись…','Минуточку.',{draw:(c,t)=>control(c,t,take)});
   const current=epoch;
   try{
    const blob=await result;
    if(epoch!==current)return;
    if(!blob?.size||duration<.35){voiceRoom();say('Слишком коротко','Попробуй записать ещё раз.');return;}
    const cuts=take.lines.map((l,n)=>n<marks.length?marks[n]:marks.at(-1)+(duration-marks.at(-1))*(n-marks.length+1)/(take.lines.length-marks.length+1));
    review(blob,{id:Date.now().toString(36)+'-'+Math.random().toString(36).slice(2),duration,cues:cuts,levels:envelope},take);
   }catch{if(epoch===current){voiceRoom();say('Дорожка не записалась','Предыдущая версия осталась на месте. Проверь микрофон и попробуй ещё раз.');}}
  }
  page('record','● Запись голоса','Строка 1 / 8',take.lines[0],{
   tick:()=>{
    const secs=mic.elapsed();level=mic.level();
    if(envelope.length<=Math.floor(secs*12))envelope[Math.floor(secs*12)]=Math.round(100*level);
    const msg='● REC   '+stamp(secs)+' / 02:00';if(el('small').textContent!==msg)el('small').textContent=msg;
    if(secs>=120)end();
   },draw:(c,t)=>control(c,t,take,level),key:k=>{if(k==='Space'||k==='Enter')advance();},end
  });
  hot=mic;
  const peek=node(extra,'div','Далее — '+take.lines[1],'peek');
  const more=btn('Следующая строка',()=>{advance();canvas.focus({preventScroll:true});},true);
  const stop=btn('■ Стоп',end);aux('Отменить запись',voiceRoom);
  sound.ctx?.resume().catch(()=>{});
 }
 function review(blob,voice,take){
  const candidate={...take,voice};
  page('review','Микрофон выключен · '+stamp(voice.duration),'Оставить эту озвучку?','Прослушай дорожку. До сохранения прежняя озвучка остаётся в дубле.',{draw:(c,t)=>control(c,t,candidate)});
  btn('▶ Прослушать',()=>play(candidate,()=>review(blob,voice,take),blob));
  const accept=btn('Сохранить голос',async()=>{
   const token=epoch;accept.disabled=true;
   try{
    await writeVoice(voice.id,blob);
    if(token!==epoch){await collect(voice.id);return;}
    const old=take.voice;take.voice=voice;
    if(!persist()){take.voice=old;await collect(voice.id);accept.disabled=false;return;}
    collect(old?.id).catch(()=>{});edit();
   }catch{if(token===epoch){accept.disabled=false;say('Не удалось сохранить','Возможно, мало места. Скачай запись или попробуй снова.');}}
  },true);
  aux('Перезаписать',begin);aux('Не сохранять',voiceRoom);file(blob);
 }
 function audience(){
  page('audience','31 декабря  /  За минуту до полуночи','Весь город у экранов','На кухнях затихли разговоры. Никита нашёл пульт. Лев попросил Сильву не лаять хотя бы первую минуту.',{draw:(c,t)=>{
   const a=tiny?5:age;
   cityViewers(c,t,a);
   if(state.feast30?.done&&a>2.65){
    c.save();c.globalAlpha=Math.min(1,(a-2.65)/1.85);
    c.beginPath();c.ellipse(252,411,182,52,0,0,Math.PI*2);c.clip();
    c.translate(56,354);c.scale(.49,.25);feastTable(c,t,state.feast30);c.restore();
   }
  }});
  btn('Включить обращение',()=>play(f.final,celebrate),true);aux('К титрам',()=>exit(true));
 }
 function celebrate(){
  let bell=-1;
  page('fireworks','00:00  /  1 января 2027','С Новым годом, Аня!','Лев: и ни один телевизор не выключили. Даже в промзоне.\nЗа окном уже январь.',{
   draw:(c,t)=>livingRoom(c,t,'fireworks'),
   tick:()=>{const n=Math.floor(age/.65);if(n<12&&n!==bell){bell=n;beep(523.25);}}
  });
  btn('Дальше →',()=>exit(true),true);aux('Повторить эфир',audience);
 }
 async function play(take,backTo,blob=null){
  let posNow=0,waiting=true,paused=false,ended=false,lastLine=-1,warning='',frozen=0;
  const length=take.voice?.duration||take.duration;
  const ctx=context(),cfg=take.edit;
  function refresh(){
   const stampText=stamp(posNow)+' / '+stamp(length);
   if(timer.textContent!==stampText)timer.textContent=stampText;seek.value=posNow;
   const q=story(take,posNow);
   if(lastLine===q.i)return;
   lastLine=q.i;
   el('p').textContent=take.lines[q.i];
   el('small').textContent=(warning||'БЛ ТВ   /   '+formats[cfg.style])+'   ·   '+(q.i+1)+'/8';
   if(broadcast){
    const comments=['Лев убавляет свет.','Никита замирает с мандарином.','В редакции все у экрана.',
     'Сильва прислушивается.','В соседнем доме открывают окно.','На кухне перестали звенеть ложки.',
     'Кто-то уже поднял бокал.','Город аплодирует!'];
    const line=take.lines[q.i].toLowerCase();
    el('h2').textContent=line.includes('никит')?'Никита делает вид, что не слышал.':line.includes('сильв')?'Сильва подняла уши.':line.includes('льв')?'Лев довольно поправил галстук.':comments[q.i];
   }
  }
  function finishPlayback(){
   ended=true;paused=true;voicePlayer?.pause();theme?.stop();button.textContent='↻ Ещё раз';
   if(broadcast)celebrate();
  }
  function toggle(){
   if(waiting)return;
   if(ended){posNow=0;lastLine=-1;ended=false;if(voicePlayer)voicePlayer.currentTime=0;}
   paused=!paused;button.textContent=paused?'▶ Продолжить':'Ⅱ Пауза';
   if(paused){theme?.stop();voicePlayer?.pause();}
   else {if(!muted)theme?.play(posNow);voicePlayer?.play().catch(blocked);}
  }
  function blocked(){
   if(token!==epoch)return;
   if(voicePlayer?.error){silent('Голос недоступен');return;}
   if(paused)return;
   paused=true;theme?.stop();button.textContent='▶ Воспроизвести';el('small').textContent='Нажми «Воспроизвести» для запуска звука';
  }
  function silent(reason){
   if(token!==epoch||dead)return;
   if(voicePlayer){voicePlayer.pause();voicePlayer.onerror=null;voicePlayer=null;}
   warning=reason;lastLine=-1;refresh();
  }
  function mix(){
   if(voicePlayer)voicePlayer.muted=muted;
   if(!muted&&!paused&&!waiting)theme?.play(posNow);else theme?.stop();
  }
  page('play','Контрольный просмотр',broadcast?'Город смотрит':'Дубль №'+take.n,'Загрузка…',{
   draw:(c,t)=>{
    const q=story(take,posNow),level=take.voice?.levels?.[Math.floor(posNow*12)];
    picture(c,posNow,take.look,{...q,talk:!paused&&!waiting&&(level==null||level>2)},cfg);
    const {box,sign,text,star}=brush(c);
    if(posNow<Math.min(1.6,length*.25)&&!waiting){
     c.save();c.globalAlpha=clamp(1.6-posNow,0,1);
     box([navyColor,'#4c243a','#153c44'][cfg.style],0,0,800,450);
     for(let i=0;i<42;i++)star('#ffd796',i*139%800,(i*39+posNow*30)%450,3+i%5);
     text('Б У М А Ж Н Ы Й   Л Е В   Т В',400,140,21,'#ffd796','monospace');
     const caption=cfg.title||'АНЯ';
     text(caption,400,233,Math.min(38,Math.floor(845/caption.length)),'#fff2dc');
     text('31 ДЕКАБРЯ   /   23:59',400,305,23,'#ffd796','monospace');c.restore();
    }
    if(ended)sign('КОНЕЦ ЗАПИСИ',400,205,252);
   },
   tick:dt=>{
    if(waiting||paused)return;
    if(voicePlayer){
     const n=voicePlayer.currentTime;frozen=n===posNow?frozen+dt:0;
     posNow=n;
     if(voicePlayer.ended){finishPlayback();return;}
     if(frozen>4)silent('Звук прервался');
    }else posNow+=dt;
    posNow=Math.min(posNow,length);refresh();
    if(posNow>=length&&!voicePlayer)finishPlayback();
   },
   blur:()=>{if(!waiting&&!paused)toggle();},mix,
   key:k=>{if(k==='Space')toggle();}
  });
  const token=epoch;
  const seek=node(extra,'input');seek.type='range';seek.min=0;seek.max=length;seek.step=.05;seek.value=0;seek.setAttribute('aria-label','Позиция в записи');
  const timer=node(extra,'b','0:00','timer');
  const button=btn('Ⅱ Пауза',toggle);
  btn(broadcast?'К курантам':'Назад',backTo,true);
  seek.oninput=()=>{
   if(waiting)return;
   const dest=+seek.value;
   if(voicePlayer)try{voicePlayer.currentTime=dest;}catch{return;}
   posNow=dest;ended=false;lastLine=-1;refresh();mix();
   button.textContent=paused?'▶ Продолжить':'Ⅱ Пауза';
  };
  if(take.voice&&!blob)blob=await readVoice(take.voice.id).catch(()=>null);
  if(token!==epoch)return;
  if(cfg.music&&ctx)theme=soundtrack(ctx,!!blob);
  if(blob){
   downloadURL=URL.createObjectURL(blob);voicePlayer=new Audio(downloadURL);
   voicePlayer.onerror=()=>silent('Голос не воспроизвёлся');
   voicePlayer.muted=muted;voicePlayer.play().catch(blocked);
  }else if(take.voice)warning='Нет файла голоса · показан текст';
  waiting=false;mix();refresh();
 }
 const navyColor='#121a31';
 function escape(){
  if(stage==='record'){view.end();return;}
  if(stage==='saving')return;
  if(stage==='play'){nav.querySelector('.primary').click();return;}
  if(stage==='discard'){edit();return;}
  if(['voice','review','access','approve'].includes(stage)){edit();return;}
  if(stage==='shoot'){brief();return;}
  if(['dress','text','proof','brief','set','edit'].includes(stage)){hub();return;}
  exit();
 }
 function exit(proceed=false){
  if(dead)return;dead=true;epoch++;cancelAnimationFrame(frame);release();persist();
  window.removeEventListener('blur',blur);window.removeEventListener('pagehide',unload);document.removeEventListener('visibilitychange',hide);
  dlg.close();dlg.remove();if(!broadcast&&sound.userWantsMusic)sound.startMusic();leave(proceed);
 }
 function blur(){held.clear();view.blur?.();}
 function hide(){
  if(!document.hidden)return;
  blur();if(stage==='record')view.end();else if(stage==='access')voiceRoom();
 }
 function unload(){exit();}
 dlg.onkeydown=e=>{
  e.stopPropagation();
  if(e.code==='Escape'){e.preventDefault();if(!e.repeat)escape();return;}
  if(e.target.matches('input,textarea,select')||e.ctrlKey||e.altKey||e.metaKey)return;
  if(e.target.closest('button,a')&&['Space','Enter'].includes(e.code))return;
  if(!['Space','Enter','ArrowLeft','ArrowRight','KeyA','KeyD','KeyP'].includes(e.code)&&!e.code.startsWith('Digit'))return;
  e.preventDefault();held.add(e.code);if(e.repeat)return;
  if(view.key)view.key(e.code);
  else if(['Space','Enter'].includes(e.code))nav.querySelector('.primary')?.click();
 };
 dlg.onkeyup=e=>held.delete(e.code);
 dlg.oncancel=e=>{e.preventDefault();escape();};
 canvas.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return;
  const b=canvas.getBoundingClientRect();canvas.focus({preventScroll:true});
  view.down?.((e.clientX-b.left)*800/b.width,(e.clientY-b.top)*450/b.height);
 };
 el('.close').onclick=()=>{if(stage==='record')view.end();else if(stage!=='saving')exit();};
 el('.audio').onclick=()=>{muted=!muted;context();audioLabel();view.mix?.();canvas.focus({preventScroll:true});};
 function render(now){
  if(dead)return;
  const dt=document.hidden?0:Math.min((now-last)/1000,.1);last=now;age+=dt;time+=dt;
  view.tick?.(dt);if(dead)return;
  c.save();view.draw(c,tiny?0:time);c.restore();
  frame=requestAnimationFrame(render);
 }
 window.addEventListener('blur',blur);window.addEventListener('pagehide',unload);document.addEventListener('visibilitychange',hide);
 dlg.showModal();audioLabel();
 if(broadcast)audience();else if(watch&&f.final)play(f.final,hub);else if(f.intro<opening.length)intro();else if(f.final)cassette();else hub();
 frame=requestAnimationFrame(render);
}
