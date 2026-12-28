// The paper house is painted at the same scale as the playable spreads.
import {drawAnyaSprite,drawNikitaSprite,drawPaperLionSprite} from './sprites.js?v=57';
import {pen} from './magicArt.js?v=95';

export const ink='#201d31',snow='#fff3d4',gold='#ffd071',clay='#c84c39',mint='#84d7ba',fir='#225455';
const swatches=[clay,'#427881',gold,'#f1ae88',snow,'#81475b','#99be9c','#4b4c66'];
export function brush(c){
 const b=pen(c);
 const label=(title,x,y,w,active=false,size=17)=>{
  b.box(ink,x-w/2-2,y-2,w+4,30);b.box(active?gold:'#393246',x-w/2,y,w,26);
  b.text(title,x,y+19,size,active?ink:snow,'Georgia,serif');
 };
 const flakes=(t,count=90,y=400)=>{
  for(let i=0;i<count;i++){
   const k=i%6===0?3:2;
   b.box('#fffaeabf',(i*167.34+14*Math.sin(t+i))%745,(i*45.62+t*(14+i%26))%y,k,k);
  }
 };
 return {...b,label,flakes};
}
export function lion(c,x,y,k,t){
 const {at,box}=pen(c);
 at(x,y,k,()=>{
  drawPaperLionSprite(c,0,0,t*44);
  const a=Math.abs(Math.sin(t*44*.12))>.72?-1:0;
  box(ink,-4,-7+a,8,2);box(snow,-3,-7+a,2,1);box(snow,1,-7+a,2,1);
  box(ink,-1,-5+a,2,1);box(clay,-2,-3+a,4,1);
 });
}
export function reader(c,x,y,k,i,t=0,reading=false){
 const {at,box,oval,line}=pen(c);
 const coat=['#bb5043','#437e80','#b6784b','#7a4860','#3d5069'][i%5];
 const skin=['#ffcf9f','#e5a56d','#f3bf97','#ffd7b3','#ae7655'][i%5];
 at(x,y,k,()=>{
  oval('#211d304d',0,1,7,1.8);
  const step=Math.round(Math.sin(t*9)),hat=[gold,clay,mint,'#d7c5a4','#f09255'][i%5];
  box(ink,-4,-4,3,5+step);box(ink,1,-4,3,5-step);
  box(ink,-6,-12,12,10);box(coat,-5,-11,10,8);
  box('#ffffff45',-4,-10,2,7);
  box(ink,-5,-20,10,9);box(skin,-4,-19,8,8);
  box(ink,-2,-16,1,2);box(ink,2,-16,1,2);box('#c35f4f',-1,-12,2,1);
  box(hat,-5,-21,10,4);box(hat,-6,-19,12,2);box(hat,-2,-23,4,3);box(snow,-5,-19,11,1);
  if(i===2){box(ink,-4,-16,9,2);box(snow,-3,-16,2,1);box(snow,2,-16,2,1);}
  box(hat,-5,-12,10,2);box(hat,-4,-11,2,7);box(ink,-4,-9,2,1);box(ink,-4,-6,2,1);
  if(reading){
   box(ink,-6,-9,12,6);box(snow,-5,-10,5,5);box('#e4c48f',0,-10,5,5);
   line(clay,-5,-5,0,-4,1);line(clay,0,-4,5,-5,1);
   box(skin,-6,-7,2,2);box(skin,4,-7,2,2);
  }
 });
}
export function pine(c,x,y,k){
 const {at,box,poly}=pen(c);
 at(x,y,k,()=>{
  box('#714541',-3,-26,6,26);
  for(let i=0;i<3;i++){
   const w=25-i*5,h=-13-17*i;
   poly(ink,-w,h,0,h-39,w,h);
   poly(fir,1-w,h-3,0,h-39,w-2,h-3);
   poly('#d4e4dd',1-w,h-6,0,h-39,w-4,h-9,3,h-14,-3,h-10,-9,h-13);
  }
 });
}
function stacks(c,x,y,w,h,seed){
 const {box}=pen(c);
 box(ink,x-3,y-3,w+6,h+7);box('#52333b',x,y,w,h);
 for(let j=0;j<h-10;j+=27){
  const base=y+j+24;
  box('#a2674a',x,base,w,3);box('#d69964',x,base,w,1);
  for(let u=4;u<w-7;){
   const i=(seed+u*7+j)%41,b=3+i%6,v=12+i%11;
   box(swatches[i%8],x+u,base-v,b,v);box('#21192c6b',x+u,base-5,b,2);
   box('#ffd69989',x+u,base-v+3,b,1);u+=b+1;
  }
 }
}
function leaf(c,x,y,s){
 const {at,box,oval,line}=pen(c);
 at(x,y,s,()=>{
  for(let i=-2;i<=2;i++){const u=i*7,v=-38+Math.abs(i)*7;line('#183d40',0,-10,u,v,2);oval(i%2?'#69956b':'#285b4a',u,v,5,8);}
  box('#863f36',-9,-14,18,14);box('#e78954',-11,-17,22,5);box('#ffd68a',-7,-11,4,8);
 });
}
function lamp(c,x,y,s=1,on=true){
 const {at,box,glow,poly}=pen(c);
 at(x,y,s,()=>{
  box(ink,-2,0,4,65);box(ink,-13,62,26,4);
  if(on)glow('#ffb050ab',0,26,88);
  poly(on?gold:'#9e6650',-12,-6,12,-6,21,19,-21,19);box(on?snow:'#c38361',-20,17,40,3);
  box('#9c533e70',-8,-4,4,21);
 });
}
function skyline(c,t,y,live=0){
 const {box,grad,oval,glow,star}=pen(c);
 box(grad(0,y,'#142444','#51648a','#e29578'),0,0,720,y);
 glow('#ffd58661',574,61,97);oval('#ffebbf',574,61,29);oval('#ffe1a3',584,66,8);
 for(let j=0;j<68;j++)star('#fff1cfaa',j*135.3%720,j*37.4%(y*.68),1.2+Math.sin(j+t*2));
 for(let d=0;d<3;d++){
  for(let i=0;i<19;i++){
   const x=i*46-11*d-20,h=42+((i*37+41*d)%83)+(2-d)*33,top=y-h;
   box(['#495575','#2d405f','#1a2a46'][d],x,top,45,h);box('#9fa6bc',x,top,46,2);
   if(i%3===0)box('#233254',x+4,top-12,7,12);
   for(let j=9;j<h-6;j+=13)for(let k=0;k<4;k++){
    const u=x+6+9*k,v=top+j,n=((i*43+j*7+k*59+d*37)%109)/109;
    box(n<live?((j+k)%2?gold:'#ff9954'):'#67789466',u,v,5,7);
    if(n<live&&k===1&&j%3===0)glow('#ffae5359',u+2,v+2,14);
   }
  }
 }
}
export function pressMarker(c,t,open,f){
 const {box,poly,text,at,glow}=pen(c);
 at(62,3268,1,()=>{
  box('#8296b4',-44,0,88,5);box(ink,-40,-62,80,64);box('#a24d3e',-37,-60,74,60);
  poly(ink,-44,-60,-34,-75,34,-75,44,-60);box('#e4edf7',-35,-76,70,4);box('#c8dce6',-43,-63,86,4);
  for(let level=0;level<2;level++)for(let i=-1;i<=1;i++){
   const x=i*23,y=level*31-56;
   box(ink,x-9,y,18,level&&i===0?25:19);
   box(open?gold:'#546383',x-7,y+2,14,15);box(ink,x-7,y+5,14,1);box(ink,x-1,y+2,2,16);
   if(open&&i)glow('#ffb3485a',x,y+8,17);
  }
  box(fir,-41,-38,82,13);text('БУМАЖНЫЙ ЛЕВ',0,-29,8,snow,'Georgia');
  if(open){
   lion(c,0,-4,1,t);
   for(let i=0;i<Math.min(3,1+(f?.read.length||0));i++){
    const u=(t*12+21*i)%65;
    reader(c,-49+u,8+4*i,.62,i,t,u>36);
   }
  }
 });
}
function windowFrame(c,x,y,w,h,t){
 const {box,line,oval}=pen(c);
 box(ink,x-6,y-6,w+12,h+12);box('#d9aa7c',x-3,y-3,w+6,h+6);
 c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.translate(x,y);
 skyline(c,t,h,.26);
 for(let i=0;i<(w>100?50:15);i++)box('#fff7e2',i*41.7%w,(i*17.6+t*(8+i%18))%h,2,2);
 c.restore();
 box('#583945',x+w/2-2,y,4,h);box('#633e42',x,y+23,w,4);box('#efbd80',x-10,y+h,w+20,6);
 for(let i=0;i<=7;i++){const v=y+9+12*Math.sin(i*Math.PI/7),u=x+i*w/7;if(i)line(ink,u-w/7,y+9+12*Math.sin((i-1)*Math.PI/7),u,v);oval(i%3?gold:clay,u,v+3,3);}
}
function cover(c,x,y,s,id){
 const {at,box,poly,oval,line,star}=pen(c);
 at(x,y,s,()=>{
  box(ink,-26,-35,54,71);box(['#446677',clay,'#5d7358','#e3a34d'][id],-24,-33,50,67);
  box('#00000028',-20,-33,2,67);box(snow,-12,-25,27,2);
  if(id===0){oval(snow,1,9,12);oval(snow,0,-5,9);box(clay,-10,0,21,4);box(ink,2,-8,2,2);box('#fa8536',7,-5,8,2);}
  if(id===1){box(ink,-12,-8,28,21);for(let i=0;i<3;i++)box(gold,-10+9*i,-5,6,9);box(snow,-14,9,32,2);oval(ink,-6,15,4);oval(ink,10,15,4);}
  if(id===2){pine(c,1,14,.34);box(snow,-12,7,16,12);box(clay,-10,9,12,3);oval(snow,5,12,4);}
  if(id===3){for(let i=0;i<10;i++){const a=i*.628;line(ink,1,-1,1+16*Math.cos(a),-1+16*Math.sin(a));}oval(ink,1,-1,3);star(snow,1,-1,12);}
  box(snow,-9,25,20,1);
 });
}
export function desk(c,t,step,closed=false){
 const {box,at,text,oval,grad,glow,line}=pen(c);
 box(grad(0,400,'#253538','#527267','#c78154'),0,0,720,400);
 for(let i=0;i<720;i+=13)box('#18263824',i,0,3,400);
 windowFrame(c,386,30,292,211,t);stacks(c,20,22,159,270,5);
 box(ink,205,20,151,108);box('#edbf89',211,26,139,96);
 for(let i=0;i<3;i++)cover(c,238+43*i,74,.68,[2,0,3][i]);
 lamp(c,305,144,1.7,!closed);leaf(c,645,256,1.7);
 box('#684034',0,303,720,97);for(let i=0;i<8;i++)box('#aa6341',0,305+13*i,720,3);
 box('#a65e42',0,303,720,6);
 at(148,306,5.6,()=>drawAnyaSprite(c,0,0,0,1));
 if(step>=2)at(602,305,5.5,()=>drawNikitaSprite(c,0,0,0,-1));
 box(ink,66,287,578,98);box('#c48755',69,290,572,61);box('#703d38',69,351,572,31);
 box('#f5b572',68,346,574,6);box('#402832',77,359,556,17);
 box('#2c2533',342,226,32,81);box(ink,292,304,132,7);
 box(ink,218,122,282,164);box('#837066',222,126,274,156);box('#17172d',226,130,266,145);
 if(!closed){
  box(snow,231,135,256,135);text('Бумажный Лев',359,162,24,ink);
  box(clay,241,172,236,2);cover(c,273,219,.99,0);
  text('Лучшие книги',391,201,18,ink);text('с картинками',391,221,18,ink);
  text('2026  /  34 книги',391,246,14,clay);
  glow('#fff5cc40',358,220,166);
 }else box('#9acea3',477,277,5,2);
 for(let i=0;i<3;i++){box(swatches[i],79+i*5,324-i*10,95,10);box(snow,82+i*5,326-i*10,86,6);}
 lion(c,196,326,4,t);
 box(ink,287,318,143,18);for(let i=0;i<14;i++)for(let j=0;j<2;j++)box('#ecca9d',291+10*i,320+7*j,7,5);
 oval('#603638',551,332,38,5);oval(snow,551,327,26,11);box('#e3ab49',524,323,54,6);oval(gold,551,321,25,8);
 oval(gold,551,314,19,14);box(ink,548,295,6,8);box(gold,544,292,14,5);
 if(step===0||step===3)for(let j=0;j<3;j++){
  const v=6*Math.sin(t*6)+22+j*8;line(gold,551+v,301-j*5,564+v,293-j*5,3);
 }
 if(closed)box('#0c163a70',0,0,720,400);
}
export const rooms=[
 {x:130,y:353,name:'Снеговик'}, {x:590,y:353,name:'Поезд'},
 {x:130,y:168,name:'Чай в лесу'}, {x:590,y:168,name:'Парк'}
];
function seat(c,x,y,col){
 const {box,oval}=pen(c);
 oval('#43272f66',x,y,36,5);box(ink,x-24,y-12,49,12);
 box(ink,x-29,y-52,58,27);box(col,x-26,y-50,52,31);
 box(ink,x-32,y-34,64,28);box(col,x-30,y-32,60,24);box('#ffedbf49',x-20,y-25,40,9);
 box('#46233066',x-22,y-32,3,23);box('#46233066',x+19,y-32,3,23);
}
export function house(c,t,f,h,guided,decorate=false){
 const {box,line,text,grad,at,label,glow,poly,oval}=brush(c),d=f.decor;
 box('#212439',0,0,720,400);
 for(let j=0;j<=1;j++){
  const y=168+j*185;
  box(grad(y-155,157,j?'#653e43':'#284952',j?'#d58861':'#67927e'),13,y-152,694,144);
  for(let m=20;m<703;m+=16)box('#2a1c3726',m,y-152,3,145);
  box('#37253a',13,y-28,694,7);box('#c78450',13,y-22,694,39);
  for(let n=0;n<4;n++){
   box('#a46043',13,y-20+n*9,694,2);
   for(let x=28+37*(n%2);x<700;x+=84)box('#844237',x,y-18+n*9,2,7);
  }
  box('#75473f',13,y+15,694,10);box('#efb379',13,y+15,694,3);
  box('#321e30',311,y-148,98,141);box('#705057',317,y-122,86,111);
  box('#a16855',322,y-119,76,108);box(ink,358,y-120,4,110);box('#f2b570',321,y-121,78,3);
  for(const s of [-1,1]){box('#5a3940',350+s*19,y-95,20,46);box(gold,354+s*19,y-92,12,39);}
  if(j||f.read.length<2)text(j?'↑  2':'↓  1',360,y-130,17,gold,'system-ui');
  for(const x of [266,454]){
   windowFrame(c,x-31,y-125,62,69,t);
   box('#693746',x-30,y-33,61,23);box('#ca7e54',x-33,y-37,67,6);
   if(d.plant)leaf(c,x-10,y-38,1.04);
   else{box(snow,x-10,y-52,17,14);box(clay,x-7,y-50,14,9);}
  }
 }
 for(const [i,{x,y,name}] of rooms.entries()){
  const open=f.read.includes(i),n=x<360?1:-1,book=x-78*n;
  stacks(c,book-25,y-119,50,108,i*7);
  if(d.shelves){
   if(f.shelfWall)stacks(c,x+137*n-27,y-95,54,54,19+i);
   else stacks(c,x+74*n-20,y-119,40,108,5+i);
  }
  box(ink,x-38,y-106,76,99);box('#dfab79',x-35,y-103,70,94);
  box(open?'#6c534a':'#53303a',x-32,y-100,64,90);cover(c,x,y-60,1.08,i);
  box('#76394a',x-55,y-5,110,15);box('#ffbf77',x-51,y-2,102,2);
  if(d.lamp)lamp(c,x+64*n,y-83);
  if(d.seat)seat(c,x+77*n,y,d.seat===1?'#862f42':'#146365');
  if(open&&!(i===0&&f.end===1))reader(c,x+74*n,y-8,2.1,i,0,true);
  label((open?'✓ ':'')+name,x,y-144,149,guided===i,18);
  if(guided===i){
   const b=y-111+Math.sin(t*5)*3;glow('#ffc45b77',x,b,44);poly(gold,x-10,b,x,b+11,x+10,b);
  }
 }
 if(d.lights){
  for(const y of [15,200]){
   for(let i=0;i<41;i++){
    const x=20+i*17,v=y+6*Math.sin(i*.628);
    line(ink,x,v,x+17,y+6*Math.sin((i+1)*.628),1.6);oval(i%3?gold:snow,x,v+3,2.8);glow('#ffb03361',x,v+3,12);
   }
  }
 }
 if(f.read.length>=2){box('#49314b',316,20,88,22);text('Мансарда',360,36,15,snow);box(ink,338,47,44,21);text('↓  1',360,63,15,gold,'system-ui');}
 if(!decorate){
  lion(c,449,309,2.6,t);
  if(f.end===1){reader(c,264,350,2.4,0);text('♥',264,278,23,gold);}
  if(f.read.length<4&&!f.met){
   reader(c,263,350,2.4,f.read.length,t*.2);
   const v=271+Math.sin(t*4)*3;oval(gold,263,v,14);text('!',263,v+7,22,ink);
  }
  if(f.met&&f.read.length<4)reader(c,h.x+(h.x>360?-41:41),h.y,2.3,f.read.length,h.walk?t:0);
  at(Math.round(h.x),Math.round(h.y),2.85,()=>drawAnyaSprite(c,0,0,h.walk?Math.floor(t*9)%4:0,h.dir));
 }
 box('#181827',0,382,720,18);text('P A P E R L I O N . R U     /     Р Е Д А К Ц И Я',360,395,12,'#ffd9a1','monospace');
}
export function attic(c,t,f,studio=false){
 const {box,poly,grad,text,at,flakes,oval,line}=brush(c);
 skyline(c,t,318,.38);flakes(t);
 poly('#593342',0,150,360,-95,720,150,720,400,0,400);
 windowFrame(c,229,50,264,180,t);
 box(grad(263,137,'#c2794b','#784443'),0,263,720,137);
 for(let i=0;i<6;i++)box('#48293666',0,275+i*24,720,3);
 stacks(c,31,150,156,135,13);stacks(c,535,150,156,135,32);
 lamp(c,507,154,2.3);leaf(c,200,289,1.6);
 seat(c,273,308,f.decor.seat===2?fir:'#823645');reader(c,273,292,3.8,4,0,true);
 at(426,310,4,()=>drawAnyaSprite(c,0,0,0,-1));lion(c,368,311,3,t);
 oval('#613544',349,353,172,26);oval('#e9b072',349,344,172,25);
 if(studio){
  for(let i=0;i<7;i++){
   const x=242+36*i;box(swatches[i],x,321,25,32);box('#fff1cd',x+2,324,20,8);box(ink,x+5,315,14,7);
   oval(swatches[(i+2)%8],x+16,355,11,3);
  }
  box(ink,250,51,221,130);box(snow,255,56,211,120);
  box('#e68757',263,65,194,81);oval('#eec267',408,96,23);
  for(let j=0;j<7;j++)poly(j%2?fir:'#27665a',265+23*j,146,295+j*23,87+j*6,315+23*j,146);
  if(f.feature===3){
   box('#94bdcd',263,65,194,81);box('#dce3db',263,126,194,20);
   for(const x of [278,307,431,451])pine(c,x,136,.45);
   line(ink,338,140,365,94,3);line(ink,389,140,365,94,3);
   for(let j=0;j<8;j++){
    const u=j*Math.PI/4+t*.19,x=365+27*Math.cos(u),y=98+27*Math.sin(u);
    line(fir,365,98,x,y);box(j%2?clay:gold,x-5,y,10,7);
   }
  }
  text('ХУДОЖНИКИ',360,168,17,ink);return;
 }
 for(let i=0;i<4;i++){c.save();c.translate(237+72*i,332);c.rotate(-.08+i*.05);cover(c,0,0,.78,i);c.restore();}
 box(snow,225,88,270,82);text('КНИГИ ГОДА',360,126,27,ink);text('34 книги  /  12 номинаций',360,152,18,clay);
}
export const panes=[[125,191],[354,130],[587,208]];
export function evening(c,t,lit,zoom=0){
 const {box,grad,text,at,flakes,glow,oval,poly,line}=brush(c);
 skyline(c,t,395,.04+zoom*.94);box('#26304b',0,389,720,11);
 const s=1-.66*zoom;
 c.save();c.translate(360,391);c.scale(s,s);c.translate(-360,-391);
 for(let i=0;i<3;i++){
  const [x,y]=panes[i],on=lit.includes(i);
  box(ink,x-107,y-84,214,411-y+84);box(['#673d4c','#484061','#294c61'][i],x-103,y-80,206,390-y+80);
  box(ink,x+35,y-117,30,36);box(snow,x+32,y-119,36,7);
  for(let j=0;j<4;j++)oval('#e8dcdc38',x+50+Math.sin(t+j)*8,y-121-(j*10+t*8)%44,7+j*3);
  box('#b1c9de',x-111,y-85,222,10);box('#fff7e4',x-111,y-85,222,5);
  for(let k=0;k<4;k++)for(let j=y+76;j<350;j+=53){
   const u=x-89+k*49;box(ink,u,j,34,41);
   box(zoom>(k+1)/6?gold:'#182b48',u+4,j+4,26,34);box('#8d9cae',u-2,j+40,38,4);box(ink,u+16,j,2,39);
  }
  box(ink,x-78,y-58,156,115);box(on?'#f4af64':'#182338',x-73,y-53,146,105);
  if(on){
   glow('#ffc06377',x,y,137);box('#97544a',x-73,y+31,146,21);
   if(i===0){stacks(c,x-68,y-48,39,81,3);reader(c,x+7,y+24,2.9,2,0,true);reader(c,x+41,y+30,2,0);}
   if(i===1){
    lamp(c,x-42,y-30);reader(c,x+7,y+27,2.9,3);
    box('#734544',x-42,y+9,103,10);box(snow,x-9,y-14,57,23);
    line(clay,x-1,y,x+14,y-10,3);line(fir,x+14,y-10,x+39,y+6,3);
   }
   if(i===2){seat(c,x+13,y+41,clay);reader(c,x+13,y+25,3,1,0,true);leaf(c,x-45,y+46,1.2);}
  }else{
   box('#384767',x-66,y-46,132,88);box(ink,x-2,y-46,4,88);
   glow('#ffc85e63',x,y,57);oval(ink,x,y,23);text(String(i+1),x,y+8,26,gold);
  }
  box(snow,x-83,y+52,166,7);
 }
 box('#e3dfe2',0,358,720,42);box('#a8bdd1',0,368,720,32);
 for(let i=0;i<3;i++)pine(c,13+i*335,370,.95);
 at(339,379,2.8,()=>drawAnyaSprite(c,0,0,0,1));lion(c,379,382,2.3,t);
 c.restore();
 if(zoom>.25){
  const u=(t*96%1150)-335;
  box('#122035',0,363,720,13);box('#78859e',0,363,720,3);
  for(let i=0;i<3;i++)at(u+i*114,330,1,()=>{
   box(ink,0,0,111,34);box('#29707a',2,2,107,28);box(snow,3,2,105,3);
   for(let j=0;j<5;j++){box(gold,6+20*j,8,16,15);reader(c,15+20*j,22,.55,j,0,true);}
  });
  for(const [x,k] of [[22,1.26],[128,.69],[195,1.44],[492,.71],[652,1.37],[705,.86]])pine(c,x,407,k);
 }
 flakes(t,110);
}
