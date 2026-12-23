import {bridgeLevel,trace,gridPoint,stream,flow,route,tram,rail,stems,sequencer,gameArt} from './rescueGames.js?v=76';
import {stops,flood,rooftop,opening,finale} from './floodArt.js?v=76';
import {renderer,tools,skies,colors} from './watercolor.js?v=76';
import {clamp} from './detourArt.js?v=66';
const talk=[
 ['Аня','Лев, почему ты в лодке? И где улица?'],
 ['Лев','Под нами. Помнишь прогноз про полнолуние? Все сегодня чуть что — в слёзы. А Нептун как раз сел рисовать Москву.'],
 ['Аня','Только не говори, что он плакал прямо на рисунок.'],
 ['Лев','Одну слезинку уронил. Но в полнолуние у него всё с бумаги попадает в город. На листе клякса, а у нас вон трамвай плывёт.'],
 ['Аня','Так пусть нарисует, как вода уходит!'],
 ['Лев','Краски смыло на четыре крыши. Поможем тем, кто там застрял, и заберём баночки. С каждой клякса будет подсыхать.']
];
const jars=['Жёлтая','Коралловая','Голубая','Сиреневая'];
const stories=[
 ['Досмотрел ролик, где кот и пёс встретились через три года. Выхожу из кино, а они прямо тут, на разных берегах. Я уже второй раз реву.','Поможешь собрать мост? Я им с другого берега жёлтой баночкой помашу.','Смотри, как хвостом машет! Ой. Лев, у тебя ещё есть салфетка?'],
 ['У меня была целая сосиска. Я решила съесть её попозже. А потом наступило попозже, и она уплыла.','Вон целая связка плывёт! Ты греби, а я буду ловить с носа лодки. Баночку я уже выловила.','Теперь у меня целых шесть. А нет. Уже пять.'],
 ['Всегда ворчала, когда на конечной все выходили, а я одна ехала в депо. А сейчас так хочется услышать хоть одно «вы на следующей выходите?».','Ни одного водителя поблизости. Поведёшь трамвай? Я обилечу пассажиров и отдам тебе голубую краску.','Первый рейс за мной. И хоть бы кто спросил, куда мы едем!'],
 ['Играл на пустой крыше и вдруг вспомнил, как в детстве мама всегда хлопала мне из кухни. Даже когда я ошибался. А тут только эхо.','А давай сделаем из этой мелодии танцевальную? Тут есть целый пульт. Сиреневую краску я пока поставлю на пюпитр.','Слышишь? Это нам из окон хлопают. Ещё и с соседней улицы!']
];
const roofTalk=[
 ['Аня','Нептун, прекрати! Мы тебе принесли краски. Ты чего расплакался-то?'],
 ['Нептун','Рисовал, как все вечером идут домой. У кого-то на кухне горит свет, кто-то собаку выгуливает. А меня на рисунке нигде нет.'],
 ['Нептун','Хотел нарисовать, что и меня кто-нибудь ждёт. И тут капнуло.'],
 ['Аня','Вообще-то тебя уже ждут. Внизу целый трамвай. У нас сегодня открытие выставки.'],
 ['Нептун','А что выставлять будем? Я же всё размыл.'],
 ['Аня','Сейчас нарисуем. Ты только подержи баночки.']
];
const tasks=[
 ['Мост для двоих','Соедини кота с собакой. Вращай плитки касанием. Мятным подсвечивается путь от кота.'],
 ['Всё пропало','Лови 6 сосисок. Коснись нужной полосы или жми ↑ ↓. Обходи водовороты и хлам. До 100% азарта скомандуй «Сидеть!».'],
 ['Последний трамвай','Собери пассажиров.'],
 ['Слишком грустно','Включи три дорожки или больше. Настрой свой микс и устрой дискотеку.']
];
export function neptuneDay({state,save,sound,finish,leave}){
  const f=state.flood23??={intro:0,saved:[],x:115,y:273,roof:0};
  // Resume v75 visitors at their existing checkpoint, with an optional recap.
  if(!f.story76){
    if(f.intro>=4||f.saved.length)f.intro=talk.length;
    else f.intro=0;
    if(f.roof>=5||f.done)f.roof=roofTalk.length;
    else f.roof=0;
    f.story76=true;
  }
  const dlg=document.createElement('dialog');dlg.id='flood23';dlg.setAttribute('aria-label','Нептун, прекрати');
  dlg.innerHTML='<header><b>23 ДЕКАБРЯ</b><span></span><button class="audio"></button><button class="exit" aria-label="На карту">✕</button></header><canvas width="640" height="360" tabindex="0" aria-label="Затопленный город"></canvas><section><strong></strong><p aria-live="polite"></p><nav></nav><div class="palette"></div><footer></footer></section>';
  document.body.append(dlg);
  const el=q=>dlg.querySelector(q),canvas=el('canvas'),c=canvas.getContext('2d'),nav=el('nav'),palette=el('.palette'),footer=el('footer');
  const held=new Set(),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches,render=renderer();
  const g={saved:f.saved,x:f.x,y:f.y,mode:'',i:0,cam:clamp(f.x-320,0,1420)};
  const pic=f.draft??={sky:0,title:'',strokes:[]};
  const undo=[],redo=[];
  let frame,last=performance.now(),t=0,muted=!sound.userWantsMusic,beat=0,next=0,stroke=null,tool=0,color=0,size=12;
  clearTimeout(sound.resumeTimer);sound.stopMusic(true);sound.ensureContext();
  const mix=sequencer(sound.ctx);
  function note(n,d=.5,v=.05){if(!muted)sound.playPianoNote(440*2**((n-69)/12),d,v);}
  function music(){
    if(g.mode==='inside'&&g.scene===4&&g.mix&&!document.hidden){mix.tick(g.mix,!muted);return;}
    if(muted||t<next||document.hidden||g.mode==='game'&&g.i===3)return;
    const day=g.mode==='opening'||g.mode==='inside',line=day?[60,64,67,72,76,72,69,67]:[69,72,76,83,81,76,74,72,65,69,72,79,76,72,67,64];
    if(beat%4===0)note(line[beat%line.length]-24,3,.026);
    note(line[beat++%line.length],day?.93:2.1,.022);next=t+(day?.36:.78);
  }
  const audio=()=>el('.audio').textContent=muted?'Звук выкл.':'Звук вкл.';
  function say(name,text){el('strong').textContent=name;el('p').textContent=text;}
  function stop(){g.target=null;g.moving=false;held.clear();}
  function store(){
    f.x=Math.round(g.x);f.y=Math.round(g.y);
    if(save()===false){el('p').textContent='Не удалось сохранить. Оставь эту вкладку открытой. Картину можно скачать как PNG.';return false;}
    return true;
  }
  function page(id,title,text){
    stop();dlg.classList.remove('wide');g.mode=id;dlg.dataset.stage=id;g.since=t;
    for(const n of [nav,palette,footer])n.replaceChildren();
    say(title,text);el('header span').textContent=f.done?'★ Получена':'Краски  '+f.saved.length+' / 4';
    canvas.setAttribute('aria-label',id==='studio'?'Холст':title);
    canvas.focus({preventScroll:true});dlg.scrollTop=0;store();
  }
  function btn(label,fn,group=nav,primary=false){
    const b=document.createElement('button');b.textContent=label;b.onclick=fn;group.append(b);
    if(primary)b.className='main';return b;
  }
  function back(){btn('В лодку',sea,footer);}
  function recap(i=0){
    page('intro',...talk[i]);
    btn(i===talk.length-1?'В лодку':'Дальше',()=>i===talk.length-1?sea():recap(i+1),nav,true);
    if(i<talk.length-1)back();
  }
  function intro(){
    page('intro',...talk[f.intro]);btn(f.intro===talk.length-1?'Оттолкнуться от берега':'Дальше',()=>{f.intro++;if(f.intro<talk.length)intro();else sea();},nav,true);
  }
  function sea(){
    page('sea','Нептун, прекрати',f.saved.length===4?'Все четыре краски у тебя. Отвези их Нептуну, чтобы вернуть городу сушу.':'Собери четыре краски, которые смыло с рисунка. Выбери имя или плыви стрелками и нажми пробел у крыши.');
    stops.forEach(([name],i)=>btn((f.saved.includes(i)?'✓ ':'')+name,()=>sail(i),nav,i===(f.saved.length===4?4:stops.findIndex((_,j)=>!f.saved.includes(j)))));
    if(f.roof===roofTalk.length)btn('В мастерскую',studio,footer);
    if(f.done)btn('На выставку',exhibit,footer);
    btn('Что случилось?',()=>recap(),footer);
  }
  function sail(i){
    held.clear();canvas.focus({preventScroll:true});g.target={i,x:stops[i][1],y:227+f.saved.length*6};
    say('Держим курс на '+stops[i][2].toLowerCase(),'Лев: '+['кинотеатр работает. Зрители со своими лодками.','вижу два уха. По-моему, это наш маяк.','у трамвая новый маршрут. По воде.','кажется, орган всё ещё играет.','на крыше кто-то с трезубцем.'][i]);
  }
  function cruise(dt){
    const dir=(x,y)=>Number(held.has(x)||held.has(y));
    let dx=dir('ArrowRight','KeyD')-dir('ArrowLeft','KeyA'),dy=dir('ArrowDown','KeyS')-dir('ArrowUp','KeyW');
    if(g.target){dx=g.target.x-g.x;dy=g.target.y-g.y;}
    const d=Math.hypot(dx,dy),delta=dt*(g.target?Math.min(460,195+d*.5):220);
    g.moving=d>0;
    if(g.target&&d<=delta+1){
      const {x,y,i}=g.target;stop();g.x=x;g.y=y;if(i>=0)dock(i);
    }else if(d){g.x=clamp(g.x+delta*dx/d,51,2009);g.y=clamp(g.y+delta*dy/d,202+f.saved.length*10,316);}
    g.cam=clamp(g.x-320,0,1420);
  }
  function dock(i){
    g.i=i;
    if(i===4){
      if(f.saved.length<4){say('Нептун','Мне ещё нужны краски. Вот что осталось найти. '+jars.filter((_,j)=>!f.saved.includes(j)).join(', ')+'.');return;}
      if(f.roof<roofTalk.length)roof();else studio();return;
    }
    const again=f.saved.includes(i);
    page('visit',stops[i][0],stories[i][again?2:0]);
    if(again)btn('Сыграть ещё раз',game,nav,true);
    else btn('Чем помочь?',()=>{
      page('visit',stops[i][0],stories[i][1]);
      btn(['Собрать мост','За сосисками','За рычаги','К пульту'][i],game,nav,true);back();
    },nav,true);
    back();
  }
  function roof(){
    page('roof',...roofTalk[f.roof]);btn(f.roof===roofTalk.length-1?'Взять кисть':'Дальше',()=>{f.roof++;if(f.roof<roofTalk.length)roof();else studio();},nav,true);back();
  }
  function won(){
    if(g.i===0)delete f.bridgeLevel;
    if(g.i===2)delete f.stopIndex;
    const fresh=!f.saved.includes(g.i);
    if(fresh)f.saved.push(g.i);
    note(79,1.3);page('won',stops[g.i][0],stories[g.i][2]+(fresh?'\n'+jars[g.i]+' краска в лодке. Вода отступила ещё на одну ступеньку.':''));
    g.fresh=fresh;
    btn(f.saved.length===4?'К Нептуну':'Плыть дальше',()=>{sea();if(f.saved.length===4)sail(4);},nav,true);
  }
  function game(){
    page('game',...tasks[g.i]);
    if(g.i===0){
      g.b=bridgeLevel(f.bridgeLevel||0);
      btn('Повернуть',()=>turn(g.b.cursor),nav,true);
      btn('Подсказка',()=>{
        const b=g.b;if(b.route)return;
        const j=b.path.find(k=>!b.solution[k].every(d=>b.paths[k].includes(d)));
        if(j!=null){b.cursor=j;turn(j);}
      });
    }else if(g.i===1){
      g.b=stream();g.b.slow=reduced;g.b.count=f.catchCount||0;
      btn('↑ Выше',()=>lane(-1));btn('↓ Ниже',()=>lane(1));
      btn('Сильва, сидеть!',calm,nav,true);
      const slow=btn('Тихий ход',()=>{g.b.slow=!g.b.slow;slow.setAttribute('aria-pressed',String(g.b.slow));});
      slow.setAttribute('aria-pressed',String(g.b.slow));
    }else if(g.i===2){
      g.b=tram(f.stopIndex||0);railPanel();
    }else{
      g.b={on:[false,false,false,false,false,false],step:-1};
      stems.forEach((v,i)=>btn(v,()=>toggle(i)).setAttribute('aria-pressed','false'));
      btn('Устроить дискотеку',disco,footer,true);
    }
    if(g.i===1||g.i===2)btn('Пауза',pause,footer).className='pause';
    btn('Заново',()=>{if(g.i===1)f.catchCount=0;game();},footer);back();
  }
  function pause(){
    const b=g.b;
    b.paused=!b.paused;
    el('.pause').textContent=b.paused?'Продолжить':'Пауза';
    for(const n of nav.children)n.disabled=b.paused;
  }
  function turn(j){
    const b=g.b;if(j<0||j>=b.paths.length||b.route)return;
    b.cursor=j;b.paths[j]=b.paths[j].map(d=>(d+1)%4);note(59+j%12);
    if(trace(b)){
      b.meet=reduced?1:0;nav.replaceChildren();footer.replaceChildren();
      say('Никита', ['Ты видела? Он его узнал! Смотри, они уже бегут к следующему мосту.','На другом берегу их ждёт целый двор. Остался последний канал.','Всё, я держусь. Просто дождь на лицо попал.'][b.level]);
      if(b.level<2)f.bridgeLevel=b.level+1;
      store();
      btn(b.level===2?'Забрать краску':'Следующий мост',b.level===2?won:game,nav,true);back();
    }
  }
  function lane(delta){
    const b=g.b;if(b.paused)return;b.lane=clamp(b.lane+delta,0,3);
  }
  function calm(){
    const b=g.b;if(b.paused)return;
    b.energy=0;b.message='Сильва села. На всякий случай на Льва.';b.show=1.5;note(64);
  }
  function railPanel(){
    const b=g.b;nav.replaceChildren();
    say('Рейс №23 · '+route[b.index][0],'Стрелка '+(b.index%2?'вниз ↓':'вверх ↑')+'. Выбери путь, дай ход и нажми «Стоп» в зелёной зоне. Затем звони.');
    btn('↑ Вверх',()=>switchTo(-1));btn('↓ Вниз',()=>switchTo(1));
    btn('Ход',()=>speed(94));btn('Тише',()=>speed(40));btn('Стоп',()=>speed(0));
    btn('Звонок',bell,nav,true);
  }
  function speed(v){const b=g.b;if(!b.paused&&!b.picked){b.speed=v;b.hint='';note(v?46:51);}}
  function switchTo(dir){
    const b=g.b;if(b.paused||b.picked)return;
    if(b.branch){b.hint='Стрелка позади. «Заново» вернёт к ней.';return;}
    b.lever=dir;note(59);
    [...nav.children].slice(0,2).forEach((el,j)=>el.setAttribute('aria-pressed',String(dir===(j?1:-1))));
  }
  function bell(){
    const b=g.b;if(b.paused||b.picked)return;
    note(83,1);note(95,.65,.025);b.ding=.7;
    if(b.pos<474)b.hint='Ещё рано. Веди до мятной полосы.';
    else if(b.pos>586)b.hint='Проехали! Нажми «Заново» для повтора перегона.';
    else if(b.branch!==(b.index%2?1:-1))b.hint='Другой путь! Повтори только этот перегон.';
    else if(b.speed)b.hint='Сначала останови вагон.';
    else{
      b.picked=true;b.hint='';say('Пассажир '+(b.index+1),route[b.index][2]);
      nav.replaceChildren();footer.replaceChildren();
      if(b.index<3)f.stopIndex=b.index+1;
      store();btn(b.index===3?'На конечную':'Дальше по маршруту',b.index===3?won:game,nav,true);back();
    }
  }
  function toggle(i){
    const b=g.b;if(b.party)return;
    b.on[i]=!b.on[i];nav.children[i].setAttribute('aria-pressed',String(b.on[i]));
    const count=b.on.filter(Boolean).length;
    say('На пульте · '+count+' / 6',count>=3?'Уже танцуют! Меняй состав группы или начинай дискотеку.':'Включи ещё '+(3-count)+' дорожки. Можно нажимать прямо на пульт.');
  }
  function disco(){
    const b=g.b;
    if(b.on.filter(Boolean).length<3){say('Органист','Мне бы хотя бы три дорожки. Лай тоже считается!');return;}
    b.party=true;f.band=b.on.slice();store();
    nav.replaceChildren();footer.replaceChildren();say('Дискотека на крыше','Органист: мама бы сейчас уже танцевала на кухне.');
    btn('Забрать краску',won,nav,true);
    btn('Изменить микс',game);
  }
  function updateGame(dt,motion){
    const b=g.b;
    if(!b.paused){
      if(g.i===0&&b.route)b.meet=Math.min(1,b.meet+dt*.62);
      if(g.i===1){
        const prev=b.count;
        if(flow(b,dt,note)){delete f.catchCount;won();return;}
        if(prev!==b.count){f.catchCount=b.count;store();}
      }
      if(g.i===2&&!b.picked)rail(b,dt);
      if(g.i===3&&!document.hidden)mix.tick(b,!muted);
    }
    gameArt(c,motion,g);
  }
  function snapshot(){return {sky:pic.sky,strokes:pic.strokes};}
  function remember(){
    undo.push(snapshot());if(undo.length>45)undo.shift();redo.length=0;
  }
  function change(from,to){
    if(!from.length)return;
    to.push(snapshot());Object.assign(pic,from.pop());store();sync();
  }
  function sync(){
    el('.publish').disabled=!pic.strokes.length;el('.undo').disabled=!undo.length;el('.redo').disabled=!redo.length;
    for(const n of nav.children)n.setAttribute('aria-pressed',String(Number(n.dataset.tool)===tool));
    for(const n of palette.querySelectorAll('[data-color]'))n.setAttribute('aria-pressed',String(Number(n.dataset.color)===color));
    el('header span').textContent=tools[tool]+' · '+size;
  }
  function studio(){
    page('studio','Мастерская на крыше','Все краски на месте. Нарисуй, каким ты хочешь увидеть город. Сохрани картину, и рисунок оживёт на выставке.');
    tools.forEach((v,i)=>{
      const b=btn(v,()=>{tool=i;sync();el('p').textContent=i>=11?'Коснись холста, чтобы поставить героя. Размер меняется ползунком.':'Рисуй на холсте. Для картины на стене нажми «Сохранить картину».';
      });b.dataset.tool=i;
      if(i>=11)b.className='actor';
    });
    colors.forEach((v,i)=>{
      const b=btn('',()=>{color=i;sync();},palette);b.style.background=v;b.dataset.color=i;
      b.setAttribute('aria-label',['Жёлтый','Коралловый','Розовый','Сиреневый','Голубой','Мятный','Белый','Чернильный'][i]);
    });
    const slider=document.createElement('input');slider.type='range';slider.min=5;slider.max=28;slider.value=size;slider.setAttribute('aria-label','Размер кисти');
    slider.oninput=()=>{size=Number(slider.value);sync();};palette.append(slider);
    const bg=document.createElement('select');bg.setAttribute('aria-label','Фон');
    skies.forEach(([s],i)=>bg.add(new Option(s,i,false,pic.sky===i)));
    bg.onchange=()=>{remember();pic.sky=Number(bg.value);store();};palette.append(bg);
    const title=document.createElement('input');title.placeholder='Название картины';title.maxLength=42;title.value=pic.title;title.setAttribute('aria-label','Название картины');
    title.oninput=()=>{pic.title=title.value;};title.onchange=store;footer.append(title);
    btn('↶ Отмена',()=>{change(undo,redo);bg.value=pic.sky;},footer).className='undo';
    btn('↷ Вернуть',()=>{change(redo,undo);bg.value=pic.sky;},footer).className='redo';
    btn('Очистить',()=>{remember();pic.strokes=[];sync();store();},footer);
    const zoom=btn('Увеличить',()=>{
      zoom.textContent=dlg.classList.toggle('wide')?'Вернуть размер':'Увеличить';
      dlg.scrollTop=0;
    },footer);
    zoom.className='zoom';
    btn('PNG',()=>download(pic),footer);
    btn('Сохранить картину',()=>{
      if(!pic.strokes.length)return;
      f.art={...snapshot(),title:pic.title.trim()||'После дождя'};
      if(!store())return;
      if(!f.done){f.done=true;finish();}
      exhibit();
    },footer,true).classList.add('publish');back();sync();
  }
  function download(work){
    const out=document.createElement('canvas');out.width=1920;out.height=1080;
    const cc=out.getContext('2d');cc.scale(3,3);cc.imageSmoothingEnabled=false;render(cc,work,reduced?0:t);
    const a=document.createElement('a');a.download='После дождя.png';a.href=out.toDataURL();a.click();
  }
  function exhibit(){
    g.art=f.art;beat=0;next=0;
    g.mix=f.band?{on:f.band,step:-1}:null;
    g.portraits=[];
    g.landscape={...f.art,strokes:f.art.strokes.filter(s=>{
      if(s.k<11)return true;
      g.portraits[s.k-11]=s;return false;
    })};
    page('opening','★ «'+f.art.title+'»','Из воды показались рельсы. Трамвай №23 привёз всех на выставку Ани. Лев: погодите, а картина всегда шевелилась?');
    btn('Заглянуть в картину',()=>inside(0),nav,true);
    btn('Скачать PNG',()=>download(f.art));back();
  }
  function inside(scene){
    g.scene=scene;
    const lines=[
      ['Лев','Смотри, это же мы! А Нептун-то как раз в середине.'],
      ['Нептун','А я тоже здесь?'],['Аня','Конечно.'],['Нептун','Блин…'],
      ['Лев','НЕ НАДО!']
    ];
    page('inside',...lines[scene]);
    if(scene===0)g.zoomStart=t;
    if(scene<4)btn(scene===3?'Лев!':'Дальше',()=>inside(scene+1),nav,true);
    else{
      note(76);note(83);el('p').textContent='НЕ НАДО!\nВсе раскрыли зонтики. Нептун рассмеялся. Вместо потопа посыпались звёзды.';
      btn('На карту',exit,nav,true);btn('Ещё раз',exhibit);btn('Снова рисовать',studio);btn('Скачать PNG',()=>download(f.art),footer);back();
    }
  }
  function point(e){
    const b=canvas.getBoundingClientRect();
    if(dlg.classList.contains('wide')&&matchMedia('(orientation:portrait) and (max-width:680px)').matches){
      return [Math.round(clamp((e.clientY-b.top)*640/b.height,0,639)),Math.round(clamp((b.right-e.clientX)*360/b.width,0,359))];
    }
    return [Math.round(clamp((e.clientX-b.left)*640/b.width,0,639)),Math.round(clamp((e.clientY-b.top)*360/b.height,0,359))];
  }
  function begin(e,x,y){
    if(stroke)return;
    if(tool>=11&&pic.strokes.filter(v=>v.k>=11).length>=32){say('Аншлаг','На холсте уже 32 героя. Можно отменить последний штамп.');return;}
    const count=pic.strokes.reduce((n,s)=>n+s.p.length/2,0);
    if(count>=2200||pic.strokes.length>=500){say('Холст заполнен','Сохрани картину или отмени несколько мазков.');return;}
    remember();
    const s={k:tool,size,color,p:[x,y]};pic.strokes=[...pic.strokes,s];stroke={s,id:e.pointerId,remaining:2200-count-1};
    canvas.setPointerCapture(e.pointerId);sync();
  }
  function endStroke(){if(stroke){stroke=null;store();}}
  canvas.onpointermove=e=>{
    if(!stroke||stroke.id!==e.pointerId||stroke.s.k>=11)return;
    const [x,y]=point(e),{s}=stroke,p=s.p,dx=x-p.at(-2),dy=y-p.at(-1),d=Math.hypot(dx,dy);
    const spacing=[.36,.18,2,1.3,2.7,2,1.45,1.8,2.8,2.2,.25][s.k]*s.size;
    if(d<Math.max(2,spacing)||stroke.remaining<=0)return;
    const n=Math.min(stroke.remaining,s.k===1||s.k===10?1:Math.max(1,Math.floor(d/spacing)));
    for(let i=0;i<n;i++)p.push(Math.round(x-dx*(n-i-1)/n),Math.round(y-dy*(n-i-1)/n));
    stroke.remaining-=n;pic.strokes=pic.strokes.slice();
  };
  canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(stroke?.id===e.pointerId)endStroke();};
  canvas.onpointerdown=e=>{
    e.preventDefault();canvas.focus({preventScroll:true});const [x,y]=point(e);
    if(g.mode==='studio')return begin(e,x,y);
    if(g.mode==='opening'||g.mode==='inside'&&g.scene<4){el('.main')?.click();return;}
    if(g.mode==='sea'){
      const px=x+g.cam;
      const i=stops.findIndex(([,u])=>Math.abs(u-px)<82&&y<220);
      if(i>=0)sail(i);
      else if(y>=327&&x>=90&&x<551)sail(stops.reduce((a,[,u],j)=>Math.abs(u-(x-114)*5)<Math.abs(stops[a][1]-(x-114)*5)?j:a,0));
      else{held.clear();g.target={i:-1,x:clamp(px,51,2009),y:clamp(y,202+f.saved.length*10,316)};}
    }else if(g.mode==='game'){
      if(g.i===0)turn(gridPoint(g.b,x,y));
      if(g.i===1&&y>44)lane(clamp(Math.floor((y-46)/73),0,3)-g.b.lane);
      if(g.i===2&&x<640&&y>48)switchTo(y<201?-1:1);
      if(g.i===3&&x>=32&&x<608&&y>190&&y<304)toggle(Math.floor((x-32)/96));
    }
  };
  const dirs={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
  function escape(){
    endStroke();
    if(g.mode==='game'||g.mode==='visit'||g.mode==='won'||g.mode==='roof')sea();else exit();
  }
  dlg.onkeydown=e=>{
    e.stopPropagation();
    if(e.code==='Escape'){e.preventDefault();if(!e.repeat)escape();return;}
    if(e.target.matches('input,select'))return;
    if(g.mode==='studio'&&(e.ctrlKey||e.metaKey)&&e.code==='KeyZ'){e.preventDefault();el(e.shiftKey?'.redo':'.undo').click();return;}
    if(g.mode==='sea'&&(dirs[e.code]||/^Key[WASD]$/.test(e.code))){
      e.preventDefault();held.add(e.code);g.target=null;canvas.focus();return;
    }
    if(g.mode==='game'){
      if(dirs[e.code]){
        e.preventDefault();const [x,y]=dirs[e.code],b=g.b;
        if(g.i===0)b.cursor=clamp(b.cursor+x+y*b.n,0,b.paths.length-1);
        if(g.i===1)lane(y||x);
        if(g.i===2){if(y)switchTo(y);else speed(x>0?94:0);}
        return;
      }
      if(e.code==='Space'&&e.target===canvas&&g.i===2&&!g.b.picked){e.preventDefault();if(!e.repeat)bell();return;}
      if(!e.repeat&&/^Digit[1-9]$/.test(e.code)){
        const n=Number(e.code.slice(-1))-1;
        if(g.i===0)turn(n);if(g.i===3&&n<6)toggle(n);
      }
    }
    if(!e.repeat&&e.target===canvas&&['Space','Enter'].includes(e.code)){
      e.preventDefault();
      if(g.mode==='sea'){
        const i=stops.findIndex(([,x])=>Math.abs(x-g.x)<95);
        if(i>=0)dock(i);else say('Лев','Подплыви ближе к крыше или выбери имя внизу.');
      }else el('.main')?.click();
    }
  };
  dlg.onkeyup=e=>held.delete(e.code);
  function blur(){
    stop();endStroke();
    if(g.mode==='game'&&el('.pause')&&!g.b.paused)pause();
  }
  function persist(){if(g.mode==='studio')store();}
  function exit(){
    mix.close();cancelAnimationFrame(frame);window.removeEventListener('blur',blur);window.removeEventListener('pagehide',persist);store();dlg.close();dlg.remove();
    if(sound.userWantsMusic)sound.startMusic();leave();
  }
  function loop(now){
    const dt=document.hidden?0:clamp((now-last)/1000,0,.1);last=now;t+=dt;music();
    const motion=reduced?0:t;
    if(g.mode==='sea')cruise(dt);
    if(g.mode==='game')updateGame(dt,motion);
    else if(g.mode==='studio')render(c,pic,motion);
    else if(g.mode==='inside')finale(c,motion,g,render,t-g.since,reduced);
    else if(g.mode==='opening')opening(c,motion,g,render);
    else if(g.mode==='roof')rooftop(c,motion);
    else flood(c,motion,g);
    frame=requestAnimationFrame(loop);
  }
  dlg.oncancel=e=>{e.preventDefault();escape();};
  el('.exit').onclick=exit;
  el('.audio').onclick=()=>{muted=!muted;sound.ensureContext();audio();};
  window.addEventListener('blur',blur);window.addEventListener('pagehide',persist);dlg.showModal();audio();if(f.intro<talk.length)intro();else sea();
  frame=requestAnimationFrame(loop);
}
