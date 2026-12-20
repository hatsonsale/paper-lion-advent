import {cars,paints,neon,tracks,heat,step} from './rally.js?v=71';
import {garage,lounge,race} from './rallyArt.js?v=71';
import {playChip} from './chip.js?v=63';

const tunes=[
  [115,57,'neon','A..EH..K M..K.H.E F..IH..E D.E.H.E.','A---A..A F---F..F D---D..D H---H..H','..E...H. ..E...A. ..D...F. ..E...H.'],
  [134,55,'rush','A.A.H..K .M.K.H.E A.A.H..K .E.D.E..','A.A.A..A H.H.H..H F.F.F..F D.D.E..E','..H...M. ..K...H. ..E...M. ..K...H.'],
  [128,60,'disco','E..H.K.. A..K.H.E F..I.H.. E.D..A..','A..A.A.A H..H.H.H F..F.F.F D..D.D.D','...E.H.. ...K.M.. ...F.I.. ...H.E..'],
  [132,57,'neon','A---H.K. M--K.H.E F---I.H. E--D.E.. A---H.K. M--K.H.E F--.H..K H---E---','A.A.A.A. A.A.A.A. F.F.F.F. H.H.H.H. A.A.A.A. D.D.D.D. F.F.F.F. H.H.H.H.','..E.H.M. ..E.H.M. ..I.M.I. ..K.M.K. ..E.H.M. ..H.K.H. ..I.M.I. ..K.M.K.']
];
const presets=['АНЯ','ЛЕВ','ЕКБ','БАЙТ','А020','ВС'];
const parts=[
  ['Машина','model',cars.map(a=>a[0])],
  ['Краска','paint',['Вишня','Мандарин','Лимон','Бирюза','Кобальт','Сирень','Снег','Графит']],
  ['Диски','rim',['Серебро · 5','Золото · 8','Лёд · 12']],
  ['Спойлер','wing',['Без крыла','Низкий','Высокий']],
  ['Неон','glow',['Лазурь','Фуксия','Ультрафиолет','Лайм','Без неона']],
  ['Винил','mark',['Чистый кузов','Полосы','Звезда №20','Шашки']],
  ['Номер','plate',presets]
];
export function club({state,save,sound,finish,leave}){
  const f=state.club20??={kit:{model:0,paint:0,rim:0,wing:1,glow:0,mark:2,plate:'АНЯ'},results:[],done:false};
  // Keep the original cup and unlocked races, but compare times only over equal distances.
  if(!f.longCourse){
    f.shortCourse=f.results.map(r=>({...r}));
    f.results=f.results.map(r=>({win:r.win,best:null}));
    f.longCourse=true;
  }
  const kit=f.kit;
  const dlg=document.createElement('dialog');dlg.id='club20';dlg.setAttribute('aria-label','Воскресенье в компьютерном клубе');
  dlg.innerHTML='<header><b>20 ДЕК · БАЙТ</b><button class="audio"></button><button class="close" aria-label="На карту">✕</button></header><canvas width="640" height="360" tabindex="0" aria-label="Гоночный клуб"></canvas><section><h2></h2><p aria-live="polite"></p><nav></nav><div class="picks"></div><footer></footer></section>';
  document.body.append(dlg);
  const el=q=>dlg.querySelector(q),canvas=el('canvas'),c=canvas.getContext('2d'),nav=el('nav'),picks=el('.picks'),footer=el('footer');
  const held=new Set(),touch=new Map(),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let mode,h,which=0,tab=0,frame,t=0,walk=0,last=performance.now(),muted=!sound.userWantsMusic,track=-1,player;
  clearTimeout(sound.resumeTimer);sound.stopMusic(true);sound.ensureContext();
  const ac=sound.ctx,motor=ac.createOscillator(),vol=ac.createGain();
  motor.type='triangle';vol.gain.value=0;motor.connect(vol).connect(ac.destination);motor.start();
  function music(){
    player?.pause();player=null;
    el('.audio').textContent=muted?'Звук выкл.':'Звук вкл.';
    if(!muted&&track>=0)player=playChip(ac,tunes[track],music);
  }
  function page(id,title,text){
    mode=id;dlg.dataset.stage=id;held.clear();touch.clear();nav.replaceChildren();picks.replaceChildren();footer.replaceChildren();
    el('h2').textContent=title;el('p').textContent=text;canvas.focus({preventScroll:true});dlg.scrollTop=0;
    const next=id==='race'?which+1:id==='pause'?-1:0;
    if(next!==track){track=next;music();}
  }
  function button(label,fn,where=footer,main=false){
    const b=document.createElement('button');b.textContent=label;b.onclick=fn;if(main)b.className='primary';where.append(b);return b;
  }
  function enter(){
    page('club','Воскресенье. Два места рядом.','Никита: я сегодня хочу немного заземлиться. Сядем за компы, погоняем?\nАня: давай. Только я у окна.');
    button('Занять места 02 и 03',approach,footer,true);
  }
  function approach(){
    if(mode!=='club')return;
    walk=reduced?1:0;page('walk','Места 02 и 03','Две мышки, один удлинитель. Лев следит за временем.');
  }
  function shop(){
    const [,key,values]=parts[tab];
    page('garage','Гараж Ани',cars[kit.model][1]+'  ·  '+Math.round(cars[kit.model][2]*3.6)+' км/ч без нитро');
    parts.forEach(([name],i)=>button(name,()=>{tab=i;shop();},nav).setAttribute('aria-pressed',String(tab===i)));
    values.forEach((v,i)=>{
      const value=key==='plate'?v:i;
      const b=button(v,()=>{kit[key]=value;save();shop();},picks);
      b.setAttribute('aria-pressed',String(kit[key]===value));
      const color=key==='paint'?paints[i]:key==='glow'?neon[i]:null;
      if(color)b.style.borderBottom='4px solid '+color;
    });
    button('К заездам  →',menu,footer,true);
    if(f.done)button('На карту',exit);
  }
  function menu(){
    page('routes','Ночной кубок  ·  '+f.results.length+' / 3','Финишируй на всех трёх трассах за звезду. Победы и лучшее время сохраняются отдельно.');
    tracks.forEach(([title,desc,len,rival],i)=>{
      const result=f.results[i];
      const b=button((i+1)+'   '+title+'    ·    '+(result?(result.win?'★ ':'✓ ')+(result.best==null?len+' м':result.best.toFixed(1)+' с'):len+' м')+'\n'+desc+'   /   '+rival,()=>{which=i;brief();},picks,i===f.results.length);
      b.disabled=i>f.results.length;
    });
    button('В гараж',shop);
    if(f.done)button('Кубок',ending,footer,true);
  }
  function brief(){
    h=heat(which,kit);
    page('brief',tracks[which][0]+'  /  '+tracks[which][3],tracks[which][5]+' Газ автоматический. Без управления машина замедлится. Стрелки или A/D — руль, ↓ — тормоз, пробел — нитро. Тормози в повороте для дрифта.');
    button('Старт',drive,footer,true);button('Сменить трассу',menu);
  }
  function drive(){
    page('race','','');last=performance.now();
    for(const [key,name] of [['left','◀'],['right','▶'],['brake','Тормоз'],['boost','Нитро']]){
      const b=button(name,null,picks);
      b.dataset.control=key;b.setAttribute('aria-label',key==='left'?'Влево':key==='right'?'Вправо':name);
      b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);touch.set(e.pointerId,key);};
      b.onpointerup=b.onpointercancel=b.onlostpointercapture=e=>touch.delete(e.pointerId);
      b.oncontextmenu=e=>e.preventDefault();
    }
    button('Ⅱ Пауза',pause,footer);
  }
  function pause(){
    if(mode!=='race')return;
    page('pause','Пауза','Время в клубе остановилось.');
    button('Продолжить',drive,footer,true);button('Заново',brief);button('К заездам',menu);button('На карту',exit);
  }
  function result(){
    const prev=f.results[which];
    f.results[which]={best:Math.min(prev?.best??Infinity,h.time),win:h.lead||!!prev?.win};
    if(f.results.length===3&&!f.done){f.done=true;finish();}
    save();
    const line=which===2?(h.lead?'Никита: можно реванш? Я только понял, где тут нитро.':'Никита: давай ещё кружок? Я оплачу следующий час.'):which===1?(h.lead?'Хейтер: отписываюсь. До следующего заезда.':'Хейтер: вообще-то я все посты читаю.'):
      h.lead?'Кузнецова: а давай ещё один заезд?':'Кузнецова: на прямой жми нитро!';
    page('result',(h.lead?'Победа':'Второе место')+'  ·  '+h.time.toFixed(1)+' с',line+'\nДрифт '+h.slides.toFixed(1)+' с   /   Рекорд '+f.results[which].best.toFixed(1)+' с'+(which===2?'   /   ★ Звезда в альбоме':''));
    button(which===2?'Выйти из-за компьютера':'Следующая трасса',which===2?ending:()=>{which++;brief();},footer,true);
    button('Реванш',brief);button('В гараж',shop);
  }
  function ending(){
    const reply=f.results[2].win?'Никита: ага. Меня сейчас в Нижнем очень хорошо заземлили.':'Никита: ага. А куда делись два часа?';
    page('end','★ Станция №20 пройдена','Аня: ну что, заземлился?\n'+reply+'\nПобеды '+f.results.filter(a=>a.win).length+' / 3. Твоя машина у дома, рядом со станцией №19.');
    button('На карту',exit,footer,true);button('Ещё заезд',menu);
  }
  const bindings={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ArrowDown:'brake',KeyS:'brake',Space:'boost',ShiftLeft:'boost',ShiftRight:'boost'};
  dlg.onkeydown=e=>{
    e.stopPropagation();
    if(e.code==='Escape'){e.preventDefault();if(!e.repeat)back();return;}
    if(mode==='race'){
      if(e.target!==canvas&&e.code==='Space')return;
      if(bindings[e.code]){e.preventDefault();held.add(e.code);}
      if(e.code==='KeyP'&&!e.repeat)pause();
    }else if(e.target===canvas&&!e.repeat&&['Enter','Space'].includes(e.code)){
      e.preventDefault();el('.primary')?.click();
    }
  };
  dlg.onkeyup=e=>held.delete(e.code);
  function back(){
    if(mode==='race')pause();
    else if(mode==='pause')drive();
    else if(['brief','result'].includes(mode))menu();
    else exit();
  }
  function blurred(){held.clear();touch.clear();pause();}
  function hidden(){if(document.hidden)blurred();}
  function exit(){
    cancelAnimationFrame(frame);window.removeEventListener('blur',blurred);document.removeEventListener('visibilitychange',hidden);
    track=-1;player?.pause();motor.stop();vol.disconnect();save();dlg.close();dlg.remove();
    if(sound.userWantsMusic)sound.startMusic();leave();
  }
  function loop(now){
    const dt=Math.max(0,Math.min(.1,(now-last)/1000));last=now;
    if(mode!=='pause')t+=dt;
    if(mode==='walk'){
      walk=Math.min(1,walk+dt*.85);
      if(walk===1){f.entered=true;save();shop();}
    }
    if(mode==='race'){
      const input={};
      for(const code of held)input[bindings[code]]=true;
      for(const key of touch.values())input[key]=true;
      h.braking=input.brake;
      const n=Math.ceil(dt*90);
      for(let j=0;j<n;j++)step(h,dt/n,input);
      if(h.done)result();
    }
    const driving=mode==='race'&&!muted;
    if(driving)motor.frequency.setTargetAtTime(45+h.speed*1.65,ac.currentTime,.065);
    vol.gain.setTargetAtTime(driving?.044:0,ac.currentTime,.04);
    if(['club','walk','end'].includes(mode))lounge(c,reduced?0:t,mode==='end'?1:walk);
    else if(['garage','routes'].includes(mode))garage(c,kit,t);
    else race(c,h,reduced?0:t,reduced);
    frame=requestAnimationFrame(loop);
  }
  dlg.oncancel=e=>{e.preventDefault();back();};canvas.onclick=approach;
  el('.close').onclick=()=>mode==='race'?pause():exit();
  el('.audio').onclick=()=>{sound.ensureContext();muted=!muted;music();canvas.focus();};
  window.addEventListener('blur',blurred);document.addEventListener('visibilitychange',hidden);
  dlg.showModal();if(f.entered)shop();else enter();frame=requestAnimationFrame(loop);
}
