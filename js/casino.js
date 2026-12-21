import {newRound,record,progress,total} from './challenges.js?v=73';
import {places,paint,captions} from './casinoArt.js?v=73';
import {wheel,red,bets,roulette,deal,score,showdown,reels,prize,symbols} from './tables.js?v=72';
const message='я вообще хотел сегодня просто сделать казино, потому что двадцать одно очко и всё такое.\n\nа потом прочитал твоё окошко и подумал, что мне в этом году и так довольно сильно повезло.';
const welcome=[['Лев','Аня, сегодня самый короткий день в году.'],['Аня','И что?'],['Лев','А ночь самая длинная. Надо же как-то её провести.'],['Охранник','Добрый вечер. Вам 21 фишка. В VIP-зал пустим за три отметки. У каждого стола своё задание. Береги фишки!']];
const clamp=(v,a,b)=>Math.max(a,Math.min(v,b));
export function casino({state,save,sound,finish,leave}){
  const f=state.casino21??={chips:21,played:[],group:0,turned:[],intro:0,done:false};
  f.quest??=newRound();
  const dlg=document.createElement('dialog');dlg.id='casino21';dlg.setAttribute('aria-label','Ставки сделаны');
  dlg.innerHTML='<header><b>♦ CASINO 21</b><span></span><button class="music"></button><button class="exit" aria-label="На карту">✕</button></header><canvas width="600" height="340" tabindex="0" aria-label="Игровой зал"></canvas><section><h2></h2><p aria-live="polite"></p><aside></aside><nav></nav><footer></footer></section>';
  document.body.append(dlg);
  const el=q=>dlg.querySelector(q),canvas=el('canvas'),c=canvas.getContext('2d'),nav=el('nav'),footer=el('footer');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hero={x:300,y:279,dir:1,moving:false},held=new Set();
  const g={f,hero,age:0,bet:1,near:-1,reels:[0,1,7],hand:null,n:null,mode:'',settled:false,busy:false};
  let t=0,last=performance.now(),frame,target=null,job=null,pick=21,kind=0,muted=!sound.userWantsMusic,beat=0,next=0;
  clearTimeout(sound.resumeTimer);sound.stopMusic(true);sound.ensureContext();
  function note(n,d=.3,v=.045){if(!muted)sound.playPianoNote(440*2**((n-69)/12),d,v);}
  function jazz(){
    if(muted||document.hidden||['sun','dawn'].includes(g.mode)||t<next)return;
    const chord=[[50,53,57,60],[43,53,59,64],[48,52,55,59],[45,55,61,65]][Math.floor(beat/8)%4];
    const b=beat%8;
    if(b%2===0)note(chord[0]+[0,7,12,7][b/2]-12,.59,.048);
    if([0,3,6].includes(b))chord.slice(1).forEach(n=>note(n,.75,.023));
    if([1,4,7].includes(b))note(chord[1+beat%3]+12,.35,.017);
    next=t+(b%2?.205:.415);beat++;
  }
  function status(){
    el('header span').textContent='◉ '+f.chips+'  ·  VIP '+f.played.length+'/3';
    el('.music').textContent=muted?'Звук выкл.':'Звук вкл.';
  }
  function page(id,title,text){
    target=null;hero.moving=false;held.clear();g.mode=id;g.age=reduced&&id==='dawn'?4:0;g.near=-1;
    dlg.dataset.stage=id;el('h2').textContent=title;el('p').textContent=text;
    el('aside').textContent=progress(f,id);
    nav.replaceChildren();footer.replaceChildren();status();canvas.focus({preventScroll:true});dlg.scrollTop=0;
  }
  function btn(label,fn,host=nav,primary=false){
    const b=document.createElement('button');b.textContent=label;b.onclick=fn;
    if(primary)b.className='main';host.append(b);return b;
  }
  function back(){btn('В зал',hall,footer);}
  function intro(){
    page('intro',...welcome[f.intro]);btn(f.intro===3?'Войти в зал':'Дальше',()=>{f.intro++;save();f.intro<4?intro():hall();},nav,true);
  }
  const unlocked=()=>f.played.length===3;
  function hall(){
    page('hall',unlocked()?'Никита ждёт в VIP-зале':'Сыграй за тремя столами',unlocked()?'Подойди к золотой двери в центре.':'Коснись стола или подойди стрелками и нажми пробел. Выполни три задания для доступа в VIP-зал.');
    places.forEach(([id,label],i)=>{
      const done=f.played.includes(id);
      const q=f.quest;
      const count=[q.high+'/2',q.bets.length+'/3',q.seen.length>=5?q.spins+'/3':q.seen.length+'/5'];
      btn((done?'✓ ':'')+label+(!done&&i<3?' '+count[i]:''),()=>walk(i),nav,unlocked()?i===4:!done&&i<3);
    });
    if(f.done&&!f.replaying){
      btn('Встретить рассвет',dawn,footer);
      btn('Новый круг',()=>{
        page('again','Сыграем ещё раз?','Звезда и фишки останутся. Начнём задания и карты-воспоминания заново.');
        btn('Начать заново',()=>{
          if(f.hand){f.chips+=f.hand.bet;delete f.hand;}
          Object.assign(f,{replaying:true,quest:newRound(),played:[],group:0,turned:[]});save();hall();
        },nav,true);back();
      },footer);
    }
  }
  function walk(i){
    const [,,x,,y]=places[i];target={x,y,i};held.clear();canvas.focus({preventScroll:true});
  }
  function move(dt){
    const arrow=(a,b)=>Number(held.has(a)||held.has(b));
    let dx=arrow('ArrowRight','KeyD')-arrow('ArrowLeft','KeyA'),dy=arrow('ArrowDown','KeyS')-arrow('ArrowUp','KeyW');
    if(target){dx=target.x-hero.x;dy=target.y-hero.y;}
    const len=Math.hypot(dx,dy),delta=dt*200;
    if(target&&len<=delta+1){
      const {x,y,i}=target;target=null;Object.assign(hero,{x,y,moving:false});
      if(i>=0){visit(i);return;}
    }
    hero.moving=!!len;
    if(len){
      hero.x=clamp(hero.x+delta*dx/len,25,575);hero.y=clamp(hero.y+delta*dy/len,109,315);
      if(dx)hero.dir=Math.sign(dx);
    }
    const i=places.findIndex(([,,x,,,y])=>Math.hypot(x-hero.x,y-hero.y)<39);
    if(i!==g.near){g.near=i;el('h2').textContent=i>=0?places[i][1]+' · Пробел':unlocked()?'Никита ждёт в VIP-зале':'Сыграй за тремя столами';}
  }
  function visit(i){
    if(i===4){
      if(!unlocked()){el('p').textContent='Охранник ждёт отметки. Осталось сыграть — '+places.slice(0,3).filter(a=>!f.played.includes(a[0])).map(a=>a[1]).join(', ')+'.';return;}
      if(f.group===4)lastHand();else memories();
    }else if(i===3)bar();
    else table(i);
  }
  function bar(){
    page('bar','За барной стойкой','Никита: если пять раз выпало красное, теперь-то точно чёрное.\nБармен: молодой человек, вы в прошлый раз то же самое говорили.');
    ['Вишнёвый коктейль','Тёмное пиво','Вода с лаймом'].forEach((v,i)=>btn(v,()=>{
      g.sway=i<2&&!reduced?t+15:0;note(72);
      el('p').textContent=['Аня: а можно ещё одну вишенку? Лев мою забрал.','Никита: ну вот. Теперь фишек вдвое больше.','Аня: теперь всё на месте. И Никита снова один.'][i];
    }));back();
  }
  function table(i){
    if(f.hand&&i===0){g.hand=f.hand;g.bet=g.hand.bet;g.settled=false;play();return;}
    g.hand=null;g.bonus=false;g.settled=false;g.bet=Math.min(g.bet,f.chips||1);
    page(places[i][0],places[i][1],[
      'Ближе к 21 без перебора. Туз даёт 1 или 11. Лев берёт до 17. Блэкджек платит 3 к 2 с округлением вверх.',
      'Выбери цвет, чётность или число. Ноль выигрывает только при точной ставке. Никита советует чёрное.',
      'Пара удваивает ставку. Три одинаковых дают ×9. Три Сильвы запускают бонусный раунд.'
    ][i]);
    if(f.chips===0){
      el('p').textContent='Лев: тут один посетитель оставил фишки. Рыжий такой, бумажный. Забирай.';
      btn('Получить 21 фишку',()=>{f.chips=21;save();table(i);},nav,true);back();return;
    }
    for(const n of [1,3,5]){
      const b=btn('◉ '+n,()=>{g.bet=n;table(i);});
      b.disabled=n>f.chips;b.setAttribute('aria-pressed',String(n===g.bet));
    }
    if(i===1){
      bets.forEach((v,j)=>btn(v,()=>{kind=j;table(i);}).setAttribute('aria-pressed',String(j===kind)));
      if(kind===4){
        const select=document.createElement('select');select.setAttribute('aria-label','Число рулетки');
        for(let n=0;n<=36;n++)select.add(new Option(String(n),String(n),false,n===pick));
        select.onchange=()=>{pick=Number(select.value);};nav.append(select);
      }
    }
    btn(['Раздать','Крутить рулетку','Потянуть рычаг'][i],()=>start(i),footer,true);back();
  }
  function wait(seconds,fn){
    g.busy=true;g.age=0;g.p=0;job={duration:reduced?.12:seconds,fn};
    for(const b of dlg.querySelectorAll('section button,select'))b.disabled=true;
  }
  function start(i){
    note(55);
    if(i===0){
      f.chips-=g.bet;g.hand=f.hand=deal(g.bet);save();play();return;
    }
    if(i===1){
      g.n=wheel[Math.floor(Math.random()*37)];
      wait(2.4,()=>settle(roulette(g.n,kind,pick)*g.bet,'Выпало '+g.n+' · '+(g.n===0?'зелёное':red(g.n)?'красное':'чёрное')));
    }else{
      g.reels=reels();
      wait(1.7,()=>{
        g.bonus=prize(g.reels)===21;
        if(g.bonus){
          const bonus=1+Math.floor(Math.random()*5);
          el('p').textContent='Сильва сбивает фишки со стойки!';
          wait(1.5,()=>settle(21*g.bet+bonus,'Сильва принесла ещё '+bonus+' фишек'));
        }else settle(prize(g.reels)*g.bet,g.reels.map(n=>symbols[n]).join(' · '));
      });
    }
  }
  function play(){
    const b=g.hand,a=score(b.anya);
    page('blackjack','У Ани '+a,'Лев: я умею считать. До двадцати одного.');
    if(a>=21||score(b.lion)===21){wait(.8,reveal);return;}
    btn('Ещё карту',()=>{b.anya.push(b.deck.pop());save();note(65);play();},nav,true);
    btn('Хватит',reveal);
    if(b.anya.length===2&&b.bet<=f.chips)btn('Удвоить',()=>{
      f.chips-=b.bet;b.bet*=2;g.bet=b.bet;b.anya.push(b.deck.pop());reveal();
    });
    back();
  }
  function reveal(){
    const b=g.hand,delta=showdown(b);f.chips+=b.bet;delete f.hand;
    settle(delta,(score(b.anya)>21?'Перебор. ':score(b.anya)===21&&b.anya.length===2?'Блэкджек! ':'')+'Аня '+score(b.anya)+' · Лев '+score(b.lion));
  }
  function settle(delta,label){
    const id=g.mode,i=places.findIndex(p=>p[0]===id);
    f.chips+=delta;
    record(f,id,g.hand,kind,g.reels);
    g.settled=true;g.delta=delta;save();note(delta>0?79:58);
    const done=f.played.includes(id);
    page(id,delta===0?'Ничья':(delta>0?'+':'')+delta+' ◉',label+(unlocked()?' · VIP-зал открыт':''));
    if(!done){
      if(i===1){
        const next=[0,1,2].find(k=>!f.quest.bets.includes(k));
        kind=2*next;
      }
      btn('Ещё партию',()=>table(i),nav,true);back();
    }else{
      btn(unlocked()?'К Никите':'В зал',()=>{hall();if(unlocked())walk(4);},nav,true);
      btn('Ещё партию',()=>table(i));if(unlocked())back();
    }
  }
  function lastHand(){
    const q=f.quest;
    if(q.solved){sun();return;}
    const sum=total(q),full=q.chosen.length===3;
    page('puzzle','Последняя раздача',full?(sum===21?'Никита: ровно двадцать одно. А теперь переверни последнюю карту.':
      (sum>21?'Перебор на '+(sum-21):'Не хватает '+(21-sum))+'. Коснись выбранной карты, чтобы убрать её.'):
      'Никита: выбери три дня декабря, чтобы в сумме получился 21. Считать будем по номерам карт.');
    for(const n of q.cards){
      const on=q.chosen.includes(n);
      const b=btn(String(n),()=>choose(n));b.setAttribute('aria-pressed',String(on));b.disabled=full&&!on;
    }
    if(full&&sum===21)btn('Карта №21',()=>{q.solved=true;save();sun();},footer,true);
    else if(q.chosen.length)btn('Снять карты',()=>{q.chosen=[];save();lastHand();},footer);
    back();
  }
  function choose(n){
    const q=f.quest;
    if(q.chosen.includes(n))q.chosen=q.chosen.filter(a=>a!==n);
    else if(q.chosen.length<3)q.chosen.push(n);
    else return;
    note(54+n);save();lastHand();
  }
  function memories(){
    const a=5*f.group;
    g.last=f.turned.at(-1);
    page('vip','Двадцать карт до рассвета',a===0?'Никита: деньги убери. Давай посмотрим, что нам выпало за эти двадцать дней.':'Можно переворачивать карты по одной или открыть весь ряд.');
    const ready=f.turned.length===5;
    for(let i=a;i<a+5;i++)btn((f.turned.includes(i)?'✓ ':'')+(i+1),()=>flip(i));
    if(ready)btn(a===15?'Последняя раздача':'Следующий ряд',()=>{
      f.group++;f.turned=[];save();if(f.group===4)lastHand();else memories();
    },footer,true);
    else btn('Открыть ряд',()=>{f.turned=[a,a+1,a+2,a+3,a+4];save();note(71);memories();},footer,true);
    back();
  }
  function flip(i){
    if(!f.turned.includes(i)){f.turned.push(i);save();memories();}
    g.last=i;el('p').textContent=(i+1)+' декабря · '+captions[i];note(60+i%12);
  }
  function sun(){
    page('sun','Никита','Осталась одна. Эту тебе.');
    btn('Перевернуть карту',dawn,nav,true);back();
  }
  function dawn(){
    f.replaying=false;
    if(!f.done){f.done=true;finish();save();}
    page('dawn','★ Станция №21 пройдена',message);
    btn('На карту',exit,nav,true);btn('Вернуться в зал',hall);
    btn('Пересмотреть карты',()=>{f.group=0;f.turned=[];f.quest.solved=false;f.quest.chosen=[];save();memories();},footer);
  }
  canvas.onpointerdown=e=>{
    const rect=canvas.getBoundingClientRect(),x=600*(e.clientX-rect.left)/rect.width,y=340*(e.clientY-rect.top)/rect.height;
    canvas.focus({preventScroll:true});
    if(g.mode==='hall'){
      const i=places.findIndex(([,,a,b])=>Math.abs(x-a)<75&&y>=b-57&&y<=b+35);
      if(i>=0)walk(i);else target={x:clamp(x,25,575),y:clamp(y,109,315),i:-1};
    }else if(g.mode==='puzzle'&&y>=90&&y<=235){
      const j=Math.round((x-65)/94);
      if(j>=0&&j<6)choose(f.quest.cards[j]);
    }else if(g.mode==='vip'&&y>=113&&y<=248){
      const j=Math.round((x-88)/106);
      if(j>=0&&j<5)flip(5*f.group+j);
    }else if(g.mode==='sun'&&Math.abs(x-300)<68&&Math.abs(y-179)<90)dawn();
    else if(g.mode==='intro')el('.main').click();
  };
  function escape(){
    if(g.busy)return;
    if(['intro','hall','dawn'].includes(g.mode))exit();else hall();
  }
  dlg.onkeydown=e=>{
    e.stopPropagation();
    if(e.code==='Escape'){e.preventDefault();if(!e.repeat)escape();return;}
    if(g.mode==='hall'&&/^(Arrow(Left|Right|Up|Down)|Key[WASD])$/.test(e.code)){
      e.preventDefault();held.add(e.code);target=null;canvas.focus();return;
    }
    if(e.target===canvas&&!e.repeat&&['Enter','Space'].includes(e.code)){
      e.preventDefault();
      if(g.mode==='hall'){if(g.near>=0)visit(g.near);}
      else el('.main')?.click();
    }
  };
  dlg.onkeyup=e=>held.delete(e.code);
  function blur(){held.clear();target=null;}
  function exit(){
    if(g.busy){
      while(job){const fn=job.fn;job=null;g.busy=false;fn();}
    }
    window.removeEventListener('blur',blur);cancelAnimationFrame(frame);save();dlg.close();dlg.remove();
    if(sound.userWantsMusic)sound.startMusic();leave();
  }
  function loop(now){
    const dt=document.hidden?0:clamp((now-last)/1000,0,.1);last=now;t+=dt;g.age+=dt;
    if(g.mode==='hall')move(dt);
    if(job){
      g.p=Math.min(1,g.age/job.duration);
      if(g.p===1){const fn=job.fn;job=null;g.busy=false;fn();}
    }
    jazz();c.save();
    if(g.sway>t&&g.mode!=='dawn'){c.translate(300,170);c.rotate(.014*Math.sin(t*3));c.scale(1.03,1.03);c.translate(-300,-170);}
    paint(c,reduced?0:t,g);c.restore();
    frame=requestAnimationFrame(loop);
  }
  dlg.oncancel=e=>{e.preventDefault();escape();};
  el('.exit').onclick=exit;
  el('.music').onclick=()=>{muted=!muted;sound.ensureContext();status();};
  window.addEventListener('blur',blur);
  dlg.showModal();if(f.intro<4)intro();else hall();save();frame=requestAnimationFrame(loop);
}
