import { puzzle } from './hallPuzzles.js?v=46';
import { drawHall } from './hall.js?v=48';
import { organ } from './organ.js?v=46';

export function enterConcert(sound, award, leave, progress, saveProgress) {
  const panel=document.createElement('dialog');
  panel.id='concert';
  panel.setAttribute('aria-label','Концерт для двоих');
  panel.innerHTML=`<section>
    <header><span>Святой Андрей · 13 декабря</span>
      <button id="organ-sound">Звук вкл.</button><button id="hall-exit" aria-label="Вернуться на улицу">✕</button>
    </header>
    <div class="nave"><canvas width="480" height="270" aria-label="Органный зал"></canvas></div>
    <img hidden alt="Приглашение для Ани и Никиты" src="assets/invitation.svg">
    <footer><p aria-live="polite"></p><div class="actions"></div></footer>
  </section>`;
  document.body.append(panel);
  const el=q=>panel.querySelector(q);
  const canvas=el('canvas'), ctx=canvas.getContext('2d'), nave=el('.nave');
  const actions=el('.actions'), message=el('p'), ticket=el('img');
  const player={x:240,y:245,dir:1,frame:0};
  const stops=[
    {id:'lights',label:'Зажечь свечи',x:147,y:160,mx:129,my:140,w:34,h:33,reply:'Свечи зажглись. На скамье виден знакомый шарф.'},
    {id:'glass',label:'Собрать витраж',x:367,y:160,mx:373,my:85,w:66,h:77,reply:'Смотри, от витража на полу лёг разноцветный снег.'},
    {id:'tuned',label:'Повторить мелодию',x:240,y:157,mx:240,my:84,w:66,h:77,reply:'Последняя нота ещё звучит под крышей.'},
    {id:'seated',label:'Сесть рядом',x:272,y:198,mx:310,my:190,w:34,h:25},
  ];
  const scene={player,zoom:1,lights:false,glass:false,tuned:false,seated:false,stops};
  for(const s of stops.slice(0,3)) scene[s.id]=progress==='listen' || progress.includes(s.id);
  let raf, last=performance.now(), started=0, step=0;
  let muted=!sound.userWantsMusic;
  clearTimeout(sound.resumeTimer);
  sound.stopMusic(true);
  sound.ensureContext();
  const music=organ(sound.ctx);
  function volume(){
    music.mute(muted);
    el('#organ-sound').textContent=muted?'Включить звук':'Звук вкл.';
    el('#organ-sound').setAttribute('aria-pressed',String(!muted));
  }
  volume();
  el('#organ-sound').onclick=()=>{ sound.ensureContext(); muted=!muted; volume(); };
  function say(name,text){
    const who=document.createElement('strong');
    who.textContent=name+'  ·  ';
    message.replaceChildren(who,text);
  }
  function button(host,label,fn) {
    const b=document.createElement('button');
    b.textContent=label;b.onclick=fn;host.append(b);return b;
  }
  const solved=()=>stops.slice(0,3).filter(s=>scene[s.id]).length;
  function clear(){ actions.replaceChildren(); }
  const held=new Set();
  const closeup=document.createElement('div');
  closeup.hidden=true;
  nave.append(closeup);
  canvas.tabIndex=0;
  let task=null, route=[], near=null, result='', announced='';
  function guide(){
    near=stops.find(s=>!scene[s.id] && Math.hypot(player.x-s.x,player.y-s.y)<25);
    const count=solved();
    const text=near ? (near.id==='seated' && count<3
      ? 'Никита ждёт на скамье. Ещё осталось задач — '+(3-count)+'.'
      : near.label+' · Пробел или коснись предмета')
      : result || (count===3 ? 'Иди к Никите на правой скамье и садись рядом.' :
        'Иди стрелками, WASD или касанием. Подойди к свечам слева, органу в центре или витражу справа.');
    if(text!==announced){say('Зал '+count+' / 3',text);announced=text;}
  }
  function returnToHall(){
    task?.cancel();task=null;
    closeup.hidden=true;closeup.replaceChildren();clear();
    announced='';canvas.focus({preventScroll:true});guide();
  }
  function interact(stop){
    if(!stop || task || scene.seated || scene[stop.id]) return;
    route=[];held.clear();player.frame=0;
    if(stop.id==='seated'){
      if(solved()<3){guide();return;}
      scene.seated=true;
      started=performance.now();
      music.begin();
      say('Никита','Я занял нам два места. Давай немного посидим и послушаем.');
      button(actions,'Поговорить с Никитой',talk).focus({preventScroll:true});
      return;
    }
    closeup.hidden=false;
    task=puzzle({kind:stop.id,host:closeup,actions,say,music,back:returnToHall,finish(){
      scene[stop.id]=true;
      result=solved()===3?'':stop.reply;
      saveProgress(stops.slice(0,3).filter(s=>scene[s.id]).map(s=>s.id));
    }});
  }
  // The crossing in front of the pews and the central aisle meet at (240,160).
  // Seat access is from the aisle at the end of the first row.
  function go(x,y,stop){
    held.clear();route=[];
    if ((y<=170) !== (player.y<=170)) route.push({x:240,y:160});
    if(stop?.id==='seated') route.push({x:259,y:198});
    route.push({x,y,stop});
  }
  canvas.onpointerdown=e=>{
    if(task || scene.seated) return;
    e.preventDefault();canvas.focus({preventScroll:true});
    const rect=canvas.getBoundingClientRect();
    const x=(e.clientX-rect.left)*480/rect.width,y=(e.clientY-rect.top)*270/rect.height;
    const stop=stops.find(s=>!scene[s.id] && Math.abs(x-s.mx)<s.w && Math.abs(y-s.my)<s.h);
    if(stop) go(stop.x,stop.y,stop);
    else if(y<171) go(Math.max(28,Math.min(x,451)),160);
    else go(Math.max(203,Math.min(x,277)),Math.min(254,y));
  };
  const directions={KeyW:[0,-1],KeyS:[0,1],KeyA:[-1,0],KeyD:[1,0],
    ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]};
  function onKey(e){
    e.stopPropagation();
    if(scene.seated) return;
    if(task){
      if(/^[1-5]$/.test(e.key) && !e.repeat) task.press(+e.key-1);
      return;
    }
    if(directions[e.code]){
      e.preventDefault();route=[];held.add(e.code);canvas.focus({preventScroll:true});
    }else if(['Space','Enter','KeyE'].includes(e.code) && e.target.tagName!=='BUTTON'){
      e.preventDefault();
      if(!e.repeat) interact(near);
    }
  }
  function move(now,dt){
    const speed=dt*135;
    let dx=0,dy=0;
    for(const k of held){dx+=directions[k][0];dy+=directions[k][1];}
    const target=route[0];
    if(target){dx=target.x-player.x;dy=target.y-player.y;}
    const size=Math.hypot(dx,dy);
    if(target && size<=speed+.1){
      player.x=target.x;player.y=target.y;route.shift();player.frame=0;
      if(target.stop){interact(target.stop);return;}
    }else if(size){
      const y=Math.min(254,Math.max(155,player.y+dy/size*speed));
      const x=Math.min(451,Math.max(28,player.x+dx/size*speed));
      if(y<=170 || (player.x>=201 && player.x<=279)) player.y=y;
      if(player.y<=170 || (x>=201 && x<=279)) player.x=x;
      if(dx) player.dir=dx>0?1:-1;
      player.frame=Math.floor(now/110)%4;
      step+=dt;
      if(step>.28){ if(!muted) sound.playPianoNote(104,.12,.018);step=0; }
    }else player.frame=0;
    guide();
  }
  const blur=()=>held.clear();
  window.addEventListener('blur',blur);
  panel.onkeydown=onKey;
  panel.onkeyup=e=>held.delete(e.code);
  const lines=[
    'Помнишь, мы хотели сходить сюда на органный концерт? Даже внутрь зашли. А орган так и не услышали.',
    'Мне нравится, что у нас до сих пор есть повод сюда вернуться. В следующий раз хочу сидеть вот так, рядом с тобой, и слушать уже настоящий орган.',
    'Ань, пойдём со мной на концерт? Дату выберем вместе. А после давай пешком до Театральной, даже если будет снег.',
  ];
  let line=0;
  function invitation(){
    clear();
    nave.hidden=true;ticket.hidden=false;
    say('Лев','Приглашение в Альбоме. Я проверил, мест действительно два. Придётся мне залезть в карман.');
    button(actions,'Послушать ещё',()=>{
      ticket.hidden=true;nave.hidden=false;clear();
      say('После снегопада','Для Ани · орган');
      button(actions,'К приглашению',invitation);
      button(actions,'На улицу',close);
    });
    button(actions,'На улицу',close);
  }
  function talk(){
    clear();
    say('Никита',lines[line++]);
    if(line<lines.length) button(actions,'Дальше',talk);
    else button(actions,'Пойдём! ♥',()=>{
      award();
      invitation();
    });
  }
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function draw(now){
    const dt=Math.min(.06,(now-last)/1000);
    last=now;
    if(!task && !scene.seated) move(now,dt);
    if(scene.seated && !reduced) scene.zoom=1+.09*Math.sin(Math.PI*Math.min(1,(now-started)/8500));
    if(!task && !nave.hidden) drawHall(ctx,scene,reduced?0:now);
    raf=requestAnimationFrame(draw);
  }
  function close(){
    task?.cancel();
    window.removeEventListener('blur',blur);
    cancelAnimationFrame(raf);
    music.stop();
    if(sound.userWantsMusic) sound.startMusic();
    panel.close();panel.remove();leave();
  }
  panel.oncancel=e=>{e.preventDefault();if(task) returnToHall();else close();};
  el('#hall-exit').onclick=close;
  panel.showModal();canvas.focus();guide();
  if(progress==='listen') interact(stops[3]);
  raf=requestAnimationFrame(draw);
}
