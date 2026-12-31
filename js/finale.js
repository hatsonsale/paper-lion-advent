import {drawPaperLionSprite,drawAnyaSprite} from './sprites.js?v=57';
import {winterNikita} from './detourArt.js?v=66';
import {picture} from './tvArt.js?v=100';
import {mornings,loadArt,stops,scenes,letter,credits,keepsakes,fresh} from './december.js?v=103';
import {river,lateShop,kit,ink,cream,gold,red,fir,lantern,snow,clamp,ease,actors,walks,street,playground,tram,sky,frameArt} from './lastCity.js?v=103';
import {courtyard,arrival,viewOutside,gallery,carStarts,ticket} from './lastRide.js?v=103';
import {forest,globeScene,roomEnd,objects,arrange,postcard} from './lastGlobe.js?v=103';
import {eveningSound} from './lastSound.js?v=103';
import {openTV} from './tv.js?v=103';
import {openFeast} from './feast.js?v=103';
import {livingRoom} from './tvArt.js?v=100';
import {pine} from './pressArt.js?v=99';
import {corgi} from './silvaArt.js?v=62';

const radios=['Тихое пианино','Зимний джаз','Сумерки','Только колёса'];
const pad=i=>String(i).padStart(2,'0');
export function lastStop(c,t,done){
 const {at,box,line,text,glow,oval,star}=kit(c);
 at(242,3525,1,()=>{
  for(const u of [-31,28])box(ink,u,-44,3,44);
  box(ink,-30,-44,61,23);box(snow,-35,-48,71,5);
  text('31 • '+(done?'ЯНВАРЬ':'ТРАМВАЙ'),0,-31,7,cream,'monospace');
  if(done){
   for(const [u,k] of [[48,1],[63,.68]])at(u,2,k,()=>{
    oval(ink,0,-9,6,11);oval(cream,1,-7,4,7);box(gold,3,-14,6,2);box(snow,2,-17,2,2);
   });
   glow('#ffe4a886',54,-26,20);star(gold,53,-28,5);
  }
  glow('#ffcf5683',0,-26,20);tram(c,0,0,.135,t,true);
 });
}
function item(parent,tag,value,cls=''){
 const e=document.createElement(tag);e.className=cls;e.textContent=value;parent.append(e);return e;
}
export function openFinale({state,save,finish,leave,sound}){
 const s=state.december31??=fresh(),art=loadArt(),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const dlg=item(document.body,'dialog','');dlg.id='last31';dlg.setAttribute('aria-label','Последний трамвай декабря');
 dlg.innerHTML=`<article><header><b>31</b><span></span><time></time><button class="audio"></button><button class="exit" aria-label="Сохранить и выйти на карту">×</button></header>
 <main><canvas width="800" height="450" tabindex="0"></canvas><div class="paper" hidden></div></main>
 <section><small></small><h2></h2><p aria-live="polite"></p><div class="tools"></div><nav></nav><footer></footer>
 <output hidden role="alert">Прогресс не записан. Проверь место в браузере или другие вкладки игры.</output></section></article>`;
 const el=q=>dlg.querySelector(q),canvas=el('canvas'),c=canvas.getContext('2d'),paper=el('.paper'),tools=el('.tools'),nav=el('nav'),foot=el('footer');
 const music=eveningSound(sound),held=new Set();
 let mode='',age=0,time=0,dead=false,paused=false,frame=0,last=performance.now(),drag=null,view={},muted=!sound.userWantsMusic;
 function hush(){clearTimeout(sound.resumeTimer);sound.stopMusic(true);if(!muted)music.start();}
 function audioLabel(){el('.audio').textContent=muted?'Звук выкл.':'Звук вкл.';el('.audio').setAttribute('aria-pressed',String(!muted));}
 function keep(){el('output').hidden=save()!==false;}
 function say(title,desc){
  el('h2').textContent=title;el('p').textContent=desc;canvas.setAttribute('aria-label',title+'. '+desc);
 }
 function page(id,clock,chapter,title,line,handler){
  mode=id;age=0;dlg.classList.remove('enlarge');drag=null;held.clear();view=handler;dlg.dataset.stage=id;
  el('header span').textContent=chapter;el('time').textContent=clock;
  el('small').textContent=['phone','morning','after','salute','credits'].includes(id)?'1 января 2027':'31 декабря 2026';
  for(const e of [paper,tools,nav,foot])e.replaceChildren();
  canvas.hidden=false;paper.hidden=true;dlg.scrollTop=0;el('section').scrollTop=0;
  say(title,line);canvas.focus({preventScroll:true});
  music.set(s.radio,['car','stop','ticket','glassDraw','drawing'].includes(id),id==='stop'&&s.stop===1);
  if(s.done&&id!=='after'&&id!=='phone'&&id!=='drawing')aux('К снежному шару',()=>go('after'));
  keep();
 }
 function button(label,fn,primary=false,where=nav){
  const b=item(where,'button',label,primary?'prime':'');b.type='button';b.onclick=()=>fn();return b;
 }
 function main(label,fn){return button(label,fn,true);}
 function aux(label,fn){return button(label,fn,false,foot);}
 function input(label,value,n,set){
  const field=item(tools,'input','');field.placeholder=label;field.value=value;field.maxLength=n;
  field.setAttribute('aria-label',label);field.oninput=()=>{set(field.value);keep();};return field;
 }
 function go(scene){s.scene=scene;route[scene]();}
 function done(){if(!s.done){s.done=true;s.scene='after';finish();}go('after');}
 function exit(){
  if(dead)return;dead=true;cancelAnimationFrame(frame);music.stop();keep();dlg.close();dlg.remove();
  window.removeEventListener('pagehide',exit);window.removeEventListener('blur',release);
  document.removeEventListener('visibilitychange',visibility);
  if(sound.userWantsMusic)sound.startMusic();leave();
 }
 function hello(){
  const lines=[
   ['Бумажный лев','Ну вот и тридцать первое.'],
   ['Аня','А что сегодня делать?'],
   ['Никита','Я до этого места всё придумал. А теперь… может, просто погуляем? У нас ещё есть время.']
  ];
  const advance=()=>{if(s.line<2){s.line++;hello();}else go('walk');};
  page('hello','17:42','Последний день декабря',...lines[s.line],{
   draw:(c,t)=>{sky(c,t);const {box,sign,flakes,garland,at,star}=kit(c);
    box('#cfdcef',0,330,800,120);for(let i=0;i<6;i++)pine(c,33+i*153,365,2+i%3*.77);
    garland(0,40,803,t,68,31);
    box(ink,540,135,12,240);sign('31  •  ДЕКАБРЬ',574,129,216,fir);
    actors(c,409,376,t,{k:4.7,nx:302,dog:511});flakes(t);},down:advance
  });
  main(['Тридцать первое?','Посмотреть на Никиту','Пойдём'][s.line],advance);
 }
 const routeNames=['До кофейни','К сугробу','Во двор','На площадку','На развилку','За гаражи','На остановку'];
 const times=['18:15','18:31','18:46','19:08','19:26','19:39','19:58'];
 function walk(){
  const i=s.walk;let dist=595,auto=false,completed=false;
  function arrive(){
   if(completed)return;completed=true;
   go(['coffee','snowball','windows','swings','fork','industry','platform'][i]);
  }
  function march(){auto=true;canvas.focus({preventScroll:true});}
  page('walk',times[i],'Вечерняя прогулка',walks[i],i===0?'Иди вправо стрелками, нажми на улицу или позволь Ане идти самой.':[
   '', 'У Сильвы на этот двор свои планы.','За окнами уже накрывают на стол.','Из двора доносится тихий скрип качелей.','Дальше Никита впервые уверенно идёт в правильную сторону.','На снегу две пары следов и цепочка лап.','Слышишь? Где-то звенит трамвай.'
  ][i],{
   draw:(c,t)=>street(c,t,i,dist,auto||held.size>0,{}),
   tick:dt=>{
    const d=+(held.has('ArrowRight')||held.has('KeyD'))- +(held.has('ArrowLeft')||held.has('KeyA'));
    if(d)auto=false;
    dist=clamp(dist-(auto?1:d)*dt*157,0,595);if(dist<=1)arrive();
   },
   down:march
  });
  main(routeNames[i],march);aux('Уже на месте',arrive);
 }
 function ahead(){s.walk++;go('walk');}
 function coffee(){
  page('coffee','18:15','На углу','Бариста','Вы последние в этом году. Я уже всё помыл, но для вас ещё раз включу. Вам как обычно?',{draw:(c,t)=>street(c,t,0,0,false,{})});
  for(const name of ['Два кофе','Кофе и декаф','Два какао'])button(name,()=>{s.drink=name;go('cups');},name==='Два кофе');
 }
 function cups(){
  page('cups','18:20','Кофейня',s.drink,'На одной крышечке бариста нарисовал льва. На второй — гуся. Почему гуся, он и сам не знает.',{
   draw:(c,t)=>{
    street(c,t,0,0,false,{});
    const {box,oval,at,text,line,poly}=kit(c);box('#15102698',0,0,800,450);
    for(const i of [-1,1])at(400+i*125,249,1,()=>{
     c.rotate(.1*i);poly(red,-74,-95,74,-95,58,98,-58,98);box(cream,-80,-110,160,20);box('#e0b888',-66,-35,132,90);
     if(i===1){oval(cream,0,22,32,14);line(cream,-17,20,-21,-14,12);oval(cream,-16,-15,11);oval(ink,-13,-18,2);poly(gold,-8,-14,6,-11,-8,-8);}
     else at(0,28,5,()=>drawPaperLionSprite(c,0,0,t*44));
     for(let j=0;j<4;j++)oval('#fff0dd70',-38+j*27+8*Math.sin(j+t*2),-117-(t*19+j*8)%54,6,12);
    });
   }
  });main('Выйти на улицу',ahead);
  button('Посидеть у воды',()=>go('river'));
 }
 function bench(){
  const crumbs=[];
  function feed(x=575,y=316){
   crumbs.push({x:clamp(x,423,732),y:clamp(y,262,407),t:reduced?0:time});
   if(crumbs.length>12)crumbs.shift();
   if(crumbs.length===1)say('Аня','Смотри, вот эта прямо как наше облако. Или всё-таки зайчик?');
   else say('Никита','Если ещё посидеть, у нас тут будет целый митинг уток.');
  }
  page('river','18:23','Набережная','Никита','А можно пять минут просто посидеть? Вон даже утки никуда не торопятся.',{
   draw:(c,t)=>river(c,t,crumbs,s.tales.sparks),down:feed,back:cups});
  main('Покормить уток',feed);button('Пойдём дальше',ahead);
 }
 function kiosk(){
  function light(){
   s.tales.sparks=true;music.chime(4);keep();say('Аня','Продавец дал нам третий бенгальский огонь бесплатно. Лев попросил держать его подальше.');
  }
  page('kiosk','19:47','Круглосуточный','До закрытия — целый год','У кассы мандарины, одинокий шоколадный заяц и последняя пачка бенгальских огней.',{
   draw:(c,t)=>lateShop(c,t,s),down:light,back:industry});
  main('Зажечь огни',light);button('На звонок трамвая',ahead);
 }
 function snowball(){
  let throws=0,balls=[];
  function fire(x,y){
   const u=535+95*Math.sin(age*1.9);
   if(x==null){x=u;y=284;}
   balls.push({x,y,at:age});throws++;music.chime(throws);
   say('Снежки',Math.abs(x-u)<60&&Math.abs(y-290)<91?'Никита: я вообще-то в этом пальто домой ехать собирался!':'Лев: не в меня! Я бумажный!');
  }
  page('snowball','18:31','Белый двор','Два уха из сугроба','Сильва нырнула в снег. Никита успел слепить снежок. Нажми на него, чтобы бросить в ответ.',{
   draw:(c,t)=>{
    sky(c,t);const {box,oval,poly,at,flakes}=kit(c);box('#b0c5e1',0,266,800,184);
    const u=535+95*Math.sin(age*1.9);
    at(u,330,3.8,()=>winterNikita(c,0,0,Math.floor(t*8)%4,-1));at(128,389,3.6,()=>drawAnyaSprite(c,0,0,0,1));
    if(throws) corgi(c,320,359,t*54,1,'happy',2.4);
    for(let i=0;i<3;i++)oval(snow,241+i*80,385,94,46);
    if(!throws)for(let i of [-1,1])poly(ink,315+i*7,344,315+i*27,302+7*Math.cos(t*7),315+i*27,344);
    for(const b of balls){
     const n=clamp((age-b.at)*2.1);
     if(n<1)oval(cream,148+(b.x-148)*n,339+(b.y-339)*n-385*n*(1-n),11);
     else for(let j=0;j<14;j++){const v=(age-b.at-.47)*81;oval(snow,b.x+Math.sin(j)*v,b.y+Math.cos(j)*v+v*v/43,3);}
    }
    const p=(age*.57)%1;oval(snow,u*(1-p)+124*p,282+63*p-306*p*(1-p),9);
    balls=balls.filter(b=>age-b.at<1.6);flakes(t);
   },down:fire,key:k=>{if(k==='Space')fire();}
  });main('Бросить снежок',fire);button('Отряхнуть Сильву и идти',ahead);aux('Рисовать на снегу',()=>fog(true));
 }
 function windows(){
  let i=-1;
  function see(j){
   if(j<0||j>7)return;i=j;age=0;
   if(!s.windows.includes(j))s.windows.push(j);
   say(...scenes[i]);music.chime(i);keep();
  }
  page('windows','18:46','Чужие окна','Аня','Мне всегда интересно, что там у людей происходит. Давай постоим тут чуть-чуть. Нажми на любое окно.',{
   draw:(c,t)=>courtyard(c,t,i,reduced?1:age),
   down:(x,y)=>{if(i>=0){i=-1;say('За окнами','Можно заглянуть ещё в одно окно.');return;}if(y<368)see(Math.floor(x/200)+(y>193?4:0));}
  });
  main('Заглянуть в окно',()=>see((i+1)%8));button('Дальше во двор',ahead);
 }
 function swings(){
  let a=.08,v=0;
  function push(){v+=v<0?-1.35:1.35;}
  page('swings','19:08','Качели','Можно просто посидеть','Нажми на качели или раскачивайся стрелками. Сильва пока побегает.',{
   draw:(c,t)=>playground(c,t,a),tick:dt=>{
    const old=v;v+=(-5.4*Math.sin(a)-.36*v)*dt;a=clamp(a+v*dt,-.98,.98);
    if(Math.abs(a)>=.98)v*=-.7;
    if(v*old<0&&Math.abs(a)>.32)music.chime(1);
   },down:push,key:k=>{if(['Space','ArrowRight','ArrowLeft'].includes(k))push();}
  });music.set(3,false);
  main('Раскачаться',push);button('Пойдём?',ahead);
 }
 function fork(){
  const words=[['Аня','Подожди. А там что, за гаражами?'],['Никита','Ань, там промзона. Набережная направо. Я даже проверил.'],['Аня','Я знаю. Ну пойдём посмотрим.']];
  let i=0;
  page('fork','19:26','Мы точно туда идём?',...words[0],{draw:(c,t)=>street(c,t,4,0,false,{})});
  const b=main('Обойти указатель',()=>{if(++i===3)return ahead();say(...words[i]);b.textContent=i===2?'Свернуть не туда':'А что там?';});
 }
 function industry(){
  page('industry','19:39','За гаражами','Никита','Ещё пять минут назад я собирался показать тебе красивый вид на реку. А теперь мне самому интересно.',{draw:(c,t)=>street(c,t,5,0,false,{})});
  main('Идти на звонок',ahead);button('Заглянуть в магазин',()=>go('kiosk'));
 }
 function platform(){
  page('platform','19:58','Остановка по требованию','Маршрут №31','На проводах те самые бумажные звёзды. Никита: вот. А ты мне никогда не веришь.',{draw:(c,t)=>street(c,t,6,0,false,{})});
  main('Дождаться трамвая',()=>go('board'));
 }
 function board(){
  music.bell();
  page('board','20:04','Декабрь — Январь','Кондуктор','Вам до какой?\nНикита: а до какой можно?\nКондуктор: сегодня хоть до конца.',{draw:(c,t)=>arrival(c,t,reduced?1:ease(age/3.2))});
  main('Два билета, пожалуйста',()=>go('ticket'));
 }
 function ticketPage(){
  const punch=()=>{
   if(!s.punch){s.punch=true;music.chime(2);ticketPage();}
   else go('car');
  };
  page('ticket','20:06','Счастливый билет',s.punch?'Обе половины дают шесть':'Нажми на звезду на билете',s.punch?'Лев: счастливый. На обороте можно оставить желание. Оно сохранится только в этом браузере.':'Лев: я сам проверю. У меня как раз шесть пальцев. Кажется.',{draw:(c,t)=>ticket(c,t,s),down:()=>{if(!s.punch)punch();}});
  if(s.punch)input('Желание на следующий год',s.wish,170,v=>s.wish=v);
  main(s.punch?'Найти наши места':'Прокомпостировать',punch);
 }
 function drawing(i,backTo){
  if(!s.read.includes(i))s.read.push(i);
  page('drawing','07:45','Окошко '+(i+1)+' / 31',mornings[i][0],mornings[i][1],{
   key:k=>{if(k==='ArrowRight')drawing((i+1)%31,backTo);else if(k==='ArrowLeft')drawing((i+30)%31,backTo);else if(k==='Space')backTo();},
   back:backTo
  });
  paper.hidden=false;canvas.hidden=true;paper.tabIndex=-1;paper.focus({preventScroll:true});
  const im=art[i];im.alt=mornings[i][0];paper.append(im);
  im.onclick=null;
  im.onpointerdown=e=>{if(e.isPrimary&&e.button===0){e.preventDefault();dlg.classList.toggle('enlarge');paper.focus({preventScroll:true});}};
  const tabs=item(tools,'div','','dates');
  mornings.forEach(([title],j)=>{
   const b=button(pad(j+1),()=>drawing(j,backTo),false,tabs);b.title=title;
   if(i===j)b.setAttribute('aria-current','true');
   else if(s.read.includes(j))b.classList.add('seen');
  });
  button('←',()=>drawing((i+30)%31,backTo)).setAttribute('aria-label','Предыдущий рисунок');
  main('Вернуться',backTo);
  button('→',()=>drawing((i+1)%31,backTo)).setAttribute('aria-label','Следующий рисунок');
 }
 function fog(onSnow=false){
  const paths=onSnow?(s.snowArt??=[]):s.strokes,back=onSnow?snowball:car;
  let current=null;
  const layer=document.createElement('canvas');layer.width=800;layer.height=450;
  const mask=layer.getContext('2d');
  function stroke(a,b){
   mask.lineWidth=28;mask.lineCap='round';mask.beginPath();mask.moveTo(...a);mask.lineTo(...b);mask.stroke();
  }
  function build(){
   mask.globalCompositeOperation='source-over';mask.fillStyle=onSnow?'#e4f0ff':'#bad9eced';mask.fillRect(0,0,800,450);
   for(let j=0;j<320;j++){mask.fillStyle='#eef9fe76';mask.fillRect(j*115.23%800,j*73.42%450,2,2+j%5);}
   mask.globalCompositeOperation='destination-out';
   for(const path of paths)for(let i=1;i<path.length;i++)stroke(path[i-1],path[i]);
  }
  function paint(c,t){
   viewOutside(c,t,s.stop,t*29,state);
   c.drawImage(layer,0,0);const {box}=kit(c);
   for(let i=0;i<4;i++){const u=i%2?789:0,v=i<2?0:438;box(ink,u,0,11,450);box('#81503b',0,v,800,12);}
  }
  build();
  page('glassDraw',onSnow?'18:36':stops[s.stop]?.[1]||'22:40',onSnow?'Свежий снег':'Запотевшее стекло','Нарисуй что-нибудь',onSnow?'Рисуй пальцем или мышкой. Вечером это место снова засыплет снегом.':'Рисуй мышкой или пальцем прямо на стекле. За линиями будет видно город.',{
   draw:paint,back,down:(x,y)=>{
    if(paths.length>=80){paths.shift();build();}
    current=[[x,y],[x+.1,y]];paths.push(current);stroke(...current);
   },move:(x,y)=>{
    if(!current||current.length>300)return;const last=current.at(-1);
    if(Math.hypot(last[0]-x,last[1]-y)<5)return;
    const v=[Math.round(x),Math.round(y)];stroke(last,v);current.push(v);
   },up:()=>{current=null;keep();}
  });
  main(onSnow?'К Сильве':'Вернуться в вагон',back);button('Скачать рисунок',()=>download(canvas,onSnow?'На-снегу.png':'Окно-трамвая.png'));
  aux('Шаг назад',()=>{paths.pop();build();keep();});aux(onSnow?'Свежий снег':'Запотеть снова',()=>{paths.length=0;build();keep();});
 }
 function car(){
  const g={car:s.car,x:s.x,dir:1,motion:0,walk:false},n=s.stop;
  function shift(delta){
   s.car=(s.car+3+delta)%3;s.x=delta>0?81:719;music.bell();car();
  }
  function inspect(i){
   const count=s.car===2?11:10;
   s.x=g.x;drawing(carStarts[s.car]+clamp(i,0,count-1),car);
  }
  function step(){
   s.x=g.x;if(n>=7)go('terminus');else go('stop');
  }
  function talk(){
   const lines=[
    'Кондуктор: помните, в начале месяца вы ещё не знали, куда вас везут? Так вот, я тоже.',
    'Девушка с книгой: вы мне эту книжку в редакции посоветовали. Я уже второй круг еду.',
    'Пассажир с мандаринами: берите два. Да нет, два килограмма.',
    'Знакомый из бара: не видели, случайно, мой второй ботинок?',
    'Бабушка: мы эти звёзды всей семьёй складывали. Теперь даже кот умеет.',
    'Художница: а можно я дорисую, пока едем? Мне только свет в окнах остался.',
    'Никита: если что, я твой самый первый телезритель.',
    'Лев: слышишь, как тихо? Остались только мы.'
   ];
   say('Разговор в вагоне',lines[n]);
  }
  page('car',n?stops[n-1][1]:'20:10','Трамвай №31  /  Вагон '+(s.car+1),'Смотри, это твои рисунки',n===7?'Сиденья опустели. Снаружи уже только лес.':'Нажми на любую рамку. Стрелками можно пройти по трём вагонам. Когда захочешь, выгляни в окно.',{
   draw:(c,t)=>gallery(c,t,s,art,g),
   tick:dt=>{
    const d=+(held.has('ArrowRight')||held.has('KeyD'))- +(held.has('ArrowLeft')||held.has('KeyA'));
    if(!reduced)g.motion+=dt*71;g.walk=!!d;
    if(d){g.dir=d;g.x+=d*221*dt;if(g.x>765||g.x<35)shift(d);}
   },down:(x,y)=>{
    if(y<138)inspect(Math.floor(x/800*(s.car===2?11:10)));
    else if(x<40||x>760)shift(x<40?-1:1);
    else if(y<249)step();else if(y<339)talk();else g.x=clamp(x,37,763);
   },key:k=>{if(k==='Space'||k==='Enter')step();}
  });
  const row=item(tools,'div','','seats');
  button('‹ Вагон',()=>shift(-1),false,row);
  button('Все 31 рисунок',()=>inspect(0),false,row);
  button('Вагон ›',()=>shift(1),false,row);
  main(n===7?'Выйти на конечной':'За окном · '+stops[n][0],step);
  button('Поговорить',talk);
  aux('Стекло',()=>fog(false));aux('Билет',ticketPage);
  const radio=aux('Радио · '+radios[s.radio],()=>{s.radio=(s.radio+1)%4;music.set(s.radio,true);radio.textContent='Радио · '+radios[s.radio];keep();});
 }
 function outside(){
  const [title,clock,who,line]=stops[s.stop];music.bell();
  page('stop',clock,'За окном  /  '+(s.stop+1)+' из 7',title,(who?who+' · ':'')+line,{
   draw:(c,t)=>{
    viewOutside(c,t,s.stop,reduced?-1:age*15,state);
    const {box,sign,at,line}=kit(c);
    if(s.stop===6&&state.tv29?.final){
     const tape=state.tv29.final;
     at(266,153,.34,()=>{c.beginPath();c.rect(0,0,800,450);c.clip();picture(c,t,tape.look,{talk:true},tape.edit);});
    }
    box(ink,0,0,800,23);box('#6f423b',0,386,800,64);box(ink,0,380,800,8);
    for(const x of [0,774])box('#683a3a',x,0,26,450);
    line('#ffffff2c',38,286,154,32,28);sign('31    '+title.toUpperCase(),400,397,321,ink,gold);
   },back:car
  });
  main('Едем дальше',()=>{s.stop++;s.car=Math.min(2,Math.floor(s.stop/3));s.x=157;go('car');});
  button('Посмотреть рисунок',()=>drawing([0,9,20,17,24,26,30][s.stop],outside));
 }
 function terminus(){
  music.bell();
  page('terminus','23:11','Конечная','Кондуктор','Приехали.\nАня: а как обратно?\nКондуктор: а вам обратно и не надо.',{
   draw:(c,t)=>{
    viewOutside(c,t,7,0,state);tram(c,447-(reduced?0:Math.pow(Math.max(0,age-1),2)*38),314,.95,t,false);
    actors(c,298,388,t);lantern(c,655,357,1.51,t);
   }
  });main('К огонькам',()=>go('forest'));
 }
 function path(){
  let travel=s.mem*82,auto=false;
  function collect(){
   if(s.mem>=10){go('lake');return;}
   const name=keepsakes[s.mem++];music.chime(s.mem);keep();
   if(s.mem===10){say('Все огоньки с нами','За елями кончился лес. На льду стоит маленький стол.');b.textContent='Выйти к озеру';return;}
   b.textContent='Подобрать · '+keepsakes[s.mem];say(name,['На крышке кто-то нарисовал гуся.','Игла тихонько щёлкает.','Один бар всё-таки дождался свой бокал.','Закладка на тридцать первой странице.','У билета теперь есть оборотная сторона.','Лев: это, кажется, мой автопортрет.','Внутри всё ещё немного дождя.','До Нижнего без остановок.','Пахнет так, будто пора домой.'][s.mem-1]);
  }
  page('forest','23:18','Лес бумажных звёзд','Путеводные пингвины','Удерживай стрелку вправо или касайся огоньков. Всё, что найдётся, поедет с нами домой.',{
   draw:(c,t)=>forest(c,t,s.mem,travel),down:collect,key:k=>{if(k==='Space'||k==='Enter')collect();},
   tick:dt=>{
    const target=s.mem*82;
    if(travel<target)travel=Math.min(target,travel+dt*128);
    else if(auto||held.has('ArrowRight')||held.has('KeyD'))collect();
   }
  });
  const b=main(s.mem===10?'Выйти к озеру':'Подобрать · '+keepsakes[s.mem],collect);
  button('Идти за пингвинами',()=>{auto=true;});
 }
 function lake(){
  page('lake','23:34','Посреди озера','Лиса и Гусь','Никита: я лиса, ты гусь.\nАня: а ведь мы тогда шли в Нескучный.\nНа столе — пустой шар и записка «Чтобы не потерялось».',{
   draw:(c,t)=>{
    forest(c,t,10,0,true);
    const {at,glow}=kit(c);
    if(!reduced&&age>3.2&&age<9.3){
     const a=Math.min(ease((age-3.2)/1.2),ease((9.3-age)/1.25));
     c.save();c.globalAlpha=a;glow('#ffb95d9f',107,116,112);
     at(105,116,.55+.45*a,()=>{c.rotate(-.08);frameArt(c,art[30],-77,-77,154);});c.restore();
    }
   },down:()=>drawing(30,lake)
  });
  main('Взять снежный шар',()=>go('globe'));button('Открыть последнее окошко',()=>drawing(30,lake));
 }
 function download(source,name){
  source.toBlob(blob=>{
   if(!blob||dead)return;
   const url=URL.createObjectURL(blob),a=document.createElement('a');
   a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),20000);
  },'image/png');
 }
 function globe(){
  const g=s.globe;
  if(!g.pieces.length)g.pieces=arrange();
  let selected=-1,shake=0;
  function place(x,y){
   const p=g.pieces.find(v=>v.id===selected);if(!p)return;
   const margin=p.id===4?71:p.id<7?52:29;
   const r=185-margin,u=x-400,v=y-199-(p.id===5?51:p.id<7?34:17);
   const k=Math.min(1,r/Math.max(.1,Math.hypot(u,v)));
   p.x=Math.round(400+u*k);p.y=Math.round(clamp(199+v*k+(p.id===5?51:p.id<7?34:17),p.id===5?119:96,338));
  }
  function choose(id){
   selected=id;[...labels.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(j===selected)));
  }
  function saveCard(){download(postcard(g),'Наш декабрь 2026.png');}
  page('globe','23:36','Декабрь под стеклом','Собери свой город','Перетащи фигурки или выбери название и коснись места. Снег, свет и подпись тоже можно менять.',{
   draw:(c,t)=>globeScene(c,t,g,selected,shake),tick:dt=>{shake=Math.max(0,shake-dt*.42);},
   down:(x,y)=>{
    if(Math.hypot(x-400,y-199)>200){shake=1;return;}
    const hit=[...g.pieces].sort((a,b)=>b.y-a.y).find(p=>Math.hypot(x-p.x,y-p.y+20)<(p.id<7?32:22));
    if(hit)choose(hit.id);else place(x,y);
   },move:place,up:keep,key:k=>{
    const p=g.pieces.find(a=>a.id===selected);
    if(k==='Space'){shake=1;return;}
    if(p){place(p.x+(k==='ArrowRight'?6:k==='ArrowLeft'?-6:0),p.y+(k==='ArrowDown'?6:k==='ArrowUp'?-6:0));keep();}
   }
  });
  const labels=item(tools,'div','','pieces');objects.forEach((v,j)=>button(v,()=>choose(j),false,labels));
  const options=item(tools,'div','','seats');
  for(const [key,values] of [['sky',['Сумерки','Сияние','Рассвет']],['snow',['Без снега','Снежок','Метель']],['lights',['Окна спят','Окна горят']]]){
   const b=button(values[g[key]],()=>{g[key]=(g[key]+1)%values.length;b.textContent=values[g[key]];keep();},false,options);
  }
  input('Подпись на основании',g.title,27,v=>g.title=v);
  main('Готово. Что внутри?',()=>go('reveal'));
  button('Встряхнуть',()=>{shake=1;music.chime(2);});aux('Открытка ↓',saveCard);aux('Расставить заново',()=>{g.pieces=arrange();keep();});
 }
 function reveal(){
  let phase=0;
  const lines=[
   ['Первое декабря','В 07:45 ты прислала мне первую картинку. Я ещё спросил, не я ли это справа.'],
   ['08:47 · Никита','«Я буду сохранять».'],
   ['Прошёл месяц','Каждое утро. В семь сорок пять.'],
   ['я сохранил.','все тридцать одно окошко.']
  ];
  function turn(){
   if(++phase>=lines.length){go('home');return;}
   say(...lines[phase]);age=0;music.chime(phase);
   b.textContent=['Дальше','Перелистнуть декабрь','31 декабря','Отойти на шаг'][phase];
  }
  page('reveal','23:41','07:45',...lines[0],{draw:(c,t)=>{
   if(phase<2){
    const {box,grad,text,star}=kit(c);box(grad(0,450,ink,'#393155'),0,0,800,450);
    for(let i=0;i<50;i++)star(gold,i*59%800,i*79%450,1.9+Math.sin(t+i));
    frameArt(c,art[0],237,34,326);text(phase?'Я буду сохранять.':'01  /  12    ·    07:45',400,407,27,cream);
   }else if(phase===2){
    const {box,grad,text}=kit(c);box(grad(0,450,ink,'#542d40'),0,0,800,450);
    const n=reduced?30:Math.min(30,Math.floor(age*3.1));
    for(let j=0;j<=n;j++){
     const x=400+((j%8)-3.5)*93+(j>23?46:0),y=50+Math.floor(j/8)*95;
     frameArt(c,art[j],x-37,y-37,74);
    }
    text(pad(n+1)+' декабря',400,417,20,cream);
   }else globeScene(c,t,s.globe,-1,0,art,reduced?6:age);
  }});
  const b=main('Дальше',turn);
 }
 function home(){
  page('home','23:48','Домой','Знакомый подоконник','За стеклом остались рельсы, озеро и целый город. На подоконнике, рядом с шаром, лежит конверт. А на кухне кто-то опять открыл холодильник.',{
   draw:(c,t)=>roomEnd(c,t,s,state,reduced?6:age),down:()=>go('letter')
  });
  main('Вскрыть конверт',()=>go('letter'));
  button('Открытка ↓',()=>download(postcard(s.globe),'Наш декабрь 2026.png'));
 }
 function envelope(){
  page('letter','23:52','Из конверта','Тебе, Ань','', {back:home});
  paper.hidden=false;canvas.hidden=true;paper.tabIndex=-1;paper.focus({preventScroll:true});
  const pageText=item(paper,'div','','letterText');
  for(const para of letter)item(pageText,'p',para);
  if(s.wish)item(tools,'div','На обороте билета · '+s.wish,'wish');
  main('Пойти к столу',()=>go('table'));
 }
 function external(which){
  paused=true;music.stop();held.clear();
  const back=proceed=>{
   if(dead)return;paused=false;last=performance.now();hush();
   if(proceed)go(which==='dinner'?'air':'credits');
   else route[s.scene]();
  };
  const wasPlaying=sound.userWantsMusic;
  sound.userWantsMusic=!muted;
  const leaveScene=proceed=>{sound.userWantsMusic=wasPlaying;back(proceed);};
  if(which==='dinner')openFeast({state,save,sound,dinner:true,finish:()=>{},leave:leaveScene});
  else openTV({state,save,sound,broadcast:true,finish:()=>{},leave:leaveScene});
 }
 function table(){
  page('table','23:58','Дома','За столом',state.feast30?.done?'Лев дежурит у салата. Всё стоит ровно там, где ты вчера оставила.':'Кто-то чистит мандарины, кто-то ищет пульт. Лев попросил оставить ему место между Аней и Сильвой.',{draw:(c,t)=>roomEnd(c,t,s,state,6)});
  main(state.feast30?.done?'Сесть за наш стол':'Включить телевизор',()=>state.feast30?.done?external('dinner'):go('air'));
 }
 function air(){
  if(state.tv29?.final){
   page('air','23:59','Бумажный лев ТВ','Время твоего обращения','Лев: мы готовы. Даже Сильва.',{draw:(c,t)=>livingRoom(c,t,'intro')});
   main('Включить эфир',()=>external('broadcast'));aux('Перейти к титрам',()=>go('credits'));
   return;
  }
  page('air','23:59','За минуту до полуночи','Никита','Ань, я очень рад, что ты тогда позвала меня гулять.',{draw:(c,t)=>livingRoom(c,t,'intro')});
  main('Встретить Новый год',()=>go('salute'));
 }
 function salute(){
  let bell=-1;
  page('salute','00:00','1 января 2027','С Новым годом, Аня!','На двенадцатом ударе Лев тихонько загадал своё желание.',{
   draw:(c,t)=>livingRoom(c,t,'fireworks'),tick:()=>{const j=Math.floor(age/.76);if(j<12&&j!==bell){bell=j;music.bell();}}
  });main('Дальше',()=>go('credits'));
 }
 function roll(){
  const total=credits.length*2.7;
  page('credits','00:01','Титры','Декабрь, который мы придумали друг другу.','У этой истории есть ещё одно утро.',{
   draw:(c,t)=>{
    const {box,grad,text,star,flakes}=kit(c),n=clamp(Math.floor(age/2.7),0,credits.length-1);
    const j=[20,0,26,29,30,25,28,16,8,24,27][n];
    box(grad(0,450,ink,'#33355b'),0,0,800,450);
    for(let k=0;k<69;k++)star(gold,k*67%800,k*41%450,1+Math.cos(t+k));
    frameArt(c,art[j],63,99,252);
    const y=age*36;
    for(let k=0;k<credits.length;k++){
     const v=199+k*97.2-y+47;
     if(v<17||v>422)continue;
     c.save();c.globalAlpha=clamp(1-Math.abs(216-v)/224,.08,1);
     text(credits[k][0],548,v,18,gold);text(credits[k][1],548,v+31,23,cream);c.restore();
    }
    if(age>total){box('#141631',0,0,800,450);flakes(t,43);text('декабрь, который мы придумали друг другу.',400,230,30,cream);}
   },tick:()=>{if(age>total+4)go('morning');}
  });
  main('Первое января →',()=>go('morning'));
 }
 function morning(){
  page('morning','07:45','Первое января','Тихо','Впервые за месяц можно было не ставить будильник. За окном уже светло. Сильва спит. Телефон коротко вибрирует.',{draw:(c,t)=>roomEnd(c,t,s,state,6,true),down:()=>go('phone')});
  main('Взять телефон',()=>go('phone'));
 }
 function phone(){
  let shown=false;
  page('phone','07:45','Первое января','Никита','доброе утро',{
   draw:(c,t)=>{
    roomEnd(c,t,s,state,6,true);const {box,text,oval}=kit(c);
    box('#120e25a1',0,0,800,450);box(ink,223,45,354,361);box('#c5d9bb',232,55,336,340);
    box(fir,232,55,336,73);text('Никита',400,89,24,cream);text('07:45',400,115,15,gold);
    box(cream,254,156,217,55);text('доброе утро',362,191,24,ink);
    if(shown){box(cream,254,231,283,55);text('гулять пойдёшь?',394,266,25,ink);}
    else for(let j=0;j<3;j++)oval(fir,274+j*17,248+3*Math.sin(t*5+j),5);
   },
   tick:()=>{if(!shown&&age>=2.65){shown=true;say('Никита','доброе утро\nгулять пойдёшь?');music.chime(2);main('пойдём',done);}}
  });
 }
 function after(){
  page('after','07:45','Первое января','Следующий трамвай — по договорённости.','Шар остался на подоконнике. Заглядывай, когда захочется ещё немного погулять.',{
   draw:(c,t)=>roomEnd(c,t,s,state,6,true),down:()=>go('globe')
  });
  main('В декабрьский город',exit);button('Мой снежный шар',()=>go('globe'));
  button('Все 31 рисунок',()=>drawing(0,after));
  aux('Открытка ↓',()=>download(postcard(s.globe),'Наш декабрь 2026.png'));
  aux('Письмо',()=>go('letter'));aux('Трамвай',()=>{s.stop=0;s.car=0;s.x=144;go('car');});
  aux('С начала',()=>{Object.assign(s,{walk:0,car:0,line:0,stop:0,x:105,mem:0});go('hello');});
 }
 const route={hello,walk,coffee,cups,river:bench,kiosk,snowball,windows,swings,fork,industry,platform,board,ticket:ticketPage,car,stop:outside,terminus,forest:path,lake,globe,reveal,home,letter:envelope,table,air,salute,credits:roll,morning,phone,after};
 function release(){held.clear();drag=null;view.up?.();}
 function visibility(){if(document.hidden){release();music.stop();keep();}else if(!muted&&!paused)music.start();}
 function coords(e){const a=canvas.getBoundingClientRect();return [(e.clientX-a.left)*800/a.width,(e.clientY-a.top)*450/a.height];}
 canvas.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0||paused)return;
  drag=e.pointerId;canvas.setPointerCapture(drag);canvas.focus({preventScroll:true});view.down?.(...coords(e));
 };
 canvas.onpointermove=e=>{if(drag===e.pointerId)view.move?.(...coords(e));};
 canvas.onpointerup=canvas.onlostpointercapture=canvas.onpointercancel=e=>{if(drag===e.pointerId)release();};
 dlg.onkeydown=e=>{
  e.stopPropagation();
  if(e.code==='Escape'){e.preventDefault();if(dlg.classList.contains('enlarge')){dlg.classList.remove('enlarge');return;}if(!e.repeat)(view.back||exit)();return;}
  if(e.target.matches('input,textarea,select')||e.metaKey||e.ctrlKey||e.altKey)return;
  if(e.target.closest('button')&&['Space','Enter'].includes(e.code))return;
  if(!['ArrowLeft','ArrowRight','KeyA','KeyD','Enter','Space'].includes(e.code))return;
  held.add(e.code);e.preventDefault();if(e.repeat)return;
  if(view.key)view.key(e.code);else if(['Space','Enter'].includes(e.code))nav.querySelector('.prime')?.click();
 };
 dlg.onkeyup=e=>held.delete(e.code);
 dlg.oncancel=e=>{e.preventDefault();if(dlg.classList.contains('enlarge'))dlg.classList.remove('enlarge');else (view.back||exit)();};
 el('.audio').onclick=()=>{muted=!muted;if(!muted)music.start();else music.stop();audioLabel();canvas.focus({preventScroll:true});};
 el('.exit').onclick=()=>{if(dlg.classList.contains('enlarge'))dlg.classList.remove('enlarge');else exit();};
 function render(now){
  if(dead)return;
  const dt=(document.hidden||paused)?0:clamp((now-last)/1000,0,.065);last=now;
  if(!paused&&!document.hidden){
   age+=dt;time+=dt;music.tick();view.tick?.(dt);
   if(!canvas.hidden&&view.draw){c.save();view.draw(c,reduced?0:time);c.restore();}
  }
  frame=requestAnimationFrame(render);
 }
 window.addEventListener('pagehide',exit);window.addEventListener('blur',release);
 document.addEventListener('visibilitychange',visibility);
 dlg.showModal();hush();audioLabel();(route[s.scene]||hello)();frame=requestAnimationFrame(render);
}
