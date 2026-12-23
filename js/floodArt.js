import {brush} from './detourArt.js?v=66';
import {drawAnyaSprite,drawNikitaSprite,drawPaperLionSprite} from './sprites.js?v=57';
import {corgi} from './silvaArt.js?v=62';
import {dot,haze,shape,glint,fish,sky,stamp} from './watercolor.js?v=75';
export const stops=[
 ['Никита',317,'КИНОТЕАТР'],['Сильва',700,'ВНЕ ВРЕМЕНИ'],['Кондукторша',1060,'КОЛЬЦО № 23'],['Органист',1420,'КОНЦЕРТНЫЙ ЗАЛ'],['Нептун',1800,'МАСТЕРСКАЯ']
];
const ink='#11162f',cream='#fff0c8',gold='#ffd07e',mint='#78ebde',red='#d45162',slate='#3c476a',snow='#d8edf8';
export function floodMark(c,t,on){
  const {r,txt,line}=brush(c);
  c.save();c.translate(217,2178);
  r(ink,-34,-33,68,31);r(slate,-31,-30,62,24);
  for(let i=0;i<5;i++)r(on?gold:snow,-27+i*12,-24,7,10);
  shape(c,ink,-40,-32,0,-58,40,-32);r(cream,-37,-33,74,2);
  dot(c,0,-46,10,cream);if(on)haze(c,0,-46,19,gold);
  for(let j=0;j<5;j++)for(let x=-42;x<42;x+=2)r(j%2?'#37899b':'#276180',x,j*3-8+Math.sin(x*.2+t*2+j)*2,2,4);
  line(-4,-6,-4,-27,gold,2);shape(c,snow,-2,-26,13,-9,-2,-9);
  shape(c,ink,-20,-7,20,-7,12,1,-13,1);c.restore();
}
function oval(c,x,y,w,h,col){
  c.fillStyle=col;c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fill();
}
function scaled(c,x,y,s,fn){c.save();c.translate(x,y);c.scale(s,s);fn();c.restore();}
function line(c,x,y,X,Y,col,w=1){
  c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();
}
function grad(c,A,B,y,h){
  const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,A);g.addColorStop(1,B);c.fillStyle=g;c.fillRect(0,y,640,h);
}
function neptune(c,x,y,s,t){
  scaled(c,x,y,s,()=>{
    const {r}=brush(c);
    // Wet feet, striped dressing gown, sea-foam hair and a slightly bent crown.
    for(const a of [-1,1]){
      r('#6c99b1',a*9-4,-10,8,17);r('#86cecb',a*9-4,5+Math.sin(t*2+a)*2,10,6);
      r('#3995a2',a*18-4,-29,9,21);
    }
    r('#16687a',-16,-33,33,29);r('#1a445f',-17,-10,35,8);
    for(let i=-1;i<=1;i++)r('#5fb8bb',i*11,-26,2,17);
    for(let j=0;j<9;j++)dot(c,Math.sin(j*3)*15,-38+Math.cos(j*2)*9,9,'#94d4d8');
    r('#89c8cd',-13,-51,27,22);
    for(const a of [-1,1]){r(ink,a*7-1,-43,3,4);r(snow,a*7-4,-47,8,2);}
    r('#5fabbe',-2,-42,5,7);
    for(let i=-3;i<=3;i++)dot(c,i*4,-21-2*Math.abs(i)+Math.sin(t+i),7,snow);
    r('#824461',-4,-33,8,2);
    shape(c,gold,-13,-52,-18,-65,-6,-58,0,-70,5,-58,16,-66,12,-52);
    dot(c,0,-56,3,red);
    r(gold,-30,-44,2,54);for(let i=-1;i<=1;i++)r(gold,-30+i*7,-58,2,15);
    r(gold,-37,-44,16,2);
  });
}
function skyline(c,t,cam){
  const {r}=brush(c);
  grad(c,'#101735','#705484',0,183);
  for(let i=0;i<83;i++){
    const x=(i*93+900-cam*.09)%697,y=i*31%109;
    if(i%11===0)glint(c,x,y,2+Math.sin(t+i),snow);else r('#eff6ff9e',x,y,1,1);
  }
  const moon=486-cam*.15;
  haze(c,moon,60,104,'#dec1ff');dot(c,moon,60,37,'#ffe7bb');dot(c,moon,59,35,'#fff5cf');
  for(const [x,y,s] of [[-16,9,9],[-8,17,6],[14,-10,7],[6,-19,4],[-20,-13,4]])dot(c,moon+x,60+y,s,'#f3dbb680');
  for(let j=0;j<8;j++){
    const x=(j*173+950-cam*.19+t*2)%840-94;
    oval(c,x,34+j%3*25,72,5,'#c7a6da22');oval(c,x+12,31+j%3*25,31,6,'#edc3cb24');
  }
  for(let i=0;i<42;i++){
    const x=i*31-cam*.34,y=96+Math.cos(i*17)*13;
    if(x< -36||x>640)continue;
    r('#32315a',x,y,32,90);
    for(let j=0;j<4;j++)for(let k=0;k<6;k++)if((j*11+k+i)%4===0)r('#c8898a',x+j*7+2,y+k*7+4,3,3);
  }
  for(const base of [104,913,1638]){
    const x=base-cam*.74;if(x< -80||x>720)continue;
    for(let j=-2;j<=2;j++){
      const u=x+j*24,y=62+Math.abs(j)*22;
      r('#293153',u-13,y,26,164-y);r('#705877',u-13,y,26,4);
      for(let k=0;k<4;k++)r('#c78881',u-9+5*k,y+10,2,28);
    }
    shape(c,ink,x-12,63,x,25,x+12,63);glint(c,x,25,6,'#ff7388');
  }
  for(let j=0;j<14;j++){
    const x=j*172-cam*.92,y=109+Math.sin(j*14)*13;
    if(x< -147||x>730)continue;
    if(j%3===0){
      r('#512c52',x-11,y-21,31,95);
      shape(c,'#126666',x-15,y-20,x+4,y-61,x+25,y-20);glint(c,x+4,y-62,5,red);
      dot(c,x+4,y-8,10,ink);dot(c,x+4,y-8,8,cream);
      line(c,x+4,y-8,x+4,y-14,ink,1.5);line(c,x+4,y-8,x+9,y-7,ink,2);
    }else if(j%3===1){
      for(let k=-1;k<=1;k++){
        const a=x+k*23,b=y+Math.abs(k)*13;
        r('#714057',a-10,b,20,61);dot(c,a,b,12,k===0?'#be7a4c':'#30858a');
        shape(c,k===0?gold:mint,a-10,b-5,a,b-24,a+10,b-5);
        r(gold,a-1,b-31,2,10);r(gold,a-4,b-28,8,2);
      }
    }else{
      r(ink,x-2,49,4,126);r(slate,x-8,76,16,11);r(red,x-2,45,4,4);
      haze(c,x,47,10,red);
    }
  }
  return moon;
}
function character(c,i,x,y,t){
  const {r}=brush(c);
  if(i===4)neptune(c,x,y-4,.93,t);
  else if(i===1)corgi(c,x,y,t*44,-1,'sit',1.25);
  else scaled(c,x,y,1.85,()=>{
    if(i===2)drawAnyaSprite(c,0,0,0,-1);
    else drawNikitaSprite(c,0,0,0,-1);
    if(i===2){
      r('#254969',-7,-23,14,6);r(cream,-7,-19,14,1);r(gold,-1,-22,3,3);
      r('#375b82',-5,-10,11,11);r(gold,-1,-8,1,7);r(red,-6,-11,11,2);
      r('#753931',-7,-5,7,5);r(cream,-5,-7,4,4);
    }
    if(i===3){r(gold,-6,-19,13,3);r(red,-6,-10,13,11);r(ink,-8,-16,3,7);r(ink,6,-16,3,7);}
  });
}
function roof(c,i,x,t,done,level){
  const {r,txt}=brush(c);
  const y=135;
  r(ink,x-76,y,152,level-y);r(['#673954','#1c4862','#705054','#534265','#416674'][i],x-72,y+3,144,level-y-3);
  for(let j=0;j<8;j++){
    const a=x-68+j*17;
    r(ink,a,y+10,14,36);r(done||j%3===0?gold:'#677494',a+2,y+12,10,26);
    r(ink,a+6,y+11,2,29);r(ink,a+1,y+22,11,2);
  }
  r(snow,x-80,y-4,160,6);r(ink,x-68,147,136,18);
  txt(stops[i][2],x,160,12,done?mint:cream);
  if(i===0){r(ink,x+35,92,3,42);r(ink,x+54,92,3,42);r(ink,x+22,95,48,29);r('#be5a7c',x+24,97,44,25);txt('♥',x+46,116,17,cream);}
  if(i===1){r('#904458',x+37,111,27,21);shape(c,ink,x+29,111,x+51,92,x+73,111);r(ink,x+45,117,11,15);}
  if(i===2){r(red,x+24,90,44,40);r(cream,x+26,92,40,36);txt('Т 23',x+46,116,14,ink);}
  if(i===3)for(let j=0;j<5;j++){r(gold,x+34+6*j,127-j*7,4,6+j*7);txt('♪',x+46,89+Math.sin(t*3)*4,19,snow);}
  if(i===4){
    line(c,x+28,132,x+50,72,gold,3);line(c,x+64,132,x+50,72,gold,3);
    r(cream,x+23,77,49,37);dot(c,x+53,91,9,'#ffaf70');r('#5094ad',x+24,100,47,13);
  }
  character(c,i,x-9,127,t);
  if(!done)for(let j=0;j<2;j++)dot(c,x-23+j*16,108+(t*22+j*11)%23,2,mint);
}
export function boat(c,x,y,t,moving){
  const {r}=brush(c);
  c.save();c.translate(Math.round(x),Math.round(y+Math.sin(t*2)*2));c.rotate(Math.sin(t*2)*.025);
  oval(c,0,0,55,7,'#06172da8');
  scaled(c,-9,-11,1.45,()=>drawAnyaSprite(c,0,0,0,1));
  scaled(c,19,-12,1.5,()=>drawPaperLionSprite(c,0,0,t*55));
  shape(c,ink,-52,-20,53,-20,36,0,-34,0);shape(c,'#be4d4d',-47,-17,48,-17,34,-4,-32,-4);
  r(gold,-48,-18,96,3);r('#823541',-39,-10,79,2);
  for(const d of [-1,1]){
    const k=17+Math.sin(t*(moving?6:1))*10;
    line(c,d*7,-21,d*(k+8),6,'#edd3ac',3);line(c,d*k,-3,d*(k+9),7,'#bf8349',5);
    r(mint,d*(k+9)-6,9,14,1);
  }
  c.restore();
}
export function flood(c,t,g){
  const {r,txt}=brush(c),cam=g.cam,level=168+10*g.saved.length;
  const moon=skyline(c,t,cam);
  // Rooftops, power lines and stranded tram.
  for(let i=0;i<19;i++){
    const x=i*122-cam,y=123+(i*69%37);
    if(x< -126||x>660)continue;
    r(i%2?'#303958':'#263857',x,y,124,level-y);r('#9297b2',x,y,123,3);
    for(let j=0;j<7;j++)for(let k=0;k<3;k++){
      if(y+9+16*k<level)r((i+j+k)%3===0?'#f0bc88':'#596784',x+j*17+4,y+6+16*k,9,11);
    }
    r(ink,x+12,y-26,3,26);
    for(let n=0;n<124;n+=3){
      const h=y-21+Math.sin(n*Math.PI/124)*11;
      r(ink,x+12+n,h,3,1);if(n%15===0)r(n%2?gold:red,x+12+n,h+2,3,3);
    }
  }
  stops.forEach(([,u],i)=>{if(u-cam>=-80&&u-cam<=720)roof(c,i,u-cam,t,g.saved.includes(i),level);});
  grad(c,'#34759a','#102549',level,360-level);
  for(let y=0;y<360-level;y+=3){
    c.globalAlpha=.4-y*.0016;
    c.drawImage(c.canvas,0,Math.max(1,level-1-Math.floor(y*.74)),640,1,Math.sin(y*4+t*2)*(1+y*.04),level+y,640,3);
  }
  c.globalAlpha=1;
  for(let j=0;j<340;j++){
    const y=level+1+j*23%(359-level),x=(j*83+2300-cam*.7+Math.sin(j+t*2)*6)%660;
    r(j%2?'#a1edff51':'#1737666b',x,y,3+j%19,1);
  }
  for(let i=0;i<50;i++)r('#ffe8b478',moon+Math.sin(i*42+t)*(.88*i+2)-12,level+i*3,6+i%23,1);
  for(let j=0;j<8;j++){
    const x=j*337+123-cam,y=level+19;
    if(x< -80||x>720)continue;
    if(j%3===1){
      r('#b93f55',x-46,y-35,90,36);r(cream,x-47,y-37,93,4);
      for(let n=0;n<6;n++)r('#264260',x-41+n*14,y-28,11,17);
      r(gold,x-44,y-9,87,2);
    }else{
      r(ink,x,y-58,4,66);r(gold,x-5,y-64,14,16);r(ink,x-8,y-68,20,4);haze(c,x,y-55,31,gold);
    }
  }
  for(let i=0;i<7;i++){
    const x=(i*383+t*6+2220)%2200-cam,y=308+Math.sin(t+i*13)*11;
    if(i%2)fish(c,x,y,'#ffb875',t);else{r(cream,x-14,y,28,2);shape(c,snow,x-13,y,x,y-17,x+11,y);}
  }
  stops.forEach(([name,u],i)=>{
    const x=u-cam;if(x< -25||x>665)return;
    const color=i===4&&g.saved.length<4?'#a9b5d3':g.saved.includes(i)?mint:gold;
    const w=30+name.length*9;
    r(ink,x-w/2,36,w,26);txt((g.saved.includes(i)?'✓ ':'')+name,x,54,15,color);
    if(g.target?.i===i)glint(c,x,72,8,cream);
  });
  boat(c,g.x-cam,g.y,t,g.moving);
  if(g.mode==='sea'){
    r(ink,94,331,452,23);r('#63769a',114,342,412,2);
    stops.forEach(([,u],i)=>dot(c,114+u/5,343,5,g.saved.includes(i)?mint:gold));
    glint(c,114+g.x/5,343,9,cream);
  }
}
export function backdrop(c,t){
  grad(c,'#14152f','#394969',0,360);
  for(let i=0;i<42;i++)glint(c,i*119%640,10+i*67%340,1.7+Math.sin(t+i),'#a2bfef');
}
export function rooftop(c,t){
  const {r,txt}=brush(c);
  skyline(c,t,930);grad(c,'#35486c','#141832',170,190);
  for(let i=0;i<42;i++)r('#99cce566',i*91%640,174+i*13%135,45,2);
  r(ink,0,234,385,126);r(snow,0,224,385,12);r('#0b1126',0,240,385,6);
  for(let j=0;j<6;j++)r(j%2?gold:slate,12+j*64,257,43,78);
  neptune(c,279,215,1.9,t);boat(c,494,271,t,false);
  line(c,35,221,107,48,gold,6);line(c,172,221,107,48,gold,6);
  r(cream,25,68,156,111);r('#577799',31,74,144,99);
  dot(c,129,111,22,gold);r('#2a456c',31,134,144,39);
  fish(c,68+Math.sin(t)*9,150,gold,t);
  for(let j=0;j<5;j++)r([mint,gold,red,snow,slate][j],38+j*24,190,20,34);
}
export function opening(c,t,g,render){
  const {r,txt}=brush(c);
  sky(c,1);r('#484c69',0,235,640,125);
  for(let j=0;j<2;j++){
    const x=j*528;
    r('#815069',x,92,112,150);r(cream,x,87,112,6);
    for(let i=0;i<3;i++)for(let k=0;k<5;k++){
      const u=x+6+i*36,v=101+k*28;
      r(ink,u,v,26,22);r(gold,u+2,v+2,22,18);r(ink,u+12,v,2,22);
    }
  }
  r(ink,111,18,418,231);r(gold,116,23,408,221);
  c.save();c.translate(121,28);c.scale(398/640,211/360);render(c,g.art,t);c.restore();
  r(cream,0,247,640,36);r(ink,0,333,640,3);r(ink,0,346,640,3);
  for(let j=0;j<19;j++){const x=j*36;glint(c,x,12+Math.sin(t+j)*8,6,j%2?red:cream);}
  [0,1,2,3].forEach((i)=>character(c,i,146+i*65,265-Math.abs(Math.sin(t*4+i))*6,t));
  scaled(c,408,268,2.1,()=>drawAnyaSprite(c,0,0,0,-1));
  scaled(c,455,266,2,()=>drawPaperLionSprite(c,0,0,t*50));
  neptune(c,567,254,1.45,t);
  line(c,561,207,567,211,'#7c3149',3);line(c,567,211,574,206,'#7c3149',3);
  for(let j=0;j<54;j++)r([gold,cream,red,mint][j%4],(j*145+Math.cos(t*2+j)*6)%640,(t*43+j*107)%300,4,5);
  const x=(t*83)%965-255;
  r(ink,x,293,206,46);r(red,x+3,295,200,40);r(cream,x,291,206,6);
  for(let i=0;i<8;i++){r(ink,x+5+i*24,301,22,23);r(gold,x+7+i*24,303,18,18);}
  r(ink,x+134,301,58,22);txt('№ 23',x+163,318,15,cream);
  for(let j=0;j<4;j++)dot(c,x+22+j*53,337,6,ink);
}
export function puzzle(c,t,g){
  backdrop(c,t);
  const {r,txt}=brush(c);
  if(g.i===0){
    txt('КОТ     ↔     ПЁС',320,32,19,cream);
    for(let j=0;j<9;j++){
      const x=238+j%3*82,y=83+Math.floor(j/3)*82;
      r(j===g.cursor?gold:slate,x-40,y-40,80,80);r('#233858',x-37,y-37,74,74);
      for(const d of g.paths[j]){
        const a=d*Math.PI/2;
        line(c,x,y,x+Math.sin(a)*41,y-Math.cos(a)*41,ink,23);
        line(c,x,y,x+Math.sin(a)*41,y-Math.cos(a)*41,g.lit.has(j)?mint:'#bd966e',16);
      }
      dot(c,x,y,10,g.lit.has(j)?mint:gold);dot(c,x,y,4,ink);
    }
    stamp(c,8,141,148,22,1,t);dot(c,155,167,15,'#ed984e');
    shape(c,'#ed984e',141,163,141,144,151,154,161,154,168,144,168,163);
    for(const x of [149,161])dot(c,x,164,2,ink);
    r(gold,169,159,29,12);r(gold,443,159,30,12);corgi(c,509,176,t*48,-1,'sit',1.8);
    txt('Нажми на плитку, чтобы повернуть мостик',320,325,15,cream);
  }else if(g.i===1){
    grad(c,'#316280','#132e59',0,360);
    for(let j=0;j<24;j++)stamp(c,7,30+j*114%640,j*73%360,9,4,t);
    g.grid.forEach((row,j)=>[...row].forEach((v,i)=>{
      const x=140+i*60,y=58+j*60;
      r('#20325199',x-28,y-28,56,56);
      if(v==='#'){oval(c,x,y+4,26,15,slate);oval(c,x,y,26,15,snow);r('#b7cde8',x-16,y,21,4);}
      if(v==='*'&&!g.food.includes(j*7+i)){
        haze(c,x,y,29,gold);line(c,x-13,y+8,x+13,y-8,cream,14);
        line(c,x-13,y+8,x+13,y-8,red,9);glint(c,x+16,y-14,6,gold);
      }
    }));
    const x=140+g.dx*60,y=58+g.dy*60;
    oval(c,x,y+12,25,8,'#e1aa56');corgi(c,x,y+10,t*44,g.dir,'sit',1.12);
    txt('Сосиски  '+g.food.length+' / 3',320,345,17,gold);
  }else if(g.i===2){
    txt('ПОСЛЕДНИЙ ТРАМВАЙ   /   № 23',320,38,19,gold);
    g.pieces.forEach((n,j)=>{
      const x=68+j%3*169,y=55+Math.floor(j/3)*128;
      r(g.selected===j?gold:ink,x-3,y-3,169,128);
      c.drawImage(g.poster,n%3*165,Math.floor(n/3)*124,165,124,x,y,163,122);
      r(ink,x+4,y+4,21,21);txt(j+1,x+14,y+20,14,cream);
    });
    txt('Мест на схеме   '+g.pieces.filter((v,j)=>v===j).length+' / 6',320,338,16,mint);
  }else{
    txt('Свет в конце такта',320,42,23,cream);
    const colors=[mint,gold,'#e38bb5','#b4a0f4'];
    for(let i=0;i<4;i++){
      const x=145+i*116,col=colors[i],active=g.flash===i;
      for(let j=-1;j<2;j++){
        const h=93+32*Math.sin(i+j);
        r(gold,x+j*23-9,181-h,18,h);r(cream,x+j*23-6,181-h,4,h);r(ink,x+j*23-7,161,13,6);
      }
      if(active)haze(c,x,186,95,col);
      r(active?cream:col,x-53,186,106,82);r(ink,x-49,190,98,74);
      txt(['До','Ми','Соль','Ля'][i],x,238,23,active?cream:col);
    }
    g.seq.forEach((v,j)=>dot(c,320+(j-(g.seq.length-1)/2)*35,310,9,j<g.hit?colors[v]:slate));
  }
}
export function tramPoster(){
  const cv=document.createElement('canvas');cv.width=495;cv.height=248;
  const c=cv.getContext('2d'),{r,txt}=brush(c);
  grad(c,'#342262','#fea196',0,248);dot(c,388,65,41,cream);
  for(let j=0;j<15;j++){
    const y=76+Math.sin(j*21)*21;
    r(slate,j*36,y,34,152);for(let n=0;n<3;n++)r(gold,j*36+n*9+4,y+8,6,8);
  }
  r('#a42d48',49,99,397,101);r(cream,45,93,401,12);
  for(let i=0;i<8;i++){r(ink,58+48*i,110,43,52);r(gold,62+48*i,115,35,41);}
  r(cream,49,173,397,12);r(ink,350,112,83,48);txt('№23',392,144,23,cream);
  for(let x=0;x<495;x++){const y=204+14*Math.sin(x/64);r(mint,x,y,1,8);if(x%100===44)dot(c,x,y+4,10,cream);}
  line(c,194,93,234,33,ink,4);line(c,234,33,295,92,ink,4);r(ink,0,30,495,4);
  return cv;
}
