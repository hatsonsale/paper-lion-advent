// ============================================================================
// Day 25 Standalone Country Mini-Games (launched from European Christmas Market)
// Each of the 5 country pavilions opens its own full-size (440×250) illustrated
// interactive game + authentic cultural letter + Christmas Atlas stamp card!
// ============================================================================

export const COUNTRIES = {
  iceland: {
    id: 'iceland',
    flag: '🇮🇸',
    country: 'Исландия',
    stamp: 'REYKJAVÍK · 25 DEC',
    title: 'Книжное наводнение (Jólabókaflóð)',
    letterFrom: 'Письмо из книжной лавки Рейкьявика',
    letter: '«У нас в ноябре в каждый дом кладут толстый каталог всех новых книг страны — Bókatíðindi. А 24–25 декабря вся Исландия дарит друг другу книги и всю ночь читает их под пледом с горячим какао! Помоги собрать 4 книжных заказа и сварить какао — только следи за Йольским Свечным воришкой, он охотится за нашей свечой!»',
    atlasFact: 'Традиция Jólabókaflóð («Рождественский книжный потоп») родилась во время Второй мировой войны: бумага была единственным товаром без строгих ограничений, поэтому исландцы начали дарить книги. А за 13 ночей до Рождества по домам бродят 13 Йольских парней (Jólasveinar) — среди них и озорной Kertasníkir, Свечной воришка!',
    color: '#38bdf8',
  },
  germany: {
    id: 'germany',
    flag: '🇩🇪',
    country: 'Германия',
    stamp: 'NÜRNBERG · 25 DEC',
    title: 'Ночная ёлка Нюрнберга и Огурец',
    letterFrom: 'Письмо с ярмарки Christkindlesmarkt',
    letter: '«Привет с самой старой рождественской ярмарки Европы в Нюрнберге! Здесь пахнет пряниками Lebkuchen, жареным миндалём и глинтвейном. Возьми тёплый фонарь и обыщи в темноте ветки нашей огромной ёлки — среди шариков спрятаны 5 старинных немецких украшений, включая легендарный стеклянный огурец Weihnachtsgurke!»',
    atlasFact: 'Стеклянные ёлочные игрушки в форме овощей и фруктов начали выдувать стеклодувы в Тюрингии ещё в XIX веке. По легенде, кто утром 25 декабря первым найдёт замаскированный зелёный огурец на ёлке — получает дополнительный подарок и удачу на весь следующий год!',
    color: '#22c55e',
  },
  catalonia: {
    id: 'catalonia',
    flag: '🇪🇸',
    country: 'Каталония',
    stamp: 'BARCELONA · 25 DEC',
    title: 'Полено Caga Tió и ритм-песенка',
    letterFrom: 'Письмо из Барселоны',
    letter: '«Знакомься, это Tió de Nadal — наше улыбающееся рождественское полено в красной шапочке-барретине! С 8 декабря мы укрываем его пледом и кормим мандаринами, а 25 декабря поём песенку „Caga tió, avellanes i torrons!“ и стучим палочками в ритм, чтобы из-под пледа посыпались турроны и подарки!»',
    atlasFact: 'У каталонского Tió de Nadal есть смешной сигнал финала: когда все сладости и мелкие подарки уже «выпали» из-под клетчатого пледа, последней появляется луковица, чеснок или солёная селёдка — значит, полено устало и вернётся только в следующем декабре!',
    color: '#ef4444',
  },
  norway: {
    id: 'norway',
    flag: '🇳🇴',
    country: 'Норвегия',
    stamp: 'OSLO · 25 DEC',
    title: 'Ночь ведьм и каша для Nisse',
    letterFrom: 'Письмо из избушки у фьорда',
    letter: '«В рождественскую ночь Julaften в Норвегии принято прятать все мётлы и швабры в доме — старинное поверье гласит, что пролетающие ведьмы могут угнать их на прогулку! Успей за 28 секунд спрятать все 5 мётел в сундук и выставить миску горячей рисовой каши Risgrøt для доброго домового Nisse!»',
    atlasFact: 'В миску с рождественской кашей Risgrøt в Норвегии прячут один-единственный очищенный миндаль: кому он попадётся в тарелке, тот выигрывает марципановую свинку (Julegris) на удачу! А сытый домовой Nisse в красном колпаке охраняет дом весь год.',
    color: '#a78bfa',
  },
  japan: {
    id: 'japan',
    flag: '🇯🇵',
    country: 'Япония',
    stamp: 'TOKYO · 25 DEC',
    title: 'KFC 1974 года и Kurisumasu Kēki',
    letterFrom: 'Письмо с неоновых улиц Токио',
    letter: '«В Японии 25 декабря — романтический вечер с миллионами огоньков иллюминации, а главный рождественский ужин — праздничное ведёрко из KFC (очередь бронируют за два месяца!) и белый клубничный торт Kurisumasu Kēki. Поймай 8 хрустящих кусочков и собери идеальный 5-слойный торт!»',
    atlasFact: 'Традиция есть KFC на Рождество родилась в 1974 году благодаря рекламной кампании «Kurisumasu ni wa Kentakkī!» («К Рождеству — Кентукки!»). Сегодня 24–25 декабря в Японии продаётся до 3,6 млн рождественских ведёрок, а полковника Сандерса у входа наряжают в костюм Санты!',
    color: '#fb7185',
  },
};

// ---- Retro Synth SFX ----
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
function sfxGood() { playNote(640, 0.08, 'triangle', 0.06, 920); }
function sfxBad() { playNote(210, 0.1, 'sawtooth', 0.045, 130); }
function sfxBonk() { playNote(250, 0.07, 'square', 0.05, 380); }
function sfxStamp() {
  [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => playNote(f, 0.12, 'triangle', 0.07), i * 75));
}

export function mountCountryMiniGame(container, countryId, onCountryDone) {
  const info = COUNTRIES[countryId];
  container.innerHTML = '';

  const root = document.createElement('div');
  root.className = 'xmas25-single-wrap';
  root.innerHTML = `
    <!-- Phase 1: Atmospheric Country Letter -->
    <div class="xmas25-letter" id="x25-letter">
      <div class="xmas25-stamp-badge" style="border-color:${info.color}">${info.flag} ${info.stamp}</div>
      <h3>${info.title}</h3>
      <div class="xmas25-letter-from">${info.letterFrom}</div>
      <p class="xmas25-letter-body">${info.letter}</p>
      <button type="button" class="btn-primary" id="x25-start-btn">▶ Начать игру в павильоне</button>
    </div>

    <!-- Phase 2: Full-size 440×250 Illustrated Minigame -->
    <div class="xmas25-bigplay hidden" id="x25-play">
      <div class="xmas25-bigplay-top">
        <span class="xmas25-stamp-badge" style="border-color:${info.color}">${info.flag} ${info.country}</span>
        <div class="xmas25-big-status" id="x25-status"></div>
      </div>
      <canvas id="x25-cv" width="440" height="250"></canvas>
      <div class="xmas25-big-controls" id="x25-controls"></div>
    </div>

    <!-- Phase 3: Atlas Stamp Card -->
    <div class="xmas25-atlas hidden" id="x25-atlas">
      <div class="xmas25-stamp-badge" style="border-color:${info.color}">${info.flag} ${info.stamp} · МАРКА ПОЛУЧЕНА!</div>
      <h3>${info.title}</h3>
      <div class="xmas25-fact">${info.atlasFact}</div>
      <div class="xmas25-atlas-actions">
        <button type="button" class="btn-primary" id="x25-claim-btn">★ Забрать марку и вернуться на ярмарку</button>
        <button type="button" class="btn-pixel" id="x25-replay-btn">↻ Сыграть ещё раз</button>
      </div>
    </div>
  `;
  container.appendChild(root);

  const letterBox = root.querySelector('#x25-letter');
  const playBox = root.querySelector('#x25-play');
  const atlasBox = root.querySelector('#x25-atlas');
  const cv = root.querySelector('#x25-cv');
  const ctx = cv.getContext('2d');
  const statusEl = root.querySelector('#x25-status');
  const controlsEl = root.querySelector('#x25-controls');

  let phase = 'letter';
  let destroyed = false;
  let rafId = 0;
  let st = null;
  const pointer = { x: 220, y: 125 };
  const keys = { left: false, right: false };
  const particles = [];

  function spawnSparks(x, y, color = '#fde047', n = 10) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 30 + Math.random() * 80;
      particles.push({ x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd - 30, color, life: 0.65 });
    }
  }

  function setPhase(p) {
    phase = p;
    letterBox.classList.toggle('hidden', p !== 'letter');
    playBox.classList.toggle('hidden', p !== 'play');
    atlasBox.classList.toggle('hidden', p !== 'atlas');
  }

  function winCountry() {
    sfxStamp();
    setPhase('atlas');
  }

  // ---- Initialize country-specific rich state ----
  function initGame() {
    particles.length = 0;
    if (countryId === 'iceland') {
      st = {
        step: 'books', // 'books' -> 'cocoa'
        orderIdx: 0,
        orders: [
          { idx: 2, clue: 'Заказ 1/4: «Книга про Бумажного льва»' },
          { idx: 0, clue: 'Заказ 2/4: «Северные сказки под сиянием»' },
          { idx: 4, clue: 'Заказ 3/4: «Атлас вулканов и снега»' },
          { idx: 1, clue: 'Заказ 4/4: «Альбом зимних гравюр»' },
        ],
        picked: new Set(),
        cocoaStep: 0,
        ladActive: false,
        ladX: 16,
        ladTimer: 3.5,
        shooed: 0,
        note: 'Кликай по книгам на полке! Прогоняй Свечного воришку слева!',
      };
    } else if (countryId === 'germany') {
      st = {
        targets: [
          { id: 'heart', name: 'Пряничное сердце', x: 165, y: 170, r: 18, found: false },
          { id: 'star', name: 'Соломенная звезда', x: 222, y: 82, r: 17, found: false },
          { id: 'nutcracker', name: 'Щелкунчик', x: 274, y: 178, r: 18, found: false },
          { id: 'bell', name: 'Золотой колокольчик', x: 182, y: 122, r: 17, found: false },
          { id: 'pickle', name: 'Стеклянный огурец', x: 256, y: 134, r: 17, found: false },
        ],
        wrongFlash: 0,
        note: 'Води фонариком по ночной ёлке и найди все 5 старинных игрушек!',
      };
    } else if (countryId === 'catalonia') {
      st = {
        stage: 'feed', // 'feed' -> 'rhythm'
        fed: new Set(),
        garlicFace: 0,
        hits: 0,
        needHits: 8,
        notes: [], // scrolling rhythm notes x from 420 -> 70
        spawnTimer: 0.4,
        bounce: 0,
        candies: [],
        onionOut: false,
        note: 'Угости Tió тремя правильными вещами (осторожно с чесноком!)',
      };
    } else if (countryId === 'norway') {
      st = {
        timeLeft: 28.0,
        failed: false,
        brooms: [
          { x: 64, y: 174, baseY: 174, hidden: false },
          { x: 142, y: 184, baseY: 184, hidden: false },
          { x: 224, y: 176, baseY: 176, hidden: false },
          { x: 304, y: 182, baseY: 182, hidden: false },
          { x: 378, y: 172, baseY: 172, hidden: false },
        ],
        porridgePlaced: false,
        nisseHappy: false,
        tugIdx: 0,
        tugTimer: 1.7,
        note: 'Кликай по всем 5 мётлам, чтобы спрятать в сундук, и поставь кашу Risgrøt!',
      };
    } else if (countryId === 'japan') {
      st = {
        stage: 'catch', // 'catch' -> 'cake'
        bucketX: 220,
        caught: 0,
        needCatch: 8,
        items: [],
        spawnTimer: 0.5,
        cakeLayer: 0, // 0..5
        note: 'Поймай 8 хрустящих кусочков (двигай мышкой или ← →), избегай брокколи и снежков!',
      };
    }
    renderControls();
    setPhase('play');
  }

  function renderControls() {
    controlsEl.innerHTML = '';
    if (phase !== 'play' || !st) return;

    if (countryId === 'iceland') {
      if (st.step === 'books') {
        const cur = st.orders[st.orderIdx];
        statusEl.innerHTML = `<strong>${cur.clue}</strong> · ${st.note}`;
      } else {
        const steps = ['🥛 Молоко', '🍫 Горький шоколад', '☁️ Маршмеллоу'];
        statusEl.innerHTML = `<strong>Свари какао (${st.cocoaStep}/3):</strong> ${st.note}`;
        steps.forEach((lbl, idx) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 't24-btn' + (idx < st.cocoaStep ? ' done' : '');
          b.disabled = idx < st.cocoaStep;
          b.textContent = idx < st.cocoaStep ? `✓ ${lbl}` : lbl;
          b.onclick = () => {
            if (idx === st.cocoaStep) {
              st.cocoaStep++;
              st.note = 'Аромат на весь Рейкьявик!';
              sfxGood();
              spawnSparks(350, 185, '#fef08a', 10);
              if (st.cocoaStep >= 3) setTimeout(() => { if (!destroyed) winCountry(); }, 500);
              else renderControls();
            } else {
              st.note = 'Сначала нужен предыдущий ингредиент!';
              sfxBad();
              renderControls();
            }
          };
          controlsEl.appendChild(b);
        });
      }
    } else if (countryId === 'germany') {
      const done = st.targets.filter((t) => t.found).length;
      statusEl.innerHTML = `<strong>Найдено ${done} / 5</strong> · ${st.note}`;
      for (const t of st.targets) {
        const chip = document.createElement('span');
        chip.className = 'x25-chip' + (t.found ? ' found' : '');
        chip.textContent = `${t.found ? '✓' : '○'} ${t.name}`;
        controlsEl.appendChild(chip);
      }
    } else if (countryId === 'catalonia') {
      if (st.stage === 'feed') {
        statusEl.innerHTML = `<strong>Шаг 1/2 · Угощение (${st.fed.size}/3):</strong> ${st.note}`;
        const treats = [
          { id: 'orange', lbl: '🍊 Мандарин', ok: true },
          { id: 'blanket', lbl: '🧣 Клетчатый плед', ok: true },
          { id: 'turron', lbl: '🍯 Туррон и орехи', ok: true },
          { id: 'garlic', lbl: '🧄 Чеснок', ok: false },
        ];
        for (const tr of treats) {
          const b = document.createElement('button');
          b.type = 'button';
          const used = st.fed.has(tr.id);
          b.className = 't24-btn' + (used ? ' done' : '');
          b.disabled = used;
          b.textContent = used ? `✓ ${tr.lbl}` : tr.lbl;
          b.onclick = () => {
            if (tr.ok) {
              st.fed.add(tr.id);
              st.bounce = 1;
              sfxGood();
              spawnSparks(170, 130, '#fde047', 10);
              if (st.fed.size >= 3) {
                st.stage = 'rhythm';
                st.note = 'Отстучи 8 нот песенки, когда нота входит в золотой круг (Space или кнопка)!';
              } else {
                st.note = 'Tió довольно улыбается!';
              }
            } else {
              st.garlicFace = 1.2;
              st.note = 'Чеснок — только в самом конце праздника!';
              sfxBad();
            }
            renderControls();
          };
          controlsEl.appendChild(b);
        }
      } else {
        statusEl.innerHTML = `<strong>Шаг 2/2 · Ритм (${st.hits}/${st.needHits}):</strong> ${st.note}`;
        const hitBtn = document.createElement('button');
        hitBtn.type = 'button';
        hitBtn.className = 'btn-primary';
        hitBtn.textContent = '🥢 Стукнуть в ритм! (Space / Клик)';
        hitBtn.onpointerdown = (e) => { e.preventDefault(); triggerCataloniaBeat(); };
        controlsEl.appendChild(hitBtn);
      }
    } else if (countryId === 'norway') {
      const hidden = st.brooms.filter((b) => b.hidden).length;
      if (st.failed) {
        statusEl.innerHTML = `<strong>Время вышло!</strong> Ведьмы подлетели слишком близко!`;
        const retry = document.createElement('button');
        retry.type = 'button';
        retry.className = 'btn-primary';
        retry.textContent = '↻ Попробовать снова';
        retry.onclick = () => initGame();
        controlsEl.appendChild(retry);
      } else {
        statusEl.innerHTML = `<strong>⏱ <span id="x25-nor-t">${Math.ceil(st.timeLeft)}</span>с</strong> · Мётлы: ${hidden}/5 · Каша: ${st.porridgePlaced ? '✓' : '○'} · ${st.note}`;
        const pBtn = document.createElement('button');
        pBtn.type = 'button';
        pBtn.className = 't24-btn' + (st.porridgePlaced ? ' done' : ' t24-btn-accent');
        pBtn.disabled = st.porridgePlaced;
        pBtn.textContent = st.porridgePlaced ? '✓ Каша Risgrøt у двери!' : '🥣 Выставить кашу Risgrøt для Nisse';
        pBtn.onclick = () => {
          st.porridgePlaced = true;
          sfxGood();
          spawnSparks(220, 200, '#fde047', 12);
          checkNorwayDone();
          renderControls();
        };
        controlsEl.appendChild(pBtn);
      }
    } else if (countryId === 'japan') {
      if (st.stage === 'catch') {
        statusEl.innerHTML = `<strong>Шаг 1/2 · Заказ KFC (${st.caught}/${st.needCatch}):</strong> ${st.note}`;
      } else {
        const layers = ['1. Бисквит', '2. Сливки', '3. Клубника', '4. Крем-узор', '5. Табличка & Свеча'];
        statusEl.innerHTML = `<strong>Шаг 2/2 · Собери Kurisumasu Kēki (${st.cakeLayer}/5):</strong> выкладывай слои по порядку!`;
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
              spawnSparks(220, 140 - st.cakeLayer * 14, '#fb7185', 10);
              if (st.cakeLayer >= 5) setTimeout(() => { if (!destroyed) winCountry(); }, 650);
              else renderControls();
            } else {
              sfxBad();
            }
          };
          controlsEl.appendChild(b);
        });
      }
    }
  }

  function triggerCataloniaBeat() {
    if (countryId !== 'catalonia' || !st || st.stage !== 'rhythm' || st.onionOut) return;
    // Target zone x = 96, tolerance +-32
    let bestIdx = -1;
    let bestD = 999;
    st.notes.forEach((n, i) => {
      const d = Math.abs(n.x - 96);
      if (d < bestD) { bestD = d; bestIdx = i; }
    });
    if (bestIdx >= 0 && bestD <= 34) {
      st.notes.splice(bestIdx, 1);
      st.hits++;
      st.bounce = 1;
      sfxBonk();
      spawnSparks(96, 214, '#34d399', 10);
      for (let i = 0; i < 6; i++) {
        st.candies.push({
          x: 270 + Math.random() * 26,
          y: 138,
          vx: 30 + Math.random() * 65,
          vy: -60 - Math.random() * 50,
          color: ['#fde047', '#fb7185', '#38bdf8', '#34d399'][Math.floor(Math.random() * 4)],
        });
      }
      const lines = [
        '«Caga tió!» — посыпались орешки!',
        '«Avellanes i torrons!» — вылетел туррон!',
        '«No caguis arengades!» — летят конфеты!',
        '«Que són massa salades!» — ещё подарки!',
        '«Caga torrons!» — полный мешок сладостей!',
        '«Que són més bons!» — Tió в ударе!',
        '«Caga tió!» — последний аккорд!',
        'Выпала смешная луковица — праздник удался!',
      ];
      st.note = lines[Math.min(st.hits - 1, lines.length - 1)];
      if (st.hits >= st.needHits) {
        st.onionOut = true;
        renderControls();
        setTimeout(() => { if (!destroyed && phase === 'play') winCountry(); }, 800);
      } else {
        renderControls();
      }
    } else {
      sfxBad();
      st.note = 'Чуть мимо — лови ноту прямо в золотом круге слева!';
      renderControls();
    }
  }

  function checkNorwayDone() {
    if (!st || st.failed || st.nisseHappy) return;
    if (st.brooms.every((b) => b.hidden) && st.porridgePlaced) {
      st.nisseHappy = true;
      st.note = 'Домовой Nisse попробовал кашу и прогнал всех ведьм!';
      spawnSparks(220, 150, '#fde047', 16);
      renderControls();
      setTimeout(() => { if (!destroyed && phase === 'play') winCountry(); }, 950);
    }
  }

  // ---- Pointer & Keyboard Input ----
  function updatePtr(e) {
    const r = cv.getBoundingClientRect();
    pointer.x = ((e.clientX - r.left) / r.width) * cv.width;
    pointer.y = ((e.clientY - r.top) / r.height) * cv.height;
    if (countryId === 'japan' && phase === 'play' && st?.stage === 'catch') {
      st.bucketX = Math.max(36, Math.min(404, pointer.x));
    }
  }
  cv.addEventListener('pointermove', updatePtr);
  cv.addEventListener('pointerdown', (e) => {
    updatePtr(e);
    if (phase !== 'play' || !st) return;
    const { x, y } = pointer;

    if (countryId === 'iceland') {
      // Check Yule Lad click (left area x: 10..96, y: 120..235)
      if (st.ladActive && x >= 6 && x <= 104 && y >= 115 && y <= 240) {
        st.ladActive = false;
        st.ladTimer = 4.2;
        st.shooed++;
        st.note = 'Ха! Прогнала Свечного воришку!';
        sfxGood();
        spawnSparks(48, 168, '#fb7185', 12);
        renderControls();
        return;
      }
      if (st.step === 'books') {
        // 6 books at x = 112 + i*52, w = 44, y = 66..162
        for (let i = 0; i < 6; i++) {
          const bx = 112 + i * 52;
          if (x >= bx && x <= bx + 44 && y >= 60 && y <= 168) {
            const need = st.orders[st.orderIdx].idx;
            if (i === need) {
              st.picked.add(i);
              st.orderIdx++;
              st.note = 'Отличный выбор!';
              sfxGood();
              spawnSparks(bx + 22, 100, '#fde047', 10);
              if (st.orderIdx >= st.orders.length) {
                st.step = 'cocoa';
                st.note = 'Все 4 книги собраны! Теперь свари какао по порядку!';
              }
            } else {
              st.note = 'Не та книга — посмотри заказ в каталоге выше!';
              sfxBad();
            }
            renderControls();
            break;
          }
        }
      }
    } else if (countryId === 'germany') {
      let hit = false;
      for (const trg of st.targets) {
        if (!trg.found && Math.hypot(x - trg.x, y - trg.y) <= trg.r + 7) {
          trg.found = true;
          hit = true;
          st.note = `Найдено: ${trg.name}!`;
          sfxGood();
          spawnSparks(trg.x, trg.y, '#fde047', 14);
          renderControls();
          if (st.targets.every((z) => z.found)) {
            setTimeout(() => { if (!destroyed && phase === 'play') winCountry(); }, 650);
          }
          break;
        }
      }
      if (!hit) { st.wrongFlash = 0.2; sfxBad(); }
    } else if (countryId === 'catalonia') {
      if (st.stage === 'rhythm') triggerCataloniaBeat();
    } else if (countryId === 'norway') {
      if (st.failed || st.nisseHappy) return;
      for (const b of st.brooms) {
        if (!b.hidden && Math.hypot(x - b.x, y - b.y) <= 32) {
          b.hidden = true;
          sfxGood();
          spawnSparks(b.x, b.y, '#34d399', 10);
          checkNorwayDone();
          renderControls();
          break;
        }
      }
    }
  });

  function onKeyDown(e) {
    if (destroyed || phase !== 'play') return;
    if (countryId === 'catalonia' && st?.stage === 'rhythm' && e.code === 'Space') {
      e.preventDefault(); e.stopPropagation();
      if (!e.repeat) triggerCataloniaBeat();
    }
    if (countryId === 'japan' && st?.stage === 'catch') {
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

  root.querySelector('#x25-start-btn').onclick = () => { sfxClick(); initGame(); };
  root.querySelector('#x25-replay-btn').onclick = () => { sfxClick(); initGame(); };
  root.querySelector('#x25-claim-btn').onclick = () => {
    sfxStamp();
    if (typeof onCountryDone === 'function') onCountryDone(countryId);
  };

  // ---- Rich 440×250 Canvas Rendering ----
  function drawScene(t) {
    ctx.clearRect(0, 0, 440, 250);
    if (phase !== 'play' || !st) return;

    if (countryId === 'iceland') {
      // Cozy Reykjavik library + Northern Lights panoramic window!
      ctx.fillStyle = '#0e1b2e'; ctx.fillRect(0, 0, 440, 250);
      // Aurora waves
      ctx.fillStyle = 'rgba(52, 211, 153, 0.24)'; ctx.fillRect(0, 8 + Math.sin(t * 2) * 4, 440, 18);
      ctx.fillStyle = 'rgba(56, 189, 248, 0.18)'; ctx.fillRect(0, 22 + Math.cos(t * 1.5) * 4, 440, 14);
      // Timber bookshelf frame & desk
      ctx.fillStyle = '#5c3317'; ctx.fillRect(102, 54, 326, 122);
      ctx.fillStyle = '#2b180b'; ctx.fillRect(108, 60, 314, 108);
      ctx.fillStyle = '#78350f'; ctx.fillRect(0, 174, 440, 76);
      ctx.fillStyle = '#b45309'; ctx.fillRect(0, 174, 440, 5);

      // Glowing candle on left
      ctx.fillStyle = '#fef3c7'; ctx.fillRect(42, 134, 18, 42);
      ctx.fillStyle = '#fbbf24'; ctx.fillRect(47, 118 + Math.sin(t * 12) * 2, 8, 14);
      ctx.fillStyle = 'rgba(253,224,71,0.22)'; ctx.beginPath(); ctx.arc(51, 125, 32, 0, Math.PI * 2); ctx.fill();

      // 6 Illustrated Icelandic books!
      const books = [
        { bg: '#2563eb', icon: '❄️', title: 'СЕВЕР' },
        { bg: '#7c3aed', icon: '🎨', title: 'ГРАВЮР' },
        { bg: '#d97706', icon: '🦁', title: 'ЛЕВ' },
        { bg: '#0f766e', icon: '🐋', title: 'ФЬОРД' },
        { bg: '#b91c1c', icon: '🌋', title: 'ВУЛКАН' },
        { bg: '#334155', icon: '🌙', title: 'НОЧЬ' },
      ];
      books.forEach((b, i) => {
        const bx = 112 + i * 52;
        const picked = st.picked.has(i);
        const by = picked ? 62 : 76;
        ctx.fillStyle = b.bg; ctx.fillRect(bx, by, 44, 88);
        ctx.fillStyle = '#fef3c7'; ctx.fillRect(bx + 39, by + 3, 5, 82);
        ctx.font = '18px sans-serif'; ctx.fillText(b.icon, bx + 10, by + 40);
        ctx.fillStyle = '#fef3c7'; ctx.font = 'bold 8px monospace'; ctx.fillText(b.title, bx + 4, by + 72);
        if (picked) {
          ctx.strokeStyle = '#fde047'; ctx.lineWidth = 2; ctx.strokeRect(bx - 1, by - 1, 46, 90);
        }
      });

      // Cocoa mug on desk
      ctx.fillStyle = '#f8fafc'; ctx.fillRect(326, 188, 56, 46);
      ctx.strokeStyle = '#f8fafc'; ctx.lineWidth = 5; ctx.strokeRect(380, 198, 12, 24);
      ctx.fillStyle = st.cocoaStep >= 2 ? '#7c2d12' : st.cocoaStep >= 1 ? '#fef3c7' : '#334155';
      ctx.fillRect(331, 192, 46, 12);
      if (st.cocoaStep >= 3) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(336, 190, 8, 6); ctx.fillRect(350, 191, 8, 6); ctx.fillRect(364, 190, 8, 6);
      }

      // Candle-Stealer Yule Lad sneaking on left!
      if (st.ladActive) {
        const ly = 148 - Math.sin(t * 9) * 4;
        ctx.fillStyle = '#dc2626'; ctx.fillRect(16, ly, 30, 14);
        ctx.fillStyle = '#fef3c7'; ctx.fillRect(18, ly + 14, 26, 18);
        ctx.fillStyle = '#18181b'; ctx.fillRect(23, ly + 19, 3, 3); ctx.fillRect(35, ly + 19, 3, 3);
        ctx.fillStyle = '#e2e8f0'; ctx.fillRect(18, ly + 28, 26, 12);
        ctx.fillStyle = '#fde047'; ctx.font = 'bold 10px monospace'; ctx.fillText('КЛИКНИ!', 8, ly - 6);
      }
    } else if (countryId === 'germany') {
      // Giant dark Nürnberg Christmas tree with warm lantern beam!
      ctx.fillStyle = st.wrongFlash > 0 ? '#2b1218' : '#090f1d'; ctx.fillRect(0, 0, 440, 250);
      // Warm market stalls silhouette in background
      ctx.fillStyle = '#1e293b'; ctx.fillRect(14, 154, 70, 96); ctx.fillRect(356, 154, 70, 96);
      ctx.fillStyle = '#7f1d1d'; ctx.fillRect(10, 144, 78, 12); ctx.fillRect(352, 144, 78, 12);
      // Giant layered spruce
      ctx.fillStyle = '#78350f'; ctx.fillRect(204, 214, 32, 32);
      ctx.fillStyle = '#14532d'; ctx.fillRect(96, 168, 248, 48);
      ctx.fillStyle = '#166534'; ctx.fillRect(122, 122, 196, 48);
      ctx.fillStyle = '#15803d'; ctx.fillRect(150, 78, 140, 46);
      ctx.fillRect(178, 38, 84, 42);
      ctx.fillStyle = '#fde047'; ctx.fillRect(212, 14, 16, 22); ctx.fillRect(204, 22, 32, 8);

      // Decoy baubles
      const baubles = [
        [192, 60, '#ef4444'], [246, 66, '#fbbf24'], [166, 100, '#38bdf8'], [216, 106, '#f472b6'],
        [272, 102, '#ef4444'], [138, 148, '#fbbf24'], [218, 150, '#ef4444'], [304, 152, '#38bdf8'],
        [124, 196, '#f472b6'], [208, 198, '#fbbf24'], [244, 196, '#ef4444'], [316, 194, '#fbbf24'],
      ];
      for (const [bx, by, col] of baubles) {
        ctx.fillStyle = col; ctx.fillRect(bx - 6, by - 6, 12, 12);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(bx - 4, by - 4, 2, 2);
      }

      // 5 Hidden Historic Ornaments
      for (const trg of st.targets) {
        if (trg.id === 'heart') {
          ctx.fillStyle = '#92400e';
          ctx.fillRect(trg.x - 10, trg.y - 7, 9, 9); ctx.fillRect(trg.x + 1, trg.y - 7, 9, 9);
          ctx.fillRect(trg.x - 8, trg.y + 1, 16, 7); ctx.fillRect(trg.x - 4, trg.y + 7, 8, 5);
          ctx.fillStyle = '#fef3c7'; ctx.fillRect(trg.x - 5, trg.y - 2, 10, 2);
        } else if (trg.id === 'star') {
          ctx.fillStyle = '#fde047';
          ctx.fillRect(trg.x - 3, trg.y - 11, 6, 22); ctx.fillRect(trg.x - 11, trg.y - 3, 22, 6);
          ctx.fillStyle = '#f59e0b'; ctx.fillRect(trg.x - 6, trg.y - 6, 12, 12);
        } else if (trg.id === 'nutcracker') {
          ctx.fillStyle = '#18181b'; ctx.fillRect(trg.x - 6, trg.y - 12, 12, 7); // tall hat
          ctx.fillStyle = '#fde68a'; ctx.fillRect(trg.x - 5, trg.y - 5, 10, 7);  // face
          ctx.fillStyle = '#dc2626'; ctx.fillRect(trg.x - 6, trg.y + 2, 12, 10); // red coat
          ctx.fillStyle = '#fde047'; ctx.fillRect(trg.x - 4, trg.y + 5, 8, 2);
        } else if (trg.id === 'bell') {
          ctx.fillStyle = '#fbbf24';
          ctx.fillRect(trg.x - 5, trg.y - 8, 10, 8); ctx.fillRect(trg.x - 8, trg.y, 16, 7);
          ctx.fillStyle = '#fef08a'; ctx.fillRect(trg.x - 2, trg.y + 7, 4, 4);
        } else if (trg.id === 'pickle') {
          ctx.fillStyle = '#22c55e'; ctx.fillRect(trg.x - 5, trg.y - 11, 10, 22);
          ctx.fillStyle = '#14532d'; ctx.fillRect(trg.x - 3, trg.y - 5, 2, 2); ctx.fillRect(trg.x + 1, trg.y + 3, 2, 2);
          ctx.fillStyle = '#fef08a'; ctx.fillRect(trg.x - 2, trg.y - 14, 4, 3);
        }
      }

      // Darkness mask with warm golden lantern beam following pointer!
      ctx.save();
      const grad = ctx.createRadialGradient(pointer.x, pointer.y, 24, pointer.x, pointer.y, 88);
      grad.addColorStop(0, 'rgba(254, 240, 138, 0.08)');
      grad.addColorStop(0.55, 'rgba(9, 13, 24, 0.5)');
      grad.addColorStop(1, 'rgba(6, 9, 18, 0.95)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 440, 250);
      ctx.restore();

      for (const trg of st.targets) {
        if (trg.found) {
          ctx.strokeStyle = '#fde047'; ctx.lineWidth = 2;
          ctx.strokeRect(trg.x - 14, trg.y - 14, 28, 28);
        }
      }
    } else if (countryId === 'catalonia') {
      // Cozy Catalan hearth + smiling Caga Tió + scrolling rhythm staff!
      ctx.fillStyle = '#1f1428'; ctx.fillRect(0, 0, 440, 250);
      // Warm fireplace glow on left
      ctx.fillStyle = '#3b180e'; ctx.fillRect(14, 42, 74, 128);
      ctx.fillStyle = '#f97316'; ctx.fillRect(30, 114 + Math.sin(t * 10) * 3, 40, 42);
      ctx.fillStyle = '#fde047'; ctx.fillRect(38, 126 + Math.cos(t * 12) * 3, 24, 28);
      // Floor
      ctx.fillStyle = '#451a03'; ctx.fillRect(0, 168, 440, 82);

      const by = -Math.sin(st.bounce * Math.PI) * 14;
      // Smiling Caga Tió log
      ctx.fillStyle = '#78350f'; ctx.fillRect(138, 152 + by, 10, 20); ctx.fillRect(184, 152 + by, 10, 20);
      ctx.fillStyle = '#92400e'; ctx.fillRect(122, 92 + by, 188, 62);
      if (st.fed.has('blanket') || st.stage === 'rhythm') {
        ctx.fillStyle = '#dc2626'; ctx.fillRect(192, 90 + by, 120, 62);
        ctx.fillStyle = '#fde047'; ctx.fillRect(192, 108 + by, 120, 5); ctx.fillRect(192, 130 + by, 120, 5);
        ctx.fillStyle = '#15803d'; ctx.fillRect(224, 90 + by, 8, 62); ctx.fillRect(268, 90 + by, 8, 62);
      }
      ctx.fillStyle = '#fde68a'; ctx.fillRect(112, 92 + by, 48, 62);
      ctx.fillStyle = '#18181b'; ctx.fillRect(122, 108 + by, 6, 6); ctx.fillRect(142, 108 + by, 6, 6);
      ctx.fillStyle = '#fb7185'; ctx.fillRect(116, 118 + by, 6, 5); ctx.fillRect(148, 118 + by, 6, 5);
      ctx.fillStyle = st.garlicFace > 0 ? '#18181b' : '#dc2626';
      ctx.fillRect(126, 128 + by, 18, 6);
      // Red Barretina cap
      ctx.fillStyle = '#dc2626'; ctx.fillRect(112, 70 + by, 48, 22); ctx.fillRect(98, 76 + by, 18, 14);
      ctx.fillStyle = '#18181b'; ctx.fillRect(112, 88 + by, 48, 4);

      if (st.onionOut) {
        ctx.fillStyle = '#fef3c7'; ctx.fillRect(334, 148, 24, 20);
        ctx.fillStyle = '#22c55e'; ctx.fillRect(343, 134, 6, 14);
      }
      for (const cd of st.candies) {
        ctx.fillStyle = cd.color; ctx.fillRect(cd.x, cd.y, 8, 8);
      }

      // Scrolling Guitar-Hero / Taiko Rhythm Track at bottom!
      if (st.stage === 'rhythm') {
        ctx.fillStyle = 'rgba(15, 23, 42, 0.92)'; ctx.fillRect(24, 194, 392, 40);
        ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2; ctx.strokeRect(24, 194, 392, 40);
        // Target circle at x=96
        ctx.fillStyle = 'rgba(34, 197, 94, 0.32)';
        ctx.beginPath(); ctx.arc(96, 214, 16, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#fde047'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(96, 214, 16, 0, Math.PI * 2); ctx.stroke();
        // Incoming musical notes
        for (const n of st.notes) {
          ctx.fillStyle = n.color;
          ctx.beginPath(); ctx.arc(n.x, 214, 11, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#0f172a'; ctx.font = 'bold 11px monospace'; ctx.fillText('♪', n.x - 4, 218);
        }
      }
    } else if (countryId === 'norway') {
      // Moonlit Norwegian fjord cabin with 2 windows & flying witches!
      ctx.fillStyle = '#17213a'; ctx.fillRect(0, 0, 440, 250);
      // Timber wall planks
      ctx.fillStyle = 'rgba(255,255,255,0.03)';
      for (let y = 0; y < 200; y += 22) ctx.fillRect(0, y, 440, 2);
      // Two starry fjord windows
      for (const wx0 of [58, 256]) {
        ctx.fillStyle = '#090e1c'; ctx.fillRect(wx0, 18, 126, 68);
        ctx.fillStyle = '#fef08a'; ctx.fillRect(wx0 + 96, 28, 14, 14);
        if (!st.nisseHappy) {
          const wx = wx0 + 8 + ((t * 54 + wx0) % 98);
          ctx.fillStyle = '#c084fc';
          ctx.fillRect(wx, 50 + Math.sin(t * 6) * 5, 18, 4);
          ctx.fillRect(wx + 6, 40 + Math.sin(t * 6) * 5, 6, 10);
        }
        ctx.strokeStyle = '#64748b'; ctx.lineWidth = 3; ctx.strokeRect(wx0, 18, 126, 68);
      }
      ctx.fillStyle = '#475569'; ctx.fillRect(0, 206, 440, 44);

      // 5 Brooms
      st.brooms.forEach((b, i) => {
        if (b.hidden) {
          ctx.fillStyle = '#34d399'; ctx.font = 'bold 12px monospace'; ctx.fillText('✓', b.x - 5, b.baseY + 8);
        } else {
          const isTug = i === st.tugIdx && !st.nisseHappy;
          const bx = b.x + (isTug ? Math.sin(t * 28) * 4 : 0);
          if (isTug) {
            ctx.fillStyle = 'rgba(192, 132, 252, 0.25)';
            ctx.fillRect(bx - 18, b.y - 38, 36, 76);
          }
          ctx.fillStyle = '#b45309'; ctx.fillRect(bx - 3, b.y - 36, 6, 48);
          ctx.fillStyle = '#fbbf24'; ctx.fillRect(bx - 14, b.y + 10, 28, 20);
          ctx.fillStyle = '#d97706'; ctx.fillRect(bx - 12, b.y + 10, 24, 4);
        }
      });

      if (st.porridgePlaced) {
        ctx.fillStyle = '#f8fafc'; ctx.fillRect(198, 204, 44, 18);
        ctx.fillStyle = '#fef3c7'; ctx.fillRect(202, 198, 36, 8);
        ctx.fillStyle = '#fbbf24'; ctx.fillRect(216, 196, 8, 4);
      }
      if (st.nisseHappy) {
        ctx.fillStyle = '#dc2626'; ctx.fillRect(208, 148, 24, 20);
        ctx.fillStyle = '#fef3c7'; ctx.fillRect(210, 168, 20, 14);
        ctx.fillStyle = '#f8fafc'; ctx.fillRect(205, 178, 30, 16);
        ctx.fillStyle = '#18181b'; ctx.fillRect(214, 172, 3, 3); ctx.fillRect(223, 172, 3, 3);
      }
    } else if (countryId === 'japan') {
      // Vibrant snowy Tokyo Christmas neon street!
      ctx.fillStyle = '#191329'; ctx.fillRect(0, 0, 440, 250);
      // Neon signs in background
      ctx.fillStyle = 'rgba(251,113,133,0.18)'; ctx.fillRect(18, 14, 168, 20);
      ctx.fillStyle = '#fda4af'; ctx.font = 'bold 10px monospace'; ctx.fillText('TOKYO XMAS · KFC 1974', 26, 28);
      ctx.fillStyle = 'rgba(56,189,248,0.18)'; ctx.fillRect(282, 14, 140, 20);
      ctx.fillStyle = '#bae6fd'; ctx.fillText('KURISUMASU KEKI', 292, 28);

      if (st.stage === 'catch') {
        ctx.fillStyle = '#334155'; ctx.fillRect(0, 222, 440, 28);
        for (const it of st.items) {
          if (it.good) {
            ctx.fillStyle = '#d97706'; ctx.fillRect(it.x - 12, it.y - 9, 24, 16);
            ctx.fillStyle = '#fbbf24'; ctx.fillRect(it.x - 7, it.y - 6, 14, 10);
            ctx.fillStyle = '#fef3c7'; ctx.fillRect(it.x + 10, it.y - 4, 7, 5);
          } else {
            ctx.fillStyle = '#15803d'; ctx.fillRect(it.x - 10, it.y - 10, 20, 13);
            ctx.fillStyle = '#4ade80'; ctx.fillRect(it.x - 4, it.y + 3, 8, 8);
          }
        }
        const bx = st.bucketX - 28;
        ctx.fillStyle = '#f8fafc'; ctx.fillRect(bx, 180, 56, 46);
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(bx, 180, 12, 46); ctx.fillRect(bx + 22, 180, 12, 46); ctx.fillRect(bx + 44, 180, 12, 46);
        ctx.fillStyle = '#fde047'; ctx.font = 'bold 10px monospace';
        ctx.fillText(`${st.caught}/${st.needCatch}`, bx + 16, 208);
      } else {
        // 5-layer Kurisumasu Kēki!
        ctx.fillStyle = '#475569'; ctx.fillRect(0, 204, 440, 46);
        ctx.fillStyle = '#e2e8f0'; ctx.fillRect(126, 196, 188, 10);
        if (st.cakeLayer >= 1) { ctx.fillStyle = '#fcd34d'; ctx.fillRect(148, 148, 144, 48); }
        if (st.cakeLayer >= 2) {
          ctx.fillStyle = '#fffbeb'; ctx.fillRect(144, 138, 152, 58);
          ctx.fillStyle = '#fb7185'; ctx.fillRect(144, 166, 152, 8);
        }
        if (st.cakeLayer >= 3) {
          for (const sx of [162, 208, 254]) {
            ctx.fillStyle = '#ef4444'; ctx.fillRect(sx, 114, 18, 24);
            ctx.fillStyle = '#22c55e'; ctx.fillRect(sx + 3, 108, 12, 6);
          }
        }
        if (st.cakeLayer >= 4) {
          ctx.fillStyle = '#ffffff';
          for (let i = 0; i < 8; i++) ctx.fillRect(146 + i * 19, 130, 12, 12);
        }
        if (st.cakeLayer >= 5) {
          ctx.fillStyle = '#78350f'; ctx.fillRect(166, 76, 108, 24);
          ctx.fillStyle = '#fde047'; ctx.font = 'bold 10px monospace'; ctx.fillText('MERRY XMAS!', 178, 92);
          ctx.fillStyle = '#fbbf24'; ctx.fillRect(216, 54 + Math.sin(t * 10) * 2, 8, 14);
        }
      }
    }

    // Shared sparkle particles
    for (const pt of particles) {
      ctx.globalAlpha = Math.max(0, pt.life / 0.65);
      ctx.fillStyle = pt.color;
      ctx.fillRect(pt.x, pt.y, 4, 4);
    }
    ctx.globalAlpha = 1;
  }

  // ---- Main Update Loop ----
  let last = performance.now();
  function loop(now) {
    if (destroyed) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const t = now / 1000;

    for (let i = particles.length - 1; i >= 0; i--) {
      const pt = particles[i];
      pt.x += pt.vx * dt; pt.y += pt.vy * dt; pt.vy += 150 * dt; pt.life -= dt;
      if (pt.life <= 0) particles.splice(i, 1);
    }

    if (phase === 'play' && st) {
      if (countryId === 'iceland') {
        if (!st.ladActive) {
          st.ladTimer -= dt;
          if (st.ladTimer <= 0) {
            st.ladActive = true;
            playNote(360, 0.08, 'square', 0.04, 490);
          }
        }
      } else if (countryId === 'germany') {
        if (st.wrongFlash > 0) st.wrongFlash = Math.max(0, st.wrongFlash - dt);
      } else if (countryId === 'catalonia') {
        if (st.garlicFace > 0) st.garlicFace = Math.max(0, st.garlicFace - dt);
        if (st.bounce > 0) st.bounce = Math.max(0, st.bounce - dt * 3.5);
        for (const cd of st.candies) {
          cd.x += cd.vx * dt; cd.y += cd.vy * dt; cd.vy += 180 * dt;
          if (cd.y > 164) { cd.y = 164; cd.vy *= -0.25; cd.vx *= 0.7; }
        }
        if (st.stage === 'rhythm' && !st.onionOut) {
          st.spawnTimer -= dt;
          if (st.spawnTimer <= 0) {
            st.spawnTimer = 1.05;
            st.notes.push({ x: 416, color: ['#fde047', '#fb7185', '#38bdf8', '#34d399'][Math.floor(Math.random() * 4)] });
          }
          for (let i = st.notes.length - 1; i >= 0; i--) {
            st.notes[i].x -= 135 * dt;
            if (st.notes[i].x < 40) st.notes.splice(i, 1);
          }
        }
      } else if (countryId === 'norway') {
        if (!st.failed && !st.nisseHappy) {
          st.timeLeft -= dt;
          const te = root.querySelector('#x25-nor-t');
          if (te) te.textContent = String(Math.max(0, Math.ceil(st.timeLeft)));
          st.tugTimer -= dt;
          if (st.tugTimer <= 0) {
            st.tugTimer = 1.6;
            const alive = st.brooms.map((b, i) => (!b.hidden ? i : -1)).filter((i) => i >= 0);
            if (alive.length) st.tugIdx = alive[Math.floor(Math.random() * alive.length)];
          }
          st.brooms.forEach((b, i) => {
            if (!b.hidden) {
              const targetY = i === st.tugIdx ? b.baseY - 18 : b.baseY;
              b.y += (targetY - b.y) * Math.min(1, dt * 5);
            }
          });
          if (st.timeLeft <= 0) {
            st.failed = true;
            sfxBad();
            renderControls();
          }
        }
      } else if (countryId === 'japan' && st.stage === 'catch') {
        if (keys.left) st.bucketX = Math.max(36, st.bucketX - 240 * dt);
        if (keys.right) st.bucketX = Math.min(404, st.bucketX + 240 * dt);
        st.spawnTimer -= dt;
        if (st.spawnTimer <= 0) {
          st.spawnTimer = 0.56;
          st.items.push({
            x: 34 + Math.random() * 372,
            y: -12,
            vy: 96 + Math.random() * 54,
            good: Math.random() > 0.28,
          });
        }
        for (let i = st.items.length - 1; i >= 0; i--) {
          const it = st.items[i];
          it.y += it.vy * dt;
          if (it.y >= 174 && it.y <= 206 && Math.abs(it.x - st.bucketX) <= 34) {
            st.items.splice(i, 1);
            if (it.good) {
              st.caught++;
              sfxGood();
              spawnSparks(st.bucketX, 178, '#fde047', 8);
              if (st.caught >= st.needCatch) {
                st.stage = 'cake';
                st.items = [];
              }
              renderControls();
            } else {
              sfxBad();
              st.note = 'Ой, брокколи! Лови только золотистую курочку!';
              renderControls();
            }
          } else if (it.y > 256) {
            st.items.splice(i, 1);
          }
        }
      }
    }

    drawScene(t);
    rafId = requestAnimationFrame(loop);
  }

  setPhase('letter');
  rafId = requestAnimationFrame(loop);

  return function cleanup() {
    destroyed = true;
    cancelAnimationFrame(rafId);
    window.removeEventListener('keydown', onKeyDown, true);
    window.removeEventListener('keyup', onKeyUp, true);
  };
}

// Glowing 8-bit European Christmas Market Gate & Postbox on the main winter map (Station 25)
export function christmasPostMark(ctx, t, lit) {
  const x = 368;
  const y = 2314;
  ctx.save();
  ctx.fillStyle = 'rgba(15, 23, 42, 0.32)';
  ctx.fillRect(x - 6, y + 32, 42, 4);

  // Festive European Market Arch + Red Postbox!
  ctx.fillStyle = '#78350f';
  ctx.fillRect(x, y + 6, 4, 26);
  ctx.fillRect(x + 26, y + 6, 4, 26);
  ctx.fillStyle = '#15803d';
  ctx.fillRect(x - 2, y + 2, 34, 6);
  // Twinkling fairy bulbs on arch
  const cols = ['#fde047', '#ef4444', '#38bdf8', '#fde047'];
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = lit && Math.sin(t * 5 + i) > -0.3 ? cols[i] : '#64748b';
    ctx.fillRect(x + 2 + i * 8, y + 4, 3, 3);
  }
  // Mini red postbox & parcels inside arch
  ctx.fillStyle = '#dc2626'; ctx.fillRect(x + 8, y + 14, 10, 18);
  ctx.fillStyle = '#fde047'; ctx.fillRect(x + 11, y + 20, 4, 4);
  ctx.fillStyle = '#d97706'; ctx.fillRect(x + 19, y + 23, 7, 9);
  ctx.restore();
}
