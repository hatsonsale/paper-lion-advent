import {drawAnyaSprite,drawNikitaSprite,drawPaperLionSprite,drawPineTree,drawSnowBench,drawStringLights} from './sprites.js?v=57';

const ink='#151629',coal='#23212b',white='#fff4d8',gold='#ffd07b',rust='#a56340',snow='#e2f1ff',pink='#ed466e',mint='#6ee6cc';
function brush(c){
  function r(color,x,y,w,h){ c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),w,h); }
  function text(s,x,y,size=9,color=white){c.textAlign='center';c.font='bold '+size+'px monospace';c.fillStyle=color;c.fillText(s,x,y);}
  function halo(x,y,size,color='#ffb85084'){
    const g=c.createRadialGradient(x,y,0,x,y,size);g.addColorStop(0,color);g.addColorStop(1,'transparent');
    r(g,x-size,y-size,size*2,size*2);
  }
  function disc(x,y,radius,color){
    for(let i=-radius;i<=radius;i++){
      const n=Math.floor(Math.sqrt(radius**2-i**2));r(color,x-n,y+i,n*2+1,1);
    }
  }
  return {r,text,halo,disc};
}

const portraits=new Image();
portraits.src=new URL('../assets/silva-portraits.png',import.meta.url).href;

// Assemble the moving body at integer pixel coordinates before scaling to the map.
const sprite=document.createElement('canvas');
sprite.width=108;sprite.height=66;
const pixels=sprite.getContext('2d');
export function corgi(c,x,y,t,dir=1,pose='idle',size=1){
  pixels.clearRect(0,0,108,66);
  paintDog(pixels,t,pose);
  c.save();
  c.imageSmoothingEnabled=false;
  c.translate(Math.round(x),Math.round(y));c.scale(dir,1);
  c.drawImage(sprite,-Math.round(26*size),-Math.round(30*size),Math.round(54*size),Math.round(33*size));
  c.restore();
}
function paintDog(c,t,pose){
  const {r}=brush(c), run=pose==='run', sit=['sit','judge'].includes(pose), sniff=pose==='sniff';
  const phase=t*.29,step=Math.sin(phase),wag=Math.sin(t*(run ? .24 : .12));
  const fur='#16151a',edge='#383336',bib='#fffbee',shade='#d2ccbf',brindle='#7e6857';
  c.save();c.translate(52,60);
  r('#17162b44',-31,0,66,4);
  c.translate(0,run?-Math.round(Math.abs(step)*3):0);
  // A soft low tail with a white brush.
  for(let i=0;i<24;i++){
    const a=i/23,yy=-16+Math.sin(a*2.7)*6+a*(sit?9:wag*7);
    const thick=5+Math.round(Math.sin(a*3.1)*5)-Math.max(0,i-20);
    r(i<16?fur:bib,-19-i,yy-thick/2,4,thick);
    if(i>15)r(shade,-19-i,yy+thick/2-2,3,2);
  }
  for(const [j,l] of [-18,12,-13,17].entries()){
    const far=j<2,dx=run?Math.round(step*(j===0||j===3?6:-6)):0;
    const dy=run?Math.round(Math.max(0,Math.cos(phase)*(j%2?1:-1))*4):0;
    r(far?'#453932':brindle,l+dx,-13,6,9);
    r(far?'#b8b3ab':bib,l+dx,-7-dy,6,8);r(far?'#b8b3ab':bib,l+dx,-2-dy,9,3);
  }
  for(let j=0;j<21;j++){
    const w=Math.min(25,17+j*2,16+(20-j)*2);
    r(fur,-w,-26+j,w*2,1);
    if(j<5)r(edge,-w+1,-26+j,24-j*4,1);
    if(j>15)r(shade,-6,-26+j,19,1);
  }
  if(sit){r(fur,-22,-12,16,12);r(brindle,-16,-6,9,4);r(bib,-12,-3,10,4);}
  for(let j=0;j<25;j++){
    const w=Math.max(2,Math.min(10,6+Math.round(Math.sin(j*.19)*4)));
    r(shade,16-w,-30+j,w+9,1);
    r(bib,19-w,-30+j,w+5,1);
  }
  r('#46463e',9,-22,16,2);r('#908876',21,-20,2,4);r('#bcc1be',20,-17,4,4);
  c.save();c.translate(16,-26);
  if(sniff)c.rotate(.73+Math.sin(t*.21)*.045);
  else if(pose==='judge')c.rotate(-.16);
  else if(run)c.rotate(.07*step);
  for(let j=0;j<16;j++){
    r(fur,12-j*.41,-26+j,3+j*.52,1);
    r(edge,-11+j*.25,-28+j,4+j*.7,1);
    r(fur,-10+j*.25,-27+j,3+j*.66,1);
    if(j>4)r('#554337',-8+j*.3,-26+j,j*.32,1);
  }
  for(let j=0;j<21;j++){
    const w=Math.min(13,6+j,7+20-j);
    r(fur,5-w,-19+j,2*w,1);
    if(j>=11)r(brindle,0,-19+j,16,1);
    if(j<8)r(bib,8+j*.85,-19+j,6-j*.3,1);
  }
  for(let i=0;i<18;i++)r(i%2?'#ab9a80':'#57483f',i*7%12,-7+i*11%8,2,1);
  // One visible eye in profile. The blaze follows the bridge to a broad black nose.
  r('#836955',7,-15,6,2);r('#39291f',8,-12,6,5);
  r('#110e13',9,-12,5,4);r(bib,12,-12,2,2);
  for(let j=0;j<12;j++){
    const start=15-Math.floor(j*.62),len=Math.min(31,18+j*2)-start;
    r(j>8?shade:bib,start,-12+j,len,1);
  }
  r(fur,26,-8,7,5);r('#464248',26,-8,4,1);r(fur,28,-4,4,2);
  r('#33252a',14,-2,13,1);r('#33252a',25,-3,4,1);
  if(run||pose==='happy'){
    r('#583338',13,-2,13,4);r('#ed8993',20,0,7,6);r('#f1a3ac',22,5,4,2);
  }
  c.restore();c.restore();
}
export function storefront(c,x,y){
  const {r,text,disc,halo}=brush(c);
  c.save();c.translate(x,y);
  r('#94aaca',-43,0,89,6);r(ink,-38,-53,76,54);r('#563047',-36,-50,72,48);
  r(snow,-41,-55,82,5);r(ink,-41,-49,82,14);
  text('ВНЕ ВРЕМЕНИ',0,-39,9,'#ffb2b4');
  r(mint,-36,-35,72,1);
  for(let i=-4;i<=4;i++)r(i%2?pink:'#ffedca',i*9-4,-32,9,5);
  r(gold,-31,-26,34,19);r(ink,10,-26,21,26);r('#99604f',12,-24,17,24);
  r(gold,14,-22,13,13);r(white,25,-7,2,2);
  disc(-18,-16,8,ink);disc(-18,-16,3,pink);
  for(let j=0;j<4;j++)r([mint,ink,pink,rust][j],-8+j*2,-17-j,2,10+j);
  halo(19,-8,24);c.restore();
}

function skyline(c,t,shift){
  const {r,disc,halo}=brush(c);
  const sky=c.createLinearGradient(0,0,0,104);sky.addColorStop(0,'#1c234b');sky.addColorStop(1,'#da8080');
  r(sky,0,0,400,200);disc(295,36,16,'#ffeaca');halo(295,36,41);
  for(let i=0;i<65;i++)r('#eff6fc',i*61%400,i*17%64,1,1);
  for(let i=0;i<26;i++){
    const x=(i*17+442-shift*.18%442)%442-19,y=51+(i*19)%28;
    r('#32315a',x,y,17,58);r(snow,x,y,17,2);
    for(let j=0;j<13;j++)if((i+j)%3)r(gold,x+2+j%3*5,y+5+Math.floor(j/3)*6,2,3);
  }
}
export const trails=[{x:310,y:173},{x:665,y:118},{x:1020,y:169}];
export const scents=['Шарф','Варежка','Кассета'];
function lanes(i){return i%2?[118,145,174]:[173,119,146];}
export function street(c,t,p){
  const {r,halo,text}=brush(c), cam=Math.max(0,Math.min(990,p.x-112));
  skyline(c,t,cam);
  r('#bdcde6',0,98,400,102);
  for(let i=0;i<12;i++){
    const x=(i*44+528-cam*.58%528)%528-60;
    if(i%3)drawPineTree(c,Math.round(x),99,1.3+i%3*.45);
    else {
      r(ink,x,47,3,55);r(ink,x-6,32,15,19);r(gold,x-4,35,11,13);r(snow,x-7,30,17,4);halo(x,42,30);
    }
  }
  drawStringLights(c,0,16,128,24,t);drawStringLights(c,128,24,275,14,t);
  c.save();c.translate(-Math.round(cam),0);
  for(let j=0;j<200;j++)r(j%3?'#dce8f8':'#a0b7d5',j*113%1380,102+j*41%96,11+j%7,2);
  for(let j=0;j<3;j++){
    const x=j*355+170;
    if(j===0)drawSnowBench(c,x,98);
    if(j===1){
      r(ink,x-37,48,75,49);r('#ae4846',x-34,52,69,42);r(creamColor,x-31,60,62,20);
      for(let k=0;k<8;k++)r(k%2?greenColor:pink,x-36+k*9,45,9,12);
      text('ПЕКАРНЯ',x,74,9,ink);
    }
    if(j===2){
      r(ink,x-69,37,138,58);r('#31665e',x-66,40,132,51);r(snow,x-69,34,138,5);
      for(let k=0;k<7;k++)r(gold,x-60+k*18,53,14,24);
      r(gold,x-63,82,126,2);text('15',x+51,49,9);
    }
  }
  storefront(c,1300,99);
  drawAnyaSprite(c,1276,141,0,-1);drawPaperLionSprite(c,1256,144,t);
  for(let i=0;i<trails.length;i++){
    const end=trails[i],start=i?trails[i-1]:{x:44,y:142};
    const ys=lanes(i);
    for(let n=0;n<3;n++){
      const col=[pink,'#b16b17','#176f8d'][n];
      if(i===p.index||i<p.index&&n===0){
        for(let x=start.x+24;x<end.x-15;x+=9){
          const q=(x-start.x)/(end.x-start.x);
          const y=start.y+(ys[n]-start.y)*(.5-.5*Math.cos(q*Math.PI))+Math.sin(x*.06+t*.055)*3;
          if(x-p.x>(p.nose?420:88)&&i===p.index)continue;
          if(n===0){r(col,x,y,4,2);r(col,x+1,y-1,2,4);}
          else if(n===1) r(col,x,y,3,3);
          else {r(col,x,y,5,1);r(col,x+2,y-2,1,5);}
        }
      }
      if(i!==p.index)continue;
      const x=end.x,y=ys[n],b=Math.sin(t*.09)*2;
      if(n===0){
        if(i===0){r(pink,x-8,y-6,16,5);r(pink,x+4,y-15,5,16);r(gold,x+4,y-10,5,2);}
        if(i===1){r('#96375a',x-6,y-12,11,13);r(pink,x-5,y-12,9,10);r(pink,x-8,y-8,4,6);r(gold,x-6,y-3,11,3);}
        if(i===2){r(ink,x-11,y-12,22,14);r(pink,x-9,y-10,18,8);for(const dx of [-5,5])r(white,x+dx-2,y-8,4,4);}
        if(p.nose) {r(pink,x-3,y-24+b,7,2);r(pink,x-1,y-26+b,3,6);}
      }else if(n===1){
        r('#984631',x-10,y-7,20,7);r(gold,x-8,y-9,16,6);r('#ce7937',x-3,y-9,3,6);
      }else{r('#355071',x-8,y-8,14,8);r('#477995',x+3,y-13,6,9);r(ink,x+6,y-11,1,1);r(gold,x+9,y-10,3,2);}
    }
  }
  if(p.index===3){
    for(let x=1048;x<1264;x+=12)r(pink,x,166-(x-1048)*.12+Math.sin(x+t/12)*3,5,2);
    r(ink,1248,91,54,15);text('АНЯ',1275,102,10,white);
  }
  for(const a of p.paws){r('#8297b2',a[0],a[1],3,2);r('#8297b2',a[0],a[1]-2,1,1);}
  corgi(c,p.x,p.y,t,p.dir,p.moving?'run':p.nose?'sniff':'idle',1.45);
  c.restore();
  for(let i=0;i<52;i++)r('#ffffffaa',(i*43+t*.18)%400,(i*73+t*.28)%200,i%5?1:2,2);
}
const creamColor='#ffe6ba',greenColor='#21494b';

export function storeRoom(c,t,p){
  const {r,halo,text,disc}=brush(c);
  r('#352239',0,0,400,200);
  for(let j=0;j<11;j++)r('#542b3c',0,j*9,400,1);
  for(let j=0;j<10;j++){r(j%2?'#875142':'#79483c',0,102+j*10,400,9);
    for(let k=0;k<8;k++)r('#3d2734',k*62+j%2*30,102+j*10,1,9);}
  r('#392335',62,134,276,54);r('#d49765',66,138,268,46);r('#672a43',68,140,264,42);
  for(let i=0;i<30;i++)r('#b66656',75+i*9,143,3,3);
  for(let x of [6,276]){
    r(ink,x,9,118,92);
    for(let j=0;j<4;j++)for(let k=0;k<18;k++){
      const col=['#c95756','#4a7983','#ffc385','#82405a','#659885','#b36a4c'][(k*7+j)%6];
      r(col,x+5+k*6,14+j*21,5,17);r('#f4d0a6',x+6+k*6,17+j*21,3,3);
    }
  }
  for(let x of [140,260]){
    r(ink,x,0,2,28);r('#dda552',x-6,23,14,5);r(gold,x-10,28,22,3);halo(x,33,38);
  }
  r(ink,151,9,98,45);text('ВНЕ',200,27,15,mint);text('ВРЕМЕНИ',200,44,14,'#ff92ab');
  r('#ff799d',156,48,87,1);
  drawNikitaSprite(c,199,92,0,1);drawPaperLionSprite(c,232,95,t);
  r('#472531',156,93,88,26);r('#c47a52',151,91,98,5);text('КАССА',200,110,9);
  r('#302235',26,55,78,59);r('#ad7950',29,58,72,48);r(ink,34,61,55,41);
  for(let i=0;i<14;i++)r(i%3?'#354965':'#567f96',37,64+i*2.5,49,2);
  text('КИНО',61,85,11);disc(95,71,3,ink);
  r(ink,294,69,88,43);disc(336,82,26,'#171423');disc(336,82,21,'#30243e');disc(336,82,19,ink);disc(336,82,7,pink);
  r('#ede4c2',335+Math.cos(t/14)*4,81+Math.sin(t/14)*4,2,2);
  r(ink,301,96,72,15);text('МУЗЫКА',336,107,9);
  drawAnyaSprite(c,p.x,p.y,p.moving?Math.floor(t/6)%4:0,p.dir);
  corgi(c,p.x-p.dir*23,p.y+5,t,p.dir,p.moving?'run':'sit',.9);
  for(const [x,y,done] of [[63,43,p.film===p.filmCount],[336,44,p.music===p.musicCount],[200,60,p.music===p.musicCount&&p.film===p.filmCount]]){
    text(done?'★':'◆',x,y+Math.sin(t/12)*2,12,done?gold:mint);
  }
}

export function pairArt(c,t,items,music,playing){
  const {r,text,halo,disc}=brush(c);
  r('#241c35',0,0,400,200);
  for(let i=0;i<36;i++)r('#38243b',i*12,0,2,200);
  drawStringLights(c,0,4,395,6,t);
  r('#9a5c46',0,149,400,51);r('#633449',0,156,400,44);
  for(let i=0;i<2;i++){
    const x=i?299:101;
    c.save();c.translate(x,86);
    if(music){
      r(ink,-87,-57,174,121);r('#975344',-84,-54,168,113);r('#412943',-80,-50,160,103);
      disc(-11,1,49,ink);
      for(let j=46;j>18;j-=3){disc(-11,1,j,'#373042');disc(-11,1,j-1,ink);}
      disc(-11,1,17,i?pink:mint);
      const a=playing===i?t/10:0;
      r(white,-12+Math.cos(a)*11,Math.sin(a)*11,3,3);disc(-11,1,2,ink);
      disc(63,-37,7,gold);
      for(let j=0;j<57;j++)r('#dac8ac',61-j*.47,-36+j,4,2);
      r(ink,29,17,11,7);disc(64,39,4,playing===i?mint:rust);
      if(playing===i)halo(64,39,16,'#5fffd7c2');
    }else{
      r(ink,-90,-54,180,118);r('#a56148',-87,-51,174,109);r('#422439',-82,-46,164,99);
      for(let k=0;k<2;k++)disc(73,-28+k*20,7,'#c8945e');
      for(let k=0;k<6;k++)r('#151828',67,8+k*5,12,2);
      r(ink,-78,-42,141,92);
      c.save();c.translate(-8,0);c.beginPath();c.rect(-66,-38,133,83);c.clip();
      const id=items[i].art;
      if(id==='metro'){
        r('#356868',-68,-39,139,92);
        for(let k=0;k<9;k++){r('#628e76',-67+k*17,-36,13,85);}
        r('#712d2c',-25,-35,50,82);r(creamColor,-19,-29,38,53);
        for(let j=0;j<4;j++)r('#54332c',-14,-25+j*12,28,10);
        r(gold,-10,28,20,7);r('#e83641',-58,16,30,31);disc(-43,11,10,'#ed3847');
      }else if(id==='pipes'){
        r('#8c927d',-70,-38,140,88);
        for(let j=0;j<7;j++){
          r('#383e44',-65+j*21,-38,16,88);r('#858f8b',-61+j*21,-38,4,88);
          r('#202d39',-68+j*21,-18+j*4,22,6);
        }
        r('#432534',-25,-5,50,37);r(white,-16,-23,32,28);
        for(let j=0;j<4;j++)r(ink,-12,-18+j*4,24,1);
        for(let j=0;j<4;j++)for(let k=0;k<8;k++)r(gold,-19+k*5,10+j*5,3,3);
      }else if(id==='heart'){
        r('#c0474b',-70,-38,140,86);
        for(let j=0;j<52;j++)r('#ffa589',-64+j*2.5,3,2,Math.round(22*Math.cos(j*.8)*Math.sin(j*.06)));
        disc(0,0,17,'#ffe6c5');disc(0,0,12,'#b43748');r('#ffeed7',-4,-3,8,7);
      }else if(id==='silent'){
        r('#242335',-70,-38,140,88);
        for(let j=0;j<12;j++)r('#464752',-61+j*11,-38,7,88);
        for(let j=0;j<44;j++)r('#d7d2cb',-52+j,40-j,104-2*j,1);
        r(ink,-27,14,54,24);r(white,-21,16,42,19);
        for(let j=0;j<6;j++)r(ink,-20+j*7,17,2,18);
        for(let j=0;j<2;j++){disc(j*26-13,1,12,ink);disc(j*26-13,1,9,'#adafb7');disc(j*26-13,1,5,ink);}
      }else if(id==='space'){
        r('#253955',-70,-38,140,88);disc(15,-13,15,gold);
        for(let j=0;j<13;j++){const h=Math.cos(j*.55)*16;r('#b9e2d9',j*5-31,h-6,4,24);r('#59989f',j*5-31,h+17,4,5);}
        for(let j=0;j<8;j++)r('#193449',-66+j*18,23+j%3*3,15,28);
      }else if(id==='clock'){
        r('#492330',-68,-40,138,90);disc(0,4,36,ink);disc(0,4,32,'#d7cdb5');
        for(let i=0;i<12;i++)disc(Math.cos(i*Math.PI/6)*27,4+Math.sin(i*Math.PI/6)*27,3,'#9b2829');
        r(ink,-1,-17,3,22);r(ink,0,3,17,3);disc(0,4,4,pink);
      }else if(id==='stones'){
        r('#31223b',-68,-40,138,90);disc(0,-12,14,'#f8a542');disc(0,-12,8,gold);
        for(let i=0;i<4;i++){
          const x=i*31-56;
          r('#a6603c',x,7,21,34);r('#e59b4f',x+2,9,13,31);
          for(let j=0;j<4;j++)r(ink,x+4,15+j*5,10,2);
        }
      }else if(id==='tokyo'){
        r('#442653',-68,-40,138,90);
        for(let i=0;i<12;i++){
          const x=-67+i*12,y=-30+(i*17)%36;
          r(ink,x,y,10,80);
          for(let j=0;j<8;j++)r(i%2?mint:pink,x+2,y+5+j*7,6,3);
        }
        r('#573657',-65,6,130,3);r('#432539',1,-40,4,89);
      }else if(id==='corridor'){
        r('#6e132c',-68,-40,138,90);
        for(let i=0;i<6;i++) {
          const w=60-i*9;
          r('#c9623e',-w,-37+i*5,w*2,4);r('#df8852',-w,-37+i*5,4,80);r('#3d121f',w,-37+i*5,4,80);
        }
        disc(0,-6,9,gold);r('#30463a',-9,11,18,38);
      }else if(id==='gears'){
        r('#aca9a3',-68,-40,138,90);
        for(const [x,y,j] of [[-32,12,24],[9,-19,18],[33,19,21]]){
          for(let k=0;k<12;k++)r('#393945',x+Math.cos(k*Math.PI/6)*j-4,y+Math.sin(k*Math.PI/6)*j-4,9,9);
          disc(x,y,j,'#292931');disc(x,y,j-6,'#939396');disc(x,y,6,ink);
        }
      }else if(id==='towers'){
        r('#474653',-68,-40,138,90);
        for(let i=0;i<9;i++){
          const x=i*15-67,y=11-Math.abs(4-Math.abs(4-i))*11;
          r(ink,x,y,14,80);r('#dedbb7',x,y,3,80);
          for(let j=0;j<11;j++)r('#978f6b',x+5,y+5+j*6,7,2);
        }
      }else if(id==='wedding'){
        r('#243654',-68,-40,138,90);
        for(const x of [-14,14]){disc(x,0,21,'#b3c4db');disc(x,0,17,'#243654');}
        for(let j=0;j<12;j++)r('#769ac2',-59+j*10,24+j%2*4,2,25);
        disc(16,-22,5,'#ece8e2');
      }else if(id==='button'){
        r('#5e4964',-68,-40,138,90);disc(0,2,35,'#171423');disc(0,2,29,'#494058');disc(0,2,26,ink);
        for(const x of [-8,8])for(const y of [-6,10])disc(x,y,4,'#d99e54');
      }else if(id==='highway'){
        r('#362453',-68,-40,138,90);disc(0,-2,25,'#fe627c');
        for(let j=0;j<5;j++)r('#bb4e82',-32,1+j*5,65,2);
        for(let j=0;j<43;j++){
          r(ink,-68,j+2,139,1);r(mint,-j-6,j+2,2,1);r(pink,j+6,j+2,2,1);
          if(j%10<6)r(white,-1,j+2,2,1);
        }
      }else if(id==='nocturne'){
        r('#5b2931',-68,-40,138,90);disc(-17,4,33,ink);disc(-17,4,12,'#b63542');
        for(let k=0;k<6;k++)r('#c18e5b',24+k*3,-38,2,88);
        r(gold,20,-7,26,4);r('#edbc77',20,8,26,4);
      }else{
        r('#78adce',-70,-38,140,88);
        for(let i=0;i<14;i++)r('#bbdbea',i*10-69,Math.sin(i)*17,10,5);
        for(let i=0;i<40;i++)r('#426f91',-17+i*.4+6*Math.sin(i/9),i,2,1);
        r('#b2503b',-23,-14,22,13);r('#123b61',0,-14,22,13);
        disc(-18,-16,6,'#ffb34e');disc(17,-16,6,'#3e2d38');
      }
      for(let j=0;j<29;j++)r('#09122433',-66,j*3-38,134,1);
      c.restore();
    }
    text(i?'Б':'А',0,80,11,white);
    c.restore();
  }
  corgi(c,199,189,t,1,playing>=0?'happy':'judge',1.45);
}

// Close-up for the cutscenes: three-quarter face, large uneven ears and raised brow.
export function portrait(c,t,happy,score){
  const {r,disc,text,halo}=brush(c);
  const bg=c.createLinearGradient(0,0,0,200);
  bg.addColorStop(0,'#1b213e');bg.addColorStop(1,'#67465c');r(bg,0,0,400,200);
  halo(201,105,141,'#ffb2688f');
  for(let i=0;i<36;i++){
    const x=(i*89)%398,y=i*31%173;
    if(i%5===0){
      const size=3+Math.round(Math.sin(t/20+i));
      r(gold,x-size,y,size*2+1,1);r(gold,x,y-size,1,size*2+1);
    }else r('#ffedb9',x,y,1,1);
  }
  drawStringLights(c,1,17,118,32,t);drawStringLights(c,282,32,399,17,t+28);
  r('#452840',0,166,400,34);r('#d59363',0,166,400,4);
  for(let i=0;i<10;i++)r('#5e3740',i*44,170,3,30);
  for(const x of [18,314]){
    r('#151428',x,88,68,78);r('#995442',x+3,91,62,72);
    disc(x+34,137,24,ink);disc(x+34,137,18,'#383141');disc(x+34,137,13,ink);
    disc(x+34,137,6,'#a3857b');disc(x+34,102,9,ink);disc(x+34,102,4,'#e1ba7d');
    for(let i=0;i<5;i++)r([mint,rust,pink,gold,white][i],x+5+i*12,74+i%2*4,11,14-i%2*4);
  }
  if(portraits.naturalWidth){
    const half=portraits.naturalWidth/2;
    c.save();
    c.imageSmoothingEnabled=true;
    c.imageSmoothingQuality='high';
    c.drawImage(portraits,happy?half:0,0,half,portraits.naturalHeight,102,-1,188,188);
    c.restore();
  }else corgi(c,181,160,t,1,happy?'happy':'judge',4.2);
  r('#3a2336',0,180,400,20);
  r('#d59363',0,180,400,2);
  text('ВНЕ ВРЕМЕНИ    /    '+score,200,194,9,gold);
}
