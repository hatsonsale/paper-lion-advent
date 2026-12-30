import {brush,board,ingredient,dish,detail,ink,cream,red,fir,gold,mint,blue,wood} from './feastArt.js?v=101';
import {names,ingredients,recipes,events,clamp} from './feastData.js?v=101';
import {corgi} from './silvaArt.js?v=62';

const steps={
 wash:['Под краном','Подставь овощи под воду. Проведи по каждому.',4],
 peel:['Чистим овощи','Сними кожуру полосками сверху вниз.',6],
 cut:['Ровные кубики','Проведи ножом по пунктиру или коснись метки. Сначала вдоль, потом поперёк.',7],
 grate:['Тёрка','Води овощ вверх и вниз по тёрке.',8],
 open:['Консервный нож','Обведи крышку по точкам от золотой метки.',8],
 drain:['Слить воду','Наклони банку и удерживай стрелку на зелёной отметке. Если переборщишь, горошек покатится в раковину.',1],
 sauce:['Сколько майонеза?','Удерживай пакет или нажимай понемногу. Самое время вспомнить совет мамы.',1],
 mix:['Перемешать','Веди ложку по кругу за светлой меткой.',12],
 layer:['Салат по слоям','Собирай снизу вверх по рецепту.',5],
 rub:['Маринад','Распредели пряности по всем отмеченным участкам.',6],
 pound:['Отбивные','Отбей мясо. Постучи молоточком по отметкам.',6],
 tray:['Противень','Выложи ингредиенты на свободные места.',6],
 roll:['Раскатать тесто','Проведи скалкой слева направо и обратно.',6],
 circles:['Вырезать кружки','Прижми стакан к тесту в шести местах.',6],
 fill:['Добавить начинку','В каждый кружок положи немного фарша.',6],
 pinch:['Защипнуть края','Соедини края у каждого пельменя.',6],
 surprise:['Секретный пельмень','Выбери один. Лев спрячет в нём предсказание.',1],
 spread:['Масло на хлеб','Проведи ножом по каждому ломтику.',4],
 roe:['Одна баночка на всех','Раздай 12 ложек икры поровну на четыре бутерброда. Никита уже занял место у доски.',12],
 fish:['Шпроты и огурчики','Разложи по рыбке на каждый кусочек.',4],
 cheese:['Сырная тарелка','Чередуй сыр, грушу и орешки. Нажми нужный продукт.',6],
 tarts:['Заполняем тарталетки','Отсади крем по кругу в каждую корзинку.',6],
 cream:['Венчик','Взбей крем движениями влево и вправо.',9],
 cake:['Слой за слоем','Чередуй коржи и крем, заканчивай украшением.',7],
 art:['Кондитерский мешок','Нарисуй что угодно прямо на блюде. Узор появится на праздничном столе.',1],
 sweets:['Фантики','Собери пары одинаковых конфет.',4],
 orange:['Мандариновая спираль','Снимай кожуру по спирали, начиная с отмеченного края.',12],
 chill:['За льдом на балкон','Добавь в ведёрко четыре кусочка льда.',4],
 pour:['По бокалам','Нажми «Лить», а затем «Стоп» в зелёной зоне. Наполни три бокала.',3],
 crush:['Размять клюкву','Раздави ягоды толкушкой.',6],
 pizza:['Звонок в пиццерию','Выбирай начинку для своей половины. Никита уже попросил двойной сыр.',1],
 boil:['Овощи на плите','Налей воду и включи конфорку.',1],
 bake:['Духовка','Поверни ручку на отметку рецепта. Поставь противень внутрь.',1],
 simmer:['Сварить морс','Смешай клюкву с сахаром. Поставь ковш на плиту.',1]
};
const dots=(i,n)=>[400+138*Math.sin(i*Math.PI*2/n),222-128*Math.cos(i*Math.PI*2/n)];
const rows=(i,n)=>n===4?[303+i%2*190,151+Math.floor(i/2)*148]:[224+i%3*176,153+Math.floor(i/3)*143];
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const heatTypes=['boil','bake','simmer'];
export function cooking(api){
 const {f,page,say,btn,aux,add,home,go,save,ring,task}=api;
 const state=id=>f.progress[id]??={step:0,n:0};
 function kitchen(){
  if(f.event!=null)return task(events[f.event][2],f.event);
  if(f.selected!=null&&!f.finished.includes(f.selected))return prepare(f.selected);
  const completed=f.finished.length;
  const text=completed===5?'Всё готово! Осталось решить, куда это всё поставить.':'Выбери блюдо. Пока что-то варится, можно заняться другим. К готовой кастрюле вернись по звонку.';
  page('cook','Большая кухня · '+completed+'/5',text,{draw:(c,t)=>{
   const {box,tag,text,oval,at,grad,glow}=brush(c);board(c,t);
   for(let j=0;j<5;j++){
    const x=j<3?182+j*219:289+(j-3)*232,y=j<3?130:302,id=f.menu[j],job=f.jobs[id];
    if(job){
     oval(ink,x,y+33,67,19);glow('#f9753d88',x,y+37,73);box(blue,x-56,y-36,112,69);box(ink,x-67,y-40,134,9);box(cream,x-41,y+16,82,5);
     for(let i=0;i<5;i++)oval('#ffffff9a',x-24+i*12+Math.sin(t*5+i)*8,y-48-(t*24+i*7)%34,5,10);
     text(job.left>0?Math.ceil(job.left)+' с':'Дзынь!',x,y+6,23,cream);
    }else if(f.finished.includes(id))dish(c,id,x,y,1.35,detail(f,id));
    else ingredients[id].slice(0,3).forEach((n,i)=>ingredient(c,n,x-51+i*51,y+Math.sin(i*3)*25,1.37));
    tag((f.finished.includes(id)?'✓ ':'')+names[id],x,y+59,211,!!job,17);
   }
   corgi(c,78,408,t*42,1,'judge',1.5);
  },down:(x,y)=>{const j=y<235?clamp(Math.round((x-182)/219),0,2):x<400?3:4;select(f.menu[j]);}});
  function select(id){
   if(f.finished.includes(id))return say(names[id],'Это на завтра. Не трогай!');
   f.selected=id;prepare(id);
  }
  if(completed===5)btn('Накрыть на стол',()=>go('table'),true);
  for(const id of f.menu){
   const b=btn((f.finished.includes(id)?'✓ ':f.jobs[id]?'◷ ':'')+names[id],()=>select(id));
   b.disabled=f.finished.includes(id);
  }
  aux('Помощники',()=>task('help'));aux('Вымыть посуду',()=>task('washup'));
 }
 function prepare(id){
  const q=state(id),type=recipes[id][q.step];
  if(!type){f.selected=null;return kitchen();}
  let [title,tip,goal]=steps[type];
  if(id===6&&type==='boil')title='Пельмени на плите';
  if(type==='cut'&&[7,8].includes(id)){title='Режем багет';tip='Коснись каждой метки, чтобы нарезать багет.';goal=5;}
  const heading=()=>names[id]+' · '+(q.step+1)+'/'+recipes[id].length;
  const talk=message=>say(heading(),message||title+' · '+q.n+'/'+goal+'. '+tip);
  function finish(msg){
   delete f.jobs[id];q.step++;q.n=0;delete q.marked;delete q.shuffle;delete q.rate;delete q.fills;delete q.degree;
   f.clean=clamp(f.clean-2,0,100);ring();
   const done=q.step>=recipes[id].length;
   if(done){f.finished.push(id);f.selected=null;f.mood=Math.min(100,f.mood+5);}
   f.actions=(f.actions||0)+1;
   let event=null;
   if(!done&&type==='open'&&id===0)event=0;
   else if(!done&&recipes[id][q.step]==='sauce')event=8;
   else if(!done&&f.actions>=2&&!f.events.includes(2))event=2;
   else if(type==='cream')event=1;
   else if(done){
    if(!f.incidents){
     const queue=[3,7,5,6];
     for(let i=3;i>0;i--){const j=Math.floor(Math.random()*(i+1));[queue[i],queue[j]]=[queue[j],queue[i]];}
     f.incidents=[4,...queue];
    }
    event=f.incidents[f.finished.length-1];
   }
   if(event!=null&&!f.events.includes(event))f.event=event;
   if(f.event!=null)return kitchen();
   if(msg||done){
    page('taste',done?names[id]+' · готово!':'Лев проверил',msg||['Никита, это на завтра.','На кухне стало на одну чистую миску меньше.','Сильва уже под столом.','Отлично! Прячем от Никиты.','Даже Лев просит рецепт.'][f.finished.length-1],{
     draw:(c,t)=>{board(c,t);dish(c,id,400,220,3.8,detail(f,id));}
    });
    btn(done?'На кухню':'Продолжить',kitchen,true);
   }else prepare(id);
  }
  const done=()=>q.n>=goal;
  function notch(){
   q.n++;if(done()){finish();return;}ring();save();talk();
  }
  function stop(){f.selected=null;kitchen();}
  const back=()=>aux('Другие блюда',stop);
  const ings=ingredients[id].map(n=>f.sub?.[n]??n);
  const job=f.jobs[id];
  if(heatTypes.includes(type)){
   let temp=q.degree??120,filled=!!q.n;
   const oven=type==='bake',target=id===4?180:190;
   const label=()=>job?job.left>0?'Пока готовится, займись другим блюдом.':job.left<-9?'Лев выключил огонь. Сними с плиты и спаси ужин!':'Готово! Снимай скорее.':oven?'Выставь '+target+'° · Сейчас '+temp+'°':filled?'Вода налита. Пора включать плиту.':tip;
   function fire(){
    if(job){
     if(job.left>0)return talk('Осталось '+Math.ceil(job.left)+' с. Пока можно приготовить что-то ещё.');
     if(job.left<-9&&!job.saved){job.saved=true;save();return talk('Сними подгоревшую корочку или долей немного воды. Ещё одно нажатие — и готово.');}
     return finish();
    }
    if(!oven&&!filled){filled=true;q.n=1;ring();save();talk(label());return;}
    if(oven&&temp!==target)return talk(label());
    f.jobs[id]={left:oven?22:14,type};f.selected=null;ring();kitchen();
   }
   const adjust=d=>{temp=q.degree=clamp(temp+d,100,230);save();talk(label());};
   page('heat',heading(),label(),{tick:()=>{if(job&&job.left<=0&&!job.ready){job.ready=true;talk(label());}},down:(x,y)=>{if(oven&&!job&&y>304)adjust(Math.round((x-204)/30)*10+100-temp);else fire();},
    draw:(c,t)=>{
     const {box,grad,oval,text,line,tag,glow,ring:circle}=brush(c);
     box(grad(0,450,'#47636d','#232849'),0,0,800,450);
     for(let i=0;i<800;i+=55)for(let j=0;j<3;j++){
     box((i+j)%2?'#b9d1c0':'#95ada5',i,34*j,53,32);
    }
    box('#1c2739',0,294,800,156);box('#596570',0,301,800,12);
    for(let j=0;j<4;j++){const x=[89,151,648,710][j];oval(ink,x,360,27);oval('#adbdc5',x,358,22);line(ink,x,339,x,354,4);}
    for(let i=0;i<4;i++){oval(ink,140+i*174,244,76,45);oval(job?red:blue,140+i*174,244,57,33);}
     if(oven){
      box(ink,182,52,436,246);box('#563440',195,65,410,219);if(job)glow('#ffb242aa',390,156,206);
      dish(c,id,398,180,2.38);box(cream,227,90,343,10);box(wood,197,318,406,18);box(gold,196+(temp-100)*3,307,18,42);
     }else{
      box('#87abb3',239,144,322,135);oval(ink,400,147,165,47);oval(filled?'#9ae0e4':'#203448',400,147,150,41);
      if(filled)for(let i=0;i<4;i++)ingredient(c,ings[i%ings.length],291+i*73,151+12*Math.sin(i+t),1.1);
      if(job){
       for(let j=0;j<20;j++)circle(cream,273+j*13,142+15*Math.sin(j*12+t),3+(j*4+t*8)%9);
       if(job.left<=0)for(let j=0;j<12;j++)oval('#89d9f8',248+24*j,153+((t*68+j*7)%112),6,14);
      }
      if(job)for(let i=0;i<17;i++)oval('#fffced88',280+i*15+7*Math.sin(t+i),143-(t*35+i*41)%114,7,12);
      if(!filled){line(cream,260,40,385,40,14);line(cream,385,40,385,87,14);}
     }
     tag(job?job.left>0?Math.ceil(job.left)+' с':'СНИМАЙ!':oven?temp+'°':filled?'Включить огонь':'Добавить воды',400,380,315,true,21);
    }});
   if(oven&&!job){btn('−10°',()=>adjust(-10));btn('+10°',()=>adjust(10));}
   btn(job?oven?'Достать':'Снять с плиты':oven?'Запечь':'Кран / огонь',fire,true);back();return;
  }
  let drag=null,held=false,amount=0,tilt=0,first=-1,pen=null;
  const circular=['open','mix','orange'].includes(type),stroke=['grate','cream','roll'].includes(type);
  const layers=id===1?['Сельдь','Лук','Картошка','Морковь','Свёкла']:type==='cake'?['Корж','Крем','Корж','Крем','Корж','Крем',id===11?'Ягоды':'Крошка']:type==='cheese'?['Сыр','Груша','Орехи','Сыр','Груша','Орехи']:['Сайра','Лук','Картошка','Морковь','Яйцо'];
  const build=['layer','cheese','cake'].includes(type);
  const colors=['#dd5439','#f7bd4c','#38634e','#eaf0ce','#a33867','#ffd494','#b63b40'];
  const special=['sauce','art','drain','pour','surprise','pizza','sweets','roe'];
  q.marked??=[];q.fills??=[0,0,0,0];
  const pos=i=>circular?dots(i,goal):type==='cut'?(i<5?[242+i*79,213]:[403,180+76*(i-5)]):type==='peel'?[274+i*50,222]:rows(i,goal);
  const path=(x,y)=>[clamp(x-400,-140,140),clamp(y-220,-108,108)];
  function tap(x,y){
   if(type==='art'){
    if(Math.hypot((x-400)/155,(y-220)/122)>1||(q.icing?.length||0)>=60)return;
    const p=path(x,y);pen=[p,[p[0]+1,p[1]]];(q.icing??=[]).push(pen);(q.colors??=[]).push(q.ink||red);return;
   }
   if(type==='sauce'){held=true;addSauce();return;}
   if(type==='pour'){pour();return;}
   if(type==='drain'){tilt=clamp((x-215)/370,0,1);return;}
   if(type==='roe'){
    const j=[0,1,2,3].find(i=>dist([x,y],rows(i,4))<79);if(j==null)return;
    if(q.fills[j]>=3){talk('Этому уже хватит! Дай по три ложки каждому.');return;}
    q.fills[j]++;return notch();
   }
   if(type==='sweets'){
    const j=Array.from({length:8},(_,k)=>k).find(k=>dist([x,y],[205+k%4*130,150+Math.floor(k/4)*144])<55);
    if(j==null||q.marked.includes(j))return;
    if(first>=0&&first!==j){
     if(candies[first]===candies[j]){q.marked.push(first,j);first=-1;notch();}else first=j;
    }else first=j;return;
   }
   if(type==='surprise'){const idx=Array.from({length:6},(_,j)=>j).find(i=>dist([x,y],rows(i,6))<74);if(idx==null)return;q.surprise=1+idx;finish('Пельмень №'+q.surprise+' обещает путешествие. Лев: навигатор я спрячу.');return;}
   if(type==='pizza'||build)return;
   drag=[x,y];
   if(stroke)return;
   const index=Array.from({length:goal},(_,j)=>j).find(j=>!q.marked.includes(j)&&dist([x,y],pos(j))<(circular||type==='cut'||type==='peel'?37:61));
   if(index==null||circular&&index!==q.n)return;
   q.marked.push(index);notch();
  }
  const candies=[red,fir,gold,blue,fir,blue,red,gold];
  function addSauce(){q.sauce=Math.min(7,(q.sauce||0)+1);save();talk(['','Еле заметно','Ещё чуть-чуть?','Самое то!','От души','Майонез с обстоятельствами','Остановите Никиту!','Почти белое море'][q.sauce]);}
  function pour(){
   held=!held;
   if(!held){
    if(amount>.52&&amount<.87){amount=0;notch();}
    else {talk(amount>.86?'Через край! Попробуй чуть раньше.':'Маловато. Долей ещё.');if(amount>.86)amount=0;}
   }
  }
  function choose(v){if(v===layers[q.n])notch();else talk('Сейчас нужен слой «'+layers[q.n]+'».');}
  function tick(dt){
   if(type==='drain'){
    if(tilt>.48&&tilt<.77){amount+=dt*.51;if(amount>=1)finish();}
    else if(tilt>=.77){tilt=.25;amount=Math.max(0,amount-.23);talk('Горошина сбежала. Чуть меньше наклон!');}
   }else if(type==='pour'&&held){amount+=dt*.39;if(amount>=1)pour();}
   else if(type==='sauce'&&held){amount+=dt;if(amount>.33){amount=0;addSauce();}}
  }
  function move(x,y){
   if(type==='art'&&pen&&pen.length<190&&Math.hypot((x-400)/155,(y-220)/122)<=1){
    const p=path(x,y);if(dist(p,pen.at(-1))>4)pen.push(p);return;
   }
   if(type==='drain'){tilt=clamp((x-215)/370,0,1);return;}
   if(!drag)return;
   if(stroke){
    if(Math.abs(type==='grate'?y-drag[1]:x-drag[0])>67){drag=[x,y];notch();}
   }else if(!special.includes(type)&&!build)tap(x,y);
  }
  function draw(c,t){
   const {box,oval,ring,line,poly,tag,text,at,glow,star}=brush(c);
   board(c,t);
   if(type==='wash'){
    box(ink,160,91,493,263);box('#89b2bf',169,99,475,245);box('#5390aa',181,111,450,225);
    for(let i=0;i<42;i++)ring('#ffffff7d',194+i*173%424,333-(i*71+t*17)%221,3+i%6);
    box(ink,360,35,38,61);box(cream,365,31,27,64);
    line(cream,382,46,412,62,18);line(cream,412,57,412,91,18);
    for(let j=0;j<9;j++)line('#d4fbffbb',403+j*2,93,386+j*6,228+9*Math.sin(t*10+j),3);
   }
   if(type==='art'||type==='sauce'){
    dish(c,id,400,220,3.36,detail(f,id));
    if(type==='sauce'){
     ingredient(c,6,620,113,2.1);if(held)line(cream,603,155,458,214,11);
    }
   }else if(type==='drain'||type==='pour'){
    box(ink,326,143,148,174);box('#f8dfaf',334,151,132,158);
    box(type==='drain'?blue:gold,334,309-amount*158,132,amount*158);
    if(type==='pour'){
     box('#24834a6e',328,172,144,55);
     ingredient(c,ings[0],550,134,2.45);
     if(held)line(gold,489,105,407,151,7);
    }else{
     at(274,136,2.3,()=>{c.rotate(tilt*2);ingredient(c,ings.includes(10)?10:4,0,0);});
     if(tilt>.48)line(blue,312,124,357,164,6);
     box(ink,215,341,370,16);box(mint,393,341,107,16);box(red,210+tilt*370,332,13,35);
    }
   }else if(type==='sweets'){
    candies.forEach((v,j)=>{const x=205+j%4*130,y=150+Math.floor(j/4)*144;
     if(q.marked.includes(j)){text('✓',x,y,38,fir);return;}
     poly(v,x-51,y-24,x+51,y+24,x+51,y-24,x-51,y+24);oval(v,x,y,31);if(j===first)ring(cream,x,y,48,48,4);
    });
   }else if(build){
    oval(cream,400,300,214,56);
    for(let i=0;i<q.n;i++){
     const y=275-i*26;box(colors[i],234,y,332,27);oval(colors[i],400,y,166,35);text(layers[i],400,y+11,19,ink);
    }
    tag('Дальше · '+layers[q.n],400,63,367,true);
   }else if(circular){
    if(type==='orange')ingredient(c,32,400,225,5.3);
    else if(type==='open')ingredient(c,ings.includes(10)?10:4,400,228,4);
    else dish(c,id,400,220,2.89,detail(f,id));
   }else if(stroke){
    if(type==='roll'){const dx=drag?clamp(drag[0]-400,-110,110):Math.sin(t*2)*33;
     oval(cream,400,218,141+11*q.n,64+q.n*9);box('#79452c',380+dx,75,27,286);box('#be743d',353+dx,103,87,224);box('#f3c380',363+dx,104,11,220);}
    if(type==='grate'){
     box(blue,308,90,180,231);for(let i=0;i<42;i++)oval(cream,323+i%6*29,115+Math.floor(i/6)*31,7,5);
     ingredient(c,id===1?8:16,403,drag?.[1]||154,2);
    }
    if(type==='cream'){oval(ink,400,216,184,139);oval(cream,400,212,171,126);for(let i=0;i<5;i++)ring(gold,400,214,35+i*22,22+i*16,3);line(ink,400,210,drag?.[0]||549,99,10);}
   }else if(type==='cut'||type==='peel'){
    box('#a65731',185,133,440,172);box(id===0?'#dca95e':'#ffce87',189,137,432,164);
    for(let i=0;i<goal;i++){
     const [x,y]=pos(i),col=q.marked.includes(i)?ink:cream;
     if(type==='peel'&&q.marked.includes(i))box('#f7dfa1',x-20,138,41,160);
     else if(i<5)line(col,x,132,x,306,4);else line(col,185,y,625,y,4);
     if(!q.marked.includes(i)&&type==='cut')for(let j=0;j<15;j++){
      if(i<5)box('#e4aa64',x-2,134+12*j,5,6);else box('#e4aa64',188+j*31,y-2,16,4);
     }
    }
    const [u,v]=pos(Math.min(q.n,goal-1));at(u,109,1,()=>{
     box(ink,-9,-66,18,62);box('#dbe3e1',-6,-6,25,48);poly('#90a4ae',-6,43,19,43,-5,64);
    });
   }else if(type==='pizza')dish(c,19,400,220,3.2);
   else{
    if(type==='tray')box(ink,127,81,542,277);
    if(type==='chill'){oval(ink,401,233,260,131);oval('#629cb5',401,222,258,123);}
    for(let i=0;i<(type==='surprise'?6:type==='roe'?4:goal);i++){
     const [x,y]=rows(i,type==='roe'?4:goal);
     if(type==='roe'||['fish','spread'].includes(type)){
      oval(wood,x,y,82,47);oval(cream,x,y,74,40);
      for(let j=0;j<q.fills[i];j++)for(let m=0;m<8;m++)oval('#e46326',x-40+j*34+Math.sin(m)*14,y+Math.cos(m*2.7)*15,7);
     }else if(['circles','fill','pinch','surprise','tarts'].includes(type)){
      oval(cream,x,y,60,46);if(type==='pinch')ingredient(c,18,x,y,.83);
      if(type==='surprise')text(i+1,x,y+9,21,ink);
     }else if(type==='chill'){
      box('#87d2dd',x-39,y-41,80,81);box(q.marked.includes(i)?mint:'#c5f8ff',x-34,y-35,65,66);line(cream,x-31,y+12,x+11,y-28,6);
     }else ingredient(c,type==='crush'?36:['rub','pound'].includes(type)?ings[0]:ings[i%ings.length],x,y,1.65);
     if(q.marked.includes(i)){
      if(type==='wash')for(let j=0;j<3;j++)glow('#fffff2cc',x-33+j*22,y-33+9*Math.sin(t+j),13);
      else if(type==='spread')oval(gold,x,y,59,25);
      else if(type==='fish'){oval('#655554',x,y,57,16);poly('#8a7a5a',x+45,y,x+71,y+20,x+71,y-22);oval(cream,x-34,y-4,5);}
      else if(type==='fill')ingredient(c,18,x,y,.81);
      else if(type==='pinch'){oval(cream,x,y,66,34);ring('#ae7f53',x,y,47,19,3);}
      else if(type==='tarts'){oval('#ba7447',x,y,58,43);oval(cream,x,y-5,49,32);star(fir,x,y-9,23);}
      else if(type==='rub'||type==='crush')for(let j=0;j<20;j++)oval(type==='rub'?fir:red,x+34*Math.cos(j),y+23*Math.sin(j*4),type==='rub'?3:7);
      else oval('#225e4777',x,y,44,41);
     }
    }
   }
   if(!stroke&&!build&&!special.includes(type))for(let j=0;j<goal;j++){
    const [x,y]=pos(j);if(q.marked.includes(j)){text('✓',x,y+8,26,fir);continue;}
    if(!circular||j===q.n){ring(cream,x,y,22,22,3);oval(gold,x,y,17);text(j+1,x,y+7,20,ink);}
   }
   if(!['art','pizza','surprise'].includes(type))tag(title+'   '+q.n+'/'+goal,400,385,435,true);
  }
  page(type,heading(),title+'. '+tip,{draw,down:tap,move,up:()=>{pen=null;drag=null;if(type!=='pour')held=false;save();},tick});
  if(build)[...new Set(layers)].forEach(v=>btn(v,()=>choose(v)));
  else if(type==='sauce'){btn('Добавить',addSauce);btn('Хватит!',()=>finish(q.sauce>4?'Лев: тут майонез с обстоятельствами.':'Никита: я только попробую.'),true);}
  else if(type==='art'){
   for(const [col,name] of [[cream,'Крем'],['#622d32','Шоколад'],[red,'Ягоды']])btn(name,()=>{q.ink=col;save();});
   btn('Готово',()=>finish(),true);aux('Отменить штрих',()=>{q.icing?.pop();q.colors?.pop();save();});
  }else if(type==='drain'){
   btn('Меньше',()=>tilt=clamp(tilt-.2,0,1));btn('Наклонить',()=>tilt=clamp(tilt+.2,0,1),true);
  }else if(type==='pour'){
   btn('Лить / Стоп',pour,true);btn('По глотку',()=>{held=false;amount+=.15;if(amount>.53){amount=0;notch();}});
  }else if(type==='pizza'){
   for(const v of ['Грибы','Оливки','Ананасы'])btn(v,()=>{q.pizza=v;finish('На одной половине — '+v.toLowerCase()+'. Вторая уже уменьшилась.');});
  }else if(type==='sweets')btn('Показать пару',()=>{first=candies.findIndex((v,i)=>!q.marked.includes(i));talk('Найди вторую конфету того же цвета.');});
  else if(type==='surprise')btn('Выбрать наугад',()=>tap(...rows(Math.floor(Math.random()*6),6)),true);
  else if(type==='roe')btn('По одной',()=>tap(...rows(q.fills.indexOf(Math.min(...q.fills)),4)),true);
  else if(stroke)btn(type==='grate'?'Натереть':type==='roll'?'Раскатать':'Взбить',notch,true);
  else btn(({cut:'Разрезать',peel:'Почистить',wash:'Промыть',mix:'Помешать',open:'Крутить нож',roll:'Раскатать',roe:'На бутерброд',orange:'Снять дольку',fill:'Положить фарш',pinch:'Залепить',spread:'Намазать масло',fish:'Положить рыбку',rub:'Втереть специи',pound:'Отбить',circles:'Вырезать кружок',tray:'На противень',chill:'Бросить кубик льда',crush:'Раздавить ягоду',tarts:'Наполнить корзинку'})[type]||'Дальше',()=>{const j=Array.from({length:goal},(_,k)=>k).find(k=>!q.marked.includes(k));tap(...pos(j));},true);
  if(type==='peel'&&f.assigned==='potato')aux('Никита, дочисти',()=>{f.help++;finish();});
  back();
 }
 return kitchen;
}
