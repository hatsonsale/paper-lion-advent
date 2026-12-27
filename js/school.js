import {academy} from './term.js?v=97';
import {makeEffects} from './magicFx.js?v=95';
import {renderer} from './watercolor.js?v=76';
import {mailCount,mailArt,tickMail,flightPath} from './broom.js?v=95';
import {drawPaperLionSprite} from './sprites.js?v=57';
import {makeSchool,clamp,houses,wands,spells,questions,suggestion,rooms,memories,follow,
  gridXY,libraries,beam,mirrorHint,firstMask,gateY,gates,recipe,ingredients,turnAngle} from './magicRules.js?v=96';
import {pen,ink,gold,castle,pupil,hat,hall,doors,owl,snow,flag,chamber,express,envelope,invitation,celebration,commonRoom,wandShop,sparkle} from './magicArt.js?v=95';
import {archive,greenhouse,glyph,mirrors,flightArt,kettle,tower,memento,prize} from './practicalArt.js?v=96';

const prologue=[
  ['Воскресенье, 27 декабря','На обратной стороне вчерашнего чека проступил адрес. «Ане. Москва. У фонаря, где она сейчас стоит».'],
  ['Бумажный лев','Почта сообщает, что письмо задержалось совсем чуть-чуть. На несколько лет.'],
  ['Аня','Лев, я вообще-то не поттерман. Там хоть без вступительных?'],
  ['Бумажный лев','Меня приняли как школьную принадлежность. Поехали, поезд уже подали!']
];
const ending=[
  ['Окно домой','Вместо грозного зверя из палочки вылетела корги. Первым делом она проверила, нет ли на подоконнике чего-нибудь съедобного.'],
  ['Бумажный лев','Так вот кто охраняет твои хорошие воспоминания. И почему от них пахнет сосисками.'],
  ['от Никиты','ань, я подумал, что нам с тобой вполне хватило бы одного вечера в хогвартсе. особенно если оттуда можно открыть окно и позвать сильву.']
];
const lessonEnd=[
  ['Свет пойман','Луч свернулся в маленькую звезду. Её хватит, чтобы зажечь окно в башне. Лев попросил оставить немного на дорогу.'],
  ['Книга на месте','Из переплёта выпала страница. «Репаро. Для окон, разбитых ветром, временем и неудачными опытами».'],
  ['Первый снег','Из котла повалили хлопья. Один сел Льву на нос. Зелье готово. Осторожно, оно проявляет воспоминания!']
];
const arrows={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1],KeyA:[-1,0],KeyD:[1,0],KeyW:[0,-1],KeyS:[0,1]};
const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const stageLabel=['Свет','Страница','Зелье'];
export function nightSchool({direct=false,state,save:saveGame,sound,finish,leave}){
  const f=state.school27??=makeSchool();
  const picture=state.flood23?.art;
  const globe=state.mall26?.bought?.[1]?.model;
  const keepsakes={stars:state.saturday19?.stars||[],picture,globe,paint:picture?renderer():null};
  const hasMemory=i=>i<3||i===3&&picture||i===4&&globe;
  if(f.memory!=null&&!hasMemory(f.memory))f.memory=0;
  f.traces??={};
  const dlg=document.createElement('dialog');dlg.id='school27';dlg.setAttribute('aria-label','Хогвартс. Окно домой');
  dlg.innerHTML=`<article><header><div><small>27 ДЕКАБРЯ</small><b>Хогвартс</b></div>
    <div class="progress27" aria-label="Получено"></div>
    <button class="audio"></button><button class="close" aria-label="На карту" title="На карту">×</button></header>
    <canvas width="640" height="360" tabindex="0" aria-label="Вечернее отделение Хогвартса"></canvas>
    <div class="save27" role="status" hidden></div><section><h2></h2><p aria-live="polite"></p><nav></nav><footer></footer></section></article>`;
  document.body.append(dlg);
  const el=q=>dlg.querySelector(q),canvas=el('canvas'),c=canvas.getContext('2d'),nav=el('nav'),foot=el('footer');
  const held=new Set(),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hero={x:320,y:297,walk:0,dir:1,focus:-1},g={wand:f.wand,n:0,spell:0,tip:null};
  let mode='',t=0,enter=0,last=performance.now(),frame,dead=false,muted=!sound.userWantsMusic;
  let destination=null,pointer=null,prev=null,focusedHouse=0,choice=0,selectingAgain=false,lesson=-1;
  let afterCast=null,nextBeat=0,beat=0;
  const cache=new Map();
  clearTimeout(sound.resumeTimer);sound.stopMusic(true);sound.ensureContext();
  const fx=makeEffects(sound.ctx);
  function note(n,d=.65,v=.052,delay=0){
    if(!muted&&!document.hidden)sound.playPianoNote(440*2**((n-69)/12),d,v,delay);
  }
  function shine(){[64,71,78,83].forEach((n,j)=>note(n,1.12,.044,j*.094));}
  function music(){
    if(muted||document.hidden||t<nextBeat)return;
    // An original slow glass-and-bass pulse, using the game's own instrument.
    const voicings=[[45,64,71,72,76],[41,60,67,69,76],[48,67,71,74,79],[43,62,69,71,74]];
    const chord=voicings[Math.floor(beat/8)%4],q=beat%8;
    if(q===0)note(chord[0],3.7,.039);
    if(q!==5)note(chord[[1,3,2,4,3,1,2,3][q]]+(q===3&&beat%16===3?12:0),1.85,.022);
    nextBeat=t+(q===3||q===7?.94:.54);beat++;
  }
  function audio(){fx.enable(!muted);el('.audio').textContent=muted?'Звук выкл.':'Звук вкл.';el('.audio').setAttribute('aria-pressed',String(!muted));}
  function stop(){
    held.clear();destination=null;hero.walk=0;pointer=null;prev=null;g.tip=null;g.lastAngle=null;
    if(g.book)g.book.aim=null;
  }
  function save(){
    const saved=saveGame();
    const warning=el('.save27');
    warning.hidden=saved!==false;
    if(!warning.hidden)warning.textContent='Не удалось сохранить урок. Проверь, не открыта ли игра в другой вкладке и доступно ли хранилище браузера.';
  }
  function status(){
    const h=houses[f.house];dlg.style.setProperty('--trim',h?.trim||gold);
    el('header b').textContent=h?h.name:'Хогвартс';
    const meter=el('.progress27');meter.replaceChildren();
    stageLabel.forEach((v,i)=>{
      const part=document.createElement('span');part.textContent=(f.passes.includes(i)?'✦ ':'◇ ')+v;
      if(f.passes.includes(i))part.className='earned';meter.append(part);
    });
    meter.hidden=f.house==null;meter.setAttribute('aria-label','Собрано '+f.passes.length+' из 3');
  }
  function say(name,line){
    el('h2').textContent=name;el('p').textContent=line;canvas.setAttribute('aria-label',name+'. '+line);
  }
  function page(id,name,line){
    stop();delete dlg.dataset.termCast;mode=id;enter=t;dlg.dataset.stage=id;nav.replaceChildren();foot.replaceChildren();
    fx.scene(mode);say(name,line);status();dlg.scrollTop=0;el('section').scrollTop=0;canvas.focus({preventScroll:true});save();
  }
  function button(text,action,main=false,host=nav){
    const b=document.createElement('button');b.textContent=text;b.type='button';
    if(main)b.className='primary';b.onclick=action;host.append(b);return b;
  }
  function extra(text,fn){return button(text,fn,false,foot);}
  function primary(text,fn){return button(text,fn,true);}
  function back(){extra('В Большой зал',hub);}
  function intro(){
    page('letter',...prologue[f.intro]);
    if(f.intro===0&&!state.mall26?.done)say('Воскресенье, 27 декабря','На конверте проступил адрес. «Ане. Москва. У фонаря, где она сейчас стоит».');
    primary(['Сломать печать','Достать билеты','Что скажет Лев?','Сесть в поезд'][f.intro],()=>{
      note(64+f.intro*3);
      if(++f.intro===prologue.length)ride();else intro();
    });
  }
  function ride(){
    page('train','Вечерний экспресс','Лев: на билете написано «без пересадок». Никита всё равно успел прислать, как тут можно срезать.');
    primary('Выглянуть в окно',arrival);
  }
  function arrival(){
    page('arrival','Хогвартс · Вечернее отделение','В самой высокой башне есть окно. Каждый видит в нём свой дом. Ветер выбил звезду из рамы, и окно погасло. Поможем его зажечь?');
    primary('Войти в замок',()=>{
      if(f.trained){hub();return;}
      f.arrived=true;selectingAgain=false;ceremony();
    });
  }
  function ceremony(){
    focusedHouse=f.answers.at(-1)??null;
    page('hat','Распределение','На полях шляпы вышито небо. Ответь на три вопроса, и звёзды подскажут факультет. Последнее слово за тобой.');
    primary('Примерить шляпу',quiz);
    if(selectingAgain)back();
  }
  function quiz(){
    if(f.answers.length>=questions.length){recommend();return;}
    const j=f.answers.length,[q,opts]=questions[j];
    page('quiz','Шляпа созвездий · '+(j+1)+' / 3',q);
    opts.forEach(([text,id])=>button(text,()=>{
      focusedHouse=id;f.answers.push(id);note(63+id*3);quiz();
    }));
    if(j)extra('Изменить ответ',()=>{f.answers.pop();focusedHouse=f.answers.at(-1)??null;quiz();});
    if(selectingAgain)back();
  }
  function recommend(){
    focusedHouse=suggestion(f.answers);
    page('suggest','Звёзды выбирают · '+houses[focusedHouse].name,houses[focusedHouse].answer);
    primary('Согласиться',accept);
    button('Выбрать самой',()=>housesMenu(focusedHouse));
    extra('Ответить заново',()=>{f.answers=[];ceremony();});
    if(selectingAgain)back();
  }
  function housesMenu(k){
    focusedHouse=k;const h=houses[k];
    page('houses',h.name+' · '+h.quality,h.room);
    houses.forEach((v,i)=>{
      const b=button(v.name,()=>housesMenu(i));b.style.borderBottom='4px solid '+v.light;
      b.setAttribute('aria-pressed',String(i===k));
    });
    button('Выбираю '+h.name,accept,true,foot);
    extra('Пройти распределение',()=>{f.answers=[];ceremony();});if(f.house!=null)back();
  }
  function accept(){
    f.house=focusedHouse;selectingAgain=false;shine();
    page('joined',houses[f.house].name,'Аня получает мантию и шарф. Лев: а мне можно шарф поменьше? Примерно с закладку.');
    primary(f.wand==null?'За палочкой':'Вернуться в зал',()=>f.wand==null?shop(0):hub());
  }
  function shop(k){
    choice=k;const w=wands[k];
    page('wand',w.name+' · '+w.stone,w.trait+' Выбери палочку и попробуй взмах.');
    wands.forEach((v,i)=>button(v.name,()=>shop(i)).setAttribute('aria-pressed',String(i===k)));
    button('Взять палочку',()=>{
      f.wand=k;g.wand=k;note(72+3*k);
      if(f.trained)hub();else unlock();
    },true,foot);
    if(f.wand!=null&&f.trained)back();
  }
  function unlock(){
    cast(5,()=>{
      f.trained=true;page('trained','Алохомора!','Дверь открылась. На ней записка. «Чтобы вернуть звезду в окно, принеси свет из библиотеки, страницу из класса чар и зелье первого снега».');
      primary('В Большой зал',hub);
    });
  }
  let term=null;
  const insideTerm=()=>mode.startsWith('rpg-');
  function explore(){
    if(!f.trained)return resume();
    term??=academy(f,{c,canvas,dlg,nav,foot,held,save,button,extra,say,note,shine,
      page,hub,grimoire,card,exit,
      invoke:(i,done,label='Выбрать превращение')=>{g.termAction=label;cast(i,done,'term');}});
    term.go();
  }
  function hub(){
    lesson=-1;selectingAgain=false;g.success=false;afterCast=null;delete f.part;f.inLight=false;
    const goal=[0,1,2].find(i=>!f.passes.includes(i))??3;
    page('hall',f.done?'Вечернее отделение':goal===3?'Башня открыта!':'Окно домой · '+f.passes.length+' / 3',
      f.done?'Загляни на урок, смени мантию или вернись к окну.':goal===3?'Свет, страница и зелье у тебя. Поднимись в башню и почини окно.':'Коснись двери или иди стрелками. У двери нажми пробел. Уроки можно пройти в любом порядке.');
    rooms.forEach(([name],i)=>button((f.passes.includes(i)||i===3&&f.done?'✓ ':'')+name,()=>approach(i),i===goal&&!f.done));
    button('Исследовать замок',explore,f.done);
    if(f.done)button('Карточка ученицы',card);
    extra('На метлу',postal);extra('Мой факультет',()=>common(false));extra('Палочки',()=>shop(f.wand));extra('Книга заклинаний',grimoire);
    if(f.done)extra('Поезд и замок',ride);
  }
  function postal(){
    g.post=flightPath();
    page('postal','Совиная почта · свободный полёт','Ветер рассыпал письма над озером. Собирай их на метле. Розовые вихри сбивают с курса. На зачёты это не влияет.');
    primary('Взлететь',launch);back();
  }
  function launch(){
    const b=g.post;
    page('fly','Ночной рейс','Укажи высоту пальцем или мышью. Можно держать ↑ или ↓. Письма летят справа.');
    function hold(el,d){
      el.onpointerdown=e=>{e.preventDefault();el.setPointerCapture(e.pointerId);b.aim=null;held.add(d);};
      el.onpointerup=el.onlostpointercapture=el.onpointercancel=()=>held.delete(d);
      el.oncontextmenu=e=>e.preventDefault();
      el.onclick=e=>{if(e.detail===0)b.aim=clamp(b.y+(d==='ArrowUp'?-46:46),61,284);};
    }
    hold(button('↑ Выше',null),'ArrowUp');hold(button('↓ Ниже',null),'ArrowDown');
    const pace=button('Тихий ход',()=>{b.slow=!b.slow;pace.setAttribute('aria-pressed',String(b.slow));});
    pace.setAttribute('aria-pressed',String(b.slow));
    const pause=button('Пауза',()=>{b.paused=!b.paused;pause.textContent=b.paused?'Продолжить':'Пауза';held.clear();});
    pause.className='pause27';back();
  }
  function endMail(){
    const b=g.post;
    f.postBest=Math.max(b.score,f.postBest||0);
    page('postEnd','Доставлено '+b.score+' из '+mailCount,b.score>=12?'Почта вручает Ане золотое перо. Теперь на карточке ученицы есть особая отметка!':'Лев: оставшиеся письма я отдал сове. Собери 12 за один рейс, и получишь золотое перо на карточку.');
    primary('В Большой зал',hub);button('Ещё полёт',postal);if(f.done)button('Карточка ученицы',card);
  }
  function common(active){
    g.roomActive=active;
    const h=houses[f.house];
    const line=[
      'Записка Льва. «Сегодня я решился зайти в комнату с камином. Напоминаю, я бумажный».',
      'На полях проступило: «Сколько ещё книг поместится на твоём стеллаже, если поставить их в два ряда?»',
      'Лев: смотри, он и мне налил. В напёрсток. Откуда он знает?',
      'На стекле проступает надпись «Нептун был здесь». Лев уже достал зонтик.'
    ][f.house];
    page('common',h.name,active?line:h.room);
    primary(active?'Вернуть как было':['Прочесть записку','Открыть книгу','Налить чаю','Постучать в стекло'][f.house],()=>{note(72);common(!active);});
    button(f.wear?'Снять мантию в городе':'Носить мантию в городе',()=>{f.wear=!f.wear;common(active);});
    button('Выбрать факультет',()=>{selectingAgain=true;housesMenu(f.house);});
    back();
  }
  function grimoire(){
    page('spells','Практикум взмахов','Можно тренироваться сколько угодно. Проведи по звёздам в порядке номеров или нажимай по одной. На клавиатуре подойдут цифры.');
    [5,0,1,2,3,4,6,7,8,9,10].forEach(i=>button(spells[i].name,()=>cast(i,grimoire,true)));back();
  }
  function approach(i){
    held.clear();destination={x:doors[i],y:250,i};canvas.focus({preventScroll:true});
  }
  function move(dt){
    const axis=(a,b)=>Number(held.has(a)||held.has(b));
    let dx=axis('ArrowRight','KeyD')-axis('ArrowLeft','KeyA'),dy=axis('ArrowDown','KeyS')-axis('ArrowUp','KeyW');
    if(destination){dx=destination.x-hero.x;dy=destination.y-hero.y;}
    const d=Math.hypot(dx,dy),delta=dt*258;
    if(destination&&d<=delta+1){
      const {x,y,i}=destination;stop();Object.assign(hero,{x,y,focus:i});if(i>=0)visit(i);return;
    }
    if(d){
      hero.x=clamp(hero.x+delta*dx/d,30,610);hero.y=clamp(hero.y+delta*dy/d,242,338);
      hero.walk=Math.floor(t*9)%4;if(dx)hero.dir=Math.sign(dx);
    }else hero.walk=0;
    hero.focus=doors.findIndex(x=>Math.abs(hero.x-x)<54&&hero.y<282);
  }
  function visit(i){
    lesson=i;
    if(i===3){
      if(f.passes.length<3){
        say('Башня пока закрыта','Осталось посетить — '+rooms.filter((_,k)=>k<3&&!f.passes.includes(k)).map(r=>r[0]).join(', ')+'.');return;
      }
      towerDoor();return;
    }
    const resume=f.cast.includes(i)&&!f.passes.includes(i);
    page('lesson',rooms[i][0]+' · '+rooms[i][1],rooms[i][2]);
    primary(resume?'Продолжить урок':'Изучить «'+spells[i].name+'»',()=>resume?practical():cast(i,()=>{
      if(!f.cast.includes(i))f.cast.push(i);
      if(f.passes.includes(i)){
        if(i===0){f.level=0;f.masks=[firstMask(0),firstMask(1)];}
        if(i===1)f.rings=0;
        if(i===2){f.mixed=0;delete f.mixing;}
      }
      practical();
    }));
    back();
  }
  function practical(){
    if(lesson===0)library();
    if(lesson===1)flight();
    if(lesson===2)potions();
  }
  function credit(){
    if(!f.passes.includes(lesson))f.passes.push(lesson);
    shine();page('credit',...lessonEnd[lesson]);
    primary(f.passes.length===3?'К башне':'В Большой зал',()=>{hub();if(f.passes.length===3)approach(3);});
    if(f.passes.length===3)back();
  }
  function cast(i,callback,practice=false){
    g.spell=i;g.n=practice?0:f.traces[i]||0;g.success=false;g.practice=practice;
    afterCast=()=>{if(!practice)delete f.traces[i];callback();};
    page('glyph',spells[i].name,spells[i].action+' Соедини звёзды от 1 по порядку. Подойдёт жест, касания или клавиши с цифрами.');
    if(practice==='term')dlg.dataset.termCast='yes';
    if(g.n===spells[i].path.length){castDone();return;}
    button('Начать взмах заново',()=>{if(!practice)delete f.traces[i];cast(i,callback,practice);});
    extra('Как колдовать?',()=>say(spells[i].name,'Первой зажги золотую точку 1. Дальше веди к следующей золотой точке. Палец можно отпускать.'));
    if(practice==='term')extra('В замок',explore);else if(f.trained)back();else extra('Сменить палочку',()=>shop(f.wand));
  }
  function reach(from,to){
    if(g.success)return;
    const path=spells[g.spell].path,old=g.n;
    g.n=follow(path,old,from,to);
    if(g.n===old){
      if(distance(from,to)===0&&distance(to,path[old])>32)say(spells[g.spell].name,'Сейчас нужна золотая звезда №'+(old+1)+'. Уже зажжённые останутся на месте.');
      return;
    }
    if(!g.practice){f.traces[g.spell]=g.n;save();}
    note(62+g.n*2,.55,.047);
    if(g.n!==path.length)return;
    castDone();
  }
  function castDone(){
    g.success=true;g.at=t;g.tip=null;fx.spell();
    say(spells[g.spell].name+'!',g.practice==='term'?'Палочка заискрилась. Можно завершить заклинание.':g.practice?'Взмах получился. Можно выбрать другое заклинание.':['Палочка засияла. Осталось провести свет сквозь библиотеку.','Страницы зашуршали. Книга медленно поднялась.','Готово. Котёл уже булькает.','Стёкла со звоном встали на место. Теперь добавь каплю зелья.','В тумане показались два очень знакомых уха…','Замок щёлкнул. За дверью кто-то зажёг сотни свечей.'][g.spell]);
    nav.replaceChildren();foot.replaceChildren();
    primary(g.practice==='term'?g.termAction:g.practice?'К заклинаниям':['Направить луч','Вести книгу','Взяться за зелье','Проявить воспоминание','Позвать Патронуса','Открыть дверь'][g.spell],afterCast);
  }
  function library(){
    g.solved=false;g.level=f.level;g.hint=-1;
    page('library','Библиотека · зал '+(g.level+1)+' из 2','Нажимай на круглые зеркала. Проведи луч через все огоньки в звезду справа.');
    libraries[g.level].mirrors.forEach((_,i)=>button('Зеркало '+(i+1),()=>rotate(i)));
    extra('Подсветить зеркало',()=>{
      g.hint=mirrorHint(g.level,f.masks[g.level]);
      if(g.hint>=0)say('Подсказка Льва','Поверни зеркало №'+(g.hint+1)+'.');
    });
    extra('Вернуть зеркала',()=>{f.masks[g.level]=firstMask(g.level);library();});back();
    if(beam(g.level,f.masks[g.level]).done)rayDone();
  }
  function rotate(i){
    if(g.solved||!libraries[g.level].mirrors[i])return;
    g.hint=-1;f.masks[g.level]^=1<<i;note(63+i*2);save();
    if(beam(g.level,f.masks[g.level]).done)rayDone();
  }
  function rayDone(){
    g.solved=true;shine();nav.replaceChildren();foot.replaceChildren();
    say('Луч дошёл до окна',g.level===0?'Лев: а в следующем зале все зеркала кто-то опять повернул к себе.':'В книге появилась закладка из света.');
    primary(g.level===0?'Во второй зал':'Забрать свет',()=>{
      if(g.level===0){f.level=1;g.solved=false;library();}else credit();
    });
  }
  function flight(){
    const prevGate=f.rings-1;
    g.book={x:prevGate>=0?gates[prevGate][0]+24:67,y:prevGate>=0?gateY(prevGate,0):196,aim:null};
    page('flight','Класс чар · летающая книга','Веди книгу через подсвеченные кольца. Можно тянуть, указывать цель касанием или управлять стрелками.');
    button(f.rings===3?'К золотой звезде':'Помощь Льва · к кольцу',aimBook);
    extra('К началу',()=>{f.rings=0;flight();});back();
  }
  function aimBook(){
    const n=f.rings;
    g.book.aim=n<3?[gates[n][0]+21,gates[n][1]]:[582,183];
    canvas.focus({preventScroll:true});
  }
  function fly(dt,motion){
    const b=g.book;
    let dx=Number(held.has('ArrowRight')||held.has('KeyD'))-Number(held.has('ArrowLeft')||held.has('KeyA'));
    let dy=Number(held.has('ArrowDown')||held.has('KeyS'))-Number(held.has('ArrowUp')||held.has('KeyW'));
    if(b.aim){dx=b.aim[0]-b.x;dy=b.aim[1]-b.y;}
    const d=Math.hypot(dx,dy);
    if(d>0){
      const speed=b.aim?Math.min(d,dt*229):dt*201;
      const x=clamp(b.x+dx/d*speed,f.rings?gates[f.rings-1][0]+5:29,612);
      const y=clamp(b.y+dy/d*speed,45,290);
      if(f.rings<3&&x>=gates[f.rings][0]){
        const ty=gateY(f.rings,motion);
        if(Math.abs(y-ty)>47){
          b.x=gates[f.rings][0]-10;b.y=y;
          if(b.aim&&Math.abs(b.aim[1]-ty)>47)b.aim=null;
          say('Книга упёрлась в стойку',ty<y?'Подними её выше, к середине кольца.':'Опусти её ниже, к середине кольца.');return;
        }
        note(69+f.rings*4);f.rings++;save();
        say('Кольца · '+f.rings+' / 3',f.rings===3?'Положи книгу на золотую звезду справа.':'Дальше — через следующее золотое кольцо.');
        if(f.rings===3)nav.firstChild.textContent='К золотой звезде';
      }
      b.x=x;b.y=y;
      if(b.aim&&d<=speed+.1)b.aim=null;
    }
    if(f.rings===3&&distance([b.x,b.y],[582,183])<32)credit();
  }
  function potions(){
    g.stir=null;g.amount=0;g.lastAngle=null;
    if(f.mixed>=recipe.length){credit();return;}
    page('potions','Теплица · шаг '+(f.mixed+1)+' из 3',recipe[f.mixed][2]);
    if(f.mixing?.i===recipe[f.mixed][0]){g.amount=f.mixing.amount;ingredient(f.mixing.i);return;}
    ingredients.forEach(([name],i)=>button(name,()=>ingredient(i)));
    extra('Подсказка Льва',()=>say('Подсказка','Попробуй «'+ingredients[recipe[f.mixed][0]][0]+'».'));back();
  }
  function ingredient(i){
    if(g.stir!=null||mode!=='potions')return;
    if(i!==recipe[f.mixed][0]){
      note(49);say('Котёл чихнул','Эту баночку пока отложим. '+recipe[f.mixed][2]);return;
    }
    note(74);g.stir=i;f.mixing={i,amount:g.amount};save();
    say('Помешай зелье','Сделай круг '+(recipe[f.mixed][1]===1?'по часовой стрелке':'против часовой стрелки')+' внутри котла или нажимай кнопку по четверти оборота.');
    nav.replaceChildren();foot.replaceChildren();
    primary((recipe[f.mixed][1]===1?'↻':'↺')+' Четверть оборота',()=>stir(.25));back();
  }
  function stir(amt){
    if(g.stir==null||mode!=='potions')return;
    const old=Math.floor(g.amount*4);g.amount=clamp(g.amount+amt,0,1);
    if(Math.floor(g.amount*4)>old)note(64+old*3);
    if(g.amount>=.94){f.mixed++;g.stir=null;g.amount=0;delete f.mixing;potions();}
    else{
      f.mixing.amount=g.amount;
      if(Math.floor(g.amount*4)!==old)save();
    }
  }
  function towerDoor(){
    lesson=3;
    if(f.repaired&&!f.done){if(f.memory!=null)recall();else selectMemory();return;}
    page('tower','Северная башня','От окна остались осколки. Аня подносит свет к странице и читает заклинание.');
    primary('Починить окно',()=>cast(3,selectMemory));back();
  }
  function selectMemory(){
    f.repaired=true;
    page('memory','Капля первого снега','На стекле проступили слова. «Выбери одно тёплое воспоминание и позови того, кто будет его беречь».');
    memories.forEach(([title],i)=>{
      if(hasMemory(i))button(title,()=>{f.memory=i;recall();});
    });
    back();
  }
  function recall(){
    page('memory',memories[f.memory][0],memories[f.memory][1]);
    primary('Экспекто Патронум',()=>cast(4,summon));button('Другое воспоминание',selectMemory);
  }
  function summon(){
    f.inLight=true;
    page('summon','Что-то светится…','Лев: у этой магии очень короткие лапы.');
    primary('Показать сразу',()=>home(0));
  }
  function home(part){
    f.inLight=false;f.part=part;
    if(!f.done){f.done=true;finish();}
    page('home',...ending[part]);
    primary(part===2?'Забрать карточку':'Дальше',()=>part<2?home(part+1):card());
  }
  function card(){
    delete f.part;
    page('card','★ Станция №27 пройдена','Карточка хранится в альбоме. В замке ждут шесть испытаний Кубка. В городе появилась кнопка волшебной палочки.');
    primary('На карту',exit);button('Скачать PNG',download);button('В Большой зал',hub);
    button('Кубок и замок · Лев проведёт',explore,true,foot);extra('К окну',()=>home(0));extra('Другое воспоминание',selectMemory);
  }
  function download(){
    const cv=document.createElement('canvas');cv.width=1920;cv.height=1080;
    const image=document.createElement('canvas');image.width=640;image.height=360;
    memento(image.getContext('2d'),f,0);
    const out=cv.getContext('2d');out.imageSmoothingEnabled=false;out.drawImage(image,0,0,1920,1080);
    const a=document.createElement('a');a.download='Аня — Хогвартс.png';a.href=cv.toDataURL();a.click();
  }
  function resume(){
    if(!f.arrived){if(f.intro<prologue.length)intro();else ride();}
    else if(f.house==null){if(f.answers.length){focusedHouse=f.answers.at(-1);quiz();}else ceremony();}
    else if(!f.trained){if(f.wand!=null&&f.traces[5])unlock();else shop(f.wand??0);}
    else if(f.inLight)summon();
    else if(f.part!=null)home(f.part);
    else if(f.done)card();else hub();
  }
  function point(e){
    const r=canvas.getBoundingClientRect();
    return [clamp((e.clientX-r.left)*640/r.width,0,640),clamp((e.clientY-r.top)*360/r.height,0,360)];
  }
  function spin(x,y){
    const u=(x-320)/102,v=(y-151)/76;
    if(Math.hypot(u,v)<.2||Math.hypot(u,v)>1.65){g.lastAngle=null;return;}
    const a=Math.atan2(v,u);
    if(g.lastAngle!=null){
      const angle=turnAngle(g.lastAngle,a);
      if(Math.abs(angle)<1.65)stir(angle*recipe[f.mixed][1]/(2*Math.PI));
    }
    g.lastAngle=a;
  }
  canvas.onpointerdown=e=>{
    if(pointer!=null)return;
    e.preventDefault();canvas.focus({preventScroll:true});
    const p=point(e),[x,y]=p;
    const capture=()=>{pointer=e.pointerId;canvas.setPointerCapture(e.pointerId);};
    if(insideTerm()){capture();term.down(x,y);return;}
    if(mode==='hall'){
      const i=doors.findIndex(a=>Math.abs(a-x)<79&&y<238);
      if(i>=0)approach(i);
      else{held.clear();destination={x:clamp(x,30,610),y:clamp(y,242,338),i:-1};}
    }else if(mode==='fly'){
      capture();g.post.aim=y;
    }else if(mode==='glyph'&&!g.success){
      capture();prev=p;g.tip=p;reach(p,p);
    }else if(mode==='library'){
      const j=libraries[g.level].mirrors.findIndex(([a,b])=>distance(p,gridXY(a,b))<36);
      if(j>=0)rotate(j);
    }else if(mode==='flight'){
      held.clear();capture();g.book.aim=p;
    }else if(mode==='potions'){
      if(g.stir!=null){capture();spin(x,y);}
      else if((x<185||x>455)&&y>32&&y<304)ingredient((x>455?3:0)+Math.floor((y-32)/91));
    }else if(mode==='houses'||mode==='suggest'){
      const i=[65,168,472,575].findIndex(u=>Math.abs(u-x)<54&&y<180);
      if(i>=0)housesMenu(i);
    }else if(mode==='common'){
      el('.primary')?.click();
    }else if(mode==='wand'&&x>=44&&x<596)shop(clamp(Math.round((x-130)/190),0,2));
    else if(['letter','train','arrival','hat','home'].includes(mode))el('.primary')?.click();
  };
  function drag(e){
    if(pointer!==e.pointerId)return;
    const p=point(e);
    if(insideTerm()){term.move(...p);return;}
    if(mode==='glyph'&&prev&&distance(prev,p)<.01)return;
    if(mode==='glyph'&&!g.success){g.tip=p;reach(prev,p);prev=p;}
    else if(mode==='flight')g.book.aim=p;
    else if(mode==='fly')g.post.aim=p[1];
    else if(mode==='potions'&&g.stir!=null)spin(...p);
  }
  function release(e){
    if(e.pointerId!==pointer)return;
    if(e.type==='pointerup')drag(e);
    if(insideTerm())term.up();
    pointer=null;prev=null;g.tip=null;g.lastAngle=null;
  }
  canvas.onpointermove=drag;
  canvas.onpointerup=canvas.onlostpointercapture=canvas.onpointercancel=release;
  function escape(){
    if(insideTerm()){term.back();return;}
    if(mode==='glyph'&&g.practice==='term'){explore();return;}
    if(mode==='fly'&&!g.post.paused){el('.pause27').click();return;}
    if(mode==='glyph'&&g.practice){grimoire();return;}
    if(mode==='hall'||mode==='letter'||mode==='card'||!f.trained){exit();return;}
    hub();
  }
  dlg.onkeydown=e=>{
    e.stopPropagation();
    if(e.code==='Escape'){e.preventDefault();if(!e.repeat)escape();return;}
    if((insideTerm()||dlg.dataset.termCast)&&e.code==='KeyH'&&!e.target.matches('input,textarea,select')){
      e.preventDefault();if(!e.repeat)term.help();return;
    }
    if(insideTerm()){
      if(e.target.matches('input,textarea,select'))return;
      if(e.target.closest('button')&&['Space','Enter'].includes(e.code))return;
      if(arrows[e.code]||['KeyQ','KeyM','KeyI','KeyP','Space','Enter'].includes(e.code)||e.code.startsWith('Digit')){
        e.preventDefault();held.add(e.code);
        if(!e.repeat||arrows[e.code])term.key(e.code);
      }
      return;
    }
    if(mode==='fly'&&e.code==='KeyP'&&!e.repeat){el('.pause27').click();return;}
    if((mode==='flight'||mode==='hall'||mode==='fly')&&arrows[e.code]){
      if(mode==='fly')g.post.aim=null;
      e.preventDefault();held.add(e.code);destination=null;
      if(g.book)g.book.aim=null;
      canvas.focus({preventScroll:true});return;
    }
    if(e.repeat)return;
    if(/^(Digit|Numpad)[1-9]$/.test(e.code)){
      const n=Number(e.code.slice(-1))-1;
      if(mode==='glyph'&&!g.success&&n===g.n){const p=spells[g.spell].path[n];reach(p,p);}
      else if(mode==='library')rotate(n);
      else if(mode==='potions'&&n<6)ingredient(n);
      else if(['quiz','wand','houses','memory','hall'].includes(mode))nav.children[n]?.click();
      return;
    }
    if(e.target!==canvas||!['Space','Enter','KeyE'].includes(e.code))return;
    e.preventDefault();
    if(mode==='hall'&&hero.focus>=0)visit(hero.focus);
    else if(mode==='flight')aimBook();
    else el('.primary')?.click();
  };
  dlg.onkeyup=e=>held.delete(e.code);
  function layer(key,draw){
    if(!cache.has(key)){
      const base=document.createElement('canvas');base.width=640;base.height=360;
      draw(base.getContext('2d'));cache.set(key,base);
    }
    c.drawImage(cache.get(key),0,0);
  }
  function render(now){
    if(dead)return;
    const dt=document.hidden?0:clamp((now-last)/1000,0,.065);last=now;t+=dt;music();
    const motion=reduced?0:t,age=t-enter;
    if(mode!=='fly'||!g.post.paused)fx.tick(mode,t);
    if(mode==='hall')move(dt);
    if(mode==='flight')fly(dt,motion);
    if(mode==='fly'){
      const d=Number(held.has('ArrowDown')||held.has('KeyS'))-Number(held.has('ArrowUp')||held.has('KeyW'));
      if(tickMail(g.post,dt,d,note))endMail();
    }
    if(mode==='summon'&&age>=(reduced?.3:3.85))home(0);
    c.imageSmoothingEnabled=false;
    const {at,glow,text,box}=pen(c);
    if(insideTerm()){
      term.tick(dt,motion);frame=requestAnimationFrame(render);return;
    }
    switch(mode){
      case 'letter':
        if(f.intro===0)envelope(c,motion);else invitation(c,motion,f.intro);
        break;
      case 'train':express(c,motion);break;
      case 'arrival':
        layer('arrival',castle);snow(c,motion);
        owl(c,144+Math.sin(motion*.9)*31,110+Math.cos(motion*1.6)*9,1.08,motion,true);
        sparkle(c,motion,0,212,630,128,45);break;
      case 'quiz':case 'hat':case 'suggest':case 'houses':
        layer('hall',chamber);hat(c,motion,focusedHouse,f.answers);break;
      case 'wand':wandShop(c,motion,choice);break;
      case 'postal':case 'fly':case 'postEnd':
        if(!cache.has('arrival'))layer('arrival',castle);
        mailArt(c,motion,g.post,f,cache.get('arrival'),reduced,mode==='postal');break;
      case 'hall':layer('hall',chamber);hall(c,motion,f,hero);break;
      case 'joined':layer('hall',chamber);celebration(c,motion,f,reduced?2:age);break;
      case 'common':commonRoom(c,motion,f,g.roomActive);break;
      case 'lesson':case 'credit':case 'trained':case 'spells':{
        if(mode==='lesson'||mode==='credit'){
          if(lesson===0)layer('books',archive);
          if(lesson===1)layer('hall',chamber);
          if(lesson===2)greenhouse(c,motion);
        }else layer('hall',chamber);
        const h=houses[f.house];
        const emblem=mode==='credit'?stageLabel[lesson]:mode==='lesson'?spells[lesson].name:h.name;
        const tint=mode==='credit'?gold:h.light;
        glow(tint+'65',320,173,165);flag(c,320,0,f.house,1.74);
        pupil(c,237,301,0,1,f.house,motion,5.1,f.wand);
        owl(c,404,243,2.38,motion,true);
        at(339,291,3,()=>drawPaperLionSprite(c,0,0,motion*55));
        sparkle(c,motion,110,147,410,158,55,tint);
        if(mode==='credit')prize(c,lesson,motion);
        box(ink,146,314,348,34);text(emblem,320,338,21,tint);
        break;
      }
      case 'glyph':
        layer('hall',chamber);glyph(c,g,motion,reduced?1:t-g.at);break;
      case 'library':layer('books',archive);mirrors(c,f,g,motion);break;
      case 'flight':layer('books',archive);flightArt(c,f,g,motion);break;
      case 'potions':greenhouse(c,motion);kettle(c,f,g,motion);break;
      case 'tower':case 'summon':case 'memory':case 'home':
        tower(c,f,motion,mode,reduced?5:age,keepsakes);break;
      case 'card':layer('card-'+f.house+'-'+f.wand+'-'+Number(f.postBest>=12),cc=>memento(cc,f,0));
        sparkle(c,motion,65,58,514,201,23,houses[f.house].light);break;
    }
    frame=requestAnimationFrame(render);
  }
  function blur(){
    stop();
    if(insideTerm())term.blur();
    if(mode==='fly'&&!g.post.paused)el('.pause27').click();
  }
  function exit(){
    if(dead)return;dead=true;fx.release();cancelAnimationFrame(frame);stop();cache.clear();
    window.removeEventListener('blur',blur);save();dlg.close();dlg.remove();
    if(sound.userWantsMusic)sound.startMusic();leave();
  }
  dlg.oncancel=e=>{e.preventDefault();escape();};
  el('.close').onclick=exit;
  el('.audio').onclick=()=>{muted=!muted;sound.ensureContext();audio();canvas.focus({preventScroll:true});};
  window.addEventListener('blur',blur);
  dlg.showModal();audio();if(direct&&f.trained)explore();else resume();frame=requestAnimationFrame(render);
}
