// All spell coordinates live on the same board, including keyboard and touch input.
export const clamp=(n,lo,hi)=>Math.max(lo,Math.min(n,hi));
export const houses=[
  {name:'Гриффиндор',base:'#852842',trim:'#ffc46c',light:'#ff7780',quality:'Смелость',
   room:'За камином обнаружились ступеньки на крышу. Тут оставляют записки о том, что однажды всё-таки решились сделать.',
   answer:'Пропустить всех вперёд легко. А у тебя получается первой шагнуть туда, где ещё темно.'},
  {name:'Когтевран',base:'#284578',trim:'#f5be90',light:'#81caff',quality:'Любопытство',
   room:'На подоконнике лежит книга с пустыми страницами. Стоит задать хороший вопрос, и на полях проступает ещё один.',
   answer:'Ты замечаешь даже мелкий шрифт на полях. Иногда там и написано всё самое интересное.'},
  {name:'Пуффендуй',base:'#9c5e22',trim:'#ffe69b',light:'#ffda56',quality:'Забота',
   room:'На столе стоит чайник. Он сам доливает чай тому, кто так увлёкся разговором, что дал своей чашке остыть.',
   answer:'У тебя получается заметить, кому за столом не досталось чашки. Даже если все остальные уже пьют чай.'},
  {name:'Слизерин',base:'#145344',trim:'#d2f3df',light:'#60e6b3',quality:'Находчивость',
   room:'Из окна под озером видны фонари на пристани. Рыбы научились подплывать к стеклу и притворяться звёздами.',
   answer:'Там, где остальные спорят о правилах, ты уже нашла ещё один способ выиграть.'}
];
export const questions=[
  ['В стене мерцает дверь. Минуту назад её не было.',[
    ['Открыть, пока не исчезла',0],['Зарисовать знаки на раме',1],['Позвать Льва. Одной скучно',2],['Проверить, куда она ведёт с другой стороны',3]]],
  ['На полке осталась одна волшебная книга. Какую ты хочешь?',[
    ['Которая знает все потайные ходы',3],['Которая читает вслух, пока все засыпают',2],['Которая каждый раз кончается иначе',1],['Которая берёт читателя с собой',0]]],
  ['После полуночи у тебя остаётся одно заклинание. На что потратишь?',[
    ['Добавлю восьмой день к неделе',3],['Верну всем потерянные вещи',2],['Узнаю, о чём думает Сильва',1],['Починю лестницу, пока я на ней',0]]]
];
export function suggestion(answers){
  const scores=houses.map((_,i)=>answers.filter(a=>a===i).length);
  return answers.slice().reverse().find(i=>scores[i]===Math.max(...scores))??1;
}
export const wands=[
  {name:'Яблоня',stone:'Родонит',color:'#ff91b6',wood:'#ce8064',trait:'Оставляет в воздухе розовые искры, как на Родонитовой.'},
  {name:'Рябина',stone:'Янтарь',color:'#ffcc65',wood:'#a86237',trait:'Светит тёплым светом, как гирлянда на кухне.'},
  {name:'Ива',stone:'Лунный камень',color:'#8ff3ff',wood:'#c9bbb0',trait:'За каждым взмахом тянется серебристый след.'}
];
export const spells=[
  {name:'Люмос',action:'Зажги свет на кончике палочки.',path:[[174,110],[262,178],[189,245],[316,224],[447,95]]},
  {name:'Вингардиум Левиоса',action:'Подними книгу над полом.',path:[[119,154],[200,222],[300,159],[381,213],[455,147],[506,78]]},
  {name:'Инсендио',action:'Разожги огонь под котлом.',path:[[173,239],[251,118],[293,187],[395,74],[458,229],[334,252]]},
  {name:'Репаро',action:'Собери осколки в одно окно.',path:[[164,171],[270,76],[407,94],[473,198],[344,254],[282,163]]},
  {name:'Экспекто Патронум',action:'Вспомни выбранный момент. Проведи по созвездию.',path:[[119,214],[178,100],[228,156],[346,180],[446,133],[504,73],[530,216]]},
  {name:'Алохомора',action:'Открой дверь Большого зала.',path:[[144,228],[244,111],[318,208],[420,94],[497,159]]},
  {name:'Акцио',action:'Притяни к себе предмет.',path:[[491,109],[402,200],[337,123],[227,211],[126,188]]},
  {name:'Редуцио',action:'Уменьши предмет.',path:[[151,100],[492,100],[379,237],[280,150],[239,208]]},
  {name:'Энгоргио',action:'Увеличь предмет.',path:[[300,227],[381,155],[266,97],[152,237],[495,248]]},
  {name:'Риддикулус',action:'Придай страху смешную форму.',path:[[145,119],[205,205],[320,239],[430,205],[495,119]]},
  {name:'Глациус',action:'Заморозь воду.',path:[[160,210],[245,88],[306,210],[378,88],[481,210]]}
];
export const rooms=[
  ['Библиотека','Свет','Луч затерялся между стеллажами. Выведи его через оба зала.'],
  ['Класс чар','Переплёт','Нужная страница в книге, которая боится высоты. Проведи её сквозь три кольца.'],
  ['Теплица','Зелье','Свари зелье первого снега. Оно проявляет на стекле то, что хочется вспомнить.'],
  ['Башня','Окно','Нужны свет, страница с заклинанием и зелье первого снега.']
];
export const memories=[
  ['Бумажные звёзды','Тихо шуршит бумага. На потолке дрожат тени от звёзд, которые ты сложила сама.'],
  ['Сильва у двери','Слышишь, как по полу застучали лапы? Это тебя уже встречают.'],
  ['Вечер у воды','От Нижнего до моря сегодня ровно один шаг. Лев на всякий случай взял полотенце.'],
  ['Моя картина','На крыше остался стакан с кисточками. Весь город ещё помнит тот день, когда ты рисовала вместе с Нептуном.'],
  ['Шар Марты','В маленьком королевстве закат и рассвет идут одновременно. Осталось только встряхнуть снег.']
];

// Accept a finger or mouse stroke that crosses a waypoint between rendered frames.
export function follow(path,count,from,to,r=26){
  const [x,y]=from,dx=to[0]-x,dy=to[1]-y,d=dx*dx+dy*dy;
  let previous=0;
  while(count<path.length){
    const [u,v]=path[count],p=d?clamp(((u-x)*dx+(v-y)*dy)/d,0,1):0;
    if(p<previous||Math.hypot(u-x-p*dx,v-y-p*dy)>r)break;
    previous=p;count++;
  }
  return count;
}
// Each mirror is [column, row, orientation]. 0 reflects along /, 1 along backslash.
export const libraries=[
  {start:2,goal:1,mirrors:[[1,2,1],[1,0,1],[4,0,1],[4,1,0]],lamps:[[1,1],[3,0],[5,1]]},
  {start:1,goal:2,mirrors:[[2,1,0],[2,3,1],[5,3,1],[5,0,0],[4,0,0],[4,2,0]],lamps:[[1,1],[3,3],[5,1],[4,1],[6,2]]}
];
export const firstMask=level=>libraries[level].mirrors.reduce((mask,a,j)=>mask|(a[2]<<j),0);
export const gridXY=(x,y)=>[101+x*73,78+y*65];
export function beam(level,mask){
  const b=libraries[level],points=[gridXY(-1,b.start)],visited=new Set(),lit=new Set();
  let x=-1,y=b.start,dx=1,dy=0;
  while(true){
    x+=dx;y+=dy;
    const id=[x,y,dx,dy].join(',');
    if(x<0||x>=7||y<0||y>=4||visited.has(id))break;
    visited.add(id);
    const lamp=b.lamps.findIndex(([a,d])=>a===x&&d===y);
    if(lamp>=0)lit.add(lamp);
    const m=b.mirrors.findIndex(([a,d])=>a===x&&d===y);
    if(m<0)continue;
    points.push(gridXY(x,y));
    const s=(mask>>m)&1?1:-1;
    [dx,dy]=[dy*s,dx*s];
  }
  points.push(gridXY(clamp(x,-1,7),clamp(y,-.55,3.55)));
  return {points,lit,done:x===7&&y===b.goal&&lit.size===b.lamps.length};
}
export function mirrorHint(level,mask){
  for(let n=0;n<1<<libraries[level].mirrors.length;n++){
    if(beam(level,n).done)return libraries[level].mirrors.findIndex((_,j)=>((n^mask)>>j)&1);
  }
  return -1;
}
export const ingredients=[
  ['Иней с окна','#9de4ff'],['Лист мяты','#91e6a3'],['Лунная пыль','#ffdc83'],
  ['Ягоды рябины','#ff727e'],['Капля радуги','#c6a9ff'],['Хвоя','#36c6ad']
];
export const recipe=[
  [2,1,'Сначала то, что осыпается с полной луны.'],
  [5,-1,'Потом то, что пахнет новогодней ёлкой.'],
  [4,1,'Под конец добавь сразу все семь цветов.']
];
export function turnAngle(previous,next){
  return Math.atan2(Math.sin(next-previous),Math.cos(next-previous));
}
export const gates=[[184,117],[325,225],[467,112]];
export function gateY(i,t){
  return gates[i][1]+Math.sin(t*1.35+i*2.7)*16;
}
export function makeSchool(){
  return {intro:0,arrived:false,answers:[],house:null,wand:null,wear:true,passes:[],
    cast:[],level:0,masks:[firstMask(0),firstMask(1)],rings:0,mixed:0,memory:null,done:false};
}
