import {cabin,city,points,names,conveyor,crystals,cave,coronation,home,certificate} from './uralArt.js?v=64';

const ride=[
  ['Бумажный лев','Я взял нам билеты на Урал. Проводница спросила, кто я. Сказал, что закладка. Проехал бесплатно.'],
  ['Никита','Ань, покажешь мне Екатеринбург? Только маршрут выбирай сама. Я даже список достопримечательностей не открывал.'],
  ['Аня','Тогда сначала чай. У меня до сих пор ощущение, что поезд трогается, только когда ложка начинает звенеть в стакане.']
];
const exhibits=[
  ['Кофе','Сильва','Будильник'],
  ['Чемодан','Книга','Ключ'],
  ['Пластинка','Банан','Кофе'],
  ['Будильник','Ключ','Сильва'],
  ['Банан','Родонит','Чемодан']
];
const items=[['coffee','dog','clock'],['case','book','key'],['vinyl','banana','coffee'],['clock','key','dog'],['banana','stone','case']];
const targets=[0,1,0,2,1];
const tasks=[
  'Утро. Будильник уже звонил три раза. Чего не хватает, чтобы день наконец начался?',
  'Вещь, с которой Аня ложится спать пораньше, а потом ещё час не выключает свет.',
  'Никита уверен, что это слишком старое. На второй стороне есть ещё четыре трека.',
  'Умеет открыть дверь без ключа. Для этого достаточно сесть перед ней и посмотреть на Аню.',
  'Розовый камень с тёмными прожилками. Подсказка на табличке в первом дворе.'
];
const replies=['Кофе принят. Лев попросил перестать называть его пенкой.','Читательский билет оформлен. Срок возврата книги засекречен.','Музыкальный вкус принят. Мнение Никиты записано на обратной стороне.','Сильва утверждает, что вообще-то это она собирает вас каждое утро.','Вместо серийного номера проступило название улицы.'];
const pages=[
  'В одном городе дождь умел читать. Он садился на подоконник и вёл каплей по стеклу, пока девочка в комнате вела пальцем по строчке.',
  'Иногда девочка переворачивала страницу слишком быстро. Тогда дождь стучал сильнее, и она возвращалась к началу абзаца.',
  'Много лет спустя в другом городе она открыла ту же книгу. Собака положила голову ей на колени. Из-под одеяла попросили ещё одну главу.',
  'Она прочла первую строчку. В окно осторожно постучали. «А я тебя узнала, — сказала она. — Успеваешь?»'
];
const epilogue=[
 ['Бумажный лев','Шкатулка открылась. Странно. В ней платье, корона и бумажка с печатью. Бумажку, если позволите, я прочту сам.'],
 ['Бумажный лев','«Анна. Уральская работа. Единственный экземпляр. Повторить не удалось».'],
 ['Никита','А если я всё-таки закажу ещё одну такую?'],
 ['Хозяйка Медной горы','Ты сначала спроси, сколько лет ушло на эту.'],
 ['Никита','Понял. Буду беречь.'],
 ['Аня','Так. Корона есть. Теперь мне бы найти тихое место, где можно снять сапоги.']
];

function ambience(sound){
  const ctx=sound.ctx;
  let noise,volume,mode='',next=0,index=0;
  if(ctx){
    const buffer=ctx.createBuffer(1,2*ctx.sampleRate,ctx.sampleRate);
    const data=buffer.getChannelData(0);
    for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
    noise=ctx.createBufferSource();noise.buffer=buffer;noise.loop=true;
    const filter=ctx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=1500;
    volume=ctx.createGain();volume.gain.value=0;
    noise.connect(filter).connect(volume).connect(ctx.destination);noise.start();
  }
  return {
    tick(scene,enabled){
      if(!ctx)return;
      const current=enabled?scene:'';
      if(mode!==current){
        mode=current;index=0;next=0;
        volume.gain.setTargetAtTime(mode==='book' ? .053 : mode==='train' ? .032 : 0,ctx.currentTime,.12);
      }
      if(!mode||next>ctx.currentTime)return;
      if(mode==='train'){
        for(const offset of [0,.16])sound.playPianoNote(71,.17,.06,offset);
        next=ctx.currentTime+.81;
      }else{
        const notes=mode==='cave'?[64,71,78,83,78,71,69,76]:[57,64,69,73,71,64,61,68,54,61,69,76,71,68,64,61];
        const midi=notes[index%notes.length];
        sound.playPianoNote(440*2**((midi-69)/12),1.8,.036);
        if(index%4===0)sound.playPianoNote(440*2**((midi-93)/12),2.6,.035);
        next=ctx.currentTime+(mode==='factory' ? .36 : .71);index++;
      }
    },
    close(){if(noise){noise.stop();volume.disconnect();}}
  };
}

export function travelUral({state,save,sound,finish,leave}){
  const f=state.ural16??={stage:'train',train:0,visited:[],x:49,part:0,turns:[1,0,0,0,1,1],page:0,line:0};
  const dlg=document.createElement('dialog');dlg.id='ural';dlg.setAttribute('aria-label','Сделано на Урале');
  dlg.innerHTML=`<article><header><div><small></small><h2></h2></div><button class="mute"></button><button class="exit" aria-label="На карту">✕</button></header>
   <div class="land"><canvas width="420" height="210" tabindex="0" aria-label="Путешествие в Екатеринбург"></canvas><div class="glass"></div></div>
   <section><strong></strong><p aria-live="polite"></p><div class="acts"></div><nav></nav></section></article>`;
  document.body.append(dlg);
  const el=q=>dlg.querySelector(q),canvas=el('canvas'),c=canvas.getContext('2d'),buttons=el('.acts'),nav=el('nav');
  const held=new Set(),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hero={x:f.x,dir:1,frame:0};
  let view,animation,last=performance.now(),time=0,target=null,near=-1,tea=f.train>=3,chosen=1,press=0,stamped=false,muted=!sound.userWantsMusic;
  let hearing=[],playing=false,timers=[];
  clearTimeout(sound.resumeTimer);sound.stopMusic(true);sound.ensureContext();
  const audio=ambience(sound);
  function note(hz){if(!muted)sound.playPianoNote(hz,.63,.065);}
  function volume(){el('.mute').textContent=muted?'Звук выкл.':'Звук вкл.';}
  el('.mute').onclick=()=>{sound.ensureContext();muted=!muted;volume();note(659);};
  function clear(){buttons.replaceChildren();nav.replaceChildren();}
  function say(name,words){el('strong').textContent=name;el('p').textContent=words;}
  function btn(label,fn,host=buttons){
    const b=document.createElement('button');b.textContent=label;b.onclick=fn;host.append(b);return b;
  }
  function display(id,name,tag){
    timers.forEach(clearTimeout);timers=[];playing=false;
    view=id;dlg.dataset.stage=id;el('small').textContent=tag;el('h2').textContent=name;
    held.clear();target=null;clear();el('.glass').replaceChildren();dlg.scrollTop=0;el('section').scrollTop=0;
    canvas.focus({preventScroll:true});
  }
  function checkpoint(){
    f.x=Math.round(hero.x);save();
  }
  function stage(id){f.stage=id;checkpoint();resume();}
  function train(){
    display('train','Ночной экспресс','МОСКВА   →   ЕКАТЕРИНБУРГ');
    if(f.train<3){
      say(...ride[f.train]);
      btn(f.train===2?'Разлить чай':'Дальше',()=>{f.train++;tea=f.train===3;checkpoint();train();if(tea)note(987);});
    }else{
      say('Проводница','Подъезжаем к Екатеринбургу. Проверьте вещи. Особенно того, кто спит в вашем чемодане.');
      btn('Выйти на перрон',()=>stage('city'));
    }
  }
  function prompt(){
    say('Екатеринбург · отметки '+f.visited.length+' / 4',near>=0?names[near]+' · Пробел или коснись здания.':'Иди по улице стрелками или касанием. Загляни во двор, в лицей, на Плотинку и в выставочный цех.');
  }
  function walk(){
    display('city','Екатеринбург','ПРОГУЛКА   /   ЧЕТЫРЕ ОСТАНОВКИ');
    near=-1;prompt();
    btn('← Идти влево',()=>go(-1));btn('Идти вправо →',()=>go(1));
    btn('Осмотреть',()=>{if(near>=0)inspect(near);else say('Лев','Сначала подойди к ромбу над вывеской.');});
    if(f.unlocked)btn('В Альбом поездки',passport,nav);
  }
  function go(dir){
    const list=points.map((x,i)=>({x,i})).filter(a=>dir*(a.x-hero.x)>8);
    target=(dir>0?list[0]:list.at(-1))||{x:dir>0?957:22,i:-1};
  }
  function move(dt){
    const dir=Number(held.has('ArrowRight')||held.has('KeyD'))-Number(held.has('ArrowLeft')||held.has('KeyA'));
    let delta=dir*dt*124;
    if(target){
      const diff=target.x-hero.x;
      if(Math.abs(diff)<=dt*124+1){
        const {i,x}=target;hero.x=x;hero.frame=0;target=null;
        if(i>=0)inspect(i);
        return;
      }
      delta=Math.sign(diff)*dt*124;
    }
    hero.x=Math.max(22,Math.min(957,hero.x+delta));
    if(delta)hero.dir=Math.sign(delta);
    hero.frame=delta?Math.floor(time*10)%4:0;
    const i=points.findIndex(x=>Math.abs(x-hero.x)<42);
    if(i!==near){near=i;prompt();}
  }
  function mark(i){
    if(!f.visited.includes(i))f.visited.push(i);
    note(784);checkpoint();
  }
  function nextStop(){
    const i=points.findIndex((x,i)=>!f.visited.includes(i));
    if(i<0){if(f.unlocked)passport();else stage('factory');return;}
    walk();target={x:points[i],i};
  }
  function souvenir(i,name,text){
    mark(i);clear();say(name,text);
    btn(f.visited.length===4?(f.unlocked?'Вернуться к наградам':'Войти в цех №16'):'К следующей отметке',nextStop);
    btn('Ещё погулять',walk,nav);
  }
  const bells=[523,659,784],pattern=[0,2,1,0];
  function ring(){
    if(playing)return;
    hearing=[];playing=true;
    say('Звонок на перемену','Запомни четыре звука. Подсветка поможет, если звук выключен.');
    pattern.forEach((v,i)=>{
      timers.push(setTimeout(()=>{note(bells[v]);buttons.children[v].classList.add('ringing');},300+i*600));
      timers.push(setTimeout(()=>buttons.children[v].classList.remove('ringing'),750+i*600));
    });
    timers.push(setTimeout(()=>{playing=false;say('Теперь ты','Повтори последовательность из четырёх нот.');},2700));
  }
  function inspect(i){
    hero.frame=0;
    display('visit',names[i],'ЕКАТЕРИНБУРГ  /  '+(i+1)+' ИЗ 4');
    if(i===0){
      say('Аня','Вот этот двор. Вечером дома здесь становятся совсем разными. Сосчитай, сколько окон горит в серой девятиэтажке.');
      for(const n of [4,6,9])btn(String(n),()=>{
        if(n===6)souvenir(i,'Находка · родонит','Шесть. В сугробе у подъезда лежит розовый камень с чёрными прожилками. Сильва уткнулась носом в стекло, и в одном окне ей помахали.');
        else say('Лев','Считай только жёлтые окна в большом доме. Одно прячется у самой крыши.');
      });
    }else if(i===1){
      for(let j=0;j<3;j++)btn(['До','Ми','Соль'][j],()=>{
        if(playing)return;note(bells[j]);
        if(pattern[hearing.length]!==j){hearing=[];say('Ещё разок','Попробуй снова. Начни с «до».');return;}
        hearing.push(j);say('Попаданий · '+hearing.length+' / 4',hearing.map(k=>['До','Ми','Соль'][k]).join(' · '));
        if(hearing.length===4)souvenir(i,'Находка · мелок','В коридоре кто-то выбил мелом ритм по батарее. Сильва вскочила первой. Вот кто точно знает, что такое перемена.');
      });
      btn('Повторить звонок',ring,nav);btn('Подсказка',()=>{if(!playing)say('Лев','До, соль, ми, до. Я всё записал на лапе.');},nav);
      ring();
    }else if(i===2){
      say('Никита','Покажешь, как ты сама сняла бы этот город? Я пока подержу Сильву.');
      for(const [key,label] of [['river','Река и отражения'],['house','Дом Севастьянова'],['silva','Нос Сильвы']])btn(label,()=>{
        f.photo=key;souvenir(i,'Снимок на память · '+label,key==='silva'?'В кадре восемь процентов Екатеринбурга и девяносто два процента любопытства.':'Эту открытку мы заберём с собой. Из дома её можно будет снова открыть.');
      });
    }else{
      say('Монтаж первой биеннале','На шее у Ани снова пропуск. Под ногами удлинитель, до открытия минута. Лев держит две таблички. Какую повесим?');
      btn('«Идёт монтаж»',()=>souvenir(i,'Пропуск в цех','Посетители чинно разглядывают удлинитель. Лев шепчет, что ещё пять минут, и он начнёт проводить экскурсии.'));
      btn('«Выставка открыта»',()=>souvenir(i,'Пропуск в цех','Никита отошёл на три шага и задумался. «Слушай, этот удлинитель здесь очень точно лежит».'));
    }
    btn('На улицу',walk,nav);
  }
  function factory(){
    display('factory','Уральская сборка','НИКИТА   /   ОТДЕЛ КОНТРОЛЯ КАЧЕСТВА');
    stamped=false;chosen=1;press=0;
    if(f.part===5){
      say('Мастер','Пять вещей на месте. А вот сделать вторую Аню не получится. За паспортом вернёшься с печатью. Забирай камень. Видите зелёную ящерицу? Идите за ней.');
      btn('В малахитовую пещеру',()=>stage('cave'));return;
    }
    say('Деталь '+(f.part+1)+' / 5 · Выбери предмет',tasks[f.part]);
    exhibits[f.part].forEach((label,i)=>btn(label,()=>stamp(i)));
    btn('Прогуляться по городу',()=>stage('city'),nav);
  }
  function stamp(i){
    if(stamped||f.part>=5)return;
    press=1;chosen=i;
    if(i!==targets[f.part]){
      note(196);say('ОТК · брак',[
        'Получился жаворонок. Перепроверь утренний рецепт.',
        'Получился проводник дальнего следования. Тут нужно что-то со страницами.',
        'Игла проигрывателя в недоумении. Нужен винил.',
        'У этой детали должно быть четыре лапы.',
        'Посмотри на цвет камня из двора.'
      ][f.part]);return;
    }
    stamped=true;note(660);clear();say('ОТК · принято',replies[f.part]);f.part++;checkpoint();
    btn(f.part===5?'За печатью':'Следующая деталь',factory);
  }
  function puzzle(){
    display('cave','Шкатулка под горой','РОДОНИТ   /   МАЛАХИТ');
    say('Проводник · ящерица','Поверни зеркала касанием или цифрами 1–6. Доведи розовый луч от камня до золотого замка.');
    btn('Подсказать ход',()=>{
      const i=f.turns.findIndex((v,i)=>v!==[0,0,1,1,0,0][i]);
      if(i>=0)say('Ящерица','Поверни зеркало №'+(i+1)+'. Следи, куда пошёл свет.');
    });
    btn('Сначала',()=>{f.turns=[1,0,0,0,1,1];checkpoint();puzzle();});
    check();
  }
  function check(){
    if(f.turns.join('')==='001100'){
      clear();say('Замок щёлкнул','Розовая прожилка пробежала по камню. Внутри шкатулки шуршит шёлк.');
      btn('Открыть шкатулку',()=>stage('crown'));
    }
  }
  function turn(i){
    if(f.turns.join('')==='001100')return;
    f.turns[i]=1-f.turns[i];note(392*2**(i/12));checkpoint();
    say('Зеркало №'+(i+1),'Смотри на последний освещённый камень. Если луч уходит в стену, переверни его.');
    check();
  }
  function crown(){
    display('crown','Сделано на Урале','ЕДИНСТВЕННЫЙ ЭКЗЕМПЛЯР');
    say(...epilogue[f.line]);btn(f.line===epilogue.length-1?'Домой':'Дальше',()=>{
      if(f.line===epilogue.length-1){stage('book');return;}
      f.line++;checkpoint();crown();
    });
  }
  function book(){
    display('book','Ещё одну главу','ДОМА   /   ДОЖДЬ ЗА ОКНОМ');
    say('Аня читает вслух · '+(f.page+1)+' / 4',pages[f.page]);
    if(f.page>0)btn('Назад',()=>{f.page--;checkpoint();book();},nav);
    if(f.page<3)btn('Перевернуть страницу',()=>{f.page++;checkpoint();book();});
    else btn(f.unlocked?'Закрыть книгу':'Зажечь звезду ★',()=>{
      if(!f.unlocked){f.unlocked=true;f.wear=true;finish();}
      stage('done');
    });
  }
  function passport(){
    display('done','Паспорт № 16','УРАЛ   /   ЕДИНСТВЕННЫЙ ЭКЗЕМПЛЯР');
    say('Анна · Екатеринбург','Родонит, музыка, книги и немного упрямства. Сильва проверила. На прогулках запас тепла теперь расходуется вдвое медленнее.');
    btn(f.wear?'Снять наряд':'Надеть наряд',()=>{f.wear=!f.wear;checkpoint();passport();});
    btn('В Екатеринбург',()=>{hero.x=48;walk();});
    btn('Читать у окна',()=>{f.page=0;book();});
    btn('Моя открытка',()=>{
      display('photo','Открытка с Плотинки','ЕКАТЕРИНБУРГ   /   НА ПАМЯТЬ');
      say('Из поездки на Урал','Хорошо, что мы взяли с собой фотоаппарат.');btn('К паспорту',passport);
    });
    btn('Вернуться в город',exit,nav);
  }
  function resume(){({train,city:walk,factory,cave:puzzle,crown,book,done:passport})[f.stage]();}
  function act(x,y){
    if(view==='city'){
      const gx=x+Math.round(Math.max(0,Math.min(560,hero.x-210)));
      const i=points.findIndex(a=>Math.abs(a-gx)<85&&y<165);
      target={x:i>=0?points[i]:Math.max(22,Math.min(957,gx)),i};
    }else if(view==='factory'&&y>65&&y<160){
      const i=[83,210,337].findIndex(a=>Math.abs(a-x)<53);if(i>=0)stamp(i);
    }else if(view==='cave'){
      const i=crystals.findIndex(([a,b])=>Math.hypot(a-x,b-y)<36);if(i>=0)turn(i);
    }
  }
  canvas.onpointerdown=e=>{
    e.preventDefault();canvas.focus({preventScroll:true});const rect=canvas.getBoundingClientRect();
    act((e.clientX-rect.left)*420/rect.width,(e.clientY-rect.top)*210/rect.height);
  };
  dlg.onkeydown=e=>{
    e.stopPropagation();
    if(view==='city'&&['ArrowRight','ArrowLeft','KeyA','KeyD'].includes(e.code)){
      e.preventDefault();held.add(e.code);target=null;canvas.focus({preventScroll:true});
    }
    if(e.repeat)return;
    if(view==='factory'&&!stamped&&f.part<5){
      if(e.code==='ArrowLeft'||e.code==='ArrowRight'){
        e.preventDefault();chosen=(chosen+(e.code==='ArrowLeft'?2:1))%3;canvas.focus();return;
      }
      if(e.code==='Space'&&e.target===canvas){e.preventDefault();stamp(chosen);return;}
    }
    if(view==='city'&&e.target===canvas&&e.code==='Space'&&near>=0){e.preventDefault();inspect(near);return;}
    if(view==='cave'&&/^[1-6]$/.test(e.key))turn(+e.key-1);
    if(view==='factory'&&/^[1-3]$/.test(e.key))stamp(+e.key-1);
    if(e.code==='Space'&&e.target===canvas&&buttons.childElementCount===1){e.preventDefault();buttons.firstChild.click();}
  };
  dlg.onkeyup=e=>held.delete(e.code);
  function draw(now){
    const dt=Math.min(.06,(now-last)/1000);last=now;
    if(!reduced)time+=dt;
    if(view==='city')move(dt);
    audio.tick(view,!muted&&!document.hidden);
    c.save();c.imageSmoothingEnabled=false;
    if(view==='train')cabin(c,time,tea);
    if(view==='city'||view==='visit')city(c,time,hero,f.visited);
    if(view==='photo'){
      const frame={x:589,dir:1,frame:0};
      c.translate(210,105);const z=f.photo==='house'?1.32:1;c.scale(z,z);c.translate(-210,f.photo==='house'?-77:-105);
      city(c,time,frame,[],true);
      if(f.photo==='silva')corgi(c,175,195,time*60,1,'happy',5);
      c.restore();c.save();
      c.strokeStyle='#ffefcf';c.lineWidth=12;c.strokeRect(0,0,420,210);
      c.fillStyle='#153739';c.fillRect(108,178,204,26);
      c.fillStyle='#ffe0a2';c.font='bold 12px monospace';c.textAlign='center';c.fillText('ЕКАТЕРИНБУРГ  ·  16 ДЕК',210,195);
    }
    if(view==='factory'){
      press=Math.max(0,press-dt*3);
      conveyor(c,time,items[Math.min(4,f.part-(stamped?1:0))],chosen,f.part,Math.sin(press*Math.PI)*9);
    }
    if(view==='cave')cave(c,time,f.turns,f.turns.join('')==='001100');
    if(view==='crown')coronation(c,time);
    if(view==='done')certificate(c,f.wear);
    if(view==='book')home(c,time,f.page);
    c.restore();animation=requestAnimationFrame(draw);
  }
  function exit(){
    cancelAnimationFrame(animation);timers.forEach(clearTimeout);audio.close();window.removeEventListener('blur',blur);
    checkpoint();if(sound.userWantsMusic)sound.startMusic();
    dlg.close();dlg.remove();leave();
  }
  function blur(){held.clear();target=null;}
  window.addEventListener('blur',blur);
  dlg.oncancel=e=>{e.preventDefault();exit();};el('.exit').onclick=exit;
  dlg.showModal();volume();resume();checkpoint();animation=requestAnimationFrame(draw);
}
