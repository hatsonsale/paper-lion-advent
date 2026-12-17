import {drawAnyaSprite,drawNikitaSprite,drawPaperLionSprite,drawPineTree,drawSnowBench,drawPigeonPuddle,drawStringLights} from './sprites.js?v=57';
import {corgi} from './silvaArt.js?v=62';

const dark='#161d32',blue='#384966',pink='#ff7e9a',tan='#ffd495',orange='#d96a3b',cream='#fff0cc',snow='#ecf4ff',teal='#63edcc';
export const targets=[
  [244,105,'Ржавый кран','Московская школа промышленного балета'],
  [449,136,'Пёс у проходной','Начальник службы безопасности'],
  [175,115,'Вывеска «Шиномонтаж»','Ночная Москва. Третья смена'],
  [511,146,'Стул в снегу','Зритель. Смешанная техника'],
  [274,108,'Самое некрасивое здание','Будущий арт-кластер. Пока без арта']
];
export const stops=['Старый переулок','Набережная','Гаражи','Товарная станция','Заводская улица'];
export const parks=['Нескучный сад','Патриаршие пруды','Воробьёвы горы','Сад «Эрмитаж»'];
export const wrong=['Бизнес-парк «Нескучный»','Очистные «Патриаршие»','Карьер «Воробьёвский»','Склад садовой техники «Эрмитаж»'];
export const endings=['Как обычно','Я же говорила','Невероятное событие'];
export const width=700, height=324;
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
function sky(c,t,i){
  const {r,glow,disk}=brush(c);
  const bg=c.createLinearGradient(0,0,0,126);
  bg.addColorStop(0,['#3d6388','#38507c','#414474','#322d63','#191d41'][i]);
  bg.addColorStop(1,['#ffc98d','#efb580','#e58b77','#d68472','#a56a86'][i]);
  r(bg,0,0,width,150);
  glow(369,38,34);disk(369,38,12,cream);
  for(let n=0;n<115;n++)r('#fff1cd99',n*211%700,n*37%75,1,1);
  for(let n=0;n<40;n++){
    const x=n*18,y=57+n*11%31;
    r('#303955',x,y,17,100);r('#abb5d5',x,y,17,2);
    for(let j=0;j<16;j++)if((j+n)%3)r(j%4?'#b88d71':'#6d799a',x+3+j%3*5,y+5+Math.floor(j/3)*6,2,3);
  }
  for(const x of (i<2?[68]:[68,372,403,538,564,591])){
    const h=32+(x%7)*3;
    r(blue,x,h,10,82);r('#8f4b51',x+1,h,6,80);
    for(let j=0;j<6;j++)r('#e1cdc0',x,h+12*j,9,4);
    r('#ff6259',x+3,h-2,3,2);
    for(let k=0;k<8;k++){
      const a=(t*8+k*5)%40;
      r('rgba(240,232,248,'+(.35-a*.008)+')',x+1+a*.82,h-3-a*.72,6+Math.floor(a/3),6+Math.floor(a/4));
    }
  }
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
export function street(c,t,i,industrial,photoBump){
  const {r,txt,line,glow,disk}=brush(c);
  sky(c,t,Math.min(4,Math.floor((i+industrial)/2)));
  r('#abbace',0,136,width,190);
  for(let j=0;j<100;j++)r('#cbd3dd',j*71%697,140+j*59%175,19,3);
  for(let j=0;j<2;j++){
    const x=j*566+11;
    house(c,x,139,3+j*2,j?'#827076':'#b58670');
    drawPineTree(c,x+106,146,1.8);
  }
  if(i===0||i===1){
    house(c,324,139,4,'#9b6152');
    if(i===1){r('#648399',0,150,700,17);for(let n=0;n<70;n++)r(snow,n*17%700,151+n*13%16,7,1);}
  }else{
    for(let n=0;n<4;n++){
      const x=330+n*40;
      r(n%2?'#486777':'#715757',x,103,39,39);r(snow,x-1,100,41,4);
      r('#292d3b',x+18,108,1,34);r('#333743',x+15,119,7,2);
    }
  }
  if(i===0){
    for(const x of [110,148,477,535,579])drawPineTree(c,x,143,1.9);
    drawStringLights(c,357,64,545,77,t*60);
    drawSnowBench(c,443,145);
  }else if(i===1){
    for(let x=0;x<700;x+=10)r(dark,x,138,2,13);
    r(dark,0,137,700,2);
    for(let j=0;j<28;j++)r('#8daec5',j*28,152+Math.sin(j+t)*3,14,2);
  }else if(i===2){
    for(const x of [244,281,522]){
      r('#6f4642',x,100,36,41);r('#353544',x+3,104,30,36);r(snow,x-1,98,38,4);
      txt('ГСК',x+18,121,8);
    }
    car(c,279,161,'#627c91');
  }else if(i===3){
    for(let j=0;j<4;j++){
      const x=(j*133+890-(t*19)%890)%890-155;
      r(dark,x,120,128,10);r(j%2?'#2e5b62':'#8c4e3e',x,78,123,45);
      for(let k=0;k<11;k++)r('#27364e88',x+4+k*11,82,3,39);
      r(snow,x-1,76,125,4);txt('ТАРА 21 т',x+28,107,8);
      disk(x+24,130,6,dark);disk(x+96,130,6,dark);
    }
    r('#30394d',0,136,700,3);
  }else{
    for(const x of [75,454,518]){
      r('#a66235',x,77,6,66);r('#d69143',x+3,78,2,66);
      for(let j=0;j<9;j++)r('#b9c9d440',x+5+Math.sin(j+t)*6,77-(j*5+t*12)%44,8,7);
    }
    r('#a35938',445,77,222,10);r(snow,444,75,225,2);
  }
  for(const x of [137,550])lamp(c,x,169);
  for(let j=0;j<28;j++)r('#536477',j*25,173,23,2);
  for(let x=0;x<700;x+=3){
    const y=206+34*Math.max(0,1-Math.abs(x-350)/100);
    r('#687689',x,y-22,3,47);r('#45516a',x,y-19,3,40);
    if(x%24<15)r('#efdfb1',x,y,3,2);
    r('#8097b0',x,y+20,3,2);
  }
  for(const x of [79,599])for(let n=0;n<7;n++)r(snow,x,187+n*6,25,3);
  for(let j=0;j<3;j++){
    const dx=(t*27+j*291)%829-60;
    if(Math.abs(dx-350)>112)car(c,dx,202,[redColor,'#868370','#273948'][j]);
  }
  r('#764232',302,123,97,32);r(dark,307,127,87,22);txt('ТУПИК',350,141,11,tan);
  for(const x of [104,485])drawSnowBench(c,x,261);
  for(const x of [19,200,429,610,672])drawPineTree(c,x,301,1.8);
  drawPigeonPuddle(c,449,277,t*40);
  r('#23423e',221,246,64,43);r(dark,225,249,56,36);
  r(tan,229,264,48,13);r(cream,219,242,68,6);txt('КОФЕ',253,260,10);
  glow(254,272,18);r('#b94d39',236,269,5,7);
  for(let n=0;n<8;n++)r('#ffe8de77',235+Math.sin(n+t)*3,262-(n*3+t*12)%22,3,3);
  for(const x of [75,275,502,643]){line(x,39,x+40,43,dark);line(x+40,43,x+80,37,dark);}
  const [x,y]=targets[i];sceneObject(c,i,x,y,t);
  if(photoBump)corgi(c,x-54,y+41,t*55,1,'happy',1.72);
  for(let j=0;j<115;j++)r('#ffffff99',(j*43+t*8)%700,(j*73+t*13)%324,1,2);
}
const redColor='#cb5650';
export function sign(c,x,y,side,label,good){
  const {r,txt}=brush(c),color=good?teal:tan;
  r(dark,x-2,y-24,4,27);r(dark,x-39,y-41,78,22);r(color,x-38,y-40,76,19);
  txt((side<0?'◀ ':'')+label+(side>0?' ▶':''),x,y-27,10,dark);
}
export function group(c,t,p,k,s,vest){
  if(vest){hiVis(c,p.x,p.y,p.dir,p.frame);hiVis(c,k.x,k.y,k.dir,k.frame,true);}
  else {drawNikitaSprite(c,k.x,k.y,k.frame,k.dir);drawAnyaSprite(c,p.x,p.y,p.frame,p.dir);}
  drawPaperLionSprite(c,p.x-14,p.y+6,t*60);
  if(vest)helmet(c,p.x-14,p.y+6);
  corgi(c,s.x,s.y,t*50,p.dir,p.frame?'run':'sit',.79);
}
export function panorama(c,t,dest,ending,preview=false){
  const {r,txt,disk,glow}=brush(c),lost=ending===0;
  sky(c,t,lost?4:1);
  r('#9fb6cf',0,133,420,112);
  if(lost){
    for(let x=2;x<420;x+=67){
      r('#713c40',x,102,67,48);
      for(let j=0;j<30;j++)r('#50313c',x+2*j,76+j,2,30-j);
      for(let j=0;j<4;j++)r(tan,x+6+j*15,115,10,16);
    }
    sceneObject(c,0,95,92,t);
    if(dest===1)r('#588298',0,149,420,26);
    if(dest===2)for(let i=0;i<6;i++)r('#907567',i*19,145+i*5,410-38*i,4);
    if(dest===3)for(let i=0;i<8;i++)drawPineTree(c,44+i*46,176,1.4);
  }else{
    r('#4c7891',0,122,420,50);
    for(let i=0;i<42;i++)r('#a5cecc',i*29%420,123+(i*17+t*3)%48,14,2);
    for(let j=0;j<9;j++)drawPineTree(c,j*54,134,1.4+j%3);
    drawStringLights(c,4,63,408,63,t*60);
    drawSnowBench(c,307,189);
    for(const x of [44,367])lamp(c,x,182);
  }
  r(dark,77,105,266,37);r(lost?orange:teal,80,108,260,31);
  txt(preview?'ПРОГУЛКИ ПО МОСКВЕ':(lost?wrong:parks)[dest],210,127,12,dark);
  for(const x of [99,320])r(dark,x,142,4,34);
  if(lost)txt(['АРЕНДА ОТ 500 М²','ВОДОКАНАЛ','ЩЕБЕНЬ ОПТОМ','ГРАБЛИ И ЛОПАТЫ'][dest],210,156,9,dark);
  c.save();c.scale(1.7,1.7);
  if(preview){
    drawAnyaSprite(c,102,121,0,1);drawNikitaSprite(c,145,121,0,-1);
  }else{hiVis(c,102,121,1,0);hiVis(c,145,121,-1,0,true);}
  drawPaperLionSprite(c,123,122,t*60);if(!preview)helmet(c,123,122);
  c.restore();corgi(c,133,211,t*54,1,'happy',1.25);
  glow(210,24,42,'#e7966444');
}
