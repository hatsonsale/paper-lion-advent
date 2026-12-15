import {corgi,street,trails,scents,storeRoom,pairArt,portrait} from './silvaArt.js?v=62';
import {records} from './records.js?v=62';

const cinema=[
  [{name:'Амели',year:2001,art:'metro'}, {name:'Бразилия',year:1985,art:'pipes'}],
  [{name:'Артист',year:2011,art:'silent'}, {name:'Она',year:2013,art:'heart'}],
  [{name:'Вечное сияние чистого разума',year:2004,art:'ice'}, {name:'Гаттака',year:1997,art:'space'}],
  [{name:'12 обезьян',year:1995,art:'clock'}, {name:'Пятый элемент',year:1997,art:'stones'}],
  [{name:'Трудности перевода',year:2003,art:'tokyo'}, {name:'Любовное настроение',year:2000,art:'corridor'}],
  [{name:'Новые времена',year:1936,art:'gears'}, {name:'Метрополис',year:1927,art:'towers'}],
  [{name:'Труп невесты',year:2005,art:'wedding'}, {name:'Коралина в Стране Кошмаров',year:2009,art:'button'}],
  [{name:'Драйв',year:2011,art:'highway'}, {name:'Выживут только любовники',year:2013,art:'nocturne'}],
];
const vinyl=[[4,5],[2,3],[0,1],[9,8],[10,12],[15,13],[14,7],[11,6]].map(pair=>pair.map(i=>records[i]));
const shelfSize={film:cinema.length,music:vinyl.length};
const jokes={
  film:['Никита · А «Бразилию» точно можно смотреть без знания португальского?','Никита · Так «Артист» младше меня? Я думал, он старше моего дедушки.','Бумажный лев · У Никиты избирательная память. Всё, что до двухтысячного, стирается само.',
    'Лев · У нас есть пять элементов и двенадцать обезьян. Кто будет всё это убирать?',
    'Никита · Кажется, я согласен на вечер кино. Только давай тоже закажем лапшу.',
    'Аня · Проверка связи. Никита, ты ещё с нами? Это всего лишь двадцатый век.',
    'Сильва внимательно осмотрела все пуговицы на пальто Никиты.',
    'Лев · Одни ездят по ночам, другие вообще не выходят днём. По мне, так обе компании странные.'],
  music:['Сильва успела обежать вокруг прилавка. Судя по всему, кругосветка удалась.','Никита · Обе звучат так, будто я еду по ночному городу. Хотя у меня даже нет прав на этот проигрыватель.','Бумажный лев · Записываю. Никита официально послушал старый фонк. Свидетелей двое.',
    'Аня · Если ты называешь это музыкой для работы, почему уже три минуты сидишь с закрытыми глазами?',
    'Никита · Так вот откуда этот бас! А я думал, его сочинили на стадионе.',
    'Сильва одобряет песню про тишину. Особенно после соседского ремонта.',
    'Лев · Под этот фонк Сильва прошла весь путь до магазина за девять секунд.',
    'Аня · Пластинка кончилась. А кое-кто всё ещё кивает головой.']
};
const tests=[
 ['Нашлась плёнка 1962 года. Никита уже тянется выключить проектор.','Слишком старое','Ладно, посмотрю',0,'Никита · Шестьдесят второй? Я на всякий случай проверю, нет ли ремейка.'],
 ['Аня принесла ту же плёнку, плед и два кофе. Сильва заняла половину дивана.','Слишком старое','Ладно, посмотрю',1,'Никита · Ради вас даже уступлю Сильве подлокотник.'],
 ['В титрах заиграл фонк. Никита третий раз перематывает назад.','Выключить','Ещё разок',1,'Никита · Мне просто надо было проверить басы. Трижды.']
];


export const total=cinema.length+vinyl.length+tests.length;
export function scoreOf(f){
  return f.points+' из '+(f.film===3&&f.music===3&&f.guess===3?9:total);
}
export function openSilva({state,save,sound,finish,leave}){
  const file=state.silva15??={stage:'intro',index:0,film:0,music:0,guess:0,points:0,treats:0};
  const dlg=document.createElement('dialog');dlg.id='silva';dlg.setAttribute('aria-label','Сильва · Вне времени');
  dlg.innerHTML=`<article><header><div><small>15 ДЕКАБРЯ</small><h2></h2></div>
    <button class="audio-toggle"></button><button class="exit" aria-label="На улицу">✕</button></header>
    <canvas width="400" height="200" tabindex="0" aria-label="Игровая сцена"></canvas>
    <section><strong></strong><p aria-live="polite"></p><div class="picks"></div><div class="sub"></div></section></article>`;
  document.body.append(dlg);
  const el=q=>dlg.querySelector(q),canvas=el('canvas'),c=canvas.getContext('2d'),choices=el('.picks'),sub=el('.sub');
  const held=new Set(),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dog={x:44,y:142,index:file.index,moving:false,dir:1,nose:false,paws:[]};
  const shop={x:200,y:176,dir:1,moving:false};
  const shelves=[[63,129,'film'],[336,129,'music'],[200,140,'desk']];
  let raf,view,t=0,last=performance.now(),goal=null,round,playing=-1,player,muted=!sound.userWantsMusic,walked=0;
  let sniff=0,near=-1,trailMessage='',foodSeen=false;
  clearTimeout(sound.resumeTimer);sound.stopMusic(true);
  function tone(n=659){if(!muted){sound.ensureContext();sound.playPianoNote(n,.48,.06);}}
  function silence(){
    if(player){player.pause();player.removeAttribute('src');player.load();player=null;}
    playing=-1;
    for(const b of dlg.querySelectorAll('.listen'))b.textContent='▶ Слушать';
  }
  function volume(){el('.audio-toggle').textContent=muted?'Звук выкл.':'Звук вкл.';}
  el('.audio-toggle').onclick=()=>{muted=!muted;volume();if(muted)silence();else tone();};
  function show(id,title,label='15 ДЕКАБРЯ'){
    silence();view=id;dlg.dataset.stage=id;el('h2').textContent=title;el('small').textContent=label;
    held.clear();goal=null;choices.replaceChildren();sub.replaceChildren();dlg.scrollTop=0;el('section').scrollTop=0;
    canvas.focus({preventScroll:true});
  }
  function say(name,words){el('strong').textContent=name;el('p').textContent=words;}
  function btn(label,action,host=choices){
    const b=document.createElement('button');b.textContent=label;b.onclick=action;host.append(b);return b;
  }
  function stage(id){file.stage=id;save();resume();}
  function script(lines,done,i=0){
    say(...lines[i]);choices.replaceChildren();
    btn(i===lines.length-1?'Продолжить':'Дальше',()=>i===lines.length-1?done():script(lines,done,i+1));
  }
  function intro(){
    show('intro','Один день глазами Сильвы');
    script([
      ['Бумажный лев','Аня, у меня вопрос. Почему этот пушистый батон очень быстро бежит в мою сторону?'],
      ['Аня','Сильва! Лев, только не убегай. Она решит, что ты игрушка.'],
      ['Сильва','Аня скрылась за поворотом. Зато я знаю, как пахнет её шарф. И булочка. В основном сейчас я чувствую булочку.']
    ],()=>stage('trail'));
  }
  function instruction(){
    return dog.index===3?'След ведёт к вывеске «Вне времени». Подбеги к Ане!':'Беги вправо по розовым ромбам. Стрелки, WASD или касание. На развилке выбери нужный след.';
  }
  function trail(){
    dog.index=file.index;const from=trails[dog.index-1];
    if(from){dog.x=from.x+9;dog.y=from.y;}
    show('trail','На высоте четырёх лап','СИЛЬВА  /  ПОИСК');
    say('След Ани · '+dog.index+' / 3',instruction());
    btn('Принюхаться',()=>{sniff=4;tone(330);say('Нос Сильвы','Розовые ромбы пахнут Аней. Рыжие крошки — булочкой. Синие крестики — голубем.');});
  }
  function steer(p,dt,minX,maxX,minY,maxY){
    const down=(a,b)=>Number(held.has(a)||held.has(b));
    let dx=down('KeyD','ArrowRight')-down('KeyA','ArrowLeft'),dy=down('KeyS','ArrowDown')-down('KeyW','ArrowUp');
    if(goal){dx=goal.x-p.x;dy=goal.y-p.y;}
    const d=Math.hypot(dx,dy),delta=Math.min(dt*(p===dog?118:140),goal?d:Infinity);
    p.moving=d>0;
    if(!d){goal=null;return;}
    const clamp=(n,lo,hi)=>Math.min(hi,Math.max(n,lo));
    p.x=clamp(p.x+dx/d*delta,minX,maxX);
    p.y=clamp(p.y+dy/d*delta,minY,maxY);
    if(dx)p.dir=Math.sign(dx);
    if(goal && d<=delta+.1)goal=null;
  }
  function track(dt){
    sniff=Math.max(0,sniff-dt);dog.nose=sniff>0;
    const i=dog.index,end=trails[i]||{x:1276,y:141};
    const old=dog.x;
    steer(dog,dt,Math.max(28,(trails[i-1]?.x??0)-20),end.x,110,184);
    walked+=Math.abs(dog.x-old);
    if(walked>13){walked=0;dog.paws.push([dog.x-9*dog.dir,dog.y+1]);if(dog.paws.length>16)dog.paws.shift();}
    if(end.x-dog.x>18)return;
    const gap=end.y-dog.y;
    if(Math.abs(gap)<15){
      tone(740);goal=null;sniff=0;trailMessage='';
      if(i===3){file.walking=true;stage('meet');return;}
      dog.x=end.x+10;dog.index=++file.index;foodSeen=false;save();
      say(scents[i]+' · '+file.index+' / 3',[
        'На шарфе рыжая шерстинка. Это я. Так, теперь дальше, мимо пекарни.',
        'Варежка! Я бы забрала обе, но вторую Аня унесла к трамваю.',
        'Кассета с надписью «Для Никиты». Я уже вижу Аню у магазина!'
      ][i]);
    }else{
      const food=i<3&&Math.abs(dog.y-(i%2?145:119))<14;
      if(food&&!foodSeen){foodSeen=true;file.treats++;save();tone(392);}
      const line=i===3?'Аня у двери, под вывеской!':food?'Булочка! Пахнет убедительно, но обниматься не умеет.':'Голубь улетел. Аня так точно не умеет.';
      const feedback=line+(gap<0?' Выше ↑':' Ниже ↓');
      if(trailMessage!==feedback){say('Сильва',feedback);trailMessage=feedback;}
      if(goal && goal.x>end.x)goal=null;
    }
  }
  function meet(){
    show('meet','Нашлась!');
    script([['Аня','Сильва! Ты нашла меня по запаху? Тогда объясни, почему у тебя на носу '+(file.treats?'крошки?':'снег?')],
      ['Бумажный лев','Мы познакомились по дороге. Сначала она решила, что я бумажный пакет из пекарни.'],
      ['Никита','Добро пожаловать во «Вне времени». Предупреждаю, всё, что вышло до 2015 года, я смотреть не буду.'],
      ['Аня','Господи, Никита. Давай проверим, сможешь ли ты вообще отличить старое от нового.']],()=>stage('shop'));
  }
  const both=()=>file.film===cinema.length&&file.music===vinyl.length;
  const counts=()=>`Кино ${file.film}/${cinema.length} · Музыка ${file.music}/${vinyl.length}`;
  function floor(){
    show('shop','Вне времени','ВИДЕОКАССЕТЫ  /  ВИНИЛ');
    shop.moving=false;near=-1;
    say(counts(),both()?'Подойди к Никите за кассой. Сильва уже приготовилась его судить.':'Теперь ты Аня. Подойди к телевизору слева или проигрывателю справа. Нажми на предмет или используй стрелки и пробел.');
  }
  function approach(i){
    if(i===2){
      if(both())stage(file.guess===3?'done':'guess');
      else say('Никита','Сначала проверь обе полки. У телевизора '+file.film+' из '+cinema.length+', у проигрывателя '+file.music+' из '+vinyl.length+'.');
    }else{
      const type=shelves[i][2];
      if(file[type]<shelfSize[type])quiz(type);
      else say('Сильва','Здесь всё проверено. '+(both()?'Теперь к Никите!':'Осталась другая полка.'));
    }
  }
  function room(dt){
    const dest=goal?.shelf;
    steer(shop,dt,28,371,125,186);
    if(dest!=null&&!goal){approach(dest);return;}
    const i=shelves.findIndex(([x,y])=>Math.hypot(x-shop.x,y-shop.y)<28);
    if(i!==near){near=i;if(i>=0)say(['Кино','Музыка','Касса'][i],'Пробел или касание, чтобы начать.');else floorMessage();}
  }
  function floorMessage(){say(counts(),'Слева телевизор, справа проигрыватель. В центре касса.');}
  function listen(i,b){
    if(playing===i && player){
      if(player.paused){player.play().catch(()=>silence());b.textContent='Ⅱ Пауза';}
      else {player.pause();b.textContent='▶ Продолжить';}
      return;
    }
    silence();
    muted=false;volume();playing=i;
    const audio=new Audio(round[i].url);player=audio;audio.volume=.58;
    b.textContent='…';
    function failed(){
      if(player!==audio)return;
      silence();say('Нет связи с проигрывателем','Можно открыть трек в Apple Music или выбрать по названию.');
    }
    audio.onerror=failed;
    audio.onended=()=>{if(player===audio)silence();};
    audio.play().then(()=>{if(player===audio)b.textContent='Ⅱ Пауза';}).catch(failed);
  }
  function quiz(type){
    const music=type==='music',n=file[type];
    round=(music?vinyl:cinema)[n];
    show(type,music?'Что вышло раньше?':'Какой фильм старше?',(music?'СТОРОНА Б  /  ВИНИЛ':'СТОРОНА А  /  ВИДЕО')+'   '+(n+1)+' ИЗ '+shelfSize[type]);
    say('Сильва на посту',music?'Послушай обе пластинки и выбери более ранний релиз.':'Выбери более ранний фильм. На экранах подсказки, которые нарисовал Лев.');
    round.forEach((item,i)=>{
      const box=document.createElement('div');choices.append(box);
      const prefix=i?'Б':'А';
      if(music){
        let b=btn('▶ Слушать',()=>listen(i,b),box);b.className='listen';
        const a=document.createElement('a');a.textContent='Apple Music ↗';a.href=item.link;a.target='_blank';a.rel='noopener noreferrer';box.append(a);
      }
      btn(prefix+' · '+item.name,()=>{
        silence();
        const correct=item.year<round[1-i].year;
        if(correct)file.points++;
        file[type]++;save();
        choices.replaceChildren();sub.replaceChildren();
        say((correct?'Верно! ':'Старше другая. ')+round.map(r=>r.name+' — '+r.year).join('  /  '),jokes[type][n]);
        btn(file[type]<shelfSize[type]?'Следующая пара':'Вернуться в зал',()=>file[type]<shelfSize[type]?quiz(type):floor());
      },box);
    });
    btn('Отойти от полки',floor,sub);
  }
  function guess(){
    const n=file.guess;
    if(n===3){stage('promise');return;}
    show('guess','Слишком старое для Никиты','УГАДАЙ РЕПЛИКУ  /  '+(n+1)+' ИЗ 3');
    const [line,a,b,correct,answer]=tests[n];
    say('Что скажет игровой Никита?',line);
    [a,b].forEach((word,i)=>btn(word,()=>{
      if(i===correct)file.points++;
      file.guess++;save();choices.replaceChildren();
      say(i===correct?'Сильва кивает':'Сильва смотрит с укором',answer);
      btn('Дальше',guess);
    }));
  }
  function promise(){
    show('promise','Один старый фильм','НИКИТА  /  ОБЕЩАНИЕ');
    say('Угадано '+scoreOf(file),'Ань, выбирай любой старый фильм. Я обязуюсь посмотреть его вместе с тобой. И даже не буду спрашивать, есть ли ремейк.');
    const input=document.createElement('input');input.placeholder='Напиши название фильма';input.setAttribute('aria-label','Фильм для двоих');input.maxLength=100;input.value=file.movie||'';
    choices.append(input);
    function commit(){
      file.movie=input.value.trim();file.stage='done';file.walking=true;finish();save();done();
    }
    const confirm=btn('Записать в Альбом',commit);
    btn('Выбрать позже',()=>{input.value=file.movie||'';commit();},sub);
    input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();confirm.click();}};
  }
  function done(){
    show('done','Вечер на троих','★ 15 ДЕКАБРЯ  /  '+scoreOf(file));
    say('Аня, Никита и Сильва',file.movie?'Смотрим «'+file.movie+'». Никита обещал. Сильва — свидетель. На диване свободно полтора места.':'Сильва теперь гуляет с тобой. Название фильма можно вписать в любой момент.');
    btn('На прогулку',exit);btn(file.movie?'Изменить фильм':'Выбрать фильм',promise);
    if(!both())btn('Только новые пары',()=>stage('shop'));
    btn('Повторить квиз',()=>{file.film=0;file.music=0;file.guess=0;file.points=0;stage('shop');},sub);
    btn('Снова искать Аню',()=>{file.index=0;file.treats=0;dog.x=44;dog.y=142;dog.paws=[];sniff=0;foodSeen=false;stage('trail');},sub);
  }
  function resume(){({intro,trail,meet,shop:floor,guess,promise,done})[file.stage]();}
  function press(e){
    e.stopPropagation();
    if(e.target.tagName==='INPUT'||!['trail','shop'].includes(view))return;
    if(['KeyW','KeyS','KeyA','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code)){
      e.preventDefault();held.add(e.code);goal=null;canvas.focus({preventScroll:true});
    }
    if(e.code==='Space'&&e.target===canvas){
      e.preventDefault();if(e.repeat)return;
      if(view==='shop'&&near>=0)approach(near);
      if(view==='trail'){sniff=4;tone(330);}
    }
  }
  canvas.onpointerdown=e=>{
    e.preventDefault();canvas.focus({preventScroll:true});
    const a=canvas.getBoundingClientRect(),x=(e.clientX-a.left)*400/a.width,y=(e.clientY-a.top)*200/a.height;
    if(view==='trail'){
      const gx=x+Math.max(0,Math.min(990,dog.x-112)),stop=trails[dog.index]||{x:1276,y:141};
      goal={x:Math.min(1360,Math.max(28,gx)),y:Math.max(110,Math.min(184,y))};
      if(Math.abs(stop.x-gx)<32&&Math.abs(stop.y-y)<20)goal={...stop};
      if(dog.index===3&&gx>1240)goal={...stop};
    }else if(view==='shop'){
      const i=shelves.findIndex(([sx])=>Math.abs(sx-x)<58&&y<146);
      goal=i>=0?{x:shelves[i][0],y:shelves[i][1],shelf:i}:{x:Math.min(371,Math.max(x,28)),y:Math.min(186,Math.max(y,125))};
    }
  };
  function draw(now){
    const dt=Math.min(.06,(now-last)/1000);last=now;t+=dt*60;
    if(view==='trail')track(dt);
    if(view==='shop')room(dt);
    c.imageSmoothingEnabled=false;
    if(view==='trail')street(c,reduced?0:t,dog);
    else if(view==='film'||view==='music')pairArt(c,t,round,view==='music',playing);
    else if(view==='shop')storeRoom(c,t,{...shop,film:file.film,music:file.music,filmCount:cinema.length,musicCount:vinyl.length});
    else portrait(c,reduced?0:t,['meet','done'].includes(view),scoreOf(file));
    raf=requestAnimationFrame(draw);
  }
  function exit(){
    silence();cancelAnimationFrame(raf);window.removeEventListener('blur',blur);
    if(sound.userWantsMusic)sound.startMusic();
    dlg.close();dlg.remove();save();leave();
  }
  function blur(){held.clear();silence();}
  window.addEventListener('blur',blur);
  dlg.onkeydown=press;dlg.onkeyup=e=>held.delete(e.code);dlg.oncancel=e=>{e.preventDefault();exit();};
  el('.exit').onclick=exit;
  dlg.showModal();volume();resume();save();raf=requestAnimationFrame(draw);
}

// Outdoor companion. Only her permanent unlock and catches belong in the save.
export function companion(state,anya,lion,care,save,sound){
  const button=document.createElement('button');
  button.id='silva-ball';button.hidden=true;button.textContent='Мяч Сильве';
  document.getElementById('game-stage').append(button);
  let x=anya.x,y=anya.y,dir=1,pose='sit',ball=null,aim=false,age=0,previous=performance.now(),affection=0;
  function cancel(){
    aim=false;button.textContent='Мяч Сильве';
  }
  button.onclick=()=>{
    if(aim){cancel();return;}
    if(ball)return;
    aim=true;button.textContent='Куда бросить? · Отмена';button.blur();
  };
  function click(gx,gy){
    if(!state.silva15?.walking||!aim)return false;
    cancel();ball={x:gx,y:Math.min(2030,Math.max(127,gy)),sx:anya.x,sy:anya.y-12,t:0,back:false};
    button.textContent='Апорт!';return true;
  }
  function pet(gx,gy){
    if(!state.silva15?.walking||ball||Math.hypot(gx-x,gy-y+4)>13)return false;
    affection=2;care.joy();save();if(sound.userWantsMusic)sound.playChime();return true;
  }
  function update(active){
    const now=performance.now(),dt=Math.min(.05,(now-previous)/1000);previous=now;
    button.hidden=!active||!state.silva15?.walking;
    if(button.hidden){if(aim)cancel();return;}
    age+=dt;affection=Math.max(0,affection-dt);
    const dist=Math.hypot(anya.x-x,anya.y-y);
    if(dist>470){x=anya.x+20;y=anya.y;ball=null;cancel();}
    const phase=age%19;
    let tx=anya.x+anya.dir*26,ty=anya.y+7;
    if(phase<5){tx=anya.x+Math.cos(age*2.5)*36;ty=anya.y+Math.sin(age*2.5)*23;}
    else if(phase>14&&state.metLion){tx=lion.x-15;ty=lion.y+5;}
    if(ball){
      ball.t+=dt;
      if(ball.back){tx=anya.x+13;ty=anya.y+6;}
      else {tx=ball.x;ty=ball.y;}
    }
    tx=Math.min(466,Math.max(14,tx));ty=Math.min(2034,Math.max(127,ty));
    const dx=tx-x,dy=ty-y,d=Math.hypot(dx,dy);
    if(d>3 && (!affection||ball)){
      const step=Math.min(d,dt*(ball?174:dist>64?215:114));
      x+=dx/d*step;y+=dy/d*step;if(Math.abs(dx)>1)dir=Math.sign(dx);pose='run';
    }else{
      pose=affection?'happy':phase>14?'sniff':'sit';
      if(ball&&ball.t>.48&&d<=3){
        if(!ball.back)ball.back=true;
        else{
          ball=null;affection=1.6;cancel();state.silva15.catches=(state.silva15.catches||0)+1;
          care.joy();save();if(sound.userWantsMusic)sound.playChime();
        }
      }
    }
  }
  function draw(c){
    corgi(c,x,y,age*60,dir,pose,.63);
    if(affection){c.font='bold 10px sans-serif';c.fillStyle='#cd2453';c.textAlign='center';c.fillText('♥',x,y-19);}
    if(ball){
      const q=Math.min(1,ball.t/.48);
      const bx=ball.back?x+14*dir:ball.sx+(ball.x-ball.sx)*q;
      const by=ball.back?y-6:ball.sy+(ball.y-ball.sy)*q-130*q*(1-q);
      c.fillStyle='#b42345';c.fillRect(Math.round(bx)-3,Math.round(by)-3,7,7);
      c.fillStyle='#fff7c1';c.fillRect(Math.round(bx)-2,Math.round(by)-2,3,2);
    }
  }
  return {click,pet,update,cancel,get y(){return y;},draw};
}
