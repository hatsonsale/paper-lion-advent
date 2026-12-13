import {vignette,sparkle} from './rescueArt.js?v=48';
import {icon,artist} from './careArt.js?v=48';

const stories=[
  ['Мандариновая забастовка','Сытость',[
    ['Аня','Всё. Объявляю забастовку. Дальше иду только в направлении еды.'],
    ['Бумажный лев','Одну секундочку. Я кое-что приберёг на случай очень долгой прогулки.'],
    ['Аня','Мандарин! А я ещё думаю, почему от тебя с утра пахнет Новым годом.'],
    ['Бумажный лев','Тебе все дольки. А мне, пожалуйста, вот эту шапку. Как я тебе?']]],
  ['Пять минуточек','Энергия',[
    ['Аня','Я только глаза прикрою. Если что, я всё слышу…'],
    ['Бумажный лев','Тихо, снег. Мы здесь немножко поспим. Подоткну плед, чтобы не дуло.'],
    ['Ане снится','В Москве выпал сахар. По Тверской едут чашки кофе. Одна остановилась и ждёт её.'],
    ['Аня','Мне такой сон снился! Лев, а ты всё это время рядом сидел?']]],
  ['Ледяная Аня','Тепло',[
    ['Бумажный лев','Ой. Я же всего на секунду отвернулся. Ань, моргни, если меня слышишь!'],
    ['Бумажный лев','Две веточки, одна искра… Отлично. А я, пожалуй, встану подальше. Я всё-таки бумажный.'],
    ['Аня','Кажется, оттаяла левая бровь. Ещё чуть-чуть… Ой, лёд за воротник!'],
    ['Аня','Наконец-то я могу пошевелить пальцами. Давай ещё погреем ладошки и пойдём.']]],
  ['Уже бегу','Настроение',[
    ['Аня → Никите','Мне грустно.'],
    ['Никита → Ане','Уже бегу!'],
    ['Аня','Серьёзно бежит. В одной толстовке. И где он только успел найти цветы?'],
    ['Никита','Иди сюда. Можем ничего не говорить. Давай я просто тебя обниму.']]],
  ['Жизнь удалась','Счастливая Аня',[
    ['Аня','Я сыта, мне тепло, я выспалась. И ты рядом. А можно запомнить, как мне сейчас хорошо?'],
    ['Бумажный лев','Уже вклеил этот момент в Альбом. Спорим, ты сейчас даже меня обгонишь?']]],
];
const order=[0,2,1,3];
const art=[0,2,1,3,4];
const melody=[74,78,81,83,81,78,76,74,71,74,78,81,79,78,76,73];
function chime(sound,notes,volume=.05){
  if(!sound.userWantsMusic)return;
  notes.forEach((m,i)=>sound.playPianoNote(440*2**((m-69)/12),.65,volume,i*.12));
}
function rumble(sound){
  if(!sound.userWantsMusic||!sound.ctx)return;
  const c=sound.ctx,o=c.createOscillator(),g=c.createGain(),t=c.currentTime;
  o.type='triangle';o.frequency.setValueAtTime(131,t);
  o.frequency.linearRampToValueAtTime(65,t+.22);o.frequency.linearRampToValueAtTime(103,t+.48);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.09,t+.1);
  g.gain.linearRampToValueAtTime(0,t+.57);o.connect(g).connect(c.destination);o.start();o.stop(t+.6);
}

export function createRescues({state,sound,save,refresh,available,hud,reduced}){
  const dlg=document.createElement('dialog');
  dlg.id='winter-story';
  dlg.setAttribute('aria-labelledby','story-title');
  dlg.innerHTML=`<header><div><small></small><h2 id="story-title"></h2></div><button class="icon-close" aria-label="Пропустить сценку">✕</button></header>
    <canvas width="320" height="150" aria-hidden="true"></canvas>
    <div class="story-progress"><i></i></div>
    <section aria-live="polite"><strong></strong><p></p></section>
    <footer><span></span><button class="btn-ghost">Пауза</button><button class="btn-primary">Дальше</button></footer>`;
  document.body.append(dlg);
  const el=q=>dlg.querySelector(q),ctx=el('canvas').getContext('2d');
  const memories=document.createElement('div');
  memories.id='winter-memories';
  document.getElementById('album-grid').before(memories);
  let frame,rest=0,fatigue=0,grumble=0,remark='',remarkTime=0;
  let mode=false,happyTime=0,nextNote=0,note=0,themePlaying=false;
  if(!Array.isArray(state.winterStories))state.winterStories=[];
  function music(on){
    if(on===themePlaying)return;
    themePlaying=on;
    if(on){
      clearTimeout(sound.resumeTimer);
      sound.stopMusic(true);note=0;nextNote=0;
    }else if(sound.userWantsMusic&&!sound.isPlaying) sound.startMusic();
  }
  function show(id,replay=false){
    if(dlg.open)return;
    const [title,stat,lines]=stories[id];
    let beat=0,elapsed=0,last=performance.now(),paused=false;
    const duration=4100;
    const pause=el('.btn-ghost'),next=el('.btn-primary');
    dlg.dataset.story=String(id);
    el('small').textContent=replay?'Из Альбома':id===4?'Секретное достижение':stat+' · 0 из 100';
    el('h2').textContent=title;
    el('footer span').textContent=replay?'Повтор':id===4?'Быстрый шаг · 45 с':stat+' +55';
    function line(){
      const [name,text]=lines[beat];
      el('strong').textContent=name;
      el('p').textContent=text;
      next.textContent=beat===lines.length-1?(replay?'В Альбом':'Дальше по тропе'):'Дальше';
      const tones=[[50,55,62],[62,57,54],[83,81,78],[76,83],[74,78,81,86]][id];
      if(beat===0||beat===lines.length-1)chime(sound,beat===0?tones:[62,69,74,78]);
      if(id===3&&beat===1)chime(sound,[81,88]);
      if(id===2&&beat===2)chime(sound,[86,83,90]);
    }
    function finish(){
      if(!dlg.open)return;
      cancelAnimationFrame(frame);
      dlg.close();
      if(replay)return;
      if(!state.winterStories.includes(id))state.winterStories.push(id);
      if(id===4){
        happyTime=45000;mode=true;hud.classList.add('radiant');
      }else{
        state.needs[id]=55;
        rest=fatigue=grumble=remarkTime=0;
      }
      refresh();save();
    }
    function advance(){
      if(beat===lines.length-1){finish();return;}
      elapsed=0;beat++;line();
    }
    function render(now){
      if(!paused&&!document.hidden)elapsed+=Math.min(100,now-last);
      last=now;
      if(elapsed>=duration)advance();
      if(!dlg.open)return;
      const f=elapsed/duration;
      vignette(ctx,art[id],beat,reduced ? 0.78 : f,reduced?1:beat*4.1+elapsed/1000);
      el('i').style.width=(beat+f)/lines.length*100+'%';
      frame=requestAnimationFrame(render);
    }
    pause.textContent='Пауза';
    pause.onclick=()=>{paused=!paused;pause.textContent=paused?'Продолжить':'Пауза';};
    next.onclick=advance;
    el('.icon-close').onclick=finish;
    dlg.oncancel=e=>{e.preventDefault();finish();};
    dlg.onkeydown=e=>{e.stopPropagation();if(e.repeat&&['Space','Enter'].includes(e.code))e.preventDefault();};
    dlg.showModal();next.focus({preventScroll:true});line();render(last);
  }
  function album(){
    memories.replaceChildren();
    for(const i of [4,...order]){
      if(!state.winterStories.includes(i))continue;
      const b=document.createElement('button');
      b.textContent=(i===4?'★ ':'▷ ')+stories[i][0];
      b.title='Посмотреть ещё раз';
      b.onclick=()=>show(i,true);
      memories.append(b);
    }
  }
  function update(ms){
    const v=state.needs.map(Math.round);
    const outside=available()&&!document.hidden;
    if(!outside||dlg.open){music(false);return;}
    const zero=order.find(i=>v[i]===0);
    if(zero!==undefined){music(false);show(zero);return;}
    if(v.every(n=>n===100)){
      if(!mode){
        if(!state.winterStories.includes(4)){show(4);return;}
        happyTime=45000;mode=true;hud.classList.add('radiant');
      }
    }else mode=false;
    if(happyTime>0){
      happyTime=Math.max(0,happyTime-ms);
      if(!happyTime)hud.classList.remove('radiant');
    }
    music(happyTime>0 && sound.userWantsMusic);
    if(themePlaying){
      if(sound.isPlaying)sound.stopMusic(true);
      nextNote-=ms;
      if(nextNote<=0){
        const m=note++%melody.length;
        chime(sound,[melody[m]],.055);
        if(m%4===0)chime(sound,[[50,47,43,45][m/4]],.045);
        nextNote=315;
      }
    }
    rest=Math.max(0,rest-ms);
    remarkTime=Math.max(0,remarkTime-ms);
    if(v[0]<=30 || v[3]<=30){
      grumble-=ms;
      if(grumble<=0){
        if(v[0]<=30)rumble(sound);
        remark=v[3]<=30?'Даже у тучки есть планы на вечер. А у меня?':'Это не трамвай. Это у меня в животе.';
        remarkTime=3100;grumble=22000;
      }
    }else grumble=0;
    if(v[1]<=15){
      fatigue+=ms;
      if(fatigue>=8500){rest=850;fatigue=0;}
    }else fatigue=rest=0;
  }
  return {
    album,update,show,
    get paused(){return dlg.open;},
    get resting(){return rest>0;},
    get radiant(){return happyTime>0;},
    get remark(){return remarkTime?remark:'';},
    reset(){state.winterStories=[];mode=false;rest=fatigue=happyTime=remarkTime=grumble=0;hud.classList.remove('radiant');music(false);},
    suspend(){music(false);}
  };
}

export function details(c,p,v,t,radiant,rest){
  const {box:r}=artist(c),x=Math.round(p.x),y=Math.round(p.y);
  if(v[2]<=30.49)r('#ef7171',x-1+p.dir,y-13,2,2);
  if(rest){
    for(const side of [-1,1]) r('#de8258',x+side*3-1,y-15+Math.sin(t*.5),3,3);
  }
  if(v[3]<=15.49){
    r('#905052',x-1,y-12,3,1);r('#905052',x-2,y-11,1,1);r('#905052',x+2,y-11,1,1);
    const h=y-47+Math.sin(t/24)*2;
    r('#536183',x-13,h,26,6);r('#637498',x-9,h-4,17,7);r('#8594b5',x-5,h-6,9,3);
    for(let i=0;i<6;i++)r('#5e93c9',x-11+i*4,h+7+(i*7+t/3)%10,1,3);
  }
  if(radiant){
    for(let j=0;j<9;j++)sparkle(r,x+Math.cos(t/30+j*7)*17,y-5-(t/4+j*9)%30,j%2+1);
    for(let i=0;i<3;i++)icon(c,3,x-12+i*9,Math.round(y-37+Math.sin(t/9+i)*2));
  }
}
export function frost(c,w,h,t){
  const {box:r}=artist(c);
  c.save();
  for(let corner=0;corner<4;corner++){
    c.setTransform(corner%2?-1:1,0,0,corner>1?-1:1,corner%2?w:0,corner>1?h:0);
    for(let i=0;i<95;i++){
      const n=1+Math.round((1-i/95)*(7+Math.sin(i*.42)*3));
      r('#defaffb0',i,0,1,n);r('#defaffb0',0,i,n,1);
    }
    for(let j=0;j<3;j++)for(let i=0;i<42;i++){
      const x=6+i*(j+1)*.66,y=6+i*(3-j)*.66;
      r('#e2fcffbb',x,y,2,2);
      if(i%9===3)for(let k=0;k<8;k++){
        r('#c2efffcc',x+k,y,1,1);r('#c2efffcc',x,y+k,1,1);
      }
    }
    sparkle(r,18,41,3+Math.round(Math.sin(t/21)),"#f5fbff");
  }
  c.restore();
}
