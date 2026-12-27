import {pen,ink,ivory,aqua,gold,mist,pupil,flag,sparkle} from './magicArt.js?v=95';
import {houses,clamp,follow} from './magicRules.js?v=95';
import {drawNikitaSprite} from './sprites.js?v=57';
import {award,step} from './termRules.js?v=96';
import {wine} from './castleArt.js?v=96';
export const foes=[
 ['Варя Вихрь','Быстро атакует. Отражай красный луч, пока он не долетел.',72,4.7,[0,0,1,2]],
 ['Тимофей Стужа','Ледяная волна задерживает палочку. Пережди её за щитом или обезоружь противника.',94,4.1,[1,2,0,1,0]],
 ['Никита','«Я посмотрел одну серию. Давай только без подсказок». Сначала сбей его щит, затем атакуй.',118,3.8,[2,0,1,0,2]]
];
export const moves=[
 ['Искра',0,'Атака · 16 урона. Восстанавливает 12 маны.',[[185,277],[320,219],[455,277]]],
 ['Щит',9,'Защита до следующей атаки. Возвращает 7 маны.',[[180,215],[320,297],[460,215]]],
 ['Отражение',18,'Перенаправляет ближайшую атаку.',[[170,265],[270,209],[349,295],[480,225]]],
 ['Мороз',26,'Урон 12. Замедляет ответ и усиливает следующую Искру.',[[177,207],[243,292],[373,207],[457,292]]],
 ['Обезоружить',16,'Урон 9. Снимает щит и прерывает подготовку заклинания.',[[233,295],[237,204],[407,207],[402,295]]],
 ['Лечение',30,'Возвращает до 28 здоровья.',[[188,296],[312,201],[461,289],[311,272]]]
];
const attackNames=['Огненная дуга','Ледяная волна','Удар под щитом'];
export function duelState(i,slow=false){
 return {i,hp:100,mp:70,hits:0,foe:foes[i][2],turn:0,clock:0,guard:0,ice:false,shield:i===2,slow,clashed:false,clash:0,chain:0,freeze:0};
}
export function duelAction(b,k){
 const cast=moves[k];if(b.mp<cast[1])return;
 b.mp-=cast[1];b.hits++;
 let damage=0,msg=cast[0];
 if(k===0){damage=b.ice?37:16;msg=b.ice?'Комбо · ледяная искра!':'Искра';b.ice=false;b.mp=Math.min(100,b.mp+12);}
 if(k===1)b.guard=1;
 if(k===2)b.guard=2;
 if(k===3){b.ice=true;b.freeze=b.slow?1:2;damage=12;}
 if(k===4){b.shield=false;damage=9;b.turn++;b.clock=0;}
 if(k===5)b.hp=Math.min(100,b.hp+28);
 if(b.shield&&damage){damage=Math.ceil(damage*.32);msg='Щит поглотил часть удара';}
 b.foe=Math.max(0,b.foe-damage);
 if(b.i===2&&b.foe>0&&b.foe<=65&&!b.clashed){b.clashed=true;b.clash=1;b.clock=0;}
 return msg+(damage?' −'+damage:'');
}
export function enemyAction(b){
 const type=foes[b.i][4][b.turn%foes[b.i][4].length],d=14+3*b.i+(type===2?4:0);
 let msg=attackNames[type];
 if(b.guard===2){b.foe=Math.max(0,b.foe-d-5);msg='Отражено! −'+(d+5)+' сопернику';}
 else if(b.guard===1){b.mp=Math.min(100,b.mp+7);msg='Щит выдержал!';}
 else{b.hp=Math.max(0,b.hp-d);if(type===1)b.mp=Math.max(0,b.mp-11);msg+=' · −'+d+' здоровья';}
 b.shield=type===2;b.guard=0;b.clock=0;b.turn++;
 return msg;
}
function rival(c,b,f,t){
 const {at,box,line,oval,poly}=pen(c);
 if(b.i===2)at(519,159,3.7,()=>{
   drawNikitaSprite(c,0,0,0,-1);
   box(houses[(f.house+1)%4].base,-6,-10,12,12);
   box(gold,-6,-10,12,2);line('#d4a669',-5,-6,-19,-10,1.3);
 });
 else{
   pupil(c,516,154,0,-1,(f.house+1+b.i)%4,t,3.7,b.i===0?0:2);
   if(b.i===1){box('#939bb1',491,65,46,22);box('#ede7c5',492,72,48,9);oval(aqua,511,61,8);}
   else{poly('#ce784d',488,86,504,50,539,76,547,91,525,83);line(gold,494,79,529,80,3);}
 }
}
function draw(c,t,f,v){
 const b=v.b,h=foes[b.i],{box,line,oval,ring,star,text,grad,glow,poly}=pen(c);
 box(grad(0,200,'#121329','#502946','#32335a'),0,0,640,360);
 for(let i=0;i<9;i++){
  const x=i*84;
  box(ink,x-16,40,32,120);box('#544161',x-11,40,10,113);
  box('#98664d',x-21,60,42,6);
 }
 for(let i=0;i<4;i++)flag(c,140+122*i,33,(i+f.house)%4,.48);
 box('#25223b',0,145,640,215);oval(wine,320,154,304,42);ring(gold,320,154,297,40);
 pupil(c,122,154,0,1,f.house,t,3.5,f.wand);rival(c,b,f,t);
 if(b.guard||b.shield)for(const x of [122,513]){
  if(x===122?!b.guard:!b.shield)continue;
  const col=x===122?b.guard===2?gold:aqua:'#ff749f';
  ring(col,x,111,53,61,3);glow(col+'66',x,111,60);
 }
 if(b.ice)sparkle(c,t,460,74,113,93,29,aqua);
 const type=h[4][b.turn%h[4].length],hue=['#ff7670',aqua,gold][type];
 const progress=b.slow?0:clamp(b.clock/h[3],0,1);
 const src=457-progress*279;
 glow(hue+'99',src,123,33);star(hue,src,123,13);
 line(hue,src,124,453,124,2);box(ink,191,70,258,39);
 text(attackNames[type]+(b.slow?'': ' · '+Math.ceil(h[3]-b.clock)+' с'),320,94,17,hue);
 if(b.clash){
  const spot=244+b.clash*35+v.n*12+Math.sin(11*t)*9;
  for(let i=0;i<5;i++){
    line(i===0?ivory:aqua,180,120,spot,116+Math.sin(i+t*13)*6,2);
    line(i===0?ivory:'#ff7392',458,120,spot,116+Math.cos(i+t*13)*6,2);
  }
  glow('#fff5b4ce',spot,117,43);star(ivory,spot,119,22);
  sparkle(c,t,spot-44,71,88,88,21,gold);
 }
 if(v.flash>0){
  const u=v.enemy?480:166,w=v.enemy?166:480;
  line(v.enemy?hue:ivory,u,120,w,120,4);
  glow('#fff79799',w,120,64);sparkle(c,t,w-21,100,44,58,18,gold);
 }
 box(ink,0,0,640,45);
 text('Аня  '+b.hp+' ♥',16,19,15,ivory,'monospace','left');
 text(h[0]+'  '+b.foe+' ♥',625,19,15,ivory,'monospace','right');
 box('#483852',16,27,186,8);box(aqua,16,27,186*b.hp/100,8);box('#483852',438,27,186,8);box('#fe6975',438,27,186*b.foe/h[2],8);
 text('Мана '+Math.floor(b.mp),320,25,16,mist);
 box('#494667',254,31,132,5);box('#809ffa',254,31,b.mp*1.32,5);
 box('#11142c',14,170,612,177);
 text(v.msg,320,192,15,gold);
 const path=moves[v.k][3];
 for(let i=1;i<path.length;i++)line(i<v.n?aqua:'#585476',...path[i-1],...path[i],4);
 path.forEach(([x,y],j)=>{
  if(j<v.n){star(aqua,x,y,17);glow('#aaffff88',x,y,28);}
  else{oval(j===v.n?gold:'#393751',x,y,18);text(j+1,x,y+6,18,j===v.n?ink:ivory);}
 });
 text(b.clash?'Столкновение лучей  ·  '+b.clash+' / 3':moves[v.k][0]+'  ·  '+(b.slow?'по ходам':'жест или цифры'),320,332,16,ivory);
 if(v.paused){box('#111329db',0,0,640,360);text('Пауза',320,186,29,gold);}
}
export function duels(api){
 const {r,f,screen,button,extra,say,note,save,room,score}=api;
 let v;
 function menu(){
  const i=Math.min(r.duel,2);
  v={b:r.battle||duelState(i),msg:'Тренировка · время стоит',k:0,n:0};
  screen('duelIntro','Дуэльный клуб · '+r.duel+'/3','Сначала выбери заклинание, потом соедини золотые точки. Смотри на полоску здоровья и ману. Мороз + Искра дают комбо. В режиме «По ходам» соперник ждёт твоего решения.',{draw:(c,t)=>draw(c,t,f,v)});
  if(r.battle)button('Продолжить бой',()=>start(r.battle),true);
  foes.forEach(([name],j)=>{const a=button((r.duel>j?'✓ ':'')+name,()=>ready(j),!r.battle&&j===r.duel);a.disabled=j>r.duel;});
  extra('В клуб',room);
 }
 function ready(i){
  v.b=duelState(i);v.msg='Разминка';
  screen('duelReady',foes[i][0],foes[i][1],{draw:(c,t)=>draw(c,t,f,v)});
  button('В реальном времени',()=>start(duelState(i)),true);
  button('По ходам',()=>start(duelState(i,true)));
  extra('Список дуэлей',menu);
 }
 function start(b){
  r.battle=b;
  v={b,msg:'Соедини точки 1 → 2 → 3',n:0,k:b.clash?[0,1,3][b.clash-1]:0,flash:0,paused:false};
  const action={draw:(c,t)=>draw(c,t,f,v),tick,down:touch,move:drag,up:()=>{v.prev=null;},key,blur:()=>{if(!v.paused)pause();}};
  screen('duel','Противник · '+foes[b.i][0],moves[v.k][2],action);
  setup();
 }
 function setup(){
   const {b}=v;
   api.nav.replaceChildren();api.foot.replaceChildren();api.canvas.focus({preventScroll:true});
   if(b.clash){
    say('Столкновение лучей','Проведи три взмаха подряд. Мана не тратится.');
    v.k=[0,1,3][b.clash-1];
    v.msg='Лев: не сдавайся!';
   }else{
    moves.forEach(([name,cost],i)=>button(name+' · '+cost,()=>select(i)));
    select(0);
   }
   extra('Пауза',pause);extra('Клуб',menu);
 }
 function pause(){
   v.paused=!v.paused;v.prev=null;
   api.foot.firstChild.textContent=v.paused?'Продолжить':'Пауза';
 }
 function select(i){
   if(v.b.clash||v.paused)return;
   v.k=i;v.n=0;v.prev=null;
   [...api.nav.children].forEach((a,j)=>a.setAttribute('aria-pressed',String(j===i)));
   say('Противник · '+foes[v.b.i][0],moves[i][2]);
 }
 function finish(){
   const {b}=v;if(b.hp>0&&b.foe>0)return false;
   delete r.battle;step(r);
   const victory=b.hp>0;
   let gift='';
   if(victory){
    r.duel=Math.max(r.duel,b.i+1);gift=award(r,'duel'+b.i,'Победа · '+foes[b.i][0],14,8);
   }
   v.msg=victory?'Победа!':'Реванш?';
   screen('duelEnd',victory?'Победа · '+foes[b.i][0]:'Щит рассыпался',victory?
    (b.i===2?'Никита: я понял. Мне надо посмотреть вторую серию. ':'Лев уже записал результат в протокол. ')+gift:
    'Можно взять реванш по ходам. Удобно чередовать отражения и удары.',{draw:(c,t)=>draw(c,t,f,v)});
   if(!victory)button('Реванш по ходам',()=>start(duelState(b.i,true)),true);
   button('К соперникам',menu,victory);extra('В клуб',room);extra('Кубок',score);return true;
 }
 function strike(){
   const b=v.b;
   v.n=0;v.prev=null;v.flash=.26;v.enemy=false;note(72+v.k);
   if(b.clash){
    if(++b.clash>3){b.clash=0;b.shield=false;b.foe=Math.max(0,b.foe-25);b.mp=100;}
    setup();save();finish();return;
   }
   if(b.mp<moves[v.k][1]){v.msg='Мало маны. Выбери Искру.';return;}
   v.msg=duelAction(b,v.k);
   if(finish())return;
   if(b.clash){setup();save();return;}
   if(b.slow&&v.k!==4){
    if(b.freeze){b.freeze--;b.shield=false;}
    else v.msg=enemyAction(b);
   }
   if(!finish())save();
 }
 function reach(a,p){
  if(v.paused)return;
  const path=moves[v.k][3],old=v.n;
  v.n=follow(path,old,a,p,32);if(v.n!==old)note(64+v.n);
  if(v.n===path.length)strike();
 }
 function touch(x,y){v.prev=[x,y];reach(v.prev,v.prev);}
 function drag(x,y){if(v.prev){const prev=v.prev;v.prev=[x,y];reach(prev,v.prev);}}
 function key(code){
  if(code==='KeyP'){pause();return;}
  if(v.paused)return;
  const n=Number(code.at(-1))-1;
  if(code.startsWith('Digit')&&n===v.n){const p=moves[v.k][3][n];reach(p,p);}
 }
 function tick(dt){
   const b=v.b;if(v.paused)return;
   v.flash-=dt;
   if(!b.slow&&!b.clash){
    b.mp=Math.min(100,b.mp+dt*2);
    b.clock+=dt*(b.freeze>0?.36:1);
    b.freeze=Math.max(0,b.freeze-dt);
    if(b.clock>=foes[b.i][3]){
      v.msg=enemyAction(b);v.enemy=true;v.flash=.34;
      if(!finish()){note(48);save();}
    }
   }
 }
 menu();
}
