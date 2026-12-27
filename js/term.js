import {destination,markRoom,mapTrail,clueFor,order,portrait} from './lionGuide.js?v=97';
import {pen,ink,ivory,aqua,gold,owl,sparkle} from './magicArt.js?v=95';
import {houses,clamp} from './magicRules.js?v=96';
import {newTerm,learnCourse,locations,onFloor,floors,challenges,optional,correct,lock,seals,award,step,penalty,active,activate,cupScores,xp,rank,charms,elixirs,stash,drink,merchandise,companions} from './termRules.js?v=96';
import {certificate96,walkArt,routeMap,scoreArt,center,propX,bottle,broomstick,chest,openBook,crystal,brass,wood,wine} from './castleArt.js?v=96';
import {laboratory} from './alchemy.js?v=96';
import {duels} from './duelling.js?v=96';
import {sport} from './airball.js?v=96';
import {starlight,fears} from './starlight.js?v=96';
import {stairs,curfew} from './curfew.js?v=96';

const letters=[
 ['От соседки по комнате','Ань, если встретишь в коридоре мой портрет, напомни ему, что мы договорились по очереди ходить на пары. Вчера ходила я.'],
 ['От Никиты','я вышел с арены и сразу направо. тут какая-то промзона. у вас точно один выход из школы?'],
 ['От кондукторши','Кто-то забыл в трамвае №23 золотую метлу. Проезд оплачен до самого маяка.'],
 ['Из библиотеки','Просьба вернуть книгу «Как всё успеть». Срок выдачи истёк в позапрошлом веке.'],
 ['Из теплицы','Ваш мандарин научился ходить. В случае встречи не пытайтесь убедить его, что у него нет ног.'],
 ['Из дома','Сильва уже третий раз проверила твоё место. Теперь сидит на нём. Возражений не принимаем.'],
 ['Никита · вечерняя почта','мне нравится, что у нас теперь есть свой замок. и даже когда в нём всё изучено, можно просто зайти, налить чай и немного там посидеть.']
];
export function academy(f,ui){
 const {dlg,c,nav,foot,canvas,save,held,button,note,extra,say,hub}=ui;
 const r=f.term??=newTerm();
 learnCourse(r,f);
 const g={hero:{x:315,y:284,walk:0,dir:1},chosen:-1,spell:null,walkTo:null,castAt:-99,now:0};
 let view={},stage='',lastRoom=null,drag=null,modeBook='tasks',starsAt=progressCount();
 function progressCount(){return seals(r).filter(Boolean).length;}
 const world={draw:(c,t)=>walkArt(c,t,f,r,g)};
 const progress=progressCount;
 const bar=document.createElement('div');bar.className='lion-goal';
 const goalLabel=document.createElement('span');goalLabel.setAttribute('aria-live','polite');
 bar.append(portrait(),goalLabel);
 const guideButton=button('Лев, я запуталась',help,false,bar);
 guideButton.title='Путеводитель Льва · H';guideButton.setAttribute('aria-haspopup','dialog');
 canvas.before(bar);
 const guide=document.createElement('dialog');guide.className='lion-help';
 guide.setAttribute('aria-label','Путеводитель Льва');dlg.append(guide);
 guide.oncancel=e=>{e.preventDefault();e.stopPropagation();dismiss();};
 guide.onkeydown=e=>{
  e.stopPropagation();
  if(e.code==='Escape'||e.code==='KeyH'){e.preventDefault();if(!e.repeat)dismiss();}
 };
 function dismiss(){guide.close();guide.replaceChildren();held.clear();canvas.focus({preventScroll:true});}
 function help(){
  if(guide.open)return;
  held.clear();drag=null;view.up?.();
  const goal=destination(r,f),q=locations[goal.id],casting=dlg.dataset.termCast;
  const local=casting||['duel','match','sneak','starDraw','adopt','fear','duelReady','stairs'].includes(stage)||
   (stage==='lab'&&r.brew)||(stage==='sky'&&!nav.textContent.includes('Своё созвездие'));
  guide.replaceChildren();
  const heading=document.createElement('div');heading.append(portrait(),'Путеводитель Льва');guide.append(heading);
  const advice=document.createElement('p');
  advice.textContent=casting?'Нажимай цифры по порядку, начиная с 1. Когда все точки загорятся, нажми золотую кнопку.':clueFor(r,stage,goal,nav,g.spell);
  guide.append(advice);
  const route=document.createElement('ol'),done=seals(r);
  route.setAttribute('aria-label','Рекомендуемый маршрут');
  for(const j of order){
   const item=document.createElement('li');
   item.textContent=(done[j]?'✓ ':j===goal.i?'➜ ':'· ')+locations[challenges[j][0]].name;
   if(done[j])item.className='passed';
   if(j===goal.i)item.setAttribute('aria-current','step');
   route.append(item);
  }
  guide.append(route);
  const next=document.createElement('b');next.textContent=goal.end?'Кубок у тебя!':q.floor+' → '+goal.label;
  guide.append(next);
  const controls=document.createElement('div');guide.append(controls);
  const follow=!local&&!(stage==='cup'&&goal.cup)&&(!goal.end||r.room!=='dorm');
  if(follow)button(r.room===goal.id&&stage==='room'?q.title:'Проводи меня',()=>{dismiss();lead(goal);},true,controls);
  button(local?'Продолжить':'Я сама',dismiss,!follow,controls);
  if(!local&&!goal.end)button('Покажи на карте',()=>{dismiss();r.first=false;floor(floors.indexOf(q.floor),true);},false,controls);
  guide.showModal();
 }
 function lead(goal){
  r.first=false;g.spell=null;
  if(goal.cup){score();return;}
  if(r.room===goal.id&&stage==='room'){action();return;}
  travel(goal.id);
  if(r.room!==goal.id)return;
  const q=locations[r.room];
  say(q.name,'Лев: мы на месте! '+(goal.end?'Забрать диплом можно здесь.':goal.chore?goal.tip:'Нажми «'+q.title+'». '+goal.tip));
  note(74);
 }
 const activeText=()=>Object.keys(r.effects).map(Number).filter(i=>active(r,i)).map(i=>elixirs[i][0]+(i===2?'':' · '+(r.effects[i]-r.steps))).join(', ');
 function meter(){
   const target=dlg.querySelector('.progress27');target.hidden=false;target.replaceChildren();
   for(const v of ['✦ '+progress()+'/6','◉ '+r.coins,'♜ '+cupScores(r,f)[f.house]]){
     const n=document.createElement('span');n.className='earned';n.textContent=v;
     n.title=['Звёзды Кубка','Лунные монеты','Очки факультета'][target.children.length];target.append(n);
   }
   target.setAttribute('aria-label','Испытания, монеты и очки факультета');
 }
 function screen(id,name,line,handler=world){
   g.walkTo=null;g.hero.walk=0;drag=null;view=handler;stage=id;
   const total=progress();
   const earned=total>starsAt;
   if(earned){
     starsAt=total;ui.shine();g.sealTime=g.now;
     line+='\n✦ Звезда Кубка '+total+'/6. '+(total===6?'Все на месте! Открой Кубок.':r.owl>=0?'Сова принесла письмо.':'');
   }
   ui.page('rpg-'+id,name,line);meter();
   const goal=destination(r,f);
   goalLabel.textContent=goal.label;
   if(earned){
    button(goal.cup?'К награждению':'Дальше со Львом',()=>lead(goal),true,foot);
   }
 }
 function info(title,line,draw=world.draw){
   screen('info',title,line,{draw});button('Вернуться',room,true);extra('Карта',map);extra('Дневник',journal);
 }
 function reward(id,title,line,pts=8,coins=4){
   const gift=award(r,id,title,pts,coins);
   if(gift){note(78);step(r);}
   info(title,line+(gift?'\n'+gift:''));
 }
 function go(){
   g.spell=null;g.left='Стадион';g.right='Кухня';
   learnCourse(r,f);
   if(!r.first){room();return;}
   r.room='court';
   screen('welcome','Куда делись звёзды Кубка?','Лев: кто-то сдал Кубок в посудомойку вместе с кружками. Все шесть звёзд смыло. Вернём их, пока нас не назначили дежурными?',{draw:(c,t)=>scoreArt(c,t,f,r,false)});
   button('Принять поручение',()=>{
     r.first=false;
     const goal=destination(r,f),q=locations[goal.id];
     screen('welcome','Путеводитель Льва','Лев: пойдём в '+(goal.id==='fears'?'Кабинет страхов. Там надо меня рассмешить.':'зал «'+q.name+'».')+' Покажу дорогу на карте. Если собьёшься, позови меня кнопкой сверху или клавишей H.',world);
     button('Покажи на карте',()=>floor(0,true),true);
     button('Проводи меня',()=>lead(goal));extra('Осмотреть зал',room);extra('К испытаниям',journal);
   },true);
   extra('В Большой зал',hub);
 }
 function room(){
   const q=locations[r.room];
   const list=onFloor(q.floor),j=list.indexOf(q);
   const left=list[(j+list.length-1)%list.length],right=list[(j+1)%list.length];
   g.left=left.name;g.right=right.name;g.prev=left.id;g.next=right.id;
   if(lastRoom!==r.room){g.hero.x=320;g.hero.y=285;g.chosen=-1;lastRoom=r.room;}
   const suffix=activeText();
   if(g.spell==null&&q.id==='court'&&progress()===6&&!r.trophy)note(78);
   screen('room',q.name,g.spell!=null?'Выбрано «'+charms[g.spell][0]+'». Коснись предмета, Ани или Льва.':q.desc+(suffix?'\n'+suffix:''));
   button(q.title,action,true);
   if(q.id==='court'&&progress()<6)button('К испытаниям',()=>journal(),true);
   button(g.spell==null?'Чары':'Сменить чары',magic);
   button('Карта',map).title='Карта замка · M';
   button('Дневник',journal).title='Шесть испытаний и поручения';

   extra('Рюкзак',inventory);if(r.room!=='court')extra('Кубок',score);extra('К урокам',hub);
   if(r.owl>=0&&r.letters.length<progress()+1)extra('Есть письмо!',post);
   if(r.owl<0&&r.room==='court')extra('Выбрать сову',()=>travel('nest'));
   if(r.room==='dorm'&&r.trophy)extra('Мой диплом',diploma);
   if(q.id==='court'&&progress()===6&&!r.trophy)say('Шесть звёзд на месте','Нажми «Кубок», чтобы сверить счёт и пройти на награждение.');
   if(g.spell!=null)targets();
 }
 function travel(id){
   const blocked=lock(r,id);
   if(blocked){say(locations[id].name,blocked);return;}
   if(r.room!==id){r.room=id;step(r);g.spell=null;g.chosen=-1;}
   if(!r.seen.includes(id)){r.seen.push(id);if(r.seen.length%4===0)award(r,'rooms'+r.seen.length,'Знаток замка · '+r.seen.length,4,4);}
   room();
 }
 function map(){
   const menuFloor=floors.indexOf(locations[r.room].floor);
   floor(menuFloor);
 }
 function floor(n,teaching=false){
   const places=onFloor(floors[n]),goal=destination(r,f),q=locations[goal.id];
   const target=floors.indexOf(q.floor),pick=i=>floor(i,teaching);
   const visit=id=>{
    if(teaching&&goal.id===id)lead(goal);
    else travel(id);
   };
   const tip=n===target?'Теперь нажми «'+q.name+'» или дверь в золотом кольце.':'Нажми на этаж «'+q.floor+'». Я отметил его стрелкой.';
   screen('map',teaching?'Лев · '+(n===target?'Найди дверь':'Выбери этаж'):'Карта · '+floors[n],
    teaching?tip:'➜ цель · ☆ испытание · ◇ поручение · ✓ готово. Зелёные двери уже знакомы.',{
    draw:(c,t)=>{routeMap(c,t,f,r,n);mapTrail(c,t,r,goal);},
    down:(x,y)=>{
      const j=Math.round((y-70)/72);if(j<0||j>3)return;
      if(j!==n||x<150){pick(j);return;}
      const k=Math.round((x-181)/402*(places.length-1));
      if(places[k])visit(places[k].id);
    }
   });
   const tabs=document.createElement('div');tabs.className='tabs27';nav.append(tabs);
   floors.forEach((v,i)=>{
    const tab=button((i===target?'➜ ':'')+v,()=>pick(i),i===n,tabs);
    if(i===target)tab.classList.add('lion-next');
   });
   places.forEach((p,i)=>{
    const current=p.id===r.room,next=p.id===q.id;
    const mark=lock(r,p.id)?'🔒':markRoom(r,p.id);
    const b=button((next?'➜ ':'')+(i+1)+' · '+p.name+(mark?' '+mark:''),()=>visit(p.id),next);
    if(current)b.setAttribute('aria-current','location');
    if(r.seen.includes(p.id))b.classList.add('lion-seen');
    b.title=current?'Ты здесь':r.seen.includes(p.id)?'Здесь уже была':'Пока не посещала';
   });
   if(teaching){extra('Проводи меня',()=>lead(goal));extra('Я сама',room);}
   else {extra('В комнату',room);extra('Дневник',journal);}
 }
 function journal(section='tasks'){
   if(typeof section!=='string')section='tasks';
   modeBook=section;
   const tasks=section==='tasks',done=seals(r);
   const list=tasks?challenges:optional;
   const isDone=(row,j)=>tasks?done[j]:!!r.earned[row[3]];
   const goal=destination(r,f);
   const next=(tasks?challenges[goal.i]:goal.chore)||list.find((row,j)=>!isDone(row,j));
   screen('journal',tasks?'Шесть звёзд · '+progress()+'/6':'Поручения · '+list.filter(isDone).length+'/'+list.length,
    (next?next[1]+'. '+next[2]:'Все задания выполнены! Загляни к Кубку.')+'\n'+rank(r)+' · Опыт '+xp(r)+' · '+r.coins+' монет.',{
     draw:(c,t)=>journalArt(c,t,r,f,list,isDone),
     down:(x,y)=>{const j=Math.floor((y-71)/49)+5*(x>=320?1:0);if(list[j])task(list[j],isDone(list[j],j));}
   });
   list.forEach((row,j)=>button((isDone(row,j)?'✓ ':'')+row[1],()=>task(row,isDone(row,j)),row===next));
   extra(tasks?'Поручения':'Испытания',()=>journal(tasks?'chores':'tasks'));
   extra('Кубок',score);extra('В комнату',room);
 }
 function task(row,done){
   const [id,title,desc]=row;
   screen('quest',title,desc+'\n'+locations[id].floor+' · '+locations[id].name+(done?' · Выполнено':''));
   button('Отправиться',()=>{if(lock(r,id))map();else travel(id);},true);
   extra('К заданиям',()=>journal(modeBook));extra('Карта',map);extra('В комнату',room);
   if(lock(r,id)){
    say(title,lock(r,id));
    button(id==='secret'?'К лестницам':'К воде',()=>travel(id==='secret'?'stairs':'water'),true);
   }
 }
 function score(){
   const totals=cupScores(r,f),max=Math.max(...totals),pts=totals[f.house];
   const eligible=progress()===6&&pts>=max;
   screen('cup','Кубок факультетов · '+progress()+'/6','У тебя '+pts+' очк. '+(r.trophy?'Кубок уже в твоей спальне.':progress()<6?'Собери шесть звёзд и выйди на первое место.':eligible?'Пора на награждение!':'Добери очки в поручениях.')+
    (r.log.length?'\nПоследняя запись · '+r.log[0][0]+' '+(r.log[0][1]>0?'+':'')+r.log[0][1]:''),
    {draw:(c,t)=>scoreArt(c,t,f,r,false)});
   if(eligible||r.trophy)button('Церемония',ceremony,true);
   button('Испытания',()=>journal(),!eligible&&progress()<6);
   button('Поручения',()=>journal('chores'),!eligible&&progress()===6);
   extra('Протокол',ledger);extra('В комнату',room);
 }
 function ledger(){
  screen('ledger','Протокол факультета','Стартовые 12 очков. За уроки, победы и находки команда получает кристаллы. У соперников свой счёт, он растёт по мере твоих успехов.',{draw:(c,t)=>scoreArt(c,t,f,r,false)});
  const log=document.createElement('ol');log.className='term-log';
  for(const [name,value,coins] of r.log){
    const row=document.createElement('li');row.textContent=name+' · '+(value>0?'+':'')+value+' очк.'+(coins?' · +'+coins+' мон.':'');log.append(row);
  }
  nav.append(log);extra('К Кубку',score);extra('В комнату',room);
 }
 function ceremony(){
  if(!r.trophy){r.trophy=true;r.champion=f.house;award(r,'trophy','Кубок факультетов',18,12);}
  note(84);ui.shine();
  screen('ceremony','✦ '+houses[r.champion].name+' берёт Кубок!','Лев: в этот раз моем вручную.\nань, помнишь, мы оба совершенно спокойно относились к волшебству? а теперь у тебя есть целая школа и своё созвездие «'+r.starsign.name+'». хорошо, что сова всё-таки нашла твой адрес.',{draw:(c,t)=>scoreArt(c,t,{...f,house:r.champion},r,true)});
  button('В спальню',()=>travel('dorm'),true);button('Диплом · PNG',diploma);button('Продолжить прогулку',room);if(f.done)extra('Карточка',ui.card);extra('На карту города',ui.exit);
 }
 function diploma(){
   const out=document.createElement('canvas');out.width=1920;out.height=1080;
   const ctx=out.getContext('2d');ctx.scale(3,3);
   certificate96(ctx,0,r,f);
   const a=document.createElement('a');a.download='Аня и Кубок факультетов.png';a.href=out.toDataURL();a.click();
 }
 function inventory(){
  const potions=Object.keys(r.stash).map(Number).filter(i=>r.stash[i]>0);
  screen('bag',rank(r)+' · '+xp(r)+' опыта',(activeText()?'Действует · '+activeText():'Эффект зелья длится 10 переходов или действий. Удача — до следующей награды.')+
    '\nМетла · '+(merchandise[r.broom]?.[0]||'Школьная')+' · '+(r.owl<0?'Совы пока нет':'Сова '+(r.owlName||companions[r.owl][0])),{
    draw:(c,t)=>bagArt(c,t,r,f)
  });
  for(const i of potions)button(elixirs[i][0]+' ×'+r.stash[i],()=>{
    if(!drink(r,i))return;
    note(77);room();say(elixirs[i][0],elixirs[i][1]);
  });
  if(activeText())button('Снять эффекты',()=>{r.effects={};inventory();});
  if(r.items.some(k=>k<2))button('Метлы',gear);
  if(!potions.length)button('За зельями',()=>travel('lab'),true);
  extra('Лавка',()=>travel('store'));extra('Совятня',()=>travel('nest'));extra('В комнату',room);
 }
 function gear(){
  screen('gear','Выбери метлу','Можно сменить перед матчем или перед полётом по городу.',{draw:(c,t)=>bagArt(c,t,r,f)});
  for(const j of [-1,0,1])if(j===-1||r.items.includes(j))button(merchandise[j]?.[0]||'Школьная',()=>{r.broom=j;inventory();},j===r.broom);
  extra('В комнату',room);
 }
 function shop(){
  screen('shop','Лавка · '+r.coins+' монет','Выбери товар, чтобы узнать его свойства. Монеты дают за задания, находки и впервые сваренные зелья.',{draw:(c,t)=>bagArt(c,t,r,f,true)});
  merchandise.forEach(([title,cost,line],i)=>button((r.items.includes(i)?'✓ ':'')+title+' · '+cost,()=>{
    screen('buy',title,line+' Цена '+cost+' монет. У тебя '+r.coins+'.',{draw:(c,t)=>bagArt(c,t,r,f,true)});
    if(!r.items.includes(i))button(r.coins>=cost?'Купить':'Мало монет',()=>{
      if(r.coins<cost||r.items.includes(i))return;
      r.coins-=cost;r.items.push(i);if(i<2)r.broom=i;note(80);shop();say('Покупка · '+title,line);
    },true).disabled=r.coins<cost;
    else if(i<2)button('Выбрать',()=>{r.broom=i;room();},true);
    extra('К товарам',shop);extra('В комнату',room);
  }));
  extra('Рюкзак',inventory);extra('В комнату',room);
 }
 function post(){
   if(r.owl<0){
    screen('owls','Совы на выбор','У каждой свой характер. Письма прилетают после каждого испытания Кубка.',{draw:(c,t)=>owlArt(c,t,r)});
    companions.forEach(([name,desc],i)=>button(name,()=>{
      screen('adopt',name,desc+' Выбери имя для совы.',{draw:(c,t)=>owlArt(c,t,r)});
      const input=document.createElement('input');input.placeholder=name;input.maxLength=18;input.setAttribute('aria-label','Имя совы');nav.append(input);
      button('Забрать сову',()=>{r.owl=i;r.owlName=input.value.trim()||name;note(75);post();},true);extra('К совам',post);
    }));extra('В комнату',room);return;
   }
   screen('inbox','Сова · '+r.owlName,'Прочитано писем '+r.letters.length+' из 7. За первое прочтение каждого письма сова приносит 3 монеты.',{draw:(c,t)=>owlArt(c,t,r)});
   for(let j=0;j<=progress();j++){
    const [title,line]=letters[j],seen=r.letters.includes(j);
    button((seen?'✓ ':'✉ ')+title,()=>{
      if(!seen){r.letters.push(j);r.coins+=3;note(72);}
      screen('letter',title,line,{draw:(c,t)=>owlArt(c,t,r)});
      button('Почта',post,true);extra('В комнату',room);
    },!seen);
   }
   extra('В комнату',room);
 }
 function magic(){
   screen('magic','Свободные чары','Выбери заклинание, затем коснись цели. Пять целей в каждой комнате. Можно колдовать даже над собой.',world);
   charms.forEach(([name],i)=>button(name,()=>{g.spell=i;room();say(name,charms[i][2]+' Коснись цели или выбери её в списке.');},g.spell===i));
   extra(r.gestures?'Взмахи включены':'Рисовать взмахи',()=>{r.gestures=!r.gestures;magic();say('Способ колдовства',r.gestures?'Выбери чары и цель. Перед действием соедини звёзды.':'Достаточно выбрать заклинание и коснуться цели.');});extra('Книга взмахов',ui.grimoire);extra('Убрать палочку',()=>{g.spell=null;room();});
 }
 function targets(){
   const q=locations[r.room];
   nav.replaceChildren();foot.replaceChildren();
   [...q.props,'Аня','Лев'].forEach((v,i)=>button(v,()=>use(i)));
   extra('Чары',magic);extra('Убрать палочку',()=>{g.spell=null;room();});extra('Карта',map);
   extra(q.title,action);
 }
 function use(n){
   if(g.spell==null)return;
   if(r.gestures){
      const k=[0,5,1,6,3,2,7,8,9,10][g.spell];
      ui.invoke(k,()=>{room();apply(n);},'Применить чары');
   }else apply(n);
 }
 function apply(n){
   const p=r.room,spell=g.spell;if(spell==null)return;
   const self=n===3,lion=n===4;
   const key=self?'self':lion?'lion':p+n;
   const name=self?'Аня':lion?'Лев':locations[p].props[n];
   const [x,y]=self||lion?[g.hero.x-(lion?36*g.hero.dir:0),g.hero.y-15]:center(r,p,n);
   g.castAt=g.now;g.castX=x;g.castY=y;g.chosen=n;
   step(r);
   let msg=activate(r,self?'self':lion?'lion':p,self||lion?'':n,spell);
   if(n<3&&spell===5&&name==='Горелка')r.warm=!!r.objects[key].fire;
   if(self||lion){
     if(spell===5||spell===9){delete r.objects[key][spell===5?'fire':'ice'];msg='Защитный браслет превратил заклинание в безвредные искры.';}
     if(lion&&spell===7)msg='Лев: так. А теперь как я помещусь в карман?';
     if(lion&&spell===6)msg='Лев: я теперь закладка. Всё по плану.';
     if(lion&&spell===3){g.hero.dir*=-1;msg='Лев: я и так всегда рядом.';}
     if(self&&spell===3){g.hero.x=320;g.hero.y=284;msg='Палочка притянула тебя к центру комнаты.';}
     if(spell===1){msg=lion?'Лев: у меня нет замочной скважины. Я проверил.':'В кармане открылась потайная молния.';if(self)msg+=' '+award(r,'pocket','Тайный карман',3,2);}
     if(self&&spell===2)msg='Ноги оторвались от пола. Повтори заклинание, чтобы вернуться.';
     if(lion&&spell===2)msg='Лев: ой. А как теперь спускаться?';
     if(self&&spell===8){r.effects[6]=r.steps+10;msg='Усы тебе к лицу. Лев немного завидует.';}
     if(spell===4){r.effects={};msg='Всё как прежде.';}
   }
   if(n<3&&p==='court'&&name==='Стол'&&spell===2){
    msg='Три длинных стола взмыли под потолок. Лев: а можно с ними тарелку?';
   }
   if(n<3&&spell===0&&['Факел','Фонарь','Лампа','Канделябр','Свечи'].includes(name)&&r.objects[key].shine){
    msg='Из-под подсвечника вылетела монета. '+award(r,'wick'+p,'Свет в замке',2,1);
   }
   if(!msg)msg=[ 'Подсветка переключена.','Защёлка щёлкнула.','Можно перетащить в другое место.','Предмет слушается твоей руки.','Починено. Никаких следов.','Веером разлетелись искры.','Масштаб изменился.','Масштаб изменился.','Лев: официально смешно.','Сверху иней.'][spell];
   let bonus='';
   if(n<3&&spell===1&&['Сундук','Сейф','Шкаф','Люк'].includes(name)&&p!=='vault')bonus=award(r,'cache'+key,'Тайник · '+name,4,4);
   if(n<3&&spell===3&&['Письмо','Перья','Бутылка'].includes(name))bonus=award(r,'find'+key,'Находка · '+name,4,3);
   if(spell===8&&name==='Преподаватель'){msg='Преподаватель: у табуретки тоже есть право голоса.';bonus=penalty(r,'stool','Табуретка',3);}
   if(spell===7&&name==='Флаконы'&&!r.earned.fixed){msg='Звон стекла. Придётся применить Репаро.';r.broken=true;bonus=penalty(r,'glass','Разбитые флаконы');}
   if(spell===4&&name==='Флаконы'&&r.broken){r.broken=false;bonus=award(r,'fixed','Ремонт',5);}
   if(spell===6&&self&&p==='stairs'){msg='Ты пролезла в мышиную нору на чердаке!';bonus=award(r,'stairs','Тайный лаз',12);}
   if(active(r,7))msg+=' '+['Шкаф: «Дверь за собой закройте».','Стол: «Ай. А предупредить?»','Тумба: «Однажды я тоже была деревом».'][r.steps%3];
   say(charms[spell][0]+' · '+name,msg+' '+bonus);note(63+spell*2);meter();save();
 }
 function clue(id,n){
  const q=locations[id],name=q.props[n];
  if(id==='yard'&&n===1&&active(r,4)&&!r.earned.nose){
    reward('nose','След на снегу','Сильва унюхала в сугробе мешочек с лунными монетами.',8,10);return;
  }
  if(id==='portraits'){
    const lines=['Картограф: мы уже называли Нижний. Кто вообще предложил играть с картографом?','Певица: Йошкар-Ола! Я ради этого три года ждала букву Й.','Садовник: я за Астрахань. Там арбузы.'];
    if(!r.pages.includes(n))r.pages.push(n);
    const gift=r.pages.length===3?award(r,'frames','Аудиогид',10):'';
    note(65+n*4);say(name,lines[n]+' '+gift);meter();save();return;
  }
  const trick=correct.find(([p,i])=>p===id&&n===i);
  const object=r.objects[id+n]||{};
  say(name,(trick?'Попробуй «'+charms[trick[2]][0]+'». ':'Выбери «Чары», затем коснись предмета. ')+(object.high?'Перетащи поднятый предмет пальцем.':'Репаро снимает чары.'));
 }
 function action(){
   g.spell=null;
   const id=r.room,has=n=>r.quests.includes(id+n);
   const hint=(target,required)=>{room();say(locations[id].name,'Попробуй «'+charms[required][0]+'» на предмете «'+locations[id].props[target]+'».');};
   switch(locations[id].action){
    case 'scores':return score();
    case 'pantry':
      if(!has(0))return hint(0,5);
      screen('snack','Горячие круассаны','Лев: на всякий случай напомню, что я тоже ученик.');
      button('Разделить с Львом',()=>reward('breakfast','Львиный завтрак','Лев: теперь у меня тоже есть полумесяц. С крошками.'));
      button('Спрятать в карман',()=>info('Шорох','Карман оказался дырявым. '+penalty(r,'bun','Тайный перекус')));extra('Назад',room);return;
    case 'yard':
      if(!has(1)&&!active(r,4))return hint(1,3);
      return reward('chick','Совёнок найден','Мила: у него в лапе конверт «Ане». Отнеси его в совятню, там можно выбрать собственную сову.');
    case 'garden':return has(1)?reward('sprout','Новый росточек!','Лев: тише! Никита встанет ночью посмотреть.'):hint(1,7);
    case 'sail':
      if(!has(0)&&!active(r,3))return hint(0,4);
      if(!r.earned.island)stash(r,1);
      return reward('island','Остров мандаринов','У причала оставили зелье кошачьего глаза. Пригодится в подземелье.');
    case 'shop':return shop();
    case 'sport':return sport(api);
    case 'shelves':return has(1)||active(r,5)?reward('bookmark','Между томами','Под шкафом обнаружена закладка из самого первого дня декабря.'):hint(1,2);
    case 'lesson':return has(1)?reward('feather','Перо взлетело','Преподаватель: желаю вам так же легко поднимать себя по утрам.'):hint(1,2);
    case 'alchemy':return laboratory(api);
    case 'frames':return info('Портреты','Нажми на каждый портрет в комнате. Прослушано '+r.pages.length+'/3.');
    case 'mirror':
      if(!has(1))return hint(1,4);
      award(r,'mirror','Другая сторона',10);travel('secret');return;
    case 'duel':return duels(api);
    case 'fear':return fears(api);
    case 'night':
      r.night=true;curfew(api);return;
    case 'owl':return post();
    case 'stars':return starlight(api);
    case 'stairs':return stairs(api);
    case 'attic':return has(1)?reward('attic','Капсула времени','Внутри — кнопка от джойстика, билет на концерт и записка «Куда бы мы ни шли, давай заглянем за угол».',16,9):hint(1,1);
    case 'maze':return curfew(api,true);
    case 'cross':
      if(!has(1)&&!active(r,3))return hint(1,9);
      return reward('cross','Переход открыт','На другом берегу две двери. Старый класс и хранилище теперь доступны с карты.');
    case 'old':return has(0)||active(r,1)?reward('chalk','Светящийся мел','Последняя печать хранилища проступила на доске.'):hint(0,0);
    case 'treasure':
      if(!r.earned.key||!r.earned.chalk)return info('Две печати','Нужны ключ из лабиринта и надпись из старого класса.');
      if(!has(1))return hint(1,1);
      if(!r.earned.treasure){stash(r,4);stash(r,5);}
      return reward('treasure','Сокровище','Внутри 18 монет, зелья великана и превращения. А под ними фото Льва с усами.',20,18);
   }
 }
 function targetAt(x,y){
  const n=[0,1,2].find(i=>{const [u,v]=center(r,r.room,i);return Math.abs(u-x)<62&&y>v-75&&y<v+32;});
  if(n!=null)return n;
  const h=g.hero;
  if(Math.abs(x-h.x+36*h.dir)<20&&Math.abs(y-h.y+10+(r.objects.lion?.high?42:0))<34)return 4;
  if(Math.abs(x-h.x)<22&&Math.abs(y-h.y+18)<36)return 3;
  return -1;
 }
 function down(x,y){
  if(view.down)return view.down(x,y);
  if(stage!=='room')return;
  if(y>=317){if(x<200)travel(g.prev);else if(x>440)travel(g.next);else map();return;}
  const n=targetAt(x,y);
  if(n>=0){
    if(n<3&&r.objects[r.room+n]?.high&&(g.spell==null||g.spell===2)){drag={n,x,y,moved:false};return;}
    if(g.spell!=null){use(n);return;}
    if(n===4){magic();return;}if(n===3){inventory();return;}
    g.walkTo={x:propX[n],y:259,n};
  }else if(y>225)g.walkTo={x:clamp(x,35,605),y:clamp(y,241,304),n:-1};
  else if(g.spell==null)action();
 }
 function move(x,y){
  if(view.move)return view.move(x,y);
  if(!drag||Math.hypot(x-drag.x,y-drag.y)<6&&!drag.moved)return;
  drag.moved=true;
  const o=r.objects[r.room+drag.n];o.near=false;
  o.dx=clamp(x,70,570)-propX[drag.n];o.dy=clamp(y,104,224)-143;
 }
 function up(){
  view.up?.();
  if(drag){
   if(!drag.moved){if(g.spell!=null)use(drag.n);else clue(r.room,drag.n);}
   else save();
   drag=null;
  }
 }
 function walk(dt){
   const h=g.hero;
   const axis=(a,b)=>Number(held.has(a)||held.has(b));
   let dx=axis('ArrowRight','KeyD')-axis('ArrowLeft','KeyA'),dy=axis('ArrowDown','KeyS')-axis('ArrowUp','KeyW');
   if(dx||dy)g.walkTo=null;
   if(g.walkTo){dx=g.walkTo.x-h.x;dy=g.walkTo.y-h.y;}
   const d=Math.hypot(dx,dy),delta=dt*(active(r,3)?345:224);
   h.walk=d?Math.floor(g.now*9)%4:0;
   if(g.walkTo&&d<=delta+1){
     const n=g.walkTo.n;h.x=g.walkTo.x;h.y=g.walkTo.y;g.walkTo=null;g.chosen=n;
     if(n>=0)clue(r.room,n);return;
   }
   if(d){
    if(dx)h.dir=Math.sign(dx);
    h.x=clamp(h.x+dx/d*delta,24,616);h.y=clamp(h.y+dy/d*delta,237,304);
    g.chosen=propX.findIndex(x=>Math.abs(x-h.x)<51&&h.y<271);
    if(h.x<=25||h.x>=615){
      const right=h.x>320;h.x=right?575:65;
      if(!lock(r,right?g.next:g.prev)){travel(right?g.next:g.prev);h.x=right?59:579;}
      else say('Дверь заперта',lock(r,right?g.next:g.prev));
      held.clear();
    }
   }
 }
 function key(code){
  if(stage==='room'){
   if(code==='KeyM')map();
   else if(code==='KeyI')inventory();
   else if(code==='KeyQ')magic();
   else if(code==='Space'||code==='Enter'){
     if(g.chosen>=0&&g.spell!=null)use(g.chosen);
     else if(g.chosen>=0)clue(r.room,g.chosen);else action();
   }
   return;
  }
  if(view.key){view.key(code);return;}
  if(code==='Space'||code==='Enter')nav.querySelector('.primary')?.click();
 }
 function back(){
  if(view.blur&&['duel','match','sneak'].includes(stage)&&api.foot.firstChild&&!api.foot.firstChild.textContent.includes('Продолжить')){view.blur();return;}
  if(stage==='room'&&g.spell==null){hub();return;}
  g.spell=null;room();
 }
 function tick(dt,t){
  if(guide.open)return;
  g.now+=dt;
  if(stage==='room')walk(dt);
  else view.tick?.(dt,held);
  view.draw(c,t);
  if(g.sealTime!=null&&g.now-g.sealTime<2.1){
   const {star,glow}=pen(c),k=(g.now-g.sealTime)/2.1;
   const x=320+218*k,y=165-138*k;
   glow('#ffc548ce',x,y,48);star(gold,x,y,26-12*k);
   sparkle(c,t,x-40,y-35,65,58,14,ivory);
  }
 }
 const api={r,f,canvas,screen,button,extra,say,note,save,room,inventory,score,shop,travel,nav,foot,invoke:ui.invoke};
 return {go,tick,key,down,move,up,back,help,blur:()=>{if(!guide.open)view.blur?.();},meter};
}
function paper(c,t){
 const {box,grad,line,star}=pen(c);
 box(grad(0,360,'#251935','#6c4252'),0,0,640,360);
 box(ink,14,24,616,324);box('#f2ce91',16,18,608,318);box('#ffe4b2',23,23,594,306);
 box('#b68761',318,23,4,306);
 for(const x of [37,604])for(const y of [37,316])star(wine,x,y,10);
 sparkle(c,t,6,0,628,350,18);
}
function journalArt(c,t,r,f,list,isDone){
 paper(c,t);const {text,box,star}=pen(c);
 text('ДНЕВНИК АНИ',165,59,16,wine);text('27 ДЕКАБРЯ',467,59,16,wine);
 list.forEach((v,j)=>{
  const x=48+Math.floor(j/5)*301,y=89+49*(j%5);
  text(v[1],x+22,y,15,ink,'Georgia,serif','left');
  text(locations[v[0]].name,x+22,y+17,12,wood,'Georgia,serif','left');
  box('#9c533e73',x,y+25,233,1);star(isDone(v,j)?'#137755':'#c79458',x+6,y-3,9);
 });
 if(list===challenges){
   for(let j=0;j<6;j++)star(seals(r)[j]?wine:'#b18a5c',413+73*Math.cos(j*Math.PI/3),215+67*Math.sin(j*Math.PI/3),16);
   text(xp(r)+' XP',413,220,19,ink);
 }
}
function bagArt(c,t,r,f,store=false){
 const {box,grad,oval,text,line,star}=pen(c);
 box(grad(0,350,'#221d37','#703e40'),0,0,640,360);
 text(store?'ЛАВКА ЧУДЕС':'РЮКЗАК АНИ',320,34,21,gold);
 for(let j=0;j<3;j++){box(ink,26,52+j*94,588,88);box(wood,23,135+j*94,594,8);box(brass,23,135+j*94,594,2);}
 const colors=['#8af9e6','#b496f4','#ffcb67','#93c4fe','#ed7583','#dd8038','#b4cde8','#cc97c2','#76c25c'];
 if(store){
   merchandise.forEach(([name,cost],i)=>{
    const x=168+(i%2)*304,y=91+94*Math.floor(i/2);
    if(i<2)broomstick(c,x-85,y,i,.66);else crystal(c,x-80,y,colors[i]);
    text(name,x+40,y,15,ivory);text(r.items.includes(i)?'Куплено':cost+' мон.',x+43,y+23,14,gold);
   });
 }else{
   broomstick(c,132,87,r.broom,1.3);
   chest(c,318,101,!!r.earned.treasure,1.15);
   if(r.owl>=0)owl(c,504,102,2.4,t);else openBook(c,506,100);
   for(let i=0;i<9;i++){
    const x=70+i*62;
    c.save();if(!r.stash[i])c.globalAlpha=.35;
    bottle(c,x,186,colors[i],1.1);text('×'+(r.stash[i]||0),x,222,14,ivory);c.restore();
   }
   const tokens=['key','book','cross','chalk','treasure'];
   tokens.forEach((id,j)=>{
    const x=82+117*j;crystal(c,x,272,r.earned[id]?aqua:'#484159');
    text(['Ключ','Книга','Лёд','Мел','Сундук'][j],x,311,14,ivory);
   });
 }
}
function owlArt(c,t,r){
 const {box,text,grad,oval,star,glow}=pen(c);
 box(grad(0,360,'#192146','#8475a5','#ea925f'),0,0,640,360);
 oval(ivory,387,78,40);sparkle(c,t,0,0,640,230,40);
 box(wood,0,223,640,23);
 companions.forEach(([name,desc,col],i)=>{
   const x=111+210*i;glow(col+'aa',x,172,92);
   if(i===1)c.filter='grayscale(90%) brightness(1.45)';
   if(i===2)c.filter='brightness(.63) hue-rotate(70deg)';
   owl(c,x,159,4.5,t+i);c.filter='none';
   box(ink,x-76,266,152,38);text(r.owl===i?r.owlName.slice(0,13):name,x,291,18,gold);
 });
}
