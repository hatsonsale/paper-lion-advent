import {brush} from './detourArt.js?v=66';
import {homeAnya,folded} from './saturdayArt.js?v=69';
import {drawPaperLionSprite,drawNikitaSprite} from './sprites.js?v=57';
import {corgi} from './silvaArt.js?v=62';

const dark='#23182b',cream='#fff0ce',gold='#ffd07e',cherry='#a8344e',mint='#84d9c6',wood='#955143';
export const spots=[
  ['Чайник',57,121,174],['Книги',472,97,170],['Угощения',458,240,268],
  ['Аня',100,239,254],['Сцена',268,112,166]
];
export function marquee(c,t,on){
  const {r,glow,txt}=brush(c);
  c.save();c.translate(237,2098);
  r('#9daecc',-43,0,86,5);r(dark,-39,-51,78,53);r(cherry,-36,-44,72,44);
  r(cream,-42,-53,84,4);
  for(const x of [-30,-18,9,21]){r('#762b44',x,-25,8,25);r(gold,x,-6,9,2);}
  r(dark,-12,-30,24,32);r('#874143',-10,-24,20,24);r(gold,-1,-24,2,24);
  r(dark,-43,-46,86,22);txt('БЕНЕФИС',0,-32,12,on?gold:cream);
  for(let j=0;j<12;j++){const x=-39+7*j;r(on?gold:cream,x,-44,2,2);if(on&&j%3===Math.floor(t*4)%3)glow(x,-43,10);}
  r(cream,-16,0,32,2);r(cream,-20,3,40,2);c.restore();
}
function oval(c,x,y,w,h,tone){
  c.fillStyle=tone;c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fill();
}
function person(c,x,y,s,fn){
  c.save();c.translate(Math.round(x),Math.round(y));c.scale(s,s);fn();c.restore();
}
function waiter(c,x,y,frame,dir,s,item){
  const {r,disk}=brush(c);
  person(c,x,y,s,()=>{
    drawNikitaSprite(c,0,0,frame,dir);
    r('#20344b',-5,-10,11,10);r(cream,-3,-10,7,9);r(cherry,-3,-10,7,2);r(dark,0,-10,1,3);
    r(wood,-4,-1,9,1);
    if(item!=null){
      const u=dir*10;
      r(gold,u-8,-10,17,1);disk(u,-9,1,'#e0ab86');prop(c,u,-11,item,.44);
    }
  });
}
function prop(c,x,y,k,s=1){
  const {r,disk,line}=brush(c);
  person(c,x,y,s,()=>{
    if(k===0){
      disk(11,-8,6,cream);disk(11,-8,3,wood);r(cream,-10,-14,21,14);r(mint,-10,-5,21,3);r(wood,-9,-14,18,2);
      for(let j=-1;j<2;j++)line(j*5,-17,j*5+2,-24,'#fffce7aa',1);
    }else if(k===1){
      r(dark,-13,-18,27,18);r('#438691',-12,-18,24,16);r(gold,-9,-17,1,14);r(cream,-10,-3,21,2);disk(4,-11,4,gold);
    }else{
      oval(c,0,-2,19,4,cream);
      for(let j=-2;j<3;j++){disk(j*5,-10+Math.abs(j)*2,6,'#a35124');disk(j*5,-12+Math.abs(j)*2,5,'#ffb960');}
    }
  });
}
function chair(c,s,t){
  const {r,disk,line}=brush(c);
  oval(c,98,251,54,10,'#301a2e66');
  r(wood,65,231,9,24);r(wood,119,231,9,24);
  r('#164449',52,166,90,74);r('#216065',57,159,80,78);
  r('#317574',63,165,68,61);r(dark,70,212,55,23);
  person(c,96,226,1.9,()=>{
    homeAnya(c,0,0,0,1,true);
    if(s.today){
      r('#b5c8d7',-7,-20,14,5);r('#fff8ea',-6,-20,12,3);r('#d55464',4,-19,2,2);
    }
  });
  r('#165054',48,203,17,39);r('#165054',130,203,17,39);
  r('#32827f',48,201,17,9);r('#32827f',130,201,17,9);
  r('#ab4056',64,202,64,43);
  for(let j=0;j<5;j++){r('#ed947f',70+j*13,202,2,43);r('#ffc184',64,206+8*j,64,1);}
  for(let j=0;j<11;j++)r('#f2ab89',65+j*6,245,2,5);
  r('#f2ba8b',73,199,7,5);r('#f2ba8b',112,199,7,5);
  r(wood,29,229,6,31);oval(c,31,228,23,6,wood);
  if(s.served.includes(0))prop(c,28,226,0);
  if(s.served.includes(1))prop(c,95,217,1,.75);
  if(s.served.includes(2))prop(c,34,241,2,.75);
  if(s.mode==='reaction'&&s.reaction===0){
    const u=Math.round(Math.abs(Math.cos(t*13))*8);
    for(const dir of [-1,1]){
      disk(96+dir*(5+u),194,5,'#ffcc9a');
      if(u<4)line(96+dir*6,181,96+dir*11,176,gold,2);
    }
    brush(c).txt('♥',123,166+Math.sin(t*7)*4,19,'#ff697d');
  }
  if(s.mode==='rating'||s.mode==='end')for(let j=0;j<s.stars;j++)folded(c,55+j*20,139+Math.sin(j+t*3)*2,10,3,-Math.PI/2,5);
}
function wall(c,t,s){
  const {r,disk,glow,line,txt}=brush(c);
  r('#b37369',0,0,540,153);
  for(let j=0;j<54;j++)r('#82445555',j*10,0,3,155);
  r('#633541',0,141,540,13);
  r('#9e5947',0,154,540,150);
  for(let j=0;j<10;j++){r('#6c393855',0,154+16*j,540,2);for(let n=0;n<4;n++)r('#784041',n*160+j%2*83,155+16*j,1,14);}
  oval(c,278,234,157,62,'#633341');oval(c,278,234,150,56,'#ecad77');oval(c,278,234,147,53,'#863950');
  for(let i=0;i<30;i++){const a=i*Math.PI/15;disk(278+Math.cos(a)*136,234+Math.sin(a)*44,2,'#de7768');}
  // Windows, kitchen, music collection and records.
  r(cream,13,16,92,76);r('#273b5d',17,20,84,69);
  for(let j=0;j<8;j++){
    const x=17+j*10,y=60+12*Math.sin(j*23);r('#17243e',x,y,10,90-y);
    for(let n=0;n<3;n++)r(n%2?gold:cream,x+3,y+n*8+1,3,4);
  }
  for(let j=0;j<27;j++)r(cream,17+j*13%82,20+(t*11+j*17)%65,1,2);
  r(cream,54,19,4,70);r(cream,14,40,91,3);
  r('#663945',10,111,97,38);r('#dd9366',6,108,105,6);
  for(let j=0;j<3;j++){r('#c27556',14+j*31,118,26,26);r(gold,23+j*31,121,8,3);}
  disk(44,94,11,dark);disk(44,94,7,wood);r(mint,44,86,28,22);r(dark,44,84,28,4);r(dark,54,80,8,5);r(cream,56,89,6,15);
  for(let j=0;j<5;j++)disk(58+Math.sin(t*3+j)*4,80-(j*5+t*13)%28,3,'#fff7dd88');
  r('#e1b080',416,17,110,134);
  for(let j=0;j<4;j++){
    r(dark,421,22+j*31,100,26);
    for(let n=0;n<14;n++){
      const h=14+(j+n*13)%12;
      r([mint,cream,'#b25064','#536489',gold][(j+n*7)%5],423+7*n,48+31*j-h,5,h);
    }
  }
  r(dark,450,98,42,45);disk(471,121,13,gold);disk(471,121,6,dark);
  r('#7b4341',421,230,8,31);r('#7b4341',492,230,8,31);
  oval(c,460,228,54,14,wood);oval(c,460,224,54,14,'#de9d6d');prop(c,459,225,2,1.3);
  // Velvet stage with a hand-painted sign.
  r(dark,125,1,273,153);r('#3f223a',136,12,251,116);
  for(let j=0;j<13;j++)r('#58263e',142+j*20,8,8,132);
  for(let j=0;j<29;j++)disk(135+j*9,8+14*Math.abs(Math.sin(j*Math.PI/14)),2,gold);
  r('#824344',132,134,258,16);r('#fabc78',132,135,258,3);
  for(let j=0;j<12;j++){disk(151+j*20,143,2,cream);glow(151+j*20,143,10);}
  const shut=['intro','floor','choose','order','rating','end'].includes(s.mode);
  for(let j=0;j<(shut?14:4);j++)for(const x of [126+j*10,388-j*10]){
    r(j%2?cherry:'#791834',x,4,11,131);r('#d94b55',x,10,2,115);
  }
  for(let j=0;j<9;j++)oval(c,140+j*30,5,21,13,'#c63a54');
  if(shut){r(dark,178,41,169,48);r(gold,178,41,169,2);r(gold,178,87,169,2);txt('Б Е Н Е Ф И С',262,64,17,gold);txt('ОДИН ЗРИТЕЛЬ',262,80,11,cream);}
  else{
    c.fillStyle='#ffde9522';c.beginPath();c.moveTo(236,15);c.lineTo(170,132);c.lineTo(355,132);c.lineTo(295,15);c.fill();
    oval(c,266,126,91,12,'#ffc38655');
  }
  line(408,0,408,32,dark,1);folded(c,408,38,12,1,t*.18);
}
function performer(c,t,s){
  const {r,disk,txt,line}=brush(c),v=s.artist;
  const x=262,y=120,move=s.pose;
  if(v===0){
    waiter(c,x,y,Math.floor(t*6)%4,1,3.7);
    r('#bbc1c5',295,89,3,40);r(dark,283,127,25,4);disk(292,88,7,dark);r('#989fb1',287,86,6,3);
  }
  if(v===1){
    const j=s.hat;
    for(let k=0;k<3;k++){
      const u=202+k*63;
      if(j===k)corgi(c,u,114,t*60,1,'happy',1.45);
      const h=j===k?49:113;r(dark,u-18,h-24,36,26);r('#f35964',u-18,h-7,36,5);r(dark,u-24,h,48,5);
      txt(k+1,u,81,12,cream);
    }
    if(j==null){const u=202+s.secret*63;r(dark,u+15,116,7,5);r(cream,u+21,114+2*Math.sin(t*7),7,5);}
    if(j==null)txt('Где Сильва?',265,52,16,cream);
  }
  if(v===2){
    person(c,264,123,2.7,()=>drawNikitaSprite(c,0,0,0,-1));
    r('#445a79',241,66,46,16);r(dark,244,79,43,4);r(dark,247,85,32,7);
    r(cream,250,101,31,21);r(cherry,255,107,21,2);r(wood,255,112,15,2);
    txt('★ ★ ★ ★ ★',265,48,19,gold);
  }
  if(v===3){
    person(c,x+[-24,0,24][move??1],124-(move===1?10:0),2.6,()=>{
      homeAnya(c,0,0,Math.floor(t*5)%4,1,true);
      r('#dc8836',-9,-18,18,13);r('#ffba47',-12,-8,24,5);
      r('#d4a774',-9,-34,18,4);r('#aa6a42',-9,-30,3,15);
      line(-8,-16,move===0?-18:-12,move===0?-26:-9,cream,2);
      line(7,-16,move===2?18:12,move===2?-26:-9,cream,2);
    });
    txt(['←','↑','→'][move??1],x,32,22,gold);
  }
  if(s.mode==='reaction'){
    if(s.reaction===0)txt('БРАВО!',350,57+Math.sin(t*5)*3,14,gold);
    for(let j=0;j<34;j++)r([gold,mint,cream,'#ff7180'][j%4],161+j*59%202,24+(j*19+t*45)%108,3,4);
    if(s.reaction===1){
      const p=Math.min(1,s.age*1.6),a=99+p*206,b=189-80*p-109*Math.sin(Math.PI*p);
      disk(a,b,10,'#ef4e39');r('#68ab59',a-4,b-11,9,4);
      if(p===1)for(let j=0;j<13;j++)disk(305+13*Math.cos(j*2.4),109+12*Math.sin(j*2.4),4,'#ef4e39');
    }
  }
}
function mini(c,t,s){
  const {r,txt,disk,glow}=brush(c);
  r('#200f20b0',0,0,540,304);r(dark,64,43,412,219);r(gold,68,47,404,211);r('#4b2536',70,49,400,207);
  txt(['Пора пить чай','Найди книгу по обложке','Собери заказ'][s.order],270,80,18,cream);
  if(s.order===0){
    disk(329,156,32,cream);disk(329,156,23,wood);
    r(cream,201,106,120,100);r('#412136',207,111,108,89);
    const h=s.fill*84;r('#db863e',207,200-h,108,h);
    r(mint,196,129,130,3);r(mint,196,148,130,3);
    txt('до мятной полосы',270,234,13,mint);
  }else if(s.order===1){
    for(let j=0;j<4;j++){
      const x=146+82*j;r(['#9a2c46','#22867c','#4875a6','#9a2c46'][j],x-32,109,64,91);r(cream,x-27,195,57,4);r(dark,x-25,109,2,85);
      txt(['☾','★','☾','★'][j],x+4,165,32,gold);txt(j+1,x,226,17,cream);
    }
  }else{
    for(let j=0;j<3;j++){const x=175+j*95;oval(c,x,161,42,20,cream);if(s.food.length>j)txt(['🥐','🍐','🍪','🍓'][s.food[j]],x,167,29,dark);else txt(j+1,x,168,18,wood);}
    txt('Круассан  ·  Клубника  ·  Печенье',270,225,15,cream);
  }
}
export function paint(c,s,t){
  const {r,txt,glow}=brush(c);wall(c,t,s);chair(c,s,t);
  const a=s.hero;
  const show=['act','judge','reaction'].includes(s.mode);
  if(show)performer(c,t,s);
  if(s.mode==='end'){
    waiter(c,172,244,0,-1,2.2,null);
    corgi(c,197,269,t*60,-1,'sit',1.05);
    for(let i=0;i<24;i++)r([gold,mint,cream,'#f96178'][i%4],(i*101)%540,(i*45+t*27)%302,3,4);
  }else if(!show||s.artist!==0)waiter(c,show?365:a.x,show?202:a.y,a.moving?Math.floor(t*10)%4:0,a.dir,2.05,s.carry?s.order:null);
  if(s.mode!=='end'&&(!show||s.artist!==1))corgi(c,393,277,t*60,-1,'sit',1.05);
  person(c,195,149,2,()=>drawPaperLionSprite(c,0,0,t*55));
  if(s.mode==='floor'){
    const [label,x,y]=spots[s.goal];
    const by=(s.goal===3?277:y-53)+Math.sin(t*3)*2;
    glow(x,y,30,'#ffdf655e');r(gold,x-50,by-13,100,21);txt('★ '+label,x,by+2,13,dark);
    c.fillStyle=gold;c.beginPath();c.moveTo(x-6,by+7);c.lineTo(x,by+14);c.lineTo(x+6,by+7);c.fill();
  }
  if(s.mode==='prep')mini(c,t,s);
}
