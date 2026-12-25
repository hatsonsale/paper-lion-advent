// ============================================================================
// Day 25 Mini-game: «Почта Рождества · 5 посылок мира» (Deep Lore + 5 Mini-games)
// 1. Iceland: Jólabókaflóð book catalog + cocoa + shooing Candle-Stealer Yule Lad
// 2. Germany: Nürnberg Christmas tree flashlight search (Lebkuchen, Strohstern, Gurke)
// 3. Catalonia: Feed Caga Tió + 5-beat rhythm game («Caga tió, avellanes i torrons!»)
// 4. Norway: 20s Julaften witch defense — hide 4 brooms & serve Risgrøt to Nisse
// 5. Japan: 1974 KFC bucket catcher (5 pcs) + 4-layer Kurisumasu Kēki assembly
// ============================================================================

const PARCELS = [
  {
    id: 'iceland',
    flag: '🇮🇸',
    country: 'Исландия',
    stamp: 'REYKJAVÍK · 25 DEC',
    title: 'Книжное наводнение (Jólabókaflóð)',
    letterFrom: 'Письмо из Рейкьявика',
    letter: '«У нас в ноябре в каждый почтовый ящик кладут толстый каталог всех новых книг страны — Bókatíðindi. А 24–25 декабря вся Исландия дарит друг другу книги и всю ночь читает их под пледом с горячим какао! Осторожно: по дому бродит Свечной воришка (один из 13 Йольских парней) — не дай ему стащить твою свечу!»',
    atlasFact: 'Исландия — одна из самых читающих стран мира, а традиция Jólabókaflóð появилась во время Второй мировой войны: бумага была единственным товаром без жёстких ограничений, поэтому все начали дарить книги. А 13 Йольских парней (Jólasveinar) приходят по одному за 13 ночей до Рождества — от Ложколизца до Свечного воришки!',
    souvenir: 'Исландские книги и какао',
    color: '#38bdf8',
  },
  {
    id: 'germany',
    flag: '🇩🇪',
    country: 'Германия',
    stamp: 'NÜRNBERG · 25 DEC',
    title: 'Ночная ёлка Нюрнберга и Огурец',
    letterFrom: 'Письмо с ярмарки Christkindlesmarkt',
    letter: '«Привет с самой старой рождественской ярмарки Европы в Нюрнберге! Здесь пахнет корицей, пряниками Lebkuchen и глинтвейном. По нашей старой легенде, на ёлку вешают стеклянный огурец Weihnachtsgurke — его почти не видно среди зелёных иголок. Возьми фонарик и найди в темноте 3 старинных украшения!»',
    atlasFact: 'Стеклянные ёлочные игрушки в форме овощей и фруктов начали выдувать стеклодувы в немецкой Тюрингии ещё в XIX веке. По традиции, кто утром 25 декабря первым найдёт замаскированный огурец на ёлке — получает дополнительный подарок и удачу на год вперёд!',
    souvenir: 'Ёлочка со стеклянным огурчиком',
    color: '#22c55e',
  },
  {
    id: 'catalonia',
    flag: '🇪🇸',
    country: 'Каталония',
    stamp: 'BARCELONA · 25 DEC',
    title: 'Полено Caga Tió и ритм-песенка',
    letterFrom: 'Письмо из Барселоны',
    letter: '«Знакомься, это Tió de Nadal — наше рождественское полено в красной шапочке-барретине! С 8 декабря мы укрываем его пледом, чтобы не мёрзло, и кормим мандаринами. А на Рождество поём ему смешную песенку „Caga tió, avellanes i torrons!“ и стучим палочкой в ритм, чтобы из-под пледа посыпались сладости!»',
    atlasFact: 'У Tió de Nadal есть чёткий сигнал финала: когда все сладости и мелкие подарки уже «выпали» из-под пледа, последней появляется солёная селёдка, чеснок или луковица — это значит, что полено устало и вернётся только в следующем декабре!',
    souvenir: 'Улыбающееся полено в берете',
    color: '#ef4444',
  },
  {
    id: 'norway',
    flag: '🇳🇴',
    country: 'Норвегия',
    stamp: 'OSLO · 25 DEC',
    title: 'Ночь ведьм и каша для Nisse',
    letterFrom: 'Письмо из заснеженного Осло',
    letter: '«В рождественскую ночь Julaften в Норвегии принято прятать все мётлы и швабры в доме — старинное поверье гласит, что пролетающие ведьмы могут угнать их на прогулку над фьордами! А ещё нельзя забыть выставить миску рисовой каши Risgrøt с маслом для доброго домового Nisse — тогда он сам защитит дом!»',
    atlasFact: 'В миску с рождественской кашей Risgrøt в Норвегии прячут один-единственный очищенный миндаль: кому он попадётся в тарелке, тот получает приз — марципановую свинку (Julegris) на счастье!',
    souvenir: 'Норвежская звезда и каша Nisse',
    color: '#a78bfa',
  },
  {
    id: 'japan',
    flag: '🇯🇵',
    country: 'Япония',
    stamp: 'TOKYO · 25 DEC',
    title: 'KFC 1974 года и Kurisumasu Kēki',
    letterFrom: 'Письмо из Токио',
    letter: '«В Японии 25 декабря — самый романтический вечер года с миллионами огоньков иллюминации! Главный ужин — праздничное ведёрко из KFC (очередь бронируют за два месяца!) и нежный белый бисквитный торт с клубникой Kurisumasu Kēki. Помоги собрать идеальный токийский заказ!»',
    atlasFact: 'Традиция есть KFC на Рождество родилась в 1974 году благодаря гениальной рекламной кампании «Kurisumasu ni wa Kentakkī!» («К Рождеству — Кентукки!»). Сегодня в Японии 24–25 декабря продаётся до 3,6 миллионов рождественских ведёрок, а статую полковника Сандерса наряжают в костюм Санты!',
    souvenir: 'Ведёрко KFC и торт с клубникой',
    color: '#fb7185',
  },
];

// ---- Retro chime SFX ----
let sfxCtx = null;
function playNote(freq, dur = 0.08, type = 'triangle', vol = 0.06, slideTo = null) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!sfxCtx) sfxCtx = new AudioCtx();
    if (sfxCtx.state === 'suspended') sfxCtx.resume();
    const t = sfxCtx.currentTime;
    const osc = sfxCtx.createOscillator();
    const gain = sfxCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    gain.gain.setValueAtTime(vol, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(gain);
    gain.connect(sfxCtx.destination);
    osc.start(t);
    osc.stop(t + dur + 0.01);
  } catch (_) {}
}
function sfxClick() { playNote(520, 0.05, 'triangle', 0.05, 680); }
function sfxGood() { playNote(620, 0.08, 'triangle', 0.06, 880); }
function sfxBad() { playNote(220, 0.1, 'sawtooth', 0.045, 140); }
function sfxBonk() { playNote(240, 0.07, 'square', 0.05, 360); }
function sfxStamp() {
  [523, 659, 784].forEach((f, i) => setTimeout(() => playNote(f, 0.11, 'triangle', 0.065), i * 70));
}
function sfxVictory() {
  [523, 659, 784, 1046, 880, 1046, 1318].forEach((f, i) => setTimeout(() => playNote(f, 0.14, 'triangle', 0.07), i * 90));
}

export function mountChristmasPostGame(container, onComplete) {
  container.innerHTML = '';

  const root = document.createElement('div');
  root.className = 'xmas25-wrap';
  root.innerHTML = `
    <div class="xmas25-shelf-card">
      <div class="xmas25-shelf-head">
        <span>🎄 РОЖДЕСТВЕНСКАЯ ПОЛКА МИРА</span>
        <span id="x25-counter">0 / 5 стран</span>
      </div>
      <canvas id="x25-shelf" width="520" height="114"></canvas>
    </div>

    <div class="xmas25-parcels" id="x25-parcels"></div>

    <div class="xmas25-stage" id="x25-stage">
      <div class="xmas25-stage-empty" id="x25-empty">
        Выбери любую посылку выше — внутри письмо из страны, настоящее мини-задание по местным традициям и страница в Рождественский атлас!
      </div>

      <!-- Phase A: Letter Intro -->
      <div class="xmas25-letter hidden" id="x25-letter">
        <div class="xmas25-stamp-badge" id="x25-l-stamp"></div>
        <h3 id="x25-l-title"></h3>
        <div class="xmas25-letter-from" id="x25-l-from"></div>
        <p class="xmas25-letter-body" id="x25-l-body"></p>
        <button type="button" class="btn-primary" id="x25-start-task">▶ Начать задание</button>
      </div>

      <!-- Phase B: Playable Mini-Game -->
      <div class="xmas25-play hidden" id="x25-play">
        <div class="xmas25-play-left">
          <canvas id="x25-scene-cv" width="320" height="190"></canvas>
        </div>
        <div class="xmas25-play-right">
          <div class="xmas25-stamp-badge" id="x25-p-stamp"></div>
          <h4 id="x25-p-title"></h4>
          <div class="xmas25-task-status" id="x25-p-status"></div>
          <div class="xmas25-task-controls" id="x25-p-controls"></div>
        </div>
      </div>

      <!-- Phase C: Atlas Card & Souvenir Collect -->
      <div class="xmas25-atlas hidden" id="x25-atlas">
        <div class="xmas25-stamp-badge" id="x25-a-stamp"></div>
        <h3 id="x25-a-title"></h3>
        <div class="xmas25-fact" id="x25-a-fact"></div>
        <div class="xmas25-atlas-actions">
          <button type="button" class="btn-primary" id="x25-collect-btn">★ Поставить сувенир на полку!</button>
          <button type="button" class="btn-pixel" id="x25-replay-btn">↻ Сыграть ещё раз</button>
        </div>
      </div>
    </div>
  `;
  container.appendChild(root);

  const shelfCv = root.querySelector('#x25-shelf');
  const sCtx = shelfCv.getContext('2d');
  const counterEl = root.querySelector('#x25-counter');
  const parcelsEl = root.querySelector('#x25-parcels');
  const emptyEl = root.querySelector('#x25-empty');

  const letterBox = root.querySelector('#x25-letter');
  const lStampEl = root.querySelector('#x25-l-stamp');
  const lTitleEl = root.querySelector('#x25-l-title');
  const lFromEl = root.querySelector('#x25-l-from');
  const lBodyEl = root.querySelector('#x25-l-body');
  const startTaskBtn = root.querySelector('#x25-start-task');

  const playBox = root.querySelector('#x25-play');
  const sceneCv = root.querySelector('#x25-scene-cv');
  const cCtx = sceneCv.getContext('2d');
  const pStampEl = root.querySelector('#x25-p-stamp');
  const pTitleEl = root.querySelector('#x25-p-title');
  const pStatusEl = root.querySelector('#x25-p-status');
  const pControlsEl = root.querySelector('#x25-p-controls');

  const atlasBox = root.querySelector('#x25-atlas');
  const aStampEl = root.querySelector('#x25-a-stamp');
  const aTitleEl = root.querySelector('#x25-a-title');
  const aFactEl = root.querySelector('#x25-a-fact');
  const collectBtn = root.querySelector('#x25-collect-btn');
  const replayBtn = root.querySelector('#x25-replay-btn');

  const completed = new Set();
  let activeId = null;
  let phase = 'empty'; // 'empty' | 'letter' | 'play' | 'atlas'
  let won = false;
  let destroyed = false;
  let rafId = 0;

  // Pointer position on canvas (for Germany flashlight & Japan bucket)
  const pointer = { x: 160, y: 95, inside: false };
  const keys = { left: false, right: false };

  // Fireworks for shelf when 5/5 completed
  const fireworks = [];
  const snow = Array.from({ length: 24 }, () => ({
    x: Math.random() * 140,
    y: Math.random() * 64,
    vy: 12 + Math.random() * 14,
  }));

  // ---- Per-country minigame state ----
  const mg = {
    iceland: null,
    germany: null,
    catalonia: null,
    norway: null,
    japan: null,
  };

  function initIceland() {
    mg.iceland = {
      step: 'books', // 'books' -> 'cocoa'
      targetIdx: 0,
      targets: [
        { bookIdx: 2, clue: 'Найди в каталоге Bókatíðindi: «Книга про Бумажного льва»' },
        { bookIdx: 0, clue: 'Теперь найди: «Северные сказки под сиянием»' },
        { bookIdx: 3, clue: 'И последнюю: «Атлас вулканов и снега»' },
      ],
      pickedBooks: new Set(),
      cocoaStep: 0, // 0=need milk, 1=need choco, 2=need marshmallow
      ladActive: false,
      ladX: 28,
      ladTimer: 4.0,
      ladStealProg: 0,
      shooCount: 0,
      flashMsg: '',
    };
  }

  function initGermany() {
    mg.germany = {
      targets: [
        { id: 'heart', name: 'Пряничное сердце', x: 124, y: 124, r: 16, found: false },
        { id: 'star', name: 'Соломенная звезда', x: 164, y: 66, r: 16, found: false },
        { id: 'pickle', name: 'Стеклянный огурец', x: 194, y: 112, r: 16, found: false },
      ],
      wrongFlash: 0,
      msg: 'Води фонариком по тёмной ёлке и кликай по найденным игрушкам!',
    };
  }

  function initCatalonia() {
    mg.catalonia = {
      stage: 'feed', // 'feed' -> 'rhythm'
      fed: new Set(), // need 'orange', 'blanket', 'nuts'
      garlicFace: 0,
      // Rhythm state
      hits: 0,
      cursor: 0.1,
      dir: 1,
      speed: 0.92,
      bounce: 0,
      candies: [],
      onionOut: false,
      msg: 'Сначала подготовь полено Tió к Рождеству: выбери 3 правильных угощения!',
    };
  }

  function initNorway() {
    mg.norway = {
      timeLeft: 22.0,
      failed: false,
      brooms: [
        { x: 54, y: 128, baseY: 128, hidden: false, tug: 0 },
        { x: 122, y: 136, baseY: 136, hidden: false, tug: 0 },
        { x: 204, y: 132, baseY: 132, hidden: false, tug: 0 },
        { x: 268, y: 126, baseY: 126, hidden: false, tug: 0 },
      ],
      porridgePlaced: false,
      nisseHappy: false,
      tugIdx: 0,
      tugSwitch: 2.2,
      msg: 'Кликай по 4 мётлам, чтобы спрятать их, и поставь кашу Risgrøt у двери!',
    };
  }

  function initJapan() {
    mg.japan = {
      stage: 'catch', // 'catch' -> 'cake'
      bucketX: 160,
      caught: 0,
      needCatch: 5,
      items: [],
      spawnTimer: 0.6,
      cakeLayer: 0, // 0..4
      msg: 'Лови ведёрком 5 хрустящих кусочков (двигай мышкой или ← →), избегай брокколи!',
    };
  }

  // ---- Build 5 parcel selector buttons ----
  const parcelBtns = {};
  for (const p of PARCELS) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'xmas25-parcel-btn';
    btn.innerHTML = `
      <span class="x25-p-flag">${p.flag}</span>
      <span class="x25-p-name">${p.country}</span>
      <span class="x25-p-status">📦 Открыть</span>
    `;
    btn.onclick = () => openParcel(p.id);
    parcelsEl.appendChild(btn);
    parcelBtns[p.id] = btn;
  }

  function updateParcelButtons() {
    for (const p of PARCELS) {
      const btn = parcelBtns[p.id];
      const isDone = completed.has(p.id);
      btn.classList.toggle('active', activeId === p.id);
      btn.classList.toggle('done', isDone);
      btn.querySelector('.x25-p-status').textContent = isDone ? '✓ В атласе' : '📦 Открыть';
    }
    counterEl.textContent = `${completed.size} / 5 стран`;
  }

  function showPhase(nextPhase) {
    phase = nextPhase;
    emptyEl.classList.toggle('hidden', phase !== 'empty');
    letterBox.classList.toggle('hidden', phase !== 'letter');
    playBox.classList.toggle('hidden', phase !== 'play');
    atlasBox.classList.toggle('hidden', phase !== 'atlas');
  }

  function openParcel(id) {
    activeId = id;
    sfxClick();
    const p = PARCELS.find((x) => x.id === id);
    if (completed.has(id)) {
      openAtlas(id);
    } else {
      lStampEl.textContent = `${p.flag} ${p.stamp}`;
      lStampEl.style.borderColor = p.color;
      lTitleEl.textContent = p.title;
      lFromEl.textContent = p.letterFrom;
      lBodyEl.textContent = p.letter;
      showPhase('letter');
    }
    updateParcelButtons();
  }

  function startMiniGame(id) {
    activeId = id;
    const p = PARCELS.find((x) => x.id === id);
    pStampEl.textContent = `${p.flag} ${p.stamp}`;
    pStampEl.style.borderColor = p.color;
    pTitleEl.textContent = p.title;
    pControlsEl.innerHTML = '';

    if (id === 'iceland') initIceland();
    else if (id === 'germany') initGermany();
    else if (id === 'catalonia') initCatalonia();
    else if (id === 'norway') initNorway();
    else if (id === 'japan') initJapan();

    renderTaskControls();
    showPhase('play');
  }

  function openAtlas(id) {
    const p = PARCELS.find((x) => x.id === id);
    aStampEl.textContent = `${p.flag} ${p.stamp} · ЗАДАНИЕ ПРОЙДЕНО`;
    aStampEl.style.borderColor = p.color;
    aTitleEl.textContent = p.title;
    aFactEl.textContent = p.atlasFact;
    collectBtn.classList.toggle('hidden', completed.has(id));
    showPhase('atlas');
    updateParcelButtons();
  }

  function finishMiniGame(id) {
    sfxStamp();
    openAtlas(id);
  }

  startTaskBtn.onclick = () => {
    if (!activeId) return;
    sfxClick();
    startMiniGame(activeId);
  };

  replayBtn.onclick = () => {
    if (!activeId) return;
    sfxClick();
    startMiniGame(activeId);
  };

  collectBtn.onclick = () => {
    if (!activeId || completed.has(activeId)) return;
    completed.add(activeId);
    sfxStamp();
    collectBtn.classList.add('hidden');
    updateParcelButtons();

    if (completed.size === PARCELS.length && !won) {
      won = true;
      sfxVictory();
      // Spawn shelf fireworks!
      const colors = ['#fde047', '#fb7185', '#34d399', '#38bdf8', '#f59e0b'];
      for (let i = 0; i < 6; i++) {
        const fx = 60 + i * 80;
        const fy = 26 + (i % 2) * 20;
        for (let k = 0; k < 12; k++) {
          const a = (Math.PI * 2 * k) / 12;
          fireworks.push({ x: fx, y: fy, vx: Math.cos(a) * 35, vy: Math.sin(a) * 35, color: colors[i % 5], life: 1.4 });
        }
      }
      if (typeof onComplete === 'function') onComplete();
    }
  };

  // ---- Render Dynamic Controls Panel for the Active Minigame ----
  function renderTaskControls() {
    pControlsEl.innerHTML = '';
    if (!activeId || phase !== 'play') return;

    if (activeId === 'iceland') {
      const st = mg.iceland;
      if (st.step === 'books') {
        const cur = st.targets[st.targetIdx];
        pStatusEl.innerHTML = `<strong>Шаг 1/2 · Каталог (${st.targetIdx}/3):</strong><br/>${cur.clue}${st.flashMsg ? `<div class="x25-subnote">${st.flashMsg}</div>` : ''}`;
        const hint = document.createElement('div');
        hint.className = 'x25-mini-tip';
        hint.textContent = 'Кликай по книгам на полке! Если вылезет Свечной воришка слева — кликни по нему!';
        pControlsEl.appendChild(hint);
      } else {
        const steps = ['🥛 Молоко', '🍫 Шоколад', '☁️ Маршмеллоу'];
        pStatusEl.innerHTML = `<strong>Шаг 2/2 · Свари какао (${st.cocoaStep}/3):</strong><br/>Добавляй по порядку: Молоко → Шоколад → Маршмеллоу!${st.flashMsg ? `<div class="x25-subnote">${st.flashMsg}</div>` : ''}`;
        const row = document.createElement('div');
        row.className = 'x25-btn-row';
        steps.forEach((label, idx) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 't24-btn' + (idx < st.cocoaStep ? ' done' : '');
          b.disabled = idx < st.cocoaStep;
          b.textContent = idx < st.cocoaStep ? `✓ ${label}` : label;
          b.onclick = () => {
            if (idx === st.cocoaStep) {
              st.cocoaStep++;
              st.flashMsg = 'Отлично!';
              sfxGood();
              if (st.cocoaStep >= 3) {
                finishMiniGame('iceland');
              } else {
                renderTaskControls();
              }
            } else {
              st.flashMsg = 'Сначала нужен предыдущий ингредиент!';
              sfxBad();
              renderTaskControls();
            }
          };
          row.appendChild(b);
        });
        pControlsEl.appendChild(row);
      }
    } else if (activeId === 'germany') {
      const st = mg.germany;
      const foundCount = st.targets.filter((t) => t.found).length;
      pStatusEl.innerHTML = `<strong>Найдено: ${foundCount} / 3</strong><br/>${st.msg}`;
      const list = document.createElement('div');
      list.className = 'x25-checklist';
      for (const t of st.targets) {
        const item = document.createElement('div');
        item.className = 'x25-check-item' + (t.found ? ' found' : '');
        item.textContent = `${t.found ? '✓' : '○'} ${t.name}`;
        list.appendChild(item);
      }
      pControlsEl.appendChild(list);
    } else if (activeId === 'catalonia') {
      const st = mg.catalonia;
      if (st.stage === 'feed') {
        pStatusEl.innerHTML = `<strong>Шаг 1/2 · Угости Tió (${st.fed.size}/3):</strong><br/>${st.msg}`;
        const items = [
          { id: 'orange', label: '🍊 Мандарин', good: true },
          { id: 'blanket', label: '🧣 Плед', good: true },
          { id: 'nuts', label: '🥜 Орехи', good: true },
          { id: 'garlic', label: '🧄 Чеснок', good: false },
        ];
        const row = document.createElement('div');
        row.className = 'x25-btn-row';
        for (const it of items) {
          const b = document.createElement('button');
          b.type = 'button';
          const used = st.fed.has(it.id);
          b.className = 't24-btn' + (used ? ' done' : '');
          b.disabled = used;
          b.textContent = used ? `✓ ${it.label}` : it.label;
          b.onclick = () => {
            if (it.good) {
              st.fed.add(it.id);
              st.bounce = 1;
              sfxGood();
              if (st.fed.size >= 3) {
                st.stage = 'rhythm';
                st.msg = 'Отлично! Теперь отстучи 5 ударов в зелёную зону ритма (Space или кнопка ниже)!';
              } else {
                st.msg = 'Tió счастливо улыбается! Что ещё?';
              }
            } else {
              st.garlicFace = 1.2;
              st.msg = 'Фу! Чеснок — это только знак конца подарков, не корми им сейчас!';
              sfxBad();
            }
            renderTaskControls();
          };
          row.appendChild(b);
        }
        pControlsEl.appendChild(row);
      } else {
        pStatusEl.innerHTML = `<strong>Шаг 2/2 · Ритм-песенка (${st.hits}/5):</strong><br/>${st.msg}`;
        const hitBtn = document.createElement('button');
        hitBtn.type = 'button';
        hitBtn.className = 'btn-primary';
        hitBtn.textContent = '🥢 Стукнуть в ритм! (Space)';
        hitBtn.onpointerdown = (e) => { e.preventDefault(); handleCataloniaHit(); };
        pControlsEl.appendChild(hitBtn);
      }
    } else if (activeId === 'norway') {
      const st = mg.norway;
      const hidden = st.brooms.filter((b) => b.hidden).length;
      if (st.failed) {
        pStatusEl.innerHTML = `<strong>Время вышло!</strong><br/>Ведьмы успели утянуть метлу! Попробуем ещё раз?`;
        const retry = document.createElement('button');
        retry.type = 'button';
        retry.className = 'btn-primary';
        retry.textContent = '↻ Попробовать снова';
        retry.onclick = () => startMiniGame('norway');
        pControlsEl.appendChild(retry);
      } else {
        pStatusEl.innerHTML = `<strong>Осталось: <span id="x25-nor-time">${Math.ceil(st.timeLeft)}</span>с</strong> · Мётлы: ${hidden}/4 · Каша: ${st.porridgePlaced ? '✓' : '○'}<br/>${st.msg}`;
        const porBtn = document.createElement('button');
        porBtn.type = 'button';
        porBtn.className = 't24-btn' + (st.porridgePlaced ? ' done' : ' t24-btn-accent');
        porBtn.disabled = st.porridgePlaced;
        porBtn.textContent = st.porridgePlaced ? '✓ Каша Risgrøt выставлена!' : '🥣 Поставить кашу Risgrøt для Nisse';
        porBtn.onclick = () => {
          st.porridgePlaced = true;
          sfxGood();
          checkNorwayWin();
          renderTaskControls();
        };
        pControlsEl.appendChild(porBtn);
      }
    } else if (activeId === 'japan') {
      const st = mg.japan;
      if (st.stage === 'catch') {
        pStatusEl.innerHTML = `<strong>Шаг 1/2 · Заказ KFC (${st.caught}/${st.needCatch}):</strong><br/>${st.msg}`;
        const tip = document.createElement('div');
        tip.className = 'x25-mini-tip';
        tip.textContent = 'Води мышкой по картинке слева (или стрелками ← →), чтобы двигать ведёрко!';
        pControlsEl.appendChild(tip);
      } else {
        const layers = ['1. Бисквит', '2. Взбитые сливки', '3. Клубника', '4. Табличка Xmas'];
        pStatusEl.innerHTML = `<strong>Шаг 2/2 · Собери Kurisumasu Kēki (${st.cakeLayer}/4):</strong><br/>Выкладывай слои по порядку!`;
        const row = document.createElement('div');
        row.className = 'x25-btn-row';
        layers.forEach((lbl, idx) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 't24-btn' + (idx < st.cakeLayer ? ' done' : '');
          b.disabled = idx < st.cakeLayer;
          b.textContent = idx < st.cakeLayer ? `✓ ${lbl}` : lbl;
          b.onclick = () => {
            if (idx === st.cakeLayer) {
              st.cakeLayer++;
              sfxGood();
              if (st.cakeLayer >= 4) {
                finishMiniGame('japan');
              } else {
                renderTaskControls();
              }
            } else {
              sfxBad();
            }
          };
          row.appendChild(b);
        });
        pControlsEl.appendChild(row);
      }
    }
  }

  function handleCataloniaHit() {
    const st = mg.catalonia;
    if (!st || st.stage !== 'rhythm' || phase !== 'play' || activeId !== 'catalonia') return;
    // Hit zone is 0.36 .. 0.64
    if (st.cursor >= 0.34 && st.cursor <= 0.66) {
      st.hits++;
      st.bounce = 1;
      st.speed = Math.min(1.5, st.speed + 0.1);
      sfxBonk();
      for (let i = 0; i < 7; i++) {
        st.candies.push({
          x: 215 + Math.random() * 20,
          y: 108,
          vx: 25 + Math.random() * 55,
          vy: -55 - Math.random() * 45,
          color: ['#fde047', '#fb7185', '#38bdf8', '#34d399'][Math.floor(Math.random() * 4)],
        });
      }
      const lyrics = [
        '«Caga tió!» — посыпались орешки!',
        '«Avellanes i torrons!» — вылетел туррон!',
        '«No caguis arengades!» — ещё сладости!',
        '«Que són massa salades!» — почти всё!',
        'Выпала смешная луковица — подарки собраны!',
      ];
      st.msg = lyrics[Math.min(st.hits - 1, lyrics.length - 1)];
      if (st.hits >= 5) {
        st.onionOut = true;
        renderTaskControls();
        setTimeout(() => {
          if (!destroyed && activeId === 'catalonia' && phase === 'play') finishMiniGame('catalonia');
        }, 700);
      } else {
        renderTaskControls();
      }
    } else {
      sfxBad();
      st.msg = 'Чуть мимо! Жми, когда бегунок в зелёной зоне посередине!';
      renderTaskControls();
    }
  }

  function checkNorwayWin() {
    const st = mg.norway;
    if (!st || st.failed) return;
    const allHidden = st.brooms.every((b) => b.hidden);
    if (allHidden && st.porridgePlaced && !st.nisseHappy) {
      st.nisseHappy = true;
      st.msg = 'Домовой Nisse доволен кашей и прогнал всех ведьм!';
      renderTaskControls();
      setTimeout(() => {
        if (!destroyed && activeId === 'norway' && phase === 'play') finishMiniGame('norway');
      }, 850);
    }
  }

  // ---- Canvas Pointer & Keyboard Events ----
  function updatePointer(e) {
    const rect = sceneCv.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * sceneCv.width;
    pointer.y = ((e.clientY - rect.top) / rect.height) * sceneCv.height;
    pointer.inside = true;
    if (activeId === 'japan' && phase === 'play' && mg.japan?.stage === 'catch') {
      mg.japan.bucketX = Math.max(32, Math.min(288, pointer.x));
    }
  }
  sceneCv.addEventListener('pointermove', updatePointer);
  sceneCv.addEventListener('pointerdown', (e) => {
    updatePointer(e);
    if (phase !== 'play' || !activeId) return;
    const { x, y } = pointer;

    if (activeId === 'iceland') {
      const st = mg.iceland;
      // Check Yule Lad click (left side around x=10..74, y=92..165)
      if (st.ladActive && x >= 6 && x <= 82 && y >= 82 && y <= 172) {
        st.ladActive = false;
        st.ladTimer = 5.0;
        st.ladStealProg = 0;
        st.shooCount++;
        st.flashMsg = 'Ха! Прогнала Свечного воришку!';
        sfxGood();
        renderTaskControls();
        return;
      }
      if (st.step === 'books') {
        // 5 books at x = 86 + i*44, width 38, y = 44..122
        for (let i = 0; i < 5; i++) {
          const bx = 84 + i * 44;
          if (x >= bx && x <= bx + 38 && y >= 40 && y <= 126) {
            const need = st.targets[st.targetIdx].bookIdx;
            if (i === need) {
              st.pickedBooks.add(i);
              st.targetIdx++;
              st.flashMsg = 'Точное попадание!';
              sfxGood();
              if (st.targetIdx >= st.targets.length) {
                st.step = 'cocoa';
                st.flashMsg = 'Книги собраны! Теперь варим какао!';
              }
            } else {
              st.flashMsg = 'Не та книга — посмотри подсказку в каталоге!';
              sfxBad();
            }
            renderTaskControls();
            break;
          }
        }
      }
    } else if (activeId === 'germany') {
      const st = mg.germany;
      let hitAny = false;
      for (const t of st.targets) {
        if (!t.found && Math.hypot(x - t.x, y - t.y) <= t.r + 6) {
          t.found = true;
          hitAny = true;
          st.msg = `Нашлась игрушка: ${t.name}!`;
          sfxGood();
          renderTaskControls();
          if (st.targets.every((z) => z.found)) {
            setTimeout(() => {
              if (!destroyed && activeId === 'germany' && phase === 'play') finishMiniGame('germany');
            }, 600);
          }
          break;
        }
      }
      if (!hitAny) {
        st.wrongFlash = 0.2;
        sfxBad();
      }
    } else if (activeId === 'catalonia') {
      if (mg.catalonia.stage === 'rhythm') handleCataloniaHit();
    } else if (activeId === 'norway') {
      const st = mg.norway;
      if (st.failed || st.nisseHappy) return;
      for (const b of st.brooms) {
        if (!b.hidden && Math.hypot(x - b.x, y - b.y) <= 28) {
          b.hidden = true;
          sfxGood();
          checkNorwayWin();
          renderTaskControls();
          break;
        }
      }
    }
  });

  function onKeyDown(e) {
    if (destroyed || phase !== 'play') return;
    if (activeId === 'catalonia' && mg.catalonia?.stage === 'rhythm' && e.code === 'Space') {
      e.preventDefault();
      e.stopPropagation();
      if (!e.repeat) handleCataloniaHit();
    }
    if (activeId === 'japan' && mg.japan?.stage === 'catch') {
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') { e.preventDefault(); keys.left = true; }
      if (e.code === 'ArrowRight' || e.code === 'KeyD') { e.preventDefault(); keys.right = true; }
    }
  }
  function onKeyUp(e) {
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') keys.left = false;
    if (e.code === 'ArrowRight' || e.code === 'KeyD') keys.right = false;
  }
  window.addEventListener('keydown', onKeyDown, true);
  window.addEventListener('keyup', onKeyUp, true);

  // ---- Draw Shared Top Holiday Shelf (520×114) ----
  function drawShelf(t) {
    sCtx.fillStyle = '#1b1d33';
    sCtx.fillRect(0, 0, 520, 114);
    sCtx.fillStyle = 'rgba(255,255,255,0.025)';
    for (let x = 0; x < 520; x += 20) sCtx.fillRect(x, 0, 8, 86);

    // Night snowy window
    sCtx.fillStyle = '#0f172a';
    sCtx.fillRect(190, 8, 140, 64);
    sCtx.fillStyle = '#fef08a';
    sCtx.fillRect(212, 18, 8, 8);
    sCtx.fillStyle = '#0f172a';
    sCtx.fillRect(215, 17, 6, 6);
    sCtx.fillStyle = '#e2e8f0';
    for (const fl of snow) sCtx.fillRect(190 + fl.x, 8 + fl.y, 2, 2);
    sCtx.strokeStyle = '#64748b';
    sCtx.lineWidth = 3;
    sCtx.strokeRect(190, 8, 140, 64);
    sCtx.fillStyle = '#64748b';
    sCtx.fillRect(259, 8, 2, 64);
    sCtx.fillRect(190, 39, 140, 2);

    // Garland
    const gColors = ['#fde047', '#fb7185', '#34d399', '#38bdf8'];
    for (let i = 0; i < 18; i++) {
      const gx = 16 + i * 28;
      const gy = 8 + Math.sin(gx * 0.05) * 3;
      sCtx.fillStyle = Math.sin(t * 3 + i) > -0.3 ? gColors[i % 4] : '#334155';
      sCtx.fillRect(gx - 2, gy, 4, 4);
    }

    // Wooden shelf
    sCtx.fillStyle = '#78350f'; sCtx.fillRect(12, 84, 496, 12);
    sCtx.fillStyle = '#b45309'; sCtx.fillRect(12, 84, 496, 3);
    sCtx.fillStyle = '#451a03'; sCtx.fillRect(12, 94, 496, 3);

    const slots = [
      { id: 'iceland', x: 56 },
      { id: 'germany', x: 146 },
      { id: 'catalonia', x: 256 },
      { id: 'norway', x: 364 },
      { id: 'japan', x: 452 },
    ];
    for (const sl of slots) {
      if (!completed.has(sl.id)) {
        sCtx.strokeStyle = 'rgba(251, 191, 36, 0.25)';
        sCtx.setLineDash([3, 3]);
        sCtx.strokeRect(sl.x - 20, 52, 40, 30);
        sCtx.setLineDash([]);
        continue;
      }
      if (sl.id === 'iceland') {
        sCtx.fillStyle = '#2563eb'; sCtx.fillRect(sl.x - 22, 74, 24, 10);
        sCtx.fillStyle = '#fde047'; sCtx.fillRect(sl.x - 18, 78, 14, 2);
        sCtx.fillStyle = '#dc2626'; sCtx.fillRect(sl.x - 20, 64, 22, 10);
        sCtx.fillStyle = '#f8fafc'; sCtx.fillRect(sl.x + 6, 68, 14, 16);
        sCtx.fillStyle = '#7c2d12'; sCtx.fillRect(sl.x + 8, 70, 10, 4);
      } else if (sl.id === 'germany') {
        sCtx.fillStyle = '#78350f'; sCtx.fillRect(sl.x - 3, 76, 6, 8);
        sCtx.fillStyle = '#15803d';
        sCtx.fillRect(sl.x - 16, 66, 32, 10);
        sCtx.fillRect(sl.x - 12, 56, 24, 10);
        sCtx.fillRect(sl.x - 7, 46, 14, 10);
        sCtx.fillStyle = '#fde047'; sCtx.fillRect(sl.x - 3, 40, 6, 6);
        sCtx.fillStyle = '#4ade80'; sCtx.fillRect(sl.x + 4, 61, 4, 8);
      } else if (sl.id === 'catalonia') {
        sCtx.fillStyle = '#92400e'; sCtx.fillRect(sl.x - 20, 66, 38, 16);
        sCtx.fillStyle = '#fde68a'; sCtx.fillRect(sl.x - 22, 66, 10, 16);
        sCtx.fillStyle = '#18181b'; sCtx.fillRect(sl.x - 20, 71, 2, 2); sCtx.fillRect(sl.x - 15, 71, 2, 2);
        sCtx.fillStyle = '#dc2626'; sCtx.fillRect(sl.x - 21, 60, 12, 6);
        sCtx.fillStyle = '#b91c1c'; sCtx.fillRect(sl.x - 6, 66, 22, 12);
      } else if (sl.id === 'norway') {
        sCtx.fillStyle = '#fbbf24'; sCtx.fillRect(sl.x - 3, 48, 6, 24); sCtx.fillRect(sl.x - 12, 57, 24, 6);
        sCtx.fillStyle = '#f8fafc'; sCtx.fillRect(sl.x - 10, 74, 20, 10);
        sCtx.fillStyle = '#fde047'; sCtx.fillRect(sl.x - 3, 74, 6, 3);
      } else if (sl.id === 'japan') {
        sCtx.fillStyle = '#f8fafc'; sCtx.fillRect(sl.x - 22, 64, 16, 20);
        sCtx.fillStyle = '#dc2626'; sCtx.fillRect(sl.x - 22, 64, 4, 20); sCtx.fillRect(sl.x - 14, 64, 4, 20);
        sCtx.fillStyle = '#fffbeb'; sCtx.fillRect(sl.x + 2, 68, 22, 16);
        sCtx.fillStyle = '#fb7185'; sCtx.fillRect(sl.x + 2, 75, 22, 3);
        sCtx.fillStyle = '#ef4444'; sCtx.fillRect(sl.x + 10, 61, 6, 7);
      }
    }

    for (const fw of fireworks) {
      sCtx.globalAlpha = Math.max(0, fw.life);
      sCtx.fillStyle = fw.color;
      sCtx.fillRect(fw.x, fw.y, 3, 3);
    }
    sCtx.globalAlpha = 1;
  }

  // ---- Draw Active Minigame Canvas (320×190) ----
  function drawPlayScene(t) {
    cCtx.clearRect(0, 0, 320, 190);
    if (phase !== 'play' || !activeId) return;

    if (activeId === 'iceland') {
      const st = mg.iceland;
      cCtx.fillStyle = '#0f1c2e';
      cCtx.fillRect(0, 0, 320, 190);
      // Northern lights
      cCtx.fillStyle = 'rgba(52, 211, 153, 0.22)';
      cCtx.fillRect(0, 8 + Math.sin(t * 2) * 3, 320, 14);
      cCtx.fillStyle = 'rgba(56, 189, 248, 0.16)';
      cCtx.fillRect(0, 18 + Math.cos(t * 1.6) * 3, 320, 10);

      // Wooden desk
      cCtx.fillStyle = '#78350f'; cCtx.fillRect(0, 134, 320, 56);
      cCtx.fillStyle = '#b45309'; cCtx.fillRect(0, 134, 320, 4);

      // Candle on left (target of Candle-Stealer Yule Lad!)
      cCtx.fillStyle = '#fef3c7'; cCtx.fillRect(32, 102, 14, 32);
      cCtx.fillStyle = '#fbbf24'; cCtx.fillRect(36, 90 + Math.sin(t * 12) * 1.5, 6, 10);
      cCtx.fillStyle = 'rgba(253,224,71,0.22)'; cCtx.beginPath(); cCtx.arc(39, 95, 22, 0, Math.PI * 2); cCtx.fill();

      // 5 Books on shelf
      const books = [
        { bg: '#2563eb', icon: '❄️', title: 'СЕВЕР' },
        { bg: '#7c3aed', icon: '🎨', title: 'ГРАВЮР' },
        { bg: '#d97706', icon: '🦁', title: 'ЛЕВ' },
        { bg: '#b91c1c', icon: '🌋', title: 'ВУЛКАН' },
        { bg: '#0f766e', icon: '🌊', title: 'ФЬОРД' },
      ];
      books.forEach((b, i) => {
        const bx = 84 + i * 44;
        const picked = st.pickedBooks.has(i);
        const by = picked ? 40 : 52;
        cCtx.fillStyle = b.bg;
        cCtx.fillRect(bx, by, 38, 76);
        cCtx.fillStyle = '#fef3c7';
        cCtx.fillRect(bx + 34, by + 3, 4, 70);
        cCtx.font = '16px sans-serif';
        cCtx.fillText(b.icon, bx + 8, by + 34);
        cCtx.fillStyle = '#fef3c7';
        cCtx.font = 'bold 8px monospace';
        cCtx.fillText(b.title, bx + 3, by + 62);
        if (picked) {
          cCtx.strokeStyle = '#fde047';
          cCtx.lineWidth = 2;
          cCtx.strokeRect(bx - 1, by - 1, 40, 78);
        }
      });

      // Cocoa mug preview at bottom-right
      if (st.step === 'cocoa') {
        cCtx.fillStyle = '#f8fafc'; cCtx.fillRect(236, 142, 46, 38);
        cCtx.fillStyle = st.cocoaStep >= 2 ? '#7c2d12' : st.cocoaStep >= 1 ? '#fef3c7' : '#334155';
        cCtx.fillRect(240, 146, 38, 10);
        if (st.cocoaStep >= 3) {
          cCtx.fillStyle = '#ffffff';
          cCtx.fillRect(244, 145, 7, 5); cCtx.fillRect(256, 146, 7, 5); cCtx.fillRect(267, 145, 7, 5);
        }
      }

      // Mischievous Candle-Stealer Yule Lad popping up on left!
      if (st.ladActive) {
        const ly = 114 - Math.sin(t * 8) * 3;
        cCtx.fillStyle = '#dc2626'; cCtx.fillRect(14, ly, 24, 12); // red knit cap
        cCtx.fillStyle = '#fef3c7'; cCtx.fillRect(16, ly + 12, 20, 16); // face
        cCtx.fillStyle = '#18181b'; cCtx.fillRect(20, ly + 16, 3, 3); cCtx.fillRect(29, ly + 16, 3, 3);
        cCtx.fillStyle = '#e2e8f0'; cCtx.fillRect(16, ly + 24, 20, 10); // beard
        cCtx.fillStyle = '#fde047';
        cCtx.font = 'bold 9px monospace';
        cCtx.fillText('КЛИКНИ!', 8, ly - 5);
      }
    } else if (activeId === 'germany') {
      const st = mg.germany;
      cCtx.fillStyle = st.wrongFlash > 0 ? '#2b1218' : '#0b1220';
      cCtx.fillRect(0, 0, 320, 190);

      // Draw full rich Nürnberg Christmas tree
      cCtx.fillStyle = '#78350f'; cCtx.fillRect(148, 162, 24, 24);
      cCtx.fillStyle = '#14532d'; cCtx.fillRect(70, 130, 180, 34);
      cCtx.fillStyle = '#166534'; cCtx.fillRect(88, 96, 144, 36);
      cCtx.fillStyle = '#15803d'; cCtx.fillRect(108, 64, 104, 34);
      cCtx.fillRect(128, 34, 64, 32);
      // Star
      cCtx.fillStyle = '#fde047'; cCtx.fillRect(154, 14, 12, 18); cCtx.fillRect(148, 20, 24, 6);

      // Decoy baubles
      const baubles = [
        [140, 52, '#ef4444'], [178, 56, '#fbbf24'], [120, 84, '#38bdf8'],
        [152, 86, '#f472b6'], [196, 84, '#ef4444'], [102, 118, '#fbbf24'],
        [156, 118, '#ef4444'], [220, 122, '#38bdf8'], [96, 148, '#f472b6'],
        [142, 148, '#fbbf24'], [184, 148, '#ef4444'], [226, 148, '#fbbf24'],
      ];
      for (const [bx, by, col] of baubles) {
        cCtx.fillStyle = col; cCtx.fillRect(bx - 5, by - 5, 10, 10);
        cCtx.fillStyle = '#ffffff'; cCtx.fillRect(bx - 3, by - 3, 2, 2);
      }

      // 3 Hidden targets: Lebkuchen Heart, Straw Star, Glass Pickle
      for (const trg of st.targets) {
        if (trg.id === 'heart') {
          cCtx.fillStyle = '#92400e';
          cCtx.fillRect(trg.x - 8, trg.y - 6, 7, 7); cCtx.fillRect(trg.x + 1, trg.y - 6, 7, 7);
          cCtx.fillRect(trg.x - 6, trg.y, 12, 6); cCtx.fillRect(trg.x - 3, trg.y + 5, 6, 4);
          cCtx.fillStyle = '#fef3c7'; cCtx.fillRect(trg.x - 4, trg.y - 2, 8, 2);
        } else if (trg.id === 'star') {
          cCtx.fillStyle = '#fde047';
          cCtx.fillRect(trg.x - 2, trg.y - 9, 4, 18);
          cCtx.fillRect(trg.x - 9, trg.y - 2, 18, 4);
          cCtx.fillStyle = '#f59e0b';
          cCtx.fillRect(trg.x - 5, trg.y - 5, 10, 10);
        } else if (trg.id === 'pickle') {
          cCtx.fillStyle = '#22c55e'; cCtx.fillRect(trg.x - 5, trg.y - 9, 10, 18);
          cCtx.fillStyle = '#14532d'; cCtx.fillRect(trg.x - 3, trg.y - 4, 2, 2); cCtx.fillRect(trg.x + 1, trg.y + 2, 2, 2);
          cCtx.fillStyle = '#fef08a'; cCtx.fillRect(trg.x - 2, trg.y - 12, 4, 3);
        }
        if (trg.found) {
          cCtx.strokeStyle = '#fde047'; cCtx.lineWidth = 2;
          cCtx.strokeRect(trg.x - 12, trg.y - 12, 24, 24);
        }
      }

      // Dark night mask with warm radial flashlight hole following pointer!
      cCtx.save();
      const grad = cCtx.createRadialGradient(pointer.x, pointer.y, 18, pointer.x, pointer.y, 68);
      grad.addColorStop(0, 'rgba(254, 240, 138, 0.06)');
      grad.addColorStop(0.55, 'rgba(9, 13, 24, 0.45)');
      grad.addColorStop(1, 'rgba(7, 10, 18, 0.94)');
      cCtx.fillStyle = grad;
      cCtx.fillRect(0, 0, 320, 190);
      cCtx.restore();

      // Re-draw golden rings for already-found items so they glow through darkness
      for (const trg of st.targets) {
        if (trg.found) {
          cCtx.strokeStyle = '#fde047'; cCtx.lineWidth = 2;
          cCtx.strokeRect(trg.x - 12, trg.y - 12, 24, 24);
        }
      }
    } else if (activeId === 'catalonia') {
      const st = mg.catalonia;
      cCtx.fillStyle = '#1f1629'; cCtx.fillRect(0, 0, 320, 190);
      cCtx.fillStyle = '#451a03'; cCtx.fillRect(0, 136, 320, 54);

      const by = -Math.sin(st.bounce * Math.PI) * 12;
      // Legs & Log
      cCtx.fillStyle = '#78350f'; cCtx.fillRect(92, 122 + by, 9, 18); cCtx.fillRect(126, 122 + by, 9, 18);
      cCtx.fillStyle = '#92400e'; cCtx.fillRect(80, 74 + by, 150, 52);
      // Blanket if fed
      if (st.fed.has('blanket') || st.stage === 'rhythm') {
        cCtx.fillStyle = '#dc2626'; cCtx.fillRect(138, 72 + by, 94, 52);
        cCtx.fillStyle = '#fde047'; cCtx.fillRect(138, 86 + by, 94, 4); cCtx.fillRect(138, 106 + by, 94, 4);
        cCtx.fillStyle = '#15803d'; cCtx.fillRect(164, 72 + by, 7, 52); cCtx.fillRect(198, 72 + by, 7, 52);
      }
      // Face
      cCtx.fillStyle = '#fde68a'; cCtx.fillRect(72, 74 + by, 40, 52);
      cCtx.fillStyle = '#18181b'; cCtx.fillRect(80, 88 + by, 5, 5); cCtx.fillRect(96, 88 + by, 5, 5);
      cCtx.fillStyle = '#fb7185'; cCtx.fillRect(75, 96 + by, 5, 4); cCtx.fillRect(102, 96 + by, 5, 4);
      if (st.garlicFace > 0) {
        cCtx.fillStyle = '#18181b'; cCtx.fillRect(85, 106 + by, 12, 4);
      } else {
        cCtx.fillStyle = '#dc2626'; cCtx.fillRect(84, 104 + by, 14, 5);
      }
      // Red Barretina cap
      cCtx.fillStyle = '#dc2626'; cCtx.fillRect(72, 56 + by, 40, 18); cCtx.fillRect(62, 62 + by, 14, 10);
      cCtx.fillStyle = '#18181b'; cCtx.fillRect(72, 70 + by, 40, 4);

      if (st.fed.has('orange')) {
        cCtx.fillStyle = '#f97316'; cCtx.fillRect(30, 120, 18, 16);
        cCtx.fillStyle = '#22c55e'; cCtx.fillRect(37, 116, 4, 4);
      }
      if (st.onionOut) {
        cCtx.fillStyle = '#fef3c7'; cCtx.fillRect(246, 118, 18, 16);
        cCtx.fillStyle = '#22c55e'; cCtx.fillRect(253, 108, 4, 10);
      }
      for (const cd of st.candies) {
        cCtx.fillStyle = cd.color; cCtx.fillRect(cd.x, cd.y, 7, 7);
      }

      // Rhythm bar at bottom during rhythm stage!
      if (st.stage === 'rhythm') {
        const rx = 30, ry = 156, rw = 260, rh = 18;
        cCtx.fillStyle = '#0f172a'; cCtx.fillRect(rx, ry, rw, rh);
        // Green sweet spot in center (0.34..0.66)
        cCtx.fillStyle = 'rgba(34, 197, 94, 0.45)';
        cCtx.fillRect(rx + rw * 0.34, ry + 1, rw * 0.32, rh - 2);
        cCtx.strokeStyle = '#fbbf24'; cCtx.lineWidth = 2;
        cCtx.strokeRect(rx, ry, rw, rh);
        // Moving cursor
        const cx = rx + st.cursor * rw;
        cCtx.fillStyle = '#fde047';
        cCtx.fillRect(cx - 4, ry - 3, 8, rh + 6);
      }
    } else if (activeId === 'norway') {
      const st = mg.norway;
      cCtx.fillStyle = '#162038'; cCtx.fillRect(0, 0, 320, 190);
      // Starry window with witches!
      cCtx.fillStyle = '#090d16'; cCtx.fillRect(102, 12, 116, 56);
      cCtx.fillStyle = '#fef08a'; cCtx.fillRect(190, 20, 14, 14);
      if (!st.nisseHappy) {
        const wx = 108 + ((t * 42) % 92);
        cCtx.fillStyle = '#c084fc';
        cCtx.fillRect(wx, 40 + Math.sin(t * 6) * 4, 16, 4);
        cCtx.fillRect(wx + 5, 32 + Math.sin(t * 6) * 4, 6, 8);
      }
      cCtx.strokeStyle = '#64748b'; cCtx.lineWidth = 3; cCtx.strokeRect(102, 12, 116, 56);

      // Floor
      cCtx.fillStyle = '#475569'; cCtx.fillRect(0, 156, 320, 34);

      // 4 Brooms
      st.brooms.forEach((b, i) => {
        if (b.hidden) {
          cCtx.fillStyle = '#34d399';
          cCtx.font = 'bold 10px monospace';
          cCtx.fillText('✓', b.x - 4, b.baseY + 8);
        } else {
          const isTugged = i === st.tugIdx && !st.nisseHappy;
          const bx = b.x + (isTugged ? Math.sin(t * 28) * 3 : 0);
          const by = b.y;
          if (isTugged) {
            cCtx.fillStyle = 'rgba(192, 132, 252, 0.25)';
            cCtx.fillRect(bx - 16, by - 34, 32, 68);
          }
          cCtx.fillStyle = '#b45309'; cCtx.fillRect(bx - 2, by - 32, 5, 44);
          cCtx.fillStyle = '#fbbf24'; cCtx.fillRect(bx - 12, by + 10, 25, 18);
          cCtx.fillStyle = '#d97706'; cCtx.fillRect(bx - 10, by + 10, 21, 4);
        }
      });

      // Risgrøt porridge bowl & Nisse elf!
      if (st.porridgePlaced) {
        cCtx.fillStyle = '#f8fafc'; cCtx.fillRect(142, 152, 36, 16);
        cCtx.fillStyle = '#fef3c7'; cCtx.fillRect(146, 148, 28, 6);
        cCtx.fillStyle = '#fbbf24'; cCtx.fillRect(156, 146, 8, 4); // butter pat!
      }
      if (st.nisseHappy) {
        // Cute bearded Nisse in bright red cap!
        cCtx.fillStyle = '#dc2626'; cCtx.fillRect(150, 108, 20, 16);
        cCtx.fillStyle = '#fef3c7'; cCtx.fillRect(152, 124, 16, 12);
        cCtx.fillStyle = '#f8fafc'; cCtx.fillRect(148, 132, 24, 14);
        cCtx.fillStyle = '#18181b'; cCtx.fillRect(155, 127, 2, 2); cCtx.fillRect(163, 127, 2, 2);
      }
    } else if (activeId === 'japan') {
      const st = mg.japan;
      cCtx.fillStyle = '#1e162c'; cCtx.fillRect(0, 0, 320, 190);
      cCtx.fillStyle = 'rgba(251,113,133,0.16)'; cCtx.fillRect(12, 10, 148, 16);
      cCtx.fillStyle = '#fda4af'; cCtx.font = 'bold 9px monospace';
      cCtx.fillText('TOKYO · 25 DEC · 1974', 18, 21);

      if (st.stage === 'catch') {
        cCtx.fillStyle = '#334155'; cCtx.fillRect(0, 166, 320, 24);
        // Falling chicken & broccoli
        for (const it of st.items) {
          if (it.good) {
            cCtx.fillStyle = '#d97706'; cCtx.fillRect(it.x - 10, it.y - 8, 20, 14);
            cCtx.fillStyle = '#fbbf24'; cCtx.fillRect(it.x - 6, it.y - 5, 12, 8);
            cCtx.fillStyle = '#fef3c7'; cCtx.fillRect(it.x + 8, it.y - 3, 6, 4); // drumstick bone
          } else {
            // Broccoli decoy!
            cCtx.fillStyle = '#15803d'; cCtx.fillRect(it.x - 9, it.y - 9, 18, 12);
            cCtx.fillStyle = '#4ade80'; cCtx.fillRect(it.x - 3, it.y + 3, 6, 7);
          }
        }
        // Movable KFC Bucket
        const bx = st.bucketX - 24;
        cCtx.fillStyle = '#f8fafc'; cCtx.fillRect(bx, 130, 48, 42);
        cCtx.fillStyle = '#dc2626';
        cCtx.fillRect(bx, 130, 10, 42); cCtx.fillRect(bx + 20, 130, 10, 42); cCtx.fillRect(bx + 40, 130, 8, 42);
        cCtx.fillStyle = '#fde047'; cCtx.font = 'bold 9px monospace';
        cCtx.fillText(`${st.caught}/${st.needCatch}`, bx + 14, 155);
      } else {
        // 4-layer Kurisumasu Kēki assembly!
        cCtx.fillStyle = '#475569'; cCtx.fillRect(0, 152, 320, 38);
        cCtx.fillStyle = '#e2e8f0'; cCtx.fillRect(88, 146, 144, 8); // cake plate
        if (st.cakeLayer >= 1) {
          cCtx.fillStyle = '#fcd34d'; cCtx.fillRect(108, 108, 104, 38); // sponge
        }
        if (st.cakeLayer >= 2) {
          cCtx.fillStyle = '#fffbeb'; cCtx.fillRect(104, 100, 112, 46); // whipped cream
          cCtx.fillStyle = '#fb7185'; cCtx.fillRect(104, 122, 112, 7); // strawberry filling
          for (let i = 0; i < 6; i++) cCtx.fillRect(108 + i * 18, 92, 12, 10);
        }
        if (st.cakeLayer >= 3) {
          // Fresh red strawberries on top!
          for (const sx of [120, 154, 188]) {
            cCtx.fillStyle = '#ef4444'; cCtx.fillRect(sx, 74, 14, 18);
            cCtx.fillStyle = '#22c55e'; cCtx.fillRect(sx + 2, 70, 10, 5);
          }
        }
        if (st.cakeLayer >= 4) {
          // Chocolate Merry Christmas plaque!
          cCtx.fillStyle = '#78350f'; cCtx.fillRect(118, 46, 84, 20);
          cCtx.fillStyle = '#fde047'; cCtx.font = 'bold 8px monospace';
          cCtx.fillText('MERRY XMAS!', 126, 59);
        }
      }
    }
  }

  // ---- Main Animation & Game Update Loop ----
  let last = performance.now();
  function loop(now) {
    if (destroyed) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const t = now / 1000;

    for (const fl of snow) {
      fl.y += fl.vy * dt;
      if (fl.y > 64) { fl.y = 0; fl.x = Math.random() * 140; }
    }
    for (let i = fireworks.length - 1; i >= 0; i--) {
      const fw = fireworks[i];
      fw.x += fw.vx * dt; fw.y += fw.vy * dt; fw.vy += 45 * dt; fw.life -= dt;
      if (fw.life <= 0) fireworks.splice(i, 1);
    }

    if (phase === 'play' && activeId) {
      if (activeId === 'iceland' && mg.iceland) {
        const st = mg.iceland;
        if (!st.ladActive) {
          st.ladTimer -= dt;
          if (st.ladTimer <= 0) {
            st.ladActive = true;
            st.ladStealProg = 0;
            playNote(360, 0.08, 'square', 0.04, 480);
          }
        }
      } else if (activeId === 'germany' && mg.germany) {
        if (mg.germany.wrongFlash > 0) mg.germany.wrongFlash = Math.max(0, mg.germany.wrongFlash - dt);
      } else if (activeId === 'catalonia' && mg.catalonia) {
        const st = mg.catalonia;
        if (st.garlicFace > 0) st.garlicFace = Math.max(0, st.garlicFace - dt);
        if (st.bounce > 0) st.bounce = Math.max(0, st.bounce - dt * 3.5);
        for (const cd of st.candies) {
          cd.x += cd.vx * dt; cd.y += cd.vy * dt; cd.vy += 180 * dt;
          if (cd.y > 132) { cd.y = 132; cd.vy *= -0.25; cd.vx *= 0.7; }
        }
        if (st.stage === 'rhythm' && !st.onionOut) {
          st.cursor += st.dir * st.speed * dt;
          if (st.cursor >= 0.96) { st.cursor = 0.96; st.dir = -1; }
          if (st.cursor <= 0.04) { st.cursor = 0.04; st.dir = 1; }
        }
      } else if (activeId === 'norway' && mg.norway) {
        const st = mg.norway;
        if (!st.failed && !st.nisseHappy) {
          st.timeLeft -= dt;
          const timeEl = root.querySelector('#x25-nor-time');
          if (timeEl) timeEl.textContent = String(Math.max(0, Math.ceil(st.timeLeft)));
          st.tugSwitch -= dt;
          if (st.tugSwitch <= 0) {
            st.tugSwitch = 1.8;
            const alive = st.brooms.map((b, i) => (!b.hidden ? i : -1)).filter((i) => i >= 0);
            if (alive.length) st.tugIdx = alive[Math.floor(Math.random() * alive.length)];
          }
          // Gently float the tugged broom slightly up & back
          st.brooms.forEach((b, i) => {
            if (!b.hidden) {
              const targetY = i === st.tugIdx ? b.baseY - 14 : b.baseY;
              b.y += (targetY - b.y) * Math.min(1, dt * 5);
            }
          });
          if (st.timeLeft <= 0) {
            st.failed = true;
            sfxBad();
            renderTaskControls();
          }
        }
      } else if (activeId === 'japan' && mg.japan) {
        const st = mg.japan;
        if (st.stage === 'catch') {
          if (keys.left) st.bucketX = Math.max(32, st.bucketX - 210 * dt);
          if (keys.right) st.bucketX = Math.min(288, st.bucketX + 210 * dt);
          st.spawnTimer -= dt;
          if (st.spawnTimer <= 0) {
            st.spawnTimer = 0.65;
            st.items.push({
              x: 28 + Math.random() * 264,
              y: -10,
              vy: 85 + Math.random() * 45,
              good: Math.random() > 0.28,
            });
          }
          for (let i = st.items.length - 1; i >= 0; i--) {
            const it = st.items[i];
            it.y += it.vy * dt;
            if (it.y >= 126 && it.y <= 156 && Math.abs(it.x - st.bucketX) <= 30) {
              st.items.splice(i, 1);
              if (it.good) {
                st.caught++;
                sfxGood();
                if (st.caught >= st.needCatch) {
                  st.stage = 'cake';
                  st.items = [];
                }
                renderTaskControls();
              } else {
                sfxBad();
                st.msg = 'Ой, брокколи! Лови только золотистую курочку!';
                renderTaskControls();
              }
            } else if (it.y > 196) {
              st.items.splice(i, 1);
            }
          }
        }
      }
    }

    drawShelf(t);
    drawPlayScene(t);
    rafId = requestAnimationFrame(loop);
  }

  updateParcelButtons();
  showPhase('empty');
  rafId = requestAnimationFrame(loop);

  return function cleanup() {
    destroyed = true;
    cancelAnimationFrame(rafId);
    window.removeEventListener('keydown', onKeyDown, true);
    window.removeEventListener('keyup', onKeyUp, true);
  };
}

// Glowing 8-bit Christmas Postbox & Stack of World Parcels on the winter map (Station 25)
export function christmasPostMark(ctx, t, lit) {
  const x = 368;
  const y = 2314;
  ctx.save();
  ctx.fillStyle = 'rgba(15, 23, 42, 0.32)';
  ctx.fillRect(x - 4, y + 32, 36, 4);

  ctx.fillStyle = '#b91c1c'; ctx.fillRect(x + 2, y + 6, 16, 26);
  ctx.fillStyle = '#dc2626'; ctx.fillRect(x + 4, y + 2, 12, 6);
  ctx.fillStyle = '#f8fafc'; ctx.fillRect(x + 3, y + 1, 14, 3);
  ctx.fillStyle = '#18181b'; ctx.fillRect(x + 5, y + 11, 10, 2);
  ctx.fillStyle = lit ? '#fde047' : '#94a3b8'; ctx.fillRect(x + 7, y + 17, 6, 6);

  ctx.fillStyle = '#b45309'; ctx.fillRect(x + 19, y + 20, 12, 12);
  ctx.fillStyle = '#ef4444'; ctx.fillRect(x + 24, y + 20, 2, 12); ctx.fillRect(x + 19, y + 25, 12, 2);
  ctx.fillStyle = '#d97706'; ctx.fillRect(x + 20, y + 12, 10, 8);
  ctx.fillStyle = '#38bdf8'; ctx.fillRect(x + 24, y + 12, 2, 8);

  if (lit && Math.sin(t * 4) > -0.2) {
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(x + 14, y - 4, 2, 2);
    ctx.fillRect(x + 26, y + 6, 2, 2);
  }
  ctx.restore();
}
