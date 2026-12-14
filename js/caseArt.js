import {drawAnyaSprite,drawNikitaSprite,drawPaperLionSprite,drawPineTree,drawStringLights,drawGrandChristmasTree,drawSnowBench,drawChristmasMarket,drawPigeonPuddle,drawIceRink} from './sprites.js?v=57';

const ink='#181a30',wine='#9d3e40',gold='#ffd37d',cream='#ffefcb',snow='#ebf5ff',oak='#955439',green='#266354';
function paint(c){
  function r(color,x,y,w,h){c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),w,h);}
  function halo(x,y,size,color='#ffb84699'){
    const g=c.createRadialGradient(x,y,0,x,y,size);
    g.addColorStop(0,color);g.addColorStop(1,'transparent');r(g,x-size,y-size,size*2,size*2);
  }
  function text(str,x,y,size=9,color=cream){
    c.fillStyle=color;c.textAlign='center';c.font='bold '+size+'px monospace';c.fillText(str,x,y);
  }
  return {r,halo,text};
}

export function detective(c,x,y,frame=0,dir=1){
  const {r}=paint(c);
  c.save();c.translate(Math.round(x),Math.round(y));
  drawAnyaSprite(c,0,0,frame,dir);
  const bob=frame%2;
  c.translate(0,-bob);
  r('#633b29',-6,-10,12,10);r('#cc985d',-5,-10,10,9);
  r('#f4c38b',-4,-10,3,8);r('#6d422e',-5,-5,10,2);r(gold,-1,-5,2,2);
  r(wine,-4,-11,8,2);r(wine,1,-10,2,4);
  r('#a3734c',-6,-27,12,6);r('#d6a86e',-5,-28,10,5);
  r('#432631',-6,-24,12,2);r('#9d6b46',-9,-22,18,3);
  r('#ffda92',-8,-22,16,1);
  const mx=dir*8;
  r(ink,mx-1,-9,2,5);r(ink,mx-3,-14,7,6);r('#a1d9e2',mx-2,-13,5,4);r(snow,mx-1,-13,2,1);
  c.restore();
}
export function cap(c,x,y,medal=false){
  const {r}=paint(c);
  r('#633521',x-4,y-15,8,5);r('#cf9d60',x-3,y-16,6,5);
  r('#6c312b',x-4,y-13,8,2);r('#dba86c',x-6,y-11,12,2);
  if(medal){r(wine,x-2,y-3,5,2);r(gold,x-1,y-2,3,3);}
}
function lion(c,x,y,t){
  drawPaperLionSprite(c,x,y,t);cap(c,Math.round(x),Math.round(y));
}
export function clue(c,id,x,y){
  const {r}=paint(c);
  c.save();c.translate(x,y);
  if(id===0){
    for(let i=0;i<4;i++){
      const dx=i*6-10,dy=(i%2)*5-3;
      r('#607089',dx,dy,4,3);
      for(let j=0;j<3;j++)r('#536181',dx+j*2-1,dy-2,1,1);
    }
  }else if(id===1){
    for(let i=0;i<13;i++)r('#bb3249',i-6,Math.sin(i/2)*2,1,3);
    r('#e49b52',-2,-1,2,4);
  }else if(id===2){
    r('#909bb4',-4,-6,10,14);r('#fff5d8',-5,-7,10,14);
    for(let j=0;j<4;j++)r('#806954',-4,j*3-5,j===2?4:7,1);
  }else if(id===3){
    for(let j=0;j<6;j++){
      r('#d89522',j-2,j-3,4,2);r('#ffdc58',-j-1,j-3,3,2);
    }
    r('#9d5a31',-2,-6,3,4);r('#ffd763',-1,-1,2,6);
  }else{
    for(let j=0;j<10;j++)r(j<6?'#de8e31':'#ffce65',j-5,j-6,1,10-j);
    r('#fff4bb',-4,2,7,1);
  }
  c.restore();
}
export const places=[[91,155],[239,78],[318,165],[50,104],[203,132]];
function winter(c,t,shift=0){
  const {r,halo}=paint(c);
  const sky=c.createLinearGradient(0,0,0,120);sky.addColorStop(0,'#101931');sky.addColorStop(1,'#68678a');
  r(sky,0,0,384,200);halo(303,31,34,'#fdf1ae55');
  for(let i=-12;i<=12;i++){
    const w=Math.round(Math.sqrt(144-i*i));r(cream,303-w,31+i,2*w,1);
  }
  for(let j=0;j<68;j++)r('#ccd9f8',(j*43)%384,(j*31)%79,1,1);
  for(let i=0;i<22;i++){
    const x=(i*20+440-shift*.18%440)%440-22,y=62+(i*17)%28;
    r('#263552',x,y,19,53);r('#d8e6ff',x,y,19,2);
    for(let k=0;k<12;k++)if((i+k)%3)r(k%4?'#ebaf69':'#7187b7',x+3+k%3*5,y+5+Math.floor(k/3)*6,3,3);
  }
  r('#b7c8e3',0,108,384,92);
  for(let i=0;i<42;i++)r('#deebf8',(i*57+450-shift%450)%450-32,109+(i*39)%91,27,2);
  for(let i=0;i<105;i++)r(snow,(i*71+t*.19)%384,(i*43+t*.41)%200,1,1);
}
export function square(c,t,found,cursor,hint,photo){
  winter(c,t);
  const {r,halo,text}=paint(c);
  for(const x of [6,79,128,259,372])drawPineTree(c,x,111,1.3+x%3*.45);
  drawPineTree(c,192,118,3.8);
  drawChristmasMarket(c,324,97,0);
  r('#441f2c',299,93,50,16);text('ЗАКРЫТО',324,104);
  drawSnowBench(c,41,108);drawSnowBench(c,287,145);
  drawIceRink(c,120,112,t);drawPigeonPuddle(c,253,172,t);
  for(const x of [19,234,356]){
    r(ink,x,64,3,71);r(ink,x-6,53,15,19);r(gold,x-4,55,11,14);r(snow,x-7,50,17,4);halo(x,62,29);
  }
  for(let i=0;i<32;i++){
    r('#8395b8',153+i*3,135+i*2,4,2);r('#8395b8',166+i*3,135+i*2,4,2);
  }
  for(const x of [14,107,279,364]){
    r('#796657',x,124,3,20);r(ink,x,125,24,5);
    for(let j=0;j<4;j++)r(gold,x+j*6,125,3,5);
  }
  for(let i=0;i<32;i++)r('#8396af',i*89%381,118+i*31%79,3,1);
  places.forEach(([x,y],i)=>{
    clue(c,i,x,y);
    if(found.includes(i)){r(wine,x+6,y-14,11,11);text(i+1,x+11,y-6,8);}
    if(hint===i){halo(x,y,25);c.strokeStyle=gold;c.beginPath();c.arc(x,y,17+Math.sin(t/8)*2,0,7);c.stroke();}
  });
  const [x,y]=cursor;
  c.save();c.beginPath();c.arc(x,y,25,0,7);c.clip();
  c.drawImage(c.canvas,x-13,y-13,26,26,x-26,y-26,52,52);c.restore();
  c.strokeStyle=ink;c.lineWidth=5;c.beginPath();c.moveTo(x+17,y+17);c.lineTo(x+35,y+35);c.stroke();
  c.beginPath();c.arc(x,y,25,0,7);c.stroke();c.strokeStyle=gold;c.lineWidth=2;c.stroke();
  if(photo>0)r('rgba(255,255,255,'+photo+')',0,0,384,200);
}

export const desks=[[58,125],[189,107],[321,123],[275,58]];
export function office(c,t,player,checked){
  const {r,halo,text}=paint(c);
  r('#2c4545',0,0,384,200);
  for(let i=0;i<384;i+=10)r('#294040',i,0,2,87);
  for(let j=0;j<13;j++){
    r(j%2?'#734433':'#704238',0,79+j*10,384,9);
    for(let i=0;i<9;i++)r('#4b2e2f',i*54+j%2*22,79+j*10,1,9);
  }
  r('#412538',93,112,197,75);r('#b77a51',96,115,191,69);r('#762e39',98,117,187,65);
  for(let j=0;j<18;j++)for(const y of [122,178])r('#cc8b58',104+j*10,y,3,2);
  for(const x of [12,133]){
    r('#1a233b',x,8,85,59);r('#536591',x+3,11,79,50);
    for(let i=0;i<48;i++)r(snow,x+4+(i*11+t*.22)%75,13+(i*37+t*.41)%46,1,2);
    for(let i=0;i<6;i++)r('#18253bc4',x,12+i*7,85,3);
    r(ink,x+41,9,3,56);r('#b88659',x-3,63,91,4);
  }
  for(const x of [103,335]){
    r('#402627',x,8,34,72);
    for(let i=0;i<4;i++)for(let j=0;j<6;j++)r([wine,green,gold,'#527188'][(i+j)%4],x+3+j*5,12+i*17,4,13);
  }
  r('#331c24',235,9,86,60);r('#b0764e',239,13,78,52);
  for(let i=0;i<6;i++){r(cream,244+i%3*24,17+Math.floor(i/3)*22,16,19);r(wine,251+i%3*24,17+Math.floor(i/3)*22,2,3);}
  r(wine,249,26,52,1);r(wine,275,26,1,24);r(ink,249,45,58,14);text('УЛИКИ',278,55);
  for(const [i,[x,y]] of desks.slice(0,3).entries()){
    drawNikitaSprite(c,x,y-13,0,i===2?-1:1);
    if(i===1){r('#642c24',x-6,y-35,12,5);r(green,x-4,y-22,8,9);r(cream,x-2,y-20,4,6);}
    if(i===2){r('#283e76',x-6,y-36,12,6);r(redColor,x-6,y-23,12,3);r(gold,x-1,y-39,3,3);}
    r('#46272b',x-32,y-12,65,21);r(oak,x-34,y-15,69,6);
    r(cream,x-22,y-18,12,7);r(ink,x-20,y-16,9,1);
    r(gold,x+20,y-28,2,15);r(green,x+13,y-28,16,6);r(gold,x+14,y-22,14,1);halo(x+21,y-20,20);
    r(ink,x-29,y-4,58,12);text(['НИКИТА','БАРИСТА','КАТОК'][i],x,y+5,9,checked.includes(i)?'#8af4c7':cream);
    text(checked.includes(i)?'✓':'?',x,y-41,13,gold);
  }
  detective(c,player.x,player.y,player.frame,player.dir);
  lion(c,59,61,t);r('#53659155',22,12,76,51);
}
const redColor='#ef5b49';

export function tape(c,t,frame){
  const {r,halo,text}=paint(c);
  r('#13191e',0,0,384,200);
  for(let i=0;i<18;i++)r('#273238',0,i*12,384,1);
  halo(95,90,110,'#72bfb225');
  for(const x of [115,269]){
    for(let d=0;d<6;d++){
      c.strokeStyle=['#12191d','#8b8b76','#455056','#253035','#090e15','#a59876'][d];
      c.lineWidth=[6,3,13,2,35,3][d];c.beginPath();c.arc(x,78,[69,66,57,51,32,14][d],0,7);c.stroke();
    }
    for(let i=0;i<3;i++){
      c.save();c.translate(x,78);c.rotate(i*2.094+t/57);
      r('#6c7774',-6,13,12,45);r('#bec0a3',-6,13,2,45);c.restore();
    }
    r(cream,x-3,75,6,6);
  }
  r('#141c20',0,146,384,54);
  if(frame===1){
    c.save();c.translate(192,75);c.rotate(-.07);
    r('#352418',-61,-17,124,39);r('#d8bf8c',-62,-19,124,39);
    text('ДЕЛО   № 1412',0,-2,13,'#422a23');text('14 ДЕКАБРЯ  /  МОСКВА',0,11,8,'#863d30');
    c.restore();
  }
  for(let j=0;j<110;j++){
    const v=1+Math.abs(Math.sin(j*.68+t*.18)*Math.cos(j*.16+t*.022))*11;
    r('#76caba',24+j*2,171-v,1,2*v);
  }
  r('#db5747',262,161,6,6);text('REC   02:17',314,168,11);text('ЗАПИСЬ  0'+frame,310,184,9,gold);
}
export function archive(c,t){
  winter(c,t);const {r,halo,text}=paint(c);
  r('#191b26',0,149,384,51);
  for(let i=0;i<5;i++)drawPineTree(c,60+i*66,130,1.8);
  r(ink,114,44,156,109);r('#5e4140',120,46,144,99);
  for(let i=0;i<10;i++)r('#2e4a4b',112+i*7,47-i*4,160-i*14,4);
  for(const x of [130,225]){r(gold,x,70,26,47);r(ink,x+12,70,3,47);halo(x+13,94,34);}
  r(ink,171,90,42,55);r(gold,175,94,34,51);
  detective(c,191,146);lion(c,211,148,t);
  text('МОСКВА    ·    14 ДЕКАБРЯ    ·    07:43',192,173,10,gold);
  text('ЧАСТНОЕ СЫСКНОЕ БЮРО',192,189,9);
}

export function running(c,t,run){
  winter(c,t,run.pos);
  const {r,halo,text}=paint(c);
  for(let i=0;i<7;i++)drawPineTree(c,(i*67+469-run.pos*.45%469)%469-27,122,1.2+i%3*.45);
  r('#7690ab',0,159,384,41);r(snow,0,157,384,4);
  for(let j=0;j<24;j++)r('#c1d9e3',(j*19+456-run.pos%456)%456-8,168+j%4*6,11,2);
  for(const ob of run.items){
    const x=ob.x-run.pos+72;
    if(x<-40||x>414||ob.taken)continue;
    if(ob.type==='coffee'){
      halo(x,120,18);r(cream,x-5,113,10,12);r(wine,x-5,117,10,4);r(ink,x-6,111,12,3);
    }else if(ob.type==='bench')drawSnowBench(c,x,151);
    else for(let j=0;j<9;j++)r(snow,x-13+j,156-j*2,26-2*j,2);
  }
  const end=run.pos>=run.goal;
  const lx=263+Math.sin(t/23)*8;
  if(end){
    for(let j=0;j<6;j++){r('#664639',278+j*9,128,6,31);r(snow,278+j*9,126,6,3);}
    r('#ab7252',275,143,58,4);
  }
  c.save();c.translate(lx,150);if(end)c.rotate(-.56);
  r(wine,-15,-4,30,4);r(ink,-14,3,30,2);r(ink,12,-2,2,6);r(ink,-11,-2,2,6);
  lion(c,0,-6,t);c.restore();
  detective(c,end?226:72,154-run.jump,end?0:Math.floor(t/6)%4);
  if(run.slow>0)text('ОЙ!',72,121,10,wine);
  r(ink,16,14,352,12);r(gold,19,17,Math.round(346*Math.min(1,run.pos/run.goal)),6);
  const shout=end?'НЕНАВИЖУ ЭТОТ ЗАБОР.':['Я ХОТЕЛ КАК ЛУЧШЕ!','САНКИ Я БЫ ВЕРНУЛ!','ЭТО НИКИТА ПРИДУМАЛ!'][Math.min(2,Math.floor(run.pos/run.goal*3))];
  r(ink,179,73,177,20);text(shout,268,86,10);
}

export function finale(c,t,verdict,progress){
  const {r,halo,text}=paint(c);
  winter(c,t);
  r('#10142b',0,0,384,132);
  for(let i=0;i<104;i++)r(i%5?cream:gold,(i*71)%384,6+i*31%117,1,1);
  for(let i=0;i<96;i++){
    const h=21+Math.sin(i/13+t/87)*9+Math.cos(i/6)*3;
    r('#67edc92b',i*4,h,4,19);r('#7cffea20',i*4,h-6,4,14);
  }
  for(const x of [0,96,288,384]){
    c.beginPath();c.moveTo(192,-12);c.quadraticCurveTo(x,18,x,134);c.lineWidth=5;c.strokeStyle='#363e58';c.stroke();
  }
  for(let x=0;x<384;x+=64)drawStringLights(c,x,24,x+64,24,t+x);
  for(const x of [27,355])drawGrandChristmasTree(c,x,149,t);
  r('#392736',0,150,384,50);r('#a77552',0,145,384,6);
  for(let i=0;i<35;i++)r('#664536',i*11,151,1,50);
  for(const x of [99,288]){r(wine,x,121,15,23);r(cream,x-2,119,19,4);r(gold,x+6,121,3,23);}
  halo(191,115,91,'#ffc25e88');
  detective(c,154,143);drawNikitaSprite(c,229,143,0,-1);
  for(const x of [216,235]){r(cream,x,133,6,8);r(wine,x,135,6,3);}
  const x=verdict===0?162:verdict===1?184+Math.sin(t/30)*29:192;
  lion(c,x,143,t);
  if(verdict===0){r(wine,158,130,9,3);text('♥',165,111,14,'#ff87a2');}
  if(verdict===1){
    for(let i=0;i<18;i++)r(oak,x+4+i*.65,127+i,2,2);
    r(gold,x+12,141,10,5);r(snow,x+23,142,8,4);
  }
  if(verdict===2&&progress>0){
    r('#98533e',171,115,42,5);r('#b67f54',171,143,42,4);
    for(let j=0;j<6;j++)r('#d19b63',171+j*8,117,2,28);
    text(String(progress),192,107,14,gold);
  }
  if(verdict===3){cap(c,x,143,true);halo(x,141,14);text('♥',192,113,14,'#f8aa93');}
  for(let i=0;i<32;i++){
    const a=2*Math.PI*i/32;
    const x=192+145*Math.cos(a),y=75+39*Math.sin(a);
    r(i%2?gold:cream,x,y,2,2);
    halo(x,y,5+Math.sin(t/20+i),'#f6c15077');
  }
  text('С ТОБОЙ ДАЖЕ ОБЫЧНЫЙ ДЕКАБРЬ',192,69,11,gold);
  text('СТАНОВИТСЯ ПРИКЛЮЧЕНИЕМ',192,84,11,cream);
  text('ОБСЕРВАТОРИЯ    •    ВТОРОЙ ЭТАЖ',192,181,9);
}

// A fixed camera in the interview room. The only other observer sits behind glass.
export function interview(c,t,i){
  const {r,halo,text}=paint(c);
  r('#142327',0,0,384,200);
  for(let n=0;n<11;n++)r('#172b2e',0,n*14,384,12);
  r('#080f19',17,32,104,75);r('#253941',21,36,96,67);
  for(let j=0;j<20;j++)r('#425459',22+j*5,37,1,65);
  c.save();c.translate(70,99);c.scale(2.5,2.5);lion(c,0,0,t);c.restore();
  r('#37526077',21,36,96,67);r('#152329',18,103,103,4);
  text('ЗВУК ВЫКЛ.',69,119,9,'#b3c9c4');
  r('#111b22',289,38,61,64);r('#b7b1a2',292,41,55,58);
  for(let k=0;k<8;k++)r('#676e65',298,48+k*6,k%2?34:42,2);
  r(wine,308,40,18,4);
  halo(191,83,100,'#e1b45c80');
  c.save();c.translate(192,147);c.scale(4,4);
  drawNikitaSprite(c,0,0,0,i===0?1:-1);c.restore();
  if(i===1){
    r('#50322c',169,62,46,16);r('#653932',165,71,10,49);r('#653932',208,71,11,45);
    r('#f2cfb8',183,94,18,6);r('#aa554d',187,96,11,2);r(green,176,112,32,35);
    r(cream,183,120,18,8);r('#e6ad58',170,94,3,7);
    r('#a6603c',175,65,21,6);
  }else if(i===2){
    r('#283863',167,55,50,21);r('#435884',164,70,56,9);r(gold,185,59,12,8);
    r('#675951',173,98,38,11);r('#574843',181,93,22,4);
    r('#263754',170,107,44,40);r(wine,165,106,54,10);r(gold,181,110,4,5);
  }
  if(Math.floor(t)%197<6)r('#efc7ab',179,86,26,4);
  r('#281f21',0,141,384,59);
  for(let j=0;j<6;j++)r('#402f2b',0,142+10*j,384,9);
  r('#0c161b',151,147,82,39);r('#62625c',156,149,72,29);
  for(const x of [173,211]){
    r(ink,x-11,152,22,22);r('#9f9e89',x-8,155,16,16);r(ink,x-3,160,6,6);
    r(ink,x+Math.cos(t/30)*6,162+Math.sin(t/30)*6,2,2);
  }
  r('#963431',215,180,11,4);r(cream,88,133,18,25);r(wine,87,144,20,7);
  r('#c2b183',266,146,69,33);r(cream,271,141,53,34);
  for(let j=0;j<4;j++)r('#564941',278,145+j*6,39,2);
  r(ink,190,0,4,18);r('#0e191d',162,15,60,14);r('#0a1519',151,25,82,10);r(gold,156,35,72,3);halo(192,45,46);
  for(let j=0;j<200;j+=3)r('#08131a20',0,j,384,1);
  if(t%60<44)r('#ff664e',14,14,5,5);
  text('REC  /  0'+(i+1),57,20,9);text('07:5'+(2+i)+'   CAM 02',325,20,9);
}
