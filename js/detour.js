import {renderMap,paintRun,forks,origin,finishLine,clamp} from './detourArt.js?v=66';

// Existing photographs remain in their owner's browser. The chase never needs a camera.
export function archive17(card,f){
  const photos=[...new Set([...(f?.collection||[]),...(f?.game?.photos||[]),...(f?.roll||[])].filter(Boolean).map(p=>p.src))];
  if(!photos.length)return;
  const button=document.createElement('button');button.className='hud-btn';
  button.textContent='Старые снимки · '+photos.length;card.append(button);
  button.onclick=()=>{
    const dlg=document.createElement('dialog');dlg.id='city-roll';dlg.setAttribute('aria-label','Снимки прогулки');
    dlg.innerHTML='<img alt="Снимок прогулки"><p></p><nav><button>←</button><button>→</button><button>Закрыть</button></nav>';
    let i=0;
    function page(){
      dlg.querySelector('img').src=photos[i];
      dlg.querySelector('p').textContent=(i+1)+' / '+photos.length;
    }
    const [prev,next,exit]=dlg.querySelectorAll('button');
    prev.onclick=()=>{i=(i+photos.length-1)%photos.length;page();};
    next.onclick=()=>{i=(i+1)%photos.length;page();};
    exit.onclick=()=>dlg.close();dlg.onclose=()=>dlg.remove();dlg.onkeydown=e=>e.stopPropagation();
    document.body.append(dlg);page();dlg.showModal();
  };
}

const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const actor=(x,y)=>({x,y,dir:1,frame:0});
function approach(a,b,speed,dt,t){
  const dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy);
  const step=Math.min(speed*dt,len);
  if(len>0){a.x+=step*dx/len;a.y+=step*dy/len;}
  if(Math.abs(dx)>.01)a.dir=Math.sign(dx);
  a.frame=step>0?Math.floor(t*11)%4:0;
  return len<=step;
}
function fresh(){
  return {index:0,results:[],done:false};
}
export function stroll({state,sound,save,finish,leave}){
  const f=state.walk17??={};
  let run=f.chase??=fresh();
  const dlg=document.createElement('dialog');
  dlg.id='detour';dlg.setAttribute('aria-label','Мы точно туда идём?');
  dlg.innerHTML=`<article>
    <header><div><small>17 ДЕКАБРЯ · НЕСКУЧНЫЙ САД</small><h2>Мы точно туда идём?</h2></div>
      <button class="pause">Пауза</button><button class="exit" aria-label="На карту">✕</button></header>
    <div class="roadline"><b></b><span></span></div>
    <div class="viewport"><canvas width="420" height="280" tabindex="0" aria-label="Иди за Никитой стрелками, WASD или касанием. Рядом с ним нажми пробел."></canvas></div>
    <section><strong></strong><p aria-live="polite"></p><div class="controls"></div></section>
  </article>`;
  document.body.append(dlg);
  const el=q=>dlg.querySelector(q),canvas=el('canvas'),c=canvas.getContext('2d'),map=renderMap();
  const keys=new Set(),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const velocity={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1],
    KeyA:[-1,0],KeyD:[1,0],KeyW:[0,-1],KeyS:[0,1]};
  let g,last=performance.now(),frame,t=0,cam=0,paused=false,timer=0,acc=0,heldPointer=null;
  function ping(note){
    if(sound.userWantsMusic)sound.playPianoNote(note,.45,.055);
  }
  function stop(){
    keys.clear();g.goal=null;g.follow=false;heldPointer=null;
  }
  function mode(name){
    g.mode=name;timer=0;dlg.dataset.stage=name;
  }
  function tell(who,line){
    if(el('strong').textContent!==who)el('strong').textContent=who;
    if(el('p').textContent!==line)el('p').textContent=line;
  }
  function button(label,fn,cls){
    const b=document.createElement('button');b.textContent=label;b.onclick=fn;b.className=cls;el('.controls').append(b);return b;
  }
  function status(){
    const caught=run.results.filter(x=>x==='caught').length;
    el('.roadline b').textContent=g.index<6?'Этап '+(g.index+1)+' / 6 · '+forks[g.index].name:'Нескучный сад';
    el('.roadline span').textContent='Вовремя · '+caught+' / 6';
  }
  function initialize(){
    const i=run.index;
    const pos=i===0?origin:forks[i-1];
    g={index:i,a:actor(pos.x-15,pos.y+17),n:actor(pos.x+12,pos.y-22),d:actor(pos.x+13,pos.y+22),bird:actor(pos.x-32,pos.y+20),steps:[],meter:0};
    g.n.dir=-1;
    cam=clamp(Math.round(g.n.y-139),0,map.height-280);
    stop();mode('ready');status();
    el('.pause').hidden=true;el('.controls').replaceChildren();
    tell(i?'Продолжить прогулку':'Доведи Никиту до Нескучного сада','Беги за красной шапкой. Когда Никита засмотрится на что-нибудь, подойди и нажми пробел. На телефоне коснись Никиты.');
    button(i?'Продолжить':'Поймать Никиту',begin,'start');
    if(run.done){g.a.x=177;g.n.x=240;g.a.y=g.n.y=108;g.d.x=149;g.d.y=114;g.bird.x=200;g.bird.y=111;cam=0;report();}
  }
  function begin(){
    mode(g.index===6?'final':'run');el('.controls').replaceChildren();el('.pause').hidden=false;
    button('Догнать',action,'catch');
    button('Сильва, помоги!',callDog,'help');
    canvas.focus({preventScroll:true});status();guide();
  }
  function guide(){
    const b=el('.catch');if(!b)return;
    const canCatch=['tempt','escape','lost'].includes(g.mode),close=dist(g.a,g.n)<=34;
    if(g.mode==='help'){b.textContent='Сильва бежит…';el('.help').hidden=true;return;}
    b.textContent=canCatch&&close?'Вернуть Никиту · Пробел':g.mode==='final'?'К воротам':'Догнать Никиту';
    b.classList.toggle('near',canCatch&&close);
    el('.help').hidden=!(canCatch&&g.index>=3&&!g.usedDog);
    if(g.mode==='run')tell('Иди за красной шапкой',g.index>=3?'На повороте позови Сильву кнопкой или клавишей F.':'Стрелки, WASD или касание. Когда появится шкала, догоняй!');
    if(g.mode==='tempt')tell('Желание свернуть не туда · '+Math.ceil(forks[g.index].time-timer)+' с',close?'Сейчас! Пробел или коснись Никиты.':'Пока шкала не заполнилась, подбеги к нему!');
    if(g.mode==='escape'||g.mode==='lost')tell('Маршрут перестроен',close?'Забери Никиту отсюда. Нажми пробел.':'Никита уже в промзоне. Догони его в боковом проезде.');
    if(g.mode==='final')tell('Парк впереди!','Дойди вместе с Никитой до ворот.');
  }
  function action(){
    if(paused)return;
    if(['tempt','escape','lost'].includes(g.mode)&&dist(g.a,g.n)<=34){
      resolve(g.mode==='tempt'?'caught':'detour');return;
    }
    if(['ready','report','return','help'].includes(g.mode))return;
    g.goal=null;g.follow=true;keys.clear();canvas.focus({preventScroll:true});
  }
  function callDog(){
    if(g.index<3||g.usedDog||!['tempt','escape','lost'].includes(g.mode))return;
    g.usedDog=true;g.meter=1;mode('help');ping(880);el('.catch').disabled=true;
    tell('Сильва перехватывает Никиту','Сильва утащила варежку обратно на дорожку. Никита пошёл за варежкой.');
    guide();
  }
  function resolve(result){
    if(g.mode==='return')return;
    stop();mode('return');g.meter=0;
    run.results.push(result);run.index=g.index+1;save();ping(784);
    tell(result==='caught'?'Успели!':result==='dog'?'Сильва выручила!':'Крюк засчитан',forks[g.index].reply);
    el('.catch').disabled=true;el('.catch').textContent='Обратно на маршрут';el('.help').hidden=true;
    status();
  }
  function report(){
    Object.assign(g.a,{x:176,y:113,dir:1});Object.assign(g.n,{x:237,y:113,dir:-1});
    Object.assign(g.d,{x:143,y:118,dir:1});Object.assign(g.bird,{x:203,y:117});
    cam=0;mode('report');stop();status();el('.pause').hidden=true;el('.controls').replaceChildren();
    const wrong=run.results.filter(k=>k==='detour').length,dog=run.results.filter(k=>k==='dog').length;
    tell(wrong===0&&!dog?'Невероятное событие':wrong>2?'Как обычно, зато дошли':'Я же говорила',
      'Никита · Ну вот, дошли же.  Аня · Ты шесть раз пытался уйти.  Никита · Но пришёл-то сюда.  Крюков — '+wrong+'. Сильва выручила '+dog+' раз.');
    button('На карту',exit,'start');
    button('Ещё раз',()=>{run=f.chase=fresh();save();initialize();},'again');
    button(f.vest?'Снять жилет и каску':'Надеть жилет и каску',()=>{f.vest=!f.vest;save();report();},'vest');
  }
  function update(dt){
    if(paused||g.mode==='ready'||g.mode==='report')return;
    t+=dt;timer+=dt;
    const {a,n,d,bird,index}=g,fork=forks[index];
    const distance=dist(a,n);
    let dx=0,dy=0;
    for(const k of keys){dx+=velocity[k][0];dy+=velocity[k][1];}
    let to=g.goal;
    if(g.follow)to={x:n.x+(n.x>210?-19:19),y:n.y+12};
    if(dx||dy)to={x:a.x+dx*18,y:a.y+dy*18};
    if(to){
      const reached=approach(a,to,131,dt,t);
      if(reached&&!g.follow)g.goal=null;
      a.x=clamp(a.x,14,406);a.y=clamp(a.y,n.y-89,Math.min(n.y+111,2123));
    }else a.frame=0;
    if(a.frame){
      acc+=dt;
      if(acc>.085){
        acc=0;g.steps.push([a.x+(g.steps.length%2?3:-3),a.y]);if(g.steps.length>50)g.steps.shift();
      }
    }
    const going=g.mode==='run'||g.mode==='final';
    if(going){
      if(n.y-a.y<-99||distance>160)n.frame=0;
      else if(approach(n,fork||finishLine,57+index*5,dt,t)){
        if(fork){
          n.dir=fork.s;g.follow=false;g.goal=null;g.usedDog=false;g.meter=0;
          mode('tempt');ping(523);
        }else if(dist(a,n)<42){
          run.done=true;f.unlocked=true;f.vest=true;finish();save();report();return;
        }
      }
    }else if(g.mode==='tempt'){
      g.meter=clamp(timer/fork.time,0,1);
      const drift=clamp((timer-.8)/fork.time,0,1);
      n.x=fork.x+fork.s*70*drift;n.dir=fork.s;n.frame=drift>0?Math.floor(t*8)%4:0;
      if(g.meter>=1){
        if(index===3&&!g.usedDog)callDog();
        else {mode('escape');ping(196);}
      }
    }else if(g.mode==='escape'){
      if(approach(n,{x:fork.x+fork.s*136,y:fork.y-6},104,dt,t))mode('lost');
    }else if(g.mode==='help'){
      n.frame=0;
      const found=approach(d,{x:n.x-fork.s*20,y:n.y+9},173,dt,t);
      if(found&&timer>1){g.mitten=true;resolve('dog');}
    }else if(g.mode==='return'){
      const arrived=approach(n,fork,106,dt,t);
      if(!keys.size&&!g.goal)approach(a,{x:fork.x-12,y:fork.y+28},121,dt,t);
      if(arrived&&timer>=2.1){
        g.mitten=false;g.index=run.index;g.usedDog=false;g.follow=false;el('.catch').disabled=false;
        mode(g.index===6?'final':'run');status();
      }
    }
    if(Math.abs(a.x-n.x)<14 && Math.abs(a.y-n.y)<25){
      a.x=n.x+(a.x<n.x?-14:14);
    }
    if(g.mode!=='help'){
      const side=a.x<n.x?-1:1;
      const dogGoal=g.mitten?{x:fork.x,y:fork.y+6}:{x:clamp(a.x+side*29,16,404),y:a.y+10};
      approach(d,dogGoal,146,dt,t);
    }
    approach(bird,{x:a.x+14,y:a.y+15},160,dt,t);
    if(g.follow&&['tempt','escape','lost'].includes(g.mode)&&dist(a,n)<=27)action();
    if(g.follow&&going&&dist(a,n)<24)a.frame=n.frame;
    guide();
    cam=clamp(Math.round((a.y+n.y)*.5-canvas.height*.55),0,map.height-canvas.height);
  }
  function pause(){
    if(['ready','report'].includes(g.mode))return;
    paused=!paused;stop();
    el('.pause').textContent=paused?'Продолжить':'Пауза';
    el('.controls').hidden=paused;
    if(paused)tell('Пауза','Даже Никита пока никуда не идёт.');
    else {canvas.focus({preventScroll:true});guide();}
  }
  canvas.onpointerdown=e=>{
    if(paused||['ready','report'].includes(g.mode))return;
    e.preventDefault();canvas.focus({preventScroll:true});
    const rect=canvas.getBoundingClientRect();
    const point={x:(e.clientX-rect.left)*420/rect.width,y:(e.clientY-rect.top)*canvas.height/rect.height+cam};
    if(Math.hypot(point.x-g.n.x,point.y-g.n.y+13)<30){action();return;}
    heldPointer=e.pointerId;canvas.setPointerCapture(e.pointerId);
    g.follow=false;g.goal=point;keys.clear();
  };
  canvas.onpointermove=e=>{
    if(e.pointerId!==heldPointer||paused||!g.goal)return;
    const rect=canvas.getBoundingClientRect();
    g.goal={x:clamp((e.clientX-rect.left)*420/rect.width,15,405),y:cam+clamp((e.clientY-rect.top)*canvas.height/rect.height,20,canvas.height-20)};
  };
  canvas.onlostpointercapture=()=>{heldPointer=null;};
  dlg.onkeydown=e=>{
    e.stopPropagation();
    if(e.code==='KeyP'&&!e.repeat){pause();return;}
    if(paused)return;
    if(velocity[e.code]&&!['ready','report'].includes(g.mode)){
      e.preventDefault();g.goal=null;g.follow=false;keys.add(e.code);canvas.focus({preventScroll:true});return;
    }
    if(e.repeat){if(e.code==='Space')e.preventDefault();return;}
    if(e.code==='Space'&&e.target===canvas){
      e.preventDefault();
      if(g.mode==='ready')begin();else if(dist(g.a,g.n)<=34)action();
      else tell('Слишком далеко','Сначала подойди к красной шапке.');
    }
    if(e.code==='KeyF')callDog();
  };
  dlg.onkeyup=e=>keys.delete(e.code);
  function blur(){stop();if(!paused)pause();}
  function exit(){
    cancelAnimationFrame(frame);window.removeEventListener('blur',blur);
    save();dlg.close();dlg.remove();leave();
  }
  function draw(now){
    const dt=Math.min(.06,(now-last)/1000);last=now;
    const height=window.innerWidth<650&&window.innerHeight>720?392:280;
    if(canvas.height!==height){
      canvas.height=height;
      cam=clamp(Math.round((g.a.y+g.n.y)*.5-height*.55),0,map.height-height);
    }
    update(dt);
    paintRun(c,map,g,reduced?0:t,cam);
    frame=requestAnimationFrame(draw);
  }
  el('.pause').onclick=pause;el('.exit').onclick=exit;
  dlg.oncancel=e=>{e.preventDefault();exit();};window.addEventListener('blur',blur);
  dlg.showModal();initialize();save();frame=requestAnimationFrame(draw);
}
