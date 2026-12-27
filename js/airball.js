import {pen,ink,ivory,aqua,gold,pupil,flag,sparkle} from './magicArt.js?v=95';
import {houses,clamp} from './magicRules.js?v=95';
import {step,award} from './termRules.js?v=96';
import {brass,broomstick} from './castleArt.js?v=96';

const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const spawn=[[128,197],[245,119],[465,162],[384,250]];
export function kickoff(b,player){
 b.team=spawn.map(([x,y],j)=>({x,y,vx:0,vy:0,cd:0,dir:j<2?1:-1}));
 b.owner=player;b.ball={...b.team[player],shot:0};b.inv=.85;b.goalDelay=0;b.target=null;b.boost=0;b.start=b.age;
}
export function gameState(match,kit,training){
 const b={match,kit,training,age:0,ours:0,theirs:0,pause:false,evade:0,goal:183,log:'Мяч у Ани',until:2};
 kickoff(b,0);return b;
}
function event(b,str,n=1.35){b.log=str;b.until=b.age+n;}
function aim(p,x,y,s,dt){
 const dx=x-p.x,dy=y-p.y,d=Math.hypot(dx,dy),amount=Math.min(d*6,s);
 const ease=Math.min(1,dt*11);
 p.vx+=((d?dx/d*amount:0)-p.vx)*ease;p.vy+=((d?dy/d*amount:0)-p.vy)*ease;
 p.x=clamp(p.x+dt*p.vx,44,593);p.y=clamp(p.y+dt*p.vy,81,298);
 if(Math.abs(p.vx)>6)p.dir=Math.sign(p.vx);
}
function shoot(b,id,to=null){
 const p=b.team[id],own=id<2,goalX=own?593:47;
 const target=to==null?{x:goalX,y:p.y}:b.team[to];
 const d=dist(target,p)||1;
 b.ball={x:p.x,y:p.y,shot:to==null?1:2,to,from:id,vx:440*(target.x-p.x)/d,vy:440*(target.y-p.y)/d,age:0};
 b.owner=-1;
}
export function play(b,act){
 if(b.pause||b.goalDelay>0||b.done)return;
 const [a,partner]=b.team;
 if(act==='boost'){
   if(!b.boost){b.boost=b.kit===1?1.65:2.4;b.evade=b.kit===0?.81:.59;event(b,'Рывок!');}
   else event(b,'Ещё '+Math.ceil(b.boost)+' с до рывка');
 }else if(act==='pass'){
   if(b.owner===0){shoot(b,0,1);event(b,'Передача Лине');}
   else if(b.owner===1){shoot(b,1,0);event(b,'Обратный пас');}
   else event(b,'Сначала отбери мяч');
 }else if(b.owner>=2){
   if(dist(a,b.team[b.owner])<76&&a.cd<=0&&b.inv<=0){
     b.owner=0;b.inv=1.4;a.cd=1;event(b,'Перехват!');
   }else event(b,'Подлети ближе к мячу');
 }else if(b.owner>=0){
   const p=b.team[b.owner];
   if(p.x<296){event(b,'Перелети линию центра');return;}
   shoot(b,b.owner);event(b,'Бросок!');
 }
}
export function airStep(b,dt,dx,dy){
 if(b.pause||b.done)return;
 b.age+=dt;
 if(b.goalDelay>0){
   b.goalDelay-=dt;
   if(b.goalDelay<=0)kickoff(b,b.nextServe);return;
 }
 const [a,partner,forward,back]=b.team;
 for(const p of b.team)p.cd=Math.max(0,p.cd-dt);
 for(const k of ['inv','boost','evade'])b[k]=Math.max(0,b[k]-dt);
 b.goal=188+Math.sin(b.age*(b.match?.93:.71))*(b.match?60:43);
 if(dx||dy)b.target=null;
 const speed=165+(b.kit>=0?21:0);
 const target=b.target||{x:a.x+dx*90,y:a.y+dy*90};
 aim(a,target.x,target.y,speed*(b.evade?1.7:1),dt);
 const enemySpeed=(b.training||b.help?66:94+b.match*20),enemy=b.owner>=2;
 if(b.owner===1){
   aim(partner,485,b.goal,107,dt);
   if(partner.x>423&&Math.abs(partner.y-b.goal)<26)shoot(b,1);
 }else if(enemy){
   aim(partner,194,b.team[b.owner].y,83,dt);
 }else aim(partner,clamp(a.x+129,214,508),a.y<180?247:112,120,dt);
 if(b.owner>=2){
   const current=b.team[b.owner],support=b.owner===2?back:forward;
   aim(current,73,188+Math.sin(b.age*2)*28,enemySpeed,dt);aim(support,current.x+82,current.y>180?97:264,enemySpeed*.85,dt);
   if(dist(a,current)<28&&b.inv<=0&&a.cd<=0){b.owner=0;b.inv=1.3;a.cd=1.2;event(b,'Мяч у Ани');}
   else if(current.x<=132&&Math.abs(current.y-188)<38){shoot(b,b.owner);event(b,'Бросок соперника!');}
   else if(dist(a,current)<94&&b.inv<=0&&support.x<357&&current.cd<=0){
     current.cd=3;shoot(b,b.owner,b.owner===2?3:2);event(b,'Соперники пасуют');
   }
 }else{
   const mark=b.owner===1?partner:a;
   aim(forward,mark.x+15,mark.y,enemySpeed,dt);
   const defend=b.match?b.goal+Math.sin(b.age*2.35)*64:164+Math.sin(b.age*2)*94;
   aim(back,502,defend,enemySpeed*.74,dt);
   if(b.owner>=0&&!b.evade&&b.inv<=0){
    for(const j of [2,3])if(dist(b.team[j],mark)<(b.training?18:24)&&b.team[j].cd<=0){
      b.owner=j;b.team[j].cd=2;b.inv=.7;event(b,'Мяч у соперника!');break;
    }
   }
 }
 const ball=b.ball;
 if(b.owner>=0){ball.x=b.team[b.owner].x;ball.y=b.team[b.owner].y;return;}
 ball.age+=dt;
 if(ball.shot===2){
   const receiver=b.team[ball.to],d=dist(receiver,ball);
   if(d<15||ball.age>1.3){b.owner=ball.to;b.inv=.8;return;}
   ball.vx=(receiver.x-ball.x)/d*408;ball.vy=(receiver.y-ball.y)/d*408;
 }
 ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;
 const ours=ball.from<2;
 const defenders=ours?[2,3]:[0,1];
 for(const j of defenders){
   if(ball.age>.1&&dist(b.team[j],ball)<(j===0?23:14)){
    b.owner=j;b.inv=.65;event(b,'Перехват на лету!');return;
   }
 }
 if(ball.shot===1&&((ours?ball.x>=593:ball.x<=47)||ball.age>1.8)){
   const hit=Math.abs(ball.y-(ours?b.goal:188))<=(ours&&b.help?74:48);
   if(hit){if(ours)b.ours++;else b.theirs++;}
   b.nextServe=ours?2:0;b.goalDelay=1.3;
   event(b,hit?ours?'ГОЛ! Трибуны гремят!':'Гол соперников':'Мимо кольца',1.3);
   if(b.ours===3||b.theirs===3)b.done=true;
 }
}
function stadium(c,t,b,f){
 const {box,oval,ring,star,text,line,poly,grad,glow,at}=pen(c);
 const left=houses[f.house],other=(f.house+1+b.match)%4,right=houses[other];
 box(grad(0,360,'#161937','#50416f','#b25b62'),0,0,640,360);
 for(let j=0;j<4;j++)flag(c,93+j*155,20,j,.64);
 for(let k=0;k<110;k++){
   const y=68+Math.sin(7*k+t*4)*6;
   box(k%2?left.light:right.light,k*6,y,4,10);oval(ivory,k*6+2,y,2);
 }
 box('#231b36',0,77,640,11);
 box(grad(87,245,'#254953','#17414a','#16243d'),0,87,640,235);
 for(let n=0;n<11;n++)box('#b0fbd50a',n*60,87,30,233);
 ring('#d2fff94d',320,192,285,101,2);ring('#d2fff94d',320,192,64,59,2);
 line('#d2fff94d',320,78,320,314,2);
 for(const [x,y,tone] of [[47,188,left.light],[593,b.goal,right.light]]){
  line(brass,x,y+44,x,312,6);glow(tone+'77',x,y,62);ring(tone,x,y,18,48,5);ring(ivory,x,y,14,44);
 }
 if(b.target){ring('#ffe49eaa',b.target.x,b.target.y,12);star(gold,b.target.x,b.target.y,6);}
 if(b.owner>=0&&b.owner<2){
  const u=b.team[b.owner];line(Math.abs(u.y-b.goal)<44?aqua:'#ffb86b88',u.x,u.y,584,u.y,1);
 }
 b.team.forEach((v,j)=>{
   const x=v.x,y=v.y,col=j<2?left:right;
   if(!j&&b.evade)sparkle(c,t,x-65,y-10,74,32,14,aqua);
   broomstick(c,x,y+11,j===0?b.kit:-1,.58);pupil(c,x,y+8,j%4,v.dir,j<2?f.house:other,t,1.3);
   if(j===0)poly(gold,x-7,y-35,x+7,y-35,x,y-27);
   if(j===1)text('Лина',x,y-31,12,ivory);
   if(j===0&&b.target)line('#fce9ae3a',x,y,b.target.x,b.target.y);
   if(b.owner===j){ring(col.light,x,y,33,26,2);if(b.inv>0)ring('#ffffff77',x,y,36,29);}
   if(b.kit>=0&&j===0)sparkle(c,t,x-54,y,36,23,8,ivory);
 });
 if(b.owner===0){
   const hero=b.team[0],good=hero.x>=296&&Math.abs(hero.y-b.goal)<43;
   if(good){glow('#7cfdca99',593,b.goal,51);star(aqua,566,b.goal,9);}
 }
 const x=b.owner<0?b.ball.x:b.team[b.owner].x+17,y=b.owner<0?b.ball.y:b.team[b.owner].y-7;
 glow('#ffd354c9',x,y,26);oval(gold,x,y,9);star(ivory,x,y,6);
 box(ink,0,0,640,37);text(left.name,110,24,17,left.trim);text(right.name,530,24,17,right.trim);text(b.ours+'   :   '+b.theirs,320,26,23,gold);
 box(ink,0,317,640,43);text(b.until>b.age?b.log:(b.owner>1?'К мячу! Отбери у соперника':b.owner===1?'Мяч у Лины · откройся для паса':b.team[0].x<296?'За центральную линию →':Math.abs(b.goal-b.team[0].y)<43?'Бросай!':b.goal<b.team[0].y?'Выше ↑':'Ниже ↓'),211,344,16,ivory);
 text(b.boost?'Рывок · '+Math.ceil(b.boost)+' с':'Рывок готов',522,344,15,aqua);
 if(b.done)sparkle(c,t,35,60,547,230,90,b.ours===3?gold:ivory);
 if(b.pause){box('#09091aaf',0,0,640,360);text('Перерыв',320,186,32,gold);}
}
export function sport(api){
 const {f,r,screen,button,extra,note,room,score,save,shop}=api;
 let b,drag=false;
 function menu(){
  b=gameState(Math.min(1,r.match),r.broom,false);
  screen('stadium','Две дуги · '+r.match+' / 2','Два на два, до трёх голов. Аня отмечена стрелкой. Лети за центр и бросай на уровне правого кольца. Можно пасовать Лине — она тоже умеет забивать.',{draw:(c,t)=>stadium(c,t,b,f)});
  if(r.air)button('Продолжить матч',()=>start(r.air),true);
  button(r.match===0?'Полуфинал':r.match===1?'Финал':'Товарищеский матч',()=>start(gameState(Math.min(1,r.match),r.broom,false)),!r.air);
  button('Тренировка',()=>start(gameState(0,r.broom,true)));
  if(r.assist&&r.match<2)button('Матч с подсказками',()=>start({...gameState(r.match,r.broom,false),help:true}));
  extra('Купить метлу',shop);extra('К трибунам',room);
 }
 function start(value){
  b=value;drag=false;b.pause=false;r.air=b;
  screen('match',b.training?'Тренировка':b.match?'Финал':'Полуфинал','Указывай цель касанием или веди пальцем. Стрелки — полёт, пробел — удар или отбор, A — пас, D — рывок.',{
   draw:(c,t)=>stadium(c,t,b,f),tick,down:aimHere,move:(x,y)=>{if(drag)aimHere(x,y);},up:()=>{drag=false;},key,blur:()=>{if(!b.pause)pause();}
  });
  button('Удар / отбор',()=>play(b,'take'),true);button('Пас',()=>play(b,'pass'));button('Рывок',()=>play(b,'boost'));
  extra('Перерыв',pause);
  const pace=extra('Медленнее',()=>{b.slow=!b.slow;pace.setAttribute('aria-pressed',String(b.slow));});
  pace.setAttribute('aria-pressed',String(!!b.slow));extra('К матчам',menu);
 }
 function aimHere(x,y){drag=true;b.target={x:clamp(x,50,584),y:clamp(y,89,292)};}
 function pause(){b.pause=!b.pause;api.foot.firstChild.textContent=b.pause?'Продолжить':'Перерыв';}
 function key(code){if(code==='Space')play(b,'take');if(code==='KeyA')play(b,'pass');if(code==='KeyD')play(b,'boost');if(code==='KeyP')pause();}
 function tick(dt,held){
  const old=b.ours+b.theirs;
  const x=Number(held.has('ArrowRight'))-Number(held.has('ArrowLeft')),y=Number(held.has('ArrowDown'))-Number(held.has('ArrowUp'));
  if(b.slow)dt*=.62;
  const n=Math.ceil(dt*100);
  for(let i=0;i<n;i++)airStep(b,dt/n,x,y);
  if(old!==b.ours+b.theirs){note(b.nextServe===2?81:50);save();}
  if(!b.done)return;
  delete r.air;
  if(b.ours!==3&&!b.training)r.assist=true;
  const victory=b.ours===3;
  let gift='';
  if(victory&&!b.training){
   step(r);r.match=Math.max(r.match,b.match+1);gift=award(r,'game'+b.match,'Две дуги · '+(b.match+1),18,9);
  }
  screen('matchEnd',victory?'Победа!':'До следующего матча',b.training?'Это была тренировка. В Кубок идут полуфинал и финал.':victory?'Лина: всё, теперь мы точно слетались. '+gift:'Лина: попробуй отдать пас, когда защитник полетит на тебя.',{draw:(c,t)=>stadium(c,t,b,f)});
  button('К матчам',menu,true);extra('К трибунам',room);extra('Кубок',score);
 }
 menu();
}
