import {brush,clamp,winterNikita} from './detourArt.js?v=66';
import {drawAnyaSprite,drawNikitaSprite,drawPaperLionSprite,drawPineTree,drawStringLights} from './sprites.js?v=57';
import {corgi} from './silvaArt.js?v=62';

export const bars=['По одной','Ещё чуть-чуть','А вот Красильщик…','На пять минут'];
export const games=['Дартс','Аэрохоккей','Собери мысль','Караоке'];
export const doors=[160,462,764,1066];
export const carNos=['М 718 ОК','М 178 ОК','М 817 ОК'];
export const palette=['#87e6ad','#6ce8ed','#ffbd6f','#fb85c6'];
const pink='#f473a4',ink='#141226',plum='#412438',gold='#ffd082',cream='#fff0cc',red='#b84446',snow='#ebf5ff';
export function evening(c,x,y,frame,dir,nik=false){
  const {r}=brush(c);
  (nik?drawNikitaSprite:drawAnyaSprite)(c,x,y,frame,dir);
  x=Math.round(x);y=Math.round(y)-frame%2;
  const col=nik?'#194448':'#7f1639';
  r(col,x-5,y-9,10,10);
  if(nik){
    r(cream,x-2,y-9,4,8);r('#0b2228',x-3,y-9,1,7);r('#0b2228',x+2,y-9,1,7);
    r(red,x-3,y-9,6,2);r(gold,x+3,y-6,2,1);
  }else{
    r('#b3294e',x-4,y-8,6,7);
    r(gold,x-5,y-5,10,1);r('#f0b887',x-1,y-9,2,2);
    for(let i=0;i<3;i++)r('#ffb87c',x-5+i*4,y-2,1,1);
    r('#782441',x-5,y-23,10,5);r('#ad3350',x-5,y-25,10,4);
    r('#a42a43',x-3,y-27,6,2);r(gold,x+3,y-23,2,2);
  }
}
function glass(c,x,y,style=0){
  const {r}=brush(c);
  r(cream,x-4,y-11,9,12);r('#d9aa72',x+5,y-8,3,7);r('#613440',x+5,y-7,1,4);
  r(['#bb6527','#69342c','#65bbc7'][style],x-3,y-8,7,8);
  r('#fff9dc',x-5,y-12,11,4);r('#ffe8a6',x-2,y-8,1,6);
}
export function pub(c,x,y,t,i,open=true){
  const {r,glow,txt,disk}=brush(c),light=palette[i];
  c.save();c.translate(x,y);
  r('#2c3153',-89,-5,180,12);r(ink,-85,-95,170,96);
  r(['#1a534c','#294167','#793932','#593358'][i],-82,-90,164,88);
  for(let n=0;n<10;n++)r('#16152b40',-82,-87+n*9,164,1);
  r('#110f20',-80,-86,160,24);
  txt(bars[i].toUpperCase(),0,-70,12,light);
  r(light,-77,-63,154,2);
  for(const s of [-1,1]){
    const a=s*51;
    r(ink,a-22,-52,44,43);r(open?'#e39057':'#43506a',a-19,-49,38,36);
    if(open){
      for(let j=0;j<7;j++)r([ink,'#536047','#ab4852'][j%3],a-16+5*j,-24+j%3,4,11);
      r('#6f383c',a-18,-27,36,2);glow(a,-30,37,'#ffb25d80');
    }
    r(ink,a-1,-50,3,39);r(snow,a-23,-11,46,3);
  }
  r(ink,-22,-55,44,56);r(open?'#884536':'#322939',-17,-52,34,51);
  r(open?gold:'#465372',-14,-46,28,30);r(ink,-1,-48,2,36);r(cream,10,-13,3,3);
  if(!open){r(ink,-23,-34,46,16);txt('ПОЗЖЕ',0,-23,9);}
  for(let j=0;j<15;j++)r(j%2?plum:light,-82+j*11,-60,11,6);
  r(snow,-87,-96,174,6);
  for(let j=0;j<14;j++){r(snow,-83+j*12,-91,3,j%4*2+2);disk(-78+j*12,-89,1,j%2?gold:light);}
  if(open)glow(0,-40,65,light+'39');
  c.restore();
}
export function pubMarker(c,t){
  c.save();c.translate(226,1733);c.scale(.43,.43);pub(c,0,0,t,0);c.restore();
}
function skyline(c,t,shift){
  const {r,glow,disk}=brush(c);
  const bg=c.createLinearGradient(0,0,0,129);bg.addColorStop(0,'#0c1027');bg.addColorStop(1,'#744267');
  r(bg,0,0,420,240);
  glow(337,33,40);disk(337,33,13,cream);
  for(let j=0;j<47;j++)r('#ece6fa',j*47%420,j*11%64,1,1);
  for(let j=0;j<26;j++){
    const x=(j*19+494-shift%494)%494-35,y=46+j*23%38;
    r('#20213c',x,y,19,97);r('#8285a3',x,y,19,2);
    for(let k=0;k<19;k++)if((j+k)%3)r(k%4?'#df9f7a':'#949ee0',x+2+k%3*6,y+5+Math.floor(k/3)*6,3,3);
  }
}
function snowing(c,t){
  const {r}=brush(c);
  for(let i=0;i<104;i++)r('#fff8e6ad',(i*43+t*9)%420,(i*71+t*(9+i%7))%240,i%7?1:2,2);
}
export function promenade(c,t,p,f,cam){
  const {r,glow,txt}=brush(c);
  skyline(c,t,cam*.27);
  c.save();c.translate(-cam,0);
  r('#8793b9',0,144,1226,96);r('#b9c9de',0,146,1226,23);
  r('#4d546e',0,207,1226,34);r(snow,0,207,1226,2);
  for(let i=0;i<84;i++)r('#f4dbae',i*16,225,9,2);
  for(let i=0;i<135;i++)r('#c1cde3',i*73%1226,155+i*23%50,10+i%6,1);
  doors.forEach((x,i)=>{
    const open=f.completed.length>=i||f.star;
    for(const k of [-1,1])drawPineTree(c,x+104*k,151,1.8);
    pub(c,x,151,t,i,open);
    drawStringLights(c,x-140,29,x+140,29,t*60);
    if(open){
      r(ink,x-42,148,84,15);txt((f.completed.includes(i)?'★ ':'')+games[i],x,159,9,palette[i]);
      if(i===f.completed.length){txt('▼',x,48+Math.sin(t*5)*3,13,gold);glow(x,43,16);}
    }
    const a=x-137;
    r(ink,a,99,3,85);r(ink,a-6,85,15,19);r(gold,a-4,86,11,15);r(snow,a-7,83,17,4);glow(a,94,30);
    if(i>0){
      const b=x-165;
      r('#38243b',b-12,142,24,16);r(gold,b-14,142,28,4);
      drawNikitaSprite(c,b,156,0,1);
      if(f.level>=3) {r('#72869a',b-6,134,12,10);r(ink,b+3,136,2,2);r(gold,b+6,139,4,2);}
    }
  });
  const a=p.x-p.dir*23+Math.sin(t*3)*f.level*1.6;
  if(f.outfit){evening(c,a,177,p.frame,p.dir,true);evening(c,p.x,182,p.frame,p.dir);}
  else{winterNikita(c,a,177,p.frame,p.dir);drawAnyaSprite(c,p.x,182,p.frame,p.dir);}
  drawPaperLionSprite(c,p.x+16*p.dir,187,t*45);
  corgi(c,p.x-43*p.dir,192,t*55,p.dir,p.frame?'run':'sit',.84);
  c.restore();snowing(c,t);
}

export function barRoom(c,t,i,level){
  const {r,glow,txt,disk}=brush(c),neon=palette[i];
  r(['#193933','#2a2446','#502738','#261536'][i],0,0,420,240);
  for(let k=0;k<15;k++){
    r('#0c11253d',0,k*10,420,1);
    for(let j=0;j<17;j++)r('#0c11253d',j*27+(k%2)*13,k*10,1,10);
  }
  for(let j=0;j<10;j++)r(j%2?'#734036':'#623136',0,144+j*10,420,9);
  for(const a of [9,305]){
    r(ink,a,17,106,108);
    for(let j=0;j<4;j++){
      r('#ae7153',a+2,38+j*24,102,3);
      for(let k=0;k<9;k++){
        const color=['#47795e',red,'#c1823d','#436381'][k*7%4],x=a+7+k*11,y=25+j*24;
        r(color,x+1,y-4,3,6);r(color,x,y,6,13);r(cream,x,y+4,6,4);
      }
    }
  }
  r(ink,126,15,168,34);r(neon,130,45,160,2);txt(bars[i].toUpperCase(),210,36,13,neon);
  for(const x of [119,300]){
    r(ink,x,0,2,57);r(neon,x-9,50,20,7);r(gold,x-12,57,26,3);glow(x,62,47,neon+'70');
  }
  if(i===0){
    r('#7d3c34',148,70,124,75);r(ink,159,83,102,62);
    for(let k=0;k<19;k++){
      const h=14+Math.round(14*Math.sin(k*14+t*7))+Math.round(21*Math.abs(Math.cos(k)));
      r('#c75031',163+k*5,143-h,5,h);r(gold,163+k*5,143-h/2,5,h/2);
    }
    glow(210,119,70);disk(57,78,35,ink);disk(57,78,30,'#ad5241');disk(57,78,22,cream);disk(57,78,14,'#146055');disk(57,78,4,red);
  }else if(i===1){
    for(let j=0;j<10;j++){
      const x=139+j*15;
      r(ink,x,73,11,50);r(j%2?pink:neon,x+2,74,7,19);r('#cdcdd2',x,99,12,5);
    }
    r('#193144',133,123,155,22);txt('01 02 03 04 05 06 07 08 09 10',211,137,8);
  }else if(i===2){
    r('#975747',146,62,128,76);r(ink,152,67,116,65);r('#426465',157,71,106,57);
    for(let j=0;j<14;j++)r('#83c8c739',157,71+j*4,106,2);
    txt('ПОДКАСТ',210,94,12);txt('ПАУЗА  •  00:17',210,111,10);
  }else{
    for(let j=0;j<64;j++)r(j%2?neon:gold,(j*103+t*32)%420,60+j*31%107,3,3);
    disk(210,77,25,'#776f9c');
    for(let j=-3;j<=3;j++)for(let k=-3;k<=3;k++)if(j*j+k*k<13)r((j+k+Math.floor(t*4))%3?'#ba9edc':'#fffad4',207+j*6,74+k*6,5,5);
    r(ink,150,122,120,24);r(pink,150,132,120,3);
    corgi(c,210,123,t*60,1,'happy',.85);
  }
  if(i===2){
    for(const x of [126,287]){
      r(cream,x,132,5,16);r(gold,x,125+Math.sin(t*4),4,7);glow(x,128,26);
    }
  }
  r('#47202d',0,116,115,53);r('#ad7551',0,113,119,6);
  r('#47202d',306,116,114,53);r('#ad7551',302,113,118,6);
  for(let k=0;k<4;k++){
    const x=[35,80,338,384][k];
    glass(c,x,113,k%3);
    r('#271d31',x-11,149,22,6);r('#472734',x-7,155,4,10);r('#472734',x+3,155,4,10);
    drawNikitaSprite(c,x,150,k%2,k%2?1:-1);
    r(['#366051','#8c4660','#b57544','#3f557b'][k],x-5,141,10,9);
    if(k%2){r('#532a28',x-7,127,13,6);r('#532a28',x-7,132,3,14);}
    else r('#382747',x-6,129,12,4);
    if(level>1&&k===1){r('#596889',x-6,130,12,10);r(gold,x+5,135,5,2);r(ink,x+3,132,2,2);}
  }
  r('#a24651',129,159,165,33);r('#cf7161',129,157,165,4);
  c.save();c.scale(2,2);
  evening(c,79,89,0,1);evening(c,133+Math.sin(t*2)*level,89,0,-1,true);
  drawPaperLionSprite(c,104,89,t*60);c.restore();
  r('#432337',115,184,190,49);r('#b56649',109,179,202,9);r('#f39c69',110,179,199,2);
  glass(c,169,177);glass(c,247,177,1);disk(207,187,13,cream);
  for(let k=0;k<5;k++)disk(200+k*4,185+k%2*4,3,gold);
  if(i!==3)corgi(c,83,211,t*54,1,'sit',1.25);
  if(i===3){r('#79cfdd80',196,161,26,20);r(cream,195,160,28,2);}
  if(i===2){
    for(let n=0;n<3;n++){r(cream,125+14*n,185+n*3,11,15);r(red,126+14*n,187+n*3,8,2);}
  }

  txt('★   П Я Т Н И Ц А   ★',210,215,12,neon);
}


export function taxi(c,t,ride,wrong=false,step="car"){
  const {r,txt,disk,glow}=brush(c);skyline(c,t,ride?t*56:0);
  r('#889db5',0,128,420,114);r('#30394d',0,155,420,68);
  for(let n=0;n<22;n++)r(snow,(n*24+528-t*(ride?146:0)%528)%528-60,196,14,2);
  for(let i=0;i<(ride?1:3);i++){
    const x=ride?210:72+i*138,y=ride?168:170;
    r(ink,x-56,y-21,112,37);r(snow,x-54,y-19,108,30);r(snow,x-37,y-40,74,24);
    r(gold,x-52,y-8,104,6);r(ink,x-32,y-36,64,16);r('#546e90',x-30,y-34,60,12);
    r(gold,x-11,y-47,22,7);r(ink,x,y-37,3,16);
    for(const dx of [-35,35]){disk(x+dx,y+12,10,ink);disk(x+dx,y+12,5,'#8e98ab');}
    r(cream,x+48,y-15,5,7);glow(x+53,y-11,20);
    if(!ride){r(cream,x-40,y+26,80,18);txt(carNos[i],x,y+39,12,ink);}
  }
  if(ride){
    r('#141c2c',133,175,155,65);
    c.save();c.scale(2,2);evening(c,84,110,0,1);evening(c,126,110,0,-1,true);drawPaperLionSprite(c,105,109,t*60);c.restore();
    r('#3a2036',115,222,191,18);
  }else{
    winterNikita(c,wrong?126:12,145,1,1);
    r(ink,86,56,248,50);r(gold,86,56,248,2);
    txt(step==='car'?'ВАША МАШИНА':step==='unlock'?'РАЗБЛОКИРОВАТЬ':'ПОИСК АДРЕСА',210,72,10,gold);
    txt(step==='car'?carNos[1]:step==='unlock'?'1  8  1  2':'ДОМОЙ',210,96,19,cream);
  }
  snowing(c,t);
}
