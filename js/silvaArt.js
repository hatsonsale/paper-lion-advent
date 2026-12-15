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

// White-tipped tail, brindle cheeks, black saddle, uneven ears and long white blaze.
export function corgi(c,x,y,t,dir=1,pose='idle',size=1){
  const {r}=brush(c),running=pose==='run',sit=pose==='sit'||pose==='judge',sniff=pose==='sniff';
  const phase=Math.floor(t/5)%4, lift=running&&phase%2?1:0;
  c.save();c.translate(Math.round(x),Math.round(y));c.scale(dir*size,size);
  r('#101a3640',-14,0,29,2);c.translate(0,-lift);
  const wag=Math.sin(t/(running?3:7));
  for(let i=0;i<11;i++)r(i>6?white:coal,-10-i,-7+Math.sin(i/3)*2-i*(.38+.35*wag)+(sit?4:0),4,4);
  for(const [j,l] of [-9,-6,5,8].entries()){
    const k=running?Math.round(Math.sin(phase*Math.PI/2+j*2)*2):0;
    r(j%2?rust:'#633e32',l+k,-6,3,5);
    r(j%2?white:'#c9b8a8',l+k,-2-Math.max(0,k),4,3);
  }
  r(coal,-12,-11,22,8);r('#14141e',-10,-13,19,7);
  r('#44363a',-10,-12,8,1);r('#875339',-9,-5,5,1);
  r(white,1,-11,10,7);r('#dbc9ac',2,-5,7,2);
  r('#4c584a',4,-12,6,2);r(gold,8,-10,2,2);
  if(sit){r(coal,-12,-7,10,7);r(white,-9,-1,6,2);}
  c.translate(0,sniff?6+Math.round(wag):sit?-1:0);
  r(coal,4,-21,12,11);r('#15151d',2,-19,5,7);
  for(let i=0;i<6;i++){
    r(coal,1+i*.5,-26+i,i+1,1);
    r('#31282e',15-i*.7,-24+i,i+1,1);
  }
  r('#83564b',3,-23,1,3);r('#825246',4,-22,2,3);
  r(rust,4,-15,4,4);r('#c08457',5,-14,2,1);r('#784933',14,-15,2,3);
  r(white,10,-21,2,6);r(white,9,-18,4,6);r(white,8,-14,10,5);
  r('#eee5d3',12,-13,7,3);r('#12121c',17,-14,3,3);
  r('#90705a',7,-18,2,1);r('#92725c',13,-18,2,1);
  for(const ex of [7,13]){
    r('#080913',ex,-17,2,2);
    r(white,ex+(pose==='judge'?0:1),-17,1,1);
  }
  if(pose==='judge'){r('#a88b7d',6,-18,4,1);r('#a88b7d',13,-18,3,1);}
  if(running||pose==='happy')r('#ed8084',14,-10,3,3);
  c.restore();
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
  for(const [x,y,done] of [[63,43,p.film===3],[336,44,p.music===3],[200,60,p.music===3&&p.film===3]]){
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
  c.save();c.translate(201,172);c.scale(2,2);
  // Tail and chest
  for(let i=0;i<26;i++){
    const y=-14-Math.sin(i/8)*7+i*.24+Math.sin(t/(happy?4:9))*i*.23;
    r(i<18?'#24212a':'#f6ead7',-21-i,y,6,9);
  }
  for(let j=0;j<25;j++){
    const w=17+Math.floor(Math.sin(j/9)*5);
    r('#1a1923',-w,-24+j,w*2,1);
    const chest=7+Math.round(Math.cos(j/5)*2);
    r('#e2d7c5',-chest,-24+j,chest*2+2,1);
    r(white,-chest+2,-24+j,chest*2-2,1);
  }
  for(const s of [-1,1]){
    r('#aa6841',s*16-4,-10,8,7);r(white,s*16-5,-5,10,7);r('#cebba3',s*16-5,1,10,2);
    for(let k=0;k<2;k++)r('#b7a99a',s*16-2+4*k,-1,1,2);
  }
  r('#36635d',-16,-19,32,4);disc(0,-14,4,gold);text('С',0,-12,6,ink);
  c.translate(0,happy?Math.round(Math.sin(t/6)*2):0);
  // One high ear, one tilted outward
  for(let j=0;j<25;j++){
    r(ink,-31+Math.floor(j/5),-70+j,3+j,1);
    r(ink,23-j*.74,-65+j,3+j*.8,1);
    if(j>4){
      r('#6c493f',-29+Math.floor(j/5),-70+j,j*.62-2,1);
      r('#805444',25-j*.64,-65+j,j*.55-1,1);
    }
  }
  for(let j=0;j<37;j++){
    const w=Math.min(25,11+Math.floor(j*1.65),13+Math.floor((37-j)*1.12));
    r(ink,-w,-56+j,w*2,1);
    r('#292631',-w+1,-56+j,Math.max(1,w-4),1);
    if(j>19){
      const width=Math.min(w,Math.round((j-18)*1.45));
      r('#82563e',-w+1,-56+j,width,1);r('#98654a',w-width,-56+j,width,1);
    }
    const mask=Math.max(2,Math.round(6-j*.29),j-16);
    r('#f2e7d2',-mask+2,-56+j,mask*2,1);
  }
  for(let j=0;j<26;j++)r('#ba8b64',-20+j*17%11,-34+j*7%8,2,1);
  for(const x of [-12,13]){
    disc(x,-40,6,'#342628');
    disc(x,-40,5,'#e6dbcd');disc(x+(happy?0:1),-40,4,'#644028');
    disc(x+(happy?0:1),-40,3,'#15141c');r(snow,x+1,-43,2,2);
    if(!happy)r(ink,x-6,-46,13,4);
    if(t%240>232)r('#302729',x-6,-45,13,10);
    r('#997156',x-4,-49+(x<0&&!happy?-2:0),7,1);
  }
  disc(-4,-26,9,white);disc(9,-26,9,white);
  r('#d4c6b3',-3,-20,11,2);r('#473134',2,-28,1,7);r('#473134',-4,-22,13,1);
  if(happy){r('#8f374a',-1,-21,8,6);r('#f89698',0,-20,6,6);}
  r('#161522',-4,-34,14,6);r('#18171e',-2,-28,10,2);r('#4f4a54',-2,-33,6,1);
  c.restore();
  if(score!==undefined)text('ВНЕ ВРЕМЕНИ    /    '+score+' ИЗ 9',200,191,9,gold);
}
