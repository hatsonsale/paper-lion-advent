import {pen,ink,ivory,mist,aqua,gold,pupil,sparkle} from './magicArt.js?v=95';
import {active,award,penalty,step} from './termRules.js?v=96';
import {corgi} from './silvaArt.js?v=62';
import {wood,openBook} from './castleArt.js?v=96';

// One walkable square at a time; patrols cannot see through walls or curtains.
export const boards=[
 ['Выбраться из спальни',[
 '###############',
 '#S....#......E#',
 '#.###.#.#####.#',
 '#...H...H...#.#',
 '#####.#####.#.#',
 '#..H......#...#',
 '#.#######.###.#',
 '#..........H..#',
 '###############'],[[5,3,11,3],[7,1,13,1]]],
 ['Галерея портретов',[
 '###############',
 '#S..#..H......#',
 '#.#.#.#######.#',
 '#.#..H..#.....#',
 '#.#####.#.#####',
 '#...H...#...H.#',
 '###.#######.#.#',
 '#.....H.....#E#',
 '###############'],[[1,5,7,5],[5,1,12,1],[4,7,11,7]]],
 ['Запретная секция',[
 '###############',
 '#S...H..#....E#',
 '###.###.#.###.#',
 '#...#...#..H#.#',
 '#.###.#####.#.#',
 '#.H.#...H...#.#',
 '#.#.###.#####.#',
 '#.#.....H.....#',
 '###############'],[[1,1,7,1],[5,5,11,5],[13,1,13,7]]],
 ['Каменный лабиринт',[
 '###############',
 '#S#...#.....#E#',
 '#.#.#.#.###.#.#',
 '#...#A#.#.#...#',
 '#####.#.#.###2#',
 '#B....#.#.....#',
 '#.#####.#.#####',
 '#......1......#',
 '###############'],[]]
];
export const directions=[[1,0],[0,1],[-1,0],[0,-1]];
const side=34,xy=(x,y)=>[82+x*side,46+y*side];
export function canPass(grid,x,y,keys){
 const v=grid[y]?.[x];
 return !!v&&v!=='#'&&(v!=='1'||keys.includes('A'))&&(v!=='2'||keys.includes('B'));
}
export function route(grid,from,to,keys){
 const queue=[[from,[]]],seen=new Set();
 for(const [[x,y],path] of queue){
  if(x===to[0]&&y===to[1])return path;
  if(seen.has(x+','+y))continue;
  seen.add(x+','+y);
  for(const [a,b] of directions)if(canPass(grid,x+a,y+b,keys))queue.push([[x+a,y+b],[...path,[x+a,y+b]]]);
 }
 return [];
}
export function patrols(level,time){
 return boards[level][2].map(([x,y,u,v],i)=>{
  const d=Math.hypot(u-x,v-y),z=(time*(1.12+level*.12)+i*4.5+2)%(2*d),a=z<d?z:2*d-z;
  return {x:x+(u-x)*a/d,y:y+(v-y)*a/d,dx:(u-x)/d*(z<d?1:-1),dy:(v-y)/d*(z<d?1:-1)};
 });
}
export function vision(grid,g){
 const out=[];
 for(let n=1;n<4;n++){
  const x=Math.round(g.x)+n*g.dx,y=Math.round(g.y)+n*g.dy;
  if(grid[y]?.[x]==='#')break;
  if(grid[y]?.[x]!=='H')out.push([x,y]);
 }
 return out;
}
function draw(c,t,r,f,b){
 const {box,oval,line,glow,text,star,grad,poly}=pen(c);
 box(grad(0,360,'#161126','#2b2949','#120e23'),0,0,640,360);
 for(let y=0;y<9;y++)for(let x=0;x<15;x++){
  const s=b.grid[y][x],[u,v]=xy(x,y);
  if(s==='#'){
   box('#17172d',u-17,v-17,34,34);box('#393650',u-16,v-16,32,28);box('#625773',u-16,v-16,32,3);
   if(b.id===0&&x%3===0){box('#8d4860',u-13,v-10,26,20);box(ivory,u-10,v-8,20,5);box(gold,u-10,v+4,20,2);}
   if(b.id===1&&x%2===1){
    box('#c7905b',u-11,v-14,22,25);box(ink,u-9,v-12,18,21);oval('#e59876',u,v-6,5);box('#54a994',u-6,v,12,8);
   }
   if(b.id===3){line('#22293f',u-14,v,u+14,v);line('#232337',u,v,u,v+10);}
   if(b.id===2)for(let k=0;k<5;k++)box([wine,'#594922','#476588'][k%3],u-13+k*5,v-9,4,14);
   if((x*13+y*7)%11===1){
    box(ink,u-5,v-6,9,13);star(gold,u,v,6);glow('#ffb8426b',u,v,21);
   }
   continue;
  }
  box((x+y)%2?'#606080':'#515678',u-17,v-17,34,34);
  if(s==='H'){box('#186667',u-16,v-16,32,32);for(let j=0;j<5;j++)box('#62baa5',u-14+j*6,v-13,2,17);text('◆',u,v+11,14,mist);}
  if(s==='E'){
    box(ink,u-16,v-16,32,32);glow('#ffce66bb',u,v,28);
    if(b.id===2)openBook(c,u,v,.51);else star(gold,u,v,15);
  }
  if('AB'.includes(s)&&!b.keys.includes(s)){
    oval(gold,u,v,13);text(s,u,v+5,16,ink);
  }
  if('12'.includes(s)&&!canPass(b.grid,x,y,b.keys)){
    box('#712b43',u-16,v-17,32,33);text(s==='1'?'A':'B',u,v+6,17,gold);
  }
 }
 if(b.id===3&&!active(r,1)){
  for(let y=1;y<8;y++)for(let x=1;x<14;x++)if(Math.hypot(b.x-x,b.y-y)>4&&!['A','B','E'].includes(b.grid[y][x])){
   const [u,v]=xy(x,y);box('#0707208c',u-17,v-17,34,34);
  }
 }
 for(const [x,y] of b.path){const [u,v]=xy(x,y);oval(aqua,u,v,3);}
 for(const g of b.guards){
  const [u,v]=xy(g.x,g.y);
  if(!b.distract)for(const [x,y] of vision(b.grid,g)){
   const [a,d]=xy(x,y);box('#fb564d75',a-17,d-17,34,34);
  }
  poly('#25152e',u-12,v+12,u,v-14,u+12,v+12);
  oval(ink,u,v,12);
  oval('#7d3b4e',u-10,v+8,5);glow('#ffa92caa',u-10,v+8,13);
  star(gold,u-10,v+8,5);
  poly(b.distract?gold:'#eb414f',u+13*g.dx,v+13*g.dy,u-6*g.dx+7*g.dy,v-6*g.dy+7*g.dx,u-6*g.dx-7*g.dy,v-6*g.dy-7*g.dx);
  if(b.distract)text('?',u,v-14,17,gold);
 }
 const [u,v]=xy(b.x,b.y);
 glow('#83eaffad',u,v,27);oval(ink,u,v+9,13,4);
 c.save();if(b.cloak)c.globalAlpha=.6;
 if(active(r,4))corgi(c,u,v+8,t*51,1,'run',.78);
 else pupil(c,u,v+11,0,1,f.house,t,1.14,f.wand);
 c.restore();
 const label=b.id===3?'Ключи '+b.keys.length+'/2':b.cloak?'Невидимость':b.distract?'Патруль отвлечён · '+Math.ceil(b.distract):b.hide?'Ты в укрытии':'До книги · '+(b.id+1)+'/3';
 text(label,320,19,15,gold);
 text(b.id===3?'Возьми ключи A и B и дойди до звезды':'Бирюзовый · укрытие     Красный · тебя видно',320,354,15,mist);
 if(b.id!==3){
   box(ink,10,58,43,235);box('#453a55',21,72,21,155);
   const ratio=b.reload?1-b.reload/7:1;
   box(b.distract?gold:aqua,21,227-ratio*155,21,ratio*155);
   text(b.reload?Math.ceil(b.reload):'✓',31,253,17,ivory);
   text('♪',31,278,17,gold);
 }
 if(b.pause){box('#080a26bb',0,0,640,360);text('Пауза',320,186,27,ivory);}
}
const wine='#884350';
export function curfew(api,maze=false){
 const {r,f,screen,button,extra,room,inventory,note,say,score,save}=api;
 let b,failed=0;
 function welcome(){
  if(!maze&&r.watch===3)r.watch=0;
  b=setup(maze?3:r.watch);
  screen('nightIntro',maze?'Две двери':'После отбоя',maze?'Тёмный лабиринт. Подбери ключ A, затем B и найди выход. Зелье кошачьего глаза рассеивает туман.':'Лев: Аня, пожалуйста. Я бумажный. У них факелы.\nПройди три коридора. Прячься в бирюзовых нишах. «Шорох» отвлекает охрану. В рюкзаке можно выпить зелье невидимости.',{draw:(c,t)=>draw(c,t,r,f,b)});
  button('Войти',start,true);
  extra('Рюкзак',inventory);extra('Назад',room);
 }
 function setup(id){
  const grid=boards[id][1];
  return {id,grid,x:1,y:1,path:[],keys:[],pause:false,guards:patrols(id,0),age:0,walk:0,hide:false,cloak:active(r,0),distract:0,reload:0};
 }
 function start(){
  b=setup(maze?3:r.watch);
  if(failed>=2)b.distract=9;
  screen('sneak',boards[b.id][0],'Нажми на клетку или иди по стрелкам. '+(maze?'Золотые буквы — ключи.':'Дойди до золотой отметки. В нише тебя не видят.'),
   {draw:(c,t)=>draw(c,t,r,f,b),tick,key,down,blur:()=>{if(!b.pause)pause();}});
  for(let j=0;j<4;j++)button(['→','↓','←','↑'][j],()=>walk(j));
  if(!maze)button('Шорох',lure,true);
  extra('Пауза',pause);extra('Выйти',room);
 }
 function pause(){b.pause=!b.pause;api.foot.firstChild.textContent=b.pause?'Продолжить':'Пауза';}
 function lure(){
   if(b.pause)return;
   if(b.reload>0){say('Подожди','Шорох снова сработает через '+Math.ceil(b.reload)+' с.');return;}
   b.distract=3.25;b.reload=7;note(72);say('Шорох в дальнем углу','Лев: это очень убедительный звук мыши. Беги!');
 }
 function down(x,y){
  if(b.pause)return;
  const u=Math.round((x-82)/side),v=Math.round((y-46)/side);
  b.path=route(b.grid,[b.x,b.y],[u,v],b.keys);
  if(!b.path.length)say('Лев','Сюда пока не пройти. Проверь двери и стены.');
 }
 function walk(j){
  if(b.pause)return;
  const [u,v]=directions[j];down(...xy(b.x+u,b.y+v));b.walk=0;
 }
 function key(code){
  const j=['ArrowRight','ArrowDown','ArrowLeft','ArrowUp'].indexOf(code);
  if(j>=0)walk(j);else if(!maze&&code==='Space')lure();else if(code==='KeyP')pause();
 }
 function tick(dt){
  if(b.pause)return;
  if(!b.distract)b.age+=dt;b.walk-=dt;b.distract=Math.max(0,b.distract-dt);b.reload=Math.max(0,b.reload-dt);
  if(b.walk<=0&&b.path.length){
   [b.x,b.y]=b.path.shift();b.walk=.165;
   const cell=b.grid[b.y][b.x];
   if('AB'.includes(cell)&&!b.keys.includes(cell)){b.keys.push(cell);note(77);}
   if(cell==='E'){passed();return;}
  }
  b.hide='HS'.includes(b.grid[b.y][b.x]);
  if(!b.distract)b.guards=patrols(b.id,b.age);
  if(!b.hide&&!b.cloak&&!b.distract&&b.guards.some(g=>Math.hypot(b.x-g.x,b.y-g.y)<.64||vision(b.grid,g).some(([x,y])=>x===b.x&&y===b.y))){
    failed++;
    const p=penalty(r,'patrol'+b.id,'После отбоя',2);
    screen('caught','«Кто здесь?»','Лев: «Я закладка. Она меня возвращала». '+p+' Повторяем только этот коридор.',{draw:(c,t)=>draw(c,t,r,f,b)});
    button('Ещё попытка',start,true);extra('В спальню',room);extra('Рюкзак',inventory);
  }
 }
 function passed(){
  note(82);failed=0;
  if(!maze&&b.id<2){
    r.watch=b.id+1;
    screen('escaped','Путь свободен',b.id===0?'Лев: я даже не шелестел. Следом — галерея.':'Впереди запретная секция. Книга светится золотом.',{draw:(c,t)=>draw(c,t,r,f,b)});
    button('Дальше',start,true);extra('До завтра',room);return;
  }
  const reward=maze?award(r,'key','Латунный ключ',12):award(r,'book','Книга после полуночи',30,9);
  if(!maze)r.watch=3;step(r);r.night=false;
  screen('escaped',maze?'Ключ у тебя':'Все страницы на месте',maze?'В кармане звякнул ключ от сундука. '+reward:'В книге всего одна фраза. «Если взять книгу ночью, вернуть её надо до рассвета». Лев: ну прекрасно. '+reward,{draw:(c,t)=>draw(c,t,r,f,b)});
  button(maze?'К затопленному ходу':'В спальню',()=>api.travel(maze?'water':'dorm'),true);extra('Кубок',score);
 }
 welcome();
}
export function stairs(api){
 const {r,screen,button,extra,say,note,room}=api;
 const stops=[0,2,1];
 function draw(c,t){
  const {box,grad,line,text,star,poly}=pen(c);
  box(grad(0,360,'#151329','#61446e'),0,0,640,360);
  sparkle(c,t,30,18,592,291,60);
  for(let i=0;i<3;i++){
    const x=75+i*162,y=307-71*stops[i];
    for(let n=0;n<9;n++){
      box(wood,x+n*18,y-n*8,18,17);box(gold,x+n*18,y-n*8,18,4);
      line(mist,x+n*18,y-n*8,x+n*18,y-n*8-26,1);
    }
    line(gold,x,y-26,x+154,y-94,3);
    text(i+1,x+71,313,25,ivory);
  }
  box(aqua,0,307,74,14);box(aqua,560,94,80,14);star(gold,601,70,19);
 }
 function turn(i){
  stops[i]=(stops[i]+1)%4;stops[(i+1)%3]=(stops[(i+1)%3]+1)%4;note(60+i*4);
  if(stops.join('')==='012'){
    const gift=award(r,'stairs','Подвижные лестницы',12);
    screen('aligned','Дверь открыта','Теперь на чердак можно попасть и с карты. '+gift,{draw});
    button('На чердак',()=>api.travel('secret'),true);extra('Назад',room);
  }
 }
 screen('stairs','Подвижные лестницы','Подними пролёты до ступеней 1, 2, 3 по порядку снизу. Каждая рукоятка двигает два пролёта. После верхней точки пролёт падает вниз.',{draw});
 for(let i=0;i<3;i++)button('Рычаг '+(i+1),()=>turn(i));
 extra('Подсказка',()=>say('Лев','Совмести первый пролёт с левым берегом. Второй должен быть на ступень выше, третий ещё на одну.'));
 extra('Сначала',()=>stairs(api));extra('К башням',room);
}
