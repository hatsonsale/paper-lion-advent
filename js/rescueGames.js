import {brush,clamp} from './detourArt.js?v=66';
import {corgi} from './silvaArt.js?v=62';
import {dot,haze,shape,glint,personStamp} from './watercolor.js?v=76';
import {boat,backdrop,character} from './floodArt.js?v=76';

const dark='#12172f',snow='#fff4d0',gold='#ffd07e',mint='#78ebde',red='#e95c6b';
function stroke(c,x,y,u,v,col,w=2){
  c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke();
}
function oval(c,x,y,w,h,col){
  c.fillStyle=col;c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fill();
}
function water(c,t){
  const {r}=brush(c);
  const bg=c.createLinearGradient(0,0,0,360);bg.addColorStop(0,'#427e9a');bg.addColorStop(1,'#112749');r(bg,0,0,640,360);
  for(let i=0;i<200;i++)r(i%3?'#98efff44':'#121f4044',640-(i*79+t*60)%672,46+i*83%313,5+i%25,2);
}
const levels=[
  [3,[3,0,1,2,5]],
  [4,[4,5,9,13,14,10,6,7]],
  [5,[5,0,1,6,11,16,17,18,13,8,9]]
];
const dirs=[[0,-1],[1,0],[0,1],[-1,0]];
export function bridgeLevel(level){
  const [n,path]=levels[level],size=Math.floor(260/n);
  const paths=Array.from({length:n*n},(_,j)=>j%3?[0,1]:[0,2]);
  path.forEach((v,j)=>{
    const dir=next=>[-n,1,n,-1].indexOf(next-v);
    paths[v]=[j?dir(path[j-1]):3,j===path.length-1?1:dir(path[j+1])];
  });
  const solution=paths.map(d=>[...d]);
  paths.forEach((d,j)=>paths[j]=d.map(v=>(v+1+(j*7+level)%3)%4));
  const b={n,paths,solution,size,level,cursor:n,hints:0,path,lit:new Set(),route:null};
  trace(b);return b;
}
export function trace(b){
  const {n,paths}=b;
  b.lit=new Set();let entry=3,j=n;
  while(paths[j]?.includes(entry)&&!b.lit.has(j)){
    b.lit.add(j);
    const dir=paths[j].find(d=>d!==entry);
    if(j===2*n-1&&dir===1){b.route=[...b.lit];return true;}
    if((dir===1&&j%n===n-1)||(dir===3&&j%n===0))break;
    j+=[-n,1,n,-1][dir];entry=(dir+2)%4;
  }
  return false;
}
export function gridPoint(b,x,y){
  const a=Math.floor((x-320)/b.size+b.n/2),j=Math.floor((y-48)/b.size);
  return a>=0&&a<b.n&&j>=0&&j<b.n?a+j*b.n:-1;
}
function bridges(c,t,b){
  const {r,txt}=brush(c),{n,size,level}=b;
  water(c,t);r(dark,0,0,640,39);txt(['Короткий путь','Обходной канал','Через весь двор'][level]+'   ·   '+(level+1)+' / 3',320,26,18,gold);
  const pos=j=>[320+(j%n+.5-n/2)*size,48+(Math.floor(j/n)+.5)*size];
  for(let j=0;j<n*n;j++){
    const [x,y]=pos(j),h=size/2;
    r(b.cursor===j?gold:'#6688a1',x-h,y-h,size-1,size-1);
    r('#223453',x-h+3,y-h+3,size-7,size-7);
    for(const d of b.paths[j]){
      const [u,v]=dirs[d],col=b.lit.has(j)?mint:'#c28c65';
      stroke(c,x,y,x+u*h,y+v*h,dark,20);
      stroke(c,x,y,x+u*h,y+v*h,col,14);
      for(let k=9;k<h;k+=7)stroke(c,x+u*k-v*7,y+v*k-u*7,x+u*k+v*7,y+v*k+u*7,'#3b253377',1);
    }
    dot(c,x,y,9,dark);dot(c,x,y,6,b.lit.has(j)?mint:gold);
  }
  const y=pos(n)[1];
  for(const x of [133,507]){
    oval(c,x,y,49,21,snow);r(gold,x<300?145:449,y-6,48,12);
  }
  const route=[[133,y],...(b.route||[]).map(pos),[507,y]];
  const p=Math.min(1,b.meet||0),steps=(route.length-1);
  function at(part){
    const u=part*steps,i=Math.min(steps-1,Math.floor(u));
    return route[i].map((v,j)=>v+(route[i+1][j]-v)*(u-i));
  }
  const [x1,y1]=at(p*.5),[x2,y2]=at(1-p*.5);
  personStamp(c,4,x1-p*20,y1-11,13,t);
  corgi(c,x2+p*19,y2+1,t*55,-1,p===1?'happy':'sit',1.45);
  if(p===1){txt('♥',x1,y1-45,24,red);haze(c,x1,y1-45,29,red);}
  txt(b.route?'Ну вот. Я опять.':'Вращай секции, чтобы соединить берега',320,342,16,snow);
}
export function stream(){
  return {lane:1,y:156,count:0,energy:0,flow:0,items:[],serial:0,message:'',show:0,slow:false};
}
const kinds=['Сосиска','Мяч','Воронка','Тапок','Кресло','Холодильник'];
export function flow(b,dt,note){
  b.flow-=dt;b.show-=dt;
  b.y+=clamp(156+(b.lane-1)*73-b.y,-330*dt,330*dt);
  const speed=(133+10*b.count)*(b.slow?.65:1);
  if(b.flow<=0){
    const j=b.serial++,kind=[0,3,0,2,1,0,4,0,5,2,0,1][j%12];
    const lane=[1,3,2,0,2,0,1,3,2,3,1,0][j%12];
    b.items.push({x:665,lane,kind});
    if(j%3===2)b.items.push({x:665,lane:(lane+2)%4,kind:kind===0?2:0});
    b.flow=175/speed;
  }
  for(const o of b.items){
    o.x-=speed*dt;
    if(o.x<163&&o.x>108&&Math.abs(83+73*o.lane-b.y)<31){
      o.x=-100;
      if(o.kind===0){b.count++;b.energy+=21;note(70+b.count);b.message='Сильва: ещё!';}
      else{
        b.energy+=o.kind===1?52:32;note(45);
        b.message=['','Мяч! Держи Сильву!','Водоворот!','Это чей тапок?','Кресло за бортом!','Дверца не открылась.'][o.kind];
      }
      b.show=1.1;
      if(b.energy>=100){b.count=Math.max(0,b.count-1);b.energy=20;b.message='Лев поймал Сильву. Минус сосиска!';}
    }
  }
  b.items=b.items.filter(a=>a.x> -35);
  return b.count>=6;
}
function river(c,t,b){
  const {r,txt}=brush(c);water(c,t);
  r(dark,0,0,640,44);txt('Сосиски '+b.count+' / 6',92,28,18,gold);
  txt('Азарт Сильвы',303,28,16,snow);r('#443753',379,17,173,10);r(b.energy>70?red:mint,379,17,Math.round(1.73*b.energy),10);
  txt(b.energy+'%',597,28,16,snow);
  for(let j=0;j<4;j++){
    const y=83+73*j;
    if(j===b.lane)r('#86ffed21',0,y-35,640,70);
    for(let i=0;i<12;i++)r('#dbf2ff66',i*61-50-(t*40)%61,y+35,23,1);
  }
  for(const {x,lane,kind} of b.items){
    const y=83+lane*73+Math.sin(x*.05)*2;
    oval(c,x,y+14,26,6,'#08143566');
    if(!kind){haze(c,x,y,32,gold);stroke(c,x-18,y+9,x+18,y-9,snow,16);stroke(c,x-18,y+9,x+18,y-9,red,11);glint(c,x+17,y-14,6,gold);}
    if(kind===1){dot(c,x,y,15,red);stroke(c,x-13,y-6,x+12,y+6,snow,4);}
    if(kind===2)for(let k=0;k<6;k++)oval(c,x+Math.sin(t*7+k)*4,y,31-k*5,18-k*3,k%2?dark:'#69b4d7');
    if(kind===3){oval(c,x,y,23,10,gold);oval(c,x+7,y-4,15,9,'#a15951');}
    if(kind===4){r('#96405b',x-17,y-21,34,32);r('#d97073',x-21,y-6,42,18);r('#812b4c',x-13,y-7,26,10);}
    if(kind===5){r(snow,x-13,y-23,26,44);r(dark,x-13,y-10,26,2);r('#839ab7',x-9,y-6,3,12);}
  }
  boat(c,98,b.y+15,t,true);
  corgi(c,139,b.y-1-Math.max(0,b.energy-60)*.28,t*60,1,'happy',.97);
  if(b.show>0){r(dark,144,320,352,32);txt(b.message,320,342,15,gold);}
}
export const route=[
 ['Патриаршие','Вверх','Я растрогался. Утки ждали меня у самой остановки.'],
 ['Книжная','Вниз','Нашла в библиотечной книге свой старый билет. Шестнадцать лет прошло!'],
 ['Мастерская','Вверх','Вы на следующей выходите?'],
 ['Выставка','Вниз','Я вообще-то до депо. Но раз все на выставку, я с вами.']
];
export function tram(index){
  return {index,pos:0,speed:0,lever:0,branch:0,picked:false,hint:'',ding:0};
}
export function rail(b,dt){
  b.ding-=dt;
  b.pos+=dt*b.speed;
  if(b.pos>=305&&!b.branch)b.branch=b.lever||1;
  if(b.pos>625){
    Object.assign(b,tram(b.index),{hint:'Вернулись к стрелке. Попробуем ещё раз?'});
  }
}
function train(c,t,b){
  const {r,txt}=brush(c);water(c,t);
  const dir=b.index%2?1:-1,start=173-b.pos;
  const h=x=>Math.min(1,Math.max(0,(x-305)/140))*76;
  for(let j=0;j<14;j++){
    const x=(j*79-b.pos*.33)%1000;
    r('#202d50',x,48+j%4*12,74,60);
    for(let k=0;k<6;k++)r(k%2?gold:mint,x+5+11*k,60+j%4*12,6,11);
  }
  for(const side of [-1,1]){
    for(let x=0;x<640;x+=3){
      const z=x-start,y=201+side*h(z);
      r('#21334c',x,y-8,3,20);
      r(b.branch===side||!b.branch&&b.lever===side?mint:'#8296af',x,y-6,4,3);
      r('#a3bed4',x,y+5,4,2);
    }
  }
  const u=start+530,v=201+76*dir;
  r('#70dfb677',u-56,v-12,112,29);r(gold,u-56,v+14,112,4);
  r(dark,u-53,v-74,4,67);r(gold,u-58,v-85,109,23);txt(route[b.index][0],u-4,v-69,12,dark);
  if(!b.picked)character(c,b.index,u,v-10,t);
  const x=start+305;
  r(dark,x-19,212,38,31);txt((b.branch||b.lever)===-1?'↑':'↓',x,235,21,gold);
  const y=201+(b.branch||1)*h(b.pos);
  for(const w of [120,215])dot(c,w,y,7,dark);
  r(dark,92,y-64,153,60);r(red,95,y-62,147,55);r(snow,91,y-66,155,6);r(snow,95,y-24,147,5);
  for(let j=0;j<6;j++){r(dark,102+j*23,y-55,21,26);r(gold,104+j*23,y-53,17,22);}
  r(dark,195,y-53,41,20);txt('23',216,y-37,15,snow);
  for(let i=0;i<b.index+Number(b.picked);i++){
    const u=112+i*23;
    dot(c,u,y-43,6,i===1?'#704327':'#e5af92');
    r(['#506290',snow,red,mint][i],u-6,y-38,12,8);
    r(dark,u-2,y-45,2,2);
  }
  if(b.ding>0)txt('ДЗЫНЬ!',170,y-80,17,gold);
  r(dark,0,0,640,47);txt((b.index+1)+'/4  ·  '+route[b.index][0]+' '+(dir<0?'↑':'↓'),150,30,18,gold);
  txt(Math.max(0,Math.round(530-b.pos))+' м',375,30,17,mint);
  txt(Math.round(b.speed*.38)+' км/ч',550,30,16,snow);
  r(dark,0,314,640,46);r('#6e75a0',35,334,570,6);r(mint,35+474*.91,329,112*.91,15);dot(c,35+b.pos*.91,337,8,gold);
  if(b.hint){r(dark,60,54,520,29);txt(b.hint,320,74,15,snow);}
}
export const stems=['Бас','Барабаны','Синтезатор','Саксофон','Гася','Сильва'];
export const tones=[mint,'#ff8366','#b19aff',gold,'#f49ada','#91bdff'];
export function consoleArt(c,t,b){
  const {r,txt}=brush(c);backdrop(c,t);
  const energy=b.on.filter(Boolean).length;
  r('#2c3862',30,20,580,172);
  for(let i=0;i<32;i++){
    const u=40+17.6*i,y=159-Math.floor((15+energy*14)*(.65+.35*Math.sin(3*t+i)));
    r('#111b3b',u,33,12,133);r(energy?tones[i%6]:'#6879a7',u,y,12,165-y);
    for(let n=0;n<12;n++)r('#2c3862',u,41+n*11,12,2);
  }
  if(energy>=3){
    for(let i=0;i<7;i++){
      const x=55+i*86;
      shape(c,tones[i%6]+'55',x,20,x+Math.sin(t*4+i)*65-43,170,x+Math.sin(t*4+i)*65+43,170);
    }
    personStamp(c,0,222,140+6*Math.sin(8*t),15,t);personStamp(c,1,421,140-6*Math.sin(8*t),15,t);
  }
  character(c,3,325,163-Math.abs(Math.sin(t*6))*energy*3,t);
  if(b.on[4])personStamp(c,4,126,151,15,t);
  if(b.on[5])personStamp(c,3,510,148,15,t);
  for(let j=0;j<6;j++){
    const x=37+j*96,f=b.on[j]?tones[j]:'#455482';
    r(f,x,202,86,92);r(dark,x+3,205,80,86);
    dot(c,x+43,238,21,f);dot(c,x+43,238,16,dark);
    stroke(c,x+43,238,x+43+(b.on[j]?10:-10),226,f,3);
    txt(stems[j],x+43,280,13,snow);
  }
  for(let j=0;j<16;j++)r(j===b.step?gold:'#42557d',45+j*35,319,26,10);
}
// Synthesized voices and pitched percussion, aligned to one sixteenth-note clock.
export function sequencer(ctx){
  const master=ctx.createGain();master.gain.value=.14;master.connect(ctx.destination);
  let when=0;
  function voice(at,hz,target,d,len,wave,level){
    const o=ctx.createOscillator(),v=ctx.createGain();
    o.type=wave;o.frequency.setValueAtTime(hz,at);o.frequency.exponentialRampToValueAtTime(target,at+d);
    v.gain.setValueAtTime(.0001,at);v.gain.linearRampToValueAtTime(level,at+.012);v.gain.exponentialRampToValueAtTime(.0001,at+len);
    o.connect(v).connect(master);o.start(at);o.stop(at+len+.01);
  }
  return {
    close(){master.disconnect();},
    tick(b,audible){
      const now=ctx.currentTime;
      if(when<now-.2)when=now;
      if(when>now+.045)return;
      const at=Math.max(now,when);
      b.step=(b.step+1)%16;
      const j=b.step,on=b.on,bright=on.filter(Boolean).length>=3;
      when=at+(bright?.126:.185);
      if(!audible)return;
      const base=(bright?[261.63,329.63,392,440]:[220,261.63,293.66,246.94])[j>>2];
      if(j%4===0)for(const k of [1,bright?1.25:1.19,1.5])voice(at,base*k,base*k,.1,.76,'triangle',.28);
      if(on[0]&&j%2===0)voice(at,base/4,base/4,.08,.28,'triangle',.85);
      if(on[1]){
        if(j%4===0)voice(at,147,42,.14,.23,'sine',1);
        if(j%2)voice(at,5500,2400,.05,.06,'square',.07);
        if(j%8===4)voice(at,322,135,.09,.16,'triangle',.47);
      }
      if(on[2]){const n=base*[1,1.5,2,1.25][j%4];voice(at,n,n,.1,.17,'square',.105);}
      if(on[3]&&[2,5,8,11,14].includes(j))voice(at,base*1.94,base*2,.055,.33,'sawtooth',.16);
      if(on[4]&&j===6){voice(at,490,930,.15,.25,'triangle',.6);voice(at+.14,930,490,.24,.31,'triangle',.6);}
      if(on[5]&&(j===12||j===14))voice(at,305,94,.12,.15,'sawtooth',.22);
    }
  };
}
export function gameArt(c,t,g){
  if(g.i===0)bridges(c,t,g.b);
  if(g.i===1)river(c,t,g.b);
  if(g.i===2)train(c,t,g.b);
  if(g.i===3)consoleArt(c,t,g.b);
  if(g.b.paused){
    const {r,txt}=brush(c);r('#0b1124bb',0,0,640,360);txt('ПАУЗА',320,192,33,gold);
  }
}
