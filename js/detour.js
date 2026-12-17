import {brush,street,group,sign,panorama,targets,parks,wrong,endings,stops,clamp,width,height} from './detourArt.js?v=65';

const filters=['Как есть','Холод','Старая плёнка','Чёрно-белый'];
const quotes=['Я здесь уже ходил. Тут можно срезать.','Вижу проход. Ну, по крайней мере, его начало.','Подожди, интересно просто, что там за гаражами.','А, я понял, где мы. Точно туда!','Ну мы плюс-минус в ту сторону идём.'];
const comments=[
 'Аня · Мы же шли смотреть на уточек.   Никита · Кран тоже подвижный.',
 'Сильва проверила пропуск. У коллеги всё в порядке.',
 'Аня · Мы уже третий раз у этой шиномонтажки.   Никита · Это другая.',
 'Лев · Если не трогать до весны, можно подавать заявку на биеннале.',
 'Никита · Зато посмотри, какой завод.   Аня · Я уже пять минут на него смотрю.'
];
const gps=['Маршрут перестроен.','Маршрут снова перестроен.','Пожалуйста, следуйте указаниям навигатора.','Аня, заберите у него телефон.','Я больше не знаю.'];
const routes=[[1,-1,1,1,-1],[-1,1,1,-1,1],[1,1,-1,-1,1],[-1,-1,1,-1,-1]];
const initial=()=>({stage:'choose',dest:0,turns:[],patience:100,distance:1200,steps:0,metres:0,cafes:0,pet:[],dead:[],confessed:false,photos:[],lead:false,offers:0});
const meters=n=>n<1000?n+' м':(n/1000).toFixed(1).replace('.',',')+' км';

function tint(c,n){
  if(!n)return;
  const image=c.getImageData(0,0,c.canvas.width,c.canvas.height),a=image.data;
  for(let i=0;i<a.length;i+=4){
    const l=a[i]*.3+a[i+1]*.59+a[i+2]*.11;
    if(n===1){a[i]*=.79;a[i+1]*=.97;a[i+2]=a[i+2]*1.09+13;}
    if(n===2){a[i]=l*1.12+16;a[i+1]=l*.88+11;a[i+2]=l*.64+19;}
    if(n===3)a[i]=a[i+1]=a[i+2]=l;
  }
  c.putImageData(image,0,0);
}
export function attachCamera(canvas,state,save,available){
  const button=document.createElement('button');
  button.id='city-photo';button.title='Снять город · P';button.setAttribute('aria-label',button.title);
  button.innerHTML='<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 7h5l2-3h6l2 3h5v14H2z"/><circle cx="12" cy="13" r="4"/></svg>';
  document.getElementById('game-stage').append(button);
  const dlg=document.createElement('dialog');dlg.id='city-roll';dlg.setAttribute('aria-label','Плёнка прогулок');
  dlg.innerHTML='<h2>Плёнка прогулок</h2><img alt="Кадр из игры"><p></p><nav></nav>';
  document.body.append(dlg);
  const img=dlg.querySelector('img'),label=dlg.querySelector('p'),nav=dlg.querySelector('nav');
  let index=0,photos=[];
  function b(name,fn){const el=document.createElement('button');el.textContent=name;el.onclick=fn;nav.append(el);}
  function display(){
    img.src=photos[index].src;label.textContent=(index+1)+' / '+photos.length+' · '+photos[index].label;
  }
  function browse(){
    nav.replaceChildren();display();
    b('←',()=>{index=(index+photos.length-1)%photos.length;display();});
    b('→',()=>{index=(index+1)%photos.length;display();});
    b('Закрыть',()=>dlg.close());
  }
  function gallery(){
    const f=state.walk17;
    photos=[...(f?.collection||[]),...(f?.roll||[])];
    if(!photos.length)return;
    index=0;browse();dlg.showModal();
  }
  function snap(){
    const f=state.walk17;
    if(!f?.unlocked||!available()||dlg.open)return;
    const src=canvas.toDataURL('image/webp',.78);
    const shot={src,label:'Зимний город · '+new Date().toLocaleDateString('ru-RU')};
    img.src=src;label.textContent=f.roll.length>=6?'На плёнке шесть кадров. Сохранить вместо самого раннего?':'Оставить этот кадр в Альбоме?';
    nav.replaceChildren();
    b('Сохранить',()=>{f.roll=[...f.roll.slice(-5),shot];save();dlg.close();});
    b('Плёнка',()=>{dlg.close();gallery();});b('Назад',()=>dlg.close());dlg.showModal();
  }
  button.onclick=snap;
  dlg.onkeydown=e=>e.stopPropagation();
  return {snap,gallery,get paused(){return dlg.open;},update(){button.hidden=!state.walk17?.unlocked||!available();}};
}

export function stroll({state,sound,save,finish,leave}){
  const f=state.walk17??={game:initial(),roll:[],collection:[],seen:[],vest:false};
  let g=f.game;
  const dlg=document.createElement('dialog');dlg.id='detour';dlg.setAttribute('aria-label','Мы точно туда идём?');
  dlg.innerHTML=`<article><header><div><small>17 ДЕКАБРЯ  /  МОСКВА</small><h2>Мы точно туда идём?</h2></div>
    <button class="log">Плёнка</button><button class="exit" aria-label="На карту">✕</button></header>
    <div class="directions"></div>
    <div class="viewport"><canvas width="420" height="240" tabindex="0" aria-label="Карта прогулки"></canvas><div class="viewfinder" hidden></div></div>
    <section><strong></strong><p aria-live="polite"></p><div class="options"></div><nav></nav></section>
    <aside hidden><h3>Пять открыток из Москвы</h3><div></div><button>Назад</button></aside></article>`;
  document.body.append(dlg);
  const el=q=>dlg.querySelector(q),canvas=el('canvas'),c=canvas.getContext('2d'),options=el('.options'),nav=el('nav'),info=el('.directions'),album=el('aside');
  const scene=document.createElement('canvas');scene.width=width;scene.height=height;
  const sc=scene.getContext('2d');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const player={x:350,y:270,dir:1,frame:0},nik={x:350,y:235,dir:-1,frame:0},dog={x:377,y:275};
  const held=new Set();
  let view,goal,camX=140,camY=84,frame,time=0,last=performance.now(),nearest,focusX,focusY,zoom,filter=0,bump,cooldown=0;
  let part=0;
  const idx=()=>Math.min(4,g.turns.length);
  const correct=()=>routes[g.dest][idx()];
  const lost=()=>g.turns.filter(n=>!n).length;
  const gate=side=>side===-1?58:642;
  function ping(hz=588){if(sound.userWantsMusic)sound.playPianoNote(hz,.45,.065);}
  function btn(label,fn,host=options){
    const button=document.createElement('button');button.textContent=label;button.onclick=fn;host.append(button);return button;
  }
  function clear(){options.replaceChildren();nav.replaceChildren();}
  function say(name,line){el('strong').textContent=name;el('p').textContent=line;}
  function stop(){held.clear();goal=null;player.frame=0;}
  function show(id,title){
    view=id;dlg.dataset.stage=id;el('h2').textContent=title;
    stop();clear();canvas.focus({preventScroll:true});dlg.scrollTop=0;el('section').scrollTop=0;
    el('.viewfinder').hidden=id!=='camera';info.hidden=!['walk','camera','junction'].includes(id);
    el('.log').hidden=!g.photos.length;
  }
  function stats(){
    const side=correct()===1?'→':'←';
    info.innerHTML=`<span>${side} ${parks[g.dest]} · ${meters(g.distance)}</span><span>Терпение <b>${g.patience}%</b></span><i><em style="width:${g.patience}%"></em></i>`;
  }
  function patience(n){
    g.patience=clamp(g.patience+n,0,100);stats();save();
  }
  function gallery(){
    stop();const roll=el('aside div');roll.replaceChildren();
    g.photos.forEach(({src,label})=>{
      const figure=document.createElement('figure'),pic=document.createElement('img'),name=document.createElement('figcaption');
      pic.src=src;pic.alt=label;name.textContent=label;figure.append(pic,name);roll.append(figure);
    });
    album.hidden=false;el('aside button').focus();
  }
  el('.log').onclick=gallery;
  function back(){album.hidden=true;canvas.focus({preventScroll:true});}
  el('aside button').onclick=back;
  function choose(){
    show('choose','Мы точно туда идём?');
    say('Аня','У меня открыта карта. Давай сегодня просто дойдём до места, которое выбрали. Куда идём?');
    parks.forEach((name,i)=>btn(name,()=>{g.dest=i;g.stage='intro';save();intro();}));
  }
  function intro(){
    show('intro',parks[g.dest]);
    const lines=[
      ['Аня','До входа 1,2 км. Идём по бирюзовым указателям.'],
      ['Никита','Да я знаю короткую дорогу. Пошли за мной.'],
      ['Бумажный лев','Я на всякий случай запомню, где мы сейчас. И захвачу фотоаппарат.'],
      ['Аня','Пять перекрёстков. На каждом снимем по одной местной достопримечательности. А потом я покажу, где нужно было повернуть.']
    ];
    say(...lines[part]);btn(part===3?'Начать прогулку':'Дальше',()=>{if(++part===4){part=0;begin();}else intro();});
  }
  function begin(){
    g.stage='walk';if(!g.lead)g.offers++;g.coffee=false;
    const cost=g.lead?0:-10;
    patience(cost);
    Object.assign(player,{x:350,y:270,dir:1,frame:0});
    Object.assign(nik,{x:350,y:234,dir:-correct(),frame:0});
    walk();save();
    if(!g.patience&&!g.lead)takeOver();
  }
  function hint(){
    const dir=correct()>0?'направо':'налево';
    if(g.lead)say('Аня ведёт','Идём '+dir+'. Сильва, последи за Никитой. '+(g.photos[idx()]?'':'Ещё нужен кадр «'+targets[idx()][2]+'».'));
    else say('Никита · '+quotes[idx()], 'Аня · Нам '+dir+'. '+(g.photos[idx()]?'Можно идти дальше.':'Сними «'+targets[idx()][2]+'». Идти — стрелками или касанием.'));
  }
  function walk(){
    show('walk',stops[idx()]+' · '+(idx()+1)+'/5');stats();hint();nearest=null;
    btn('Фото · '+g.photos.length+'/5',camera);
    btn('Навигатор',navigation);
    btn('Кофе',()=>goTo(252,276,'coffee'));
    btn('Позвать Сильву',()=>interact('dog'),nav);
    if(!g.lead&&lost()>0&&!g.confessed)btn('Никит, мы где?',()=>interact('admit'),nav);
  }
  function takeOver(){
    g.lead=true;save();show('junction','Терпение закончилось');
    say('Аня','Всё. Теперь я веду. Никита, отдай телефон.');btn('Забрать навигатор',()=>{
      say('Никита','Хорошо. Только мне кажется, нам вот сю…');clear();btn('Никита.',walk);
    });
  }
  function interact(kind){
    stop();
    if(kind==='coffee'){
      if(g.coffee){say('Аня','Я уже выпила кофе. Теперь я просто очень быстро понимаю, что мы идём не туда.');return;}
      g.coffee=true;g.cafes++;patience(25);ping();
      say('Кофе · +25 терпения','Аня · Ладно. Договори, почему нам нужно идти именно через эту автомойку.');
    }else if(kind==='dog'){
      if(g.pet.includes(idx())){say('Сильва','На этой улице меня уже гладили. Но вообще-то можно ещё.');return;}
      g.pet.push(idx());patience(15);ping(784);
      say('Сильва · +15 терпения','Сильва ткнулась носом в ладонь. Ей нравится любой маршрут, на котором есть лужи.');
    }else if(kind==='admit'&&!g.confessed){
      g.confessed=true;patience(40);ping(880);
      say('Никита · +40 терпения','Ладно, признаю. По-моему, я всё-таки перепутал два очень похожих завода.');
    }else if(kind==='dead'){
      if(!g.dead.includes(idx())){
        g.dead.push(idx());g.distance+=380;g.metres+=380;patience(-15);
        say('Тупик · −15 терпения','Никита · Когда я тут был, здесь точно можно было пройти. Аня · Ты тут был?');
      }else say('Аня','Ничего не изменилось. Это всё ещё тупик.');
      if(!g.patience&&!g.lead)takeOver();
    }else if(kind==='photo')camera();
    else if(kind==='left'||kind==='right')junction(kind==='left'?-1:1);
  }
  function navigation(){
    show('nav','Маршрут перестроен');
    say('Навигатор',g.lead?'Спасибо, Аня. Наконец-то.':lost()?gps[lost()-1]:'Следуйте бирюзовым указателям. В случае сомнений слушайте Аню.');
    btn('Идти по карте',()=>{walk();toGate(correct());});
    if(!g.lead)btn('За Никитой',()=>{walk();toGate(-correct());});
    btn('На улицу',walk,nav);
  }
  function toGate(dir){goTo(gate(dir),210,dir===-1?'left':'right');}
  function junction(dir){
    if(!g.photos[idx()]){
      say('Лев','Сначала один снимок. Вон там '+targets[idx()][2].toLowerCase()+'. Нажми «Фото».');
      return;
    }
    const good=dir===correct();
    if(g.lead&&!good){say('Аня','Я же сказала, что теперь веду я. Идём по карте.');return;}
    show('junction',good?'По навигатору':'Короткая дорога');
    say(good?'Аня':'Никита',good?'Смотри, указатель. Вот сюда.':quotes[idx()]);
    btn(good?'Идти по карте':'Повернуть за Никитой',()=>{
      const i=idx();g.turns.push(good);g.metres+=good?240:1180+i*435;
      g.distance=good?Math.max(0,g.distance-240):g.distance+[400,900,1200,1900,2800][i];
      const cost=good?0:i===3?20:(i===0||i===2)?10:0;
      g.stage='between';patience(-cost);ping(good?660:220);between();
    });
    btn('Передумать',walk,nav);
  }
  function between(){
    const good=g.turns.at(-1),n=lost();
    show('junction',good?'Аня свернула по карте':'Маршрут перестроен');stats();
    say(good?'Навигатор':gps[n-1],good?'Наконец-то поворот совпал с маршрутом.':[
      'Аня · Никит, почему вместо парка здесь разгружают кирпичи?',
      'Никита · Это уже другая шиномонтажка. Та была слева.',
      'Аня · Куда делась набережная? Никита · Ну мы плюс-минус в ту сторону идём.',
      'Никита · А, я понял, где мы. Аня · Мне уже страшно спрашивать.',
      'Никита · Вот же вывеска. Я же говорил!'
    ][n-1]);
    btn(g.turns.length===5?'К месту назначения':'Следующий перекрёсток',()=>{
      if(g.turns.length===5)arrive();
      else begin();
    });
  }
  function arrive(){
    g.ending=!g.lead&&lost()>=3?0:!g.lead&&!lost()&&!g.dead.length?2:1;
    g.stage='arrival';save();arrival();
  }
  function arrival(){
    show('arrival',endings[g.ending]);
    const lines=[
      [['Навигатор','Вы прибыли в пункт назначения. '+wrong[g.dest]+'.'],['Аня','Никит. Мы куда шли?'],['Никита','Ну название-то совпало. Почти.'],['Лев','Я хочу домой.']],
      [['Аня','Так. За мной. Нам нужен вон тот поворот.'],['Никита','А если через…'],['Аня','Никита.'],['Навигатор','Вы прибыли в пункт назначения. Спасибо, Аня.']],
      [['Аня','Мы пришли. Странно как-то.'],['Никита','Ну вот, дошли же.'],['Аня','Ты вообще-то всю дорогу шёл в другую сторону.'],['Никита','Но пришёл-то сюда.']]
    ][g.ending];
    say(...lines[part]);
    btn(part===3?'Завершить прогулку ★':'Дальше',()=>{
      if(++part<4){arrival();return;}
      part=0;g.stage='report';
      f.collection=g.photos.slice();f.unlocked=true;f.vest=true;
      const key=g.dest+'-'+g.ending;
      if(!f.seen.includes(key))f.seen.push(key);
      f.last={dest:g.dest,ending:g.ending};
      finish();save();report();
    });
  }
  function report(){
    show('report',endings[g.ending]);
    const km=g.metres+(g.ending===1?Math.max(0,g.distance):0);
    say('Доверяй, но проверяй Никиту · ★','План — '+parks[g.dest]+'. Финиш — '+(g.ending===0?wrong:parks)[g.dest]+'.');
    const dl=document.createElement('dl');
    for(const [a,b] of [['По плану','1,2 км'],['По маршруту',meters(km)],['Шагомер',Math.round(km/.75+g.steps/6)],['Перестроений',lost()+g.dead.length],['Предложений срезать',g.offers],['Пошли за Никитой',lost()],['Кофе',g.cafes],['Признано ошибок',+g.confessed],['Уверенность Никиты','100%'],['Точность Никиты','0%'],['Фото',g.photos.length+' / 5'],['Спасено Аней',meters(Math.max(0,10250-km))]]){
      const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=a;dd.textContent=b;dl.append(dt,dd);
    }
    options.append(dl);
    btn(f.vest?'Снять жилеты и каску':'Надеть жилеты и каску',()=>{f.vest=!f.vest;save();report();},nav);
    btn('Другой маршрут',()=>{part=0;g=f.game=initial();save();choose();},nav);
    btn('Вернуться в город',exit,nav);
  }
  function goTo(x,y,kind){held.clear();goal={x,y,kind};canvas.focus({preventScroll:true});}
  function camera(){
    const [x,y,name]=targets[idx()];
    if(Math.hypot(player.x-x,player.y-y)>126){goTo(x,Math.max(171,y+48),'photo');say('Аня','Подойду поближе.');return;}
    show('camera',name);
    focusX=x+(idx()%2?20:-20);focusY=y-7;zoom=2;bump=false;
    say('Видоискатель','Коснись кадра или двигай стрелками. Совмести объект с центром.');
    const less=btn('−',()=>{zoom=clamp(zoom-.25,1.5,3);});
    less.setAttribute('aria-label','Отдалить');
    const shutter=btn('Снять',shoot);shutter.className='shutter';
    const more=btn('+',()=>{zoom=clamp(zoom+.25,1.5,3);});more.setAttribute('aria-label','Приблизить');
    const color=btn('Фильтр · '+filters[filter],()=>{filter=(filter+1)%4;color.textContent='Фильтр · '+filters[filter];},nav);
    btn('Назад',walk,nav);
  }
  function shoot(){
    const [x,y,name,caption]=targets[idx()];
    if(Math.hypot(focusX-x,focusY-y)*zoom>62){
      say('Лев','Кажется, в самом центре пусто. Верни в кадр '+name.toLowerCase()+'.');
      return;
    }
    bump=(idx()===1||idx()===3)&&!g.photos[idx()];
    renderCamera();
    const src=canvas.toDataURL('image/webp',.81);
    g.photos[idx()]={src,label:caption};
    ping(990);save();walk();
    say('Снято · '+caption,comments[idx()]+(bump?' Сильва тоже попала в кадр.':''));
    canvas.classList.remove('exposed');void canvas.offsetWidth;canvas.classList.add('exposed');
    cooldown=3.5;
  }
  function renderCamera(){
    street(sc,time,idx(),lost(),bump);
    const w=420/zoom,h=240/zoom;
    focusX=clamp(focusX,w/2,width-w/2);focusY=clamp(focusY,h/2,height-h/2);
    c.drawImage(scene,focusX-w/2,focusY-h/2,w,h,0,0,420,240);
    tint(c,filter);
  }
  const objects=()=>[
    {x:targets[idx()][0],y:Math.max(171,targets[idx()][1]+48),kind:'photo',text:'Снять · '+targets[idx()][2]},
    {x:252,y:276,kind:'coffee',text:'Взять кофе · +25'},
    {x:350,y:165,kind:'dead',text:'Проверить тупик · −15'},
    {x:58,y:210,kind:'left',text:'Поворот налево'},
    {x:642,y:210,kind:'right',text:'Поворот направо'}
  ];
  function update(dt,dx,dy){
    cooldown-=dt;
    const dest=gate(g.lead?correct():-correct()),distance=dest-nik.x;
    nik.dir=Math.sign(distance)||nik.dir;
    nik.x+=nik.dir*Math.min(94*dt,Math.abs(distance));
    nik.y=226+Math.sin((nik.x-350)/94)*7;
    nik.frame=Math.abs(distance)>1?Math.floor(time*9)%4:0;
    if(goal){dx=goal.x-player.x;dy=goal.y-player.y;}
    const size=Math.hypot(dx,dy),delta=Math.min(115*dt,goal?size:Infinity);
    if(goal&&size<=delta+1){
      const {x,y,kind}=goal;stop();Object.assign(player,{x,y});if(kind)interact(kind);return;
    }
    if(size){
      const x=clamp(player.x+dx/size*delta,20,680),y=clamp(player.y+dy/size*delta,161,304);
      g.steps+=Math.hypot(x-player.x,y-player.y);
      if(dx)player.dir=Math.sign(dx);player.x=x;player.y=y;player.frame=Math.floor(time*10)%4;
    }else player.frame=0;
    dog.x+=(player.x+player.dir*22-dog.x)*Math.min(1,dt*7);dog.y+=(player.y+7-dog.y)*Math.min(1,dt*7);
    nearest=objects().find(s=>Math.hypot(s.x-player.x,s.y-player.y)<28);
    if(nearest&&(nearest.kind==='left'||nearest.kind==='right')&&Math.abs(player.x-nearest.x)<14&&!goal&&dx&&g.photos[idx()]&&Math.sign(dx)===Math.sign(nearest.x-350)){
      junction(nearest.kind==='left'?-1:1);
    }
  }
  function streetFrame(){
    const i=idx();
    street(sc,time,i,lost(),false);
    camX=clamp(Math.round(player.x-210),0,280);camY=clamp(Math.round(player.y-195),0,84);
    const {r,txt}=brush(sc);
    const [x,y]=targets[i];
    for(const side of [-1,1])sign(sc,gate(side),210,side,side===correct()?'КАРТА':g.lead?'Мимо':'НИКИТА',side===correct());
    r('#171b33',x-11,y-42,22,15);txt(g.photos[i]?'✓':'[●]',x,y-31,10,g.photos[i]?'#75f9cf':'#ffce87');
    group(sc,time,player,nik,dog,f.vest);
    if(Math.abs(nik.x-player.x)<173){
      r('#211d32',nik.x-30,nik.y-41,60,13);txt(g.lead?'Молчу.':'Сюда!',nik.x,nik.y-31,9,'#ffd899');
    }
    if(goal){sc.strokeStyle='#ffb651';sc.beginPath();sc.arc(goal.x,goal.y,5,0,7);sc.stroke();}
    c.drawImage(scene,camX,camY,420,240,0,0,420,240);
    const hud=brush(c);
    // Edge tabs remain reachable even when the fork is outside the viewport.
    for(const side of [-1,1]){
      const good=side===correct(),px=side===-1?0:338;
      hud.r(good?'#63edcc':'#ffd495',px,6,82,20);
      hud.txt((side<0?'◀ ':'')+(good?'КАРТА':g.lead?'МИМО':'НИКИТА')+(side>0?' ▶':''),px+41,20,11,'#18182a');
    }
    if(nearest&&!goal&&cooldown<=0){
      hud.r('#171a30e8',95,213,230,21);hud.txt(nearest.text+' · E',210,227,10);
    }
  }
  function map(){
    street(sc,time,idx(),lost(),false);c.drawImage(scene,140,68,420,240,0,0,420,240);
    const {r,txt,line,disk}=brush(c);
    r('#111b32ed',0,0,420,240);
    for(let i=0;i<11;i++){r('#263049',0,19+i*21,420,2);r('#263049',i*41,0,2,240);}
    let x=210,y=206;
    for(let j=0;j<5;j++){
      const way=routes[g.dest][j],right=x+way*55,other=x-way*55;
      const past=j<g.turns.length,next=past&&!g.turns[j]?other:right;
      line(x,y,right,y-31,past?'#3b786f':'#65efc5',3);
      if(past&&!g.turns[j]||j===g.turns.length&&!g.lead)line(x,y,other,y-31,'#ffb05c',3);
      disk(x,y,j===g.turns.length?6:3,j===g.turns.length?'#ff8eaf':'#e2eeee');
      x=clamp(next,66,353);y-=31;
    }
    txt(parks[g.dest],210,26,13,'#65efc5');txt('● Аня     ─ Карта     ─ Никита',210,230,11);
  }
  function point(e){
    const rect=canvas.getBoundingClientRect();
    return [(e.clientX-rect.left)*420/rect.width,(e.clientY-rect.top)*240/rect.height];
  }
  canvas.onpointerdown=e=>{
    e.preventDefault();canvas.focus({preventScroll:true});
    const [u,v]=point(e);
    if(view==='camera'){focusX+=(u-210)/zoom;focusY+=(v-120)/zoom;return;}
    if(view!=='walk')return;
    if(v<38&&(u<95||u>325)){toGate(u<95?-1:1);return;}
    const x=u+camX,y=v+camY;
    if(Math.hypot(x-dog.x,y-dog.y+8)<14){interact('dog');return;}
    const [tx,ty]=targets[idx()];
    if(Math.abs(x-tx)<59&&Math.abs(y-ty)<48){camera();return;}
    if(Math.abs(x-350)<47&&y<164){goTo(350,165,'dead');return;}
    if(x<100&&y>153&&y<240){toGate(-1);return;}
    if(x>600&&y>153&&y<240){toGate(1);return;}
    if(Math.abs(x-252)<31&&Math.abs(y-264)<26){goTo(252,276,'coffee');return;}
    goTo(clamp(x,20,680),clamp(y,161,304),null);
  };
  dlg.onkeydown=e=>{
    e.stopPropagation();
    if(!album.hidden)return;
    if(!['walk','camera'].includes(view))return;
    if(['ArrowLeft','ArrowUp','ArrowDown','ArrowRight','KeyA','KeyW','KeyS','KeyD'].includes(e.code)){
      e.preventDefault();held.add(e.code);goal=null;canvas.focus({preventScroll:true});
    }
    if(e.repeat)return;
    if(e.code==='KeyP'&&view==='walk')camera();
    if(e.code==='KeyE'||(e.code==='Space'&&e.target===canvas)){
      e.preventDefault();if(view==='camera')shoot();else if(nearest)interact(nearest.kind);
    }
  };
  dlg.onkeyup=e=>held.delete(e.code);
  function draw(now){
    const dt=document.hidden?0:Math.min(.06,(now-last)/1000);last=now;
    if(album.hidden){
      if(!reduced)time+=dt;
      const down=(a,b)=>Number(held.has(a)||held.has(b));
      const dx=down('KeyD','ArrowRight')-down('KeyA','ArrowLeft'),dy=down('KeyS','ArrowDown')-down('KeyW','ArrowUp');
      c.imageSmoothingEnabled=false;
      if(view==='walk'){update(dt,dx,dy);streetFrame();}
      else if(view==='camera'){focusX+=dx*dt*100;focusY+=dy*dt*100;renderCamera();}
      else if(view==='nav')map();
      else if(['arrival','report'].includes(view))panorama(c,time,g.dest,g.ending);
      else if(['intro','choose'].includes(view))panorama(c,time,g.dest,2,view==='choose');
      else streetFrame();
    }
    frame=requestAnimationFrame(draw);
  }
  function exit(){
    cancelAnimationFrame(frame);window.removeEventListener('blur',stop);save();dlg.close();dlg.remove();leave();
  }
  window.addEventListener('blur',stop);
  dlg.oncancel=e=>{e.preventDefault();if(!album.hidden)back();else if(['camera','nav'].includes(view))walk();else exit();};
  el('.exit').onclick=exit;
  dlg.showModal();
  if(g.stage==='walk'){
    nik.x=350;player.x=350;player.y=270;
    if(!g.patience&&!g.lead)takeOver();else walk();
  }else ({choose,intro,between,arrival,report})[g.stage]();
  save();frame=requestAnimationFrame(draw);
}
