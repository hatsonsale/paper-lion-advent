import {apartment,places,workshop,threshold,palettes,corners} from './saturdayArt.js?v=68';
import {clamp} from './detourArt.js?v=66';
import {playChip} from './chip.js?v=63';
import {records} from './records.js?v=63';

const weather=['Солнце','Дождь','Сумерки','Снег','Метель'];
const lighting=['Дневной свет','Торшер','Полумрак'];
const welcome=[
  ['Лев','Ну что, куда мы сегодня идём?'],
  ['Аня','Никуда. Я дома.'],
  ['Лев','А задание?'],
  ['Аня','Выбери пластинку. А я пока решу, куда повесить звёзды.'],
  ['Лев','Я за. Только давай сразу договоримся, что у меня своя стопка бумаги.']
];
const reading=[
  'Однажды на полке между двумя толстыми книгами обнаружилась маленькая суббота.',
  'Она выпала из старой записной книжки, где кто-то давным-давно написал карандашом «в этот день ничего не планировать».',
  'Субботу разгладили ладонью, сложили из неё звезду и повесили у окна. На всякий случай. Вдруг среди недели понадобится.'
];
const letter='ты как-то написала мне про спокойную радость. я, кажется, понял, что это за чувство, когда вечером посмотрел наверх, а там висят твои бумажные звёзды. захотелось, чтобы и у тебя дома они тоже были. хотя бы здесь.';
const start=()=>({intro:0,stars:[],weather:3,light:0,garland:false,blanket:false,tree:false,bear:false,candle:false,crystal:false,loose:false,tv:false,record:2,vinyl:false,done:false});
const extra=[['garland','Гирлянда'],['blanket','Плед и подушки'],['tree','Ёлка'],['crystal','Хрусталь'],['candle','Свеча'],['bear','Мишка']];
function count(f){
  return Math.min(3,f.stars.length)*20+Math.min(2,extra.filter(([k])=>f[k]).length)*20;
}
export function saturday({state,save,sound,finish,leave,rest}){
  const f=state.saturday19??=start();
  const dlg=document.createElement('dialog');dlg.id='saturday';dlg.setAttribute('aria-label','Ленивая суббота у Ани');
  dlg.innerHTML=`<article><header><div><small>19 ДЕКАБРЯ  /  ДОМА У АНИ</small><h2></h2></div>
    <button class="sound"></button><button class="close" aria-label="На карту">✕</button></header>
    <div class="room19"><canvas tabindex="0" width="480" height="270" aria-label="Квартира Ани"></canvas></div>
    <div class="meter19"><span></span><i><em></em></i><b></b></div>
    <section><strong></strong><p aria-live="polite"></p><div class="actions"></div><nav></nav></section></article>`;
  document.body.append(dlg);
  const el=q=>dlg.querySelector(q),canvas=el('canvas'),c=canvas.getContext('2d'),actions=el('.actions'),nav=el('nav');
  const held=new Set(),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hero={x:148,y:216,dir:1,frame:0},dog={x:447,y:152,dir:-1,pose:'sit'};
  let view,anim,last=performance.now(),time=0,target=null,near=-1,selected=-1,drag=null,mode='',preview=null,ball=0;
  let openAt=-1,muted=!sound.userWantsMusic,record=null,beat=0,nextNote=0;
  clearTimeout(sound.resumeTimer);sound.stopMusic(true);sound.ensureContext();
  const ctx=sound.ctx;
  const hiss=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate);
  const samples=hiss.getChannelData(0);
  for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1;
  const rain=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();
  rain.buffer=hiss;rain.loop=true;filter.type='lowpass';filter.frequency.value=1700;
  gain.gain.value=0;rain.connect(filter).connect(gain).connect(ctx.destination);rain.start();
  function note(hz,d=.72,v=.06,delay=0){if(!muted)sound.playPianoNote(hz,d,v,delay);}
  function paperSound(){
    if(muted)return;
    const source=ctx.createBufferSource(),vol=ctx.createGain(),now=ctx.currentTime;
    source.buffer=hiss;vol.gain.setValueAtTime(.001,now);vol.gain.linearRampToValueAtTime(.037,now+.04);
    vol.gain.exponentialRampToValueAtTime(.0001,now+.3);source.connect(vol).connect(ctx.destination);source.start();source.stop(now+.32);
  }
  function stopDisk(){record?.pause();record=null;}
  function playDisk(){
    stopDisk();
    if(f.vinyl&&!muted)record=playChip(ctx,records[f.record].score,playDisk);
  }
  function audio(){
    el('.sound').textContent=muted?'Звук выкл.':'Звук вкл.';
    gain.gain.setTargetAtTime(!muted&&[1,4].includes(f.weather) ? .06 : 0,ctx.currentTime,.12);
  }
  function melody(){
    if(muted||document.hidden||f.vinyl||ctx.currentTime<nextNote)return;
    const pattern=[60,64,67,74,72,67,62,64,57,60,67,71,69,67,64,62];
    note(440*2**((pattern[beat%16]-69)/12),1.85,.029);
    if(!(beat%4))note([131,98,110,87][beat/4%4],2.65,.03);
    nextNote=ctx.currentTime+(beat%4===3?1.18:.64);beat++;
  }
  el('.sound').onclick=()=>{sound.ensureContext();muted=!muted;audio();playDisk();};
  function progress(){
    const n=count(f);el('.meter19 span').textContent='Звёзды  '+Math.min(3,f.stars.length)+' / 3';
    el('.meter19 em').style.width=n+'%';el('.meter19 b').textContent='Уют  '+n+'%';
  }
  function keep(){progress();save();}
  function stop(){held.clear();target=null;hero.frame=0;}
  function page(id,title){
    stop();view=id;dlg.dataset.stage=id;el('h2').textContent=title;
    actions.replaceChildren();nav.replaceChildren();drag=null;
    el('section').scrollTop=0;dlg.scrollTop=0;canvas.focus({preventScroll:true});progress();
  }
  function say(name,line){el('strong').textContent=name;el('p').textContent=line;}
  function button(label,fn,host=actions){
    const b=document.createElement('button');b.textContent=label;b.onclick=fn;host.append(b);return b;
  }
  function back(label='В комнату'){button(label,room,nav);}
  function intro(){
    page('intro','Lazy Saturday');
    say(...welcome[f.intro]);button(f.intro<4?'Дальше':'Остаться дома',()=>{f.intro++;keep();if(f.intro===5)room();else intro();});
  }
  function objective(){
    if(f.done)return 'Здесь всё осталось, как ты расставила. Можно послушать музыку или устроиться на диване.';
    if(f.draft)return 'На столе лежит начатая звезда. Давай закончим её.';
    if(f.stars.length<3)return 'Сложи три звезды на круглом столике. Можешь подойти сама или нажать на бумагу.';
    if(count(f)<100)return 'Звёзды висят. Выбери ещё две детали для комнаты в разделе «Украсить».';
    return 'Всё готово. Осталось устроиться на диване и зажечь девятнадцатую звезду.';
  }
  function room(){
    page('room','Ленивая суббота');near=-1;
    say('Аня дома',objective());
    button(f.draft?'Продолжить звезду':'Сложить звезду',()=>approach(0));
    button('Украсить',decorate);
    button('Свет и погода',ambient);
    button('На диван',()=>approach(8));
    button('Что здесь есть?',directory,nav);
    if(f.done)button('Записка Никиты',notePage,nav);
  }
  function directory(){
    page('directory','Что здесь есть?');say('Лев','Я всё проверил. Даже самую верхнюю полку.');
    places.forEach(([,label],i)=>button(label,()=>{room();approach(i);}));
    back();
  }
  function approach(i){
    const [,,x,,,y]=places[i];
    target={x,y,i};held.clear();canvas.focus({preventScroll:true});
  }
  function interact(i){
    const [id,title]=places[i];
    if(id==='paper'){craft();return;}
    if(id==='window'||id==='lamp'){ambient();return;}
    if(id==='rest'){sofa();return;}
    page(id,title);
    if(id==='guitar'){
      say('Бордовая электрогитара','Лев сел у колонки. Сильва на всякий случай отошла от усилителя.');
      for(const [chord,key] of [['Am',[110,165,220,262,330]],['F',[87,131,175,220,262]],['C',[131,165,196,262,330]],['G',[98,147,196,247,294]]]){
        button(chord,()=>{key.forEach((hz,j)=>note(hz,1.3,.048,j*.044));say('Аккорд '+chord,'Сильва одобрительно шевелит ухом.');});
      }
    }else if(id==='vinyl'){
      say('На проигрывателе',records[f.record].name);
      button(f.vinyl?'Остановить':'Поставить пластинку',()=>{f.vinyl=!f.vinyl;if(f.vinyl)muted=false;audio();playDisk();keep();interact(i);});
      button('Следующая',()=>{f.record=(f.record+1)%records.length;playDisk();keep();interact(i);});
    }else if(id==='books'){
      say('На самой верхней полке','У этой стопки книг свои законы физики. Лев попросил не проверять, какая книга несущая.');
      button('Вытащить тонкую книжку',()=>read(0));
    }else if(id==='bear'){
      f.bear=!f.bear;keep();say('Мишка',f.bear?'Маленький белый медведь светится. Ему идёт.':'Мишка заснул.');
      button(f.bear?'Выключить':'Включить',()=>interact(i));
    }else if(id==='tv'){
      const film=state.silva15?.movie;
      say('Домашний сеанс',film?'На экране заставка «'+film+'». Никита обещал посмотреть вместе. Сильва уже заняла место.':'Кассета из «Вне времени». На ней зимний город и чей-то очень любопытный нос.');
      button(f.tv?'Выключить телевизор':'Включить заставку',()=>{f.tv=!f.tv;keep();interact(i);});
    }else if(id==='door'){
      say('Королевство заката и рассвета','Сильва лежит поперёк прохода. Похоже, для входа нужен пароль.');
      for(const word of ['Закат','Рассвет'])button(word,()=>{
        f.weather=word==='Закат'?2:0;audio();keep();page('kingdom','Королевство заката и рассвета');
        say('Сильва','Вход разрешён. Выход — только после ещё одной главы.');note(784);back();
      });
    }else if(id==='toy'){
      say('Канат','Сильва притворяется, что не заметила игрушку. Белый кончик хвоста её выдаёт.');
      button('Поиграть с Сильвой',()=>{ball=4;note(523);say('Сильва','Выиграла со счётом 1:0. Канат остался у неё.');});
    }else if(id==='mirror'){
      say('Зеркало','Белая футболка с голубым цветком, широкие брюки. Можно никуда не собираться.');
      button(f.loose?'Собрать волосы':'Распустить волосы',()=>{f.loose=!f.loose;keep();interact(i);});
    }
    back();
  }
  function read(i){
    page('rest','Книжка с верхней полки');say('Маленькая суббота · '+(i+1)+' / 3',reading[i]);
    if(i<2)button('Дальше',()=>read(i+1));
    else button('Закрыть книгу',sofa);back();
  }
  function ambient(){
    page('ambient','За окном и дома');
    say('Можно просто посидеть','За окном — '+weather[f.weather].toLowerCase()+'. В комнате — '+lighting[f.light].toLowerCase()+'.');
    weather.forEach((label,i)=>button(label,()=>{f.weather=i;keep();audio();ambient();}).setAttribute('aria-pressed',String(i===f.weather)));
    lighting.forEach((label,i)=>button(label,()=>{f.light=i;keep();ambient();}).setAttribute('aria-pressed',String(i===f.light)));
    back();
  }
  function craft(){
    if(f.draft){fold();return;}
    if(f.stars.length>=9){decorate();say('Девять подвесок','Можно поменять размер, поворот и положение каждой звезды.');return;}
    page('paper','Бумажная мастерская');
    const n=f.stars.length;
    preview={color:n%6,points:6,size:21,angle:-Math.PI/2,fold:4};
    say('Лист '+(n+1),'Выбери бумагу. Для первых трёх я отложил еловую, гранатовую и тёмно-синюю.');
    palettes.forEach(([label,,tone],i)=>{
      const b=button(label,()=>{preview.color=i;[...actions.children].forEach((item,k)=>item.setAttribute('aria-pressed',String(k===i)));});
      b.style.borderLeft='12px solid '+tone;b.setAttribute('aria-pressed',String(i===preview.color));
    });
    button('Начать сгибы',()=>{f.draft={...preview,fold:0};keep();fold();},nav);
    const rays=button('6 лучей',()=>{preview.points=preview.points===6?8:preview.points===8?5:6;rays.textContent=preview.points+' лучей';},nav);
    back();
  }
  function fold(){
    const d=f.draft;
    page('fold',palettes[d.color][0]+' звезда');
    if(d.fold===4){
      say('Готово','Расправь лучи и выбери, где она будет висеть.');
      button('Выбрать место',()=>place(-1));back();return;
    }
    say('Сгиб '+(d.fold+1)+' / 4','Перетащи светлую точку к центру листа или коснись её. С клавиатуры — пробел.');
    button('Загнуть угол',bend);
    if(d.fold)button('Развернуть',()=>{d.fold--;paperSound();keep();fold();});
    back();
  }
  function bend(){
    if(view!=='fold'||!f.draft||f.draft.fold>=4)return;
    f.draft.fold++;if(f.draft.fold===4)openAt=time;paperSound();keep();fold();
    if(f.draft.fold===4)note(784);
  }
  function place(i){
    page('place','Куда повесим?');selected=i;
    const n=f.stars.length;
    preview=i>=0?{...f.stars[i]}:{...f.draft,x:[56,113,179,231,275,309,372,422,451][n],y:[53,75,47,38,57,66,45,73,42][n]};
    say('На ниточке','Коснись стены или перетащи звезду. Стрелками можно сдвигать её точнее.');
    button(i>=0?'Сохранить место':'Повесить',()=>{
      if(i<0){f.stars.push(preview);delete f.draft;}else f.stars[i]=preview;
      paperSound();keep();room();
    });
    button('Повернуть',()=>{preview.angle+=Math.PI/12;});
    button('Размер',()=>{preview.size=preview.size===21?28:preview.size===28?15:21;});
    button('Отмена',i>=0?decorate:room,nav);
  }
  function decorate(){
    page('decor','Украсить комнату');
    say('Детали','Выбери две любимые вещи или включи всё сразу. Чтобы перевесить звезду, нажми на неё.');
    extra.forEach(([key,label])=>button(label,()=>{
      f[key]=!f[key];note(f[key]?659:392);
      if(key==='crystal'&&f[key]){f.weather=0;audio();}
      keep();decorate();
    }).setAttribute('aria-pressed',String(!!f[key])));
    f.stars.forEach((s,i)=>button('★ '+(i+1),()=>place(i),nav).style.color=palettes[s.color][3]);
    back('Готово');
  }
  function sofa(){
    page('rest','Спокойная радость');
    Object.assign(dog,{x:92,y:183,dir:-1,pose:'sit'});
    if(!f.rested){rest();f.rested=true;keep();}
    say('Сильва устроилась рядом',f.done?'Можно остаться, сколько хочется.':count(f)<100?objective():'На полу лежат обрезки бумаги. На окне чуть слышно шуршат звёзды.');
    if(f.done||count(f)===100)button(f.done?'Прочитать записку':'Зажечь звезду ★',notePage);
    button('Почитать вслух',()=>read(0));button('Свет и погода',ambient);back();
  }
  function notePage(){
    page('note','Суббота у Ани');
    say('от никиты',letter);
    button(f.done?'Остаться дома':'Положить звезду в Альбом',()=>{
      if(!f.done){f.done=true;finish();keep();note(880);}
      room();
    });
    if(f.done)button('На улицу',exit,nav);
  }
  function move(dt){
    const key=(a,b)=>Number(held.has(a)||held.has(b));
    let dx=key('ArrowRight','KeyD')-key('ArrowLeft','KeyA'),dy=key('ArrowDown','KeyS')-key('ArrowUp','KeyW');
    if(target){dx=target.x-hero.x;dy=target.y-hero.y;}
    const len=Math.hypot(dx,dy),delta=Math.min(116*dt,len>0&&!target?Infinity:len);
    if(target&&len<=delta+1){
      const {x,y,i}=target;Object.assign(hero,{x,y,frame:0});target=null;
      if(i>=0)interact(i);return;
    }
    if(len){
      hero.x=clamp(hero.x+delta*dx/len,18,462);hero.y=clamp(hero.y+delta*dy/len,151,257);
      if(dx)hero.dir=Math.sign(dx);hero.frame=Math.floor(time*10)%4;
    }else hero.frame=0;
    const i=places.findIndex(([,,x,,,y])=>Math.hypot(hero.x-x,hero.y-y)<21);
    if(near!==i){near=i;say('Аня дома',i<0?objective():places[i][1]+' · Пробел или касание');}
  }
  function silva(dt){
    const phase=time%27;
    let x=447,y=153;
    if(view==='rest'||view==='note'||phase>19){x=92;y=183;}
    else if(ball>0||phase>11){x=355;y=220;}
    else if(phase>6){x=199;y=172;}
    dog.play=ball>0;
    if(ball>0){ball-=dt;x+=Math.cos(ball*6)*42;}
    const dx=x-dog.x,dy=y-dog.y,d=Math.hypot(dx,dy);
    dog.pose=d>3?'run':ball>0?'happy':view==='rest'||view==='note'||phase>20?'sit':'sniff';
    if(d>3){
      const k=Math.min(d,dt*(ball>0?142:58))/d;dog.x+=dx*k;dog.y+=dy*k;dog.dir=dx>0?1:-1;
    }
  }
  function adjust(x,y){
    preview.x=Math.round(clamp(x,30,450));preview.y=Math.round(clamp(y,33,138));
  }
  function point(e){
    const rect=canvas.getBoundingClientRect();
    return [(e.clientX-rect.left)*480/rect.width,(e.clientY-rect.top)*270/rect.height];
  }
  canvas.onpointerdown=e=>{
    e.preventDefault();canvas.focus({preventScroll:true});const [x,y]=point(e);
    if(view==='room'){
      const i=places.map(([,,a,b,r],i)=>({i,dist:Math.hypot(x-a,y-b)/r})).filter(s=>s.dist<1).sort((a,b)=>a.dist-b.dist)[0]?.i??-1;
      if(i>=0)approach(i);
      else if(Math.hypot(x-dog.x,y-dog.y+8)<18){say('Сильва','За ухом. Чуть левее. Вот так.');note(523);}
      else target={i:-1,x:clamp(x,18,462),y:clamp(y,151,257)};
    }else if(view==='fold'&&f.draft.fold<4){
      const [a,b]=corners[f.draft.fold];
      if(Math.hypot(x-237-a*90,y-132-b*90)<35){
        drag=[x-237,y-132];canvas.setPointerCapture(e.pointerId);
      }
    }else if(view==='place'){
      canvas.setPointerCapture(e.pointerId);adjust(x,y);
    }else if(view==='decor'){
      const i=f.stars.findIndex(s=>Math.hypot(s.x-x,s.y-y)<s.size+6);
      if(i>=0)place(i);
    }
  };
  canvas.onpointermove=e=>{
    if(!canvas.hasPointerCapture(e.pointerId))return;
    const [x,y]=point(e);
    if(view==='fold'&&drag)drag=[x-237,y-132];
    if(view==='place')adjust(x,y);
  };
  canvas.onpointerup=e=>{
    if(view==='fold'&&drag){
      const [x,y]=point(e),[a,b]=corners[f.draft.fold];
      drag=null;
      if(Math.hypot(x-237,y-132)<39||Math.hypot(x-237-a*90,y-132-b*90)<22)bend();
      else say('Чуть ближе','Доведи уголок до белой звёздочки в центре.');
    }
  };
  canvas.onpointercancel=()=>{drag=null;};
  const directions={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
  dlg.onkeydown=e=>{
    e.stopPropagation();
    if(e.code==='Escape'){
      e.preventDefault();if(e.repeat)return;
      if(['intro','room'].includes(view))exit();else room();
      return;
    }
    if(view==='place'&&directions[e.code]){
      const [dx,dy]=directions[e.code];e.preventDefault();adjust(preview.x+dx*4,preview.y+dy*4);return;
    }
    if(view==='room'&&(directions[e.code]||['KeyA','KeyS','KeyW','KeyD'].includes(e.code))){
      e.preventDefault();held.add(e.code);target=null;canvas.focus();return;
    }
    if(e.repeat)return;
    if(e.code==='Space'&&e.target===canvas){
      e.preventDefault();
      if(view==='room'&&near>=0)interact(near);
      else if(['intro','fold','place','note'].includes(view))actions.firstChild.click();
    }
  };
  dlg.onkeyup=e=>held.delete(e.code);
  function paint(now){
    const dt=document.hidden?0:Math.min(.055,(now-last)/1000);last=now;
    if(!reduced)time+=dt;
    melody();if(view==='room')move(dt);silva(dt);
    c.imageSmoothingEnabled=false;
    if(view==='paper'||view==='fold')workshop(c,time,view==='paper'?preview:f.draft,drag,view==='fold'&&!reduced?clamp((time-openAt)*1.6,0,1):1);
    else if(view==='kingdom')threshold(c,time,true);
    else{
      let visible=f;
      if(view==='place'){
        visible={...f,stars:f.stars.slice()};
        if(selected>=0)visible.stars[selected]=preview;else visible.stars.push(preview);
      }
      apartment(c,time,visible,hero,dog,view,near,view==='place'?(selected>=0?selected:f.stars.length):-1);
    }
    anim=requestAnimationFrame(paint);
  }
  function exit(){
    cancelAnimationFrame(anim);window.removeEventListener('blur',stop);stopDisk();
    rain.stop();gain.disconnect();keep();dlg.close();dlg.remove();
    if(sound.userWantsMusic)sound.startMusic();leave();
  }
  window.addEventListener('blur',stop);
  dlg.oncancel=e=>{e.preventDefault();if(['intro','room'].includes(view))exit();else room();};
  el('.close').onclick=exit;
  dlg.showModal();audio();playDisk();if(f.intro<5)intro();else room();keep();
  anim=requestAnimationFrame(paint);
}
