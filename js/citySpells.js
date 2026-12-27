import {pen,ink,ivory,aqua,gold,mist,sparkle,pupil,owl} from './magicArt.js?v=95';
import {clamp} from './magicRules.js?v=96';
import {corgi} from './silvaArt.js?v=62';
import {sign} from './skySign.js?v=96';
import {newTerm,award} from './termRules.js?v=96';
import {broomstick} from './castleArt.js?v=96';

const portals=[
 [6,246,423,'Кинобудка','Кто-то подписал плёнку «Все фильмы, которые Никита посмотрит потом». Катушка едва помещается в комнате.'],
 [19,302,1856,'Мастерская','На полу ещё лежит обрезок цветной бумаги. Лев узнаёт троюродного брата.'],
 [27,95,3206,'Оконная почта','На стене почтовый ящик для писем самому себе. Внутри конверт «Открыть, когда забудешь, что умеешь колдовать».']
];
export function citySpells({state,player,lion,days,available,save,toast,stage,sound,teleport,canGo,resetKeys}){
 const trigger=document.createElement('button');trigger.type='button';trigger.id='cityWand';trigger.textContent='✦ Палочка';trigger.hidden=true;
 trigger.title='Магия в городе · клавиша M';stage.append(trigger);
 const dlg=document.createElement('dialog');dlg.id='cityBook';
 dlg.innerHTML='<header><b>Городские чары</b><button aria-label="Закрыть">×</button></header><p></p><nav></nav>';
 document.body.append(dlg);
 const nav=dlg.querySelector('nav'),hint=dlg.querySelector('p'),exit=()=>{dlg.close();resetKeys();trigger.blur();};
 let aim=null,castAt=0,target=null,clock=0;
 const hero=()=>state.school27;
 const data=()=>{
   const f=hero();if(!f?.done)return null;
   f.term??=newTerm();
   return f.term.city??={beacons:[],portals:[],fly:false,patron:false,ice:false,secret:false};
 };
 const flick=(x,y)=>{castAt=clock;target=[x,y];if(sound.userWantsMusic)sound.playChime();};
 function btn(text,fn){
   const b=document.createElement('button');b.type='button';b.textContent=text;b.onclick=fn;nav.append(b);
 }
 function warp(d){
   if(!canGo(d))return;
   exit();teleport(d);flick(player.x,player.y);save();
 }
 function list(){
   nav.replaceChildren();hint.textContent='Перенестись к открытому фонарю';
   for(const d of days.filter(canGo))btn(d.day+' · '+d.locationName,()=>warp(d));
   btn('Назад',menu);
 }
 function menu(){
  const m=data();if(!m)return;
  nav.replaceChildren();hint.textContent='Взмахни палочкой и укажи место на улице. Вся магия остаётся в этом браузере.';
  const flip=(k,v)=>{m[k]=!m[k];exit();save();flick(player.x,player.y);toast('✦ '+v,m[k]?'Чары действуют':'Чары сняты');};
  btn(m.fly?'Приземлиться':'Взлететь на метле',()=>flip('fly','Метла'));
  btn(m.patron?'Отпустить Патронуса':'Позвать Патронуса',()=>flip('patron','Сильва'));
  btn('Телепортация',list);
  for(const [k,name] of [['glow','Люмос · гирлянда'],['snow','Оживить снеговика'],['crowd','Левиоса · прохожие']]){
   btn(name,()=>{exit();aim=k;toast('Укажи цель',k==='crowd'?'Коснись места рядом с прохожим':'Коснись снега в любом месте');});
  }
  btn(m.ice?'Разморозить фонтан':'Заморозить фонтан',()=>{
    if(Math.abs(player.y-3160)>110&&canGo(days[26]))teleport(days[26]);
    flip('ice','Фонтан у школы');
  });
  btn(m.secret?'Спрятать двери':'Показать тайные двери',()=>{
    m.secret=!m.secret;exit();save();
    toast('Скрытые проходы',m.secret?'Ищи светящиеся арки возле №6, №19 и №27. Нажми на арку.':'Двери исчезли.');
  });
  if(hero().term.starsign)btn(m.sky?'Скрыть созвездие':'Моё созвездие',()=>flip('sky',hero().term.starsign.name));
  btn('Снять чары с улицы',()=>{Object.assign(m,{beacons:[],ice:false,patron:false,fly:false,sky:false,secret:false});exit();save();});
 }
 function toggle(){
  if(aim){aim=null;return;}
  if(dlg.open){exit();return;}
  if(!available()||!hero()?.done)return;
  resetKeys();menu();dlg.showModal();
 }
 trigger.onclick=toggle;dlg.querySelector('header button').onclick=exit;
 dlg.onkeydown=e=>{e.stopPropagation();if(e.code==='Escape'){e.preventDefault();exit();}};
 dlg.oncancel=e=>{e.preventDefault();exit();};
 function click(x,y){
  const m=data();if(!m||!available())return false;
  if(aim){
   m.beacons.push({k:aim,x:Math.round(clamp(x,20,460)),y:Math.round(y)});
   if(m.beacons.length>16)m.beacons.shift();
   if(aim==='crowd')toast('Левиоса','Прохожие невесомы рядом с кольцом. В новом взмахе можно выбрать другое место.');
   aim=null;flick(x,y);save();return true;
  }
  if(m.secret){
   const i=portals.findIndex(([,u,v])=>Math.abs(u-x)<20&&Math.abs(v-y-15)<27);
   if(i>=0){
    const [day,u,v,title,line]=portals[i];if(!canGo(days[day-1]))return false;
    const gain=award(hero().term,'city'+i,title,5,4);
    if(!m.portals.includes(i))m.portals.push(i);
    save();resetKeys();hint.textContent=line+' '+gain;nav.replaceChildren();btn('Выйти из тайника',exit);dlg.showModal();return true;
   }
  }
  return false;
 }
 function sync(){
  const enabled=!!hero()?.done&&available();
  trigger.hidden=!enabled||dlg.open;
  if(!enabled)aim=null;
  const text=aim?'× Отмена':'✦ Палочка';
  if(trigger.textContent!==text)trigger.textContent=text;
 }
 function draw(c,t,cam,height){
   const m=data();if(!m)return;
   const r=hero().term;
   clock=t;
   const {box,glow,star,line,oval,ring,text,poly}=pen(c);
   if(r.starsign){
     if(cam<100)sign(c,r.starsign.points,48,13,375,70,t,true);
     if(m.sky){
       box('#131733db',110,cam+8,260,82);sign(c,r.starsign.points,126,cam+13,223,56,t,true);
       text(r.starsign.name,240,cam+82,9,gold);
     }
   }
   for(const q of m.beacons){
    const {x,y,k}=q;if(y<cam-40||y>cam+height+80)continue;
    if(k==='glow'){
     for(let j=0;j<16;j++){
      const u=x-55+j*7,v=y-24+17*Math.sin(j/15*Math.PI);
      if(j<15)line(ink,u,v,u+7,y-24+17*Math.sin((j+1)/15*Math.PI));
      glow(j%2?'#ff8b76cc':'#ffe6a9bf',u,v,7+2*Math.cos(t*2+j));star(j%2?ivory:gold,u,v,3);
     }
    }else if(k==='snow'){
     const a=y-Math.abs(Math.sin(t*4))*6;
     oval('#243b5990',x,y,13,3);oval(mist,x,a-9,11);oval(ivory,x,a-23,9);
     box(ink,x-10,a-32,21,3);box(ink,x-6,a-38,13,7);box('#c8344a',x-9,a-17,19,4);
     for(const d of [-1,1]){oval(ink,x+4*d,a-25,1.3);line('#754528',x+9*d,a-12,x+16*d,a-16+7*Math.sin(t*4+d),2);}
     poly('#e0793a',x,a-22,x+9,a-19,x,a-20);
    }else{ring('#74eaffcc',x,y,46,15,2);sparkle(c,t,x-37,y-51,74,51,13,ivory);}
   }
   if(Math.abs(cam+height/2-3160)<height/2+74){
    const x=86,y=3146;
    oval('#3d5177',x,y,38,12);oval(m.ice?mist:'#29a9ce',x,y-3,36,9);box('#314373',x-4,y-22,8,19);oval(ink,x,y-22,17,5);
    for(let i=0;i<38;i++)for(const a of [-1,1]){
     const v=i/37;
     const u=x+a*(6+v*22),h=y-25-24*Math.sin(v*Math.PI)+v*19;
     if(m.ice)oval('#9cdeff',u,h,3);
     else if((i+Math.floor(t*22))%8<3)oval(ivory,u,h,1.4);
    }
    if(m.ice)for(let j=0;j<9;j++)star(ivory,x-22+5*j,y-9-29*Math.abs(Math.sin(j)),4);
   }
   if(m.secret)for(const [d,x,y] of portals){
     if(!canGo(days[d-1]))continue;
     glow('#7d65fccc',x,y-20,41);oval(gold,x,y-29,15);box(gold,x-15,y-29,30,31);oval(ink,x,y-29,13);box(ink,x-13,y-29,26,29);star(ivory,x,y-21,8);
     sparkle(c,t,x-16,y-55,32,55,9,aqua);
   }
   if(m.patron){
    const x=player.x-player.dir*30,y=player.y-21+Math.sin(t*3)*4;
    glow('#9cf6ffee',x,y-8,26);c.save();c.globalAlpha=.78;corgi(c,x,y,t*44,player.dir,player.walkFrame?'run':'sit',.84);c.restore();
    sparkle(c,t,x-20,y-25,40,25,11,aqua);
   }
   if(r.owl>=0){
    c.save();
    if(r.owl===1)c.filter='grayscale(90%) brightness(1.45)';
    if(r.owl===2)c.filter='brightness(.63) hue-rotate(70deg)';
    owl(c,player.x+21,player.y-33+Math.cos(t*2.7)*3,.58,t,true);c.restore();
   }
   if(r.items.includes(5))sparkle(c,t,player.x-16,player.y-22,30,30,11,gold);
   if(r.trophy&&Math.abs(player.y-3160)<245){
     for(let i=0;i<6;i++)star(gold,357+20*i,3096-17*Math.sin(i*Math.PI/5)+2*Math.cos(t*3+i),6);
   }
   if(target&&t-castAt<.8){line(ivory,player.x+7,player.y-13,...target,2);glow('#ffe8aabb',...target,45);star(aqua,...target,13);}
 }
 function flight(c,t){
   const m=data();if(!m?.fly)return false;
   const {oval}=pen(c);
   oval('#3028466f',player.x,player.y,20,4);
   const v=player.y-24+Math.sin(t*3)*3;
   c.save();c.translate(player.x,v);c.scale(player.dir,1);broomstick(c,0,0,hero().term.broom,.39);c.restore();
   pupil(c,player.x,v-2,0,player.dir,hero().house,t,1,hero().wand);
   sparkle(c,t,player.x-player.dir*19-9,v-9,19,18,8,gold);return true;
 }
 return {sync,draw,flight,click,toggle,get open(){return dlg.open;},get aiming(){return !!aim;},
  get flying(){return !!data()?.fly;},get fields(){return data()?.beacons.filter(a=>a.k==='crowd')||[];}};
}
