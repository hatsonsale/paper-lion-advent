// Close-ups use the same controls for pointer, touch and number keys.
export function puzzle({kind, host, actions, say, music, finish, back}) {
  const timers = new Set();
  let locked = false;
  const after = (delay, callback) => {
    const id = setTimeout(() => { timers.delete(id); callback(); }, delay);
    timers.add(id);
  };
  function cancel() {
    timers.forEach(clearTimeout);
    timers.clear();
  }
  host.className = 'closeup ' + kind;
  host.innerHTML = '<div class="puzzle-title"></div><div class="pieces"></div><div class="puzzle-status" role="status"></div>';
  const [title, board, status] = host.children;
  function control(parent, label, action) {
    const b = document.createElement('button');
    b.textContent = label;
    b.onclick = () => { if (!locked) action(); };
    parent.append(b);
    return b;
  }
  function win(text) {
    cancel();
    locked = true;
    status.textContent = text;
    host.classList.add('solved');
    music.tune();
    finish();
    after(1150, back);
  }

  if (kind === 'lights') {
    title.textContent = 'Пять огоньков';
    say('Лев','Зажги все пять свечей. Коснись одной, и она вместе с соседними погаснет или загорится. Можно нажимать цифры 1–5.');
    let lit = [false,true,false,true,false];
    const candles = lit.map((_,i) => {
      const b = control(board,'',()=>{
        lit = lit.map((on,j) => Math.abs(i-j)<=1 ? !on : on);
        music.key(i);
        paint();
        if (lit.every(Boolean)) win('В зале стало светлее');
      });
      b.innerHTML = '<i class="wick"></i><span>'+(i+1)+'</span>';
      b.setAttribute('aria-label','Свеча '+(i+1));
      return b;
    });
    function paint() {
      candles.forEach((b,i)=>b.setAttribute('aria-pressed',String(lit[i])));
      status.textContent = 'Горит '+lit.filter(Boolean).length+' из 5';
    }
    paint();
    control(actions,'Подсказка',()=>{
      // Search the 32 possible switch combinations from the current board.
      for(let bits=1;bits<32;bits++) {
        const result = lit.slice();
        for(let i=0;i<5;i++) if(bits & (1<<i)) {
          for(let j=0;j<5;j++) if(Math.abs(i-j)<=1) result[j]=!result[j];
        }
        if(result.every(Boolean)) {
          status.textContent='Попробуй свечу №'+(1+Math.log2(bits & -bits)); break;
        }
      }
    });
  } else if (kind === 'glass') {
    title.textContent = 'Зимняя роза';
    say('Аня','Поверни четыре стекла, чтобы собрать золотой круг в центре окна. Каждое касание поворачивает стекло на четверть оборота.');
    const turns=[1,3,2,1], base=[0,1,3,2];
    const panes = turns.map((_,i)=>{
      const b=control(board,'',()=>{
        turns[i]=(turns[i]+1)%4;
        music.key(i+1);
        paint();
        if(turns.every(n=>n===0)) win('Витраж собран');
      });
      b.innerHTML=`<svg viewBox="0 0 100 100" aria-hidden="true">
        <rect width="100" height="100" fill="#163459"/>
        <g stroke="#11192f" stroke-width="2.6">
          <path fill="#408995" d="M0 0L45 14 67 67 14 45Z"/>
          <path fill="#8bbecb" d="M0 0L32 10 43 43 10 32Z"/>
          <path fill="#cc6861" d="M37 0L100 0 100 62 63 48Z M0 37L0 100 62 100 48 63Z"/>
          <path fill="#f3a55d" d="M73 0L95 20 85 47 63 28Z M0 73L20 95 47 85 28 63Z"/>
          <path fill="#397388" d="M100 100H31Q34 34 100 31Z"/>
          <path fill="#a44754" d="M100 100Q26 85 49 49Q85 26 100 100Z"/>
          <path fill="#ffc863" d="M100 100H67A33 33 0 0 1 100 67Z"/>
        </g><path fill="#fff1bc" d="M100 100H81A19 19 0 0 1 100 81Z"/></svg>`;
      return b;
    });
    function paint(){
      panes.forEach((b,i)=>{
        const angle=(base[i]+turns[i])%4;
        b.firstChild.style.transform='rotate('+angle*90+'deg)';
        b.setAttribute('aria-label','Стекло '+(i+1)+', золото '+['внизу справа','внизу слева','вверху слева','вверху справа'][angle]);
      });
      status.textContent='На месте '+turns.filter(n=>!n).length+' из 4';
    }
    paint();
    control(actions,'Подсказка',()=>{ status.textContent='Поверни стекло №'+(turns.findIndex(Boolean)+1)+' золотым углом к центру'; });
  } else {
    title.textContent='Эхо органа';
    say('Никита','Повтори мелодию на клавишах. Следи за золотой подсветкой или слушай. Цифры 1–5 тоже работают.');
    const phrases=[[0,2,4],[4,3,1,2],[0,2,4,3,0]];
    let round=0,index=0,busy=false;
    const keys=['Ре','Ми','Фа♯','Ля','Си'].map((name,i)=>{
      const b=control(board,'',()=>{
        if(busy) return;
        flash(i,210);
        if(i!==phrases[round][index]){
          busy=true;
          status.textContent='Послушаем эту фразу ещё раз';
          after(740,demo);
          return;
        }
        if(++index===phrases[round].length) {
          busy=true;
          if(++round===phrases.length) win('Орган зазвучал');
          else { status.textContent='Верно! Следующая фраза…'; after(860,demo); }
        } else status.textContent='Твой ход · '+index+' из '+phrases[round].length;
      });
      b.innerHTML=name+'<small>'+(i+1)+'</small>';
      return b;
    });
    function flash(i,delay) {
      music.key(i);
      keys[i].classList.add('playing');
      after(delay,()=>keys[i].classList.remove('playing'));
    }
    function demo() {
      cancel();
      keys.forEach(b=>b.classList.remove('playing'));
      busy=true;index=0;
      const phrase=phrases[round];
      status.textContent='Слушай · фраза '+(round+1)+' из 3';
      phrase.forEach((i,j)=>after(380+620*j,()=>flash(i,460)));
      after(380+620*phrase.length,()=>{
        busy=false;status.textContent='Твой ход · 0 из '+phrase.length;
      });
    }
    control(actions,'Повторить',demo);
    control(actions,'Подсказка',()=>{
      if(!busy) status.textContent='Клавиши · '+phrases[round].map(n=>n+1).join(' → ');
    });
    demo();
  }
  control(actions,'В зал',back);
  board.firstChild.focus({preventScroll:true});
  return {cancel, press(i) { board.children[i]?.click(); }};
}
