import {pen,ink,ivory,mist,aqua,gold,sparkle} from './magicArt.js?v=95';
import {clamp,turnAngle} from './magicRules.js?v=95';
import {elixirs,award,stash,step} from './termRules.js?v=96';
import {bottle,wood,brass} from './castleArt.js?v=96';

export const stock=[
 ['Мята','cut','#86e4a3'],['Иней','grind','#c8ebff'],['Роса','pour','#79ddec'],['Шалфей','cut','#accf92'],
 ['Рябина','grind','#ff7759'],['Лунная пыль','grind','#ffd262'],['Чернила','pour','#b69ded'],['Лаванда','cut','#c197df'],
 ['Клевер','cut','#56dfa5'],['Янтарь','grind','#ffae52'],['Мёд','pour','#ffc93d'],['Перо','cut','#c8bdfa'],
 ['Ветер','pour','#a2e8ff'],['Хвоя','cut','#50ba91'],['Соль','grind','#fff9de'],['Свет','pour','#fb8ebf']
];
export const recipes=[
 [[0,1,2],55,1],[[3,5,6],65,-1],[[8,9,10],75,1],
 [[11,5,12],85,-1],[[13,14,2],45,1],[[7,4,15],95,-1]
];
const labels={cut:'Нож',grind:'Ступка',pour:'Пипетка'};
const methods={cut:'Нарежь на три части. Проведи ножом вниз по меткам или нажми «Нарезать».',grind:'Веди пестиком по кругу или растирай понемногу кнопкой.',pour:'Влей ровно три капли. Для каждой коснись флакона или нажми «Капля».'};
const actions={cut:'Нарезать',grind:'Растереть',pour:'Капля'};
export const formula=i=>recipes[i][0].map(k=>stock[k][0]).join(' + ')+' · '+recipes[i][1]+'° · '+(recipes[i][2]===1?'↻':'↺');
export function brewResult(parts,temp,spin){
 const index=recipes.findIndex(([ids])=>ids.every((v,k)=>parts[k]===v));
 if(index<0)return 6+parts.reduce((s,n)=>s+n,0)%3;
 if(Math.abs(temp-recipes[index][1])>5)return 7;
 if(spin!==recipes[index][2])return 8;
 return index;
}
function item(c,id,x,y,s){
 const {at,poly,line,oval,star,box}=pen(c);
 at(x,y,s,()=>{
  const col=stock[id][2];
  if(stock[id][1]==='pour'){bottle(c,0,0,col,1);return;}
  if(stock[id][1]==='grind'){
   for(let j=0;j<7;j++){
    const u=Math.sin(j*4)*16,v=Math.cos(j*4)*13;
    if(id===4)oval(col,u,v,8);
    else poly(col,u,v-10,u-7,v,u,v+5,u+6,v);
    box(ivory,u-3,v-4,2,4);
   }
  }else{
   line(col,-16,20,16,-22,3);
   for(let j=-1;j<2;j++)for(const d of [-1,1]){
    const u=j*8;poly(col,u,-u,u+d*16,-u+d*5,u+d*18,-u+d*15,u+d*5,-u+d*12);
   }
   if(id===7||id===8)star(ivory,13,-13,9);
  }
 });
}
function studio(c,t,b){
 const {box,oval,line,grad,glow,poly,text,ring,star}=pen(c);
 box(grad(0,360,'#161d34','#573044','#593833'),0,0,640,360);
 if(b.stage==='stock'){
  stock.forEach(([name,kind,col],i)=>{
   const x=86+i%4*156,y=44+Math.floor(i/4)*83,marked=b.parts.includes(i);
   box(marked?gold:brass,x-72,y-37,145,78);box(marked?'#454060':ink,x-70,y-35,141,74);
   glow(col+'44',x,y-8,43);item(c,i,x,y-9,.78);
   text(name,x,y+29,15,marked?gold:ivory);
   if(marked)text('✓',x+54,y-13,19,aqua);
  });return;
 }
 for(let i=0;i<16;i++){
  const x=i*41,y=89+Math.sin(i)*13;
  bottle(c,x,y,stock[i][2],.83);
 }
 box(wood,0,121,640,239);
 for(let j=0;j<13;j++){box('#63343a',0,127+j*21,640,3);box('#9c664b',0,125+j*21,640,2);}
 box(ink,0,0,640,39);text('Л А Б О Р А Т О Р И Я    •    '+(b.index<0?'ЭКСПЕРИМЕНТ':elixirs[b.index][0].toUpperCase()),320,26,16,gold);
 for(let j=0;j<3;j++){
  const x=93+227*j;
  box(ink,x-83,306,166,43);text((b.n>j?'✓ ':'')+(b.parts[j]!=null?stock[b.parts[j]][0]:'…'),x,333,15,b.n>j?aqua:ivory);
 }
 if(b.stage==='prep'){
  const id=b.parts[b.n],kind=stock[id][1],q=b.progress;
  box('#51313a',111,128,418,162);box('#b5835a',118,134,404,149);
  text(labels[kind],320,159,18,ink);
  if(kind==='cut'){
   for(let j=0;j<3;j++){item(c,id,241+j*84,212+(j<q?17:0),1.2);line(j<q?aqua:ivory,268+j*84,171,268+j*84,262,2);}
   const x=268+Math.min(2,q)*84;
   poly(mist,x-9,127,x+10,127,x+6,203,x-9,225);box(wood,x-7,97,16,34);
  }else if(kind==='grind'){
   oval(ink,320,215,95,58);oval('#74758a',320,211,89,54);oval('#3c3951',320,211,76,45);
   item(c,id,320,210,1.35);
   for(let j=0;j<q*13;j++)oval(stock[id][2],320+Math.sin(j*16)*47,210+Math.cos(j*1.3)*20,3);
   line(mist,320+Math.cos(q*2)*28,215+Math.sin(q*2)*22,416,103,23);
  }else{
   bottle(c,320,228,stock[id][2],2);
   box('#e7dbb2',313,105,14,58);box('#26304e',307,89,26,24);
   for(let j=0;j<q;j++)oval(stock[id][2],230,241-j*27,6,9);
  }
  for(let j=0;j<3;j++)oval(j<q?aqua:ink,166,176+j*31,9);
 }else{
  const k=b.parts.length?stock[b.parts.at(-1)][2]:aqua;
  for(let i=0;i<10;i++){
   const x=254+i*14;
   poly(i%2?gold:'#f86437',x,283,x+15,279-b.temp*.6+Math.sin(t*7+i)*8,x+26,283);
  }
  glow('#ff9738a1',320,258,84);
  oval(ink,320,207,115,72);oval('#554559',320,190,115,60);
  oval(ink,320,177,118,61);oval(k,320,177,110,56);
  for(let i=0;i<19;i++){const a=i*11+t*b.spin;oval('#fff6de85',320+Math.sin(a)*i*5,177+Math.cos(a)*i*2.7,2+i%4);}
  line(wood,320+Math.cos(b.turn)*71,176+Math.sin(b.turn)*30,489,76,12);
  box(ink,86,99,44,174);box('#452939',96,110,24,148);box('#f47748',96,258-b.temp*1.38,24,1.38*b.temp);
  if(b.index>=0){
   const y=258-recipes[b.index][1]*1.38;
   box(aqua,77,y-9,64,3);box(aqua,77,y+7,64,3);
  }
  text(b.temp+'°',107,294,19,ivory);
  if(b.stage==='mix'){
   text(b.spin>0?'↻':'↺',320,195,59,ink,'sans-serif');text(Math.round(b.pct*100)+'%',520,220,24,ivory);
  }
  if(b.stage==='result'||b.stage==='recipes'){
   sparkle(c,t,201,60,243,216,40,k);glow('#fcb58ccc',320,177,103);
   bottle(c,319,171,k,2.4);
  }
 }
}
export function laboratory(api){
 const {r,screen,button,extra,say,note,save,room,inventory}=api;
 let b=r.brew||{index:-1,stage:'recipes',parts:[],n:0,temp:25,pct:0,turn:0,spin:1};
 let last=null;
 const view={draw:(c,t)=>studio(c,t,b),down:down,move:move,up:()=>{last=null;}};
 function page(stage,title,text){b.stage=stage;screen('lab',title,text,view);}
 function index(){
   if(r.brew){b=r.brew;resume();return;}
   b={index:-1,parts:[],n:0,temp:20,pct:0,turn:0,spin:1};
   page('recipes','Книга зелий · '+r.recipes.length+' / 6','Для зачёта свари два разных зелья. Ингредиенты в кладовой бесплатные. Готовое выпей в рюкзаке.');
   recipes.forEach((v,i)=>button((r.recipes.includes(i)?'✓ ':'')+elixirs[i][0],()=>start(i)));
   button('Свободный опыт',()=>start(-1),true);extra('Рюкзак',inventory);extra('В лабораторию',room);
 }
 function resume(){
   if(b.stage==='stock')select();else if(b.stage==='prep')prepare();else if(b.stage==='heat')heat();else mix();
 }
 function start(i){
   b=r.brew={index:i,parts:[],n:0,temp:r.warm?45:25,pct:0,progress:0,turn:0,spin:1};select();
 }
 function controls(){
   extra('Вылить и начать заново',()=>{delete r.brew;index();});extra('В лабораторию',room);
 }
 function select(){
   page('stock',b.index<0?'Смешай любые три компонента':elixirs[b.index][0],(b.index<0?'Повторять ингредиенты можно.':formula(b.index))+' Выбрано '+b.parts.length+'/3.');
   stock.forEach(([name],i)=>button(name,()=>pick(i)).setAttribute('aria-pressed',String(b.parts.includes(i))));
   if(b.parts.length)extra('Убрать последний',()=>{b.parts.pop();select();});
   controls();
 }
 function pick(i){
   if(b.index>=0&&recipes[b.index][0][b.parts.length]!==i){note(48);say('Лев подглядел в рецепт','Сейчас нужен ингредиент «'+stock[recipes[b.index][0][b.parts.length]][0]+'».');return;}
   b.parts.push(i);note(70);
   if(b.parts.length===3)prepare();else select();
 }
 function prepare(){
   last=null;
   const [name,kind]=stock[b.parts[b.n]];
   page('prep',name+' · '+(b.n+1)+'/3',methods[kind]);
   button(actions[kind]+' · '+b.progress+'/3',process,true);controls();
 }
 function process(){
   note(65+b.progress*3);b.progress++;
   if(b.progress>=3){b.progress=0;b.n++;}
   if(b.n===3)heat();else prepare();
 }
 function heat(){
   page('heat','Огонь · '+b.temp+'°',b.index<0?'Выбери температуру и попробуй не превратить котёл в чайник.':'Нагрей до '+recipes[b.index][1]+'°. Допуск — пять градусов в любую сторону.');
   for(const v of [-10,-5,5,10])button((v>0?'+':'')+v+'°',()=>adjust(v));
   button('К перемешиванию',()=>{
    if(b.index>=0&&Math.abs(recipes[b.index][1]-b.temp)>5){say('Ещё не время','Проверь мятные отметки на шкале. Нужна температура '+recipes[b.index][1]+'°.');return;}
    mix();
   },true);controls();
 }
 function adjust(v){b.temp=clamp(b.temp+v,15,105);note(48+b.temp/5);heat();}
 function mix(){
   last=null;
   const spin=b.index<0?0:recipes[b.index][2];
   page('mix','Перемешай зелье',spin?'Один оборот '+(spin===1?'по часовой стрелке.':'против часовой стрелки.'):'Веди по кругу или выбери направление. За пять шагов получится полный оборот.');
   button('↺ Влево',()=>stir(-1,.201));button('↻ Вправо',()=>stir(1,.201));controls();
 }
 function stir(d,v){
   if(b.index>=0&&recipes[b.index][2]!==d){
    say('Лев','В другую сторону!');return;
   }
   b.spin=d;b.pct=Math.min(1,b.pct+v);b.turn+=d*2*Math.PI*v;
   if(b.pct>=.98)finish();
   else if(v>.1){note(66);save();}
 }
 function finish(){
   const i=brewResult(b.parts,b.temp,b.spin);
   stash(r,i);step(r);delete r.brew;
   if(i<6&&!r.recipes.includes(i))r.recipes.push(i);
   const reward=award(r,'recipe'+i,'Зелье · '+elixirs[i][0],i<6?12:3,5);
   page('result',i<6?'Готово · '+elixirs[i][0]:'Побочный эффект · '+elixirs[i][0],elixirs[i][1]+' В рюкзаке '+r.stash[i]+' шт. '+reward);
   note(83);button('К рюкзаку',inventory);button('Ещё зелье',index,true);extra('В лабораторию',room);
 }
 function down(x,y){
   if(b.stage==='stock'){
    const a=Math.round((x-86)/156),d=Math.round((y-44)/83);
    if(a>=0&&a<4&&d>=0&&d<4)pick(a+4*d);
   }else if(b.stage==='prep'&&stock[b.parts[b.n]][1]==='pour'&&Math.abs(x-320)<100)process();
   else if(b.stage==='heat'&&x<181){b.temp=clamp(Math.round((258-y)/6.9)*5,15,105);heat();}
   else last=[x,y];
 }
 function move(x,y){
   if(!last)return;
   if(b.stage==='prep'){
     const type=stock[b.parts[b.n]][1];
     if(type==='cut'&&y-last[1]>45){process();return;}
     if(type==='grind'&&Math.hypot(x-last[0],y-last[1])>50){process();return;}
   }
   if(b.stage==='mix'){
     const angle=turnAngle(Math.atan2(last[1]-177,last[0]-320),Math.atan2(y-177,x-320));
     if(Math.abs(angle)<1.5)stir(Math.sign(angle),Math.abs(angle)/(2*Math.PI));
     last=[x,y];
   }
 }
 index();
}
