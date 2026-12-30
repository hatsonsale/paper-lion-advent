import {brush,ink,cream,red,fir,gold,mint,blue} from './feastArt.js?v=102';
import {folded} from './saturdayArt.js?v=69';
import {corgi} from './silvaArt.js?v=62';

const spots=[
 ['Полка',117,121,108,116,'Нашёлся пульт. От чего — непонятно.'],
 ['Диван',388,174,154,93,'Под диваном! На носке целая собака из шерсти.'],
 ['Сумка',665,157,110,101,'В сумке только фантики от мандариновых долек.'],
 ['Пакеты',140,333,130,89,'В пакете с пакетами ещё один пакет.'],
 ['Ботинки',390,336,115,92,'Из ботинка торчит варежка. Почти.'],
 ['Сильва',642,327,138,103,'Сильва отдаёт носок в обмен на почёсывание.']
];
function sock(c,x,y,k,side){
 const {at,box,star}=brush(c);
 at(x,y,k,()=>{
  c.scale(side,1);box(ink,-10,-20,20,37);box(ink,-8,2,28,15);
  box(red,-8,-17,16,32);box(red,3,4,15,11);box(cream,-11,-20,22,7);
  box(cream,13,4,5,11);box(cream,-8,8,6,7);star(gold,0,-4,6);
 });
}
function scene(c,t,marks,hint){
 const {box,oval,line,ring,at,star,text,grad,glow,garland,floor,poly}=brush(c);
 box(grad(0,272,'#a6674c','#e7af75'),0,0,800,285);
 for(let i=0;i<80;i++)box('#fff1bd17',i*10,0,3,266);
 floor(264);box('#6f3835',0,251,800,16);
 box(ink,252,11,308,161);box(grad(12,145,'#3a577b','#e79579'),260,19,292,146);
 oval('#fff1ac',499,53,21);glow('#ffe4905a',499,53,45);
 for(let j=0;j<10;j++){
  const h=78+j*17%42;
  box(blue,260+29*j,h,28,145-h);
  for(let n=0;n<6;n++)box(n%2?gold:ink,264+29*j+n%3*8,h+6+13*Math.floor(n/3),5,8);
 }
 for(let i=0;i<60;i++)box(cream,263+i*47%281,19+(i*29+t*16)%110,3,3);
 box('#603c34',395,16,7,130);
 for(const x of [241,522]){
  box('#f9dbaf',x,12,42,165);
  for(let j=0;j<3;j++)box('#e0b899',x+4+j*13,12,5,165);
 }
 box('#682e31',33,30,164,203);box('#d59966',23,20,184,14);
 for(let r=0;r<3;r++) {
  for(let j=0;j<12;j++){
   const h=26+(j*13+r*7)%21;
   box([red,blue,cream,fir,gold][(j+r)%5],43+j*12,87+r*63-h,10,h);box('#fdf4d2ab',43+j*12,78+r*63,10,3);
  }
  box('#ce8b59',31,87+r*63,171,8);
 }
 if(marks.includes(0)){box(ink,123,100,26,54);for(let i=0;i<6;i++)oval(i?cream:red,131+i%2*10,112+Math.floor(i/2)*13,3);}
 // Lift the seat to reveal the striped sock underneath.
 const lift=marks.includes(1)?20:0;
 box(ink,241,185,305,86);
 for(let j=0;j<2;j++){box(fir,233+j*157,119,155,100);box('#478380',241+j*157,128,138,72);}
 box('#244550',229,211-lift,325,41);box('#67928a',248,191-lift,287,23);
 for(const x of [211,521]){box('#16454a',x,166,49,94);box('#558781',x+4,166,41,20);}
 box('#df9758',283,148-lift,60,46);folded(c,312,169-lift,20,1,0,6);
 if(lift)sock(c,385,250,.94,1);
 box('#432c30',608,49,137,19);oval(gold,676,57,7);
 ring(ink,675,111,41,51,7);box(ink,602,123,144,122);box('#bc5044',608,128,132,110);
 box('#ed8961',610,138,128,44);box(brass,662,175,25,14);
 if(marks.includes(2)){box(ink,613,127,123,27);for(let k=0;k<4;k++)star(k%2?mint:gold,631+30*k,132+8*Math.sin(k),20);}
 garland(10,4,800,t);
 oval('#714138',389,365,286,80);oval('#ad3944',389,357,272,74);ring('#f2a262',389,357,246,61,4);
 for(let i=0;i<3;i++){
  const x=45+i*54,v=332-(i%2)*33;
  ring(ink,x+39,v-16,18,24,4);box(ink,x-2,v-5,83,79);box([fir,'#c9554c','#dfa251'][i],x,v,79,71);
  star(cream,x+36,v+33,20);if(marks.includes(3))box('#f0d7b4',x+5,v-12,65,13);
 }
 for(const x of [328,409]){
  box(ink,x,310,52,62);box('#573a41',x+4,313,45,56);oval(ink,x+9,376,43,19);
  box('#ffdeb1',x-4,308,60,13);for(let j=0;j<3;j++)box('#dd9966',x+8,330+j*12,29,4);
 }
 if(marks.includes(4)){oval(mint,437,288,19,26);oval(mint,419,299,11,12);box(cream,419,304,37,8);}
 oval('#71394a',650,387,123,31);oval('#f2c289',650,374,119,29);
 corgi(c,643,371,t*40,-1,marks.includes(5)?'happy':'sit',4.4);
 if(!marks.includes(5))sock(c,557,329+3*Math.sin(t*4),.84,-1);
 else for(let j=0;j<3;j++)star(gold,555+j*38,269+11*Math.sin(t*4+j),14);
 spots.forEach(([label,x,y],i)=>{
  const checked=marks.includes(i),active=!checked&&(hint===i||marks.length===5);
  const a=[57,295,624,50,308,701][i],b=[57,137,88,314,296,282][i];
  if(active)glow('#fff192ce',a,b,42+7*Math.sin(t*4));
  oval(ink,a,b,21);oval(checked?fir:active?gold:cream,a,b,18);
  text(checked?'✓':i+1,a,b+8,22,checked?cream:ink,'system-ui');
 });
}
const brass='#eeb757';
export function sockHunt(api,marks,finish){
 const {page,btn,aux,save,ring,say,resume}=api;
 const count=()=>Number(marks.includes(1))+Number(marks.includes(5));
 const left=()=>spots.map((_,j)=>j).filter(j=>!marks.includes(j));
 let hint=-1;
 const buttons=[];
 function report(line){
  const rest=left();
  if(!rest.length||count()===2){finish();return;}
  hint=rest.length===1?rest[0]:-1;
  say('Найди пару · '+count()+' из 2',line+(hint<0?'':hint===5?' Осталась Сильва. Нажми на неё, у неё что-то в зубах!':' Остался диван. Загляни под сиденье!'));
  buttons.forEach((b,j)=>{
   b.disabled=marks.includes(j);b.textContent=(b.disabled?'✓ ':j+1+' · ')+spots[j][0];
   b.classList.toggle('prime',hint===j);
  });
 }
 function find(i){
  if(i<0||marks.includes(i))return;
  marks.push(i);ring();report(spots[i][5]);save();
 }
 page('socks','','',{
  draw:(c,t)=>scene(c,t,marks,hint),
  down:(x,y)=>find(spots.findIndex(([,a,b,w,h])=>Math.abs(x-a)<=w&&Math.abs(y-b)<=h)),
  key:k=>{if(/^Digit[1-6]$/.test(k))find(+k.at(-1)-1);else if(k==='Space'||k==='Enter')find(hint>=0?hint:left()[0]);}
 });
 spots.forEach(([label],i)=>buttons.push(btn(label,()=>find(i))));
 aux('Подсказка Льва',()=>{
  const i=marks.includes(1)?5:1;
  report(i===5?'Сильва старательно делает вид, что у неё ничего нет во рту.':'Из-под дивана торчит красный уголок.');
  hint=i;buttons[i].classList.add('prime');
 });
 if(api.f.done)aux('Вернуться',resume);
 report('Нажимай на предметы в комнате или на их названия. Ищем два красных носка с золотой звёздочкой.');
}
