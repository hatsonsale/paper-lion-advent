import {stops,flood,puzzle,rooftop,opening,tramPoster} from './floodArt.js?v=75';
import {renderer,tools,skies,colors} from './watercolor.js?v=75';
import {clamp} from './detourArt.js?v=66';
const talk=[
 ['Аня','Лев, почему ты в лодке?'],
 ['Лев','Все немного расстроились.'],
 ['Аня','Прямо все?'],
 ['Лев','Особенно Нептун. Вон у кинотеатра Никита. Бери весло.']
];
const stories=[
 ['Я смотрел ролик, где кот и пёс встретились после долгой разлуки. А тут у них мост размыло.','Они встретились. Ну вот, я опять.'],
 ['Я вспомнила, что однажды у меня была целая сосиска.','Теперь у меня целых три. А нет. Теперь две.'],
 ['Я уже третий час объявляю следующую остановку. Схема под дождём разошлась по кусочкам.','Нашлась конечная! Следующая остановка — выставка под открытым небом.'],
 ['Весь вечер играю одну и ту же грустную мелодию. Поможешь придумать ей другое окончание?','А вот это уже можно сыграть и на бис!']
];
const roofTalk=[['Аня','Нептун, прекрати! Это ты всё затопил?'],['Нептун','Угу.'],['Аня','А что случилось?'],['Нептун','Да ничего конкретного. Я вообще-то сел порисовать. А потом как-то слишком много воды добавил.'],['Нептун','Хочешь вместе? Я принёс целое небо. Можешь рисовать прямо на нём.']];
const tasks=[
 ['Мост для двоих','Соедини кота с собакой. Вращай плитки касанием. Мятным подсвечивается путь от кота.'],
 ['Операция «Сосиска»','Проведи Сильву на плоту к трём сосискам. Нажимай на соседние клетки или двигайся стрелками. Льдины обходи.'],
 ['Последний трамвай','Верни схему на место. Нажми на два фрагмента, чтобы поменять их местами. Луна справа вверху.'],
 ['Свет в конце такта','Посмотри, как загораются клавиши. Повтори мелодию в своём темпе.']
];
const notes=['До','Ми','Соль','Ля'],keys=[60,64,67,69];
export function neptuneDay({state,save,sound,finish,leave}){
  const f=state.flood23??={intro:0,saved:[],x:115,y:273,roof:0};
  const dlg=document.createElement('dialog');dlg.id='flood23';dlg.setAttribute('aria-label','Нептун, прекрати');
  dlg.innerHTML='<header><b>23 ДЕКАБРЯ</b><span></span><button class="audio"></button><button class="exit" aria-label="На карту">✕</button></header><canvas width="640" height="360" tabindex="0" aria-label="Затопленный город"></canvas><section><strong></strong><p aria-live="polite"></p><nav></nav><div class="palette"></div><footer></footer></section>';
  document.body.append(dlg);
  const el=q=>dlg.querySelector(q),canvas=el('canvas'),c=canvas.getContext('2d'),nav=el('nav'),palette=el('.palette'),footer=el('footer');
  const held=new Set(),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches,render=renderer();
  const g={saved:f.saved,x:f.x,y:f.y,mode:'',i:0,cam:clamp(f.x-320,0,1420)};
  const pic=f.draft??={sky:0,title:'',strokes:[]};
  const undo=[],redo=[];
  let frame,last=performance.now(),t=0,muted=!sound.userWantsMusic,beat=0,next=0,stroke=null,tool=0,color=0,size=12,playing=false,flashAt=0,melody=0,seqStart=0;
  clearTimeout(sound.resumeTimer);sound.stopMusic(true);sound.ensureContext();
  function note(n,d=.5,v=.05){if(!muted)sound.playPianoNote(440*2**((n-69)/12),d,v);}
  function music(){
    if(muted||t<next||document.hidden||g.mode==='game'&&g.i===3)return;
    const day=g.mode==='opening',line=day?[60,64,67,72,76,72,69,67]:[69,72,76,83,81,76,74,72,65,69,72,79,76,72,67,64];
    if(beat%4===0)note(line[beat%line.length]-24,3,.026);
    note(line[beat++%line.length],day?.93:2.1,.022);next=t+(day?.36:.78);
  }
  const audio=()=>el('.audio').textContent=muted?'Звук выкл.':'Звук вкл.';
  function say(name,text){el('strong').textContent=name;el('p').textContent=text;}
  function stop(){g.target=null;g.moving=false;held.clear();}
  function store(){
    f.x=Math.round(g.x);f.y=Math.round(g.y);
    if(save()===false){el('p').textContent='Не удалось сохранить. Оставь эту вкладку открытой. Картину можно скачать как PNG.';return false;}
    return true;
  }
  function page(id,title,text){
    stop();playing=false;dlg.classList.remove('wide');g.mode=id;dlg.dataset.stage=id;g.since=t;
    for(const n of [nav,palette,footer])n.replaceChildren();
    say(title,text);el('header span').textContent=f.done?'★ Получена':'Крыши  '+f.saved.length+' / 4';
    canvas.setAttribute('aria-label',id==='studio'?'Холст':title);
    canvas.focus({preventScroll:true});dlg.scrollTop=0;store();
  }
  function btn(label,fn,group=nav,primary=false){
    const b=document.createElement('button');b.textContent=label;b.onclick=fn;group.append(b);
    if(primary)b.className='main';return b;
  }
  function back(){btn('В лодку',sea,footer);}
  function intro(){
    page('intro',...talk[f.intro]);btn(f.intro===3?'Оттолкнуться от берега':'Дальше',()=>{f.intro++;if(f.intro<4)intro();else sea();},nav,true);
  }
  function sea(){
    page('sea','Нептун, прекрати',f.saved.length===4?'Вода отступает. Плыви к мастерской Нептуна.':'Подплыви к каждой крыше. Выбери имя или управляй лодкой стрелками. У причала нажми пробел.');
    stops.forEach(([name],i)=>btn((f.saved.includes(i)?'✓ ':'')+name,()=>sail(i),nav,i===(f.saved.length===4?4:stops.findIndex((_,j)=>!f.saved.includes(j)))));
    if(f.roof===roofTalk.length)btn('В мастерскую',studio,footer);
    if(f.done)btn('На выставку',exhibit,footer);
  }
  function sail(i){
    held.clear();canvas.focus({preventScroll:true});g.target={i,x:stops[i][1],y:227+f.saved.length*6};
    say('Держим курс на '+stops[i][2].toLowerCase(),'Лев: '+['кинотеатр работает. Зрители со своими лодками.','вижу два уха. По-моему, это наш маяк.','у трамвая новый маршрут. По воде.','кажется, орган всё ещё играет.','на крыше кто-то с трезубцем.'][i]);
  }
  function cruise(dt){
    const dir=(x,y)=>Number(held.has(x)||held.has(y));
    let dx=dir('ArrowRight','KeyD')-dir('ArrowLeft','KeyA'),dy=dir('ArrowDown','KeyS')-dir('ArrowUp','KeyW');
    if(g.target){dx=g.target.x-g.x;dy=g.target.y-g.y;}
    const d=Math.hypot(dx,dy),delta=dt*(g.target?Math.min(460,195+d*.5):220);
    g.moving=d>0;
    if(g.target&&d<=delta+1){
      const {x,y,i}=g.target;stop();g.x=x;g.y=y;if(i>=0)dock(i);
    }else if(d){g.x=clamp(g.x+delta*dx/d,51,2009);g.y=clamp(g.y+delta*dy/d,202+f.saved.length*10,316);}
    g.cam=clamp(g.x-320,0,1420);
  }
  function dock(i){
    g.i=i;
    if(i===4){
      if(f.saved.length<4){say('Нептун','Я пока отжимаю акварель. Загляни к остальным, ладно?');return;}
      if(f.roof<roofTalk.length)roof();else studio();return;
    }
    page('visit',stops[i][0],stories[i][0]);
    btn(f.saved.includes(i)?'Сыграть ещё раз':'Помочь',game,nav,true);back();
  }
  function roof(){
    page('roof',...roofTalk[f.roof]);btn(f.roof===4?'Взять кисть':'Дальше',()=>{f.roof++;if(f.roof<5)roof();else studio();},nav,true);back();
  }
  function won(){
    if(!f.saved.includes(g.i))f.saved.push(g.i);
    note(79,1.3);page('won',stops[g.i][0],stories[g.i][1]);
    btn(f.saved.length===4?'К Нептуну':'Плыть дальше',()=>{sea();if(f.saved.length===4)sail(4);},nav,true);
  }
  function game(){
    page('game',...tasks[g.i]);g.cursor=0;
    if(g.i===0){
      g.paths=[[2,3],[0,3],[0,2],[1,2],[1,3],[0,1],[2,3],[1,2],[0,1]];
      bridge();
      btn('Повернуть выбранную',()=>turn(g.cursor));btn('Подсказка',()=>say('Лев','От кота сначала вверх, потом направо, дважды вниз, направо и вверх.'));
    }else if(g.i===1){
      Object.assign(g,{dx:0,dy:2,grid:['..#..*.','.*#.#..','.#...#.','...#.#.','.#.#*..'],dir:1,food:[]});
      ['←','↑','↓','→'].forEach((v,j)=>btn(v,()=>dog(...[[-1,0],[0,-1],[0,1],[1,0]][j])));
    }else if(g.i===2){
      g.poster=tramPoster();g.pieces=[4,2,0,5,1,3];g.selected=-1;
      for(let j=0;j<6;j++)btn(j+1,()=>swap(j));
    }else{melody=0;organ();}
    btn('Заново',game,footer);back();
  }
  function bridge(){
    g.lit=new Set();
    if(!g.paths[3].includes(3))return;
    g.lit.add(3);
    for(const i of g.lit)for(const d of g.paths[i]){
      const n=i+[-3,1,3,-1][d];
      if(d===1&&i%3===2||d===3&&i%3===0)continue;
      if(g.paths[n]?.includes((d+2)%4))g.lit.add(n);
    }
    if(g.lit.has(5)&&g.paths[5].includes(1))won();
  }
  function turn(j){
    g.cursor=j;g.paths[j]=g.paths[j].map(d=>(d+1)%4);note(59+j);bridge();
  }
  function dog(dx,dy){
    const x=g.dx+dx,y=g.dy+dy,v=g.grid[y]?.[x];
    if(!v||v==='#'){note(44);return;}
    g.dx=x;g.dy=y;if(dx)g.dir=dx;
    if(v==='*'&&!g.food.includes(y*7+x)){g.food.push(y*7+x);note(72+g.food.length*2);}
    if(g.food.length===3)won();
  }
  function swap(i){
    const j=g.selected;
    if(j===-1){g.selected=i;note(57);return;}
    [g.pieces[i],g.pieces[j]]=[g.pieces[j],g.pieces[i]];g.selected=-1;note(64);
    if(g.pieces.every((v,k)=>v===k))won();
  }
  function organ(){
    g.seq=[[0,1,2],[1,0,2,3],[0,2,1,3,2]][melody];
    nav.replaceChildren();notes.forEach((v,i)=>btn(v,()=>key(i)));btn('Прослушать',listen);
    listen();
  }
  function listen(){
    g.hit=0;g.flash=-1;playing=true;seqStart=t+.45;
    say('Фраза '+(melody+1)+' / 3','Смотри на клавиши и запомни порядок.');
  }
  function pattern(){
    if(!playing){if(t>flashAt)g.flash=-1;return;}
    const j=Math.floor((t-seqStart)/.78);
    if(j>=g.seq.length){playing=false;g.flash=-1;say('Теперь ты','Повтори последовательность. Можно прослушать ещё раз.');return;}
    if(j>=0&&g.flash!==g.seq[j]){g.flash=g.seq[j];note(keys[g.flash],.8);el('p').textContent='Слушай  ·  '+notes[g.flash];}
  }
  function key(i){
    if(playing)return;
    note(keys[i]);g.flash=i;flashAt=t+.32;
    if(i!==g.seq[g.hit]){say('Попробуй ещё раз','Сначала этой фразы. '+g.seq.map(n=>notes[n]).join(' · '));g.hit=0;return;}
    if(++g.hit===g.seq.length){if(++melody===3)won();else organ();}
  }
  function snapshot(){return {sky:pic.sky,strokes:pic.strokes};}
  function remember(){
    undo.push(snapshot());if(undo.length>45)undo.shift();redo.length=0;
  }
  function change(from,to){
    if(!from.length)return;
    to.push(snapshot());Object.assign(pic,from.pop());store();sync();
  }
  function sync(){
    el('.publish').disabled=!pic.strokes.length;el('.undo').disabled=!undo.length;el('.redo').disabled=!redo.length;
    for(const n of nav.children)n.setAttribute('aria-pressed',String(Number(n.dataset.tool)===tool));
    for(const n of palette.querySelectorAll('[data-color]'))n.setAttribute('aria-pressed',String(Number(n.dataset.color)===color));
    el('header span').textContent=tools[tool]+' · '+size;
  }
  function studio(){
    page('studio','Мастерская на крыше','Рисуй пальцем или мышью. Сохрани картину, чтобы открыть выставку и повесить её у Ани.');
    tools.forEach((v,i)=>{const b=btn(v,()=>{tool=i;sync();});b.dataset.tool=i;});
    colors.forEach((v,i)=>{
      const b=btn('',()=>{color=i;sync();},palette);b.style.background=v;b.dataset.color=i;
      b.setAttribute('aria-label',['Жёлтый','Коралловый','Розовый','Сиреневый','Голубой','Мятный','Белый','Чернильный'][i]);
    });
    const slider=document.createElement('input');slider.type='range';slider.min=5;slider.max=28;slider.value=size;slider.setAttribute('aria-label','Размер кисти');
    slider.oninput=()=>{size=Number(slider.value);sync();};palette.append(slider);
    const bg=document.createElement('select');bg.setAttribute('aria-label','Фон');
    skies.forEach(([s],i)=>bg.add(new Option(s,i,false,pic.sky===i)));
    bg.onchange=()=>{remember();pic.sky=Number(bg.value);store();};palette.append(bg);
    const title=document.createElement('input');title.placeholder='Название картины';title.maxLength=42;title.value=pic.title;title.setAttribute('aria-label','Название картины');
    title.oninput=()=>{pic.title=title.value;};title.onchange=store;footer.append(title);
    btn('↶ Отмена',()=>{change(undo,redo);bg.value=pic.sky;},footer).className='undo';
    btn('↷ Вернуть',()=>{change(redo,undo);bg.value=pic.sky;},footer).className='redo';
    btn('Очистить',()=>{remember();pic.strokes=[];sync();store();},footer);
    const zoom=btn('Увеличить',()=>{
      zoom.textContent=dlg.classList.toggle('wide')?'Вернуть размер':'Увеличить';
      dlg.scrollTop=0;
    },footer);
    zoom.className='zoom';
    btn('PNG',()=>download(pic),footer);
    btn('Сохранить картину',()=>{
      if(!pic.strokes.length)return;
      f.art={...snapshot(),title:pic.title.trim()||'После дождя'};
      if(!store())return;
      if(!f.done){f.done=true;finish();}
      exhibit();
    },footer,true).classList.add('publish');back();sync();
  }
  function download(work){
    const out=document.createElement('canvas');out.width=1920;out.height=1080;
    const cc=out.getContext('2d');cc.scale(3,3);cc.imageSmoothingEnabled=false;render(cc,work,reduced?0:t);
    const a=document.createElement('a');a.download='После дождя.png';a.href=out.toDataURL();a.click();
  }
  function exhibit(){
    g.art=f.art;beat=0;next=0;
    page('opening','★ «'+f.art.title+'»','Вода ушла! Трамвай №23 привёз весь город на открытие выставки Ани.\nНептун: а можно ещё одну? Мне на холодильник.\nАня: только давай на этот раз без воды.\nНептун: договорились. Я купил карандаши!');
    btn('На карту',exit,nav,true);btn('Снова рисовать',studio);btn('Скачать PNG',()=>download(f.art));back();
  }
  function point(e){
    const b=canvas.getBoundingClientRect();
    if(dlg.classList.contains('wide')&&matchMedia('(orientation:portrait) and (max-width:680px)').matches){
      return [Math.round(clamp((e.clientY-b.top)*640/b.height,0,639)),Math.round(clamp((b.right-e.clientX)*360/b.width,0,359))];
    }
    return [Math.round(clamp((e.clientX-b.left)*640/b.width,0,639)),Math.round(clamp((e.clientY-b.top)*360/b.height,0,359))];
  }
  function begin(e,x,y){
    if(stroke)return;
    const count=pic.strokes.reduce((n,s)=>n+s.p.length/2,0);
    if(count>=2200||pic.strokes.length>=500){say('Холст заполнен','Сохрани картину или отмени несколько мазков.');return;}
    remember();
    const s={k:tool,size,color,p:[x,y]};pic.strokes=[...pic.strokes,s];stroke={s,id:e.pointerId,remaining:2200-count-1};
    canvas.setPointerCapture(e.pointerId);sync();
  }
  function endStroke(){if(stroke){stroke=null;store();}}
  canvas.onpointermove=e=>{
    if(!stroke||stroke.id!==e.pointerId)return;
    const [x,y]=point(e),{s}=stroke,p=s.p,dx=x-p.at(-2),dy=y-p.at(-1),d=Math.hypot(dx,dy);
    const spacing=[.36,.18,2,1.3,2.7,2,1.45,1.8,2.8,2.2,.25][s.k]*s.size;
    if(d<Math.max(2,spacing)||stroke.remaining<=0)return;
    const n=Math.min(stroke.remaining,s.k===1||s.k===10?1:Math.max(1,Math.floor(d/spacing)));
    for(let i=0;i<n;i++)p.push(Math.round(x-dx*(n-i-1)/n),Math.round(y-dy*(n-i-1)/n));
    stroke.remaining-=n;pic.strokes=pic.strokes.slice();
  };
  canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(stroke?.id===e.pointerId)endStroke();};
  canvas.onpointerdown=e=>{
    e.preventDefault();canvas.focus({preventScroll:true});const [x,y]=point(e);
    if(g.mode==='studio')return begin(e,x,y);
    if(g.mode==='sea'){
      const px=x+g.cam;
      const i=stops.findIndex(([,u])=>Math.abs(u-px)<82&&y<220);
      if(i>=0)sail(i);
      else if(y>=327&&x>=90&&x<551)sail(stops.reduce((a,[,u],j)=>Math.abs(u-(x-114)*5)<Math.abs(stops[a][1]-(x-114)*5)?j:a,0));
      else{held.clear();g.target={i:-1,x:clamp(px,51,2009),y:clamp(y,202+f.saved.length*10,316)};}
    }else if(g.mode==='game'){
      if(g.i===0&&x>=197&&x<443&&y>=42&&y<288)turn(Math.floor((y-42)/82)*3+Math.floor((x-197)/82));
      if(g.i===1){
        const dx=Math.round((x-140)/60)-g.dx,dy=Math.round((y-58)/60)-g.dy;
        if(Math.abs(dx)+Math.abs(dy)===1)dog(dx,dy);
      }
      if(g.i===2&&x>=68&&x<575&&y>=55&&y<311)swap(Math.floor((y-55)/128)*3+Math.floor((x-68)/169));
      if(g.i===3&&x>=87&&x<551&&y>65&&y<270)key(Math.floor((x-87)/116));
    }
  };
  const dirs={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
  function escape(){
    endStroke();
    if(g.mode==='game'||g.mode==='visit'||g.mode==='won'||g.mode==='roof')sea();else exit();
  }
  dlg.onkeydown=e=>{
    e.stopPropagation();
    if(e.code==='Escape'){e.preventDefault();if(!e.repeat)escape();return;}
    if(e.target.matches('input,select'))return;
    if(g.mode==='studio'&&(e.ctrlKey||e.metaKey)&&e.code==='KeyZ'){e.preventDefault();el(e.shiftKey?'.redo':'.undo').click();return;}
    if(g.mode==='sea'&&(dirs[e.code]||/^Key[WASD]$/.test(e.code))){
      e.preventDefault();held.add(e.code);g.target=null;canvas.focus();return;
    }
    if(g.mode==='game'){
      if(dirs[e.code]){
        e.preventDefault();const [x,y]=dirs[e.code];
        if(g.i===0)g.cursor=clamp(g.cursor+x+3*y,0,8);
        if(g.i===1)dog(x,y);return;
      }
      if(!e.repeat&&/^Digit[1-9]$/.test(e.code)){
        const n=Number(e.code.slice(-1))-1;
        if(g.i===0)turn(n);if(g.i===2&&n<6)swap(n);if(g.i===3&&n<4)key(n);
      }
    }
    if(!e.repeat&&e.target===canvas&&['Space','Enter'].includes(e.code)){
      e.preventDefault();
      if(g.mode==='sea'){
        const i=stops.findIndex(([,x])=>Math.abs(x-g.x)<95);
        if(i>=0)dock(i);else say('Лев','Подплыви ближе к крыше или выбери имя внизу.');
      }else el('.main')?.click();
    }
  };
  dlg.onkeyup=e=>held.delete(e.code);
  function blur(){stop();endStroke();}
  function persist(){if(g.mode==='studio')store();}
  function exit(){
    cancelAnimationFrame(frame);window.removeEventListener('blur',blur);window.removeEventListener('pagehide',persist);store();dlg.close();dlg.remove();
    if(sound.userWantsMusic)sound.startMusic();leave();
  }
  function loop(now){
    const dt=document.hidden?0:clamp((now-last)/1000,0,.1);last=now;t+=dt;music();
    const motion=reduced?0:t;
    if(g.mode==='sea')cruise(dt);
    if(g.mode==='game'){if(g.i===3)pattern();puzzle(c,motion,g);}
    else if(g.mode==='studio')render(c,pic,motion);
    else if(g.mode==='opening')opening(c,motion,g,render);
    else if(g.mode==='roof')rooftop(c,motion);
    else flood(c,motion,g);
    frame=requestAnimationFrame(loop);
  }
  dlg.oncancel=e=>{e.preventDefault();escape();};
  el('.exit').onclick=exit;
  el('.audio').onclick=()=>{muted=!muted;sound.ensureContext();audio();};
  window.addEventListener('blur',blur);window.addEventListener('pagehide',persist);dlg.showModal();audio();if(f.intro<4)intro();else sea();
  frame=requestAnimationFrame(loop);
}
