import {brush,board,ingredient,dish,detail,ink,gold,cream,fir,mint,blue,wood} from './feastArt.js?v=102';
import {names,clamp} from './feastData.js?v=101';

export function hands(api,id,type,q,finish){
 if(!['cut','peel','mix','spread','tray','chill'].includes(type))return false;
 const {page,btn,ring,save,say,f}=api;
 const loaf=id===7||id===8,ice=type==='chill';
 const config={
  cut:[loaf?'Багет наискосок':'Нож по доске',loaf?'Режь багет сверху вниз по светлой линии.':'Проведи ножом вниз по подсвеченной линии. Лев собирает кусочки в миску.',5],
  peel:['Тонкая кожура','Потри картофелину пальцем или мышкой. Под кожурой покажется светлая мякоть.',8],
  mix:['Тазик на весь год','Подхвати ложку и сделай два оборота по часовой стрелке. Можно отпустить и продолжить.',16],
  spread:['Сливочное масло','Проведи по ломтикам из стороны в сторону. Под ножом останутся полоски масла.',12],
  tray:['Ужин в духовку','Перетащи кусочки из миски слева на противень. Можно по очереди нажать на миску и свободное место.',6],
  chill:['Лёд с балкона','Переложи кубики из формы слева в ведёрко справа. Можно перетаскивать или коснуться по очереди.',4]
 };
 const [name,tip,total]=config[type],z=q.hands??={};
 // An unfinished action from the previous release keeps its completed fraction.
 const h=z[type]??={marks:[],turn:0};
 if(!h.ready){
  h.marks=Array.from({length:Math.min(total-1,Math.floor(q.n*total/({cut:7,peel:6,mix:12,spread:4,tray:6,chill:4}[type])))},(_,n)=>n);
  h.turn=h.marks.length*Math.PI/4;h.ready=true;
 }
 let last=null,held=null,knife=0,armed=false;
 const count=()=>h.marks.length;
 const spots=i=>type==='peel'?[400+106*Math.cos(i*.785),216+76*Math.sin(i*.785)]:
  type==='spread'?[228+i%6*66,146+Math.floor(i/6)*147]:
  ice?[440+i%2*104,160+Math.floor(i/2)*89]:[405+i%3*98,154+Math.floor(i/3)*130];
 function update(msg){say(name+' · '+count()+'/'+total,msg||tip);}
 function mark(i){
  if(i==null||i<0||i>=total||h.marks.includes(i))return;
  h.marks.push(i);
  if(count()===total){delete z[type];finish();return;}
  ring();save();update();
 }
 function cutX(){return 584-84*count();}
 function point(x,y,start){
  const next=Array.from({length:total},(_,i)=>i).find(i=>!h.marks.includes(i));
  if(type==='cut'){
   const u=cutX()+(loaf?(y-205)*.25:0);
   if(Math.abs(x-u)<65&&y>=61&&y<364){
    if(start&&y>224){mark(next);knife=0;return;}
    knife=clamp(y-99,0,202);
    if(knife>163){knife=0;mark(next);}
   }
  }else if(type==='mix'){
   const a=Math.atan2(y-220,x-400);
   if(Math.hypot(x-400,y-220)>35&&last!=null){
    const diff=Math.atan2(Math.sin(a-last),Math.cos(a-last));
    h.turn+=clamp(diff,0,.8);
    if(h.turn>=(count()+1)*Math.PI/4)mark(next);
   }
   last=a;
  }else if(type==='spread'||type==='peel'){
   const i=Array.from({length:total},(_,j)=>j).find(j=>{const [u,v]=spots(j);return !h.marks.includes(j)&&Math.hypot(x-u,y-v)<(type==='peel'?61:45);});
   mark(i);
  }else{
   if(start&&x<343){armed=true;return;}
   if(armed&&x>=345){
    const j=ice?(Math.hypot(x-495,y-210)<143?next:-1):Array.from({length:6},(_,n)=>n).find(i=>{const [u,v]=spots(i);return Math.hypot(x-u,y-v)<62;});
    if(j!=null&&j>=0&&!h.marks.includes(j)){armed=false;mark(j);}
   }
  }
 }
 function paint(c,t){
  const {box,oval,line,poly,grad,at,star,ring,glow,tag}=brush(c);
  board(c,t);
  if(type==='cut'){
   const veggie=loaf?'#d58834':id===0?'#d87773':'#e0ad5b';
   oval('#69351461',397,232,241,78);
   const w=cutX()-130;
   box('#a35533',147,146,w,151);box(veggie,148,135,w,144);
   oval(veggie,151,207,37,72);oval('#ac5436',cutX()+15,210,29,76);oval(loaf?cream:'#ffd496',cutX()+17,207,22,65);
   for(let j=0;j<21;j++)oval('#fff0bc77',164+j*91%(w-14),152+j*17%100,4,3);
   for(let j=0;j<count();j++){
    const x=630-j*63;
    if(loaf){oval('#9d562d',x,229,30,73);oval('#ffdda5',x,223,25,66);for(let n=0;n<9;n++)oval(wood,x+n*11%31-15,178+n*37%100,2);}
    else for(let r=0;r<4;r++){box('#a5583a',x-24,148+r*40,44,35);box(veggie,x-20,145+r*40,42,31);box('#fff1bc66',x-18,147+r*40,36,5);}
   }
   const x=cutX();for(let j=0;j<13;j++)box(cream,x-2+(loaf?(j-6)*4:0),114+j*16,5,9);
   poly(fir,x-15,317,x+16,317,x,341);
   at(x,110+knife,1,()=>{c.rotate(loaf?-.23:0);box(ink,-53,-10,57,20);box(wood,-49,-7,51,13);oval(gold,-35,0,3);
    poly(ink,0,-18,121,-18,111,8,7,24,0,18);poly('#cce0df',4,-14,115,-14,106,5,5,18);line(cream,7,16,104,4,3);});
  }else if(type==='peel'){
   oval('#75442c',406,230,177,142);oval('#b97438',396,216,173,139);
   oval('#ffdf97',400,213,94,64);
   for(let j=0;j<8;j++){
    const [u,v]=spots(j),ok=h.marks.includes(j);
    oval(ok?'#ffe19d':'#cc8743',u,v,58,56);
    if(ok){const x=175+j*60;line('#ad6332',x,345,x+29,358,7);line('#d59044',x+29,358,x+44,342,6);}
    else{oval(wood,u-6,v+11,5);oval('#ffbf7277',u+16,v-14,10,5);star(cream,u,v,10);}
   }
  }else if(type==='mix'){
   box('#254757',0,0,800,450);
   for(let j=0;j<22;j++)box('#70b1a922',j*38,0,19,450);
   oval(ink,400,230,251,184);oval('#a9bfcc',400,217,248,184);oval(cream,400,211,235,172);
   at(400,217,3.98,()=>{c.rotate(h.turn*.24);dish(c,id,0,0,1.05,detail(f,id));});
   const a=h.turn-1.57,x=400+Math.cos(a)*141,y=214+Math.sin(a)*110;
   for(let j=0;j<16;j++)oval(j<count()?mint:gold,400+216*Math.sin(j*Math.PI/8),217-153*Math.cos(j*Math.PI/8),5);
   line(ink,x,y,x+109,y-107,17);line('#d3e2e8',x,y,x+109,y-107,12);oval(blue,x,y,27,34);oval('#cedfe6',x,y-6,21,26);
   const u=400+Math.cos(a+.6)*141,v=214+Math.sin(a+.6)*110;glow('#ffe17dbb',u,v,35);star(fir,u,v,16);
  }else if(type==='spread'){
   for(let j=0;j<4;j++){
    const x=292+j%2*200,y=151+Math.floor(j/2)*146;
    oval('#853d2e',x,y+3,105,66);oval('#da893e',x,y,102,64);oval('#f8d59b',x,y-5,91,54);
    for(let n=0;n<21;n++)oval('#c08248',x+Math.sin(n*8)*67,y+Math.cos(n*7)*33,3);
   }
   for(const i of h.marks){const [x,y]=spots(i);oval('#ffeda0',x,y,41,38);line('#fff7c0',x-21,y-20,x+24,y-14,4);}
   const x=held?.[0]??618,y=held?.[1]??88;line(ink,x,y,x+98,y-52,14);line(cream,x,y,x+60,y-31,20);
  }else{
   const food=ice?null:[id===4?13:15,0,0,14,9,16];
   function item(i,x,y){
    if(ice){box(blue,x-33,y-32,68,64);box('#b0e5f3',x-32,y-34,64,59);line(cream,x-19,y+6,x+9,y-22,7);}
    else ingredient(c,food[i],x,y,1.36);
   }
   oval(ink,213,219,114,141);oval(armed?mint:cream,213,214,106,134);
   if(ice){oval('#34728a',500,215,146,153);oval('#cad6d1',500,207,139,145);oval('#27536a',500,207,129,130);}
   else{box(ink,343,65,326,299);box('#47596c',351,73,310,284);}
   for(let i=0;i<total;i++){
    const [x,y]=spots(i);
    if(h.marks.includes(i))item(i,x,y);
    else{ring('#ffdfa788',x,y,39,39,2);item(i,178+69*(i%2),148+Math.floor(i/2)*73);}
   }
   if(armed&&held)item(count(),...held);
   tag(armed?'Клади сюда →':'Возьми слева',205,364,182,true);
  }
  tag(name+' · '+count()+'/'+total,400,401,344,true);
 }

 page(type,names[id]+' · '+name,tip,{draw:paint,down:(x,y)=>{held=[x,y];point(x,y,true);},
  move:(x,y)=>{held=[x,y];point(x,y,false);},up:()=>{held=null;last=null;knife=0;save();}});
 // The alternate controls also work with the keyboard.
 btn(({cut:'Провести ножом',mix:'Помешать',peel:'Снять кожуру',spread:'Намазать',tray:'Переложить',chill:'Бросить лёд'})[type],()=>{
  if(type==='mix')h.turn=(count()+1)*Math.PI/4;
  mark(Array.from({length:total},(_,j)=>j).find(i=>!h.marks.includes(i)));
 },true);
 return true;
}
