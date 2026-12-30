import {brush,room,ingredient,board,ink,cream,red,fir,gold,mint,blue,wood} from './feastArt.js?v=101';
import {events,clamp} from './feastData.js?v=101';
import {corgi} from './silvaArt.js?v=62';
import {drawPaperLionSprite,drawNikitaSprite} from './sprites.js?v=57';
const prompts={
 vacuum:['Между иголками','Проведи щёткой по мусору. Сильва уверена, что это новый вид спорта.'],
 socks:['Их было двое','Проверь укромные места. Сильва явно что-то знает.'],
 lights:['Гирлянда в узле','Соедини конец провода с розеткой того же цвета. Выбирай цвет слева и справа.'],
 peel:['Одной лентой','Снимай шкурку по спирали, следуя за подсветкой.'],
 tv:['Телепрограмма','Переключи все три канала и найди новогодний анонс.'],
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
  let x=370,y=290;
  const is=(...ids)=>ids.includes(key);
  function finish(msg=notes[key]){
   if(event!=null){f.events.push(event);delete f.event;}
   if(!f.chores.includes(key))f.chores.push(key);
   if(is('vacuum','washup','wipe'))f.clean=Math.min(100,f.clean+28);
   f.mood=Math.min(100,f.mood+5);if(is('swap'))f.safe++;
   delete s[key];ring();page('result',title,msg||'Готово!',{draw:(c,t)=>room(c,t,f,{x:400,dir:1},state.saturday19?.stars||[],-1)});
   btn(f.stage==='cook'?'К готовке':f.stage==='wait'?'Проверить доставку':'Дальше',resume,true);
  }
  const total=is('peel')?12:is('vacuum','wipe')?10:is('washup','socks')?6:3;
  const coord=i=>is('peel')?[400+(162-i*10)*Math.cos(i*.83),218+(162-i*10)*Math.sin(i*.83)]:
   is('vacuum','wipe')?[177+i%5*109,132+Math.floor(i/5)*141+22*Math.sin(i*18)]:
   is('socks','washup')?[213+i%3*193,153+Math.floor(i/3)*153]:[221+i*177,225];
  const status=()=>say(title,tip+' '+marks.length+'/'+total);
  const channel=['Погода · В январе будет зима. Весьма вероятно.','Реклама · Гусь по акции. Второй почти даром!',state.tv29?.final?'Завтра в 23:59 — обращение Ани. Дубль №'+state.tv29.final.n+'.':'Завтра в 23:59 — «Бумажный лев ТВ». Запись ещё можно сделать у фонаря №29.'];
  function pick(i){
   if(is('tv')){
    f.channel=i;say('Канал '+(i+1),channel[i]);if(!marks.includes(i))marks.push(i);save();
    if(marks.length===3&&i===2)btn('Анонс найден',()=>finish(),true);
    return;
   }
   if(is('socks')){
    if(marks.includes(i))return;
    marks.push(i);ring();save();
    if(marks.includes(1)&&marks.includes(5))return finish();
    say('Найдено '+Number(marks.includes(1)||marks.includes(5))+' из 2',['Тут пульт. От чего — непонятно.','Под диваном! Один есть.','Только фантики.','Здесь запасной запас пакетов.','Это варежка.','Сильва отдаёт носок в обмен на почёсывание.'][i]);return;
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
    if(is('lights')){page('garland','Где повесим?', 'Гирлянда останется здесь и завтра.',{draw});['Спальня','Гостиная','Кухня','Прихожая','Балкон'].forEach((label,j)=>btn(label,()=>{f.garland=j+1;f.room=j;finish();}));return;}
    finish();
   }
  }
  function touch(a,b){
   x=a;y=b;
   if(is('lights')){const j=Math.round((b-105)/110);if(j>=0&&j<3)pick(j+(a>400?3:0));return;}
   if(is('spoon','swap','help','call','rest','bag'))return;
   for(let j=0;j<total;j++)if(Math.hypot(a-coord(j)[0],b-coord(j)[1])<(is('peel')?31:58)){pick(j);return;}
  }
  function draw(c,t){
   const {box,oval,at,line,ring,tag,text,glow,garland,poly}=brush(c);
   if(is('help','call','bag','rest','swap')){
    room(c,t,f,{x:462,dir:-1},state.saturday19?.stars||[],-1);
    box('#16142c86',0,0,800,450);
    if(is('swap','rest')){corgi(c,372,335,t*38,1,'judge',6);if(is('swap'))ingredient(c,5,493,263,1.8);}
    else if(is('call')){oval(fir,400,210,120);text('МАМА',400,216,34,cream);tag('Входящий звонок',400,305,283,true);}
    else at(402,328,9,()=>drawNikitaSprite(c,0,0,Math.floor(t*4)%4,1));
    return;
   }
   board(c,t);
   if(is('tv')){
    box(ink,137,72,525,242);box([blue,red,fir][f.channel??0],147,82,505,222);
    text(['−12°  /  СНЕГ','ГУСЬ  −40%','БЛ ТВ   23:59'][f.channel??0],400,154,38,cream);
    if(f.channel===1)ingredient(c,40,399,233,2.1);
    else at(400,265,6,()=>drawPaperLionSprite(c,0,0,t*44));
    for(let i=0;i<3;i++)tag('Канал '+(i+1),220+i*180,349,151,marks.includes(i));
    return;
   }
   if(is('lights')){
    for(let j=0;j<3;j++){
     const v=105+110*j,u=[2,0,1][j],a=[red,fir,blue];
     if(marks.includes(u))line(a[u],202,105+110*u,589,v,8);
     else{line(ink,129,v,193,v,6);line(ink,600,v,669,v,6);}
     oval(a[j],200,v,30);oval(a[u],592,v,30);
     if(q.left===j)ring(cream,200,v,39,39,5);
     text(j+1,200,v+8,23,cream);text(u+1,592,v+8,23,cream);
    }
    if(marks.length===3)garland(142,25,544,t);
    return;
   }
   if(is('spoon')){
    oval(fir,400,220,196,131);oval(cream,400,209,187,115);
    const a=400+Math.cos(t*2)*156;line(ink,a,213,a+95,72,16);oval(blue,a,213,36,47);oval('#b3d2e7',a,211,27,36);return;
   }
   if(is('peel'))ingredient(c,32,400,231,7);
   for(let j=0;j<total;j++){
    const [u,v]=coord(j),found=marks.includes(j);
    if(is('vacuum','wipe')){
     if(!found){for(let k=0;k<8;k++)oval(k%3?fir:red,u+20*Math.sin(k*17),v+16*Math.cos(k),4,k+2);}
    }else if(is('washup')){oval(cream,u,v,75,60);oval(found?mint:'#803f2c',u,v,50,37);}
    else if(is('peel')){oval(found?cream:j===marks.length?mint:wood,u,v,18);text(j+1,u,v+6,15,ink);}
    else if(is('switch')){box(ink,u-45,v-86,90,172);box(found?mint:red,u-37,v+(found?-74:0),74,73);text(found?'ВКЛ':'ВЫКЛ',u,v+(found?-28:45),19,ink);}
    else{
     tag((found?'✓ ':'')+(is('socks')?['Полка','Диван','Сумка','Пакеты','Ботинки','Сильва'][j]:'Место '+(j+1)),u,v,145,found);
     if(is('socks')&&j===5)corgi(c,u,v-9,t*48,-1,'sit',1.8);
    }
   }
   if(is('vacuum','wipe','washup')){
    box(is('vacuum')?ink:gold,x-37,y-15,74,30);
    if(is('vacuum')){line(ink,x,y,x+56,y+86,9);corgi(c,clamp(x+86,65,737),clamp(y+46,123,399),t*52,-1,'run',1.65);}
   }
  }
  const down=(x,y)=>{if(is('spoon')){if(Math.hypot(x-400-Math.cos(api.time()*2)*156,y-213)<66)finish();else say('Промах','Попробуй ещё или позови Льва.');}else touch(x,y);};
  page(key,title,tip,{draw,down,move:is('vacuum','wipe','washup','peel')?touch:null});
  if(is('rest'))for(const v of ['Погладить Сильву','Налить чаю','Полежать пять минут'])btn(v,()=>{f.mood+=4;finish(v==='Погладить Сильву'?'Сильва: ещё.':'Хорошо, что мы никуда не торопимся.');});
  else if(is('swap')){btn('Обменять на лакомство',()=>finish(),true);btn('Уговорить',()=>say('Сильва','Сильва отворачивается вместе с пакетом.'));}
  else if(is('help')){
   for(const [code,name] of [['clean','Уборка'],['potato','Картошка'],['set','Сервировка']])btn(name,()=>{f.assigned=code;f.help++;if(code==='clean')f.clean=100;finish('Никита принял поручение «'+name+'». И пошёл искать открывашку.');});
  }else if(is('call')){btn('Спросить секрет',()=>finish('Мама: «Яблочко можно добавить. Только Никите не говори». Лев принял к сведению.'),true);btn('Поздравить',()=>finish('Мама просила обнять всех. Даже Льва.'));}
  else if(is('spoon'))btn('Перехватить ложку',()=>finish(),true);
  else if(is('bag'))btn('Открыть дверь',()=>finish(),true);
  else if(is('lights')){for(let j=0;j<3;j++)btn('Соединить '+(j+1),()=>{pick(j);pick([1,2,0][j]+3);});}
  else if(is('tv')){for(let j=0;j<3;j++)btn('Канал '+(j+1),()=>pick(j));}
  else btn('Следующее место',()=>pick(Array.from({length:total},(_,j)=>j).find(j=>!marks.includes(j))),true);
  if(event==null)aux('Вернуться',resume);
 };
}
