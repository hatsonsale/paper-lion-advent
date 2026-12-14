import {interview,square,office,tape,archive,desks,places,clue,running,finale} from './caseArt.js?v=58';

export const verdicts=['Простить и обнять','Назначить общественные работы','Картонная тюрьма на 15 секунд','Пожизненная дружба'];
const evidence=[
 ['Следы лап','От катка к ёлке тянется цепочка крошечных следов. Передние лапы ступают точно в следы задних.','Лев · У голубей, между прочим, тоже есть ноги.'],
 ['Красная лента','У фонаря завязан двойной узел. На обороте штамп проката № 7.','Лев · Можем сразу идти к дежурному. Очень удобный подозреваемый.'],
 ['Чек · 02:17','Два кофе. На обороте карандашом выведено «◇ ∪ П ○ ∟».','Лев · Просто выбросим? У тебя таких чеков целый карман.'],
 ['Кожура банана','На кожуре синяя наклейка ночной редакции. На обратной стороне цифра 7.','Лев · В ГЭС-2 они за такое миллионы платят.'],
 ['Бумажный уголок','Золотистая бумага с мелким печатным узором. На сгибе видно полбуквы.','Лев · Я бы вообще не стал трогать чужие хвосты.'],
];
const witnesses=[
 {name:'Никита',item:3,first:'Я до четырёх правил одну мелочь. На площадь не выходил. А ты почему спрашиваешь?',
 ask:'Почему у ёлки наклейка редакции?',answer:'Это мой банан. Я отдал его ночному курьеру вместе с двумя стаканами. Посмотри запись с камеры. В 02:17 я у окна, а по площади уже едут санки.',
 note:'Камера редакции · Никита у окна. На площади уже едет курьер.',extra:'Курьер сказал, что рук у него нет. Я решил, он просто не хочет нести два стакана.'},
 {name:'Вера · ночной бариста',item:2,first:'Я закрывала смену. После двух у нас был только один заказ. Клиент даже не дотянулся до стойки.',
 ask:'Что означают знаки на чеке?',answer:'Я срисовала знаки с запотевшего стекла. Под чашкой он оставил алфавит. Забери. А меня все эти десять минут видно на записи с кассы.',
 note:'Касса · Вера за стойкой. Рост курьера меньше высоты прилавка.',extra:'Он просил две крышки. Сказал, что если намокнет, то расправить его получится только утюгом.'},
 {name:'Борис · дежурный по катку',item:1,first:'Да, я выдал седьмые санки. Кому? Не разглядел. Видел только, как лента натянулась и поехала сама.',
 ask:'Кто завязал двойной узел?',answer:'Я. В 02:17 я был на льду, заливал каток. На записи видно, как за санками тянется хвост. А запасной ключ от башни я спрятал под третьей доской скамьи.',
 note:'Каток · Борис на льду. Санки № 7 уехали без него.',extra:'Под какой доской лежал ключ, я сказал только тебе. Даже в журнале этого нет.'}
];
const intro=[
 ['Ночная линия · расшифровка','02:17. Три коротких щелчка. На площади гаснет свет. В трубке шёпот. «Ты же просил одну гирлянду». Пауза. «Она должна увидеть всё сразу».'],
 ['Аня','В 07:43 я вернулась на площадь. Ни гирлянд, ни подарков. В снегу две полосы, будто кто-то вычеркнул улицу из города.'],
 ['Бумажный лев','Аня, у нас украли Новый год. В полиции сказали, что до него ещё две недели и формально его никто не украл.'],
 ['Аня','Тогда начнём с тишины. Прокрути запись ещё раз. Перед щелчками слышно, как кто-то складывает бумагу.']
];
const silences=[
  'Никита молчит. Потом сам поворачивает чашку. Под ней синяя наклейка. «У нас в редакции даже фрукты подписывают».',
  'Вера машинально записывает время на бумажной салфетке. «Я всегда помню последнюю продажу. Она в конце ленты».',
  'Борис медленно завязывает шнурки. Два узла, один поверх другого. «Санки без завязок я не выдаю».'
];
const ending=[
 ['Лев','Я хотел как лучше. Никита попросил взять одну гирлянду.'],
 ['Аня','А остальные?'],
 ['Лев','Я увлёкся. Пойдём наверх. Там кое-кто уже второй раз греет тебе кофе.'],
 ['Никита','Я просил сделать одно маленькое созвездие. Он решил, что тебе нужно целое небо.'],
 ['Аня','Красиво. А теперь давайте вернём городу Новый год.']
];
const reactions=['Лев уткнулся носом в воротник твоего пальто. «А ленту можно оставить?»','Лев получил метлу по росту и расчистил дорожку до самой двери.','Лев выходит на свободу. Картонную камеру он забирает себе под квартиру.','Лев прижал к груди золотой медальон. «Я согласен. А обжаловать всё равно не буду».'];
const prison=['Я изменился.','Я многое переосмыслил.','Здесь ужасные условия содержания.','Передайте Никите, что я его сдал.','Можно мне адвоката?'];
const proofs=['Борис на льду','Маленький курьер','Никита у окна','Надрыв на хвосте','Вера у кассы'];
const matches=[1,0,4,2,3];

function noir(sound){
  clearTimeout(sound.resumeTimer);
  sound.stopMusic(true);
  let bar=0, timer;
  const chords=[[38,53,60,64],[34,53,57,62],[31,50,53,58],[33,49,55,60]];
  function play(){
    if(!sound.userWantsMusic)return;
    const chord=chords[bar++%4];
    chord.forEach((m,i)=>sound.playPianoNote(440*2**((m-69)/12),i?1.7:2.4,i ? .03 : .053,i ? .55+i*.055 : 0));
    sound.playPianoNote(110,1.1,.035,1.42);
    timer=setTimeout(play,2480);
  }
  play();
  return ()=>clearTimeout(timer);
}

export function investigation(sound,state,save,award,leave){
  const file=state.case14??={stage:'intro',found:[],checked:[],links:[],wear:true};
  const dlg=document.createElement('dialog');
  dlg.id='bureau';
  dlg.setAttribute('aria-label','Дело №1412');
  dlg.innerHTML=`<article><header><div><small>МОСКВА  /  14 ДЕКАБРЯ</small><h2></h2></div>
    <button class="log">Блокнот</button><button class="exit" aria-label="Выйти на карту">✕</button></header>
    <div class="frame"><canvas width="384" height="200" tabindex="0" aria-label="Место расследования"></canvas><div class="board"></div></div>
    <section><strong></strong><p aria-live="polite"></p><div class="choices"></div></section>
    <aside hidden><h3>Дело №1412 · Блокнот</h3><div></div><button>Вернуться</button></aside></article>`;
  document.body.append(dlg);
  const el=q=>dlg.querySelector(q),canvas=el('canvas'),c=canvas.getContext('2d'),choices=el('.choices'),board=el('.board'),book=el('aside');
  const player={x:180,y:181,dir:1,frame:0};
  let view,frame,last=performance.now(),time=0,cursor=[151,156],hint=-1,flash=0,target=null,focused=-1,run,paused=false,prisonTime=0;
  let stopMusic=noir(sound);
  if(['judge','jail','sentence','done'].includes(file.stage)){
    stopMusic();if(sound.userWantsMusic)sound.startMusic();
  }
  const keys=new Set();
  const ping=(hz=587)=>{if(sound.userWantsMusic)sound.playPianoNote(hz,.45,.065);};
  function title(text){el('h2').textContent=text;}
  function tell(who,line){el('section strong').textContent=who;el('section p').textContent=line;}
  function clear(){choices.replaceChildren();}
  function button(label,act,parent=choices){
    const b=document.createElement('button');b.textContent=label;b.onclick=act;parent.append(b);return b;
  }
  function page(id,label){
    view=id;title(label);clear();keys.clear();target=null;focused=-1;
    board.replaceChildren();board.hidden=id!=='board';canvas.hidden=!board.hidden;
    dlg.dataset.view=id;
    el('.log').hidden=['run','jail'].includes(id);
    dlg.scrollTop=0;el('article').scrollTop=0;
    if(id==='square')canvas.focus({preventScroll:true});
  }
  function stage(id){
    file.stage=id;save();resume();
  }
  function lines(list,i,done){
    clear();tell(...list[i]);
    button(i===list.length-1?'Продолжить':'Дальше',()=>{ping(330);if(i+1<list.length)lines(list,i+1,done);else done();});
  }
  function notebook(){
    keys.clear();target=null;
    const log=el('aside div');log.replaceChildren();
    function entry(name,text){const b=document.createElement('strong');b.textContent=name;const p=document.createElement('p');p.textContent=text;log.append(b,p);}
    entry('02:17 · Ночная линия',intro[0][1]);
    for(const i of file.found)entry(evidence[i][0],evidence[i][1]);
    for(const i of file.checked)entry(witnesses[i].name,witnesses[i].note+' '+witnesses[i].extra);
    if(file.checked.includes(1))entry('Ключ шифра','∟ = Л     ◇ = К     П = П     ○ = О     ∪ = У');
    book.hidden=false;el('aside button').focus();
  }
  function search(){
    page('square','Площадь · 07:43');
    hint=-1;
    tell('Осмотр · '+file.found.length+' / 5','Веди лупу мышью или стрелками. Нажми на подозрительный предмет или пробел. На телефоне коснись находки.');
    if(file.found.length===5){button('В агентство',()=>stage('office'));return;}
    button('Подсветить след',()=>{hint=places.findIndex((_,i)=>!file.found.includes(i));});
  }
  function inspect(x,y){
    const i=places.findIndex(([a,b])=>Math.hypot(a-x,b-y)<17);
    if(i===-1){
      tell('Осмотр · '+file.found.length+' / 5',x>215&&y>146?'Лев · Полагаю, это голубь. Попросим его не покидать город.':'Аня · Снег здесь не трогали. Посмотрю у фонарей, под ёлкой и возле скамеек.');
      return;
    }
    if(!file.found.includes(i)){
      file.found.push(i);hint=-1;flash=.78;ping(880);save();
    }
    search();tell(file.found.length+' / 5 · '+evidence[i][0],evidence[i][1]+' '+evidence[i][2]);
  }
  function bureau(){
    page('office','Агентство · 07:51');
    tell('Свидетели · '+file.checked.length+' / 3',file.checked.length===3?'Все показания записаны. Подойди к пробковой доске на стене.':'Нажми на свидетеля или подойди к нему стрелками и нажми пробел. Сопоставь слова каждого с уликой.');
    canvas.focus({preventScroll:true});
  }
  function question(i){
    if(i===3){
      if(file.checked.length!==3){tell('Доска улик','Осталось опросить свидетелей — '+(3-file.checked.length)+'.');return;}
      stage('board');return;
    }
    const w=witnesses[i];page('question','Допрос · 0'+(i+1));focused=i;
    if(file.checked.includes(i)){
      tell(w.name,w.note+' '+w.extra);button('Вернуться в зал',bureau);return;
    }
    tell(w.name,w.first);
    button('Предъявить улику',()=>{
      clear();tell('Аня','Чем проверим эти показания?');
      evidence.forEach(([label],n)=>button(label,()=>{
        if(n!==w.item){tell(w.name,['На кухне в редакции всё с синими наклейками. Покажи, что ты нашла у ёлки.','Я помню время до минуты. Остался документ с кассы?','На всём, что я выдаю, есть штамп проката.'][i]);return;}
        clear();tell('Аня',w.ask);
        button('Слушать ответ',()=>{
          clear();tell(w.name,w.answer);
          button('Уточнить деталь',()=>{
            clear();tell(w.name,w.extra);file.checked.push(i);save();ping();
            button('Внести в протокол',bureau);
          });
        });
      }));
      button('Назад',bureau);
    });
    button('Выдержать паузу',()=>tell('Пауза в протоколе',silences[i]));
    button('Вернуться в зал',bureau);
  }
  function move(dt){
    const k=(a,b)=>Number(keys.has(a)||keys.has(b));
    let dx=k('ArrowRight','KeyD')-k('ArrowLeft','KeyA'),dy=k('ArrowDown','KeyS')-k('ArrowUp','KeyW');
    if(target){
      dx=target.x-player.x;dy=target.y-player.y;
      if(Math.hypot(dx,dy)<4){
        const id=target.id;target=null;player.frame=0;if(id>=0)question(id);return;
      }
    }
    if(dx||dy){
      const size=Math.hypot(dx,dy);
      player.x=Math.max(16,Math.min(368,player.x+dx/size*dt*130));
      player.y=Math.max(78,Math.min(191,player.y+dy/size*dt*130));
      if(dx)player.dir=Math.sign(dx);player.frame=Math.floor(time/6)%4;
    }else player.frame=0;
    const i=desks.findIndex(([x,y])=>Math.hypot(player.x-x,player.y-y-19)<30);
    if(i!==focused){
      focused=i;tell('Свидетели · '+file.checked.length+' / 3',i<0?'Выбери собеседника или подойди к доске.':(i===3?'Доска улик':witnesses[i].name)+' · Пробел');
    }
  }
  function pinboard(){
    page('board','Протоколы · 08:19');
    let selected=-1;
    const pins=[[],[]];
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 100 100');svg.setAttribute('preserveAspectRatio','none');
    board.append(svg);
    const complete=()=>{
      if(file.links.length===5){
        tell('Пять связей установлены','Вспомни, что Лев сказал, увидев бумажный уголок. Ты ещё ничего не говорила о хвосте.');
        button('Проверить запись',()=>stage('cipher'));
      }else tell('Красная нить · '+file.links.length+' / 5','Выбери улику слева и связанный с ней факт справа. Сверяйся с блокнотом.');
    };
    function connect(i){
      const j=matches[i];
      for(const b of [pins[0][i],pins[1][j]]){b.disabled=true;b.classList.remove('picked');}
      const path=document.createElementNS(svg.namespaceURI,'path');
      path.setAttribute('d','M 36 '+(10+20*i)+' L 64 '+(10+20*j));svg.append(path);
    }
    for(let i=0;i<5;i++){
      const left=button(evidence[i][0],()=>{
        selected=i;pins[0].forEach((b,index)=>b.classList.toggle('picked',i===index));
        tell(evidence[i][0],evidence[i][1]);
      },board);
      const right=button(proofs[i],()=>{
        if(selected===-1){tell('Аня','Сначала выберу улику слева.');return;}
        if(matches[selected]!==i){tell('Аня','Не сходится. '+['Кто мог оставить такие следы?','Кто выдавал санки?','Кто видел кассу в 02:17?','На кожуре синяя наклейка редакции.','Кому не хватает кусочка бумаги?'][selected]);return;}
        file.links.push(selected);save();ping();connect(selected);selected=-1;complete();
      },board);
      pins[0].push(left);pins[1].push(right);
    }
    file.links.forEach(connect);complete();
    button('К свидетелям',()=>stage('office'));
  }
  function cipher(){
    page('cipher','Оборотная сторона чека');
    tell('◇  ∪  П  ○  ∟','Лев · Это рисунок. Сложи чек и забудь. Мы оба знаем, что всё устроил дежурный.');
    button('Достать ключ Веры',()=>{
      clear();let answer='';
      const prompt=()=>tell('◇  ∪  П  ○  ∟     /     '+answer.padEnd(5,'_'),'∟ = Л     ◇ = К     П = П     ○ = О     ∪ = У');
      prompt();
      for(const letter of 'ПОЛКУ')button(letter,()=>{
        if('КУПОЛ'[answer.length]!==letter){tell('Проверь знак № '+(answer.length+1),'Смотри на порядок символов на чеке. Ключ есть в блокноте.');return;}
        answer+=letter;ping();
        if(answer.length===5){
          clear();tell('КУПОЛ','Аня · Купол обсерватории прямо над нами. Откуда у курьера ключ от башни? Дам Льву послушать тишину в конце записи.');
          button('Перемотать плёнку',()=>stage('slip'));
        }else prompt();
      });
    });
  }
  function slip(){
    page('slip','Плёнка · вторая дорожка');
    lines([
      ['Лев','Я бы ещё раз проверил Бориса. Вдруг ключ так и лежит под третьей доской?'],
      ['Аня','Я остановила запись. Во время допросов Лев сидел за стеклом. Я специально выключила звук.'],
      ['Лев','Что? Зачем ты на меня так смотришь?']
    ],0,()=>{
      tell('Аня','Какая деталь выдаёт того, кто забрал ключ?');clear();
      for(const word of ['Два стакана','Третья доска','Время на чеке'])button(word,()=>{
        if(word!=='Третья доска'){tell('Аня','Это мог увидеть любой, кто нашёл чек. Что Борис сказал мне наедине?');return;}
        clear();tell('Аня','Я сказала, что запись закончилась, но оставила магнитофон включённым. И тут прозвучало «под третьей доской». Кого обвинить?');
        ['Никита','Вера','Борис','Бумажный лев'].forEach((label,i)=>button(label,()=>{
          if(i!==3){tell('Аня',witnesses[i].note+' Вернусь к тому, кто стоял за стеклом.');return;}
          stage('reveal');
        }));
      });
    });
  }
  function reveal(){
    page('reveal','На выходе из бюро');
    lines([['Аня','Я не говорила тебе, под какой доской был ключ. Покажи хвост, Лев.'],['Лев','…'],['Лев','У МЕНЯ ЕСТЬ ПРАВО НА АДВОКАТА!']],0,()=>stage('ready'));
  }
  function ready(){
    page('ready','Погоня · Снежный переулок');
    tell('Лев удирает на санках','Прыгай через скамейки и сугробы пробелом или касанием. Лови кофе в прыжке. Ошибки замедляют бег. Для финиша нужны три удачных прыжка.');
    button('За ним!',()=>{
      page('run','Погоня');
      run={pos:0,goal:6450,jump:0,vy:0,slow:0,boost:0,score:0,items:[]};paused=false;
      for(let x=360,i=0;x<run.goal-160;x+=265+(i++%3)*49)obstacle(x,i);
      tell('Прыжки · 0 / 3','Пробел или касание экрана.');button('Прыжок',jump);
      const pause=button('Пауза',()=>{paused=!paused;pause.textContent=paused?'Продолжить':'Пауза';});
      canvas.focus();
    });
  }
  function obstacle(x,i){
    run.items.push({x,type:i%2?'bench':'snow'});
    if(i%3===0)run.items.push({x:x-9,type:'coffee'});
  }
  function jump(){
    if(!paused&&run.jump===0&&!run.vy){run.vy=220;ping(494);}
  }
  function race(dt){
    if(paused)return;
    const speed=run.slow>0?62:run.boost>0?182:132;
    run.pos+=dt*speed;run.slow-=dt;run.boost-=dt;
    run.vy-=dt*500;run.jump=Math.max(0,run.jump+run.vy*dt);if(!run.jump)run.vy=0;
    for(const o of run.items){
      if(o.taken||o.scored)continue;
      if(o.type==='coffee'){
        if(Math.abs(o.x-run.pos)<11&&run.jump>18){o.taken=true;run.boost=2;ping(880);}
      }else if(o.x<=run.pos){
        o.scored=true;
        if(run.jump>=13){run.score++;ping();}else run.slow=.9;
        tell('Прыжки · '+run.score+(run.score<3?' / 3':''),run.score>=3?'Держи темп. Дальше знакомая ограда!':'Прыгай чуть раньше препятствия.');
      }
    }
    if(run.pos>=run.goal){
      if(run.score<3){run.goal+=1100;for(let i=0;i<3;i++)obstacle(run.pos+220+330*i,i);return;}
      run.jump=0;run.pos=run.goal;stage('fence');
    }
  }
  function fence(){
    page('fence','Тот самый забор');
    run={pos:1,goal:1,jump:0,slow:0,items:[]};
    tell('Лев','Ненавижу этот забор.');button('Помочь выбраться',()=>stage('roof'));
  }
  function roof(){
    page('roof','Под куполом');
    stopMusic();if(sound.userWantsMusic&&!sound.isPlaying)sound.startMusic();
    lines(ending,0,()=>stage('judge'));
  }
  function judge(){
    page('judge','Приговор детектива Ани');
    tell('Лев','Я верну всё до последнего огонька. Какой у меня приговор?');
    verdicts.forEach((v,i)=>button(v,()=>{file.verdict=i;stage(i===2?'jail':'sentence');}));
  }
  function jail(){
    page('jail','Картонный изолятор');prisonTime=file.seconds??15;
    tell('Лев · '+prisonTime+' с',prison[Math.min(4,Math.floor((15-prisonTime)/3))]);
  }
  function sentence(){
    page('sentence',verdicts[file.verdict]);tell('Дело раскрыто',reactions[file.verdict]);
    button('Вернуть огни городу ★',()=>{
      file.stage='done';file.wear=true;file.hat=true;
      award();save();resume();
    });
  }
  function done(){
    page('done','Досье №1412 · Раскрыто');
    tell('Детектив Аня  ·  5 улик  ·  3 допроса','Исполнитель — Бумажный лев. Идейный вдохновитель — Никита. Мотив — сюрприз для Ани. Приговор — '+verdicts[file.verdict].toLowerCase()+'.');
    for(const [key,name] of [['wear','Тренч Ани'],['hat','Шляпа Льва']])button(name+(file[key]?' · снять':' · надеть'),()=>{file[key]=!file[key];save();done();});
    button('Вернуться в город',exit);
  }
  function resume(){
    ({intro(){page('intro','Кто украл Новый год?');lines(intro,0,()=>stage('square'));},square:search,office:bureau,board:pinboard,cipher,slip,reveal,ready,fence,roof,judge,jail,sentence,done})[file.stage]();
  }
  function act(x,y){
    if(view==='square'){cursor=[x,y];inspect(x,y);}
    else if(view==='office'){
      const id=desks.findIndex(([a,b],i)=>Math.abs(a-x)<(i===3?45:34)&&Math.abs(b-17-y)<31);
      target=id<0?{id,x:Math.max(16,Math.min(x,368)),y:Math.max(78,Math.min(y,191))}:{id,x:desks[id][0],y:Math.max(80,desks[id][1]+19)};
    }else if(view==='run')jump();
  }
  function point(e){
    const rect=canvas.getBoundingClientRect();
    return [(e.clientX-rect.left)*384/rect.width,(e.clientY-rect.top)*200/rect.height];
  }
  canvas.onpointermove=e=>{if(view==='square')cursor=point(e);};
  canvas.onpointerdown=e=>{e.preventDefault();canvas.focus({preventScroll:true});act(...point(e));};
  function keyboard(e){
    e.stopPropagation();
    if(!book.hidden)return;
    if(e.repeat && ['Enter','Space'].includes(e.code)){e.preventDefault();return;}
    if(['ArrowLeft','ArrowUp','ArrowDown','ArrowRight','KeyW','KeyS','KeyA','KeyD'].includes(e.code)){
      e.preventDefault();keys.add(e.code);target=null;
      if(view==='square'){
        cursor[0]=Math.max(0,Math.min(384,cursor[0]+(e.code==='ArrowRight'?5:e.code==='ArrowLeft'?-5:0)));
        cursor[1]=Math.max(0,Math.min(200,cursor[1]+(e.code==='ArrowDown'?5:e.code==='ArrowUp'?-5:0)));
      }
    }
    if(e.code==='Space' && (view==='run'||view==='office'||view==='square'&&e.target===canvas)){
      e.preventDefault();if(e.repeat)return;
      if(view==='office'){if(focused>=0)question(focused);}
      else act(...cursor);
    }
  }
  function draw(now){
    const dt=document.hidden?0:Math.min(.055,(now-last)/1000);last=now;
    if(book.hidden){
      if(view!=='run'||!paused)time+=dt*60;
      if(view==='office')move(dt);
      if(view==='run')race(dt);
      if(view==='jail'){
        prisonTime-=dt;
        if(prisonTime<=0)stage('sentence');
        else if(file.seconds!==Math.ceil(prisonTime)){
          file.seconds=Math.ceil(prisonTime);save();
          tell('Лев · '+file.seconds+' с',prison[Math.floor((15-file.seconds)/3)]);
        }
      }
      c.save();
      if(view==='square'){square(c,time,file.found,cursor,hint,flash);flash=Math.max(0,flash-dt*3);}
      else if(view==='office')office(c,time,player,file.checked);
      else if(view==='question')interview(c,time,focused);
      else if(view==='run'||view==='fence')running(c,time,run);
      else if(['roof','judge','jail','sentence','done'].includes(view))finale(c,time,file.verdict,Math.ceil(prisonTime));
      else if(['intro','slip','cipher'].includes(view))tape(c,time,view==='intro'?1:2);
      else if(view!=='board')archive(c,time);
      c.restore();
    }
    frame=requestAnimationFrame(draw);
  }
  function exit(){
    cancelAnimationFrame(frame);stopMusic();window.removeEventListener('blur',blur);
    if(sound.userWantsMusic&&!sound.isPlaying)sound.startMusic();
    dlg.close();dlg.remove();save();leave();
  }
  const blur=()=>keys.clear();
  window.addEventListener('blur',blur);
  dlg.onkeydown=keyboard;dlg.onkeyup=e=>keys.delete(e.code);
  dlg.oncancel=e=>{e.preventDefault();if(!book.hidden)book.hidden=true;else exit();};
  el('.exit').onclick=exit;el('.log').onclick=notebook;el('aside button').onclick=()=>{book.hidden=true;canvas.focus();};
  dlg.showModal();resume();save();frame=requestAnimationFrame(draw);
}
