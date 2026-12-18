import {bars,games,doors,carNos,barRoom,promenade,taxi,palette,evening} from './fridayArt.js?v=67';
import {darts,hockey,conversation,karaoke} from './fridayGames.js?v=67';
import {clamp} from './detourArt.js?v=66';
const times=['19:45','21:18','23:06','00:47'];
const descriptions=[
  'За стойкой горит камин. Никита уже взял дротики и рассказывает, что в детстве был почти профессионалом.',
  'На доске десять сортов. Никита читает описания вслух. К третьему крану Сильва ложится спать.',
  'На столе салфетки, свечка и карточка на случай, если вам вдруг станет не о чем поговорить.',
  'За пультом Сильва. На сцене два микрофона. Лев попросил стакан воды и залез в него сам.'
];
const exits=[
  'Никита · Здесь буквально за углом ещё одно место.   Лев · Секунду, я сверюсь с картой.',
  'Аня · Зайдём куда-нибудь потише? Мне надо тебе кое-что рассказать.',
  'Никита · Мы же можем просто посмотреть, как поют другие?   Аня · Ты уже вписал нас в очередь.',
  'Лев · Я забрал ваши куртки. И микрофон у Никиты. Со второго раза.'
];
const scales=['Свежи','Весело','Разговорились','Празднично','Пора домой'];
const fresh=()=>({stage:'intro',completed:[],results:[],bar:0,x:52,level:0,rounds:0,orders:{},water:0,food:0,zero:0,tries:0,answers:0});
const controls={ArrowRight:'Right',KeyD:'Right',ArrowLeft:'Left',KeyA:'Left',ArrowUp:'Up',KeyW:'Up',ArrowDown:'Down',KeyS:'Down'};
export function friday({state,sound,save,award,leave}){
  const f=state.friday18??={...fresh(),calm:matchMedia('(prefers-reduced-motion: reduce)').matches};
  const dlg=document.createElement('dialog');dlg.id='friday';dlg.setAttribute('aria-label','По одной и домой');
  dlg.innerHTML=`<article><header><div><small></small><h2></h2></div>
    <button class="motion"></button><button class="mute" aria-label="Музыка"></button><button class="exit" aria-label="На карту">✕</button></header>
    <div class="gauges"><div>Аня <b></b><i><em></em></i></div><div>Никита <b></b><i><em></em></i></div></div>
    <div class="view"><canvas width="420" height="240" tabindex="0" aria-label="Игровая сцена"></canvas></div>
    <section><strong></strong><p aria-live="polite"></p><div class="choices"></div><nav></nav></section></article>`;
  document.body.append(dlg);
  const el=q=>dlg.querySelector(q),canvas=el('canvas'),c=canvas.getContext('2d'),choices=el('.choices'),nav=el('nav');
  const keys=new Set(),p={x:f.x,dir:1,frame:0};
  let view,animation,last=performance.now(),t=0,vel=0,cam=0,target=null,near=-1,game=null,paused=false,muted=!sound.userWantsMusic;
  let clock=0,beat=0,wrong=false,pin='',joke=false;
  clearTimeout(sound.resumeTimer);sound.stopMusic(true);sound.ensureContext();
  function note(hz,d=.34,v=.055){if(!muted)sound.playPianoNote(hz,d,v);}
  const themes=[
    [62,66,69,71,69,66,64,62,59,62,66,69,67,66,64,57],
    [57,64,69,72,76,72,69,64,60,67,72,76,79,76,74,67],
    [60,63,67,70,69,67,63,62,58,62,65,68,67,65,62,60],
    [62,66,69,74,73,69,66,64,59,62,66,71,69,66,64,62],
    [54,61,66,69,68,66,61,57,50,57,62,66,69,66,62,57]
  ];
  function music(dt){
    if(muted||document.hidden||view==='play'&&f.bar===3)return;
    const k=['ride','receipt'].includes(view)?4:f.bar;
    clock-=dt;
    if(clock<=0){
      const midi=themes[k][beat++%16];
      note(440*2**((midi-69)/12),k===4?1.7:.5,.038);
      if(beat%4===1)note(440*2**((midi-93)/12),1.35,.055);
      clock=[.26,.23,.43,.3,.62][k];
    }
  }
  function checkpoint(){f.x=Math.round(p.x);save();}
  function gauges(){
    const values=[f.level,Math.min(4,f.level*1.25)];
    dlg.querySelectorAll('.gauges div').forEach((box,i)=>{
      box.querySelector('b').textContent=Math.round(values[i]*25)+'%';
      box.querySelector('em').style.width=values[i]*25+'%';
    });
    el('.motion').textContent=f.calm?'Без качки':'Эффекты вкл.';
    el('.motion').setAttribute('aria-pressed',String(!f.calm));
    el('.mute').textContent=muted?'Звук выкл.':'Звук вкл.';
  }
  function level(){return f.calm?0:f.level;}
  function stop(){keys.clear();target=null;vel=0;p.frame=0;}
  function clear(){choices.replaceChildren();nav.replaceChildren();}
  function show(id,title,tag){
    view=id;dlg.dataset.stage=id;el('h2').textContent=title;el('small').textContent=tag;
    clear();stop();choices.inert=false;choices.classList.remove('digits');dlg.classList.remove('paused');paused=false;game=null;near=-1;clock=0;beat=0;
    el('.gauges').hidden=['taxi','ride','receipt'].includes(id);
    dlg.style.setProperty('--neon',palette[f.bar]);gauges();
    canvas.style.transform='';canvas.focus({preventScroll:true});dlg.scrollTop=0;el('section').scrollTop=0;
  }
  function say(name,words){el('strong').textContent=name;el('p').textContent=words;}
  function btn(label,fn,host=choices){
    const b=document.createElement('button');b.textContent=label;b.onclick=fn;host.append(b);return b;
  }
  function stage(id){f.stage=id;checkpoint();resume();}
  function talk(lines,finish,i=0){
    clear();say(...lines[i]);btn(i+1===lines.length?'Продолжить':'Дальше',()=>i+1<lines.length?talk(lines,finish,i+1):finish());
  }
  function intro(){
    show('intro','По одной и домой','18 ДЕКАБРЯ  /  ПЯТНИЦА  /  19:32');
    talk([['Никита','По одной и домой?'],['Аня','Да, я тоже сегодня ненадолго.'],['Лев','Тогда я даже куртку снимать не буду.']],()=>stage('walk'));
  }
  const nextBar=()=>[0,1,2,3].find(i=>!f.completed.includes(i))??0;
  function walk(){
    show('walk','Пятничный переулок',times[f.bar]+'  /  '+scales[f.level]);
    say('Аня','Иди стрелками или коснись двери бара. На улице можно вернуться в любое открытое заведение.');
    btn(f.completed.length===4?'Обратно в паб':'К следующему бару',()=>go(nextBar()));
    btn('Домой на такси',requestTaxi,nav);
    if(f.star)btn('К чеку',()=>stage('receipt'),nav);
  }
  function go(i){
    if(!f.star&&i>f.completed.length){say('Лев','Сначала заглянем в «'+bars[f.completed.length]+'».');return;}
    target={x:doors[i],bar:i};canvas.focus();
  }
  function move(dt){
    const dx=Number(keys.has('Right'))-Number(keys.has('Left'));
    if(dx)target=null;
    const delta=target?target.x-p.x:0;
    if(target&&Math.abs(delta)<3){
      const id=target.bar;p.x=target.x;stop();
      if(id!=null)enter(id);
      return;
    }
    const speed=dx*114+(target?clamp(delta*7,-116,116):0);
    const k=level();
    vel+=(speed-vel)*Math.min(1,dt*22/(1+k*.83));
    if(Math.abs(vel)<1&&!speed)vel=0;
    p.x=clamp(p.x+vel*dt,24,1202);
    if(vel)p.dir=Math.sign(vel);
    p.frame=vel?Math.floor(t*9)%4:0;
    cam=clamp(Math.round(p.x-210),0,806);
    const i=doors.findIndex(x=>Math.abs(p.x-x)<39);
    if(i!==near){
      near=i;
      if(i>=0)say(bars[i],games[i]+' · Пробел или коснись двери.');
      else say('Пройдено '+f.completed.length+' из 4','Улица ведёт вправо. Чтобы вернуться, иди влево.');
    }
  }
  function enter(i){
    if(!f.star&&i>f.completed.length){go(i);return;}
    f.bar=i;p.x=doors[i];stage('bar');
  }
  function bar(){
    const i=f.bar;
    show('bar',bars[i],times[i]+'  /  БАР '+(i+1)+' ИЗ 4');
    say(games[i],descriptions[i]);
    if(f.orders[i])btn('Играть · '+games[i],ready);
    else{
      btn('Пиво',()=>order('beer'));
      btn('Безалкогольное',()=>order('zero'));
      btn('Вода и закуска',()=>order('snack'));
    }
    if(f.orders[i])btn('Меню',menu,nav);
    btn('На улицу',()=>stage('walk'),nav);btn('Домой',requestTaxi,nav);
  }
  function order(id){
    if(!f.orders[f.bar]){
      f.orders[f.bar]=id;
      if(id==='beer'){f.rounds++;f.level=Math.min(4,f.level+1);}
      if(id==='zero'){f.zero++;f.level=Math.max(0,f.level-1);}
      if(id==='snack'){f.water++;f.food++;f.level=Math.max(0,f.level-2);}
      checkpoint();
    }
    bar();say('Бармен',id==='beer'?'Один раунд на двоих. Сильве — миска воды. Уровень эффектов можно изменить в меню.':id==='zero'?'Два безалкогольных. Лев уже занял лучшие места.':'Вода, тосты и картошка. Заодно передохнём.');
  }
  function menu(){
    const from=view;
    show('menu',bars[f.bar],'МЕНЮ  /  ПЕРЕРЫВ');
    say('Бармен','Вода или закуска снижают игровые эффекты. Все игры доступны с любым напитком.');
    for(const [name,key] of [['Вода','water'],['Гренки','food'],['Безалкогольное','zero']]){
      btn(name,()=>{f[key]++;f.level=Math.max(0,f.level-1);gauges();checkpoint();say('Заказ принят',name+' на столе. '+scales[f.level]+'.');});
    }
    btn('Назад',from==='after'?after:bar,nav);
  }
  function ready(){
    show('ready',games[f.bar],bars[f.bar]+'  /  '+times[f.bar]);
    say('Как играть',[
      'Три броска у каждого. Сначала поймай центр по горизонтали и вертикали, затем выбери силу. Пробел или касание.',
      'Защищай левые ворота. Перетаскивай биту пальцем, мышью или двигай стрелками. Игра до пяти голов.',
      'Нажимай слова по порядку, чтобы закончить фразу. Один раз можно забыть, о чём шла речь.',
      'Лови ноты на светлой полоске. Используй стрелки, кнопки или сами дорожки. Полые ноты — эхо.'
    ][f.bar]);
    btn('Начать',play);btn('К столику',bar,nav);
  }
  function play(){
    show('play',games[f.bar],times[f.bar]+'  /  '+bars[f.bar]);dlg.dataset.game=String(f.bar);
    game=[darts,hockey,conversation,karaoke][f.bar]({c,btn,say,note,end,level,held:dir=>Number(keys.has(dir))});
    const pause=btn('Пауза',togglePause,nav);pause.className='pause';
    btn('Начать заново',ready,nav);btn('К столику',bar,nav);
  }
  function togglePause(){
    if(!game)return;
    paused=!paused;stop();
    el('.pause').textContent=paused?'Продолжить':'Пауза';
    choices.inert=paused;dlg.classList.toggle('paused',paused);
    if(!paused)canvas.focus();
  }
  function end(result,reply){
    if(!game)return;
    if(!f.completed.includes(f.bar))f.completed.push(f.bar);
    f.results[f.bar]=result;f.reply=reply;
    note(988,.62);stage('after');
  }
  function after(){
    show('after',bars[f.bar],times[f.bar]+'  /  '+scales[f.level]);
    say(f.results[f.bar],f.reply);
    btn('Ну всё, пойдём',()=>{
      f.answers++;checkpoint();say('Домой?',exits[f.bar]);clear();
      btn('На такси',requestTaxi);
      if(f.completed.length<4)btn('Ещё в одно место',()=>{stage('walk');go(nextBar());});
      else btn('Снова на улицу',()=>stage('walk'));
      btn('А сколько времени?',()=>say('Часы на стене',f.completed.length===4?'02:38. Лев держит две куртки и смотрит на дверь.':'Уже '+times[f.completed.length]+'. А вышли на полчаса.'),nav);
    });
    btn('Реванш',ready,nav);btn('Вода и закуски',menu,nav);
  }
  function requestTaxi(){
    f.returnTo=f.stage;f.taxi='unlock';wrong=false;joke=false;stage('taxi');
  }
  function cab(){
    show('taxi','Домой на такси',f.completed.length===4?'02:38  /  ПЯТНИЦА ЗАТЯНУЛАСЬ':'ВЫЗОВ ТАКСИ');
    pin='';
    if(f.taxi==='unlock'){
      say('Введите код 1 8 1 2','Лев · Восемнадцатое декабря. Я специально придумал такой пароль, чтобы никто не забыл.');
      choices.classList.add('digits');
      for(const n of [1,2,3,4,5,6,7,8,9,0])btn(n,()=>{
        const guess=pin+n;
        if(!'1812'.startsWith(guess)){pin='';f.tries++;say('Код · 1 8 1 2','Лев · Попробуй с начала. Смотри на цифры.');return;}
        pin=guess;say('Код · 1 8 1 2',pin.padEnd(4,'_').split('').join('  '));note(395+n*30);
        if(pin==='1812'){f.taxi='address';checkpoint();cab();}
      });
    }else if(f.taxi==='address'){
      say('Куда едем?','Никита · Я знаю короткую дорогу.   Аня · Мы берём такси.');
      for(const label of ['Дом книги','Нескучный сад','Домой','ООО «Вторчермет»','Екатеринбург','ГЭС-2'])btn(label,()=>{
        if(label==='Домой'){f.taxi='car';checkpoint();cab();}
        else{f.tries++;say('Лев','«'+label+'»? Давайте хотя бы сегодня доедем домой.');}
      });
    }else{
      say('М 178 ОК · белая','Аня · Никит, это не наша.   Никита · А какая? Они все белые.');
      carNos.forEach((num,i)=>btn(num,()=>pickCar(i)));
    }
    btn('Назад',()=>stage(f.returnTo||'walk'),nav);
  }
  function pickCar(i){
    if(i!==1){wrong=true;f.tries++;say('Водитель','Я вообще-то за Борисом с катка. У вас номер М 178 ОК.');return;}
    stage('ride');
  }
  function ride(){
    show('ride','По дороге домой','МОСКВА  /  НОЧНОЙ ТАРИФ');
    say('Никита','Слушай, а давай пешком? Тут недалеко.');
    btn('Посмотреть на Никиту',()=>{
      joke=true;clear();say('Станция №17 · Мы точно туда идём?','Желание свернуть не туда — 100%.');
      btn('Никита. Нет.',()=>{joke=false;clear();say('Лев','Я сохранил чек. Просто чтобы в следующий раз мы все понимали, сколько длится «полчасика».');btn('Забрать чек',settle);});
    });
  }
  function settle(){
    if(!f.star){f.star=true;f.outfit=true;f.photo=f.bar;award();}
    stage('receipt');
  }
  function receipt(){
    show('receipt','По одной и домой','ПЯТНИЦА  /  ЧЕК № 1812');
    say('Хорошо, что мы сегодня ненадолго','');
    const roll=document.createElement('div');roll.className='receipt18';
    const rows=[['Вышли','19:32'],['Домой',f.completed.length===4?'02:47':times[f.completed.length]],['Баров с играми',f.completed.length+' / 4'],['Пиво · раундов',f.rounds],['Безалкогольное',f.zero],['Вода и закуски',f.water+f.food],['Ошибок в такси',f.tries],['Фраз «Ну всё, пойдём»',f.answers]];
    for(const [k,v] of rows){
      const row=document.createElement('div');row.innerHTML='<span>'+k+'</span><b>'+v+'</b>';roll.append(row);
    }
    for(const line of f.results)if(line){const row=document.createElement('div');row.textContent=line;roll.append(row);}
    choices.append(roll);
    btn('На карту',exit,nav);btn('Снова в бары',()=>stage('walk'),nav);
    btn(f.outfit?'Снять наряд':'Надеть наряд',()=>{f.outfit=!f.outfit;checkpoint();receipt();},nav);
  }
  function resume(){({intro,walk,bar,after,taxi:cab,ride,receipt})[f.stage]();}
  function location(e){
    const a=canvas.getBoundingClientRect();return [(e.clientX-a.left)*420/a.width,(e.clientY-a.top)*240/a.height];
  }
  canvas.onpointerdown=e=>{
    e.preventDefault();canvas.focus({preventScroll:true});
    const [x,y]=location(e);
    if(game&&!paused){canvas.setPointerCapture(e.pointerId);game.tap(x,y);return;}
    if(view==='walk'){
      const gx=x+cam,i=doors.findIndex(dx=>Math.abs(dx-gx)<90&&y<166);
      if(i>=0)go(i);else target={x:clamp(gx,24,1202)};
    }else if(view==='taxi'&&f.taxi==='car'&&y>109)pickCar(clamp(Math.floor(x/140),0,2));
  };
  canvas.onpointermove=e=>{if(game?.drag&&!paused)game.drag(...location(e));};
  dlg.onkeydown=e=>{
    e.stopPropagation();
    if(game&&e.code==='KeyP'&&!e.repeat){togglePause();return;}
    if(paused)return;
    if(controls[e.code]&&(game||view==='walk')){
      e.preventDefault();keys.add(controls[e.code]);canvas.focus({preventScroll:true});
    }
    if(e.repeat)return;
    if(game){
      if(e.code==='Space'&&e.target!==canvas)return;
      if(e.code==='Space')e.preventDefault();
      game.key?.(e.code);
    }else if(view==='walk'&&e.code==='Space'&&near>=0&&e.target===canvas){
      e.preventDefault();enter(near);
    }else if(view==='taxi'&&f.taxi==='unlock'&&/^[0-9]$/.test(e.key)){
      [...choices.children].find(b=>b.textContent===e.key)?.click();
    }
  };
  dlg.onkeyup=e=>keys.delete(controls[e.code]);
  function draw(now){
    const dt=document.hidden?0:Math.min(.055,(now-last)/1000);last=now;
    if(!paused){
      t+=dt;music(dt);c.save();c.imageSmoothingEnabled=false;
      if(view==='walk')move(dt);
      if(view==='walk')promenade(c,t,p,{...f,level:level()},cam);
      else if(view==='play'&&game)game.frame(dt);
      else if(view==='taxi')taxi(c,t,false,wrong,f.taxi);
      else if(view==='ride')taxi(c,t,true);
      else barRoom(c,t,f.bar,level());
      c.restore();
      if(view==='walk'||view==='bar')canvas.style.transform=level()>1?'scale(1.025) rotate('+Math.sin(t*1.6)*level()*.22+'deg)':'';
      if(view==='taxi'&&f.taxi==='unlock')[...choices.children].forEach((b,i)=>b.style.transform='translateY('+Math.sin(t*2+i)*level()+'px)');
      if(joke&&view==='ride'){
        c.fillStyle='#131b30';c.fillRect(64,12,292,43);c.fillStyle='#ffcb74';c.font='bold 11px monospace';c.textAlign='center';
        c.fillText('О, А ТУТ ЧТО?',210,30);c.fillRect(77,38,266,6);
      }
    }
    animation=requestAnimationFrame(draw);
  }
  function blur(){stop();if(game&&!paused)togglePause();}
  function exit(){
    cancelAnimationFrame(animation);window.removeEventListener('blur',blur);
    checkpoint();if(sound.userWantsMusic)sound.startMusic();
    dlg.close();dlg.remove();leave();
  }
  el('.motion').onclick=()=>{f.calm=!f.calm;gauges();checkpoint();};
  el('.mute').onclick=()=>{muted=!muted;gauges();note(660);};
  el('.exit').onclick=exit;
  dlg.oncancel=e=>{e.preventDefault();exit();};window.addEventListener('blur',blur);
  dlg.showModal();resume();checkpoint();animation=requestAnimationFrame(draw);
}
