import {isNight,nightView} from './night.js?v=57';
import {createRescues,details,frost} from './rescues.js?v=50';
import {colors, icon, postcard, drawFeeling, drawStop} from './careArt.js?v=60';
import {drawPortrait} from './sprites.js?v=50';

const labels=['Сытость','Энергия','Тепло','Настроение'];
const defaults=[68,74,62,81];
const wishes=['Тут где-то пахнет выпечкой. Пойдём искать?','Я бы сейчас присела. Совсем на минуточку.','У меня даже помпон замёрз. Пойдём греться?','Мне бы сейчас кого-нибудь погладить. Желательно пушистого.'];
const menu={
  bun:['Булочка с корицей',[36,0,0,8],'Серединку я оставила напоследок. Она самая вкусная.'],
  orange:['Поделиться мандарином',[16,0,0,22],'Я поделила честно. Мне дольки, Льву шапочка из кожуры.'],
  coffee:['Выпить капучино',[0,28,18,0],'Кажется, теперь я могу обогнать трамвай!'],
  toast:['Съесть горячий тост',[42,0,18,0],'Весь шарф в крошках. Зато сыр тянулся до самого носа.'],
  cocoa:['Какао с зефирками',[10,0,36,12],'У Льва появились белые усы. Он пока не знает.'],
  pie:['Пирог с вишней',[44,8,0,0],'Для кого там остался последний кусочек? Правильно. Для меня.'],
  fire:['Погреть ладони',[0,12,52,0],'Наконец-то чувствую пальцы. Посидим ещё немного?'],
  marsh:['Поджарить зефир',[19,0,22,12],'Одна сторона золотистая. Вторую мы с тобой никому не покажем.'],
  cat:['Погладить кота',[0,0,0,40],'Мурчит как маленький трактор. Лев делает вид, что ему всё равно.'],
  bench:['Посидеть под пледом',[0,42,18,0],'Кот уснул на коленях. Видимо, мы здесь до весны.'],
  nap:['Вздремнуть у печки',[0,58,32,0],'Мне приснилось, что я уже дошла до маяка. А ты там с двумя стаканчиками кофе.'],
  soup:['Тарелка супа',[48,0,34,0],'Очень кстати. И хлеба дали с собой, пока я не съела его здесь.'],
  tea:['Чай с облепихой',[0,19,37,0],'Смотри, у нас в чашках маленькие оранжевые солнца.'],
  book:['Почитать у окна',[0,35,0,23],'Мне осталось дочитать одну главу. Ну, может быть, две.'],
  sea:['Послушать волны',[0,32,0,28],'Давай запомним, как здесь тихо. Даже снег слышно.'],
  thermos:['Открыть термос',[12,14,39,0],'Ты всё-таки взял чай! А я думала, зачем у тебя такой тяжёлый рюкзак.'],
};
const stops=[
  ['cart',78,188,32,0,'Утренние булочки','У смотровой','Из-под красного навеса тянет корицей. В бумажном пакете ещё тёплые булочки.','bun','orange','coffee','cocoa'],
  ['cat',379,300,18,3,'Кот у фонаря','За маленьким забором','На скамейке уже кто-то есть. Рыжий, полосатый и очень хорошо устроился.','cat','bench'],
  ['cafe',85,450,43,1,'Кофейня на углу','У станции 5','У окна осталось два места. Бариста помнит, что Льву нужна чашка поменьше.','coffee','toast','cocoa'],
  ['market',354,626,54,0,'Зимняя ярмарка','За кинотеатром','Вишнёвый пирог только вынули из печи. Снаружи на стекле тают снежинки.','pie','tea','orange'],
  ['fire',149,861,29,2,'Костёр в долине','Между порталом и дворцом','Поленья потрескивают. Лев на всякий случай сидит с наветренной стороны.','fire','marsh'],
  ['cart',83,1190,32,0,'Пекарня на колёсах','Напротив ГЭС-2','Пекарь уверяет, что булочка тоже может быть предметом искусства. До первого укуса.','bun','coffee','pie'],
  ['cat',372,1484,18,3,'Рыжий смотритель','Напротив катка','Знакомая морда. Похоже, он знает короткую дорогу от первого фонаря.','cat','bench'],
  ['tea',408,1546,53,1,'Чайная у путей','На полустанке','За окном стучат колёса. В старом расписании кто-то оставил закладку.','book','tea','pie'],
  ['inn',76,1820,53,2,'Дом с печкой','В еловой роще','Варежки уже сушатся, на плите булькает суп. За такой печкой можно проспать всю метель.','nap','soup','cocoa'],
  ['cart',399,2103,32,0,'Чай у трамвайного кольца','У станции 22','На прилавке дымятся стаканчики. На каждом от руки нарисован трамвай.','tea','pie','coffee'],
  ['fire',77,2355,29,2,'Костёр у елей','У станции 25','Кто-то оставил у огня пакет маршмеллоу и две длинные веточки.','fire','marsh'],
  ['cat',409,2636,18,3,'Кот на остановке','У станции 28','Он пропустил уже три трамвая. На следующем тоже не поедет.','cat','bench'],
  ['pier',222,2912,21,3,'Скамья у воды','Под маяком','Пока чай остывает, можно посчитать, сколько раз луч маяка коснётся воды.','sea','thermos','orange'],
].map(([kind,x,y,h,icon,name,area,description,...items])=>({kind,x,y,h,icon,name,area,description,items}));

export function createCare({state,player,sound,save,walk,available}){
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hud=document.getElementById('anya-care');
  const dialog=document.createElement('dialog');
  dialog.id='break-room';
  dialog.setAttribute('aria-labelledby','break-name');
  dialog.innerHTML=`<header><div><small></small><h2 id="break-name"></h2></div><button class="icon-close" aria-label="Закрыть">✕</button></header>
    <canvas class="view" width="288" height="100"></canvas>
    <div class="readings"></div><p role="status"></p><div class="options"></div><div class="directions"></div>`;
  document.body.append(dialog);
  const el=q=>dialog.querySelector(q);
  const picture=el('.view'), options=el('.options'), status=el('p'), readings=el('.readings');
  let lastFrame=performance.now(), frameMs=0;
  let active=null,raf,effect,previous='',v,boost=0,noticed=0;
  function reset(saved){
    v=defaults.map((d,i)=>Number.isFinite(saved?.[i])?Math.max(0,Math.min(100,saved[i])):d);
    state.needs=v;
    boost=0;previous='';noticed=0;
    refresh();
  }
  function glyph(i){
    const c=document.createElement('canvas');
    c.width=c.height=7;icon(c.getContext('2d'),i);c.setAttribute('aria-hidden','true');
    return c;
  }
  function meters(host){
    return labels.map((name,i)=>{
      const part=document.createElement(host===readings?'button':'span');
      part.className='reading';part.style.setProperty('--tone',colors[i]);
      part.append(glyph(i));
      part.insertAdjacentHTML('beforeend','<span>'+name+'</span><b></b><i><em></em></i>');
      host.append(part);
      return part;
    });
  }
  drawPortrait(hud.querySelector('canvas'),'anya');
  const small=meters(hud.querySelector('.mini')),big=meters(readings);
  const nightCard=document.createElement('canvas');
  nightCard.width=288;nightCard.height=94;nightCard.className='night-view';
  nightCard.setAttribute('aria-label','Аня на ночной набережной');
  picture.before(nightCard);
  nightView(nightCard.getContext('2d'));
  function updateBoost(){
    hud.style.setProperty('--time',Math.ceil(boost/200)+'%');
  }
  function refresh(){
    const values=v.map(Math.round), signature=values.join('/')+Boolean(boost);
    if(signature===previous)return;
    previous=signature;
    for(const group of [small,big]) group.forEach((part,i)=>{
      part.querySelector('b').textContent=values[i];
      part.querySelector('em').style.width=values[i]+'%';
      part.classList.toggle('low',values[i]<35);
      part.title=labels[i]+' '+values[i]+' / 100';
    });
    hud.classList.toggle('boosted',boost>0);updateBoost();
    hud.title='Как Аня? '+labels.map((n,i)=>n+' '+values[i]).join(' · ');
    hud.setAttribute('aria-label',hud.title+'. Места для отдыха');
  }
  const stories=createRescues({state,sound,save,refresh,available,hud,reduced});
  reset(state.needs);
  function adjust(changes){
    const gain=changes.map((n,i)=>{
      const before=Math.round(v[i]);
      v[i]=Math.max(0,Math.min(100,v[i]+n));
      return Math.round(v[i])-before;
    });
    refresh();
    return gain;
  }
  function benefits(gain) {
    return gain.map((n,i)=>n>0?'<span style="color:'+colors[i]+'">'+labels[i]+' +'+n+'</span>':'').join('');
  }
  function option(name,sub,fn){
    const b=document.createElement('button');
    b.innerHTML='<strong>'+name+'</strong><span>'+sub+'</span>';
    b.onclick=fn;options.append(b);
    return b;
  }
  function paint(now){
    if(!dialog.open || !active) return;
    postcard(picture.getContext('2d'),active,reduced?0:now*.055,effect,reduced?90:effect?(now-effect.start)*.055:0);
    raf=requestAnimationFrame(paint);
  }
  const tracker=document.createElement('div');
  tracker.id='walk-destination';
  tracker.hidden=true;
  document.getElementById('game-stage').append(tracker);
  function dismiss(){
    cancelAnimationFrame(raf);
    active=null;dialog.close();
    if(document.activeElement===hud)hud.blur();
  }
  el('.icon-close').onclick=dismiss;
  dialog.oncancel=e=>{e.preventDefault();dismiss();};
  dialog.onkeydown=e=>e.stopPropagation();
  dialog.onclick=e=>{if(e.target===dialog){
    const a=dialog.getBoundingClientRect();
    if(e.clientX<a.left||e.clientX>a.right||e.clientY<a.top||e.clientY>a.bottom)dismiss();
  }};
  function open(s){
    if(dialog.open)return;
    tracker.hidden=true;
    noticed=0;
    active=s;effect=null;
    options.replaceChildren();
    el('small').textContent=s?s.area:(isNight()?'Ночная Москва':'Зимняя прогулка');
    el('h2').textContent=s?s.name:'Как Аня?';
    nightCard.hidden=!!s;
    picture.hidden=!s;
    big.forEach(part=>{
      part.disabled=!!s;
      part.removeAttribute('aria-pressed');
      part.onclick=null;
    });
    const foot=el('.directions');foot.replaceChildren();
    if(s){
      status.textContent=s.description;
      function list(){
        options.replaceChildren();
        for(const id of s.items){
          const [name,changes,line]=menu[id];
          const gains=changes.map((n,i)=>Math.min(n,100-Math.round(v[i])));
          const speed=id==='coffee';
          const description=benefits(gains)+(speed?'<span>Быстрый шаг · 20 с</span>':'');
          const b=option(name,description||'Уже в самый раз',()=>{
            if(speed)boost=20000;
            const gained=adjust(changes);
            save();
            effect={id,stat:changes.indexOf(Math.max(...changes)),start:performance.now()};
            status.textContent='Аня · '+line;
            if(state.music!==false)sound.playChime();
            list();
            const info=el('.receipt');
            info.innerHTML=benefits(gained)+(speed?'<span>Быстрый шаг · 20 с</span>':'');
          });
          b.disabled=!description && !['cat','sea','book','bench','nap','fire'].includes(id);
        }
      }
      list();
      foot.innerHTML='<div class="receipt"></div><button class="btn-primary">Дальше по тропе</button>';
      foot.querySelector('button').onclick=dismiss;
    }else{
      const low=v.indexOf(Math.min(...v));
      status.textContent=stories.radiant?'Счастливая Аня · У меня сегодня даже шаги танцуют!':'Аня · '+(v[low]<50?wishes[low]:'Мне хорошо! А куда пойдём дальше?');
      const distance=s=>Math.hypot(s.x-player.x,s.y-player.y);
      const places=stops.filter(s=>state.climbedFence||s.y<274).sort((a,b)=>distance(a)-distance(b));
      let selection=-1;
      function list(){
        options.replaceChildren();
        options.scrollTop=0;
        big.forEach((part,i)=>part.setAttribute('aria-pressed',String(i===selection)));
        for(const stop of places){
          if(selection>=0&&!stop.items.some(id=>menu[id][1][selection]>0)) continue;
          const types=labels.filter((_,i)=>stop.items.some(id=>menu[id][1][i]>0));
          const b=option(stop.name,stop.area+' · '+types.join(', ').toLowerCase(),()=>{
            dismiss();walk(stop);
          });
          b.prepend(glyph(stop.icon));
        }
      }
      big.forEach((part,i)=>part.onclick=()=>{
        selection=selection===i?-1:i;
        list();
      });
      list();
      foot.textContent='Нажми на показатель, чтобы отфильтровать места. Выбери одно, и Аня дойдёт сама.'+(state.climbedFence?'':' За забором ещё девять мест.');
    }
    dialog.showModal();dialog.scrollTop=0;options.scrollTop=0;
    if(s)paint(performance.now());
  }
  hud.onclick=()=>{if(available())open(null);};
  return {
    stories,
    get paused(){return dialog.open||stories.paused;},
    get speed(){return (boost>0?1.5:stories.radiant?1.3:1)*(Math.round(v[0])<=15 ? 0.8 : 1);},
    get cold(){return !reduced&&v[2]<35;},
    get happy(){return !reduced&&v[3]>90;},
    get radiant(){return !reduced&&stories.radiant;},
    get frozen(){return Math.round(v[2])<=30;},
    border(c,w,h,t){if(Math.round(v[2])<=15)frost(c,w,h,reduced?0:t);},
    reset(){reset();stories.reset();},open,
    reward(){adjust([0,-6,0,12]);},
    joy(){adjust([0,0,0,9]);},
    atHome(){adjust([0,45,35,20]);},
    show(visible){
      const now=performance.now();
      frameMs=Math.min(100,now-lastFrame);lastFrame=now;
      stories.update(frameMs);
      if(hud.hidden===visible)hud.hidden=!visible;
      const target=player.pendingAction?.stop;
      if(visible && target && available()){
        const steps=Math.ceil(Math.hypot(target.x-player.x,target.y+10-player.y)/9);
        tracker.hidden=false;
        const text=target.name+' · '+steps+' '+(steps%10===1 && steps%100!==11?'шаг':steps%10>=2 && steps%10<=4 && !(steps%100>=12 && steps%100<=14)?'шага':'шагов');
        if(text!==tracker.textContent)tracker.textContent=text;
      }else if(!tracker.hidden)tracker.hidden=true;
    },
    step(distance,y){
      if(!distance)return;
      if(boost){boost=Math.max(0,boost-frameMs);updateBoost();}
      const prev=v.map(Math.round);
      const cold=(y<690 ? -.016 : -.009)*(state.ural16?.unlocked ? .5 : 1);
      adjust([-.011,-.008,cold,-.005].map(n=>n*distance));
      if(prev.some((n,i)=>n>=35 && Math.round(v[i])<35))noticed=185;
    },
    find(x,y){return stops.find(s=>Math.abs(x-s.x)<(s.h>40?30:23)&&y>=s.y-s.h-19&&y<=s.y+9);},
    near(){return stops.find(s=>Math.hypot(s.x-player.x,s.y-player.y)<27);},
    draw(c,cam,h,t,frozen=false){
      for(const s of stops) if(s.y>cam-12&&s.y-s.h-22<cam+h)drawStop(c,s,reduced?0:t,frozen);
    },
    feeling(c,t){
      const time=reduced?28:t;
      if(!stories.radiant)drawFeeling(c,player,v,time,boost);
      details(c,player,v,time,stories.radiant,stories.resting);
    },
    thought(){
      if(stories.remark)return stories.remark;
      if(noticed>0){noticed--;return wishes[v.indexOf(Math.min(...v))];}
      return '';
    },
  };
}
