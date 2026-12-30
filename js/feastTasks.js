import {activityArt} from './homeScenes.js?v=102';
import {sockHunt} from './sockRoom.js?v=102';
import {brush,room,ingredient,board,ink,cream,fir,mint,wood} from './feastArt.js?v=102';
import {events,clamp} from './feastData.js?v=101';
import {corgi} from './silvaArt.js?v=62';
import {drawNikitaSprite} from './sprites.js?v=57';
const prompts={
 vacuum:['Между иголками','Проведи щёткой по мусору. Сильва уверена, что это новый вид спорта.'],
 socks:['Их было двое','Проверь укромные места. Сильва явно что-то знает.'],
 lights:['Огоньки на окне','Протяни провод от значка слева до такого же справа. Или нажми на два одинаковых значка.'],
 peel:['Одной лентой','Снимай шкурку по спирали, следуя за подсветкой.'],
 tv:['Телепрограмма','Лев: на третьем канале сейчас будет анонс. Не пропусти!'],
 help:['Совещание на кухне','Никита готов помочь. Выбери одно поручение.'],
 rest:['Законный перерыв','Сильва подставила ухо. Планы можно отложить на пять минут.'],
 swap:['Сильва, отдай!','Предложи обмен. Пакет с колбасой мы сами унесём.'],
 washup:['Раковина','Проведи губкой по пятнам на тарелках.']
};
const notes={vacuum:'Теперь в квартире чисто. Чуть-чуть чище, чем было до появления собаки.',socks:'Один из-под дивана, второй — у Сильвы. Это даже одна пара!',lights:'Проводов больше, чем веток. Зато как светло!',peel:'Всё. Праздник теперь можно узнать по запаху.',tv:'Лев: вот это ведущая. Как будто я её где-то видел.',rest:'Сильва: ещё пять минут.',swap:'Лакомство принято. Содержимое пакета спасено.',wipe:'Лев: на что я только не пойду ради крем-супа.',switch:'Свет есть. Не включай чайник, пока работает духовка.',spoon:'Никита: я проверял на соль. Третий раз — для уверенности.',washup:'Тарелки вымыты, теперь их можно снова испачкать.',search:'Открывашка нашлась. Никита уже подставил бутылку.',bag:'В пакете огромный бант. Будет чем украсить стол.',reserve:'Нашёлся ещё один пакет. Можно пережить январь.'};
export const taskNames=Object.keys(prompts);
export function tasks(api){
 const {page,save,ring,btn,aux,f,say,resume,state}=api;
 return function task(key,event=null){
  const [title,tip]=event==null?prompts[key]:events[event];
  const s=f.routine??={};
  const q=s[key]??={marks:[],left:-1};
  const marks=q.marks;
  let x=370,y=290,channelButton;
  const is=(...ids)=>ids.includes(key);
  function finish(msg=notes[key]){
   if(event!=null){f.events.push(event);delete f.event;}
   if(!f.chores.includes(key))f.chores.push(key);
   if(is('vacuum','washup','wipe'))f.clean=Math.min(100,f.clean+28);
   f.mood=Math.min(100,f.mood+5);if(is('swap'))f.safe++;
   delete s[key];ring();page('result',title,msg||'Готово!',{draw:(c,t)=>room(c,t,f,{x:400,dir:1},state.saturday19?.stars||[],-1,true)});
   btn(({vacuum:'Посмотреть, что застряло',socks:'Посмотреть, где курьер',lights:'Сесть на диван',tv:'Ответить на звонок',switch:'Вернуться на кухню',bag:'Развязать бант'})[key]||'Дальше',resume,true);
  }
  if(is('socks'))return sockHunt(api,marks,finish);
  const total=is('peel')?12:is('vacuum','wipe')?10:is('washup')?6:3;
  const coord=i=>is('peel')?[400+(162-i*10)*Math.cos(i*.83),218+(162-i*10)*Math.sin(i*.83)]:
   is('vacuum','wipe')?[177+i%5*109,132+Math.floor(i/5)*141+22*Math.sin(i*18)]:
   is('washup')?[213+i%3*193,153+Math.floor(i/3)*153]:[221+i*177,225];
  const status=()=>say(title,tip+' '+marks.length+'/'+total);
  const channel=['Погода · В январе будет зима. Весьма вероятно.','Реклама · Гусь по акции. Второй почти даром!',state.tv29?.final?'Завтра в 23:59 — обращение Ани. Дубль №'+state.tv29.final.n+'.':'Завтра в 23:59 — «Бумажный лев ТВ». Запись ещё можно сделать у фонаря №29.'];
  function pick(i){
   if(is('tv')){
    if(q.complete)return;f.channel=i;say('Канал '+(i+1),channel[i]);if(!marks.includes(i))marks.push(i);save();
    if(i===2){q.complete=true;channelButton.textContent='Досмотреть анонс';}
    return;
   }
   if(is('search','reserve')){if(!marks.includes(i))marks.push(i);if(i===2)return finish();say('Нет, не тут','Проверим ещё одно место.');save();return;}
   if(is('peel')&&i!==marks.length)return;
   if(is('lights')){
    if(i<3){q.left=i;save();say(title,'Выбери такой же цвет справа.');return;}
    if(q.left<0||[2,0,1][i-3]!==q.left)return say('Не та пара','Проверь цвет разъёма и попробуй снова.');
    i=q.left;q.left=-1;
   }
   if(!marks.includes(i)){marks.push(i);ring();save();status();}
   if(marks.length===total){
    if(is('lights')){f.garland=2;f.room=1;}
    finish();
   }
  }
  function touch(a,b){
   x=a;y=b;
   if(is('lights')){
    const j=Math.round((b-85)/122);if(j>=0&&j<3&&(a<240||a>559))pick(j+(a>400?3:0));return;
   }
   if(is('tv')){if(b>319){const n=clamp(Math.round((a-220)/180),0,2);pick(n);}return;}
   if(is('search','reserve','switch')){if(b>75&&b<370)pick(clamp(Math.round((a-220)/177),0,2));return;}
   if(is('spoon','swap','help','call','rest','bag'))return;
   for(let j=0;j<total;j++)if(Math.hypot(a-coord(j)[0],b-coord(j)[1])<(is('peel')?31:58)){pick(j);return;}
  }
  function draw(c,t){
   if(activityArt(c,t,key,f,x,y,q,coord,state))return;
   const {box,oval,at,tag,text}=brush(c);
   if(is('help','call','bag','rest','swap')){
    room(c,t,{...f,noNikita:true},{x:462,dir:-1},state.saturday19?.stars||[],-1,true);
    box('#16142c86',0,0,800,450);
    if(is('swap','rest')){corgi(c,372,335,t*38,1,'judge',6);if(is('swap'))ingredient(c,5,493,263,1.8);}
    else if(is('call')){oval(fir,400,210,120);text('МАМА',400,216,34,cream);tag('Входящий звонок',400,305,283,true);}
    else at(402,328,9,()=>drawNikitaSprite(c,0,0,Math.floor(t*4)%4,1));
    return;
   }
   board(c,t);
   ingredient(c,32,400,231,7);
   for(let j=0;j<total;j++){
    const [u,v]=coord(j);oval(marks.includes(j)?cream:j===marks.length?mint:wood,u,v,18);text(j+1,u,v+6,15,ink);
   }
  }
  const down=(x,y)=>{if(is('spoon')){if(Math.hypot(x-400-Math.cos(api.time()*2)*156,y-213)<66)finish();else say('Промах','Попробуй ещё или позови Льва.');}else touch(x,y);};
  page(key,title,tip,{draw,down,move:is('vacuum','wipe','washup','peel')?touch:is('lights')?(u,v)=>{if(u>558&&q.left>=0)touch(u,v);}:null});
  if(is('rest'))for(const v of ['Погладить Сильву','Налить чаю','Полежать пять минут'])btn(v,()=>{f.mood+=4;finish(v==='Погладить Сильву'?'Сильва: ещё.':'Хорошо, что мы никуда не торопимся.');});
  else if(is('swap')){btn('Обменять на лакомство',()=>finish(),true);btn('Уговорить',()=>say('Сильва','Сильва отворачивается вместе с пакетом.'));}
  else if(is('help')){
   for(const [code,name] of [['clean','Уборка'],['potato','Картошка'],['set','Сервировка']])btn(name,()=>{f.assigned=code;f.help++;if(code==='clean')f.clean=100;finish('Никита принял поручение «'+name+'». И пошёл искать открывашку.');});
  }else if(is('call')){btn('Спросить секрет',()=>finish('Мама: «Яблочко можно добавить. Только Никите не говори». Лев принял к сведению.'),true);btn('Поздравить',()=>finish('Мама просила обнять всех. Даже Льва.'));}
  else if(is('spoon'))btn('Лев, держи его!',()=>finish());
  else if(is('bag'))btn('Открыть дверь',()=>finish(),true);
  else if(is('lights')){
   btn('Помощь Льва',()=>{const j=[0,1,2].find(k=>!marks.includes(k));if(j===undefined){f.garland=2;finish();return;}pick(j);pick([1,2,0][j]+3);});
  }else if(is('tv')){
   q.complete=false;const tune=()=>{if(q.complete)return finish();const j=[0,1,2].find(k=>!marks.includes(k))??2;pick(j);};
   channelButton=btn('Переключить канал',tune,true);
  }else if(is('search','reserve','switch')){
   for(let i=0;i<3;i++)btn(['Слева','В центре','Справа'][i],()=>pick(i));
  }else btn('Помощь Льва',()=>{
   const j=Array.from({length:total},(_,k)=>k).find(k=>!marks.includes(k));
   if(j===undefined)return finish();
   [x,y]=coord(j);pick(j);
  });
  if(f.done&&event==null)aux('Вернуться',resume);
 };
}
