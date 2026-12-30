import {brush,ingredient,board,dish,ink,cream,red,fir,gold} from './feastArt.js?v=102';
import {names,cats,groups,storage,goods,allItems,needed,packs,total,budget,clamp} from './feastData.js?v=101';
import {reader,pine} from './pressArt.js?v=99';

function notebook(c,t,f){
 const {box,tag,text,line,at}=brush(c);board(c,t);
 box(ink,121,26,561,404);box(cream,117,20,558,402);
 for(let i=0;i<6;i++)line('#b4745966',141,88+i*60,654,88+i*60);
 text('К  Н О В О М У   Г О Д У',396,67,24,red);
 for(const [j,id] of f.menu.entries()){
  const y=118+j*60;
  text(cats[j],171,y+5,18,fir,'Georgia','left');text(names[id],304,y+6,21,ink,'Georgia','left');
  dish(c,id,600,y,.66);
 }
 tag('× '+f.guests,635,35,63,true);
}
const grid=i=>[132+i%4*178,103+Math.floor(i/4)*149];
const yard=[
 '...#....','.#.#.##.','.#...#..','####.#.#','.......#'
];
const route=[[0,0],[1,0],[2,0],[2,1],[2,2],[3,2],[4,2],[4,1],[4,0],[5,0],[6,0],[7,0]];
function street(c,t,here,hint,wrong){
 const {box,oval,line,tag,text,grad,at,poly}=brush(c);
 box(grad(0,450,'#4e7592','#accad5'),0,0,800,450);
 for(let j=0;j<5;j++)for(let i=0;i<8;i++){
  const x=75+i*91,y=78+j*73;
  if(yard[j][i]==='#'){
   box(ink,x-42,y-43,85,76);box('#944446',x-39,y-40,79,70);box(cream,x-43,y-48,86,13);
   for(let b=0;b<8;b++)box((b+i)%3?gold:ink,x-32+b%4*18,y-25+Math.floor(b/4)*23,12,16);
  }else{
   box('#abc3cf',x-43,y-34,87,68);box('#dce5db',x-40,y-31,81,62);
   if(i===2&&j===4||i===6&&j===2)pine(c,x,y+14,.58);
  }
 }
 if(hint&&wrong)line('#ec904a',75,370,75+91*4,370,5);
 if(hint&&wrong)line('#ec904a',439,370,439,224,6);
 if(hint)for(let i=1;i<route.length;i++){
  const [a,b]=route[i-1],[u,v]=route[i];line('#ec904a',75+a*91,78+b*73,75+u*91,78+v*73,6);
 }
 tag('ПОДЪЕЗД 3',707,12,149,true);tag(wrong?'НИКИТА · КОРОТКИЙ ПУТЬ':'КУРЬЕР · АРТЁМ',191,401,329);
 const [x,y]=here;
 at(75+x*91,95+y*73,1,()=>{box(red,-27,-38,30,31);reader(c,4,0,1.91,1,t);box(gold,-25,-33,17,5);});
}
export function supply(api){
 const {f,page,say,btn,aux,add,go,save,ring,task,beat}=api;
 function menu(){
  page('menu','Составь меню','Выбери по одному блюду из каждой строки. Лев пересчитает продукты на всех.',{draw:(c,t)=>notebook(c,t,f)});
  const select=(title,choices,selected,change)=>{
   const wrap=add('label',title,'field'),s=document.createElement('select');wrap.append(s);
   for(const [n,v] of choices){const o=document.createElement('option');o.textContent=v;o.value=n;o.selected=n===selected;s.append(o);}
   s.onchange=()=>{change(+s.value);save();};
  };
  select('Порции',[2,4,6,8].map(n=>[n,n+' человек']),f.guests,n=>f.guests=n);
  groups.forEach((g,i)=>select(cats[i],g.map(n=>[n,names[n]]),f.menu[i],n=>f.menu[i]=n));
  btn('Проверить запасы',()=>{f.room=2;go('fridge');},true);
  aux('Давайте просто пиццу',()=>{f.menu[1]=19;menu();say('Лев молчит уже минуту','Пицца вместо горячего. Ну хотя бы салат сами сделаем?');});
 }
 function fridge(){
  const odd=['Половинка лимона. Год выпуска неизвестен.','Под крышкой от мороженого опять укроп.','Три масла. Одно даже не открыто.','Что-то в фольге. Оно старше Льва.'];
  const slots=[20,-1,3,-2,14,0,-3,37,2,-4,6,32];
  const tip='Проверь четыре продукта. Лев вычеркнет их из заказа, если они есть в меню.';
  let moving=null;
  f.positions??=slots.map((_,j)=>[136+j%4*176,90+Math.floor(j/4)*122]);
  function inspect(j){
   if(f.checked.includes(j))return;
   const n=slots[j];
   page('find',n<0?'Находка':goods[n][0],n<0?odd[-n-1]:n===3?'Крышка не поддаётся. Коснись банки трижды.':allItems(f).includes(n)?'Есть в рецепте. Этого хватит на всех.':'Пока оставим на полке.',{draw:(c,t)=>{board(c,t);ingredient(c,n<0?[32,26,20,12][-n-1]:n,400,220,4.4);},down:()=>{if(n===3)open();}});
   let turns=0;
   function open(){
    if(n===3&&++turns<3){say('Ещё немного','Крышка · '+turns+'/3');return;}
    if(n>=0&&allItems(f).includes(n)&&!f.home.includes(n))f.home.push(n);
    f.checked.push(j);ring();if(f.checked.length>=4)orderNow();else fridge();
   }
   if(n<0){btn('Выбросить',()=>{f.clean+=1;open();});btn('Оставить',open,true);}
   else btn(n===3?'Повернуть крышку':'Проверено',open,true);
  }
  function orderNow(){f.cart={};go('shop');}
  page('fridge','Ревизия · '+Math.min(f.checked.length,4)+'/4',tip,{
   draw:(c,t)=>{
    const {box,text,tag,grad}=brush(c);box(grad(0,450,'#6291a4','#365367'),0,0,800,450);
    for(let i=0;i<3;i++){box(ink,38,28+i*122,724,116);box(i===1?'#c59967':'#bededf',44,33+i*122,712,103);box(cream,36,132+i*122,728,9);}
    for(const [j,n] of slots.entries()){
     const [x,y]=f.positions[j];if(f.checked.includes(j)){text('✓',x,y,29,fir);continue;}
     ingredient(c,n<0?[32,26,20,12][-n-1]:n,x,y-10,1.16);
     text(n<0?['Лимон','Мороженое?','Ещё масло','Фольга'][-n-1]:goods[n][0],x,y+32,16,ink);
    }
    tag('Дома нашлось · '+f.home.length,400,410,349,true);
   },
   down:(x,y)=>{const j=f.positions.findIndex(([a,b],k)=>!f.checked.includes(k)&&Math.abs(a-x)<75&&Math.abs(b-y)<54);if(j>=0)moving={j,x,y};},
   move:(x,y)=>{if(moving&&Math.hypot(moving.x-x,moving.y-y)>8){moving.moved=true;f.positions[moving.j]=[clamp(x,65,730),clamp(y,61,340)];}},
   up:()=>{if(moving&&!moving.moved)inspect(moving.j);moving=null;save();}
  });
  const next=slots.findIndex((v,i)=>!f.checked.includes(i));
  if(next>=0&&f.checked.length<4)btn('Осмотреть полку',()=>inspect(next),true);
  if(f.checked.length>=4)btn('Открыть доставку',orderNow,true);

 }
 function shop(){
  let tab=0;
  const list=needed(f),extras=[39,40,41,34].filter(i=>!list.includes(i));
  function display(){
   page('shop','Львиная лавка','На '+f.guests+' человек нужно по '+packs(f)+' уп. каждой позиции. Можно менять количество и марку.',{
    draw:(c,t)=>{
     const {box,oval,text,grad,tag}=brush(c);
     box(grad(0,450,'#0e4543','#49816d'),0,0,800,450);
     box(ink,65,13,670,429);box(cream,74,20,652,406);box(fir,74,20,652,57);
     text('ЛЬВИНАЯ ЛАВКА',251,58,27,cream);text('30 ДЕК  /  ДОМОЙ',569,56,19,gold);
     tag('К оплате  '+total(f)+' ₽',400,384,549,total(f)<=budget(f),23);
     for(const [k,i] of list.slice(0,21).entries()){
      const x=133+(k%7)*88,y=133+Math.floor(k/7)*94;
      const qty=f.cart[i]?.qty||0;
      oval(qty>=packs(f)?'#7ac0a0':'#edc484',x,y,39,39);
      ingredient(c,i,x,y-4,.92);text(qty+' / '+packs(f),x,y+37,15,ink);
     }
    }
   });
   const input=add('input','','search');input.placeholder='Найти продукт';input.setAttribute('aria-label','Поиск продуктов');
   const filters=add('div','','filters');
   const lines=add('div','','list');
   const status=add('b','','bill');
   function update(){
    status.textContent='Бюджет '+budget(f)+' ₽ · В корзине '+total(f)+' ₽';save();
   }
   function render(){
    const offset=lines.scrollTop;lines.replaceChildren();
    const arr=[list,extras,Object.keys(f.cart).map(Number)][tab];
    for(const i of arr.filter(i=>goods[i][0].toLowerCase().includes(input.value.toLowerCase().trim()))){
     const row=document.createElement('div');lines.append(row);row.className='product';
     const item=f.cart[i]||{qty:0,fancy:false};
     function change(q){item.qty=clamp(q,0,12);if(item.qty)f.cart[i]=item;else delete f.cart[i];render();}
     const b=btn(goods[i][0]+' · '+Math.round(goods[i][1]*(item.fancy?1.55:1))+' ₽'+(item.fancy?' ★':''),()=>{if(!item.qty)item.qty=list.includes(i)?packs(f):1;else item.fancy=!item.fancy;change(item.qty);},false,row);
     b.title='Добавить или сменить марку';
     btn('−',()=>change(item.qty-1),false,row);const q=document.createElement('b');q.textContent=item.qty;row.append(q);
     btn('+',()=>change(item.qty+1),false,row);
    }
    if(!lines.children.length)lines.textContent='Пока пусто';
    lines.scrollTop=offset;update();
   }
   ['Список','Ещё','Корзина'].forEach((label,i)=>{
    const b=btn(label,()=>{tab=i;input.value='';[...filters.children].forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)));render();},false,filters);
    b.setAttribute('aria-pressed',String(i===tab));
   });
   input.oninput=render;render();
   btn('Собрать по списку',()=>{f.cart={};list.forEach(i=>f.cart[i]={qty:packs(f),fancy:false});render();say('Всё по списку','Нажми на название, чтобы выбрать премиум. В «Ещё» есть сюрпризы.');});
   btn('Оформить',()=>{
    const missing=list.find(i=>(f.cart[i]?.qty||0)<packs(f));
    if(missing!=null)return say('Не хватает · '+goods[missing][0],'Нужно '+packs(f)+' уп. Можно собрать всё по списку.');
    if(total(f)>budget(f))return say('Перебор · '+(total(f)-budget(f))+' ₽','Примени промокод или собери обычные марки по списку.');
    f.orders=Object.keys(f.cart).map(Number);f.room=1;go('wait');
   },true);
   aux(f.promo?'✓ ЛЕВ15 · −15%':'Применить ЛЕВ15',()=>{f.promo=true;display();});
   aux(f.fast?'Экспресс · 190 ₽':'Обычная · 0 ₽',()=>{f.fast=!f.fast;display();});

  }
  display();
 }
 function mapDraw(c,t){
  const v=(route.length-1)*Math.min(.92,(f.chores.length+.47+.43*Math.sin(t*.75))/(f.fast?2:4));
  const n=Math.floor(v),a=route[n],b=route[n+1];
  street(c,t,[a[0]+(b[0]-a[0])*(v-n),a[1]+(b[1]-a[1])*(v-n)],false,false);
  const {tag}=brush(c);tag('ДОСТАВКА  ·  '+(f.fast?'ЭКСПРЕСС':'ОБЫЧНАЯ'),401,12,298,false,17);
 }
 function message(c,t,from,one,two,first,second){
  mapDraw(c,t);
  const {box,oval,text,tag,line}=brush(c);
  box('#0e172890',0,0,800,450);box(ink,155,40,490,373);box('#cedac7',163,49,474,355);
  box(fir,163,49,474,70);oval(gold,211,85,27);reader(c,210,108,1.92,1,t);
  text(from,261,83,22,cream,'Georgia','left');text('печатает…',261,105,14,cream,'system-ui','left');
  box('#fff6de',180,138,434,185);ingredient(c,first,282,215,1.8);ingredient(c,second,510,215,1.8);
  text('→',398,228,39,fir);text(one,283,298,18,ink);text(two,510,298,18,ink);
  tag('ЛЬВИНАЯ ЛАВКА  /  ЧАТ',401,350,312,true,16);
 }
 function wait(){
  const itinerary=f.fast?['vacuum','socks']:['vacuum','socks','lights','tv'];
  const count=itinerary.filter(k=>f.chores.includes(k)).length,target=itinerary.length;
  // Continue an interrupted search from v101 before introducing the next beat.
  if(f.routine?.socks?.marks?.length&&!f.chores.includes('socks')){
   if(!f.chores.includes('vacuum'))f.chores.push('vacuum');
   return task('socks');
  }

  if(count>0&&!f.sub){
   const id=[4,5,33,32].find(n=>f.orders.includes(n))??f.orders[0];
   const rep=({4:10,5:31,33:35,32:23})[id]??32;
   page('chat','Сборщик Артём','«'+goods[id][0]+'» нет. Подойдёт замена «'+goods[rep][0]+'»?',{draw:(c,t)=>message(c,t,'Сборщик Артём',goods[id][0],goods[rep][0],id,rep)});
   const answer=use=>{f.sub=use?{[id]:rep}:{};if(use)f.orders=f.orders.map(n=>n===id?rep:n);f.reply=use?'Артём положил замену.':'Артём нашёл последнюю упаковку на верхней полке.';wait();};
   btn('Согласиться',()=>answer(true));btn('Артём, от вас зависит Новый год',()=>answer(false),true);return;
  }
  if(count>1&&!f.beer){
   page('chat','Никита изменил заказ','Добавлено четыре банки пива. Никита: «Они по акции. Это экономия».',{draw:(c,t)=>message(c,t,'Никита','Одна баночка','Плюс четыре',34,34)});
   for(const name of ['Вернуть как было','Оставить за счёт Никиты'])btn(name,()=>{f.beer=name;if(name.startsWith('Оставить'))f.orders.push(34);wait();});
   return;
  }
  if(count>=target){go('yard');return;}
  const next=itinerary.find(k=>!f.chores.includes(k));
  const beats={
   vacuum:[1,193,'Курьер будет через семь минут','Аня: я пока только ковёр пропылесошу.\nСильва уже принесла игрушку. Для неё это поединок.','Включить пылесос'],
   socks:[1,110,'За диваном что-то застряло','Щётка зацепила красную нитку. Аня: да это же от моих новогодних носков! Я их с прошлого декабря ищу.','Заглянуть под диван'],
   lights:[4,405,'Заодно нашлась гирлянда','Потянули за второй носок, а за ним — целый клубок проводов. Аня: а я-то уже новую гирлянду чуть не купила.','Подключить огоньки'],
   tv:[1,637,'Никита нашёл пульт','Вместе с гирляндой включился телевизор. Лев: переключи на наш канал, там сейчас кое-кого покажут.','Взять пульт']
  };
  if(f.reply&&!f.story?.[next]){beats[next][3]=f.reply+'\n'+beats[next][3];delete f.reply;}
  return beat(next,...beats[next],()=>task(next));
 }
 function yardGame(){
  const a=f.path??=[0,0];let hint=false;
  function info(){say('Я у вас во дворе','Артём заблудился. Доведи его до подъезда 3 вверху справа. Нажимай на соседние клетки или стрелки.');}
  function step(x,y){
   if(Math.abs(x-a[0])+Math.abs(y-a[1])!==1||yard[y]?.[x]!=='.')return say('Там дом','Попробуй соседнюю светлую клетку.');
   a[0]=x;a[1]=y;info();save();if(x===7&&y===0)go('entry');
  }
  const arrows={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]};
  page('yard','','',{draw:(c,t)=>street(c,t,a,hint,f.detour),down:(x,y)=>step(Math.round((x-75)/91),Math.round((y-78)/73)),key:k=>{if(arrows[k])step(a[0]+arrows[k][0],a[1]+arrows[k][1]);}});info();
  ['↑','↓','←','→'].forEach((v,j)=>{const [x,y]=Object.values(arrows)[j];btn(v,()=>step(a[0]+x,a[1]+y));});
  aux('Показать путь',()=>{hint=true;});
  aux('Дать трубку Никите',()=>{f.detour=true;a[0]=0;a[1]=4;save();say('Никита: я знаю короткий путь','Артём: почему я теперь у гаражей? Вернись к старту через проход в центре двора.');});
 }
 function entry(){
  let digits='';
  function press(v){
   digits+=v;ring();
   say('Домофон · '+digits,'Лев: набери 3, 0 и нажми ключ.');
   if(v==='⚿'){
    if(digits==='30⚿'){f.orders=f.orders.filter(n=>n!==40);f.orders.push(40);f.sorted=0;go('sort');}
    else{digits='';say('Ошибка','Набери 30 и нажми ключ.');}
   }else if(digits.length>2)digits='';
  }
  page('entry','Кто там?','Артём: «Нашёл подъезд. Домофон молчит». Набери 30 и нажми ключ.',{
   draw:(c,t)=>{const {box,tag,oval,text}=brush(c);street(c,t,[7,0],false,false);
    box(ink,226,14,348,422);box('#565760',235,23,330,401);tag(digits||'КВАРТИРА 30',400,50,268,true,22);
    for(let i=0;i<12;i++){const x=300+i%3*100,y=138+Math.floor(i/3)*77;oval(ink,x,y,36);text(['1','2','3','4','5','6','7','8','9','С','0','⚿'][i],x,y+9,26,cream);}
   },down:(x,y)=>{const i=Math.round((x-300)/100),j=Math.round((y-138)/77);if(i<0||i>2||j<0||j>3)return;const v='123456789С0⚿'[i+j*3];if(v==='С')digits='';else press(v);},
   key:key=>{if(/^Digit/.test(key))press(key.slice(-1));if(key==='Enter')press('⚿');}
  });
  for(const n of ['3','0','⚿'])btn(n==='⚿'?'Ключ':n,()=>press(n));
 }
 function sort(){
  if(f.sorted>=f.orders.length){f.room=2;go('cook');return;}
  const id=f.orders[f.sorted],name=goods[id][0];
  const put=i=>{
   if(i!==goods[id][2])return say('Лев подсказывает','Для «'+name+'» нужно выбрать «'+storage[goods[id][2]]+'».');
   ring();f.sorted++;
   if(f.sorted>=3&&f.sorted<f.orders.length-1){f.help++;f.sorted=f.orders.length-1;}
   sort();
  };
  page('sort',id===40?'Последний пакет':'Пакет №'+(f.sorted+1),id===40?'Никита разобрал остальное. Лев: «А плюшевого гуся куда?»':name+'. Перетащи покупку на место или нажми на подпись.',{
   draw:(c,t)=>{board(c,t);const {box,tag,oval}=brush(c);oval('#744531',400,179,128,100);box('#b7733d',264,179,272,80);ingredient(c,id,400,144,3.8);tag(name,400,245,368,true,24);
    for(let j=0;j<5;j++)tag(storage[j],84+j*158,337,147,false,16);
   },down:(x,y)=>{if(y>292)put(clamp(Math.floor(x/160),0,4));},move:(x,y)=>{if(y>292)put(clamp(Math.floor(x/160),0,4));}
  });
  storage.forEach((n,j)=>btn(n,()=>put(j)));

 }
 return {menu,fridge,shop,wait,yard:yardGame,entry,sort};
}
