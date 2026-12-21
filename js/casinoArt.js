import {total} from './challenges.js?v=73';
import {brush} from './detourArt.js?v=66';
import {drawPaperLionSprite,drawNikitaSprite} from './sprites.js?v=57';
import {eveningWear} from './night.js?v=57';
import {corgi} from './silvaArt.js?v=62';
import {wheel,red,score} from './tables.js?v=72';
const ink='#170f1d',wine='#690e28',gold='#ecb960',paper='#fff1cd',ruby='#c72b45',mint='#84e7be',felt='#105949';
const tau=Math.PI*2;
export const places=[
  ['blackjack','Блэкджек',119,155,204],
  ['wheel','Рулетка',453,160,216],
  ['slots','Автоматы',514,86,126],
  ['bar','Бар',76,84,119],
  ['vip','VIP',300,76,138]
];
function poly(c,color,...p){
  c.fillStyle=color;c.beginPath();for(let j=0;j<p.length;j+=2)c.lineTo(p[j],p[j+1]);c.closePath();c.fill();
}
function oval(c,x,y,w,h,color){
  c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,0,0,tau);c.fill();
}
function gradient(c,a,b,h=340){
  const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,a);g.addColorStop(1,b);return g;
}
function chip(c,x,y,s,col=ruby){
  const {disk}=brush(c);disk(x,y+2,s,ink);disk(x,y,s,paper);
  for(let j=0;j<8;j++){
    const a=tau*j/8;disk(x+Math.sin(a)*(s-1),y+Math.cos(a)*(s-1),Math.max(1,s>>3),col);
  }
  disk(x,y,s-2,col);disk(x,y,Math.max(1,s-4),paper);disk(x,y,Math.max(1,s-5),col);
}
function star(c,x,y,s,col){
  const points=[];
  for(let j=0;j<12;j++){
    const a=j*tau/12,q=s*(j%2?.38:1);points.push(x+Math.sin(a)*q,y+Math.cos(a)*q);
  }
  poly(c,col,...points);
}
export function door(c,t,lit){
  const {r,glow,txt}=brush(c);
  c.save();c.translate(405,1990);
  r('#93a0bf',-41,0,86,7);r(ink,-38,-53,76,56);r(wine,-34,-48,68,49);
  r(paper,-41,-55,82,4);r(ink,-42,-46,84,24);r(gold,-41,-45,82,1);
  txt('CASINO 21',0,-30,13,lit?paper:gold);
  r(ink,-16,-21,32,24);r('#ad2848',-1,-21,2,24);
  for(const x of [-27,27]){r(gold,x,-20,2,20);r(paper,x-2,-15,6,7);if(lit)glow(x,-11,19);}
  for(let i=0;i<13;i++)r(lit&&Math.floor(t*4+i)%3?paper:gold,-37+i*6,-24,2,2);
  for(let j=0;j<4;j++)r('#8f7182',-13-j*2,j*2,26+j*4,1);
  c.restore();
}
export function sparks(c,days,t){
  const {glow,r}=brush(c);
  for(const d of days.slice(0,21)){
    const x=d.x+Math.sin(t*.6+d.day)*31,y=d.y-25+Math.cos(t+d.day)*9;
    glow(x,y,13,'#ffb53799');r(paper,x-2,y,5,1);r('#ffbf44',x,y-2,1,5);
  }
}
function person(c,x,y,who,s=1,dir=1,frame=0){
  c.save();c.translate(x,y);c.scale(s,s);
  const {r,disk}=brush(c);
  if(who==='Аня'){
    eveningWear(c,frame,dir);poly(c,'#14111e',-4,-10,4,-10,7,0,-6,0);
    r('#50374c',-4,-6,1,6);r('#ff3857',0,-14,2,2);
  }else if(who==='Лев'){
    drawPaperLionSprite(c,0,0,frame);r(ruby,-4,-4,3,3);r(ruby,1,-4,3,3);r(gold,-1,-3,2,1);
  }else{
    drawNikitaSprite(c,0,0,frame,dir);r(ink,-5,-11,11,10);
    poly(c,paper,-3,-11,4,-11,0,-4);r(ruby,-2,-10,5,2);disk(0,-3,1,gold);
  }
  c.restore();
}
function chandelier(c,x,t){
  const {r,glow,disk}=brush(c);r(gold,x,0,2,28);
  for(let j=-3;j<=3;j++){
    const y=29+3*Math.abs(j),u=x+j*10;
    r(gold,u-5,y,11,2);r(gold,u,y-7,1,21);
    disk(u,y-7,3,paper);glow(u,y-7,21,'#ffd26777');star(c,u,y+14,4+Math.sin(t+j),paper);
  }
}
function miniWheel(c,x,y,t){
  oval(c,x,y,48,21,ink);oval(c,x,y,46,19,gold);
  c.save();c.translate(x,y);c.scale(1,.4);c.rotate(t);
  for(let j=0;j<24;j++){
    c.rotate(tau/24);poly(c,j%2?ruby:ink,0,0,-6,-43,6,-43);
  }
  c.restore();oval(c,x,y,22,9,'#864123');brush(c).disk(x,y-5,6,gold);
}
function room(c,t,g,entrance){
  const {r,txt,disk,glow,line}=brush(c);
  r(gradient(c,'#200f24','#650f2c'),0,0,600,340);
  for(let x=0;x<600;x+=14)r(x%28?'#80203d':'#47132d',x,0,7,119);
  for(let x=0;x<600;x+=84){r(ink,x,0,9,118);r(gold,x+3,0,2,118);}
  r(gradient(c,'#3b0d1b','#a32641'),0,113,600,228);
  for(let y=116;y<350;y+=25)for(let x=0;x<620;x+=38){
    line(x,y,x+19,y+12,'#dc956c46');line(x+19,y+12,x+38,y,'#dc956c46');
    line(x,y+25,x+19,y+12,'#dc956c46');line(x+19,y+12,x+38,y+25,'#dc956c46');
    disk(x,y,2,'#dc956c66');
  }
  r('#66132b',234,111,132,230);
  for(const x of [235,241,358,364])r(gold,x,112,2,228);
  for(const x of [182,418])chandelier(c,x,t);
  oval(c,300,63,54,51,gold);oval(c,300,63,50,48,ink);
  r(ink,250,59,100,55);r(gold,299,58,2,56);txt('♦ 21 ♦',300,49,21,gold);
  for(const x of [254,346]){r(gold,x,53,3,63);glow(x,85,25);}
  for(let j=0;j<2;j++){
    r(ink,12,43+j*23,128,5);
    for(let i=0;i<12;i++){
      const x=17+i*10,y=42+j*23;
      r([mint,gold,ruby][(i+j)%3],x,y-11,6,11);r(paper,x+2,y-15,2,5);r(ink,x+1,y-7,4,3);
    }
  }
  r('#351a26',8,74,134,34);r('#a35c36',6,71,138,9);r(gold,6,72,138,2);
  for(let j=0;j<4;j++){const x=23+j*33;r(ink,x,97,5,15);oval(c,x+2,97,11,6,ruby);}
  for(let j=0;j<3;j++){
    const x=454+j*43;
    r(ink,x,40,41,72);r('#a57a3e',x+2,43,37,43);r(ruby,x+4,45,33,39);
    txt('777',x+20,58,13,paper);r(paper,x+5,62,31,15);txt('♦★♦',x+20,74,11,wine);
    r(gold,x+7,93,26,2);disk(x+31,88,2,mint);
  }
  person(c,119,137,'Лев',3,1,t*55);person(c,448,140,'Никита',2);
  for(const x of [119,453]){
    oval(c,x,171,93,36,ink);oval(c,x,163,91,36,gold);oval(c,x,162,87,33,felt);
    for(let j=0;j<3;j++)chip(c,x+55+j*4,168-j*2,6,j%2?ruby:'#395486');
  }
  miniWheel(c,449,161,t*.48);
  for(let j=0;j<3;j++){r(paper,87+j*19,150+j*3,15,21);txt(['A','K','7'][j],94+j*19,165+j*3,11,ruby);}
  for(const [x,y] of [[35,279],[557,289],[199,309],[408,314]]){
    oval(c,x,y,39,16,ink);oval(c,x,y-4,38,16,'#783623');disk(x,y-14,4,paper);r(gold,x-1,y-12,3,10);glow(x,y-14,23);
  }
  person(c,60,267,'Никита',2);
  disk(524,240,12,'#582333');r('#cd8d61',514,238,20,17);r('#205251',509,255,31,24);r(gold,514,257,19,3);
  r(ink,517,243,3,2);r(ink,527,243,3,2);
  for(let j=0;j<2;j++)r(ink,512+17*j,279,8,9);
  for(let i=0;i<8;i++)oval(c,43+Math.sin(t+i*.5)*7,251-(i*6+t*13)%48,3+i,3,'#dbd8ee16');
  const a=g.hero;
  oval(c,a.x,a.y+3,18,5,'#19091a88');
  person(c,a.x,a.y+1,'Аня',2.45,a.dir,a.moving?Math.floor(t*10)%4:0);
  if(entrance){
    person(c,348,239,'Никита',3.3,-1);person(c,252,282,'Лев',2.5,1,t*60);
    r(ink,171,6,258,41);txt('C A S I N O   2 1',300,33,21,gold);return;
  }
  places.forEach(([key,name,x,y],i)=>{
    const done=g.f.played.includes(key),vip=key==='vip',active=vip&&g.f.played.length===3;
    const label=done?'✓ '+name:vip?(active?'♦ VIP':'VIP '+g.f.played.length+'/3'):name;
    const w=label.length*10+20;
    r(g.near===i||active?gold:ink,x-w/2,y-(i<2?22:52),w,24);txt(label,x,y-(i<2?5:35),15,g.near===i||active?ink:done?mint:gold);
  });
}
function face(c,id,x,y,w=54){
  const {r,txt}=brush(c),h=Math.round(w*1.35);
  r('#0c0d1899',x+3,y+4,w,h);r(paper,x,y,w,h);
  if(id<0){
    r(wine,x+3,y+3,w-6,h-6);
    for(let j=9;j<h-4;j+=9)for(let i=9;i<w-3;i+=9)star(c,x+i,y+j,3,gold);
    return;
  }
  const rank=['A','2','3','4','5','6','7','8','9','10','J','Q','K'][id%13],suit=['♥','♣','♦','♠'][Math.floor(id/13)],col='♥♦'.includes(suit)?ruby:ink;
  txt(rank,x+13,y+18,16,col);txt(suit,x+w/2,y+h*.68,w*.59,col);
}
function blackjack(c,t,g){
  const {r,txt}=brush(c),b=g.hand;
  person(c,300,64,'Лев',3.2,1,t*60);
  txt('Бумажный лев',148,46,16,gold);
  if(!b){face(c,-1,228,127,66);face(c,0,307,127,66);txt('БЛЭКДЖЕК',300,261,23,gold);return;}
  for(const [cards,y] of [[b.lion,70],[b.anya,218]]){
    const hidden=cards===b.lion&&!g.settled;
    const dx=Math.min(65,345/cards.length);
    cards.forEach((v,j)=>{
      const u=Math.max(0,1-g.age*4+j*.34);
      face(c,hidden&&j===1?-1:v,273+(j-(cards.length-1)/2)*dx+u*194,y-u*30);
    });
    txt(hidden?'?':score(cards),79,y+44,27,paper);
  }
  txt('Аня',300,320,18,gold);
  txt('СТАВКА  '+b.bet,300,188,14,gold);
}
function roulette(c,t,g){
  const {disk,txt}=brush(c);
  const x=299,y=169;
  disk(x,y,162,ink);disk(x,y,157,gold);disk(x,y,153,'#724132');
  const p=g.busy?g.p:1;
  for(let i=0;i<37;i++){
    const n=wheel[i],a=tau*(i/37-(1-p)**2);
    c.save();c.translate(x,y);c.rotate(a);
    poly(c,n===0?felt:red(n)?ruby:ink,-12,-138,12,-138,9,-98,-9,-98);
    txt(n,0,-114,14,paper);c.restore();
  }
  disk(x,y,95,gold);disk(x,y,91,'#572539');disk(x,y,77,ink);
  txt(g.n==null||g.busy?'21':g.n,x,y+14,46,gold);

  const a=tau*((wheel.indexOf(g.n??0)/37)+3*(1-p)**3);
  disk(x+Math.sin(a)*(147-40*p),y-Math.cos(a)*(147-40*p),7,paper);
}
function reels(c,t,g){
  const {r,disk,txt,glow}=brush(c);
  r(ink,58,26,484,286);r(gold,64,32,472,274);r(wine,68,36,464,266);
  txt('★   Б У М А Ж Н Ы Й   Д Ж Е К П О Т   ★',300,83,19,paper);
  for(let j=0;j<22;j++){
    const x=82+j*20.8,on=Math.floor(t*5+j)%3;
    disk(x,47,5,on?gold:paper);if(!on)glow(x,47,15);
  }
  for(let j=0;j<3;j++){
    const x=162+j*138;
    r(ink,x-68,102,136,135);r(paper,x-63,106,126,126);
    const spinning=g.busy&&g.p<.57+.2*j;
    const k=spinning?Math.floor(g.age*18+j*3)%8:g.reels[j];
    if(k===0)person(c,x,195,'Лев',5,1,t*50);
    else if(k===1)corgi(c,x,198,t*52,1,'sit',2.2);
    else {c.save();c.translate(x,169);c.scale(1.7,1.7);icon(c,[0,0,17,20,21,22,10,23][k],0,0,t);c.restore();}
  }
  txt(g.bonus?'СИЛЬВА!  +21 × СТАВКА':'ДВА ОДИНАКОВЫХ  ×2     ТРИ  ×9',300,274,17,paper);
  if(g.bonus)corgi(c,70+t*115%455,239,t*75,1,'run',1.8);
}
export const captions=['Поющая коровка','Кофе в «Электронике»','Осенний холм','Примерочная','Белая стена','Кинотеатр «Сноб»','Книжная лавка','Эльфийский портал','Дворец пионеров','Миллион долларов','Бананы в ГЭС-2','Ярмарочный тир','Органный концерт','Один фонарь','Сильва','Уральский поезд','Куда мы идём?','Вечер пятницы','Бумажные звёзды','Кубок «Байта»'];
function icon(c,id,x,y,t){
  const {r,disk,line,txt}=brush(c),a=Math.sin(t*3);
  c.save();c.translate(x,y);
  switch(id){
    case 1:
      disk(14,-2,8,wine);disk(14,-2,5,paper);r(wine,-16,-11,31,23);r(ruby,-13,-9,24,17);
      oval(c,0,-10,16,5,ink);oval(c,0,-11,13,3,'#965438');r(ink,-21,13,42,3);
      for(let j=0;j<3;j++)line(j*7-7,-15,j*7-7+a*3,-23,gold,2);break;
    case 2:
      for(let j=0;j<7;j++){
        disk(j*7-22,12,10,j%2?'#965130':wine);r(ink,j*7-22,12,2,9);
        disk(j*7-22,7-j%3*8,6+j%3,['#dd6426',gold,ruby][j%3]);
      }r(felt,-30,18,60,5);break;
    case 3:
      r(wine,-18,-15,36,13);r(ruby,-12,-2,11,22);r(ruby,3,-2,10,14);
      for(let j=0;j<5;j++)r(gold,j*7-16,-14,2,11);
      r(gold,-12,14,11,3);r(gold,3,7,10,3);break;
    case 4:
      r('#e49b89',-22,-21,44,40);r('#fffefa',-22,-21,32,40);
      r(ink,-10,-15,25,11);r('#9cb3cc',-8,-13,21,7);r(ink,14,-10,4,14);r(ink,3,1,14,3);r(wine,1,3,6,18);break;
    case 5:
      r(ink,-22,-12,44,32);r('#627597',-19,-3,38,19);poly(c,paper,-4,0,9,6,-4,13);
      c.rotate(-.16+a*.09);r(ink,-20,-20,42,8);for(let j=0;j<4;j++)line(j*10-20,-13,j*10-15,-20,paper,3);break;
    case 6:
      for(let j=0;j<4;j++){const v=j%2*4-22;r([wine,felt,'#467490',ruby][j],v,12-10*j,42,10);r(paper,v+3,14-j*10,39,5);}break;
    case 7:
      for(let j=0;j<4;j++)oval(c,0,0,19-j*4,25-j*5,['#412669','#26adc7','#704ba1',ink][j]);
      star(c,0,0,6+a*2,paper);break;
    case 8:
      r('#32546a',-26,-11,53,28);r('#349eb2',-23,-9,47,19);
      for(let j=-3;j<=3;j++)r(paper,7*j,-10,2,26);
      r(wine,-30,-16,60,5);r(ink,-28,16,56,4);r(ruby,-7,-24,14,7);break;
    case 9:
      r(felt,-29,-14,58,33);r(mint,-26,-11,52,25);disk(0,1,15,felt);txt('$',0,10,24,gold);break;
    case 10:
      for(let j=0;j<9;j++){disk(-19+j*5,10-j*j*.45,6,'#cb7621');disk(-18+j*5,7-j*j*.45,5,'#ffcb28');}
      r(ink,20,-25,4,6);break;
    case 11:
      for(let j=0;j<5;j++)disk(0,0,24-j*5,j%2?paper:ruby);
      line(0,0,19,-22,ink,3);r(felt,17,-23,10,5);break;
    case 12:
      r('#87382b',-25,-4,50,24);
      for(let j=-3;j<=3;j++){const h=32-Math.abs(j)*6;r(ink,j*7-3,6-h,6,h);r(gold,j*7-2,7-h,3,h-2);r(paper,j*7-3,10,5,8);}break;
    case 15:
      r(ink,-25,-7,51,21);r(wine,-23,-5,48,13);r(felt,-23,-21,21,20);r(ink,-27,-23,29,4);
      r(mint,-19,-16,11,10);r(ink,11,-18,8,14);r(ink,9,-19,12,5);disk(17+a*3,-26,4,'#a69b9a');
      for(const q of [-15,0,15]){disk(q,15,7,ink);disk(q,15,3,gold);}break;
    case 16:
      r('#935027',-3,-24,7,49);r(felt,-23,-19,40,13);poly(c,felt,17,-22,28,-13,17,-4);r(wine,-14,0,38,13);poly(c,wine,-14,-2,-26,6,-14,15);txt('?',0,11,12,paper);break;
    case 17:
      disk(13,0,10,wine);disk(13,0,6,paper);r(wine,-17,-14,31,36);r('#f39828',-14,-12,25,30);r(gold,-10,-10,4,26);
      for(let j=-1;j<2;j++)disk(j*10-2,-14,8,'#fffbed');break;
    case 19:
      poly(c,ink,-28,11,-25,-5,-16,-6,-10,-16,11,-16,20,-6,26,-4,29,11);r('#633380',-25,-3,50,12);r(mint,-12,-12,23,7);
      for(const q of [-16,16]){disk(q,10,7,ink);disk(q,10,3,mint);}break;
    case 20:
      disk(-6,-9,13,wine);disk(8,7,15,ruby);r(ink,-18,-26,6,28);line(-16,-9,11,9,gold,2);disk(6,7,5,ink);break;
    case 21:
      poly(c,ink,-17,-8,-16,-22,-5,-12,6,-12,17,-22,17,5,-17,5);disk(0,1,17,ink);disk(-7,-1,3,gold);disk(7,-1,3,gold);r(ruby,-1,6,3,2);break;
    case 22:
      oval(c,0,1,19,21,'#fd7520');r('#ea5221',-22,8,44,11);for(let j=-2;j<3;j++)r('#9e3915',j*7,-10,2,18);break;
    case 23:
      poly(c,ruby,-22,-7,-14,-18,14,-18,22,-7,0,22);poly(c,'#ee6d84',-22,-7,8,-7,0,22);star(c,-8,-8,6,paper);break;
  }
  c.restore();
}
function memory(c,id,x,y,t){
  const {r,disk,txt,line}=brush(c),a=Math.sin(t*2+id);
  c.save();c.translate(x,y);
  if(id===14)corgi(c,0,13,t*50,1,'sit',1.25);
  else if(id===18)for(let j=-1;j<2;j++){
    line(j*21,-33,j*21,2+j*6,ink);star(c,j*21,3+j*6+a*2,15,[felt,ruby,'#334779'][j+1]);
  }else if(id===0){
    disk(-10,5,14,ruby);disk(-10,-8,7,ink);r(ink,-11,-6,2,24);
    for(const j of [-1,1])disk(-10+7*j,6,3,ink);
    txt('♫',15,-5+a*3,20,ink);
  }else if(id===13){r(ink,-2,-6,4,36);disk(0,-10,12,ink);disk(0,-10,8,gold);star(c,0,-10,7+a*2,paper);}
  else icon(c,id,0,a*2,t);
  c.restore();
}
function memories(c,t,g){
  const {r,txt,glow}=brush(c);
  person(c,300,67,'Никита',2.6,-1);txt('Никита',203,47,16,gold);
  if(g.mode==='puzzle'){
    const q=g.f.quest,sum=total(q);
    txt('ТРИ КАРТЫ   /   21 ОЧКО',300,83,16,gold);
    q.cards.forEach((n,j)=>{
      const x=65+94*j,on=q.chosen.includes(n),y=121-(on?19:0);
      if(on){glow(x,y+53,72,'#eeb94f80');r(gold,x-44,y-4,88,116);}
      r(on?'#fff5cd':'#eddbc1',x-40,y,80,108);
      txt(n,x-21,y+24,21,wine);memory(c,n-1,x,y+60,t);
      txt(on?'✓':'♦',x+26,y+98,17,on?felt:ruby);
    });
    r(ink,102,251,396,59);
    txt(q.chosen.length?q.chosen.join(' + ')+' = '+sum:'0 / 21',300,281,24,sum>21?'#ff8b86':sum===21?mint:gold);
    txt('КАРТЫ  '+q.chosen.length+' / 3',300,301,13,paper);return;
  }
  if(g.mode==='sun'){
    glow(300,191,148,'#eaa44fbb');face(c,-1,241,100,118);r(ink,264,156,72,48);
    txt('21',300,191,34,gold);txt('Последняя карта',300,301,17,paper);return;
  }
  const start=g.f.group*5;
  txt('ДЕКАБРЬ    /    '+(start+1)+' — '+(start+5),300,96,17,gold);
  for(let j=0;j<5;j++){
    const x=88+j*106,id=start+j,open=g.f.turned.includes(id);
    if(!open){face(c,-1,x-45,119,90);r(wine,x-23,158,46,41);txt(id+1,x,188,23,paper);}
    else{
      r(paper,x-45,119,90,122);txt(id+1,x-28,141,15,wine);memory(c,id,x,183,t);txt('♦',x+31,231,15,ruby);
    }
  }
  txt(g.last!=null?captions[g.last]:'На столе — твой декабрь',300,291,22,paper);
}
function dawn(c,t,g){
  const {r,glow,disk,txt}=brush(c),p=Math.min(1,g.age/3);
  r(gradient(c,'#f8b294','#fff5d8',230),0,0,600,340);
  r('rgba(17,12,39,'+(1-p)+')',0,0,600,340);
  const y=197-p*118;disk(160,y,29,'#ffe472');c.save();c.globalCompositeOperation='screen';glow(160,y,86,'#fff688ea');c.restore();
  for(let x=0;x<600;x+=2){
    const h=161+Math.sin(x/110)*14;
    r('#e2dce6',x,h,2,180);r('#fff8e9',x,h+7+Math.sin(x/57)*5,2,184);
  }
  for(const x of [308,384])for(let i=0;i<5;i++)oval(c,x+i*11+6*(i%2),267+i*17,6,3,'#ccc4cb');
  for(const [x,w,k] of [[307,36,0],[384,34,1]]){
    const a=135+18*k;
    r(ink,x-16,221,13,35);r(ink,x+4,221,13,35);
    r('#6f8191',x-16,223,12,29);r('#6f8191',x+5,223,12,29);
    disk(x,a,16,'#e1ae88');disk(x,a-5,17,k?ink:'#675e68');
    if(k)disk(x,a-24,5,gold);
    poly(c,k?'#52474e':'#352f40',x-18,a+11,x+17,a+11,x+w-5,224,x-w+5,224);
    if(k){r('#7d4a39',x-12,a+3,24,33);poly(c,'#a8958b',x+12,a+11,x+69,a+Math.sin(t)*6,x+57,a+20,x+13,a+22);}
  }
  for(let j=0;j<21;j++){
    const u=(j*107+9*t)%600,v=302-(g.age*58+j*32)%320;
    if(g.age<3)chip(c,300+(u-300)*p,v,8,j%2?wine:felt);
    else {c.save();c.globalCompositeOperation='screen';glow(u,v,13,'#f3a342bb');c.restore();star(c,u,v,5,gold);}
  }
  if(p<1){c.globalAlpha=1-p;txt('21',160,y+9,26,wine);c.globalAlpha=1;}
}
export function paint(c,t,g){
  const {r,txt,disk,glow}=brush(c);
  if(g.mode==='hall'||g.mode==='intro'||g.mode==='again'){room(c,t,g,g.mode==='intro');return;}
  if(g.mode==='dawn'){dawn(c,t,g);return;}
  r(gradient(c,'#321524','#731d31'),0,0,600,340);
  for(let j=0;j<4;j++)oval(c,300,170,345-j*6,202-j*6,[ink,'#915335',gold,felt][j]);
  if(g.mode==='vip'||g.mode==='sun'||g.mode==='puzzle'){memories(c,t,g);return;}
  if(g.mode==='blackjack')blackjack(c,t,g);
  if(g.mode==='wheel')roulette(c,t,g);
  if(g.mode==='slots')reels(c,t,g);
  if(g.mode==='bar'){
    for(let i=0;i<19;i++){
      const x=11+31*i,h=40+i*27%62;
      r([mint,gold,ruby][i%3],x,140-h,22,h);r(ink,x+5,138-h,12,4);r(paper,x+2,112,18,14);
    }
    r('#48212b',0,138,600,202);r(gold,0,139,600,6);
    person(c,458,253,'Никита',5,-1);person(c,137,254,'Аня',4.4,1);
    for(let j=-1;j<=1;j++){
      const x=300+j*80;glow(x,217,48);r(paper,x-22,176,44,66);r([ruby,'#cc7824',felt][j+1],x-19,191,38,47);disk(x+18,177,10,gold);
      txt(['Вишня','Солод','Лайм'][j+1],x,271,15,paper);
    }
    return;
  }
  for(let j=0;j<Math.min(6,g.bet);j++){
    const k=g.settled?Math.min(1,g.age*2):0;
    chip(c,30+j*5,266-j*5+k*(g.delta>0?61:-145),11,j%2?ruby:'#425993');
  }
}
