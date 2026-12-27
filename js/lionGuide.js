import {locations, floors, onFloor, challenges, optional, seals, lock, cupScores, active, charms, correct} from './termRules.js?v=96';
import {recipes,stock} from './alchemy.js?v=96';
import {pen,ink,gold,aqua} from './magicArt.js?v=95';
import {drawPaperLionSprite} from './sprites.js?v=57';

// Start with a low-pressure task and brew invisibility before the night walk.
export const order=[2,1,3,4,0,5];
export function destination(r,f){
 const done=seals(r),n=done.filter(Boolean).length;
 if(r.trophy)return {id:'dorm',label:'Кубок твой · Свободная прогулка',tip:'Кубок стоит у кровати. В спальне можно забрать диплом, а в Дневнике остались дополнительные поручения.',end:true};
 if(n===6){
  const points=cupScores(r,f),delta=Math.max(...points)-points[f.house];
  const chore=optional.find(([id,,,key])=>!lock(r,id)&&!r.earned[key]);
  if(delta>0&&chore)return {id:chore[0],label:'Добери '+delta+' очк. · '+chore[1],tip:chore[2],chore};
  return {id:'court',label:'Зал Кубка · На награждение',tip:'Все шесть звёзд на месте. Открой Кубок и нажми «Церемония».',cup:true};
 }
 const here=challenges.findIndex(([id])=>id===r.room);
 const partial=[r.battle||r.duel,r.brew||r.recipes.length,Object.keys(r.fears).length,r.watch,r.stars.length||r.starsign,r.air||r.match];
 const i=here>=0&&!done[here]?here:order.find(j=>!done[j]&&partial[j])??order.find(j=>!done[j]);
 const [id,,tip]=challenges[i];
 const task=['Победы '+r.duel+'/3','Рецепты '+r.recipes.length+'/2','Страхи '+Object.keys(r.fears).length+'/3','Коридоры '+r.watch+'/3',r.stars.length<3?'Созвездия '+r.stars.length+'/3':'Нарисуй своё созвездие','Победы '+r.match+'/2'][i];
 return {id,i,label:locations[id].name+' · '+task,tip};
}
export function markRoom(r,id){
 const i=challenges.findIndex(row=>row[0]===id);
 if(i>=0)return seals(r)[i]?'✓':'☆';
 const side=optional.find(row=>row[0]===id);
 if(side)return r.earned[side[3]]?'✓':'◇';
 return '';
}
export function mapTrail(c,t,r,goal){
 const {ring,star,oval,line,poly}=pen(c);
 floors.forEach((name,j)=>{
  const places=onFloor(name);
  places.forEach(({id},i)=>{
   const x=181+402*i/(places.length-1),y=70+j*72;
   const mark=markRoom(r,id);
   if(id===goal.id){
    ring(gold,x,y,21+Math.sin(4*t)*1.6,21+Math.sin(4*t)*1.6,2.5);
    const v=y-24+Math.sin(4*t)*2;
    poly(gold,x-7,v-9,x+7,v-9,x,v);
   }
   if(!mark||lock(r,id))return;
   const a=x+14,b=y-13;
   oval(ink,a,b,9);
   if(mark==='✓'){line(aqua,a-5,b,a-1,b+4,2.5);line(aqua,a-1,b+4,a+5,b-4,2.5);}
   else if(mark==='☆')star(gold,a,b,8);
   else ring('#e1b5fb',a,b,4,4,2);
  });
 });
}
function brewing(r){
 const b=r.brew;
 if(!b)return r.recipes.length?'Возьми рецепт без галочки. Для звезды нужны два разных зелья.':'Начни с «Невидимости». Пригодится в ночной вылазке.';
 const recipe=recipes[b.index];
 if(b.stage==='stock')return recipe?'Следующий ингредиент — «'+stock[recipe[0][b.parts.length]][0]+'». Выбирай по порядку.':'Выбери любые три ингредиента. За звёздами проще идти по готовому рецепту.';
 if(b.stage==='prep')return 'Используй кнопку под котлом три раза для каждого ингредиента. Сейчас готовим «'+stock[b.parts[b.n]][0]+'».';
 if(b.stage==='heat')return recipe?'Выставь '+recipe[1]+'° кнопками + и −. Потом нажми «К перемешиванию».':'Выбери нагрев и переходи к перемешиванию.';
 return 'Сделай полный круг '+(recipe?.[2]===-1?'влево':'вправо')+'. Можно нажимать кнопку со стрелкой.';
}
export function clueFor(r,stage,goal,nav,spell){
 const q=locations[r.room],has=s=>nav.textContent.includes(s);
 const path=correct.find(([id])=>id===q.id);
 if(stage==='magic'||stage==='room'&&spell!=null||stage==='room'&&path){
  if(path&&!r.quests.includes(q.id+path[1]))return 'Выбери «'+charms[path[2]][0]+'» в чарах и укажи на «'+q.props[path[1]]+'». Потом нажми «'+q.title+'».';
  if(stage==='magic'||spell!=null)return 'Выбери чары и коснись цели. Чтобы вернуться к обычным действиям, нажми «Убрать палочку».';
  return 'Чары сработали. Нажми «'+q.title+'».';
 }
 if(stage==='room'&&q.id===goal.id&&!goal.end)return 'Мы на месте. Нажми «'+q.title+'». '+goal.tip;
 if(stage==='room'&&q.id==='court'&&!goal.end)return 'Для Кубка нужны шесть звёзд. Я покажу ближайшее задание. Остальные двери можешь исследовать в любое время.';
 if(stage==='lab'&&!has('Ещё зелье'))return brewing(r);
 if(stage==='sky'){
  if(has('Резкость'))return 'Нажми «Навести по компасу», а потом «Резкость».';
  if(has('1'))return 'Соедини точки по номерам. Можно нажимать цифры на клавиатуре.';
  if(!has('В атлас'))return r.stars.length>=3&&!r.starsign?'Нажми «Своё созвездие» и нарисуй его.':'Выбери созвездие без галочки. Стрелка покажет, куда двигать телескоп.';
 }
 if(stage==='sneak'||stage==='nightIntro'||stage==='caught'){
  if(q.id==='maze')return 'Найди сначала ключ A, потом B. Нажми на свободную клетку, и Аня сама дойдёт до неё.';
  if(active(r,0))return 'Ты невидима. Нажми на золотую клетку, и Аня сама найдёт дорогу.';
  return 'Прячься в бирюзовых нишах. Перед проходом мимо стражи нажми «Шорох».'+(r.stash[0]?' Ещё у тебя есть невидимость в рюкзаке.':'');
 }
 const hints={
  welcome:'Соберём шесть звёзд для Кубка. Могу сразу отвести к первой или показать, как читать карту.',
  map:'Стрелка ведёт к цели. Сначала выбери этаж «'+locations[goal.id].floor+'», затем дверь «'+locations[goal.id].name+'».',
  journal:'Выбери интересное испытание и нажми «Отправиться». Поручения можно оставить на потом.',
  fearList:'Открой дверцу без галочки. После взмаха выбери любую смешную концовку.',
  fear:has('Риддикулус')?'Нажми «Риддикулус». Зажги звёзды по номерам, начиная с единицы.':'Выбирай любую концовку. Тут нет неправильного ответа.',
  laugh:Object.keys(r.fears).length<3?'Нажми «Следующий страх» и открой другую дверцу без галочки.':'Уже смешно! Остальные дверцы можно оставить на потом.',
  starDraw:'Поставь хотя бы три точки на небе, впиши название и нажми «Сохранить».',
  duelIntro:r.battle?'Нажми «Продолжить бой».':'Выбери соперника без галочки. В режиме «По ходам» можно спокойно подумать.',
  duelReady:'Выбери «По ходам», если хочешь, чтобы соперник ждал твоего решения.',
  duel:'Выбери заклинание и нажми цифры по порядку. Попробуй сначала Мороз, а следующим ходом Искру.',
  stadium:r.air?'Нажми «Продолжить матч».':'Выбирай '+(r.match?'финал':'полуфинал')+'. Тренировка в зачёт не идёт.',
  match:'Ты под стрелкой. Лети с мячом за середину поля, сравняйся с правым кольцом и нажми пробел. Без мяча пробел работает как отбор.',
  stairs:'Собери снизу вверх 1, 2, 3. Смотри, какие два пролёта двигаются вместе.',
  cup:goal.cup?'Пора за наградой. Нажми «Церемония».':goal.tip
 };
 return hints[stage]||goal.tip;
}
export function portrait(){
 const icon=document.createElement('canvas');icon.width=56;icon.height=56;
 icon.setAttribute('aria-hidden','true');
 const c=icon.getContext('2d');c.scale(4,4);drawPaperLionSprite(c,7,11,0);const img=document.createElement('img');img.src=icon.toDataURL();img.alt='';return img;
}
