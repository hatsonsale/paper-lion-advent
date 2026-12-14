import {drawPortrait} from './sprites.js?v=57';

const lines=[
  ['lion','Бумажный лев','Аня, ты тоже это слышишь?'],
  ['anya','Аня','Что именно? Поезд проехал. Вон, на катке музыка играет.'],
  ['lion','Бумажный лев','Три щелчка. Точно как на той плёнке. После третьего…'],
  ['anya','Аня','Подожди. На какой ещё плёнке?']
];
const clock=new Date('2026-12-14T00:00:00');
export function caseNight(now=new Date()){
  return now.getFullYear()===clock.getFullYear()&&now.getMonth()===clock.getMonth()&&now.getDate()===clock.getDate();
}

// Tint a single frozen frame. Only the lamp and its reflection are repainted.
function darken(canvas){
  const c=canvas.getContext('2d');
  const data=c.getImageData(0,0,canvas.width,canvas.height);
  const a=data.data;
  for(let i=0;i<a.length;i+=4){
    const value=(a[i]*.26+a[i+1]*.54+a[i+2]*.2)/255;
    a[i]=4+value*28;a[i+1]=8+value*40;a[i+2]=17+value*53;
  }
  c.putImageData(data,0,0);
}

export function lightsOut({station,state,sound,world,freeze,investigate,finish,save}){
  const dlg=document.createElement('dialog');
  dlg.id='blackout';
  dlg.setAttribute('aria-label','14 декабря · Последний фонарь');
  dlg.innerHTML=`<canvas class="still" hidden></canvas>
    <div class="outage-card"><canvas width="64" height="64"></canvas>
      <div aria-live="polite"><small></small><p></p></div>
      <button class="btn-pixel">Дальше ▸</button></div>
    <button class="only-light" hidden aria-label="Станция 14 · Открыть дело"></button>
    <section hidden><small>14 ДЕКАБРЯ  ·  02:17</small>
      <h2>Город замер</h2><p></p><button class="btn-primary"></button></section>`;
  document.body.append(dlg);
  const el=q=>dlg.querySelector(q);
  const layer=el('.still'),c=layer.getContext('2d'),card=el('.outage-card'),lamp=el('.only-light'),panel=el('section');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const startedToday=caseNight();
  let step=0,mode='dialogue',anim,started,backdrop;
  function line(){
    const [speaker,name,text]=lines[step];
    drawPortrait(el('.outage-card canvas'),speaker);
    el('.outage-card small').textContent=name;
    el('.outage-card p').textContent=text;
    el('.outage-card button').textContent=step===lines.length-1?'Прислушаться':'Дальше ▸';
  }
  function next(){
    if(mode!=='dialogue')return;
    if(++step<lines.length)line();else blackout(true);
  }
  function soundOff(){
    clearTimeout(sound.resumeTimer);
    sound.stopMusic(true);
  }
  function blackout(intro){
    freeze();
    soundOff();
    mode='fade';card.hidden=true;dlg.classList.add('still-city');
    if(intro){
      state.outage14=true;save();
      if(sound.userWantsMusic){
        for(const [i,n] of [392,294,147].entries())sound.playPianoNote(n,.24,.085,i*.35);
      }
    }
    if(!backdrop){
      backdrop=world();darken(backdrop);
    }
    layer.hidden=false;
    panel.hidden=lamp.hidden=true;
    started=performance.now()-(intro&&!reduced?0:2000);
    paint(performance.now());
  }
  function paint(now){
    if(startedToday && !caseNight()){
      dlg.close();dlg.remove();
      if(sound.userWantsMusic&&!sound.isPlaying)sound.startMusic();
      finish();return;
    }
    const elapsed=now-started;
    const w=dlg.clientWidth,h=dlg.clientHeight;
    if(!w||!h){anim=requestAnimationFrame(paint);return;}
    const size=Math.max(1,Math.min(2,window.devicePixelRatio||1));
    if(layer.width!==Math.round(w*size)||layer.height!==Math.round(h*size)){
      layer.width=Math.round(w*size);layer.height=Math.round(h*size);
    }
    c.setTransform(size,0,0,size,0,0);c.imageSmoothingEnabled=false;
    const fade=Math.min(1,Math.max(0,(elapsed-780)/940));
    const scale=Math.max(w/480,h/940,Math.min(w/252,h/217))*(reduced?1:1+.16*(1-fade)**2);
    const x=Math.min(station.x*scale,w*.5);
    const y=h*.385;
    c.fillStyle='#050914';c.fillRect(0,0,w,h);
    c.globalAlpha=fade;
    c.drawImage(backdrop,x-station.x*scale,y-(station.y-14)*scale,480*scale,backdrop.height*scale);
    c.globalAlpha=1;
    const shade=c.createRadialGradient(x,y,0,x,y,Math.max(w,h)*.69);
    shade.addColorStop(0,'rgba(3,8,18,.05)');shade.addColorStop(1,'rgba(2,4,12,.94)');
    c.fillStyle=shade;c.fillRect(0,0,w,h);
    const pulse=reduced?1:1+.048*Math.sin(elapsed*.0034);
    const light=Math.min(1,Math.max(0,(elapsed-1150)/460));
    c.save();c.translate(x,y);
    const z=Math.max(1.7,Math.min(scale,5.2));
    c.scale(z,z);c.globalAlpha=light;
    function glow(radius,color){
      const g=c.createRadialGradient(0,0,1,0,0,radius*pulse);
      g.addColorStop(0,color);g.addColorStop(1,'rgba(255,151,35,0)');
      c.fillStyle=g;c.fillRect(-radius*2,-radius*2,radius*4,radius*4);
    }
    glow(64,'rgba(255,165,47,.53)');
    c.save();c.translate(0,18);c.scale(1,.24);glow(29,'rgba(255,213,122,.78)');c.restore();
    const r=(color,a,b,u,v)=>{c.fillStyle=color;c.fillRect(a,b,u,v);};
    r('#110f19',-1,4,3,14);r('#170f17',-4,17,9,2);r('#211825',-6,-6,13,13);
    r('#ffb842',-5,-5,11,10);r('#fff6b8',-3,-4,7,8);
    r('#fffde4',0,-4,1,8);r('#150f19',-7,-7,15,2);
    r('#191624',-5,-9,11,2);r('#1c1521',-1,-12,3,3);
    r('#ffe3a2',-6,-7,13,1);glow(18,'rgba(255,210,86,.64)');
    c.restore();
    c.globalAlpha=light;c.fillStyle='#ffe2a2';c.textAlign='center';
    c.font='bold '+Math.max(17,Math.round(z*7))+'px Georgia, serif';
    c.fillText('№ 14',x,y-z*16);
    c.globalAlpha=1;
    lamp.style.left=x+'px';lamp.style.top=y+'px';
    if(elapsed>=1710 && mode==='fade'){
      mode='light';lamp.hidden=false;panel.hidden=false;
      el('section p').textContent=state.case14?'Пока дело не раскрыто, горит только четырнадцатый фонарь.':'Лев шепчет, что один фонарь всё ещё горит. У обсерватории.';
      el('section button').textContent=state.case14?'Продолжить расследование':'Подойти к фонарю №14';
      el('section button').focus({preventScroll:true});
    }
    if(mode==='fade'||mode==='light')anim=requestAnimationFrame(paint);
  }
  function enter(){
    if(mode!=='light')return;
    mode='inside';cancelAnimationFrame(anim);
    investigate(()=>{
      if(state.case14?.stage==='done'||!caseNight()){
        dlg.close();dlg.remove();finish();
      }else blackout(false);
    });
  }
  el('.outage-card button').onclick=next;
  el('section button').onclick=lamp.onclick=enter;
  dlg.onkeydown=e=>{
    e.stopPropagation();
    if(e.code==='Space'||e.code==='Enter'||e.code==='KeyE'){
      e.preventDefault();
      if(!e.repeat){if(mode==='dialogue')next();else if(mode==='light')enter();}
    }
  };
  dlg.oncancel=e=>e.preventDefault();
  dlg.showModal();
  if(state.outage14||state.case14)blackout(false);
  else {line();el('.outage-card button').focus();}
}
