import { drawHall } from './hall.js?v=45';
import { organ } from './organ.js?v=45';

export function enterConcert(sound, award, leave) {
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
  const scene={player,zoom:1.13,lights:false,glass:false,tuned:false,seated:false};
  const stops=[
    ['lights','Зажечь свечи',129,131,150,165,'Аня','Теперь видно, что на скамейке у прохода кто-то оставил шарф. Кажется, я знаю чей.'],
    ['glass','Открыть витражи',363,72,363,160,'Лев','Смотри, снег за окном стал разноцветным. А вон та синяя снежинка только что упала Никите на нос.'],
    ['tuned','Настроить орган',240,105,240,158,'Аня','Слышишь, как долго держится звук? Уже убрала руки, а последняя нота всё ещё где-то под крышей.'],
    ['seated','Сесть рядом',310,183,295,200,'Никита','Я занял нам два места. Давай немного посидим и послушаем.'],
  ];
  let target, raf, last=performance.now(), started=0, step=0;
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
    b.textContent=label;b.onclick=fn;host.append(b);
    return b;
  }
  function clear(){
    actions.replaceChildren();
    nave.querySelectorAll('button').forEach(b=>b.remove());
  }
  function choose(){
    clear();
    const available=stops.slice(0,3).filter(s=>!scene[s[0]]);
    if(!available.length) available.push(stops[3]);
    for(const stop of available){
      const [,label,x,y]=stop;
      const walk=()=>{
        clear();target=stop;step=0;
        say('Аня','Иду…');
      };
      button(actions,label,walk);
      const mark=button(nave,'✦',walk);
      mark.setAttribute('aria-label',label);
      mark.style.left=(50+(x-240)*scene.zoom/4.8)+'%';
      mark.style.top=(50+(y-135)*scene.zoom/2.7)+'%';
    }
  }
  function arrive(){
    const [key,,,,,,name,line]=target;
    target=null;
    player.frame=0;scene[key]=true;
    say(name,line);
    if(key==='tuned') music.tune();
    if(key==='seated'){
      started=performance.now();
      music.begin();
      panel.classList.add('listening');
      button(actions,'Поговорить с Никитой',talk);
    }else choose();
  }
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
    if(target){
      const dx=target[4]-player.x,dy=target[5]-player.y;
      const d=Math.hypot(dx,dy);
      if(d<dt*160+1){player.x=target[4];player.y=target[5];arrive();}
      else{
        player.x+=dx/d*160*dt;player.y+=dy/d*160*dt;
        player.dir=dx>0?1:-1;player.frame=Math.floor(now/110)%4;
        step+=dt;
        if(step>.28){
          if(!muted) sound.playPianoNote(104,.12,.018);
          step=0;
        }
      }
    }
    if(scene.seated && !reduced) scene.zoom=1+.13*(1-Math.min(1,(now-started)/6500))**2;
    if(!nave.hidden) drawHall(ctx,scene,reduced?0:now);
    raf=requestAnimationFrame(draw);
  }
  function close(){
    cancelAnimationFrame(raf);
    music.stop();
    if(sound.userWantsMusic) sound.startMusic();
    panel.close();panel.remove();leave();
  }
  panel.oncancel=e=>{e.preventDefault();close();};
  panel.onkeydown=e=>e.stopPropagation();
  el('#hall-exit').onclick=close;
  say('Бумажный лев','В прошлый раз вы дошли до самого храма. Сегодня у нас целый зал для двоих. Зажги свечи, открой витражи и попробуй клавиши органа.');
  choose();panel.showModal();actions.firstChild.focus();
  raf=requestAnimationFrame(draw);
}
