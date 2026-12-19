import {brush} from './detourArt.js?v=66';
import {drawPaperLionSprite} from './sprites.js?v=57';
import {corgi} from './silvaArt.js?v=62';

const red='#b44346',ink='#272234',gold='#ffd07e',paper='#fff2d6',white='#fffcf4',brown='#805242',wood='#b67a50',sage='#576f68';
const spines=['#bad2c0','#bf6255','#edb856','#434d65','#8caeac','#6c3839','#d6ae88','#393a50','#d1d6de'];
export const palettes=[
 ['Еловая','#0c4d42','#369270','#70c895'],
 ['Гранатовая','#922735','#e15243','#ff9d67'],
 ['Полуночная','#162951','#33549a','#729cd2'],
 ['Медовая','#a85819','#eea841','#ffdc7f'],
 ['Снежная','#b0afbf','#ede5dd','#fffdf7'],
 ['Родонитовая','#913b5e','#d5779c','#ffbed6']
];
function poly(c,fill,pts){
  c.fillStyle=fill;c.beginPath();for(const [x,y] of pts)c.lineTo(x,y);c.closePath();c.fill();
}
function gradient(c,x,y,w,h,top,bottom){
  const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,top);g.addColorStop(1,bottom);c.fillStyle=g;c.fillRect(x,y,w,h);
}
function oval(c,x,y,w,h,col){
  const {r}=brush(c);
  for(let i=-h;i<=h;i++){
    const d=Math.round(w*Math.sqrt(1-i*i/(h*h)));r(col,x-d,y+i,d*2,1);
  }
}
export function folded(c,x,y,size,color,rotation=0,points=6,spread=1){
  const cols=palettes[color],angle=Math.PI*2/points;
  c.save();c.translate(x,y);c.scale(spread,1);c.rotate(rotation);
  for(let i=0;i<points;i++){
    const radius=size*(i%2 ? .94 : 1);
    const h=Math.tan(angle/2)*size*.32;
    poly(c,cols[1],[[0,0],[size*.32,h],[radius,0]]);
    poly(c,cols[i%2?2:3],[[0,0],[size*.32,-h],[radius,0]]);
    poly(c,'#fff7c825',[[0,0],[radius,0],[radius*.32,1]]);
    c.rotate(angle);
  }
  c.restore();
}
export function decorations(c,stars,t,active=-1){
  const {r,glow}=brush(c);
  stars.forEach((s,i)=>{
    const swing=Math.sin(t*.86+i)*.15;
    r('#554735aa',s.x,2,1,s.y-s.size+2);
    r('#ffeacc77',s.x+1,2,1,s.y-s.size+2);
    if(active===i)glow(s.x,s.y,35,'#ffd678db');
    c.save();c.globalAlpha=.3;
    folded(c,s.x+3,s.y+4,s.size,s.color,s.angle+swing,s.points,.91);c.restore();
    folded(c,s.x,s.y,s.size,s.color,s.angle+swing,s.points,.92+Math.cos(t+i)*.08);
  });
}
export function homeMarker(c,done,t){
  const {r,glow}=brush(c);
  c.save();c.translate(391,1825);
  r('#6c84a8',-38,1,79,6);r('#353544',-35,-63,71,66);
  r('#a09589',-34,-62,61,62);r('#706979',27,-62,8,62);
  for(let j=0;j<4;j++)for(let i=0;i<4;i++){
    const x=-30+i*14,y=-57+j*15;
    r('#e2d5bc',x,y,11,11);r((i+j)%3===1?gold:ink,x+1,y+1,9,9);r('#73545a',x+5,y,1,11);
  }
  r(ink,-14,-13,15,16);r(white,-18,-15,23,3);
  r('#56464f',-38,-67,76,6);r(white,-39,-69,78,4);
  r(gold,-16,-42,25,11);glow(-4,-38,20);
  if(done)for(let i=0;i<3;i++)folded(c,-12+i*9,-37,5,i,t*.04);
  c.restore();
}
export function lighthouseStars(c,stars,t){
  if(!stars?.length)return;
  const {line}=brush(c);line(365,1931,431,1931,ink);
  stars.slice(0,6).forEach((s,i,all)=>{
    const x=370+Math.round(54*(i+.5)/all.length),y=1943+(i%2)*6;
    line(x,1931,x,y,ink);folded(c,x,y,8,s.color,s.angle+.12*Math.sin(t+i),s.points);
  });
}
function shelf(c,x,y,n,w,h){
  const {r}=brush(c);
  for(let j=0;j<n;j++){
    const a=spines[(j*5+n)%9],b=h-(j*11+n)%6;
    r(a,x+j*w,y-b,w-1,b);r('#372f3c55',x+j*w,y-3,w-1,2);
    r(j%2?paper:ink,x+j*w+1,y-b+2,w-3,1);
  }
}
function pile(c,x,y,n,w){
  const {r}=brush(c);
  for(let i=0;i<n;i++){
    const left=x+(i*17+n)%7-3;
    r(spines[(i+n*3)%9],left,y-3-i*3,w-i%7,3);r('#f4ddbc',left+3,y-2-i*3,w-10,1);
  }
}
function roomBase(c){
  const {r,disk,line}=brush(c);
  gradient(c,0,0,480,156,'#cec4ad','#a6968a');
  for(let i=0;i<18;i++)for(let j=0;j<6;j++){
    const x=5+i*28,y=j*27+9;
    for(let k=0;k<33;k++)r('#73555027',x+k*.44*Math.cos(k/4),y+k*.44*Math.sin(k/4),1,1);
  }
  r('#f2e6cc',0,0,480,5);r(brown,0,152,480,6);
  for(let row=0;row<12;row++){
    r(['#ad754e','#b88155','#bb865f'][row%3],0,158+row*10,480,10);
    for(let j=0;j<8;j++){
      const x=j*85-(row*29)%79;
      r('#6c463839',x,158+row*10,1,10);
      r('#edb78050',x+5,162+row*10,60,1);
      r('#64363522',x,167+row*10,85,1);
    }
  }
  r('#683b3c55',137,187,264,75);r('#703e40',134,185,264,74);
  r('#e1b080',138,189,256,66);r('#773e43',140,191,252,62);
  for(let i=0;i<24;i++)for(const y of [195,249]){disk(145+10*i,y,2,'#d7a671');r('#5e4249',144+i*10,y,3,1);}
  for(let j=0;j<4;j++)for(let k=0;k<14;k++){
    const x=150+k*18+j%2*8,y=203+j*13;
    for(let n=-4;n<=4;n++)r('#a06756',x-4+Math.abs(n),y+n,9-Math.abs(n)*2,1);
    r('#efc089',x-1,y-1,3,3);
  }
  // White shelves, record sleeves, two decks and yellow-cone monitors.
  r('#503d3780',163,90,120,75);r('#e3d6c3',160,88,117,73);
  for(let row=0;row<2;row++)for(let k=0;k<4;k++){
    const x=164+28*k,y=93+32*row;
    r('#5c4d4a',x,y,25,28);
    if(k===0&&row===0)pile(c,x+3,y+28,7,21);
    else for(let j=0;j<10;j++){
      const a=x+1+j*2;
      line(a,y+27,a+(k===2?5:1),y+(j%4),spines[(k*7+row+j)%9],j%4?1:2);
    }
  }
  for(const x of [180,230]){
    r('#151a25',x,79,43,9);r('#5a5653',x,78,43,3);
    oval(c,x+19,78,16,3,ink);oval(c,x+19,78,5,1,'#eed699');
    r('#a5a095',x+35,74,2,6);line(x+35,74,x+26,77,creamColor);
  }
  for(const x of [168,258]){
    r(ink,x+7,51,2,36);r('#242028',x-6,32,28,34);r('#36303a',x-4,33,23,30);
    disk(x+7,53,9,'#171421');disk(x+7,53,7,'#e6b23c');disk(x+7,53,3,ink);
    disk(x+7,40,4,ink);disk(x+7,40,1,'#898580');
  }
  r('#eadfc9',279,17,57,145);r('#beb0a1',281,22,52,136);
  for(let i=0;i<5;i++){
    r('#594544',284,22+i*23,47,20);
    shelf(c,285,42+i*23,9,5,19);
  }
  r('#e9decc',282,135,51,24);r('#8f7a6a',297,144,20,2);
  pile(c,284,17,4,38);
  pile(c,198,74,5,30);pile(c,226,75,8,31);
  // Penguin's house and the little red figurine.
  r(creamColor,310,95,20,16);line(308,95,320,86,white,2);line(320,86,330,95,white,2);
  disk(319,102,4,ink);r(white,318,101,3,5);r(gold,321,100,2,1);
  r(red,315,51,9,11);disk(319,50,5,'#893742');r('#fedabe',316,49,6,6);
  // TV cabinet, console, controllers and the postcard wall.
  r('#f3e7d2',337,125,81,35);r('#8c7564',340,130,74,15);
  pile(c,342,145,4,30);r(ink,380,137,28,7);r('#b7c5c6',384,139,17,1);
  r(ink,350,66,68,58);r('#3d4453',353,69,62,52);
  for(let i=0;i<6;i++)r('#6c76805e',355+i*10,69,4,52);
  r(ink,339,87,9,38);r(white,338,84,3,40);r(white,346,86,3,38);r('#449cda',341,91,1,29);
  for(let i=0;i<4;i++){
    const x=339+i*20,y=17+(i%2)*18;
    r('#605341',x+2,y+2,18,24);r(white,x,y,18,24);
    r([sage,'#bd7168','#ddaf6b','#393751'][i],x+2,y+2,14,20);disk(x+8,y+12,5,i%2?gold:'#f4cfc5');
    line(x+3,y+19,x+14,y+4,ink);
  }
  r('#73604c',421,23,59,137);r('#e0ac71',426,28,54,130);
  r('#98684c',426,126,54,32);r('#5d4445',465,27,15,100);
  for(let i=0;i<3;i++)line(426,128+i*10,479,128+i*10,brown);
  r(paper,430,54,30,24);r('#dfc7a6',440,52,10,3);disk(438,62,4,gold);
  r('#b68aaf',435,69,20,2);r('#67909a',439,73,11,1);
  // Floor lamp, reading corner, patterned coverlet.
  r(ink,140,68,2,92);oval(c,141,161,13,3,ink);
  for(let j=0;j<16;j++)r('#f8dfac',125+j*.45,76-j,32-j*.9,1);
  r('#6f4a45',14,151,108,68);r('#c28e83',11,145,108,67);
  r('#9b6a63',9,135,112,29);r('#bd8077',11,136,107,21);
  r('#26374c',18,153,95,52);
  for(let i=0;i<6;i++)for(let j=0;j<4;j++){
    const x=25+i*15,y=159+j*12;disk(x,y,4,'#a15055');disk(x+2,y,2,creamColor);r('#6c9484',x+3,y+3,4,2);
  }
  r('#818591',57,177,57,33);for(let i=0;i<5;i++)r('#655f72',63+i*11,177,1,33);
  for(const x of [11,111])r('#b27771',x,147,10,66);
  // Wine-red electric guitar on its stand.
  line(301,151,282,172,ink,3);line(301,151,319,172,ink,3);
  for(let y=-14;y<17;y++){
    const w=10+Math.round(3*Math.cos(y/3));
    r('#371828',300-w,139+y,w*2,1);r('#642431',301-w,139+y,w*2-4,1);
  }
  r('#241926',294,121,13,32);r('#4d332c',297,78,6,57);
  r('#ccaa75',297,70,7,11);r('#d9b677',300,66,6,9);
  for(let i=0;i<11;i++)r('#b09072',297,83+4*i,6,1);
  for(let i=0;i<3;i++)r('#dfbd99',298+2*i,80,1,67);
  r('#b4b1a1',295,146,11,3);r('#b6936b',306,142,2,2);
  // The dog bed and the braided toy.
  oval(c,199,172,42,12,'#665353');oval(c,199,170,41,10,'#b3a5a0');oval(c,199,169,32,7,'#8e817f');
}
const creamColor=paper;
function windowView(c,t,weather){
  const {r,disk,glow}=brush(c),evening=weather===2;
  r('#705249',12,16,115,119);
  gradient(c,17,21,105,106,evening?'#171a41':weather===1?'#647991':'#82b2d8',evening?'#cc8394':'#f9dfbc');
  if(weather!==1){disk(96,44,10,creamColor);glow(96,44,24);}
  for(let i=0;i<8;i++){
    const x=17+i*13,y=70+i*11%21;r('#45566e',x,y,13,126-y);
    for(let k=0;k<8;k++)r((i+k)%3?gold:'#313650',x+2+k%2*6,y+4+Math.floor(k/2)*8,3,4);
  }
  for(let i=0;i<(weather===4?175:65);i++){
    const x=19+(i*47+t*(weather===4?96:4))%100,y=23+(i*59+t*(weather===1?80:weather===4?56:11))%96;
    if(weather!==0)r('#fff8e9ba',x,y,weather===4?3:1,weather===1?5:1);
  }
  for(const x of [15,66,119])r(paper,x,19,4,109);
  r(white,15,53,107,4);r('#fff5db',11,125,115,6);
  for(const x of [4,108]){
    r('#ece2c7ee',x,12,25,121);
    for(let i=0;i<4;i++)r('#94786945',x+2+i*6,12,2,121);
    for(let j=0;j<12;j++){
      const dx=x+12+Math.sin(j)*4;disk(dx,19+j*10,2,j%2?'#94595a':'#64755f');
      r('#6f805e',dx+3,17+j*10,3,2);
    }
  }
  r('#795444',2,10,134,3);
}

export function homeAnya(c,x,y,frame,dir,loose){
  const {r,disk}=brush(c);
  c.save();c.translate(Math.round(x),Math.round(y));
  oval(c,0,1,10,3,'#21152f4a');
  for(const s of [-1,1]){
    const dy=(s<0?frame===1:frame===3)?-2:0;
    r('#272534',s*3-3,-13,6,13+dy);r('#514653',s*3-2,-10,1,8);
    r('#efbc99',s*3-2+dir,dy,5,2);
  }
  c.translate(0,frame%2?-1:0);
  r('#592f2b',-7,-31,14,13);
  if(!loose)disk(-dir*6,-31,4,'#653530');
  else r('#713d2d',-9,-27,18,12);
  r('#f3c5a5',-6,-30,12,10);r('#e4aa93',-3,-21,6,4);
  r('#824b33',-6,-32,12,3);
  for(let j=0;j<4;j++)r('#9e6544',-6+j,-29-j,3,3);
  for(const dx of [-4,2])r(ink,dx+(dir>0?1:0),-26,2,2);
  r('#aa5758',-1,-22,3,1);
  r('#f4e3d3',-9,-19,18,7);r(white,-7,-19,14,13);r('#d6bfb8',-7,-7,14,2);
  r('#e5b69a',-9,-12,2,7);r('#e5b69a',7,-12,2,7);
  r('#6897b9',2,-16,3,3);r('#87b7cf',3,-17,1,5);
  c.restore();
}
export const places=[
  ['paper','Бумага',224,204,36,230],['window','Окно',62,73,45,145],
  ['vinyl','Винил',216,78,32,175],['books','Книги',278,39,26,178],
  ['guitar','Гитара',302,130,23,178],['bear','Мишка',290,78,17,181],
  ['tv','Телевизор',383,94,32,178],['door','Королевство',445,74,25,168],
  ['rest','Диван',64,178,42,224],['toy','Канат',365,217,23,234],
  ['lamp','Торшер',141,70,19,175],['mirror','Зеркало',453,210,22,244]
];
let wallpaper;
export function apartment(c,t,f,hero,dog,mode,focus,edit,goal=-1){
  const {r,disk,glow,line,txt}=brush(c);
  if(!wallpaper){
    wallpaper=document.createElement('canvas');wallpaper.width=480;wallpaper.height=270;
    roomBase(wallpaper.getContext('2d'));
  }
  c.drawImage(wallpaper,0,0);
  windowView(c,t,f.weather);
  const rest=mode==='rest'||mode==='note'||mode==='keepsake';
  r('#785047',434,178,38,61);r('#636073',437,181,32,54);
  for(let i=0;i<5;i++)line(440,202+i*3,466,185+i*3,'#bbbcc3',1);
  if(f.blanket){
    r('#306876',16,164,101,44);
    for(let i=0;i<10;i++)r('#428b92',22+i*10,165,3,42);
    for(let i=0;i<4;i++)r('#e1b481',16,166+i*12,101,2);
    for(const x of [22,85]){r('#a24a4d',x,143,23,23);r('#efb970',x+4,147,15,15);disk(x+11,154,5,'#914354');}
  }
  if(f.tv){
    gradient(c,353,69,62,52,'#1c2555','#e7a372');disk(397,82,6,gold);
    for(let i=0;i<6;i++)r('#292637',354+i*10,98+i*17%13,10,23-i*17%13);
    r(creamColor,355+(t*11)%49,108,8,2);
  }
  if(f.vinyl){
    r('#ffe896',179,86,3,1);r('#ffe896',230,86,3,1);
    for(let j=0;j<4;j++)txt('♪',180+j*25+Math.sin(j+t)*4,71-(j*9+t*8)%36,11,ink);
  }
  if(f.crystal){
    line(82,13,82,69,ink);poly(c,'#d7ffff',[[82,64],[88,70],[82,81],[76,70]]);
    if(f.weather===0)for(let k=0;k<6;k++)for(let j=0;j<19;j++)
      r(['#997ae9','#5ac9ff','#71e7c7','#f7e563','#f5a444','#ff757f'][k],125+j+Math.sin(t)*3,102+k*2+Math.cos(j/5)*3,1,2);
  }
  if(f.tree){
    r('#6d4031',393,144,14,35);
    for(let i=0;i<42;i++){
      const w=2+Math.floor(i*.38)+i%13*.47;
      r(i%13>10?'#173f39':'#225745',400-w,124+i,w*2,1);
      r('#438261',400-w,124+i,w*.63,1);
    }
    for(let i=0;i<16;i++)disk(400+Math.cos(i*13.4)*(i+1),132+i*2,2,i%2?gold:red);
    folded(c,400,123,8,3,t*.04);
  }
  // Round table, scissors, three squares and an evening cup.
  for(const x of [196,249])r('#684b41',x,204,4,28);
  oval(c,223,204,42,15,'#af8870');oval(c,223,201,42,15,white);
  r('#aa3c37',205,194,16,13);r('#275c57',211,196,16,13);r('#395786',217,198,16,13);
  line(237,196,247,205,ink);line(237,203,247,196,ink);
  disk(237,196,2,red);disk(237,203,2,red);
  if(rest)homeAnya(c,65,167,0,1,f.loose);
  if(rest){r('#292c3c',58,165,15,6);r(paper,54,151,23,9);r('#a7927c',65,151,1,9);}
  else homeAnya(c,hero.x,hero.y,hero.frame,hero.dir,f.loose);
  drawPaperLionSprite(c,257,194,t*52);
  if(!dog.play)for(let j=0;j<23;j++)r(j%2?white:'#b64149',342+2*j,217+Math.sin(j*.55)*3,3,4);
  corgi(c,dog.x,dog.y,t*46,dog.dir,dog.pose,.9);
  if(dog.play)for(let j=0;j<15;j++)r(j%2?white:'#b64149',dog.x+dog.dir*(16+j*2),dog.y-11+Math.sin(j+t*8)*2,3,3);
  // Three light settings, with the lamp, bear and garland independently switched.
  if(f.light!==0)r(f.light===1?'#361f3669':'#11152cb0',0,0,480,270);
  if(f.light===1){glow(142,77,124,'#ffb544cc');glow(139,113,68,'#ffde9566');}
  if(f.tv)glow(380,90,54,'#9bcbff66');
  if(f.candle){
    r('#ecce92',195,189,7,12);disk(198,187,2,white);glow(198,186,32+Math.sin(t*7)*2,'#ffac34ca');
  }
  const shade=f.bear?'#fffbd9':'#c9b8a6';
  disk(290,78,6,shade);disk(286,71,2,shade);disk(294,71,2,shade);r(shade,284,78,13,8);
  r(ink,287,76,1,1);r(ink,292,76,1,1);r(ink,289,78,2,1);
  if(f.bear)glow(290,78,27,'#ffcd70dd');
  if(f.garland){
    for(let x=0;x<480;x++){
      const y=6+Math.abs(Math.sin(x*Math.PI/120))*20;
      r('#554136',x,y,1,1);
      if(x%12===5){
        const color=(x%24===5)?'#e0f7e4':creamColor;
        r(color,x-1,y,3,4);glow(x,y,10+Math.sin(x+t*2)*2,'#ffc556aa');
      }
    }
  }
  decorations(c,f.stars,t,edit);
  if(mode==='room'){
    if(focus>=0&&focus!==goal){
      const [,label,x,y]=places[focus],w=label.length*6+10,px=Math.min(480-w/2-2,x);
      r(ink,px-w/2,y-33,w,13);txt(label,px,y-23,9,gold);
    }
    if(goal>=0){
      const [id,label,x,y]=places[goal],py=y-41+Math.sin(t*3)*2;
      if(id==='rest'){
        r(white,52,170,26,16);line(52,170,65,180,brown);line(65,180,77,170,brown);disk(65,180,3,red);
      }
      glow(x,y,36,'#ffba4699');
      const w=label.length*7+27;
      r(ink,x-w/2-2,py-12,w+4,23);r(gold,x-w/2,py-10,w,19);
      txt('★ '+label,x,py+3,11,ink);
      poly(c,gold,[[x-6,py+9],[x+6,py+9],[x,py+16]]);
      for(let j=0;j<4;j++){
        const a=t*.7+j*Math.PI/2;
        star(c,x+Math.cos(a)*25,y+Math.sin(a)*17,white);
      }
    }
  }
}

export function eveningArt(c,mode,t,pull,stars,elapsed){
  const {r,disk,txt,line,glow}=brush(c);
  if(mode==='keepsake'){
    r('#17112a66',0,0,480,270);
    const k=Math.min(1,elapsed/1.35);
    for(const [i,s] of stars.slice(0,3).entries()){
      const x=s.x+(240-s.x)*k,y=s.y+(107-s.y)*k+Math.sin(k*Math.PI)*(43-i*39);
      glow(x,y,32,'#ffcf88c0');folded(c,x,y,14,s.color,t*.4+i);
    }
    if(k===1){
      glow(240,107,105,'#ffbe64be');
      for(let j=0;j<21;j++){
        const a=j*2.4+t*.1,d=49+j*2;
        star(c,240+d*Math.cos(a),107+d*.78*Math.sin(a),j%2?white:gold);
      }
      folded(c,240,107,44,3,-Math.PI/2+.06*Math.sin(t),6);
      r(ink,167,174,146,23);txt('★  19 декабря  ★',240,190,13,gold);
    }
    return;
  }
  if(!['needle','cord','envelope'].includes(mode))return;
  r('#181221b0',0,0,480,270);glow(240,135,182,'#ffc980aa');
  if(mode==='needle'){
    r('#281f30',79,23,330,232);r(wood,83,27,322,218);r('#bd8360',86,30,316,212);
    for(let i=0;i<18;i++)r('#966041',91,34+i*12,307,1);
    disk(200,135,103,ink);disk(200,135,99,'#dfcdb2');
    for(let i=97;i>=32;i-=4){disk(200,135,i,'#191826');disk(200,135,i-1,'#302d40');}
    disk(200,135,31,red);disk(200,135,6,paper);disk(200,135,3,ink);
    for(let i=0;i<6;i++)r('#ffb795',188,114+i*2,24,1);
    disk(351,72,23,ink);disk(351,72,16,paper);disk(351,72,12,brown);
    const x=345-pull,y=197-pull*.45;
    line(348,69,x-2,y,ink,8);line(349,70,x-1,y,white,4);
    r(ink,x-12,y-11,24,30);r(red,x-10,y+9,20,7);
    glow(x,y,33,'#ffcf70aa');glow(262,158,24,'#ffbf57bb');star(c,262,158,white);
    if(!pull)txt('←',305+Math.sin(t*4)*4,185,24,gold);
  }else if(mode==='cord'){
    glow(220,100,170,'#ffb25acc');
    r(ink,213,101,12,153);r(wood,215,101,4,153);
    poly(c,paper,[[167,24],[271,24],[306,112],[132,112]]);
    for(let i=0;i<13;i++)line(168+i*8.5,26,135+i*14,110,'#efc68b',2);
    r('#c89057',132,110,175,5);
    const y=170+pull;
    line(279,115,279,y-12,gold,2);glow(279,y,40,'#ffcd6bbe');
    disk(279,y,15,gold);disk(279,y,10,ink);
    if(!pull)txt('↓',279,219+Math.sin(t*4)*4,25,paper);
  }else{
    r('#271d2d',144,84,194,122);r('#f2cc97',145,78,190,120);
    poly(c,paper,[[145,78],[335,78],[240,148]]);
    line(145,198,218,134,wood);line(335,198,262,134,wood);
    glow(240,143,42,'#ffcc6ece');disk(240,143,19,'#80283b');disk(240,141,17,red);
    disk(240,145,6,paper);
    for(let i=0;i<4;i++)disk(231+i*6,137-(i%3?4:0),2,paper);
    txt('Ане',179,184,14,brown);
    corgi(c,373,202,t*36,-1,'sit',1.8);
  }
}

export const corners=[[0,-1],[1,0],[0,1],[-1,0]];
export function workshop(c,t,p,drag,opening=1){
  const {r,disk,txt,line,glow}=brush(c);
  const colors=palettes[p.color],size=102;
  r('#a36445',0,0,480,270);
  for(let i=0;i<9;i++){
    r(i%2?'#b47a54':'#bb815a',0,i*32,480,31);
    for(let j=0;j<4;j++)r('#e7aa7850',i*19+j*141-85,i*32+4+j*6,110,1);
  }
  for(const [x,y,a] of [[45,62,-.16],[58,72,.17],[52,80,-.04]]){
    c.save();c.translate(x,y);c.rotate(a);r('#572c3555',-31,-32,66,69);r(palettes[(y+1)%3][2],-32,-34,65,66);c.restore();
  }
  disk(422,56,28,'#4e2f2c77');disk(418,51,28,paper);disk(418,51,21,'#dfbe95');disk(418,51,19,'#664031');
  r(creamColor,440,48,13,6);r(white,409,38,10,1);
  for(let j=0;j<6;j++)r('#fff4d27a',417+Math.cos(j+t)*4,32-(j*5+t*9)%30,3,5);
  for(let j=0;j<2;j++){disk(398+j*27,220,12,red);disk(398+j*27,220,8,'#bc8358');}
  line(398,211,438,158,'#bac2c8',4);line(425,211,389,162,'#4c505c',4);disk(412,193,4,gold);
  for(let j=0;j<5;j++)r('#ede3ca',24+j,199+j*4,68,4);
  txt('НИТЬ',59,237,10,paper);
  c.save();c.translate(237,132);
  if(p.fold<4){
    const pts=corners.map(([x,y])=>[x*size,y*size]);
    poly(c,'#4a263758',pts.map(([x,y])=>[x+4,y+6]));poly(c,colors[2],pts);
    for(let i=0;i<4;i++){
      const [x,y]=corners[i];
      const q=pts[i],a=pts[(i+3)%4],b=pts[(i+1)%4];
      const l=[(a[0]+q[0])/2,(a[1]+q[1])/2],m=[(b[0]+q[0])/2,(b[1]+q[1])/2];
      if(i<=p.fold){
        const z=i===p.fold&&drag?drag:[0,0];
        if(i<p.fold||drag){
          poly(c,'#b67a53',[l,q,m]);
          poly(c,colors[i%2?1:3],[l,z,m]);line(l[0],l[1],m[0],m[1],colors[1]);
        }
      }
      if(i===p.fold){
        for(let n=0;n<16;n++)r('#fff6deab',l[0]+(m[0]-l[0])*n/16,l[1]+(m[1]-l[1])*n/16,3,2);
        if(!drag){glow(x*90,y*90,22);disk(x*90,y*90,8,paper);disk(x*90,y*90,4,colors[1]);}
      }
    }
    disk(0,0,9,'#ffecb047');star(c,0,0,white);
  }else{
    glow(0,0,129,'#ffeea650');
    folded(c,0,0,46+55*opening,p.color,-Math.PI/2+.1*Math.sin(t)+(1-opening)*.65,p.points,.18+.78*opening);
    line(0,-99,0,-134,'#ffedc5');
  }
  c.restore();
}
export function threshold(c,t,lit){
  const {r,glow,disk,txt}=brush(c);
  gradient(c,0,0,480,270,'#282846','#734a49');
  for(let i=0;i<13;i++)r('#94624540',0,175+i*9,480,8);
  r('#d4bd9a',69,14,219,220);r('#483745',76,21,205,209);
  gradient(c,82,27,193,203,lit?'#4b5188':'#211c33',lit?'#f2a476':'#423143');
  if(lit){
    disk(214,80,30,'#ffe9a7');glow(214,80,69);
    for(let i=0;i<12;i++){
      const x=82+16*i,h=75+Math.round(Math.sin(i*3)*21);
      r('#413258',x,230-h,16,h);
      r('#584069',x+2,208-h,12,23);r(gold,x+7,200-h,2,10);
      for(let j=0;j<5;j++)r(gold,x+6,234-h+j*10,3,4);
    }
    for(let i=0;i<26;i++)star(c,87+i*47%177,32+(i*19+t*7)%102);
  }
  r('#94725f',79,23,56,206);r('#a9846c',84,27,45,200);disk(122,130,4,gold);
  r(paper,303,58,150,106);r('#c4b8ac',355,54,43,9);
  txt('королевство',378,93,13,'#494369');txt('заката и',378,113,13,'#ac574a');txt('рассвета',378,133,13,'#43807a');
  for(let i=0;i<9;i++)star(c,316+i*14,71+i%2*81,'#b46c7c');
  corgi(c,241,230,t*53,-1,'sit',2);drawPaperLionSprite(c,172,221,t*46);
}
function star(c,x,y,color){
  const {r}=brush(c);r(color,x-2,y,5,1);r(color,x,y-2,1,5);
}
