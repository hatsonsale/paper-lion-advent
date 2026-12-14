import {drawPortrait,drawAnyaSprite,drawPaperLionSprite,drawSnowballKids,drawSledder} from './sprites.js?v=57';

const lines=[
  ['lion','Бумажный лев','Аня, ты тоже это слышишь?'],
  ['anya','Аня','Что именно? Поезд идёт. Вон, на катке музыка играет.'],
  ['lion','Бумажный лев','Три щелчка. Точно как на той плёнке. После третьего…'],
  ['anya','Аня','Подожди. На какой ещё плёнке?']
];
const clock=new Date('2026-12-14T00:00:00');
export function caseNight(now=new Date()){
  return now.getFullYear()===clock.getFullYear()&&now.getMonth()===clock.getMonth()&&now.getDate()===clock.getDate();
}

// Tint a single frozen frame. The street, people and snow stay fixed in world coordinates.
function darken(canvas){
  const c=canvas.getContext('2d');
  const data=c.getImageData(0,0,canvas.width,canvas.height);
  const a=data.data;
  for(let i=0;i<a.length;i+=4){
    const value=(a[i]*.26+a[i+1]*.54+a[i+2]*.2)/255;
    a[i]=7+value*52;a[i+1]=11+value*70;a[i+2]=23+value*92;
  }
  c.putImageData(data,0,0);
}


function frozenStreet(image,days,station,anya){
  const c=image.getContext('2d');
  function block(x,y,w,h,color){c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),w,h);}
  for(const d of days){
    if(d===station)continue;
    block(d.x-1,d.y-14,3,15,'#151826');
    block(d.x-4,d.y-18,9,8,'#101427');
    block(d.x-3,d.y-17,7,5,'#424554');
    block(d.x-5,d.y-19,11,2,'#262939');
    block(d.x-3,d.y-21,7,2,'#242333');
    block(d.x-4,d.y,9,2,'#1d2130');
  }
  // Two children mid-throw, a sledge on the slope, a flock over the rink.
  drawSnowballKids(c,356,1372,48);
  drawSledder(c,186,1483,28);
  for(const [x,y] of [[292,1270],[312,1262],[334,1276],[153,1516],[133,1509]]){
    for(let i=0;i<5;i++){
      block(x-i,y-i*.7,2,2,'#17243a');block(x+i,y-i*.7,2,2,'#17243a');
    }
  }
  for(const [x,y,d] of [[114,1224,1],[142,1293,-1],[284,1365,1],[231,1441,-1],[125,1476,1],[205,1556,-1],[309,1569,1],[360,1660,-1]]){
    block(x-7,y,15,2,'#7c829b');
    for(let i=0;i<6;i++){
      block(x+d*i,y-6+i,3,2,'#282339');block(x-d*i,y-6+i,3,2,'#282339');
    }
    block(x-5,y-16,11,11,d>0?'#394864':'#774152');
    block(x-4,y-22,8,7,'#f1bf83');
    block(x-5,y-24,10,5,'#1c2943');
    block(x-2,y-27,4,4,'#a1a1b3');
    block(x-5,y-16,11,2,'#ccae79');
    for(let i=0;i<9;i++)block(x-d*(5+i),y-16-i*.55,2,2,'#ccae79');
    block(x+4*d,y-13,5*d,3,'#222637');
    if(d<0){
      block(x-13,y-12,6,9,'#744135');block(x-12,y-14,4,2,'#302637');
    }
  }
  drawPaperLionSprite(c,anya.x-16,anya.y+3,0);
  darken(image);
  // Fixed snow at different depths, including a snowball caught between the children.
  let seed=1412;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  for(let i=0;i<1470;i++){
    const x=rand()*480,y=rand()*image.height;
    const size=i%12===0?2:1;
    block(x,y,size,size,size===2?'#aec4de80':'#c3d6ef60');
  }
  for(const [x,y] of [[356,1349],[297,1358],[95,1422]]){
    block(x-2,y-1,5,3,'#abc3db');block(x-1,y-2,3,5,'#c4daec');
  }
}

function lantern(c,x,y,now,reduced){
  c.save();c.translate(x,y-15);
  const pulse=reduced?1:1+.05*Math.sin(now*.003);
  function glow(radius,color){
    const g=c.createRadialGradient(0,0,1,0,0,radius*pulse);
    g.addColorStop(0,color);g.addColorStop(1,'rgba(255,151,35,0)');
    c.fillStyle=g;c.fillRect(-radius*2,-radius*2,radius*4,radius*4);
  }
  glow(70,'rgba(255,169,63,.56)');
  c.save();c.translate(0,16);c.scale(1,.26);glow(41,'#ffd57ae6');c.restore();
  const r=(color,a,b,u,v)=>{c.fillStyle=color;c.fillRect(a,b,u,v);};
  r('#110f19',-1,4,3,12);r('#170f17',-4,15,9,2);r('#211825',-6,-6,13,13);
  r('#ffb842',-5,-5,11,10);r('#fff6b8',-3,-4,7,8);
  r('#fffde4',0,-4,1,8);r('#150f19',-7,-7,15,2);
  r('#191624',-5,-9,11,2);r('#1c1521',-1,-12,3,3);
  r('#ffe3a2',-6,-7,13,1);glow(18,'rgba(255,210,86,.64)');
  c.restore();
}

export function lightsOut({station,days,state,sound,world,freeze,investigate,finish,save}){
  const dlg=document.createElement('dialog');
  dlg.id='blackout';
  dlg.setAttribute('aria-label','14 декабря · Последний фонарь');
  dlg.innerHTML=`<canvas class="still" tabindex="0" aria-label="Замерший город. Иди к фонарю 14 стрелками, WASD или касанием." hidden></canvas>
    <div class="outage-card"><canvas width="64" height="64"></canvas>
      <div aria-live="polite"><small></small><p></p></div>
      <button class="btn-pixel">Дальше ▸</button></div>
    <div class="stamp" hidden>14 ДЕКАБРЯ  /  02:17</div>
    <div class="guide" hidden role="status"></div>`;
  document.body.append(dlg);
  const el=q=>dlg.querySelector(q);
  const layer=el('.still'),c=layer.getContext('2d'),card=el('.outage-card'),guide=el('.guide');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const startedToday=caseNight();
  const clamp=(n,lo,hi)=>Math.max(lo,Math.min(n,hi));
  // Separate walking coordinates keep the regular world save and the fence quest intact.
  const anya={x:304,y:1432,dir:-1,frame:0};
  const held=new Set(),prints=[];
  const controls={KeyW:[0,-1],ArrowUp:[0,-1],KeyS:[0,1],ArrowDown:[0,1],
    KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]};
  let step=0,mode='dialogue',anim,started,backdrop,last,goal=null,walked=0;
  let left=0,top=0,scale=1;
  const near=()=>Math.hypot(anya.x-station.x,anya.y-station.y)<=24;
  function stop(){held.clear();goal=null;anya.frame=0;}
  function exit(){
    cancelAnimationFrame(anim);window.removeEventListener('blur',stop);
    dlg.close();dlg.remove();
    if(sound.userWantsMusic&&!sound.isPlaying)sound.startMusic();
    finish();
  }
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
      backdrop=world();frozenStreet(backdrop,days,station,anya);
    }
    layer.hidden=false;
    layer.focus({preventScroll:true});
    started=last=performance.now();
    if(!intro||reduced)started-=3200;
    paint(last);
  }
  function move(dt){
    let dx=0,dy=0;
    for(const key of held){dx+=controls[key][0];dy+=controls[key][1];}
    if(goal){dx=goal.x-anya.x;dy=goal.y-anya.y;}
    const dist=Math.hypot(dx,dy),step=Math.min(dt*84,goal?dist:Infinity);
    if(goal&&dist<=1){
      const open=goal.lamp;stop();
      if(open&&near())enter();
      return;
    }
    if(!dist){anya.frame=0;return;}
    const x=clamp(anya.x+dx/dist*step,12,468),y=clamp(anya.y+dy/dist*step,126,backdrop.height-25);
    if(dx)anya.dir=dx>0?1:-1;
    const delta=Math.hypot(x-anya.x,y-anya.y);
    const before=Math.floor(walked/8);
    walked+=delta;anya.x=x;anya.y=y;
    anya.frame=reduced||!delta?0:Math.floor(walked/5)%4;
    if(Math.floor(walked/8)!==before){
      prints.push([Math.round(x)+(before%2?2:-2),Math.round(y)]);
      if(prints.length>60)prints.shift();
      if(sound.userWantsMusic&&before%2===0)sound.playPianoNote(before%4?86:104,.13,.014);
    }
  }
  function paint(now){
    if(startedToday&&!caseNight()){exit();return;}
    const dt=Math.min(.06,(now-last)/1000);last=now;
    const elapsed=now-started;
    const w=dlg.clientWidth,h=dlg.clientHeight;
    if(!w||!h){anim=requestAnimationFrame(paint);return;}
    const size=Math.max(1,Math.min(2,window.devicePixelRatio||1));
    if(layer.width!==Math.round(w*size)||layer.height!==Math.round(h*size)){
      layer.width=Math.round(w*size);layer.height=Math.round(h*size);
    }
    if(elapsed>=1500&&mode==='fade'){
      mode='walk';dlg.dataset.walk='true';guide.hidden=false;el('.stamp').hidden=false;
    }
    if(mode==='walk')move(dt);
    if(mode==='inside')return;
    c.setTransform(size,0,0,size,0,0);c.imageSmoothingEnabled=false;
    c.fillStyle='#050914';c.fillRect(0,0,w,h);
    const fade=clamp((elapsed-680)/820,0,1);
    const pull=reduced?0:1-clamp((elapsed-720)/2100,0,1);
    scale=Math.max(h/970,Math.min(w/320,h/245,Math.max(w/480,h/380)));
    const vw=w/scale,vh=h/scale;
    const cx=anya.x+clamp((station.x-anya.x)*.5,-vw*.24,vw*.24);
    left=vw>=480?(480-vw)/2:clamp(cx-vw/2,0,480-vw);
    top=clamp(anya.y-vh*.5+Math.max(-55,Math.min(55,(station.y-anya.y)*.45))+pull*pull*106,0,backdrop.height-vh);
    left=Math.round(left);top=Math.round(top);
    c.globalAlpha=fade;
    c.save();c.scale(scale,scale);c.translate(-left,-top);
    c.drawImage(backdrop,0,0);
    c.fillStyle='#1f2c49';
    for(const [x,y] of prints)c.fillRect(x,y,2,3);
    if(goal&&!goal.lamp){
      c.strokeStyle='#c1d5e9';c.lineWidth=1;c.beginPath();c.arc(goal.x,goal.y,4,0,7);c.stroke();
    }
    lantern(c,station.x,station.y,now,reduced);
    drawAnyaSprite(c,anya.x,anya.y,anya.frame,anya.dir);
    c.restore();
    const shade=c.createRadialGradient(w/2,h/2,0,w/2,h/2,Math.hypot(w,h)*.55);
    shade.addColorStop(0,'rgba(2,5,16,0)');shade.addColorStop(.52,'rgba(3,8,18,.05)');shade.addColorStop(1,'rgba(2,4,12,.87)');
    c.fillStyle=shade;c.fillRect(0,0,w,h);
    const sx=(station.x-left)*scale,sy=(station.y-top)*scale;
    c.font='bold '+clamp(scale*9,16,26)+'px Georgia, serif';c.textAlign='center';
    c.fillStyle='#ffe2a2';c.fillText('№ 14',sx,sy-31*scale-5);
    c.globalAlpha=1;
    const offscreen=sx<24||sx>w-24||sy<45||sy>h-50;
    let hint;
    if(near())hint=(state.case14?'Продолжить дело':'Открыть дело')+' · Пробел или касание фонаря';
    else if(offscreen)hint=(sy<45?'↑':sy>h-50?'↓':sx<24?'←':'→')+' Фонарь №14 · '+Math.ceil(Math.hypot(anya.x-station.x,anya.y-station.y)/8)+' шаг.';
    else if(goal?.lamp)hint='Иду к фонарю…';
    else hint=w<640?'Коснись тропы или фонаря №14':'Иди к фонарю №14 · WASD, стрелки или клик по тропе';
    if(guide.textContent!==hint)guide.textContent=hint;
    anim=requestAnimationFrame(paint);
  }
  function enter(){
    if(mode!=='walk'||!near())return;
    stop();mode='inside';cancelAnimationFrame(anim);
    investigate(()=>{
      if(state.case14?.stage==='done'||!caseNight())exit();
      else blackout(false);
    });
  }
  layer.onpointerdown=e=>{
    if(mode!=='walk')return;
    e.preventDefault();stop();
    const rect=layer.getBoundingClientRect();
    const x=(e.clientX-rect.left)/scale+left,y=(e.clientY-rect.top)/scale+top;
    if(x<0||x>480)return;
    if(Math.abs(x-station.x)<Math.max(17,24/scale)&&y>station.y-35-20/scale&&y<station.y+10){
      if(near())enter();
      else goal={x:station.x+Math.sign(anya.x-station.x||1)*14,y:station.y+6,lamp:true};
    }else goal={x:clamp(x,12,468),y:clamp(y,126,backdrop.height-25)};
  };
  window.addEventListener('blur',stop);
  el('.outage-card button').onclick=next;
  dlg.onkeydown=e=>{
    e.stopPropagation();
    if(controls[e.code]){
      e.preventDefault();
      if(mode==='walk'){held.add(e.code);goal=null;}
    }else if(['Space','Enter','KeyE'].includes(e.code)){
      e.preventDefault();
      if(!e.repeat){if(mode==='dialogue')next();else if(mode==='walk')enter();}
    }
  };
  dlg.onkeyup=e=>held.delete(e.code);
  dlg.oncancel=e=>e.preventDefault();
  dlg.showModal();
  if(state.outage14||state.case14)blackout(false);
  else {line();el('.outage-card button').focus();}
}
