import {pen} from './magicArt.js?v=95';
import {pine,cover} from './pressArt.js?v=99';
import {apartment,homeAnya,folded} from './saturdayArt.js?v=69';
import {drawPaperLionSprite,drawNikitaSprite} from './sprites.js?v=57';
import {corgi} from './silvaArt.js?v=62';
import {goods,clock} from './feastData.js?v=101';

export const ink='#202037',cream='#fff0ce',red='#b63740',fir='#16534d',mint='#84dabc',gold='#ffd276',blue='#46688a',wood='#a96544';
const palette=[red,cream,blue,gold,fir,'#ed9065'];
export function brush(c){
 const b=pen(c);
 function tag(title,x,y,w,active=false,size=17){
  b.box(ink,x-w/2-2,y-2,w+4,33);b.box(active?gold:fir,x-w/2,y,w,29);
  b.text(title,x,y+21,size,active?ink:cream,'Georgia');
 }
 function floor(y){
  b.box('#945643',0,y,800,450-y);
  for(let j=0;j<12;j++){const v=y+j*20;
   b.box(j%2?'#a56549':'#ac704d',0,v,800,18);
   for(let x=j%2?70:0;x<800;x+=160)b.box('#754338',x,v,2,18);
  }
 }
 function garland(x,y,w,t){
  for(let i=0;i<32;i++){
   const u=x+i*w/32,v=y+Math.abs(Math.sin(i*.39))*28;
   b.line(ink,u,v,u+w/32,y+Math.abs(Math.sin((i+1)*.39))*28,2);
   const p=[gold,'#ff7462',mint,cream][i%4];
   b.oval(p,u,v+5,4);b.glow(p+'af',u,v+5,15+Math.sin(t*2+i)*6);
  }
 }
 return {...b,tag,floor,garland};
}
export function feastMark(c,t,open,done){
 const {at,box,poly,glow,oval,text}=pen(c);
 at(73,3443,1,()=>{
  box(ink,-39,-53,78,56);box('#9b4239',-36,-51,72,50);
  poly(ink,-46,-46,-31,-71,31,-71,46,-46);box('#ecf3fa',-40,-54,80,7);
  box(ink,-33,-42,66,34);
  for(let i=0;i<4;i++){box(open?gold:blue,-30+i*16,-39,12,28);if(open)glow('#ffb14966',-24+16*i,-20,15);}
  box(fir,-41,-56,82,13);text('30 ДЕКАБРЯ',0,-46,10,cream);
  oval(ink,0,-6,25,9);oval(cream,0,-9,24,7);
  for(let j=0;j<18;j++)box([gold,fir,red][j%3],j*11%34-18,-16+j*7%8,5,4);
  if(done)for(let k=0;k<8;k++)oval(k%2?gold:mint,-35+10*k,-61+Math.sin(t*2+k)*2,2);
 });
}
export function ingredient(c,id,x,y,k=1){
 const {at,box,oval,line,poly,ring,text}=pen(c),col=goods[id][3];
 at(x,y,k,()=>{
  oval('#361f3740',0,22,29,6);
  if([0,2,3,8,9,23,29,32,36].includes(id)){
   oval(ink,0,1,22,23);oval(col,0,0,20,21);oval('#fff7dc66',-8,-7,6,7);
   if(id!==2&&id!==0){line(fir,0,-16,3,-26,3);oval('#429357',9,-23,10,5);}
   if(id===0)for(let j of [-7,6,11])oval(wood,j,(j*3)%14,2);
  }else if(id===1){poly(col,-10,-14,18,-6,-12,28);for(let i=-1;i<=1;i++)line(fir,4,-10,5+i*14,-30,6);}
  else if([15,13,18,5,11].includes(id)){
   box(cream,-30,-16,60,37);for(let j=0;j<4;j++){box(col,-26+j*13,-12,11,29);box('#fff7cc60',-23+j*13,-10,3,24);}
  }else if([16,20,27,19].includes(id)){
   for(let i=0;i<3;i++){box('#87512f',-27,-9+9*i,54,10);box(col,-27,-10+9*i,54,8);}
   if(id===16)for(let i=0;i<6;i++)oval('#d58b39',i*19%46-22,i*13%21-6,3);
  }else if([33,34,35].includes(id)){
   box(ink,-14,-13,28,40);box(col,-12,-12,24,37);box(col,-6,-30,12,26);
   box(gold,-7,-32,14,7);box(cream,-11,-4,22,18);box(red,-5,1,10,6);
  }else if(id===40){oval(cream,0,7,23,14);box(cream,-15,-24,9,30);oval(cream,-12,-23,9);box('#ef9628',-31,-24,12,6);oval(ink,-16,-25,2);}
  else{
   box(ink,-22,-21,44,46);box(col,-19,-19,38,41);oval(cream,0,-19,21,6);
   box('#f9efcc',-19,-7,38,18);box(fir,-11,-2,22,5);box('#fff5cc66',-15,-16,5,34);
   if([4,10,21].includes(id))for(let j=0;j<6;j++)oval(col,j*8%28-14,j*5%6-22,3);
  }
 });
}
function skyline(c,t,x,y,w,h,night){
 const {box,oval,grad,glow}=brush(c);
 box(ink,x-7,y-7,w+14,h+14);box(grad(y,h,night?'#132349':'#7daac6',night?'#885573':'#f6dcc0'),x,y,w,h);
 c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.translate(x,y);
 oval(cream,w*.69,38,21);glow('#fff2c25a',w*.69,38,52);
 for(let i=0;i<w/39;i++){
  const u=i*41,v=h*.54+(i*29%45)-15;
  box(blue,u,v,38,h);box(cream,u,v,38,3);
  for(let j=0;j<15;j++)box(night&&(i+j)%3?gold:ink,u+4+j%3*11,v+9+Math.floor(j/3)*14,6,8);
 }
 for(let i=0;i<66;i++)box('#fff9e6d9',i*87.61%w,(i*39.13+t*(13+i%20))%h,2,3);
 c.restore();box('#783d36',x+w/2-3,y,6,h);box('#783d36',x,y+53,w,5);box('#f4dbb8',x-11,y+h,w+22,7);
}
function shelves(c,x,y,w,n){
 const {box}=pen(c);
 box('#472c32',x-6,y-4,w+12,n*41+8);
 for(let j=0;j<n;j++){
  const v=y+41*j;
  for(let u=3;u<w-10;){const h=17+(u*17+j*7)%21,d=4+(j+u)%8;
   box(palette[(j+u)%6],x+u,v+39-h,d,h);box('#fff9cc80',x+u,v+44-h,d,2);u+=d+1;}
  box('#db9261',x,v+38,w,4);
 }
}
export const rooms=['Спальня','Гостиная','Кухня','Прихожая','Балкон'];
export const stops=[
 [[173,'Кровать','rest'],[409,'Телефон','phone'],[644,'Носки','socks']],
 [[102,'Диван','rest'],[347,'Винил','music'],[630,'ТВ','tv']],
 [[94,'Холодильник','fridge'],[287,'Мойка','sink'],[481,'Плита','cook'],[691,'Стол','table']],
 [[160,'Домофон','door'],[398,'Дверь','door'],[619,'Пылесос','vacuum']],
 [[155,'Коробки','storage'],[401,'Гирлянда','lights'],[639,'Мандарины','peel']]
];
export function room(c,t,f,h,stars,focus,story=false){
 const {box,oval,poly,line,at,glow,grad,text,tag,floor,garland,star,ring}=brush(c);
 const n=f.room,night=parseInt(clock(f))>=16;
 if(n===1){
  at(0,0,5/3,()=>apartment(c,t,{weather:night?2:3,loose:true,tree:true,crystal:true,vinyl:!!f.music,blanket:true,garland:f.garland===2,tv:true,light:night?1:0,stars},
   {x:h.x*.6,y:218,frame:h.walk?Math.floor(t*9)%4:0,dir:h.dir},{x:321,y:220,pose:'sit',dir:-1},'home',-1,-1));
 }else{
  box(grad(0,345,night?'#70464a':'#d69d72',night?'#b87752':'#f4ce90'),0,0,800,450);
  for(let x=0;x<800;x+=17)box('#5a202318',x,0,3,309);
  floor(308);box('#713b35',0,297,800,11);
  if(n===0){
   shelves(c,6,33,114,6);skyline(c,t,178,38,290,173,night);
   shelves(c,579,36,202,6);cover(c,670,156,1.3,1);
   box('#572d38',28,194,327,133);box('#bc685e',39,202,305,95);
   oval(cream,105,234,64,28);box('#275665',42,244,319,66);
   for(let i=0;i<10;i++)for(let j=0;j<2;j++)folded(c,63+31*i,259+29*j,10,(i+j)%4,.12,6);
   box(wood,367,265,117,60);box(ink,397,255,41,12);box(mint,400,255,34,6);
   corgi(c,177,259,t*25,-1,'sit',2.4);oval('#983949',426,367,289,50);
   at(497,285,3,()=>drawPaperLionSprite(c,0,0,t*44));
  }else if(n===2){
   for(let i=0;i<26;i++)for(let j=0;j<5;j++)box((j+i)%2?'#efdcae':'#c3d6c3',i*32,84+j*29,30,27);
   skyline(c,t,202,22,176,139,night);
   for(let x of [393,523,653]){
    box(ink,x,17,127,110);box(fir,x+4,21,119,102);box('#367568',x+10,27,107,90);oval(gold,x+94,101,5);
   }
   box('#733641',0,203,800,114);box('#edbd86',0,202,800,12);
   for(let i=0;i<5;i++){box('#365e57',164+i*124,218,120,93);box('#98a879',205+i*124,231,41,6);}
   box(ink,22,24,141,302);box('#e9cc99',27,28,131,291);box('#b39176',28,131,130,6);
   for(let y of [83,154])box('#82504a',134,y,8,41);
   for(let i=0;i<5;i++)folded(c,49+(i*73)%73+i*12,56+i*29,9,i%4,.21,5);
   box('#a2acb0',210,194,143,17);line(ink,264,194,264,157,6);line(ink,264,157,299,157,6);line(ink,299,157,299,173,6);
   box(ink,400,204,165,110);box('#352e42',408,234,149,72);
   for(let i=0;i<4;i++)oval(cream,424+i*37,218,7);
   box('#598399',410,163,76,45);box(ink,406,161,83,7);box('#bf4c36',501,181,54,26);
   for(let j=0;j<4;j++)oval('#fff7de88',421+j*17+Math.sin(t*3+j)*5,154-(t*18+j*7)%34,5,8);
   at(614,198,3,()=>drawPaperLionSprite(c,0,0,t*43));
   oval('#804031',680,319,102,36);oval('#ebbd83',680,306,105,33);
   box(wood,620,322,13,53);box(wood,738,322,13,53);
   for(let i=0;i<3;i++)ingredient(c,[32,6,3][i],651+i*37,296,.7);
   corgi(c,210,355,t*37,1,'judge',1.8);
  }else if(n===3){
   box(ink,290,14,206,315);box('#764437',299,21,188,298);box('#a36041',314,36,158,266);
   oval(brassColor,461,180,9);oval(ink,392,124,5);box(cream,361,61,64,37);text('30',391,88,22,ink);
   box('#f9d99a',92,84,108,119);box(ink,105,99,82,51);box(mint,111,105,70,37);
   for(let i=0;i<6;i++)oval(ink,123+i%3*22,165+Math.floor(i/3)*18,6);
   box(wood,547,57,216,13);for(let i=0;i<3;i++){box(ink,570+63*i,68,6,31);box(palette[i],548+63*i,97,52,138);}
   oval('#c34139',627,306,53,24);line(ink,650,288,719,178,8);oval(ink,606,318,16);
   box('#843046',276,337,241,61);text('ДОБРО ПОЖАЛОВАТЬ',396,373,18,cream);
   corgi(c,253,334,t*46,-1,'sniff',1.8);
  }else{
   skyline(c,t,16,14,768,264,night);for(let j=1;j<5;j++)box(cream,j*154,16,10,260);
   pine(c,404,327,2.9);for(let i=0;i<3;i++){box('#784234',23+i*78,220+i*18,92,95);box('#d59966',27+i*78,224+i*18,84,86);box('#f5da99',59+i*78,224+i*18,16,85);}
   box('#91502b',552,249,193,78);for(let i=0;i<12;i++)ingredient(c,32,570+i%6*28,227+Math.floor(i/6)*28,.69);
  }
  if(n!==0&&!f.noNikita){
   const busy=f.assigned!=null,ux=(n===2?362:532)+(busy?74*Math.sin(t*.93):0);
   at(ux,334,2.8,()=>drawNikitaSprite(c,0,0,busy?Math.floor(t*5)%4:0,Math.cos(t*.93)>0?1:-1));
   if(busy){if(f.assigned==='potato')ingredient(c,0,ux-14,309,.53);
    else if(f.assigned==='clean'){line(ink,ux-9,309,ux-46,350,4);box(red,ux-66,346,45,11);}
    else oval(cream,ux-22,310,26,8);}
  }
  at(h.x,370,2.7,()=>homeAnya(c,0,0,h.walk?Math.floor(t*9)%4:0,h.dir,true));
 }
 if(n!==1&&f.garland&&(f.garland===n+1))garland(20,12,783,t);
 if(story){
  if(f.chores.includes('socks')){
   // The pair is back on Anya's feet for the rest of the day.
   const x=h.x,y=n===1?365:370,k=n===1?1.65:2.7;
   for(let d of [-1,1]){
    box(red,x+d*3*k-3*k,y-3*k,6*k,5*k);
    box(cream,x+d*3*k-3*k,y-3*k,6*k,k);
    star(gold,x+d*3*k,y,1.48*k);
   }
  }
  const sun=parseInt(clock(f))<16;
  if(n!==1){box(sun?'#ffd4a123':'#25102d40',0,0,800,450);glow('#ffb24170',n===2?501:251,111,284);}
  for(let i=0;i<36;i++){const u=i*149.1%790+Math.sin(t+i)*4,v=355-((t*9+i*63)%346);oval('#ffedbf88',u,v,1.3);}
  if(n===2){
   for(let j=0;j<4;j++){const u=395+j*28;line(ink,u,123,u,151,3);oval(j%2?wood:ink,u,155,6,9);}
   box(cream,157,166,35,38);box(blue,161,185,27,6);box(fir,167,151,13,16);
   for(let j=0;j<3;j++){line(fir,730,163,711+j*20,112+j*7,4);oval('#45804d',711+j*20,110+j*7,9,16);}
   box(wood,712,159,44,43);
   for(const [j,id] of f.finished.entries())dish(c,id,619+32*j,305+13*Math.cos(j*2.7),.53,detail(f,id));
  }
  if(n===3)for(let j=0;j<3;j++){const u=32+j*52;ring(ink,u+22,287,14,24,4);box(j===1?fir:red,u,284,46,54);star(gold,u+22,307,12);}
  return;
 }
 stops[n].forEach(([x,label],i)=>tag(label,x,402,n===2?179:192,i===focus,18));
}
const brassColor=gold;
export function board(c,t){
 const {box,oval,line,grad}=brush(c);
 box(grad(0,450,'#68363a','#b97448'),0,0,800,450);
 for(let i=0;i<9;i++){
  box('#46293466',0,50*i,800,3);
  for(let j=0;j<12;j++)box('#ffc17830',j*75,50*i+8+((j*13+i*19)%37),18+j*6,2);
 }
 box('#fff1cd',0,0,120,450);
 for(let i=0;i<12;i++)box('#ac23464a',0,i*40,120,18);
 for(let i=0;i<3;i++)box('#b323484b',i*40,0,19,450);
 box('#54293499',100,53,621,363);box('#e4aa64',93,44,620,363);
 for(let i=0;i<25;i++)box('#73352612',98+i*25,44,12,363);
 oval('#844337',132,82,17);oval('#512c35',132,82,11);
 for(let j=0;j<3;j++)pine(c,760,462-j*35,.9);
 ingredient(c,32,49,362,1.3);ingredient(c,32,91,401,.9);
}
export function dish(c,id,x,y,k=1,data={}){
 const {at,box,oval,poly,line,ring,text,star}=brush(c);
 at(x,y,k,()=>{
  oval('#361b3657',3,6,56,41);oval(ink,0,1,55,41);oval(cream,0,0,53,39);oval('#eec997',0,0,46,33);
  if(data.swap){oval(gold,31,16,10);star(red,31,16,8);}
  if(id<=3){
   oval([cream,'#ac2356','#faf0cb','#ffcd57'][id],0,0,43,31);
   for(let j=0;j<72;j++){
    const a=2.4*j,u=Math.sqrt(j)*4.5;
    const cols=[[gold,'#599a49','#ec8066','#eda6ae',data.corn?gold:'#569a3c'],['#dc4b72','#ef7691','#7f2341','#edca64'],[red,cream,gold,'#e98469'],['#f5b933',cream,gold]][id];
    box(cols[j%cols.length],Math.cos(a)*u-3,Math.sin(a)*u*.71-3,6,5);
   }
   for(let j=0;j<(data.sauce||0);j++)line('#fff5d5',-29,-20+j*6,30,-15+j*6,3);
   if(data.chocolate)for(let j=0;j<7;j++)box('#663329',-21+j*6,7*Math.sin(j*4),5,5);
   if(data.less)oval('#eec997',23,10,16,12);
  }else if(id===4||id===5){
   for(let j=0;j<15;j++)oval('#ef9f32',34*Math.cos(j*.42),23*Math.sin(j*.42),8,6);
   oval('#8e3828',0,0,31,21);oval('#de7130',0,-4,26,17);
   if(id===4){for(const i of [-1,1]){oval('#ab4527',23*i,11,12,9);oval(cream,i*34,16,6,4);}}
   else for(let j=0;j<5;j++)line(cream,-16+j*8,-16,-11+j*8,9,4);
  }else if(id===6){
   for(let i=0;i<8;i++){const u=Math.cos(i*.9)*28,v=Math.sin(i*.9)*19;oval('#ca9562',u,v,14,9);oval(cream,u,v-3,13,9);oval('#e7c491',u,v-1,8,4);}
   if(data.surprise)star(gold,0,0,10);
  }else if(id<=10){
   for(let i=0;i<4;i++){const u=i%2*37-18,v=Math.floor(i/2)*26-13;
    oval('#b7612e',u,v,19,12);oval(id===9?gold:cream,u,v-2,16,9);
    if(id===8)oval('#726250',u,v-2,13,5);
    else for(let j=0;j<7;j++)oval(id===7?'#ef5d29':id===10?fir:'#9c6534',u-10+j*3,v+j%3*3-5,3);
   }
  }else if(id<13){
   for(let j=0;j<5;j++)oval(j%2?'#a5552e':cream,0,10-j*5,39,23);
   if(id===12)oval('#ebaf56',0,-12,37,20);
   for(let i=0;i<9;i++)oval(red,Math.cos(i*.7)*30,Math.sin(i*.7)*15-11,4);
  }else if(id<15){
   for(let i=0;i<7;i++){const u=i?29*Math.cos(i*1.04):0,v=i?19*Math.sin(i*1.04):0;
    if(id===14)ingredient(c,data.fruit??32,u,v,.57);else {poly(palette[i%5],u-17,v-8,u+17,v+8,u+17,v-8,u-17,v+8);oval(palette[(i+2)%5],u,v,11,8);}}
  }else if(id!==19){
   for(let j=-1;j<2;j++){oval(cream,j*24,9,10,8);box('#8b6956',j*24-2,-7,4,16);
    oval(cream,j*24,-12,13,14);oval(id===18?red:gold,j*24,-13,10,10);}
   if(id!==18)ingredient(c,data.drink??(id+18),0,-13,.96);
  }else{
   oval('#bb653d',0,0,45,33);oval(gold,0,0,40,29);
   for(let i=0;i<8;i++)oval(i<4?red:data.pizza==='Грибы'?cream:data.pizza==='Оливки'?ink:gold,26*Math.cos(i*.79),19*Math.sin(i*.79),6,5);
   for(let j=-2;j<=2;j++)line(cream,37*Math.cos(j),26*Math.sin(j),-37*Math.cos(j),-26*Math.sin(j),2);
  }
  for(const [j,path] of (data.icing||[]).entries())for(let i=1;i<path.length;i++){
   const [u,v]=path[i-1],[a,b]=path[i];
   line(data.colors?.[j]||data.ink||red,u*.235,v*.215-6,a*.235,b*.215-6,2.4);
  }
 });
}
export const accents=['Свеча','Ветка','Салфетка','Тарелка','Бокал','Звезда','Никита','Аня','Лев','Сильва'];
export const cloths=['Клюква','Хвоя','Лён','Ночное небо'];
export const lightNames=['Лампа','Свечи','Огоньки'];
export const musicNames=['Тишина','Телевизионная','Винил'];
export const detail=(f,i)=>({...f.progress[i],chocolate:f.sub?.[5]===31,corn:f.sub?.[4]===10,fruit:f.sub?.[32],drink:f.sub?.[i+18],less:f.tasted===i});
export function feastTable(c,t,f,sel=-1){
 const {box,oval,line,poly,at,glow,ring,star,text,grad,garland}=brush(c);
 box(grad(0,450,'#17192f','#503247'),0,0,800,450);
 for(let i=0;i<10;i++)box('#1e15284d',0,45*i,800,3);
 for(let i=0;i<f.guests;i++){const x=400+Math.cos(i*Math.PI*2/f.guests)*380,y=225+Math.sin(i*Math.PI*2/f.guests)*211;oval('#875838',x,y,45,40);oval('#ac754e',x,y,36,32);}
 box('#754b39',34,31,732,388);box('#efbe84',41,37,718,376);
 box(['#982f42','#1b5148','#e6c496','#29395a'][f.cloth],47,43,706,364);
 for(let i=0;i<35;i++)box('#fff7d513',48+i*20,43,7,364);
 for(let i=0;i<18;i++)box('#fdecbb19',47,46+i*20,706,7);
 for(let j=0;j<2;j++){
  const y=53+j*342;box('#ffe3afaa',51,y,695,2);
  for(let i=0;i<32;i++)star('#ffefa999',61+i*22,y+1,4);
 }
 f.places.forEach(({id,x,y},i)=>{
  if(id>=0)dish(c,id,x,y,1,detail(f,id));
  else at(x,y,1,()=>{
   switch(-id){
    case 1:oval('#cfa55a',0,10,20,11);box(cream,-9,-18,18,29);oval('#ffbb48',0,-27,6,11+Math.sin(t*5));glow('#ffb53799',0,-23,54);break;
    case 2:for(let j=0;j<11;j++){line('#205338',-38+j*7,10,-54+j*7,-12,7);line('#45805b',-38+j*7,8,-25+j*7,-9,6);}oval(red,2,2,9);break;
    case 3:poly(cream,-24,18,0,-29,24,18);poly(red,-18,18,1,-17,9,18);break;
    case 4:oval('#5e362d60',0,3,36,32);oval(cream,0,0,36,31);ring('#b48f68',0,0,29,25,2);line(cream,-43,-20,-43,18,3);line(cream,43,-20,43,18,3);break;
    case 5:oval(cream,0,15,13,6);box(cream,-2,-3,4,18);oval('#fff1cc99',0,-15,14,20);oval('#e8a636',0,-10,11,11);break;
    case 6:folded(c,0,0,26,3,.44,6);break;
    case 7:at(0,10,2.4,()=>drawNikitaSprite(c,0,0,0,1));break;
    case 8:at(0,18,1.65,()=>homeAnya(c,0,0,0,-1,true));break;
    case 9:at(0,4,3.8,()=>drawPaperLionSprite(c,0,0,t*44));break;
    case 10:corgi(c,0,10,t*39,-1,'sit',1.45);break;
   }
  });
  if(i===sel)ring(mint,x,y,id>=0?58:38,id>=0?46:37,3);
 });
 if(f.lights===1){box('#2b142f57',0,0,800,450);for(const q of f.places)if(q.id===-1)glow('#ffc25899',q.x,q.y-15,110);}
 if(f.lights===2||f.garland)garland(10,8,800,t);
 if(!f.places.some(p=>p.id===-10))corgi(c,701,438,t*42,-1,'sit',1.87);
}
