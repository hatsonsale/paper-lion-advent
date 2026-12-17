import {drawAnyaSprite,drawNikitaSprite,drawPaperLionSprite,drawPineTree,drawSnowBench} from './sprites.js?v=57';
import {corgi} from './silvaArt.js?v=62';

const dark='#161d32',blue='#384966',pink='#ff7e9a',tan='#ffd495',orange='#d96a3b',cream='#fff0cc',snow='#ecf4ff',teal='#63edcc';
export const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
export function brush(c){
  const r=(col,x,y,w,h)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),w,h);};
  function glow(x,y,radius,col='#ffb04e88'){
    const g=c.createRadialGradient(x,y,0,x,y,radius);
    g.addColorStop(0,col);g.addColorStop(1,'transparent');r(g,x-radius,y-radius,2*radius,2*radius);
  }
  function disk(x,y,d,col){
    for(let i=-d;i<=d;i++){
      const n=Math.floor(Math.sqrt(d*d-i*i));r(col,x-n,y+i,n*2+1,1);
    }
  }
  function txt(s,x,y,size=9,col=cream){
    c.fillStyle=col;c.font='bold '+size+'px monospace';c.textAlign='center';c.fillText(s,x,y);
  }
  function line(a,b,x,y,col,w=1){
    const len=Math.max(1,Math.abs(a-x),Math.abs(b-y));
    for(let j=0;j<=len;j++)r(col,a+j*(x-a)/len,b+j*(y-b)/len,w,w);
  }
  return {r,glow,disk,txt,line};
}

export function marker(c,x,y){
  const {r,txt,glow,disk}=brush(c);
  c.save();c.translate(x,y);
  r('#8195b0',-26,1,55,4);r(dark,-4,-34,6,36);
  for(const [dy,col,side,title] of [[-43,teal,-1,'ПАРК'],[-27,tan,1,'СРЕЗАТЬ']]){
    r(dark,-22,dy,46,14);r(col,-21,dy+1,44,12);
    for(let j=0;j<7;j++)r(col,side*(22+j),dy+j,side*2,14-j*2);
    txt(title,0,dy+10,8,dark);
  }
  r(snow,-23,-45,49,3);
  disk(-1,-51,5,orange);glow(-1,-51,13);
  c.restore();
}
export function hiVis(c,x,y,dir,frame,isNikita=false){
  const {r}=brush(c);
  (isNikita?drawNikitaSprite:drawAnyaSprite)(c,x,y,frame,dir);
  x=Math.round(x);y=Math.round(y)-(frame%2);
  r('#ff6d26',x-5,y-9,10,9);r('#443239',x,y-9,1,9);
  for(const dx of [-4,3])r('#fff69e',x+dx,y-9,1,5);
  r('#fff69e',x-5,y-4,10,2);
}
export function helmet(c,x,y){
  const {r}=brush(c);
  r('#aa451c',x-6,y-11,13,3);r('#f89929',x-5,y-14,11,5);r(tan,x-2,y-15,4,4);
}
function lamp(c,x,y){
  const {r,glow}=brush(c);
  r(dark,x,y-46,2,47);r(dark,x-3,y-3,8,4);
  r(dark,x-6,y-53,14,13);r('#ffb368',x-4,y-51,10,9);r(snow,x-7,y-55,16,3);glow(x,y-48,29);
}
function house(c,x,y,n,color){
  const {r}=brush(c);
  r(dark,x,y-n*16-7,91,n*16+8);r(color,x+2,y-n*16-4,87,n*16+4);
  r(snow,x-2,y-n*16-8,94,5);
  for(let j=0;j<n;j++)for(let k=0;k<5;k++){
    const a=x+6+k*17,b=y-(j+1)*16;
    r('#bdac9c',a,b,11,14);r((j+k)%3?blue:tan,a+1,b+1,9,10);r(dark,a+5,b,1,12);
  }
  r(dark,x+33,y-19,25,20);r('#885546',x+38,y-17,15,17);
}
function sceneObject(c,i,x,y,t){
  const {r,line,disk,glow,txt}=brush(c);
  c.save();c.translate(x,y);
  if(i===0){
    for(const k of [-12,9])r('#7c4439',k,-43,4,83);
    for(let j=0;j<5;j++){line(-10,-40+j*16,10,-25+j*16,orange,2);line(10,-40+j*16,-10,-25+j*16,orange,2);}
    r('#a5492c',-51,-33,115,8);r('#f99242',-50,-32,112,3);r(snow,-51,-35,115,2);
    line(-47,-33,0,-58,dark);line(0,-58,61,-33,dark);r('#8e4930',-2,-59,4,30);
    r(orange,-18,-24,24,17);r('#233945',-15,-22,18,9);r(tan,-13,-20,7,5);
    r(dark,53,-26,1,35);r(dark,50,8,7,5);r(dark,54,11,3,5);
  }else if(i===1){
    r('#6f4a43',-37,-51,69,55);r(snow,-40,-54,75,5);
    r(dark,-32,-47,59,13);txt('ПРОХОДНАЯ',-2,-37);
    r('#ffc676',-30,-31,30,18);r(dark,6,-32,20,36);
    r('#634739',-19,-12,8,12);r('#d79152',-15,-13,28,13);r('#a86a41',-13,-20,17,14);
    r(dark,-14,-20,5,8);r(dark,0,-17,2,3);r(cream,-7,-13,10,6);r(dark,0,-13,5,3);
    for(const dx of [-11,7])r('#734637',dx,-3,5,7);
    line(11,-9,21,-15+Math.sin(t*5)*4,'#ba7643',3);
  }else if(i===2){
    r('#483339',-57,-24,114,58);r(snow,-60,-26,120,4);
    r(dark,-54,-16,108,23);r(pink,-51,-15,102,2);r(pink,-51,4,102,1);
    glow(-16,-3,35,'#e4386344');txt('ШИНОМОНТАЖ',0,-2,13,'#ffb8cb');
    for(let j=0;j<5;j++){disk(-39+j*19,23,9,dark);disk(-39+j*19,23,4,'#867b88');}
  }else if(i===3){
    r('#a2afc6',-20,2,53,4);
    for(let j=0;j<2;j++)r('#603b32',-11+j*20,-34,3,37);
    r('#8a4934',-10,-33,20,11);r(snow,-12,-36,24,4);
    r('#804131',-13,-13,28,5);r(snow,-13,-16,28,4);
    for(const dx of [-14,12])r('#482734',dx,-10,3,14);
  }else{
    for(let j=0;j<5;j++){
      const dx=-55+j*21,h=46+j*7%25;
      r(j%2?'#8f8276':'#857575',dx,37-h,22,h);r(snow,dx-1,34-h,23,4);
      for(let k=0;k<4;k++)r(k===2&&j===3?tan:'#434b51',dx+3,42-h+k*11,16,7);
      r('#6b4040',dx+3,29,14,8);
    }
    r('#363444',-47,-44,60,15);txt('НИИ БЫТА',-17,-34,9);
    r(orange,18,-41,8,71);r('#80533f',24,22,32,8);
  }
  c.restore();
}
function car(c,x,y,color){
  const {r,disk}=brush(c);
  r('#283048',x-24,y-6,49,12);r(color,x-24,y-9,49,12);r(color,x-15,y-19,31,11);
  r(snow,x-16,y-20,32,3);r(dark,x-11,y-16,22,7);r(color,x,y-16,2,7);
  for(const dx of [-15,15])disk(x+dx,y+4,5,dark);
  r(cream,x+21,y-8,4,4);
}

// A single, continuous northbound route. Every side street connects to a fork.
export const forks=[
  {x:192,y:1820,s:-1,name:'Гаражи',line:'О, а тут что?',reply:'Аня · Машины, Никит. В гаражах обычно машины.',time:6.5},
  {x:241,y:1510,s:1,name:'Стройка',line:'Смотри, какой кран!',reply:'Аня · Мы шли смотреть на уток.   Никита · Кран тоже подвижный.',time:5.5},
  {x:181,y:1200,s:-1,name:'Шиномонтаж',line:'Я здесь уже был!',reply:'Аня · Опять эта шиномонтажка.   Никита · Это другая.',time:4.7},
  {x:226,y:890,s:1,name:'Проходная',line:'Там собака!',reply:'Аня · Собаку ты мог посмотреть и у нас под ногами.',time:4},
  {x:205,y:580,s:-1,name:'Товарная станция',line:'Давай за вагон?',reply:'Аня · Зачем?   Никита · Там стоит стул. Один. Мне интересно.',time:3.4},
  {x:212,y:270,s:1,name:'Последний поворот',line:'Тут точно срежем!',reply:'Аня · Вход в парк уже видно.   Никита · Ну да. С этой стороны тоже.',time:2.9},
];
export const origin={x:212,y:2040};
export const finishLine={x:210,y:90};
export const path=[origin,...forks,finishLine];
const scarlet='#ce3a3f',darkRed='#78253a';
export function winterNikita(c,x,y,frame=0,dir=1){
  const {r}=brush(c);
  drawNikitaSprite(c,x,y,frame,dir);
  c.save();c.translate(Math.round(x),Math.round(y)-(frame%2));
  // Quilted cranberry parka, striped wool scarf and a drooping pompom.
  r(darkRed,-6,-10,12,11);r(scarlet,-5,-9,10,8);
  for(const yy of [-7,-4,-1])r('#912d37',-5,yy,10,1);
  r('#501c2b',0,-9,1,9);r(cream,-1,-5,1,1);r(tan,-1,-2,1,1);
  for(const side of [-1,1]){
    r('#27334a',side*6-1,-4,3,4);r('#f4ecda',side*6-1,-6,3,2);
    r('#262235',side*2-2,1,4,2);
  }
  r('#115448',-6,-11,12,3);r('#2c8873',-6,-11,12,1);
  for(let i=0;i<4;i++)r(i%2?cream:'#1f7057',-4,-10+i*2,3,2);
  r(scarlet,-5,-22,10,4);r(scarlet,-4,-24,8,2);
  r(scarlet,-2-3*dir,-26,5,3);r(darkRed,-2-5*dir,-25,4,4);
  r(cream,-6,-20,12,3);r('#f0b281',-6,-18,12,1);
  r(snow,-2-7*dir,-23,4,4);r(snow,-1-7*dir,-24,2,6);
  r('#f88564',1,-23,2,2);
  c.restore();
}
export function renderMap(){
  const map=document.createElement('canvas');map.width=420;map.height=2160;
  const c=map.getContext('2d'),{r,line,txt,disk,glow}=brush(c);
  r('#b7cde4',0,0,420,2160);
  for(let j=0;j<1250;j++)r(j%2?'#cdddeb':'#a9c1d9',j*137%420,j*89%2160,4+j%16,2);
  // Broad ploughed path and the mint navigator line.
  for(let j=1;j<path.length;j++){
    const a=path[j-1],b=path[j];
    for(let y=a.y;y>b.y;y--){
      const x=a.x+(b.x-a.x)*(a.y-y)/(a.y-b.y);
      r('#e2eef7',x-45,y,91,1);r('#536780',x-41,y,83,1);
      r('#71849a',x-38,y,77,1);
      if(y%16<10)r('#88a4be',x-34,y,69,1);
      r('#425967',x-3,y,7,1);r(teal,x-2,y,5,1);
      if(y%56===0)for(let k=0;k<8;k++){r('#edfff9',x-k,y+k,2,2);r('#edfff9',x+k,y+k,2,2);}
    }
  }
  for(const [i,f] of forks.entries()){
    const x=f.x,y=f.y,side=f.s,tx=x+side*131;
    const left=side>0?x+36:tx-27;
    r('#435069',left,y-19,123,40);r('#68738b',left,y-15,123,32);
    for(let n=0;n<6;n++)r('#ccac83',left+6+n*20,y,11,2);
    for(let n=0;n<7;n++)r('#dee1ec',x+side*42-4,y-15+n*5,9,2);
    for(let j=0;j<3;j++){
      const ax=side>0?8:313,ay=y+44+j*99;
      if(j===0||i<2)house(c,ax,ay,3+j,i<2?'#ab7662':'#666279');
      else{
        r('#47546b',ax,ay-70,92,69);
        for(let l=0;l<3;l++){
          r('#96583f',ax+5+l*30,ay-60,23,56);
          for(let k=0;k<4;k++)r('#dba66c',ax+9+l*30,ay-55+k*11,15,7);
        }
        r(snow,ax-2,ay-72,96,6);
      }
    }
    const bx=side>0?315:13;
    if(i===0){
      for(let j=0;j<3;j++){
        r([blue,'#965850','#475d56'][j],bx+32*j,y-75,31,45);
        r(dark,bx+14+32*j,y-74,1,41);r(snow,bx+31*j,y-79,34,6);
        txt('0'+(j+1),bx+16+j*32,y-55,8);
      }
      car(c,bx+37,y+36,'#a74645');
    }else if(i===4){
      for(let j=0;j<7;j++)r('#605450',bx+j*13,y-68,7,17);
      r(blue,bx-6,y-68,112,3);r(blue,bx-6,y-54,112,3);
      r(dark,bx,y-76,107,14);r('#914336',bx,y-109,107,40);
      for(let k=0;k<10;k++)r('#662822',bx+3+k*11,y-104,4,34);
      r(snow,bx,y-111,107,4);txt('ТАРА 21 т',bx+53,y-85,10);
      sceneObject(c,3,bx+17,y-18,0);
    }else sceneObject(c,[0,0,2,1,3,4][i],bx+45,y-(i===1?68:i===3?29:61),0);
    r(dark,tx-34,y+19,68,14);txt(['ГСК','СТРОЙКА','ШИНЫ','КПП','СКЛАД','НИИ'][i],tx,y+29,9,tan);
    for(let j=0;j<3;j++){
      const sx=(j===1?x-side*77:x+side*64),sy=y+76+j*76;
      drawPineTree(c,sx,sy,1.15+j*.25);lamp(c,sx+14,sy+28);
    }
    drawSnowBench(c,x-side*65,y+21);
    for(let k=0;k<3;k++)drawPineTree(c,bx+16+31*k,y+97+k*14,1.5);
    car(c,bx+48,y+135,i%2?'#405787':'#d58448');
    if(i!==0){
      r(dark,0,y+162,420,35);r('#465372',0,y+164,420,31);
      for(let k=0;k<24;k++)r('#cfb690',k*18,y+178,10,2);
      for(let k=0;k<10;k++)r(snow,x-30,y+162+k*3,58,2);
    }
    // A crooked hand-painted detour arrow.
    const ax=x+side*69;
    r(dark,ax,y-39,2,20);r(tan,ax-13,y-45,27,12);
    line(ax-8,y-40,ax+8,y-40,dark,2);
    for(let k=0;k<5;k++)r(dark,ax+side*(8-k),y-40-k,2,2*k+1);
    glow(ax,y-38,16,'#ffc47155');
  }
  for(let j=0;j<2;j++) {
    const x=135+j*150;
    r(dark,x-5,25,11,77);r('#277467',x-3,26,6,74);lamp(c,x,89);
    for(let k=0;k<4;k++)drawPineTree(c,j*300+12+k*29,105+k*11,1.8);
  }
  r(dark,128,20,164,29);r('#235956',131,23,158,23);txt('НЕСКУЧНЫЙ САД',210,39,13,cream);
  for(let j=0;j<12;j++)disk(139+j*13,49,2,j%2?teal:tan);
  return map;
}

export function paintRun(c,map,g,t,cam){
  const {r,txt,disk,glow}=brush(c),{a,n,d,bird}=g;
  const h=c.canvas.height;
  c.imageSmoothingEnabled=false;c.drawImage(map,0,cam,420,h,0,0,420,h);
  c.save();c.translate(0,-cam);
  for(const f of forks){
    if(f.y<cam-300||f.y>cam+h)continue;
    if(f!==forks[0])car(c,(t*33+f.y+90)%515-52,f.y+182,'#a54847');
    if(f===forks[3])sceneObject(c,1,360,f.y-29,t);
  }
  for(const step of g.steps)r('#344b64',step[0],step[1],3,2);
  if(g.goal&&!g.follow){
    c.strokeStyle=dark;c.lineWidth=1;c.beginPath();c.arc(g.goal.x,g.goal.y,6,0,7);c.stroke();
  }
  const f=forks[g.index];
  if(f&&['tempt','escape','help'].includes(g.mode)){
    const x=f.x+f.s*128;
    glow(x,f.y,28,'#ffb35a9c');
    for(let j=0;j<3;j++)r('#ffca68',x+Math.cos(t*2+j*2)*16,f.y+Math.sin(t*2+j*2)*9,3,3);
  }
  for(const actor of [a,n,d,bird].sort((a,b)=>a.y-b.y)){
    const x=actor.x,y=actor.y;
    if(actor===a)drawAnyaSprite(c,x,y,actor.frame,actor.dir);
    if(actor===n)winterNikita(c,x,y,actor.frame,actor.dir);
    if(actor===d)corgi(c,x,y,t*60,actor.dir,actor.frame?'run':'sit',.84);
    if(actor===bird)drawPaperLionSprite(c,x,y,t*60);
  }
  if(g.mitten){
    r('#e4354d',d.x+10*d.dir,d.y-9,6,6);r(cream,d.x+10*d.dir,d.y-4,6,2);
  }
  c.restore();
  for(let j=0;j<77;j++)r('#f5fcffaf',(j*131+t*(j%3+4))%420,(j*73+t*(10+j%7))%h,j%5?1:2,2);
  if(g.mode==='tempt'||g.mode==='escape'||g.mode==='help'){
    const label=g.mode==='tempt'?f.line:g.mode==='help'?'Эй, мои варежки!':'Я только посмотрю…';
    const w=148,x=clamp(Math.round(n.x)-w/2,4,416-w),y=clamp(Math.round(n.y)-cam-65,4,h-57);
    r('#131a30f5',x,y,w,30);txt(label,x+w/2,y+13,11,cream);
    r('#554454',x+7,y+19,w-14,6);
    r(g.mode==='help'?teal:'#ff9f4f',x+7,y+19,Math.floor((w-14)*g.meter),6);
    const tail=clamp(n.x,x+4,x+w-5);
    for(let j=0;j<4;j++)r(dark,tail-4+j,y+30+j,9-2*j,1);
  }
  if(g.mode==='run'||g.mode==='final'){
    const x=clamp(n.x,25,395),y=clamp(n.y-cam-46,5,h-44);
    r(dark,x-25,y,50,14);txt('НИКИТА',x,y+10,9,tan);
  }
  if(g.mode==='ready'){
    r(dark,a.x-50,a.y-cam-35,40,14);txt('АНЯ',a.x-30,a.y-cam-25,9,teal);
  }
}
