import {drawAnyaSprite,drawPaperLionSprite} from './sprites.js?v=57';
import {houses,wands,clamp} from './magicRules.js?v=95';

export const ink='#100f24',black='#0c1021',gold='#ffd589',ivory='#fff1cd',mist='#c1d9e8',aqua='#7ff2df',rust='#c47652';
export const tau=Math.PI*2;
export function pen(c){
  function box(f,x,y,w,h){c.fillStyle=f;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));}
  function line(f,x,y,u,v,w=1){
    c.strokeStyle=f;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke();
  }
  function poly(f,...p){c.fillStyle=f;c.beginPath();for(let j=0;j<p.length;j+=2)c.lineTo(p[j],p[j+1]);c.closePath();c.fill();}
  function oval(f,x,y,w,h=w){c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,0,0,tau);c.fill();}
  function ring(f,x,y,w,h=w,n=1){c.strokeStyle=f;c.lineWidth=n;c.beginPath();c.ellipse(x,y,w,h,0,0,tau);c.stroke();}
  function glow(f,x,y,s){
    const g=c.createRadialGradient(x,y,0,x,y,s);g.addColorStop(0,f);g.addColorStop(1,f.slice(0,7)+'00');box(g,x-s,y-s,2*s,2*s);
  }
  function star(f,x,y,s){
    poly(f,x,y-s,x+s*.21,y-s*.2,x+s*.74,y,x+s*.21,y+s*.2,x,y+s,x-s*.21,y+s*.2,x-s*.74,y,x-s*.21,y-s*.2);
  }
  function text(str,x,y,size=16,f=ivory,font='Georgia,serif',align='center'){
    c.fillStyle=f;c.textAlign=align;c.font='bold '+size+'px '+font;c.fillText(str,Math.round(x),Math.round(y));
  }
  function grad(y,h,...cols){
    const g=c.createLinearGradient(0,y,0,y+h);cols.forEach((v,i)=>g.addColorStop(i/(cols.length-1),v));return g;
  }
  function at(x,y,s,fn){c.save();c.translate(x,y);c.scale(s,s);fn();c.restore();}
  return {box,line,poly,oval,ring,glow,star,text,grad,at};
}
export function sparkle(c,t,x,y,w,h,n,col=gold){
  const {star,box}=pen(c);
  for(let i=0;i<n;i++){
    const u=x+((i*37.77)%1)*w+Math.cos(i+t)*5,v=y+h-((i*19.3+t*(4+i%6))%h);
    if(i%4)box(col,u,v,1.5,1.5);else star(col,u,v,2.4+Math.cos(t*2+i)*1.6);
  }
}
export function snow(c,t,offset=0){
  const {box}=pen(c);
  for(let i=0;i<126;i++){
    const s=i%5?1:2;
    box(s===1?'#e7f9ff86':'#fff6eecc',((i*121+6000-offset%660+t*s*8)%670)-15+Math.sin(i+t)*7,(i*53+t*(9+7*s))%367,s,s);
  }
}
export function owl(c,x,y,k,t,fly=false){
  const {at,poly,box,oval,line}=pen(c);
  at(x,y,k,()=>{
    const wing=fly?Math.sin(t*7)*12:0;
    oval('#906353',0,0,11,14);oval('#eecb92',0,3,7,10);
    for(const a of [-1,1]){
      if(fly){
        poly('#a36b4e',a*6,-5,a*19,wing-8,a*34,wing-6,a*27,wing-1,a*31,wing+1,a*19,wing+6,a*7,6);
        for(let j=0;j<4;j++)line('#ffce8b',a*(11+j*3),wing*.6,a*(19+j*3),wing+4-j*2,1.5);
      }else oval('#704151',a*9,2,4,10);
      poly('#553143',0,-13,a*10,-19,a*9,-9);
      oval('#704151',a*5,-8,7);oval('#f5d2a0',a*5,-8,6);
      if(t%4<.16)box(ink,a*5-3,-8,6,1);
      else{oval(ink,a*5,-8,3);box(ivory,a*5,-10,1.5,1.5);}
      box(gold,a*4-2,12,4,2);
    }
    poly(gold,-3,-5,3,-5,0,-1);
    for(let j=0;j<3;j++)poly('#bb7651',-3,1+3*j,0,3+3*j,3,1+3*j);
  });
}
export function schoolMark(c,t,lit,f){
  const {box,poly,star,glow,at}=pen(c);
  at(407,3182,1,()=>{
    const col=houses[f?.house]?.base||'#65415e';
    box('#8096b1',-42,-1,88,7);
    for(const d of [-1,1]){
      box(ink,23*d-9,-48,19,49);box('#5a5278',23*d-7,-47,15,45);
      poly(ink,23*d-14,-46,23*d,-78,23*d+14,-46);
      poly('#48678d',23*d-11,-48,23*d,-74,23*d+4,-48);
      box(mist,23*d-13,-48,27,3);box(lit?gold:mist,23*d-3,-40,6,13);
      box(gold,23*d,-84,1,10);poly(col,23*d,-84,23*d+10,-81,23*d,-78);
    }
    box(ink,-20,-40,41,43);poly(ink,-22,-40,0,-59,22,-40);
    box(col,-17,-38,34,35);box(mist,-20,-40,41,3);
    box('#15132a',-10,-22,20,24);poly('#15132a',-10,-22,0,-32,10,-22);
    if(lit){glow('#fbb46ccf',0,-14,28);star(ivory,0,-15,7+2*Math.sin(t*3));sparkle(c,t,-14,-65,28,58,8);}
    for(let j=0;j<3;j++)box(mist,-9-j*3,j*2,18+j*6,1);
    owl(c,0,-51,1.05,t);
  });
}
export function pupil(c,x,y,frame,dir,id,t,size=1,wand=null){
  const {at,box,line,poly,star,glow}=pen(c),h=houses[id]||houses[1];
  at(Math.round(x),Math.round(y),size,()=>{
    const bob=frame%2;
    for(const d of [-1,1])box('#21192a',d*3-2,-4,4,7-(frame===(d>0?1:3)?2:0));
    c.translate(0,-bob);
    // Auburn side part, ruby pendant, long robe and a striped scarf.
    box('#5a302a',-6,-23,12,15);box('#703d30',-7,-20,3,11);box('#a6603c',-6,-19,1,8);
    box('#f1c09f',-5,-21,10,9);box('#8d4a2d',-5,-23,10,3);box('#aa6440',-4,-24,7,2);
    box('#844732',-5,-21,4,2);box('#8b4935',-5,-19,2,2);
    for(const d of [-1,1])box('#352234',d*2+(dir===1?0:-1),-17,1,2);
    box('#b34545',-1,-14,3,1);
    poly('#171629',-5,-12,5,-12,8,0,-8,0);box('#3b3248',-1,-9,2,9);
    box(h.base,-6,-12,12,3);box(h.trim,-6,-12,2,3);box(h.trim,2,-12,2,3);
    box(h.base,-4,-10,3,8);for(let i=0;i<2;i++)box(h.trim,-4,-9+4*i,3,1);
    box(h.trim,-8,-1,16,1);box('#ef3850',0,-10,2,2);
    box('#242138',dir>0?5:-9,-9,4,5);box('#ffc69b',dir>0?8:-10,-8,2,3);
    if(wand!=null){
      line('#ce9062',dir*9,-7,dir*16,-15,1.4);star(wands[wand].color,dir*16,-15,2);glow(wands[wand].color+'91',dir*16,-15,5);
    }
  });
}
function farHills(c,offset=0){
  const {box,grad,oval,glow,star}=pen(c);
  box(grad(0,290,'#0b1130','#343463','#92628a','#ffbd8b'),0,0,640,360);
  for(let j=0;j<130;j++){
    const u=(j*293+53)%640,v=(j*37)%175;
    if(j%13===0)star(ivory,u,v,3);else box('#e7e1ff99',u,v,1,1);
  }
  const moon=486+Math.sin(offset*.00045)*32;
  glow('#ffd79ba8',moon,78,101);oval('#fff4ce',moon,78,39);
  for(const [a,b,r] of [[-12,-15,9],[10,20,7],[20,5,4],[-20,12,6]])oval('#ecbd9140',moon+a,78+b,r);
  for(let j=0;j<10;j++){
    const x=(j*213+1000-offset*.05)%820-96;
    oval('#baa5da29',x,60+j%4*36,85,6);oval('#ddc1df24',x+19,57+j%4*36,48,8);
  }
  for(let j=0;j<3;j++)for(let i=0;i<640;i+=3){
    const u=i+offset*(.08+j*.05),y=174+28*j+34*Math.sin(u/79+j)+17*Math.cos(u/31)+6*Math.sin(u*.14);
    box(['#75618a','#4c476f','#292e50'][j],i,y,3,360-y);
    if(j<2)box('#e4e6ff47',i,y,3,4);
  }
}
function pine(c,x,y,s,col='#13233b'){
  const {poly,box}=pen(c);box(col,x-s,y-12*s,2*s,12*s);
  for(let j=0;j<3;j++){
    const w=(6+j*3)*s,h=y-(17-j*6)*s;
    poly(col,x-w,h,x,h-18*s,x+w,h);
    poly('#8491be',x-w*.72,h-3*s,x,h-18*s,x+w*.44,h-8*s,x,h-10*s);
  }
}
function spire(c,x,y,w,h,roof,lit){
  const {box,poly,glow,star}=pen(c);
  box('#161a37',x-w,y-h,w*2,h);box('#393251',x-w+2,y-h,w*1.35,h);
  box('#514062',x-w+3,y-h,3,h);box('#665677',x-w-2,y-h-2,w*2+4,6);
  poly('#101733',x-w-5,y-h,x,y-h-roof,x+w+5,y-h);
  poly('#3b5071',x-w-3,y-h-2,x,y-h-roof,x+3,y-h-2);
  box('#c8d2ea',x-w-5,y-h,w*2+9,2);
  box(gold,x,y-h-roof-12,1,14);star(gold,x,y-h-roof-13,3);
  for(let a=-w+6;a<w-3;a+=8)for(let j=0;j<Math.floor((h-4)/18);j++){
    const u=x+a,v=y-h+9+j*18;
    const on=lit||Math.floor(x+a*2+j*3)%5!==0;
    box(ink,u-1,v-1,5,12);box(on?'#ffbf6a':ink,u,v,3,9);
    if(on){box(ivory,u,v+2,1,5);glow('#e9884b99',u+1,v+4,8);}
  }
}
export function castle(c,lit=false){
  const {box,poly,oval,ring,line,glow,grad}=pen(c);
  farHills(c);
  for(let i=0;i<58;i++)pine(c,i*12,251+9*Math.sin(i),1+(i%7)*.18,'#252441');
  // Stone viaduct ending at the west gate.
  for(let j=0;j<8;j++){
    const x=52*j-10,y=195+Math.round(Math.sin(j*.5)*7);
    box('#24223f',x,y,54,10);box(mist,x,y,53,2);box('#25233e',x,y,7,65);
    for(let v=0;v<19;v++){
      const n=19-Math.floor(Math.sqrt(361-(v-18)**2));
      box('#292542',x+7,y+9+v,n,1);box('#292542',x+52-n,y+9+v,n,1);
    }
    box(ink,x+5,y-12,2,13);glow('#ffb06791',x+6,y-11,13);box(gold,x+4,y-13,4,4);
  }
  poly('#1a1b37',139,259,178,198,231,173,358,146,431,198,512,230,534,267);
  for(let j=0;j<58;j++){const h=189+Math.sin(j*13)*11+Math.abs(30-j)*1.5;box(['#363251','#29233c','#1a203a'][j%3],181+j*5,h,7,267-h);}
  for(const p of [[230,204,14,60,54],[259,197,18,80,40],[339,177,22,93,51],[384,195,13,70,62],[407,202,13,61,44],[282,190,13,99,68],[191,213,11,44,37]])spire(c,...p,lit);
  box('#393354',221,155,156,56);poly('#151931',207,159,230,125,373,125,393,159);
  box(mist,209,155,181,4);
  for(let j=0;j<10;j++){
    const x=229+15*j;
    box(ink,x,167,10,35);box('#ffb675',x+2,169,6,29);box(ink,x+4,168,2,32);glow('#fdaf5966',x+5,181,13);
  }
  spire(c,316,211,26,91,53,lit);
  oval(ink,316,155,19);ring(gold,316,155,17,17,2);line(creamGold,316,155,307,146,2);line(gold,316,155,326,150,2);
  for(const [x,y] of [[170,241],[188,231],[411,229],[445,241],[468,250]])pine(c,x,y,1.36);
  box(grad(253,110,'#435579','#101528'),0,253,640,108);
  c.save();
  for(let j=0;j<106;j+=2){
    c.globalAlpha=.6-j*.004;
    c.drawImage(c.canvas,0,251-j*1.5,640,2,Math.sin(j*11)*4,253+j,640,2);
  }
  c.restore();
  for(let i=0;i<160;i++)box('#cfdffc50',i*137%640,254+i*41%104,5+i%29,1);
  for(let i=0;i<70;i++)box('#ffd38177',480+Math.sin(i*42)*i*.65,255+i*1.5,8+i%22,1);
}
const creamGold='#fff1cd';
export function express(c,t){
  const {box,ring,oval,line,glow,at}=pen(c);
  farHills(c,t*144);
  for(let j=0;j<28;j++)pine(c,(j*81+9600-t*106)%800-60,234+Math.sin(j)*18,1.3+j%3*.6);
  box('#6e6988',0,245,640,115);
  box('#211f39',0,268,640,84);box('#e2e3fa',0,265,640,4);
  for(let j=0;j<9;j++){
    const x=(j*97+10300-t*196)%873-111;box('#38334f',x,280,8,80);
    for(let i=0;i<36;i++){const w=38-Math.sqrt(1444-(i-36)**2);box('#38334f',x+7,280+i,w,1);box('#38334f',x+97-w,280+i,w,1);}
  }
  at(0,0,1,()=>{
    const x=424+Math.sin(t*.72)*32;
    c.translate(x,242);
    for(let i=1;i<=3;i++){
      const u=-i*181;
      box(ink,u,-55,178,67);box('#8e3540',u+3,-53,171,45);box(gold,u+4,-16,169,2);box(mist,u-4,-60,182,6);
      for(let j=0;j<7;j++){
        box(ink,u+9+j*23,-47,19,24);box(gold,u+11+j*23,-44,15,19);box(ink,u+17+j*23,-45,1,20);
      }
      for(const q of [24,147])oval(ink,u+q,13,10);
    }
    box('#661e32',0,-73,68,85);box(mist,-4,-78,77,5);box(ink,8,-63,46,35);box(gold,10,-61,42,30);
    box(ink,30,-63,3,35);box('#20203b',68,-42,93,54);box('#5e4157',68,-40,87,9);
    box(ink,121,-76,23,39);box(gold,118,-75,29,6);box('#bd5546',-3,0,178,7);
    for(let i=0;i<4;i++){const u=28+36*i;oval(ink,u,9,17);ring('#a65a42',u,9,14,14,3);line(gold,u,9,u+11*Math.sin(t*9),9+11*Math.cos(t*9),2);}
    line('#d68850',28+11*Math.sin(t*9),9+11*Math.cos(t*9),136+11*Math.sin(t*9),9+11*Math.cos(t*9),3);
    glow('#ffe4a3ee',162,-26,45);oval(ivory,162,-26,6);
    for(let i=0;i<31;i++){
      const age=(i*1.8+t*19)%54;
      oval('#e3d8ff3b',132-age*7,-84-Math.sin(age/18)*24-age*1.4,8+age*.64,6+age*.25);
    }
  });
  for(let j=0;j<4;j++)pine(c,(j*274+15000-t*362)%1096-160,396,2.4+j%2);
  snow(c,t,t*85);
}
export function envelope(c,t){
  const {box,poly,oval,ring,text,glow}=pen(c);
  box('#332034',0,0,640,360);
  for(let j=0;j<11;j++){box('#653841',0,j*36,640,33);for(let k=0;k<6;k++)box('#713e44',k*126,j*36+4+j%3*6,94,2);}
  glow('#ffc87793',324,162,315);
  for(let i=0;i<3;i++){box(['#23464d','#803643','#48345c'][i],-50,60+i*14,154,22);box(gold,58,62+i*14,4,12);}
  box(ink,113,63,408,248);box('#d8aa77',109,54,410,248);box('#ffe4b2',114,57,400,236);
  poly('#dfbb8a',114,291,300,146,514,291);
  poly('#be905d',110,57,314,202,519,57);
  poly('#ffedc8',110,54,314,193,519,54);
  text('Х О Г В А Р Т С',315,91,24,'#473044');
  text('Вечернее отделение',315,121,18,'#885744');
  text('Ане. Лично в руки.',315,261,23,'#573445');
  oval('#7d1f36',315,188,42);oval('#bb3945',315,184,39);ring('#ed8861',315,184,33,33,2);
  text('27',315,193,27,gold);glow('#ffd88352',315,183,43+9*Math.sin(t*3));
  owl(c,524,98,2.75,t);
  sparkle(c,t,90,120,448,180,28);
}

function arch(c,x,y,width,h,f){
  const w=width/2;
  c.fillStyle=f;c.beginPath();c.moveTo(x-w,y);c.lineTo(x-w,y-h*.65);
  c.quadraticCurveTo(x-w,y-h*.85,x,y-h);
  c.quadraticCurveTo(x+w,y-h*.85,x+w,y-h*.65);
  c.lineTo(x+w,y);c.closePath();c.fill();
}
function stone(c){
  const {box,grad}=pen(c);
  box(grad(0,320,'#101129','#4d3e52','#241d33'),0,0,640,360);
  for(let i=0;i<18;i++)for(let j=0;j<20;j++){
    const x=(j-i%2*.5)*37,y=i*15;
    box('#0e0e2060',x,y,36,14);
    box((j*7+i*11)%4?'#ec9f7313':'#ecb88729',x+2,y,34,11);
    box('#fff7e018',x+1,y,35,1);
  }
}
function panes(c,x,y,w,h,top,base){
  const {box,ring,poly,grad}=pen(c);
  arch(c,x,y,w+18,h+12,ink);arch(c,x,y,w+12,h+8,'#997660');arch(c,x,y,w+8,h+5,ink);
  arch(c,x,y,w,h,grad(y-h,h,top,base));
  const cross=y-h*.52;
  for(let j=0;j<3;j++){
    const u=x+(j-1)*w*.32;
    arch(c,u,cross-2,w*.29,h*.26,'#211d37');
    arch(c,u,cross-2,w*.24,h*.23,grad(y-h*.75,h*.25,top,base));
  }
  ring('#432e46',x,y-h*.81,w*.1,w*.1,2);
  for(const a of [-1,1])box('#221b32',x+a*w*.16-2,cross-2,4,h*.52);
  box('#261932',x-w/2,cross,w,4);box('#36223d',x-w/2,y-h*.24,w,3);
  for(let j=0;j<6;j++)poly('#ffd28933',x-w*.46+j*w*.16,cross+2,x-w*.42+j*w*.16,cross+2,x-w*.56+j*w*.16,y-3,x-w*.59+j*w*.16,y-3);
  box('#231b2b',x-w*.58,y,w*1.16,7);box('#bc875b',x-w*.58,y,w*1.16,2);
}
export function flag(c,x,y,i,size=1){
  const {box,poly,line,star,at}=pen(c),{base,trim}=houses[i];
  at(x,y,size,()=>{
    poly(ink,-30,0,30,0,30,81,0,102,-30,81);
    poly(base,-27,0,27,0,27,80,0,99,-27,80);
    for(const d of [-1,1]){
      box(trim,d*23,2,1,77);line(trim,d*23,79,0,94);
      poly('#07051233',d*20,0,d*11,0,d*14,81,d*16,85);
    }
    box(trim,-32,0,65,3);box(trim,-26,9,52,2);
    // Original geometrical sigils for flame, feather, wheat and wave.
    if(i===0){
      poly(trim,0,20,7,44,13,35,16,54,0,72,-14,57,-12,39,-7,47);
      poly(base,0,39,7,57,0,65,-6,57);
    }else if(i===1){
      poly(trim,-8,58,-11,42,0,25,14,20,13,36,7,41,12,41,1,53);
      line(trim,-15,69,6,36,2);line(base,-6,55,7,31,2);
    }else if(i===2){
      line(trim,0,39,0,71,2);star(trim,0,28,10);
      for(let j=0;j<3;j++)for(const d of [-1,1]){
        const v=36+j*10;poly(trim,0,v+9,d*10,v+4,d*14,v-4,d*4,v);
      }
    }else{
      for(let j=0;j<3;j++)for(let d=-15;d<=15;d++)box(trim,d,37+j*10+5*Math.sin(d/5),2,3);
      star(trim,5,26,6);
    }
    star(trim,0,81,4);
  });
}
export function candle(c,x,y,t,s=1){
  const {box,glow,poly,at}=pen(c);
  at(x,y,s,()=>{
    box('#613748',-3,1,7,20);box('#ffedbf',-3,0,5,20);box('#c89972',0,1,2,18);
    box('#f9c165',-4,17,8,2);
    glow('#fa9c50ac',0,-2,23+Math.sin(t*5+x)*3);
    poly('#ffb241',-3,0,Math.sin(t*4+x)*2,-10,3,-1,0,2);box('#fffee1',-1,-5,2,6);
  });
}
export function chamber(c){
  const {box,grad,line,ring,poly}=pen(c);stone(c);
  for(let x=0;x<=640;x+=160){
    panes(c,x+80,166,86,147,'#345486','#ba7592');
    box('#221d37',x-11,0,22,222);box('#72515b',x-6,0,6,219);
    box('#9e6d5f',x+3,0,2,219);
    for(let i=0;i<4;i++){box(ink,x-16,46+i*49,31,9);box('#795357',x-16,46+i*49,31,2);}
  }
  box(grad(210,150,'#46364b','#17182e'),0,210,640,150);
  for(let j=-12;j<=12;j++)line('#1a172c',320+30*j,210,320+88*j,360,2);
  for(let j=0;j<7;j++)box('#181626',0,210+j*j*4.3,640,2);
  for(let j=0;j<3;j++)box('#d5925830',0,212+j*7,640,1);
  poly('#69293d',196,234,444,234,550,360,90,360);
  for(const i of [-1,1])for(const a of [0,6])line('#dea852',320+i*(123-a),236,320+i*(228-a),360,1.5);
  ring('#bb7d5e',320,304,70,26,2);ring('#bb7d5e',320,304,78,30);
  for(const x of [22,618]){
    for(let j=0;j<6;j++)box('#352135',x-18,147+j*12,36,11);
    box(gold,x,152,1,60);
  }
}
function lights(c,t){
  for(let i=0;i<18;i++){
    const x=24+i*34.8,y=(i*67%82)+12+6*Math.cos(t+i);
    candle(c,x,y,t,.5+(i%3)*.17);
  }
}
export function hat(c,t,focus,answers){
  const {box,poly,oval,ring,star,line,glow,text}=pen(c);
  lights(c,t);
  for(let i=0;i<4;i++){
    const x=[65,168,472,575][i],y=i===0||i===3?55:29;
    flag(c,x,y,i,.86);
    if(i===focus)glow(houses[i].light+'88',x,y+53,82);
    const w=houses[i].name.length*9+10;
    box(ink,x-w/2,y+96,w,21);text(houses[i].name,x,y+111,14,houses[i].trim);
  }
  oval('#100f24aa',320,301,117,23);
  box('#4f2833',255,241,130,54);box('#875345',247,241,146,11);box('#3c2438',240,289,160,14);
  box(gold,238,290,164,2);box(gold,248,244,144,2);
  const y=207+Math.cos(t*1.3)*4,tint=houses[focus]?.light||'#bfadff';
  glow(tint+'83',320,156,135);
  oval(ink,320,y+3,112,25);oval('#302c61',320,y,111,21);ring('#e5b975',320,y,109,20,2);
  poly('#161632',252,y,273,y-47,302,y-98,309,y-153,332,y-126,356,y-66,375,y-32,389,y);
  poly('#3b327a',258,y-3,305,y-98,309,y-143,326,y-114,313,y-54,301,y-3);
  poly('#514888',307,y-135,282,y-32,311,y-63);
  poly('#b87f42',260,y-23,381,y-23,389,y,253,y);
  poly('#ffdf9a',261,y-22,379,y-22,382,y-18,260,y-18);
  oval(ink,320,y-9,15);ring(gold,320,y-9,14,14,2);star(tint,320,y-9,11);
  for(let j=0;j<12;j++)star(ivory,320+Math.sin(j*3.4)*j*3.6,y-117+j*7,2+j%3);
  // A silent astronomical instrument. The constellations follow Anya's answers.
  answers.forEach((v,j)=>{
    const x=240+80*j,u=320+102*Math.sin(j*2.7+t*.2),h=29+20*Math.sin(j*4);
    line(houses[v].light,x,y, u,h);star(houses[v].light,u,h,9);glow(houses[v].light+'ac',u,h,28);
  });
  ring('#bda7f5a1',320,y-59,102,24);star(creamGold,310,y-155,11);
  sparkle(c,t,203,19,228,201,60,tint);
  pupil(c,165,310,0,1,focus,t,3.8);
  c.save();c.translate(465,302);c.scale(4,4);drawPaperLionSprite(c,0,0,t*56);c.restore();
}
export const doors=[81,241,401,561];
const roomsShort=['Библиотека','Класс чар','Теплица','Башня'];
export function hall(c,t,f,h){
  const {box,glow,star,text,at}=pen(c);
  lights(c,t);
  for(let i=0;i<4;i++){
    const x=doors[i],open=f.passes.includes(i)||(i===3&&f.done),selected=i===h.focus;
    const col=['#f8bc6e','#91c1ff','#5fe3bc','#e2b2ff'][i];
    arch(c,x,222,102,125,'#855755');arch(c,x,222,94,119,ink);arch(c,x,222,86,109,open?'#364359':'#34233e');
    for(let k=-3;k<=3;k++)box('#140f27aa',x+k*11,151,3,68);
    box('#996854',x-40,163,80,4);box('#996854',x-41,198,82,4);box(gold,x-3,161,5,55);
    if(selected||open)glow(col+'8e',x,169,68+Math.sin(t*2)*4);
    if(i===0){box(gold,x-20,143,41,25);box(ink,x-18,145,37,21);box(creamGold,x-1,145,2,23);star(gold,x+9,155,8);}
    if(i===1){const {line}=pen(c);line(gold,x-14,168,x+10,146,4);star(col,x+11,144,12);}
    if(i===2){const {oval}=pen(c);oval(mintLight,x,160,13);box(mintLight,x-5,139,10,19);box(gold,x-7,138,14,4);star(ivory,x-4,156,4);}
    if(i===3){star(col,x,153,23);for(let n=0;n<3;n++)star(n<f.passes.length?gold:'#756883',x-16+n*16,190,7);}
    box(selected?gold:ink,x-66,79,132,27);
    text((open?'✓ ':'')+roomsShort[i],x,98,17,selected?ink:open?aqua:ivory);
    if(selected)star(gold,x,228+3*Math.sin(t*3),9);
  }
  for(const x of [0,160,320,480,640])flag(c,x,8,f.house,.62);
  pupil(c,h.x,h.y,h.walk,h.dir,f.house,t,2.4,f.wand);
  at(h.x-h.dir*36,h.y+6,2,()=>drawPaperLionSprite(c,0,0,t*55));
  sparkle(c,t,h.x+h.dir*38-12,h.y-65,24,34,9,wands[f.wand].color);
}
const mintLight='#5bdaba';
export function wand(c,x,y,a,k,s=1){
  const {box,poly,at,star,glow}=pen(c),w=wands[k];
  at(x,y,s,()=>{
    c.rotate(a);
    poly(ink,-153,-7,0,-2,0,2,-153,7);
    poly(w.wood,-152,-5,0,-1,0,1,-152,5);
    box('#ffeda57e',-134,-3,72,1);box('#27182f',-163,-8,46,16);
    for(let j=0;j<6;j++)box(j%2?gold:w.wood,-163+8*j,-7,4,14);
    poly(w.color,-166,-10,-176,0,-166,10,-156,0);
    for(let j=0;j<3;j++)box(gold,-108+10*j,-5,2,10);
    glow(w.color+'cc',0,0,23);star(ivory,0,0,10);
  });
}
export function wandShop(c,t,k){
  const {box,star,glow,text}=pen(c);
  for(let j=0;j<22;j++)for(let i=0;i<7;i++){
    const x=-73+j%2*43+i*121,y=j*18;
    box(ink,x,y,120,18);box(['#573548','#634231','#34365a','#1a4740'][(j+i*5)%4],x+1,y+1,118,15);
    box('#c59b72',x+37,y+4,44,8);box(ink,x+45,y+8,26,1);box(gold,x+3,y+1,2,15);
  }
  box('#100e24a8',0,0,640,360);glow('#f3ae5a56',320,157,282);
  for(let j=0;j<3;j++){
    const x=130+190*j,w=wands[j];
    box(j===k?gold:'#916c54',x-80,38,160,278);box(ink,x-77,41,154,272);box('#32253f',x-68,51,136,250);
    box('#1c1732',x-64,55,128,242);glow(w.color+(j===k?'ad':'50'),x,163,103);
    wand(c,x+32,89+Math.sin(t*2+j)*4,-1.16,j,1.02);
    sparkle(c,t,x-36,60,78,148,19,w.color);
    text(w.name,x,281,20,w.color);star(gold,x,302,6);
  }
}

export function invitation(c,t,step){
  const {box,poly,oval,text,ring,star,line,at}=pen(c);
  box('#372235',0,0,640,360);
  for(let i=0;i<20;i++){box(i%2?'#553042':'#623846',0,i*20,640,18);}
  for(let i=0;i<3;i++){
    box(ink,0,78+i*35,130,36);box(['#663356','#3a4d64','#2b5751'][i],0,81+i*35,128,30);
    box(gold,68,81+i*35,2,30);
  }
  poly('#d59968',31,295,122,109,263,178,171,352);
  poly('#f4d197',31,295,132,238,172,352);oval('#ad2a40',116,274,22);
  if(step===1){
    at(314,178,1,()=>{
      c.rotate(-.045);box('#28182777',-197,-138,414,298);box('#ffe4b2',-203,-144,410,294);
      for(const d of [-1,1]){
        box('#926541',-193,d*135,387,1);box('#926541',d*193,-135,1,270);
        for(const v of [-1,1])star('#926541',193*d,135*v,9);
      }
      star('#975747',0,-110,16);
      text('ВЕЧЕРНЕЕ ОТДЕЛЕНИЕ',0,-71,22,'#662645');
      line('#ac754b',-148,-56,148,-56);
      text('Дорогая Аня!',0,-19,23,ink);
      text('Ждём тебя в Хогвартсе к сумеркам.',0,13,19,ink);
      text('Книги и палочки выдадим на месте.',0,43,19,ink);
      text('Львов провозить в ручной клади.',0,73,18,'#763841');
      text('27  •  XII',0,118,16,'#874042');
    });
    owl(c,553,218,2.4,t);
  }else{
    box('#f3d9a7',132,94,418,207);box('#fdf4d5',138,98,406,199);
    at(318,165,1,()=>{
      c.rotate(-.07);box('#221b32',-246,-104,492,208);
      box('#68b8a4',-241,-99,482,198);box('#f5daa3',-232,-90,464,180);
      for(let j=0;j<20;j++)box('#b38354',123,-89+j*9,2,5);
      text('ВЕЧЕРНИЙ ЭКСПРЕСС',-53,-55,19,'#773d4d');
      text('Москва   →   Хогвартс',-53,-4,25,ink);
      line('#c19567',-215,14,94,14);text('ВАГОН  02      МЕСТА  26 / 27',-53,45,14,ink,'monospace');
      text('ТУДА И ОБРАТНО',-53,73,13,'#773d4d');
      ring('#98434a',177,-6,39);ring('#98434a',177,-6,34);
      text('27',177,4,30,'#98434a');text('ДЕКАБРЯ',177,58,14,ink);
      if(step===3)for(let i=0;i<5;i++)oval('#5e422c',144+i*17,-68,4);
    });
    at(521,319,4.7,()=>drawPaperLionSprite(c,0,0,t*50));
  }
  sparkle(c,t,30,50,568,260,32);
}

export function celebration(c,t,f,age){
  const {box,star,poly,glow,at,oval,text}=pen(c),h=houses[f.house];
  const p=clamp(age/1.1,0,1),v=1-(1-p)**3;
  lights(c,t);
  for(const x of [88,550])flag(c,x,0,f.house,1.42);
  glow(h.light+'90',320,173,196);
  sparkle(c,t,160,52,312,236,65,h.trim);
  for(let j=0;j<24;j++){
    const a=j*2.7+t*.2;
    star(h.light,320+Math.sin(a)*(51+v*113),201+Math.cos(a)*(62+v*41),3+(j%4));
  }
  pupil(c,320,290,0,1,f.house,t,5);
  at(221,282,3.8,()=>{
    drawPaperLionSprite(c,0,0,t*52);box(h.base,-5,-5,9,2);box(h.trim,2,-5,1,3);
  });
  at(320,56+125*v,.77,()=>{
    c.rotate(-.09);oval(ink,0,3,95,16);oval('#3b3570',0,0,94,14);
    poly('#212141',-57,0,-12,-75,0,-121,32,-71,58,0);
    poly('#484788',-50,-4,-1,-104,5,-58,-19,0);
    box(h.base,-55,-16,109,17);box(h.trim,-53,-17,105,4);star(h.trim,0,-6,15);
    for(let i=0;i<6;i++)star(ivory,Math.sin(i*3.1)*12,-22-13*i,4);
  });
  owl(c,421,213+Math.sin(t*2)*8,1.95,t,true);
  box(ink,150,308,340,36);text(h.quality.toUpperCase(),320,332,18,h.trim);
}

function hearth(c,t,lamp){
  const {box,poly,line,glow,oval}=pen(c);
  box('#392532',0,212,640,148);
  for(let i=0;i<13;i++)line('#251728',320+(i-6)*53,212,320+(i-6)*92,360,3);
  for(let j=0;j<3;j++)box('#261b28',0,230+42*j,640,2);
  if(lamp){
    box('#593449',155,73,235,162);box(ink,172,106,202,130);box('#794843',139,82,269,17);
    for(let i=0;i<5;i++)box('#986051',184+27*i,188-14*i,58,14);
    for(let i=0;i<15;i++){
      const x=197+i*11,h=40+Math.sin(t*4+i*7)*22;
      poly(i%2?'#de4428':'#f67d24',x-11,224,x+6,218-h,x+15,223);
      poly('#ffcb5c',x-8,222,x+3,229-h*.82,x+11,222);
    }
    glow('#f3883daa',269,191,116);oval('#ed97466e',271,249,153,16);
  }
}
export function commonRoom(c,t,f,active){
  const {box,poly,oval,ring,at,text,grad,star,glow,line}=pen(c),id=f.house,h=houses[id];
  stone(c);hearth(c,t,id===0);
  if(id===0){
    for(let j=0;j<6;j++){
      const x=177+38*j;
      box('#e8cd93',x,58+3*(j%3),23,22);
      line('#8d5351',x,60+3*(j%3),x+11,71,1);oval('#9c4043',x+11,71,3);
    }
    if(active)at(311,134+Math.sin(t*2)*7,1,()=>{
      box(creamGold,-52,-27,104,57);star('#9d3e4b',0,0,21);glow('#ffb55566',0,0,66);
    });
  }else if(id===1){
    for(const x of [89,524])panes(c,x,201,101,156,'#292657','#695582');
    oval('#162341',308,108,116,95);
    for(let i=0;i<5;i++)ring('#765878',308,108,23+22*i,23+16*i);
    for(let i=0;i<23;i++){
      const x=308+Math.sin(i*7.4+t*.04)*(45+i*3),y=109+Math.cos(i*3.2+t*.04)*(40+2*i);
      star(ivory,x,y,3+i%3);
    }
    for(let i=0;i<4;i++){
      const x=223+i*38,y=215-i*14;
      box(ink,x,y,100,14);box('#eec490',x+4,y+1,96,10);box(h.base,x,y,5,12);
    }
    at(309,143+Math.cos(t*2)*5,1,()=>{
      for(let d of [-1,1]){
        poly('#955240',0,-32,64*d,-45,60*d,41,0,54);
        poly(ivory,0,-35,60*d,-45,58*d,35,0,50);
        if(active)for(let j=0;j<6;j++)line(ink,8*d,-22+10*j,44*d,-27+10*j,1.5);
      }
      if(active)star('#983a46',0,6,16);
    });
  }else if(id===2){
    for(const x of [108,311,512])panes(c,x,173,117,166,'#31223b','#e99651');
    for(let i=0;i<7;i++)candle(c,96+66*i,199+Math.cos(t+i)*4,t,.9);
    oval('#ae6950',300,239,180,28);oval('#efb070',300,231,184,22);
    at(301,active?137:198,1,()=>{
      if(active)c.rotate(.44);
      ring('#e6ad48',-30,-6,21,19,7);poly(gold,18,-7,68,-31,39,7,21,16);
      oval('#d58139',0,0,39,28);oval('#edb85b',-5,-8,29,18);box(gold,-25,-32,51,7);oval('#be6252',0,-35,6);
      star(ivory,0,0,10);
    });
    if(active)line('#eb9d5a',374,137,374,209,5);
    for(const x of [227,373]){
      oval('#854d47',x,234,32,8);box('#efe5b5',x-21,207,42,28);oval('#935025',x,207,20,5);ring(ivory,x+21,220,10,9,4);
      sparkle(c,t,x-12,166,24,41,6,gold);
    }
  }else{
    oval(ink,316,123,246,112);oval(grad(24,183,'#246982','#112a41'),316,123,238,105);
    for(let j=0;j<16;j++){
      const x=310+Math.sin(j*3.8+t*.4)*193,y=125+Math.sin(j*8+t*.35)*60;
      ring('#abe3dd92',x,y-12,2+j%5,3+j%5);
      if(active)star('#9afbe4',x,y,4+Math.sin(j+t*2)*3);
      else{poly('#91d7ce',x-11,y-6,x-11,y+6,x,y);oval('#83bcbe',x+3,y,9,4);oval(ink,x+7,y-1,1);}
    }
    for(const x of [210,316,422])box('#152a42',x,27,6,193);
    if(active)text('Нептун был здесь',319,137,19,aqua);
    ring(h.trim,316,123,239,105,2);
  }
  flag(c,45,0,id,1.08);flag(c,592,0,id,1.08);
  oval(h.base,326,285,225,47);ring(h.trim,325,285,213,40,2);
  pupil(c,173,290,0,1,id,t,3.5,f.wand);
  at(412,282,2.65,()=>drawPaperLionSprite(c,0,0,t*55));
  if(active)sparkle(c,t,141,48,316,227,35,h.light);
  box(ink,169,317,303,32);text(h.name+'  ·  Гостиная',320,340,19,h.trim);
}
