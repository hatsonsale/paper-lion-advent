import {brush,clamp} from './detourArt.js?v=66';
import {evening} from './fridayArt.js?v=67';
import {corgi} from './silvaArt.js?v=62';

const ink='#141527',cream='#ffedcd',gold='#ffd07c',mint='#78e3bf',pink='#ff86ad';
const pick=a=>a[Math.floor(Math.random()*a.length)];

export function darts({c,btn,say,note,end,level}){
  const {r,disk,txt,line}=brush(c);
  const sectors=[20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5];
  const board=document.createElement('canvas');board.width=420;board.height=240;
  const g=board.getContext('2d'),p=brush(g);
  p.r('#163331',0,0,420,240);
  for(let j=0;j<20;j++)p.r('#204039',j*22,0,20,240);
  p.disk(210,119,116,'#90563c');p.disk(210,119,112,ink);
  for(let j=0;j<20;j++){
    const a=j*Math.PI/10-Math.PI/2;
    for(const [radius,col] of [[92,j%2?'#217558':'#b43442'],[84,j%2?cream:ink],[58,j%2?'#217558':'#b43442'],[51,j%2?cream:ink]]){
      g.beginPath();g.moveTo(210,119);g.arc(210,119,radius,a-Math.PI/20,a+Math.PI/20);
      g.fillStyle=col;g.fill();g.strokeStyle='#b9a78e';g.lineWidth=.6;g.stroke();
    }
    p.txt(sectors[j],210+Math.cos(a)*102,123+Math.sin(a)*102,10);
  }
  p.disk(210,119,15,'#217558');p.disk(210,119,7,'#cc354c');
  let phase=0,t=0,x=0,y=0,power=0,wait=0,round=1;
  const scores=[0,0],shots=[];
  const labels=['Зафиксировать X','Зафиксировать Y','Бросить'];
  const action=btn(labels[0],click);
  function points(x,y){
    const d=Math.hypot(x,y);
    if(d>92)return 0;
    if(d<=7)return 50;
    if(d<=15)return 25;
    const i=Math.round(Math.atan2(x,-y)*10/Math.PI);
    return sectors[(i+20)%20]*(d>=84?2:d<=58&&d>=51?3:1);
  }
  function message(){
    say('Бросок '+round+' / 3 · Аня '+scores[0]+'  —  '+scores[1]+' Никита',
      ['Нажми, когда вертикальная линия пройдёт через цель. Пробел или касание.','Теперь останови горизонтальную линию.','Лови зелёную зону справа. Слабый бросок уйдёт ниже, сильный — выше.'][phase]);
  }
  message();
  function click(){
    if(wait>0)return;
    note(380+phase*160);
    if(phase<2){phase++;action.textContent=labels[phase];message();return;}
    y+=Math.sign(.5-power)*Math.max(0,Math.abs(.5-power)-.13)*125;
    const mine=points(x,y),miss=level()*12+39;
    const nx=(Math.random()-.5)*miss*2,ny=(Math.random()-.5)*miss*2;
    const his=points(nx,ny);
    shots.push([x,y,mint],[nx,ny,pink]);scores[0]+=mine;scores[1]+=his;
    say('Аня +'+mine+' · Никита +'+his,his>mine?'Никита · Как видишь, с координацией у меня полный порядок.':his?'Никита · Я вообще-то целился в соседний сектор.':'Никита · Я попал в меню. Сколько это очков?');
    action.disabled=true;wait=1.65;
  }
  function frame(dt){
    t+=dt;
    if(wait>0){
      wait-=dt;
      if(wait<=0){
        if(round===3){end('Дартс · '+scores.join(' — '),scores[0]>=scores[1]?'Лев · Я видел. Аня бросала лучше.':'Никита · Можно я этим вечером ещё пару раз напомню про счёт?');return;}
        round++;phase=0;action.disabled=false;action.textContent=labels[0];message();
      }
    }else{
      if(!phase)x=Math.sin(t*2.15+.5)*91+Math.sin(t*6)*level()*2;
      if(phase<=1)y=Math.cos(t*2.43)*89;
      power=.5+.5*Math.sin(t*3.2);
    }
    c.drawImage(board,0,0);
    if(level()>=2){c.save();c.globalAlpha=.12;c.drawImage(board,Math.sin(t*3)*level()*3,0);c.restore();}
    txt('АНЯ',44,82,12,mint);txt(scores[0],44,110,24,mint);
    txt('НИКИТА',371,82,12,pink);txt(scores[1],371,110,24,pink);
    for(const [a,b,col] of shots){line(210+a,119+b,220+a,110+b,ink,3);line(210+a,119+b,220+a,110+b,col);disk(220+a,110+b,3,col);}
    if(wait>0)return;
    r('#76ffd4bd',210+x,26,2,187);
    if(phase>0)r('#76ffd4bd',117,119+y,187,2);
    if(phase===2){
      r(ink,355,128,30,87);r(mint,355,160,30,22);r(gold,351,213-power*84,39,4);txt('СИЛА',370,229);
    }
  }
  return {frame,tap:click,key:code=>{if(code==='Space')click();}};
}

export function hockey({c,btn,say,note,end,level,held}){
  const {r,line,disk,txt,glow}=brush(c);
  const a={x:76,y:131,vx:0,vy:0},n={x:346,y:131,vx:0,vy:0},p={x:210,y:131,vx:0,vy:0};
  let goal=null,t=0,count=1.1,score=[0,0],rally=0;
  function info(){say('До пяти · Аня '+score[0]+'  —  '+score[1]+' Никита','Слева твоя бирюзовая бита. Веди её пальцем, мышью или стрелками. Ворота справа.');}
  info();
  const lines=['Стол кривой.','У меня задержка.','Я вообще не был готов.','Давай теперь по-настоящему.'];
  function point(x,y){goal={x:clamp(x,30,190),y:clamp(y,61,201)};}
  function paddle(o,x,y,l,rgt,k,dt){
    const vx=clamp((x-o.x)*10,-285,285),vy=clamp((y-o.y)*10,-285,285);
    o.vx+=(vx-o.vx)*Math.min(1,dt*k);o.vy+=(vy-o.vy)*Math.min(1,dt*k);
    o.x=clamp(o.x+o.vx*dt,l,rgt);o.y=clamp(o.y+o.vy*dt,61,201);
  }
  function collide(o){
    const dx=p.x-o.x,dy=p.y-o.y,d=Math.hypot(dx,dy);
    if(d>=23||d===0)return;
    const nx=dx/d,ny=dy/d;
    p.x=o.x+nx*23;p.y=o.y+ny*23;
    const rel=(p.vx-o.vx)*nx+(p.vy-o.vy)*ny;
    if(rel<0){p.vx-=1.8*rel*nx;p.vy-=1.8*rel*ny;note(440);}
    const v=Math.hypot(p.vx,p.vy)||1;
    const s=clamp(v,155,338)/v;p.vx*=s;p.vy*=s;
  }
  function tick(dt){
    const dx=held('Right')-held('Left'),dy=held('Down')-held('Up');
    if(dx||dy)goal={x:a.x+dx*38,y:a.y+dy*38};
    if(goal)paddle(a,goal.x,goal.y,30,190,20/(1+level()*.43),dt);
    paddle(n,p.x>260?315:353,131+(p.y-131)*.69+Math.sin(t*5)*(18+7*level()),230,390,9/(1+level()*.3),dt);
    if(count>0){
      count-=dt;
      if(count<=0){
        info();p.vx=(score[0]+score[1])%2?-186:186;p.vy=(Math.random()-.5)*180;rally=0;
      }
      return;
    }
    p.x+=p.vx*dt;p.y+=p.vy*dt;rally+=dt;
    collide(a);collide(n);
    if(p.y<53||p.y>209){p.y=clamp(p.y,53,209);p.vy*=-1;}
    if(p.x<20||p.x>400){
      const inGoal=Math.abs(p.y-131)<39;
      if(inGoal){
        const winner=p.x>210?0:1;score[winner]++;
        pingGoal(winner);
        if(score[winner]===5){end('Аэрохоккей · '+score.join(' — '),winner?'Никита · Давай теперь левой рукой?':'Никита · Это всё из-за стола. Но победу я принимаю.');return;}
        Object.assign(p,{x:210,y:131,vx:0,vy:0});count=1.45;
      }else{p.x=clamp(p.x,20,400);p.vx*=-1;}
    }
    if(Math.abs(p.vx)<44)p.vx=p.vx<0?-68:68;
    if(rally>9){p.vx=(p.vx<0?-1:1)*245;p.vy=clamp((131-p.y)*1.8,-110,110);rally=0;}
  }
  function pingGoal(winner){
    note(winner?247:880);
    say('Гол!  '+score.join(' — '),winner?'Никита · Видела? Я сам не понял как.':'Никита · '+lines[(score[0]-1)%4]);
  }
  function frame(dt){
    t+=dt;
    const step=1/180;
    for(let rem=dt;rem>0&&Math.max(...score)<5;rem-=step)tick(Math.min(rem,step));
    r(ink,0,0,420,240);
    txt('АНЯ    '+score[0],84,25,14,mint);txt(score[1]+'    НИКИТА',328,25,14,pink);txt('× 5',210,24,11);
    r('#589db8',7,39,406,184);r('#163b5a',11,43,398,176);
    for(let j=0;j<40;j++)for(let k=0;k<17;k++)r('#365d73',15+10*j,48+10*k,1,1);
    disk(210,131,39,'#7595ab');disk(210,131,37,'#1b4360');line(210,45,210,217,'#8aabc2');
    r(mint,5,92,9,78);r(pink,405,92,9,78);
    for(const o of [a,n]){
      const col=o===a?mint:pink;glow(o.x,o.y,28,col+'66');disk(o.x,o.y,16,ink);disk(o.x,o.y-2,14,col);disk(o.x,o.y-3,8,ink);disk(o.x,o.y-5,6,col);
    }
    disk(p.x,p.y,8,ink);disk(p.x,p.y-1,6,gold);
    if(count>0)txt('ПОДАЧА',210,103,10,cream);
  }
  return {frame,tap:point,drag:point};
}

const topics=[
  ['В баре внезапно стало тихо. Какая у нас есть безотказная фраза?', ['А','вот','Красильщик'],['фонк','подкаст','кофе'],'Пауза закрыта. Теперь главное вспомнить, какой именно выпуск.'],
  ['Никита опять спрашивает про «Бугонию». Что ему ответить?', ['Я','не','инопланетянин'],['Бэкрумс','Лантимос','пельмени'],'Сильва посмотрела так, будто ей всё ещё нужны доказательства.'],
  ['Никита смотрит на карту. Какую фразу лучше не произносить?', ['Я','знаю','короткую','дорогу'],['домой','завод'],'Лев · Только не опять. Я вчера ещё не отошёл.'],
  ['Вспомни, что мы пообещали друг другу у первого бара.', ['По','одной','и','домой'],['пешком','ещё'],'Лев · Я записал время. Это было почти пять часов назад.']
];
export function conversation({c,btn,say,note,end,level}){
  const {r,txt,disk}=brush(c);
  let index=0,words=[],slots=[],done=false,skipped=0,clock=0,positions=[];
  function prepare(){
    const [prompt,correct,other]=topics[index];
    words=[];done=false;
    const all=[...correct,...other];
    slots=[3,0,5,1,4,2].map((n,i)=>({text:all[(n+index)%6],used:false,id:i+1}));
    say('Собери мысль · '+(index+1)+' / 4',prompt);
  }
  function choose(i){
    if(done||!slots[i]||slots[i].used)return;
    const [prompt,correct]=topics[index];
    if(slots[i].text!==correct[words.length]){
      say('Мысль ускользнула',prompt+' Начало следующего слова — «'+correct[words.length][0]+'».');note(196);return;
    }
    words.push(slots[i].text);slots[i].used=true;note(440+70*words.length);
    say('Собери мысль · '+(index+1)+' / 4',prompt);
    if(words.length===correct.length){done=true;say(words.join(' '),topics[index][3]);next.textContent=index===3?'Закончить разговор':'Следующая тема';}
  }
  const next=btn('Я забыла, что хотела сказать',()=>{
    if(!done&&skipped)return;
    if(!done)skipped++;
    if(++index===4){end('Барная беседа · '+(4-skipped)+' из 4','Аня · Подожди, а с чего мы начали?   Никита · С того, что пора домой.');return;}
    prepare();next.textContent=skipped?'Один пропуск уже использован':'Я забыла, что хотела сказать';
    next.disabled=!!skipped;
  });
  prepare();
  function frame(dt){
    clock+=dt;const drift=level();
    r('#663541',0,0,420,240);
    for(let j=0;j<12;j++)r('#794238',j*37,0,35,240);
    r('#361e32',10,7,400,44);
    txt(words.join('  ')||'·  ·  ·',210,34,14);
    positions=slots.map((item,i)=>{
      const x=75+i%3*135+Math.sin(clock*1.35+i)*drift*2;
      const y=97+Math.floor(i/3)*86+Math.cos(clock*1.5+i)*drift*4;
      c.save();c.translate(x,y);c.rotate(drift*.03*Math.sin(clock+i));
      r('#321c29',-60,-26,123,59);r(item.used?'#a1cfb5':cream,-62,-29,123,58);
      txt(item.id,-50,-15,9,'#a15345');
      txt(item.used?'✓':item.text,0,6,item.text.length>11?11:13,ink);
      disk(0,-22,2,red);c.restore();return {x,y};
    });
    if(done)next.disabled=false;
  }
  return {frame,key:code=>choose(+code.slice(-1)-1),tap(x,y){choose(positions.findIndex(o=>Math.abs(x-o.x)<63&&Math.abs(y-o.y)<31));}};
}
const red='#ba4235';

export function karaoke({c,btn,say,note,end,level}){
  const {r,disk,glow,txt}=brush(c);
  const colors=[mint,gold,pink,'#a99dff'];
  const lanes=[0,1,2,3,2,1,0,2,1,3,2,0,3,1,0,2,0,2,1,3,3,1,2,0];
  const melody=[62,66,69,74,73,69,66,64,59,62,66,71,69,66,64,62,67,71,74,76,74,71,69,62];
  const notes=lanes.map((lane,i)=>({lane,at:1.75+i*.52+(i%8>=4?.08:0)}));
  let t=0,hits=0,verdict='',until=0;
  ['←','↑','↓','→'].forEach((l,i)=>btn(l,()=>hit(i)));
  function hit(i){
    const n=notes.find(n=>!n.tapped&&n.lane===i&&Math.abs(n.at-t)<.245);
    if(n){hits++;n.tapped=true;note(990,.1,.036);verdict='В такт!';}
    else verdict='Мимо';
    until=t+.32;
  }
  say('Вечерний рейс · 8 бит','Лови цветные ноты на линии. Стрелки или кнопки внизу. Бледные контуры — эхо.');
  function frame(dt){
    t+=dt;
    if(t>notes.at(-1).at+1){end('Караоке · '+hits+' из 24',hits>=16?'Сильва просит на бис. Лев делает вид, что он ваш менеджер.':'Никита · Зато мы попали в одну тональность. На секунду.');return;}
    r('#17132e',0,0,420,240);
    const strength=level(),sway=Math.sin(t*3)*strength*3;
    c.save();c.translate(sway,0);
    for(let i=0;i<4;i++){
      const x=123+i*58;
      r('#2d234a',x-25,0,51,240);r(colors[i],x-24,186,49,3);
      txt(['←','↑','↓','→'][i],x,220,19,colors[i]);
    }
    notes.forEach((n,j)=>{
      const y=186+(t-n.at)*123,x=123+58*n.lane;
      if(t>=n.at&&!n.played){
        n.played=true;note(440*2**((melody[j]-69)/12),.38,.092);
        if(j%2===0)note([147,123,98][Math.floor(j/8)],.45,.045);
      }
      if(n.tapped||y<-12||y>210)return;
      if(strength>=2&&j%3===0){c.strokeStyle='#bda2eb65';c.lineWidth=2;c.strokeRect(x+(n.lane<2?39:-77),y-23,38,12);}
      r(colors[n.lane],x-19,y-6,39,13);r(cream,x-18,y-5,37,2);
    });
    c.restore();
    txt(hits+'/24',42,35,15);if(until>t)txt(verdict,43,65,11,mint);
    const x=363+Math.sin(t*2)*(9+strength*9);
    glow(x,105,53,'#fa84d44d');
    c.save();c.translate(Math.round(x),Math.round(139+Math.sin(t*12)*5));c.scale(2,2);
    evening(c,0,0,Math.floor(t*9)%4,-1,true);
    r('#978dba',-9,-14,5,2);disk(-10,-14,2,cream);
    c.restore();
    corgi(c,49,172-Math.abs(Math.sin(t*6))*16,t*60,1,'happy',1.65);
    disk(367,33,13,'#c8aff4');r('#fff',364,24,5,6);
  }
  const arrows=['ArrowLeft','ArrowUp','ArrowDown','ArrowRight'];
  return {frame,key(code){const i=arrows.indexOf(code);if(i>=0)hit(i);},tap(x){hit(clamp(Math.round((x-123)/58),0,3));}};
}
