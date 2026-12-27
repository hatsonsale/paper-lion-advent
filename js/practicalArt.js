import {folded} from './saturdayArt.js?v=69';
import {globe} from './mallArt.js?v=94';
import {pen,tau,ink,black,gold,ivory,mist,aqua,castle,pupil,candle,sparkle,wand,owl,flag,snow} from './magicArt.js?v=95';
import {houses,wands,spells,clamp,gridXY,libraries,beam,ingredients,recipe,gates,gateY} from './magicRules.js?v=96';
import {drawPaperLionSprite} from './sprites.js?v=57';
import {corgi} from './silvaArt.js?v=62';

function glass(c,x,y,v,t){
  const {box,poly,oval,line,ring,star,glow}=pen(c);
  const a=v%3,k=[aqua,gold,'#e89eb3'][a];
  box('#6e483d',x-11,y-26,22,9);box('#c98351',x-14,y-28,28,5);
  poly('#d5faff9d',x-10,y-20,x+10,y-20,x+10,y-10,x+19,y-2,x+19,y+16,x-19,y+16,x-19,y-2,x-10,y-10);
  box(ink,x-16,y-2,32,16);box(k,x-15,y,30,13);
  line(ivory,x-16,y-3,x-16,y+11,2);ring(mist,x,y+14,18,3);
  glow(k+'89',x,y+5,28);
  oval(ivory,x-6,y+5+Math.sin(t*4)*3,2);star(ivory,x+10,y+6,3);
}
function shelf(c,x,y,w,j){
  const {box}=pen(c);
  box('#1b1325',x,y,w,54);
  let u=x+6;
  for(let i=0;u<x+w-15;i++){
    const v=y+9+(j*13+i*29)%16,h=y+48-v,a=7+(i*3+j)%7;
    const k=['#b3564e','#30706a','#715280','#9e5c34','#2f4569','#663b49'][(j*31+i*5)%6];
    box(k,u,v,a,h);box('#edbc77a3',u+1,v+2,a-2,2);box('#edbc7787',u+1,v+h-5,a-2,1);box('#ffffff25',u+1,v+4,2,h-7);
    u+=a+1;
  }
  box('#442737',x-3,y+48,w+6,8);box('#9b6053',x-3,y+48,w+6,2);
}
export function archive(c){
  const {box,grad,line}=pen(c);box(grad(0,360,'#161129','#482e45'),0,0,640,360);
  for(let j=0;j<6;j++)for(let i=0;i<5;i++)shelf(c,i*130,j*57,128,j*5+i);
  for(let j=0;j<5;j++)box('#472637',j*130,0,9,360);
  for(const x of [115,495]){
    line('#bc8154',x,48,x-55,360,7);line('#996045',x+38,48,x-17,360,7);
    for(let i=0;i<10;i++)line('#b77a51',x-5*i,55+i*30,x-5*i+38,55+i*30,5);
  }
  box('#0e1028a6',0,0,640,360);
}
export function greenhouse(c,t){
  const {box,grad,line,oval,glow,poly}=pen(c);
  box(grad(0,350,'#121b3c','#36495c','#214240'),0,0,640,360);
  for(let i=-1;i<12;i++){
    line('#516568',320,0,i*71,100,4);box('#182439',i*71,99,5,170);
  }
  box(ink,0,98,640,6);box(ink,0,185,640,7);
  for(let i=0;i<80;i++){
    const x=i*157%640,y=(i*19+17*t)%219;
    line('#99f1f64a',x,y,x-1,y+11);
  }
  for(const side of [-1,1])for(let i=0;i<10;i++){
    const x=320+side*(299-i*19),h=47+Math.cos(i*13.4)*34;
    line('#558973',x,0,x+side*7,h,2);
    for(let j=0;j<5;j++){
      const v=h*j/5,u=x+side*(v/h*7+(j%2?7:-7))+2*Math.sin(i+t);
      poly(j%2?'#24685a':'#398e6b',u-7,v,u+6,v+5,u+2,v+23,u-8,v+9);
    }
    if(i%3===0){glow('#93ffc088',x,h,30);oval(aqua,x,h,4,5);}
  }
  box('#382134',0,257,640,106);
  for(let j=0;j<5;j++){box('#744037',0,257+j*22,640,18);box('#a66246',0,257+j*22,640,2);}
  candle(c,46,242,t,1.8);candle(c,584,241,t,1.8);
}
export function glyph(c,g,t,age){
  const {box,line,ring,star,glow,text}=pen(c),{path}=spells[g.spell],light=wands[g.wand].color;
  box('#0b0e22c2',0,0,640,360);ring('#a58f7659',320,167,213,122);ring('#e5b96755',320,167,222,128);
  for(let i=0;i<32;i++){
    const a=tau*i/32;
    line('#fac57775',320+213*Math.cos(a),167+122*Math.sin(a),320+222*Math.cos(a),167+128*Math.sin(a),1.5);
  }
  for(let j=1;j<path.length;j++){
    const [x,y]=path[j-1],[u,v]=path[j];
    if(j>=g.n){
      c.save();c.setLineDash([6,7]);line('#fff0c391',x,y,u,v,2);c.restore();
    }else{
      line(light+'44',x,y,u,v,12);line(light,x,y,u,v,3);line(ivory,x,y,u,v);
    }
  }
  path.forEach(([x,y],j)=>{
    if(j<g.n){glow(light+'da',x,y,36);star(ivory,x,y,13);return;}
    const focus=j===g.n;
    if(focus){glow(light+'99',x,y,47);ring(light,x,y,25+Math.sin(t*4)*3);}
    const {oval}=pen(c);oval(focus?gold:ink,x,y,16);ring(focus?ivory:'#c4bcaa',x,y,16.5);
    text(j+1,x,y+6,19,focus?ink:ivory);
  });
  const point=path[Math.max(0,g.n-1)],p=g.tip||point;
  if(g.tip&&g.n&&!g.success)line(light+'99',point[0],point[1],p[0],p[1],2);
  if(g.n||g.tip){
    const rising=p[1]>211;
    wand(c,p[0],p[1],rising?2.45:-2.28,g.wand,.68);
  }
  else wand(c,57,195,-2.16,g.wand,.87);
  sparkle(c,t,60,12,512,300,30,light);
  if(g.success){
    const progress=clamp(age,0,1);
    ring(light+'92',320,175,progress*212,progress*135,3);
    glow(light+'49',320,175,170);
  }
  text(g.success?'✦  '+spells[g.spell].name+'  ✦':'Соедини звёзды  ·  '+g.n+' / '+path.length,320,333,20,g.success?light:gold);
}
export function mirrors(c,f,g,t){
  const {box,ring,line,star,glow,text,oval}=pen(c);
  const index=g.level,grid=libraries[index],ray=beam(index,f.masks[index]);
  box(ink,60,39,520,273);box('#a98154',62,41,516,269);box('#10132a',64,43,512,264);
  for(let row=0;row<4;row++)for(let col=0;col<7;col++){
    const [x,y]=gridXY(col,row);
    box((row+col)%2?'#252442':'#21213d',x-35,y-30,71,61);star('#79607b77',x,y,4);
  }
  const start=ray.points[0],[ex,ey]=gridXY(7,grid.goal);
  for(let j=1;j<ray.points.length;j++){
    const [x,y]=ray.points[j-1],[u,v]=ray.points[j];
    line('#ff963a44',x,y,u,v,16);line(gold,x,y,u,v,4);line(ivory,x,y,u,v,1.5);
    for(let i=0;i<3;i++){const p=(t*.68+i/3)%1;star(ivory,x+(u-x)*p,y+(v-y)*p,5);}
  }
  grid.lamps.forEach(([col,row],i)=>{
    const [x,y]=gridXY(col,row),lit=ray.lit.has(i);
    if(lit)glow('#fff292ba',x,y,36);
    oval(lit?gold:ink,x,y,11);ring(gold,x,y,13,13,2);star(lit?ink:gold,x,y,8);
  });
  grid.mirrors.forEach(([col,row],j)=>{
    const [x,y]=gridXY(col,row),s=(f.masks[index]>>j)&1?1:-1;
    if(j===g.hint){glow('#9cfffabb',x,y,49);ring(mist,x,y,30+Math.sin(t*4)*2,30,2);}
    oval(black,x,y,25);ring('#dca36e',x,y,25,25,2);
    line('#467c9a',x-15,y-s*15,x+15,y+s*15,11);line(aqua,x-15,y-s*15,x+15,y+s*15,5);
    line(ivory,x-12,y-s*13,x+12,y+s*11,2);
    oval(ink,x+24,y-17,11);text(j+1,x+24,y-11,16,ivory);
  });
  glow('#ffd47abc',...start,36);star(ivory,...start,16);
  box('#7a513b',ex-18,ey-23,36,49);box(ink,ex-15,ey-20,30,42);
  if(ray.done)glow('#fff896ce',ex,ey,45);
  star(ray.done?ivory:aqua,ex,ey,15);
  text('ЗАЛ  '+(index+1)+' / 2',126,26,17,ivory);text('Огоньки   '+ray.lit.size+' / '+grid.lamps.length,492,26,17,gold);
  text(ray.done?'Окно поймало свет!':'Поверни зеркала, чтобы луч прошёл через все огоньки',320,342,16,snowColor);
}
const snowColor='#efdcc1';
function book(c,x,y,t){
  const {at,poly,line,star}=pen(c);
  at(x,y,1,()=>{
    c.rotate(.12*Math.sin(t*4));
    for(let d of [-1,1]){
      const a=4*Math.sin(t*4);
      poly('#9f3444',0,-11,d*27,a-16,d*27,a+14,0,18);
      poly(ivory,0,-12,d*24,a-15,d*24,a+10,0,14);
      for(let j=0;j<4;j++)line('#a87052',d*5,j*5-7,d*18,j*5-9+a);
    }
    star('#fcdd77',0,-2,7);
  });
}
export function flightArt(c,f,g,t){
  const {box,line,star,ring,glow,text}=pen(c),b=g.book,col=wands[f.wand].color;
  for(let j=0;j<3;j++){
    const x=gates[j][0],y=gateY(j,t);
    const hue=j<f.rings?aqua:j===f.rings?gold:'#98799c';
    for(const [a,d] of [[35,y-64],[y+64,304]])if(d>a){
      box('#292039',x-8,a,16,d-a);box('#704559',x-4,a,7,d-a);
      box(hue,x-13,a,26,5);box(hue,x-13,d-5,26,5);
    }
    ring(hue,x,y,26,61,4);ring(hue,x,y,20,54);
    for(let n=0;n<6;n++)star(hue,x+26*Math.cos(n*1.04+t),y+61*Math.sin(n*1.04+t),5);
    text(j+1,x,24,17,hue);
  }
  box('#753847',535,215,95,13);box(gold,531,213,102,4);
  box('#312338',548,228,70,72);box('#ac6f51',559,234,50,59);
  text('✦',584,277,32,gold);
  glow('#ffe89e88',582,184,45);star(ivory,582,183,16);
  if(b.aim){
    line(col+'aa',b.x,b.y,...b.aim,2);ring(col,...b.aim,12);
  }
  glow(col+'a1',b.x,b.y,42);
  book(c,b.x,b.y,t);
  sparkle(c,t,b.x-24,b.y-7,50,46,12,col);
  box(ink,0,314,640,46);text('Кольца  '+f.rings+' / 3',91,343,18,gold);
  text(f.rings===3?'Положи книгу на золотую звезду':'Следуй за золотым кольцом',407,343,17,mist);
}
export function kettle(c,f,g,t){
  const {box,line,ring,oval,glow,text,poly,star}=pen(c);
  const col=g.stir!=null?ingredients[g.stir][1]:f.mixed?ingredients[recipe[f.mixed-1][0]][1]:'#9f709a';
  for(let i=0;i<12;i++){
    const x=320+Math.sin(i*28)*68,v=288+8*Math.sin(i+t*6);
    poly(i%2?gold:'#fa6232',x-10,v,x+9,v-47+11*Math.sin(t*8+i),x+14,v);
  }
  glow('#ff8016be',320,262,90);
  for(let s of [-1,1]){ring('#402432',320+110*s,171,31,24,9);line(ink,320+59*s,248,320+73*s,290,13);}
  oval(ink,320,175,116,102);oval('#464056',320,161,110,93);
  oval('#211d37',328,161,98,90);ring('#946041',320,152,112,86,8);
  oval('#171828',320,153,110,85);oval(col,320,151,102,76);
  for(let j=0;j<5;j++)ring('#fff3cd63',320,151,98-j*14,71-j*11);
  for(let n=0;n<15;n++){
    const a=n*27+t*(g.stir==null?.23:recipe[f.mixed]?.[1]||1),d=n*5+12;
    oval('#fff9dc96',320+Math.sin(a)*d,150+Math.cos(a)*d*.74,n%4+1);
  }
  if(g.stir!=null){
    const sign=recipe[f.mixed][1];
    for(let j=0;j<20;j++){
      const a=tau*j/20*sign;
      const x=320+82*Math.cos(a),y=151+56*Math.sin(a);
      oval(j/20<g.amount?ivory:ink,x,y,4);
    }
    text(sign===1?'↻':'↺',320,172,66,ink,'sans-serif');
    const a=g.lastAngle??t*sign*2;
    line('#513337',320+76*Math.cos(a),151+51*Math.sin(a),462,24,9);
    line('#e1a476',320+76*Math.cos(a),151+51*Math.sin(a),462,24,3);
    star(ivory,320+76*Math.cos(a),151+51*Math.sin(a),12);
  }
  for(let i=0;i<6;i++){
    const x=i<3?97:543,y=78+90*(i%3);
    box(ink,x-76,y-39,152,79);box('#4b3546',x-73,y-36,146,73);
    const k=ingredients[i][1];
    if(g.stir===i)glow(k+'bd',x,y,49);
    oval(k,x,y-6,17);box(k,x-8,y-28,16,14);box('#c99867',x-10,y-32,20,6);star(ivory,x-4,y-8,8);
    text(ingredients[i][0],x,y+29,15,snowColor);
  }
  text('Зелье первого снега   ·   '+f.mixed+' / 3',320,338,19,ivory);
  if(f.mixed===3)snow(c,t);
}

export function prize(c,lesson,t){
  const {at,glow,star,ring}=pen(c);
  const y=206+4*Math.sin(t*2);
  glow('#ffed9860',320,y,51);
  if(lesson===0){
    star(gold,320,y,23);star(ivory,320,y,13);
    ring(gold,320,y,30,30);
    for(let i=0;i<4;i++)star(ivory,320+30*Math.cos(t+i*1.57),y+30*Math.sin(t+i*1.57),4);
  }else if(lesson===1)at(320,y,1.25,()=>book(c,0,0,t));
  else {snow(c,t);glass(c,320,y,0,t);}
}
function homeView(c,memory,t,keepsakes){
  const {box,poly,grad,oval,line,glow,star}=pen(c);
  box(grad(0,320,'#1c265a','#97669a','#ffbd8b'),0,0,640,360);
  sparkle(c,t,60,8,508,172,78,ivory);glow('#ffe7a283',380,113,88);oval('#ffedc3',380,113,32);
  if(memory===3&&keepsakes.picture){
    box('#1b1b38',176,0,292,300);
    sparkle(c,t,181,31,266,242,42);
    box(gold,185,96,270,158);
    c.save();c.translate(189,100);c.scale(262/640,150/360);keepsakes.paint(c,keepsakes.picture,t);c.restore();
    return;
  }
  if(memory===4&&keepsakes.globe){
    box('#301e3f',180,0,280,290);
    glow('#fa9c50ac',320,160,169);globe(c,320,155,1.08,keepsakes.globe,t,.35*(1+Math.sin(t)));return;
  }
  if(memory===2){
    for(let i=0;i<36;i++)box('#49487a',i*19,183+8*Math.sin(i),21,36);
    box(grad(199,120,'#ac78a0','#3d4384'),0,199,640,161);
    for(let j=0;j<68;j++)box('#ffdeae7a',365+Math.sin(j*13+t)*40,200+j*2,3+j%19,2);
    for(let x=112;x<=525;x+=4)box('#232348',x,190-51*Math.abs(Math.cos((x-106)/61)),4,3);
    for(const x of [115,300,485]){
      box('#292544',x,118,7,118);box(gold,x,115,7,5);glow('#ffb07ba1',x,118,20);
    }
    for(let i=0;i<40;i++){const x=i*10+115;line('#332d53',x,190-51*Math.abs(Math.cos((x-106)/61)),x,191);}
    box(ink,110,190,405,10);for(let n=0;n<55;n++)box(gold,111+7*n,188,3,3);
    poly(ivory,351,246,350,209,321,246);poly(ink,317,248,376,248,364,256,328,256);
  }else{
    for(let j=0;j<18;j++){
      const x=j*40,y=182+31*Math.cos(j*2.7);
      box('#343251',x,y,38,172);
      for(let d=0;d<6;d++)for(let i=0;i<3;i++)box((j+d*i)%3?'#ac7556':'#fbe398',x+i*11+3,y+6+d*15,6,9);
    }
    box('#322544',0,235,640,115);
    if(memory===0){

      for(let j=0;j<3;j++){
        const x=255+j*65,y=125+(j%2)*37;
        line('#f3d9b2',x,0,x,y);glow('#ffb45182',x,y,54);
        const saved=keepsakes.stars[j];
        folded(c,x,y,clamp((saved?.size??22)*1.3,22,32),saved?.color??j,(saved?.angle??0)+Math.sin(t*.6+j)*.14,saved?.points??6);
      }
      box('#317576',247,242,141,49);box('#92374d',254,248,63,38);
      for(let i=0;i<8;i++){const x=247+i*19;oval(gold,x,240,3);glow('#ffb255db',x,240,14);}
    }else{
      box('#b56d52',248,66,144,210);box('#633648',263,77,114,179);box(ink,270,82,101,168);
      box('#ffcf7e',290,89,82,163);box('#211d37',287,95,5,157);
      glow('#ffcf548e',329,199,104);box(mist,228,251,176,26);
      corgi(c,329,246,t*53,1,'happy',2.2);
    }
  }
}
let dogLayer;
function spirit(c,x,y,t,s,run){
  if(!dogLayer){dogLayer=document.createElement('canvas');dogLayer.width=156;dogLayer.height=96;}
  const a=dogLayer.getContext('2d');a.clearRect(0,0,156,96);
  corgi(a,78,86,t*55,1,run?'run':'sit',2.65);
  a.save();a.globalCompositeOperation='source-atop';a.fillStyle='#77e8ff72';a.fillRect(0,0,156,96);a.restore();
  const {glow}=pen(c);glow('#5ff6ffcc',x,y-32,93);
  c.save();c.translate(x,y);c.scale(s,s);c.drawImage(dogLayer,-78,-86);c.restore();
  sparkle(c,t,x-65,y-56,102,61,24,aqua);
}
export function tower(c,f,t,mode,age,keepsakes){
  const {box,poly,line,star,ring,glow,at,grad,text}=pen(c);
  const lit=mode==='home'||mode==='memory'||mode==='summon';
  const p=mode==='summon'?clamp(age/3.6,0,1):mode==='home'?1:0;
  box(grad(0,360,'#161128','#443253','#191732'),0,0,640,360);
  for(let i=0;i<16;i++)for(let j=0;j<13;j++){
    box('#a2828623',j*57-i%2*28,i*21,55,18);box('#b2868140',j*57-i%2*28,i*21,55,2);
  }
  for(const x of [35,160,480,605]){
    box(ink,x-12,0,24,314);box('#61435a',x-8,0,9,306);
    for(let j=0;j<6;j++){box(ink,x-18,21+j*54,36,9);box('#93645b',x-18,24+j*54,36,2);}
  }
  c.save();
  c.beginPath();c.moveTo(182,282);c.lineTo(182,159);c.quadraticCurveTo(182,62,320,12);
  c.quadraticCurveTo(458,62,458,159);c.lineTo(458,282);c.closePath();
  c.strokeStyle=gold;c.lineWidth=7;c.stroke();c.clip();
  if(p>.45)homeView(c,f.memory,t,keepsakes);
  else{
    box(grad(0,280,'#0f1232',lit?'#336482':'#232338'),181,0,280,300);
    sparkle(c,t,186,42,270,224,lit?75:8,lit?aqua:mist);
    if(lit){
      glow('#79e5ffa6',320,160,106);ring('#bbebff',320,160,51);star(ivory,320,160,42+Math.sin(t*2)*4);
    }else{
      for(let j=0;j<12;j++){
        const a=j*tau/12,x=320+75*Math.cos(a),y=153+78*Math.sin(a);
        line('#9baeee84',320,153,x,y,2);line('#b9c9f9ae',x,y,320+190*Math.cos(a+.12),153+190*Math.sin(a+.12),2);
      }
    }
  }
  if(mode==='summon')box('rgba(246,255,255,'+Math.max(0,1-Math.abs(p-.45)*5)+')',0,0,640,360);
  c.restore();
  box(ink,175,280,290,15);box(gold,174,281,292,3);
  for(const x of [93,547]){
    flag(c,x,0,f.house,1.08);candle(c,x,210,t,1.8);candle(c,x+23,241,t,1.2);candle(c,x-23,250,t,1.4);
  }
  box('#1b1b31',0,310,640,50);
  for(let j=0;j<10;j++)line('#423453',320+(j-5)*54,310,320+(j-5)*84,360,2);
  glow('#ffad4744',171,268,78);
  pupil(c,178,320,0,1,f.house,t,3.8,f.wand);
  at(109,324,2.7,()=>drawPaperLionSprite(c,0,0,t*55));
  if(p){
    const x=198+269*(1-(1-p)**2),y=319-99*Math.sin(p*Math.PI);
    for(let j=0;j<33;j++){const v=p-j*.01;if(v>0&&v<.87)star(aqua,198+269*(1-(1-v)**2),300-99*Math.sin(v*Math.PI)+Math.sin(j*13)*19,2+j%5);}
    spirit(c,x,y,t,.5+p*.64,p<.88);
  }
  if(mode==='home')text('✦  Окно домой  ✦',320,341,20,ivory);
}
export function memento(c,f,t){
  const {box,text,star,glow,at,line}=pen(c),h=houses[f.house];
  castle(c,true);box('#08091bc2',0,0,640,360);
  box(h.base,44,31,552,298);box(h.trim,48,35,544,290);box('#141329',50,37,540,286);
  box('#ac794752',57,44,526,272);box('#19162d',59,46,522,268);
  for(let j=0;j<4;j++)star(gold,j%2?583:57,j<2?45:315,10);
  flag(c,131,38,f.house,1.55);text('Х О Г В А Р Т С',372,83,21,h.trim);
  text('27  •  ДЕКАБРЯ  •  2026',373,109,13,mist,'monospace');
  line(h.trim,219,127,529,127);
  text('Аня',373,170,41,ivory);
  text('Факультет — '+h.name,357,203,20,h.trim);
  text('Палочка · '+wands[f.wand].name.toLowerCase(),374,228,17,mist);
  text('Патронус · Сильва',374,251,17,aqua);
  text('Вечерний курс домашних чудес',322,299,18,ivory);
  glow(h.light+'4a',133,232,64);pupil(c,127,277,0,1,f.house,t,3.4,f.wand);
  at(88,276,1.9,()=>drawPaperLionSprite(c,0,0,t*45));
  spirit(c,512,260,t,.73,false);
  if(f.postBest>=12){
    const {poly,ring}=pen(c);
    ring(gold,536,82,24,24,2);
    poly(gold,527,93,525,83,534,70,550,64,547,79,540,80,546,82,537,90);
    line(gold,522,99,540,76,2);
  }
}
