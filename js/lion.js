import {paintPocket, mapPet, stamp} from './lionArt.js?v=56';
import {drawPaperLionSprite} from './sprites.js?v=55';
import {isNight} from './night.js?v=54';

// Each encounter leaves a tiny souvenir. No penalties, no station dependencies.
const tales=[
  ['mitten','Варежка для двоих','У катка лежит варежка с двумя отверстиями для рук. На ней вышиты инициалы «А + Н».','Оставить записку','Написали «Варежка ждёт вас у катка». Через минуту за ней пришли двое, держась за руки.','Примерить вместе','В одно отверстие пролезла твоя рука. В другое поместился весь Лев. Хозяева варежки попросили вас так и сфотографироваться.','Вязаная брошка'],
  ['tram','Последний трамвай','На табличке вместо номера написано «Куда захочется». Кондуктор ждёт ответа.','К морю','Колёса застучали в такт волнам. Мимо окна проплыл маяк, а в кармане остался билет с запахом соли.','В самый первый день','На секунду за окном появилась смотровая. Там маленький бумажный зверь ждал, когда ты скажешь ему «Привет».','Билет без даты'],
  ['bell','Колокольчик в сугробе','Из-под снега доносится тихий звон. Лев слышит три звука. Сначала низкий, потом высокий, потом снова низкий.','Низкий','Высокий','Низкий','Из снега показалась упряжка игрушечных оленей. Самый маленький оставил на ладони свой бубенчик.','Серебряный бубенчик'],
  ['bird','Голубиная почта','На скамейке сидит ваш знакомый голубь из лужи. К лапке привязана записка «Доставка за одну крошку».','Отправить привет Никите','Голубь улетел. Через минуту прилетел ответ «Аня, ты поела?» Почерк подозрительно похож на львиный.','Спросить про Льва','Голубь деловито записал «Лучший друг. Очень шуршит. Беречь от дождя».','Пёрышко почтальона'],
  ['book','Забытая закладка','В книжном шкафу во дворе лежит том без последней страницы. Внутри карандаш и начало фразы «И тогда они…»','…открыли книжную лавку','На последней странице появился адрес лавки, а между строк — крошечный спящий Лев.','…пошли гулять дальше','Вместо точки появилась тропинка. Даже у книг бывают прогулки без конца.','Книжка с продолжением'],
  ['star','Звезда на проводе','С гирлянды сорвались три огонька. Верни их в порядке ночного неба. Сначала закат, за ним сумерки, потом полночь.','Закат','Сумерки','Полночь','Над улицей вспыхнула целая россыпь звёзд. Одна маленькая осталась у Льва на носу.','Звёздочка гирлянды'],
  ['key','Ключ от города','У калитки ключ и записка сторожа. «Мой дом стоит у воды, у него один глаз, а по ночам он подмигивает кораблям».','Маяк','Дом с печкой','Книжная лавка','В окошке маяка зажёгся свет. Сторож забрал ключ, а вам подарил его маленькую копию.','Латунный ключик'],
  ['envelope','Письмо из будущего','Из ящика выпал конверт со знакомым почерком. На нём «Тем, кто идёт сейчас по снегу».','Прочитать вслух','«Мы всё ещё гуляем вместе. Захватите варежки и не сворачивайте домой слишком рано». Лев бережно разгладил сгиб.','Написать ответ','«Здесь всё хорошо. Лев немного помялся, но держится». Из щели ящика вылетела маленькая бумажная звезда.','Письмо на двоих'],
];
const finds=[
  ['cookie','Пряник в форме льва','Я проверил. Сходство поразительное, особенно в районе ушей.'],
  ['ball','Необыкновенный снежок','Он не тает. По-моему, это всё-таки пенопласт.'],
  ['heart','Сердце из чека','На обороте написано «Два капучино». Знаю я этих двоих.'],
  ['scarf','Шарф для воробья','Воробей сказал, что ему велик. Попросил передать кому-нибудь бумажному.'],
];
const pick=a=>a[Math.floor(Math.random()*a.length)];
const fresh=()=>({food:72,energy:84,bond:0,walk:0,next:220+Math.random()*100,search:0,history:[],finds:[],scarf:false,deck:[]});
const bounded=n=>Math.min(100,Math.max(0,n));
export function createLion({state,player,lion,care,sound,worldHeight,save,available,keys}){
  let pet=state.lionPet??=fresh();
  const hud=document.querySelector('#lion-pocket');
  const alert=document.createElement('div');
  alert.id='lion-encounter';alert.hidden=true;
  alert.innerHTML='<button class="investigate"><canvas width="12" height="10"></canvas><span></span></button><button aria-label="Пройти мимо">✕</button>';
  document.getElementById('game-stage').append(alert);
  const album=document.createElement('button');
  album.id='lion-index';album.className='hud-btn';
  document.querySelector('#walk-stats').after(album);
  const dialog=document.createElement('dialog');
  dialog.id='lion-home';
  dialog.innerHTML=`<header><div><small></small><h2 id="pet-heading"></h2></div><button class="icon-close" aria-label="Закрыть">✕</button></header>
   <div class="lion-view"><canvas width="300" height="116"></canvas></div>
   <div class="pet-meters"></div><p role="status"></p><div class="pet-actions"></div><footer></footer>`;
  dialog.setAttribute('aria-labelledby','pet-heading');document.body.append(dialog);
  const el=q=>dialog.querySelector(q),scene=el('canvas'),c=scene.getContext('2d'),actions=el('.pet-actions'),msg=el('p');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let outdoors=false,pose='idle',prop=null,begin=0,frame,clock=0,phase='follow',idle=0,travel=0,fromAlbum=false;
  let special=0,pendingTime=0;
  function ping(note=659){
    if(!sound.userWantsMusic)return;
    sound.playPianoNote(note,.45,.06);sound.playPianoNote(note*1.25,.4,.045,.09);
  }
  function say(line,mode='idle',item=null){
    msg.textContent=line;pose=mode;prop=item;begin=performance.now();
  }
  function paint(now){
    const age=(now-begin)/1000;
    const brief=['pet','eat','fetch'].includes(pose);
    const settled=brief&&age>1.8;
    paintPocket(c,reduced?1:now/1000,settled?'idle':pose,pet.scarf,settled?null:prop,reduced ? .7 : age,outdoors);
    frame=requestAnimationFrame(paint);
  }
  function button(label,fn,host=actions){
    const b=document.createElement('button');b.textContent=label;b.onclick=fn;host.append(b);return b;
  }
  function resetView(title,tag){
    outdoors=false;
    el('h2').textContent=title;el('small').textContent=tag;
    actions.replaceChildren();el('footer').replaceChildren();el('.pet-meters').replaceChildren();
    el('.lion-view button')?.remove();
    actions.className='pet-actions';
    dialog.scrollTop=0;
  }
  function start(albumMode=false){
    fromAlbum=albumMode;
    if(dialog.open)return;
    for(const key in keys)keys[key]=false;
    dialog.showModal();
    frame=requestAnimationFrame(paint);
  }
  function close(){
    cancelAnimationFrame(frame);dialog.close();hud.blur();
    if(fromAlbum)album.focus();
  }
  el('.icon-close').onclick=close;
  dialog.oncancel=e=>{e.preventDefault();close();};
  dialog.onkeydown=e=>e.stopPropagation();
  function meters(){
    const m=el('.pet-meters');m.replaceChildren();
    for(const [key,name] of [['food','Сытость'],['energy','Бодрость'],['bond','Доверие']]){
      const cell=document.createElement('div');
      const n=Math.round(pet[key]);
      cell.innerHTML=name+' <b>'+n+'</b><i><em style="width:'+n+'%"></em></i>';
      m.append(cell);
    }
  }
  function rank(){
    return pet.bond>=75?'Неразлучные друзья':pet.bond>=30?'Верный спутник':'Знакомимся поближе';
  }
  function scarfButton(){
    button(pet.scarf?'Снять шарф':'Надеть шарф',()=>{
      pet.scarf=!pet.scarf;save();home(pet.scarf?'Красный мне идёт.':'Убрал в карман, чтобы не потерять.');
    });
  }
  function reward(food,energy,bond,joy=false){
    const before=pet.bond;
    pet.food=bounded(pet.food+food);pet.energy=bounded(pet.energy+energy);
    pet.bond=bounded(pet.bond+bond);
    if(joy)care.joy();
    if(before<30&&pet.bond>=30){
      pet.scarf=true;
      msg.textContent+=' За 30 доверия Лев получил красный шарф!';
    }
    if(el('h2').textContent==='Бумажный лев'){
      el('small').textContent=rank();
      if(before<30&&pet.bond>=30)scarfButton();
    }
    meters();sync();save();ping();
  }
  function sync(){
    album.hidden=!state.metLion;
    album.textContent='Дневник Льва · '+pet.history.length+' из '+tales.length+' встреч · '+pet.finds.length+' из '+finds.length+' находок';
    hud.classList.toggle('has-news',pet.pending!=null||pet.food<25||pet.energy<25);
    hud.title=pet.pending!=null?'Лев что-то заметил!':'Бумажный лев · доверие '+pet.bond;
  }
  function home(greeting){
    resetView('Бумажный лев',rank());
    meters();
    say(greeting||(pet.energy<25?'Я просто на секундочку сложу лапки и прикрою глаза…':pet.food<25?'Есть что-нибудь хрустящее? Только не газета, пожалуйста.':'У меня сегодня важное дело. Гулять с тобой.'),pet.energy<25?'sleep':'idle');
    if(pet.pending!=null)button('✦ '+tales[pet.pending][1],adventure).className='pet-gold';
    button('Погладить',()=>{
      say(pick(['Мур-р-р. Ой. Я вообще-то рычу.','Вот тут, за левым ухом. Да, прямо по сгибу!','Аня, а можно ещё одну минуточку?']),'pet');
      reward(0,0,3,true);
    });
    button('Угостить',()=>{
      resetView('Время перекусить','Угощение для Льва');meters();say('Только крошечки. Я сегодня уже съел уголок закладки.');
      for(const [name,food,reply] of [['Пряник · +35',35,'Я начал с хвоста. Своего не трогал, честно.'],['Сухарик · +20',20,'Хрустит громче, чем снег под твоими ботинками.'],['Булочка · +45',45,'Половинку тебе, половинку мне. И ещё половинку мне.']]){
        button(name,()=>{
          if(pet.food>=100){say('Спасибо! Оставим на потом. Я уже круглый.');return;}
          say(reply,'eat','cookie');reward(+food,3,5);
        });
      }
      button('Назад',()=>home());
    });
    button('Играть в снежки',play);
    button('Уложить спать',()=>{
      resetView('Тихий час','Под тёплым шарфом');meters();
      say('Лев свернулся клубком. Во сне он тихонько шуршит и перебирает лапами.','sleep');
      reward(0,55,2);phase='sleep';idle=8;
      button('Разбудить',()=>{idle=0;phase='follow';home('Я всё слышал. Особенно слово «булочка».');});
      button('Пусть поспит',close);
    });
    button('Поговорить',()=>{
      const lines=['Если сложить карту пополам, мы уже у маяка. Проверим?','Видишь мои следы? По ним я всегда найду тебя.','Знаешь, почему я не боюсь снега? Ты носишь меня в самом сухом кармане.'];
      if(isNight())lines.push('Когда весь город спит, слышно, как на небе зажигают звёзды.');
      if(state.heardOrgan)lines.push('В храме я тихонько подпевал. Ты, наверное, думала, что это эхо.');
      if(state.needs[2]<35)lines.push('У тебя нос красный. Я за костёр, но на безопасном расстоянии.');
      say(pick(lines));ping(494);
    });
    button('Искать сокровище',()=>{
      if(pet.search>0){say('Я уже обнюхал этот сугроб. Пройдём ещё '+Math.ceil(pet.search/9)+' шагов, и поищем снова?');return;}
      if(pet.energy<10){say('Сначала хочу немного поспать. Потом всё найду.');return;}
      pet.search=165;
      pose='fetch';special=2.2;phase='search';
      close();save();
    });
    if(pet.bond>=30)scarfButton();
    button('Дневник Льва',journal,el('footer'));
    button('Продолжить прогулку',close,el('footer'));
  }
  function play(){
    if(pet.food<10){say('Сначала подкрепимся? На пустой живот у меня даже хвост не прыгает.');return;}
    if(pet.energy<10){say('Лапы гудят. Дай мне вздремнуть, а потом сыграем.');return;}
    resetView('Поймай снежок','Игра без таймера');meters();
    say('Коснись снежка три раза. Я буду отбивать его хвостом!');
    let hits=0;
    const ball=button('',()=>{
      hits++;ping(420+hits*80);
      if(hits===3){
        ball.remove();home();
        say('Три из трёх! А теперь давай вытряхнем снег из моей гривы.','won');
        reward(-5,-9,10,true);return;
      }
      say('Поймано '+hits+' из 3. Теперь в другую сторону!','fetch');
      ball.style.left=[20,78,32][hits]+'%';ball.style.top=[52,32,25][hits]+'%';
    },el('.lion-view'));
    ball.setAttribute('aria-label','Поймать снежок');ball.className='catch-ball';ball.focus();
    button('Вернуться',()=>home());
  }
  function journal(){
    resetView('Дневник Льва',pet.history.length+' / 8 встреч · '+pet.finds.length+' / 4 находок');
    say('Я записываю наши истории на внутренней стороне гривы. Нажми на сувенир, чтобы вспомнить, как всё было.');
    actions.classList.add('souvenirs');
    const entries=[...pet.history.map(({id,ending})=>[tales[id][0],tales[id].at(-1),ending]),
      ...pet.finds.map(id=>finds[id])];
    if(!entries.length)say('Пока пусто. Пройдись со мной по городу или отправь меня на поиски сокровища.');
    for(const [item,label,text] of entries){
      const b=button(label,()=>{outdoors=tales.some(t=>t[0]===item);say(text,'idle',item);});
      const art=document.createElement('canvas');art.width=12;art.height=10;
      stamp(art.getContext('2d'),item,6,5);b.prepend(art);
    }
    if(!fromAlbum)button('Ко Льву',()=>home(),el('footer'));
    button(fromAlbum?'В Альбом':'На улицу',close,el('footer'));
  }
  function adventure(){
    if(pet.pending==null||special>0)return;
    const id=pet.pending, [item,title,intro,a,b,d,e]=tales[id];
    resetView(title,'Встреча на прогулке');outdoors=true;start();say(intro,'idle',item);
    const complete=ending=>{
      if(!pet.history.some(x=>x.id===id))pet.history.push({id,ending});
      pet.pending=null;pendingTime=0;alert.hidden=true;
      resetView(tales[id].at(-1),'В дневнике Льва · '+pet.history.length+' / 8');
      outdoors=true; say(ending,'won',item);reward(0,4,8,true);
      button('На улицу',close);button('Дневник Льва',journal);
    };
    if(id===2||id===5){
      const sequence=[a,b,d];let current=0;
      for(const label of (id===2?[b,a]:[d,a,b]))button(label,()=>{
        ping(id===2&&label===b?880:440);
        if(label!==sequence[current]){
          current=0;say('Попробуем с начала. '+intro,'idle',item);return;
        }
        if(++current===3)complete(e);
        else say(intro+'  ·  '+current+' / 3','idle',item);
      });
    }else if(id===6){
      for(const label of [d,b,a])button(label,()=>label===a?complete(e):say('Там темно. Кто же подмигивает кораблям ночью?','idle',item));
    }else{
      button(a,()=>complete(b));button(d,()=>complete(e));
    }
    button('Пройти мимо',()=>{skip();close();},el('footer')).className='pass-by';
  }
  function skip(){
    pet.pending=null;pendingTime=0;alert.hidden=true;sync();save();
  }
  function discover(){
    if(!pet.deck.length){
      const unseen=tales.map((_,i)=>i).filter(i=>!pet.history.some(x=>x.id===i));
      pet.deck=unseen.length?unseen:tales.map((_,i)=>i);
    }
    const pool=pet.deck.filter(i=>i!==pet.last);
    const id=pick(pool.length?pool:pet.deck);
    pet.deck=pet.deck.filter(n=>n!==id);pet.last=id;
    pet.pending=id;pet.walk=0;pet.next=420+Math.random()*400;
    pendingTime=0;save();sync();ping();
  }
  function open(){
    if(!state.metLion||!available()||care.paused||dialog.open||special>0)return;
    start();home();
  }
  hud.onclick=open;
  album.onclick=()=>{start(true);journal();};
  alert.firstElementChild.onclick=adventure;
  alert.lastElementChild.onclick=skip;
  function step(dist){
    if(!state.metLion||!dist)return;
    travel+=dist;pet.walk+=dist;pet.search=Math.max(0,pet.search-dist);
    const wasLow=pet.food<25||pet.energy<25;
    pet.food=bounded(pet.food-dist*.016);
    pet.energy=bounded(pet.energy-dist*.012);
    if(!wasLow && (pet.food<25||pet.energy<25))sync();
  }
  function update(dt,visible){
    hud.hidden=!visible||!state.metLion;
    if(hud.hidden||!available()||care.paused||document.hidden||pet.pending==null||special)alert.hidden=true;
    if(hud.hidden||!available()||care.paused||document.hidden){travel=0;return;}
    clock+=dt;
    idle=travel>0?0:idle+dt;
    if(special>0){
      special=Math.max(0,special-dt);
      if(special<=0){
        const left=finds.map((_,i)=>i).filter(i=>!pet.finds.includes(i));
        const id=pick(left.length?left:[0,1,2,3]);
        if(!pet.finds.includes(id))pet.finds.push(id);
        phase='follow';start();home();
        say(finds[id][2]+' В дневнике — '+finds[id][1].toLowerCase()+'.','won',finds[id][0]);
        reward(-3,-8,6,true);return;
      }
    }else if(idle>7){
      phase='sleep';const low=pet.energy<25;pet.energy=bounded(pet.energy+dt*1.6);
      if(low && pet.energy>=25)sync();
    }else if(idle>3&&idle<4)phase='roll';
    else if(travel && Math.sin(clock*1.7)>.83)phase='bounce';
    else phase='follow';
    const dx=phase==='search'?Math.sin(clock*5)*45:-player.dir*(17+Math.sin(clock*2)*4);
    const dy=phase==='search'?Math.cos(clock*5)*20:3+Math.sin(clock*2.7)*3;
    const tx=Math.max(10,Math.min(470,player.x+dx)),ty=Math.max(124,Math.min(worldHeight-35,player.y+dy));
    const k=1-Math.exp(-dt*6);
    lion.x+=(tx-lion.x)*k;lion.y+=(ty-lion.y)*k;
    if(travel && pet.walk>=pet.next && !special && (pet.pending==null || pendingTime>18))discover();
    travel=0;
    if(pet.pending!=null&&!special){
      if(!pendingTime){
        const t=tales[pet.pending],mark=alert.querySelector('canvas').getContext('2d');
        mark.clearRect(0,0,12,10);stamp(mark,t[0],6,5);
        alert.querySelector('span').textContent=t[1]+'  ›';
      }
      pendingTime+=dt;
      alert.hidden=pendingTime>18||!!player.pendingAction?.stop;
    }
  }
  sync();
  let last=performance.now();
  return {
    step,open,adventure,sync,
    get paused(){return dialog.open;},
    get pending(){return pet.pending!=null;},
    tick(visible){
      const now=performance.now();update(Math.min(.08,(now-last)/1000),visible);last=now;
    },
    draw(ctx,t,leap){
      if(!state.metLion)return drawPaperLionSprite(ctx,lion.x,lion.y,t);
      mapPet(ctx,{x:lion.x,y:lion.y-leap},reduced?0:t,drawPaperLionSprite,reduced?'follow':phase,pet.scarf,
        pet.pending!=null?tales[pet.pending][0]:null);
    },
    reset(){pet=state.lionPet=fresh();special=idle=pendingTime=0;phase='follow';sync();}
  };
}
