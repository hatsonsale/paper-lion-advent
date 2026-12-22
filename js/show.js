import {spots,paint} from './showArt.js?v=74';
import {clamp} from './detourArt.js?v=66';
const wants=['Чаю, пожалуйста. Только оставь место для лимона.','А принеси книжку. Такую красную, со звездой.','К чаю хочется круассан. И клубнику. И раз уж ты встал, печенье.'];
const menu=['Чай','Книга','Угощение'];
const acts=['Стендап Никиты','Фокус Сильвы','Хейтер читает отзывы','Танец Кузнецовой'];
const reviews=['кто вообще нанял этого человека','всё держится на собаке','в целом можно оставить','хорошо, но Сильве мало заплатили','буду вызывать ещё'];
const fresh=()=>({served:[],seen:[],order:null,carry:false,artist:null,stars:0,roundDone:false});
export function show({state,save,sound,finish,leave}){
  const s=state.show22??={...fresh(),intro:0,done:false};
  const dlg=document.createElement('dialog');dlg.id='show22';dlg.setAttribute('aria-label','Бенефис для Ани');
  dlg.innerHTML='<header><b>22 ДЕКАБРЯ</b><span></span><button class="audio"></button><button class="close" aria-label="На карту">✕</button></header><canvas width="540" height="304" tabindex="0" aria-label="Гостиная со сценой. Стрелки или касание для движения"></canvas><section><h2></h2><p aria-live="polite"></p><nav></nav><footer></footer></section>';
  document.body.append(dlg);
  const el=q=>dlg.querySelector(q),canvas=el('canvas'),c=canvas.getContext('2d'),nav=el('nav'),footer=el('footer');
  const held=new Set(),a={x:246,y:248,moving:false,dir:-1},reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const g={hero:a,mode:'',age:0,fill:0,food:[],pose:null,hat:null};
  let t=0,last=performance.now(),frame,target=null,muted=!sound.userWantsMusic,beat=0,next=0,pouring=false,combo=[],tour=0;
  clearTimeout(sound.resumeTimer);sound.stopMusic(true);sound.ensureContext();
  function note(n){if(!muted)sound.playPianoNote(440*2**((n-69)/12),.45,.05);}
  function audio(){el('.audio').textContent=muted?'Звук выкл.':'Звук вкл.';}
  function say(name,text){el('h2').textContent=name;el('p').textContent=text;}
  function stop(){held.clear();target=null;a.moving=false;}
  function page(id,title,text){
    stop();pouring=false;g.mode=id;g.age=0;dlg.dataset.stage=id;
    nav.replaceChildren();footer.replaceChildren();say(title,text);
    el('header span').textContent='Заказы '+s.served.length+'/3  ·  Номера '+s.seen.length+'/4';
    canvas.focus({preventScroll:true});dlg.scrollTop=0;save();
  }
  function btn(label,fn,primary=false,group=nav){
    const b=document.createElement('button');b.textContent=label;b.onclick=fn;if(primary)b.className='main';group.append(b);return b;
  }
  function intro(){
    const before=new Date().getHours()<15&&today();
    const lines=[
      ['Лев',before?'В три у Ани врач. До трёх у неё мы.':'Итак, у нас полный зал. Продан единственный билет.'],
      ['Аня','А можно, чтобы всё происходило вот здесь, передо мной?'],
      ['Никита','Конечно. Я сегодня официант, артист и человек, который будет мыть посуду.'],
      ['Лев','Ты играешь за Никиту. Принеси Ане три заказа и устрой по номеру после каждого. Я веду вечер.']
    ];
    page('intro',...lines[s.intro]);btn(s.intro===3?'Принять заказ':'Дальше',()=>{s.intro++;resume();},true);
  }
  function today(){const d=new Date();return d.getFullYear()===2026&&d.getMonth()===11&&d.getDate()===22;}
  function resume(){
    if(s.intro<4)return intro();
    if(s.roundDone)return end();
    if(s.artist!=null)return act();
    if(s.seen.length<s.served.length)return choose();
    if(s.order!=null)return floor();
    if(s.served.length===3)return rating();
    page('order','Аня, чего тебе хочется?',s.served.length?'Лев: антракт. Официант снова в вашем распоряжении.':'Выбери первый заказ. Никита уже надел бабочку.');
    menu.forEach((v,i)=>{if(!s.served.includes(i))btn(v,()=>{s.order=i;floor();});});
  }
  function floor(){
    g.goal=s.carry?3:s.order;
    page('floor',s.carry?'Отнеси заказ Ане':'Аня',s.carry?'Подойди к креслу с подносом. Пробел или касание, чтобы подать заказ.':wants[s.order]+' Подойди к подсвеченному месту или нажми на него.');
    btn(['К чайнику','К стеллажу','К столику','К Ане'][g.goal],()=>walk(g.goal),true);
    if(!s.carry)btn('Другой заказ',()=>{s.order=null;resume();});
  }
  function walk(i){
    const [,,,y]=spots[i];
    target={x:i===3?156:spots[i][1],y,i};
    if(i===3&&a.x<140&&a.y<200)target={x:170,y:173,i:-1,after:target};held.clear();canvas.focus({preventScroll:true});
  }
  function visit(i){
    if(i!==g.goal){
      const lines=['Чайник пока отдыхает.','Лев: осторожнее с верхней стопкой. Там есть несущая книга.','Сильва: я могу проверить качество.','Аня: ну как там мой заказ?','Лев: сначала обслуживание, потом искусство.'];
      say(spots[i][0],lines[i]+' Сейчас тебе сюда — '+spots[g.goal][0]+'.');return;
    }
    if(!s.carry)return prep();
    s.served.push(s.order);s.order=null;s.carry=false;note(76);choose();
  }
  function move(dt){
    const key=(a,b)=>Number(held.has(a)||held.has(b));
    let dx=key('ArrowRight','KeyD')-key('ArrowLeft','KeyA'),dy=key('ArrowDown','KeyS')-key('ArrowUp','KeyW');
    if(target){dx=target.x-a.x;dy=target.y-a.y;}
    const d=Math.hypot(dx,dy),delta=(s.carry?143:204)*dt;
    if(target&&d<=delta+1){
      const {x,y,i,after}=target;stop();Object.assign(a,{x,y});if(after)target=after;else if(i>=0)visit(i);return;
    }
    a.moving=d>0;
    if(d){a.x=clamp(a.x+dx/d*delta,26,516);a.y=clamp(a.y+dy/d*delta,161,290);if(dx)a.dir=Math.sign(dx);if(a.x<143&&a.y>175&&a.y<252){a.x=143;if(target&&target.x<143&&target.y>175&&target.y<252)target.x=143;}}
  }
  function prep(){
    page('prep',menu[s.order],wants[s.order]);g.fill=0;g.food=[];
    if(s.order===0){
      el('p').textContent='Останови чай между мятными линиями. Можно доливать по ложке без таймера.';
      const pour=btn('Наливать',()=>{
        if(!pouring){pouring=true;pour.textContent='Стоп';return;}
        pouring=false;pour.textContent='Долить';check();
      },true);
      function check(){
        if(g.fill>=.59&&g.fill<=.85)return ready();
        if(g.fill>.85){g.fill=0;pour.textContent='Наливать';say('Никита','Этот я выпью сам. Ещё раз?');}
        else say('Аня','Там пока места на два лимона. Долей ещё чуть-чуть.');
      }
      btn('По ложке',()=>{pouring=false;pour.textContent='Долить';g.fill+=.2;check();});
    }else if(s.order===1){
      ['Красная · луна','Зелёная · звезда','Синяя · луна','Красная · звезда'].forEach((v,i)=>btn(v,()=>book(i)));
    }else{
      ['Печенье','Круассан','Груша','Клубника'].forEach((v,i)=>btn(v,()=>{
        const n=[2,0,1,3][i];
        if(n!==[0,3,2][g.food.length]){say('Сильва','Лишнее я заберу. Продолжай с того же места.');note(48);return;}
        g.food.push(n);note(62+g.food.length*3);if(g.food.length===3)ready();
      }));
    }
    btn('Вернуться в комнату',floor,false,footer);
  }
  function book(i){
    if(i===3)ready();else say('Аня','У этой другая обложка. Нужна красная с золотой звездой.');
  }
  function ready(){a.dir=s.order===0?1:-1;s.carry=true;note(72);floor();}
  function choose(){
    page('choose','Кого позовём на сцену?',s.seen.length===3?'Лев: а вот и последний участник!':s.served.length>0?['Аня: идеально. Чай можно оставить. Официанта тоже.','Аня: спасибо! Читать буду после концерта.','Лев: три позиции на тарелке. Две я охраняю, третью Сильва уже охраняет.'][s.served.at(-1)]:'Лев: занавес!');
    acts.forEach((label,i)=>{if(!s.seen.includes(i))btn(label,()=>{s.artist=i;tour=0;act();});});
  }
  function act(){
    a.x=359;a.y=204;g.hat=null;g.pose=null;combo=[];
    const i=s.artist;page('act',acts[i],[
      'Никита: я тут решил научиться стендапу. С чего начать?',
      'Лев: я спрячу Сильву под одной из шляп. Стоп. Сильва, хвост тоже надо прятать! Найди её.',
      'Хейтер: я всё ещё против вашего канала. Просто мне дали прочесть один из моих комментариев. Выберите какой.',
      'Лев: повтори движение Кузнецовой три раза. Никуда не торопимся.'
    ][i]);
    if(i===0){
      btn('Про прогулки',()=>judge('Мы с Аней любим длинные прогулки. Аня об этом узнаёт примерно на восьмом километре.'));
      btn('Про гонки',()=>judge('Аня обогнала меня в Нижнем. Я подумал, что у меня заело клавишу. Оказалось, я нажимал тормоз.'));
      btn('Про сервис',()=>judge('Официант у нас работает за чаевые. Сегодня он заработал чай. Весь на себе.'));
    }else if(i===1){
      g.secret=Math.floor(Math.random()*3);
      for(let j=0;j<3;j++)btn('Шляпа '+(j+1),()=>hat(j));
    }else if(i===2){
      btn('Про книги',()=>judge('Из-за ваших обзоров мне пришлось купить ещё один стеллаж. Вы хотя бы понимаете, как тяжело его собирать?'));
      btn('Про подписку',()=>judge('Отписываюсь каждый вечер. Утром подписываюсь обратно. Нельзя ли уже сделать это автоматически?'));
      btn('Про картинки',()=>judge('Опять сохранил все картинки. У меня теперь в телефоне отдельный альбом. Очень неудобно.'));
    }else{
      g.pose=tour%2?2:0;
      ['← Влево','↑ Прыжок','Вправо →'].forEach((label,j)=>btn(label,()=>dance(j)));
    }
  }
  function dance(i){
    if(i!==g.pose){say('Лев','Это был джаз. А теперь повтори движение по стрелке.');note(49);return;}
    combo.push(i);note(60+combo.length*5);
    if(combo.length===3){judge('Кузнецова: отлично! В следующий раз давайте попробуем то же самое с музыкой.');return;}
    g.pose=combo.length===1?1:tour%2?0:2;say('Кузнецова',combo.length+' / 3 · А теперь '+['влево!','прыжок!','вправо!'][g.pose]);
  }
  function hat(i){
    if(i!==g.secret){say('Лев','Здесь только шерсть. Ищи белый кончик хвоста.');note(52);return;}
    g.hat=i;judge('Лев: а теперь Сильва заставит исчезнуть угощение. Это единственный фокус, который она выучила сама.');
  }
  function judge(line){
    page('judge',acts[s.artist],line);
    btn('Аплодисменты',()=>respond(0),true);btn('Помидор',()=>respond(1));btn('На бис!',()=>{tour++;act();});
  }
  function respond(j){
    g.reaction=j;note(j?53:76);
    if(!muted){
      const ctx=sound.ctx;
      const buffer=ctx.createBuffer(1,Math.floor(.12*ctx.sampleRate),ctx.sampleRate);
      const data=buffer.getChannelData(0);
      for(let k=0;k<data.length;k++)data[k]=(Math.random()-.5)*Math.exp(-k/data.length*6)*.18;
      for(let k=0;k<(j?1:10);k++){
        const src=ctx.createBufferSource();src.buffer=buffer;src.playbackRate.value=j?.45:.9+Math.random()*.45;
        src.connect(ctx.destination);src.start(ctx.currentTime+(j?.59:k*.094));
      }
    }
    page('reaction',j?'Помидор прилетел в кулисы':'Бурные овации',j?'Лев: спасибо! Осталось раздобыть огурец, и у нас салат.':'Лев: зал аплодирует в полном составе. Все сто процентов зрителей!');
    btn(s.served.length<3?'Следующий заказ':'К оценке',()=>{
      s.seen.push(s.artist);s.artist=null;resume();
    },true);
  }
  function rating(){
    page('rating','Аня, как тебе обслуживание?', 'Выбери от одной до пяти звёзд. Никита обещал не стоять за спиной, пока ты пишешь отзыв.');
    for(let i=1;i<=5;i++)btn(i+' ★',()=>{s.stars=i;note(58+3*i);rating();}).setAttribute('aria-pressed',String(i===s.stars));
    if(s.stars){el('p').textContent='«'+reviews[s.stars-1]+'»';btn('Оставить отзыв',()=>{s.roundDone=true;if(!s.done){s.done=true;finish();}end();},true,footer);}
    if(s.seen.length<4)btn('Бонусный номер · '+acts.find((_,i)=>!s.seen.includes(i)),choose,false,footer);
  }
  function end(){
    page('end','★ Бенефис состоялся · '+s.stars+'/5','Лев: '+(s.stars>=4?'продлеваем контракт с Никитой!':'Никита остаётся на испытательном сроке.')+'\n\nань, я бы сейчас и правда принёс тебе чай и попытался тебя рассмешить. хорошо, что у меня тут есть маленький я.');
    btn('На карту',exit,true);btn('Ещё один вечер',()=>{Object.assign(s,fresh());resume();});
  }
  canvas.onpointerdown=e=>{
    e.preventDefault();canvas.focus({preventScroll:true});
    const rect=canvas.getBoundingClientRect(),x=(e.clientX-rect.left)*540/rect.width,y=(e.clientY-rect.top)*304/rect.height;
    if(g.mode==='floor'){
      const i=g.goal===3&&x>=45&&x<=151&&y>=150&&y<=290?3:spots.findIndex(([,u,v])=>Math.abs(x-u)<59&&y>v-84&&y<v+29);
      if(i>=0)walk(i);else {held.clear();target={x:clamp(x,26,516),y:clamp(y,161,290),i:-1};}
    }else if(g.mode==='prep'&&s.order===1&&y>95&&y<230&&x>=105&&x<433)book(Math.floor((x-105)/82));
    else if(g.mode==='act'&&s.artist===1&&y<143&&x>171&&x<360)hat(Math.floor((x-171)/63));
    else if(g.mode==='prep'&&s.order===0)el('.main')?.click();
  };
  function exit(){
    window.removeEventListener('blur',stop);cancelAnimationFrame(frame);save();dlg.close();dlg.remove();
    if(sound.userWantsMusic)sound.startMusic();leave();
  }
  function back(){if(g.mode==='prep')floor();else exit();}
  dlg.onkeydown=e=>{
    e.stopPropagation();
    if(e.code==='Escape'){e.preventDefault();if(!e.repeat)back();return;}
    if(g.mode==='floor'&&/^(Arrow(Left|Right|Up|Down)|Key[WASD])$/.test(e.code)){
      e.preventDefault();target=null;held.add(e.code);canvas.focus();return;
    }
    if(g.mode==='act'&&s.artist===3&&['ArrowLeft','ArrowUp','ArrowRight'].includes(e.code)){
      e.preventDefault();if(!e.repeat)dance(['ArrowLeft','ArrowUp','ArrowRight'].indexOf(e.code));return;
    }
    if(e.target===canvas&&!e.repeat&&['Space','Enter'].includes(e.code)){
      e.preventDefault();
      if(g.mode==='floor'){
        const i=spots.findIndex(([,x,,y],j)=>Math.hypot((j===3?156:x)-a.x,y-a.y)<55);
        if(i>=0)visit(i);else walk(g.goal);
      }else el('.main')?.click();
    }
  };
  dlg.onkeyup=e=>held.delete(e.code);dlg.oncancel=e=>{e.preventDefault();back();};
  el('.close').onclick=exit;
  el('.audio').onclick=()=>{sound.ensureContext();muted=!muted;audio();};
  function loop(now){
    const dt=document.hidden?0:clamp((now-last)/1000,0,.08);last=now;t+=dt;g.age+=dt;
    if(g.mode==='floor')move(dt);
    if(pouring){g.fill+=dt*.32;if(g.fill>1){g.fill=0;pouring=false;el('.main').textContent='Ещё раз';say('Лев','Воды много. Зато блюдце тоже с чаем! Попробуй ещё раз.');}}
    if(!muted&&t>next){
      const pattern=[60,64,67,72,71,67,62,65,57,60,65,69,67,64,62,59];
      note(pattern[beat++%16]);next=t+(g.mode==='act'?.32:.56);
    }
    paint(c,{...s,...g,today:today()},reduced?0:t);frame=requestAnimationFrame(loop);
  }
  window.addEventListener('blur',stop);dlg.showModal();audio();resume();frame=requestAnimationFrame(loop);
}
