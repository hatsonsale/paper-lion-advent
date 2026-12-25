// ============================================================================
// Day 25 Mini-game: «Почта Рождества · 5 посылок из разных стран»
// Interactive unboxing of 5 international Catholic Christmas parcels
// (Iceland, Germany, Catalonia, Norway, Japan), each with a playful 8-bit
// canvas micro-interaction and a live shared holiday shelf that fills up!
// ============================================================================

const PARCELS = [
  {
    id: 'iceland',
    flag: '🇮🇸',
    country: 'Исландия',
    stamp: 'REYKJAVÍK · 25 DEC',
    title: 'Книжное наводнение (Jólabókaflóð)',
    instruction: 'Выбери книгу на рождественскую ночь и добавь маршмеллоу в какао!',
    fact: 'В Исландии есть официальная традиция Jólabókaflóð («Рождественский книжный потоп»): на Рождество вся страна дарит друг другу книги, а потом всю ночь читает их под пледом с горячим шоколадом. Буквально рай для @paper_lion!',
    souvenir: 'Исландские книги и какао',
    color: '#38bdf8',
  },
  {
    id: 'germany',
    flag: '🇩🇪',
    country: 'Германия',
    stamp: 'NÜRNBERG · 25 DEC',
    title: 'Стеклянный огурец (Weihnachtsgurke)',
    instruction: 'Найди на ёлке спрятанный зелёный огурчик среди игрушек и кликни по нему!',
    fact: 'На ёлку вешают стеклянный огурец, который почти сливается с хвоей. Кто первым найдёт его утром 25 декабря — получает дополнительный подарок и удачу на весь следующий год!',
    souvenir: 'Ёлочка со стеклянным огурчиком',
    color: '#22c55e',
  },
  {
    id: 'catalonia',
    flag: '🇪🇸',
    country: 'Каталония',
    stamp: 'BARCELONA · 25 DEC',
    title: 'Полено Caga Tió',
    instruction: 'Угости улыбающееся полено в берете и постучи по нему 3 раза!',
    fact: 'В Каталонии весь декабрь дети «кормят» улыбающееся полено в красной шапочке мандаринами и укрывают пледом. А на Рождество поют весёлую песенку и стучат по нему палочками, чтобы из-под пледа посыпались сладости и подарки!',
    souvenir: 'Улыбающееся полено в берете',
    color: '#ef4444',
  },
  {
    id: 'norway',
    flag: '🇳🇴',
    country: 'Норвегия',
    stamp: 'OSLO · 25 DEC',
    title: 'Прячь мётлы!',
    instruction: 'За окном уже пролетает ведьмочка! Кликни по всем 3 мётлам, чтобы спрятать их!',
    fact: 'В Норвегии в рождественскую ночь принято прятать все мётлы и швабры подальше в шкаф — по старинному поверью, в эту ночь пролетают ведьмы и могут угнать вашу метлу на ночную прогулку.',
    souvenir: 'Норвежская звезда и тайник',
    color: '#a78bfa',
  },
  {
    id: 'japan',
    flag: '🇯🇵',
    country: 'Япония',
    stamp: 'TOKYO · 25 DEC',
    title: 'Ведёрко KFC и клубничный торт',
    instruction: 'Забери праздничное ведёрко и поставь клубничку на верхушку торта!',
    fact: 'В Японии 25 декабря — романтический праздник, а главный рождественский ужин — ведёрко хрустящей курочки из KFC (заказы бронируют за два месяца!) и нежный белый торт с клубникой Kurisumasu Kēki.',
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
function sfxBonk() { playNote(210, 0.07, 'square', 0.05, 310); }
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
        <span id="x25-counter">0 / 5 посылок</span>
      </div>
      <canvas id="x25-shelf" width="520" height="126"></canvas>
    </div>

    <div class="xmas25-parcels" id="x25-parcels"></div>

    <div class="xmas25-stage" id="x25-stage">
      <div class="xmas25-stage-empty" id="x25-empty">
        Выбери любую посылку выше — внутри 8-битная сценка и рождественская традиция из этой страны!
      </div>
      <div class="xmas25-scene hidden" id="x25-scene">
        <div class="xmas25-scene-left">
          <canvas id="x25-scene-cv" width="260" height="150"></canvas>
          <div class="xmas25-scene-hint" id="x25-hint"></div>
        </div>
        <div class="xmas25-scene-right">
          <div class="xmas25-stamp-badge" id="x25-stamp"></div>
          <h3 id="x25-title"></h3>
          <p class="xmas25-instruction" id="x25-inst"></p>
          <div class="xmas25-fact hidden" id="x25-fact"></div>
          <button type="button" class="btn-primary hidden" id="x25-collect-btn">★ Поставить на полку!</button>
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
  const sceneWrap = root.querySelector('#x25-scene');
  const sceneCv = root.querySelector('#x25-scene-cv');
  const cCtx = sceneCv.getContext('2d');
  const hintEl = root.querySelector('#x25-hint');
  const stampEl = root.querySelector('#x25-stamp');
  const titleEl = root.querySelector('#x25-title');
  const instEl = root.querySelector('#x25-inst');
  const factEl = root.querySelector('#x25-fact');
  const collectBtn = root.querySelector('#x25-collect-btn');

  const completed = new Set();
  let activeId = null;
  let won = false;
  let destroyed = false;
  let rafId = 0;

  // Per-parcel interactive state
  const state = {
    iceland: { pickedBook: -1, cocoaDone: false, done: false },
    germany: { found: false, wrongFlash: 0, done: false },
    catalonia: { taps: 0, bounce: 0, candies: [], done: false },
    norway: { hiddenBrooms: [false, false, false], done: false },
    japan: { bucketTaken: false, berryPlaced: false, done: false },
  };

  // Snowflakes for shelf window
  const snow = Array.from({ length: 24 }, () => ({
    x: Math.random() * 140,
    y: Math.random() * 72,
    vy: 12 + Math.random() * 14,
  }));

  // Render parcel buttons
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
    btn.onclick = () => selectParcel(p.id);
    parcelsEl.appendChild(btn);
    parcelBtns[p.id] = btn;
  }

  function updateParcelButtons() {
    for (const p of PARCELS) {
      const btn = parcelBtns[p.id];
      const isDone = completed.has(p.id);
      btn.classList.toggle('active', activeId === p.id);
      btn.classList.toggle('done', isDone);
      btn.querySelector('.x25-p-status').textContent = isDone ? '✓ На полке' : '📦 Открыть';
    }
    counterEl.textContent = `${completed.size} / 5 посылок`;
  }

  function selectParcel(id) {
    activeId = id;
    sfxClick();
    const p = PARCELS.find((x) => x.id === id);
    emptyEl.classList.add('hidden');
    sceneWrap.classList.remove('hidden');
    stampEl.textContent = `${p.flag} ${p.stamp}`;
    stampEl.style.borderColor = p.color;
    titleEl.textContent = p.title;
    instEl.textContent = p.instruction;
    factEl.textContent = p.fact;

    const doneNow = state[id].done;
    factEl.classList.toggle('hidden', !doneNow);
    collectBtn.classList.toggle('hidden', !doneNow || completed.has(id));
    if (completed.has(id)) {
      hintEl.textContent = `✓ Сувенир «${p.souvenir}» уже на твоей полке!`;
    } else if (doneNow) {
      hintEl.textContent = 'Готово! Нажми кнопку справа, чтобы поставить на полку.';
    } else {
      hintEl.textContent = 'Кликай прямо по картинке выше!';
    }
    updateParcelButtons();
  }

  function markMicroDone(id) {
    if (state[id].done) return;
    state[id].done = true;
    sfxStamp();
    factEl.classList.remove('hidden');
    if (!completed.has(id)) {
      collectBtn.classList.remove('hidden');
      hintEl.textContent = 'Ура! Поставь сувенир на рождественскую полку →';
    }
  }

  collectBtn.onclick = () => {
    if (!activeId || completed.has(activeId)) return;
    const p = PARCELS.find((x) => x.id === activeId);
    completed.add(activeId);
    sfxStamp();
    collectBtn.classList.add('hidden');
    hintEl.textContent = `✓ Сувенир «${p.souvenir}» поставлен на полку!`;
    updateParcelButtons();

    if (completed.size === PARCELS.length && !won) {
      won = true;
      sfxVictory();
      if (typeof onComplete === 'function') onComplete();
      hintEl.textContent = '★ Все 5 стран собраны! Рождество вокруг света удалось!';
    } else {
      // Gently highlight next unopened parcel
      const next = PARCELS.find((x) => !completed.has(x.id));
      if (next) {
        hintEl.textContent = `✓ На полке! Теперь открой посылку: ${next.flag} ${next.country}`;
      }
    }
  };

  // ---- Click interaction inside the 260×150 scene canvas ----
  sceneCv.addEventListener('pointerdown', (e) => {
    if (!activeId) return;
    const rect = sceneCv.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * sceneCv.width;
    const y = ((e.clientY - rect.top) / rect.height) * sceneCv.height;

    if (activeId === 'iceland') {
      const st = state.iceland;
      // 3 books at x: 24..64, 72..112, 120..160, y: 42..116
      if (y >= 36 && y <= 122) {
        if (x >= 20 && x <= 68) { st.pickedBook = 0; sfxClick(); }
        else if (x >= 69 && x <= 116) { st.pickedBook = 1; sfxClick(); }
        else if (x >= 117 && x <= 165) { st.pickedBook = 2; sfxClick(); }
      }
      // Cocoa mug at x: 175..242, y: 55..126
      if (x >= 170 && x <= 248 && y >= 48 && y <= 132) {
        st.cocoaDone = true;
        sfxClick();
      }
      if (st.pickedBook >= 0 && st.cocoaDone) {
        markMicroDone('iceland');
      } else if (st.pickedBook >= 0) {
        hintEl.textContent = 'Отличная книга! Теперь кликни по кружке, чтобы насыпать маршмеллоу ☕';
      } else if (st.cocoaDone) {
        hintEl.textContent = 'Какао готово! Теперь выбери книгу слева 📚';
      }
    } else if (activeId === 'germany') {
      const st = state.germany;
      if (st.found) return;
      // Hidden pickle is tucked on the right-mid branch at (154, 86) radius 16
      const dist = Math.hypot(x - 154, y - 86);
      if (dist <= 18) {
        st.found = true;
        markMicroDone('germany');
      } else {
        st.wrongFlash = 0.25;
        sfxBonk();
        hintEl.textContent = 'Это шарик! Ищи зелёный огурчик среди хвои (присмотрись к веткам справа 👀)';
      }
    } else if (activeId === 'catalonia') {
      const st = state.catalonia;
      if (st.done) return;
      // Tap anywhere on Caga Tió log (x: 45..220, y: 45..135)
      if (x >= 35 && x <= 230 && y >= 35 && y <= 140) {
        st.taps = Math.min(3, st.taps + 1);
        st.bounce = 1.0;
        sfxBonk();
        for (let i = 0; i < 6; i++) {
          st.candies.push({
            x: 175 + Math.random() * 25,
            y: 95 + Math.random() * 15,
            vx: 25 + Math.random() * 45,
            vy: -45 - Math.random() * 45,
            color: ['#fde047', '#fb7185', '#38bdf8', '#34d399'][Math.floor(Math.random() * 4)],
          });
        }
        if (st.taps >= 3) {
          markMicroDone('catalonia');
        } else {
          hintEl.textContent = `Полено смеётся! Постучи ещё (${st.taps} / 3) 🍊`;
        }
      }
    } else if (activeId === 'norway') {
      const st = state.norway;
      // 3 brooms at (48, 96), (130, 102), (212, 94)
      const brooms = [[48, 96], [130, 102], [212, 94]];
      brooms.forEach(([bx, by], i) => {
        if (!st.hiddenBrooms[i] && Math.hypot(x - bx, y - by) <= 28) {
          st.hiddenBrooms[i] = true;
          sfxClick();
        }
      });
      const left = st.hiddenBrooms.filter((v) => !v).length;
      if (left === 0) {
        markMicroDone('norway');
      } else {
        hintEl.textContent = `Спрятано ${3 - left} из 3 мётел — успей спрятать оставшиеся!`;
      }
    } else if (activeId === 'japan') {
      const st = state.japan;
      // KFC bucket on left (x: 28..112, y: 52..132)
      if (x >= 24 && x <= 116 && y >= 48 && y <= 136) {
        st.bucketTaken = true;
        sfxClick();
      }
      // Strawberry cake on right (x: 136..234, y: 46..134)
      if (x >= 132 && x <= 238 && y >= 42 && y <= 138) {
        st.berryPlaced = true;
        sfxClick();
      }
      if (st.bucketTaken && st.berryPlaced) {
        markMicroDone('japan');
      } else if (st.bucketTaken) {
        hintEl.textContent = 'Ведёрко взяли! Теперь кликни по торту справа, чтобы украсить клубничкой 🍓';
      } else if (st.berryPlaced) {
        hintEl.textContent = 'Торт готов! Теперь забери ведёрко KFC слева 🍗';
      }
    }
  });

  // ---- Draw Shared Top Holiday Shelf (520×126) ----
  function drawShelf(t) {
    // Cozy warm room wall
    sCtx.fillStyle = '#1b1d33';
    sCtx.fillRect(0, 0, 520, 126);

    // Subtle wallpaper stripes
    sCtx.fillStyle = 'rgba(255,255,255,0.025)';
    for (let x = 0; x < 520; x += 20) sCtx.fillRect(x, 0, 8, 96);

    // Night snowy window in center-back
    sCtx.fillStyle = '#0f172a';
    sCtx.fillRect(190, 10, 140, 72);
    // Window stars & moon
    sCtx.fillStyle = '#fef08a';
    sCtx.fillRect(212, 22, 8, 8);
    sCtx.fillStyle = '#0f172a';
    sCtx.fillRect(215, 21, 6, 6);
    sCtx.fillStyle = '#e2e8f0';
    for (const fl of snow) {
      sCtx.fillRect(190 + fl.x, 10 + fl.y, 2, 2);
    }
    // Window frame
    sCtx.strokeStyle = '#64748b';
    sCtx.lineWidth = 3;
    sCtx.strokeRect(190, 10, 140, 72);
    sCtx.fillStyle = '#64748b';
    sCtx.fillRect(259, 10, 2, 72);
    sCtx.fillRect(190, 45, 140, 2);

    // Twinkling garland across top
    sCtx.strokeStyle = '#475569';
    sCtx.lineWidth = 1;
    sCtx.beginPath();
    sCtx.moveTo(0, 8);
    for (let x = 0; x <= 520; x += 26) {
      sCtx.lineTo(x, 8 + Math.sin(x * 0.05) * 4);
    }
    sCtx.stroke();
    const gColors = ['#fde047', '#fb7185', '#34d399', '#38bdf8'];
    for (let i = 0; i < 18; i++) {
      const gx = 16 + i * 28;
      const gy = 10 + Math.sin(gx * 0.05) * 4;
      const lit = Math.sin(t * 3 + i) > -0.3;
      sCtx.fillStyle = lit ? gColors[i % 4] : '#334155';
      sCtx.fillRect(gx - 2, gy, 4, 4);
    }

    // Wooden holiday shelf at y=94
    sCtx.fillStyle = '#78350f';
    sCtx.fillRect(12, 94, 496, 12);
    sCtx.fillStyle = '#b45309';
    sCtx.fillRect(12, 94, 496, 3);
    sCtx.fillStyle = '#451a03';
    sCtx.fillRect(12, 104, 496, 3);

    // 5 souvenir slots on the shelf (empty dotted silhouette until collected!)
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
        sCtx.strokeRect(sl.x - 20, 62, 40, 30);
        sCtx.setLineDash([]);
        continue;
      }

      if (sl.id === 'iceland') {
        // Stack of colorful books + steaming cocoa mug
        sCtx.fillStyle = '#2563eb'; sCtx.fillRect(sl.x - 22, 84, 24, 10);
        sCtx.fillStyle = '#fde047'; sCtx.fillRect(sl.x - 18, 88, 14, 2);
        sCtx.fillStyle = '#dc2626'; sCtx.fillRect(sl.x - 20, 74, 22, 10);
        sCtx.fillStyle = '#fef3c7'; sCtx.fillRect(sl.x - 16, 78, 12, 2);
        // Cocoa mug
        sCtx.fillStyle = '#f8fafc'; sCtx.fillRect(sl.x + 6, 78, 14, 16);
        sCtx.fillStyle = '#7c2d12'; sCtx.fillRect(sl.x + 8, 80, 10, 4);
        const sy = Math.sin(t * 4) * 2;
        sCtx.fillStyle = 'rgba(248,250,252,0.7)';
        sCtx.fillRect(sl.x + 10, 71 + sy, 2, 5);
        sCtx.fillRect(sl.x + 14, 69 - sy, 2, 5);
      } else if (sl.id === 'germany') {
        // Mini Christmas tree + glowing green pickle ornament!
        sCtx.fillStyle = '#78350f'; sCtx.fillRect(sl.x - 3, 86, 6, 8);
        sCtx.fillStyle = '#15803d';
        sCtx.fillRect(sl.x - 16, 76, 32, 10);
        sCtx.fillRect(sl.x - 12, 66, 24, 10);
        sCtx.fillRect(sl.x - 7, 56, 14, 10);
        sCtx.fillStyle = '#fde047'; sCtx.fillRect(sl.x - 3, 50, 6, 6);
        // Shining pickle!
        sCtx.fillStyle = '#4ade80'; sCtx.fillRect(sl.x + 4, 71, 4, 8);
        if (Math.sin(t * 6) > 0) {
          sCtx.fillStyle = '#fef9c3'; sCtx.fillRect(sl.x + 5, 72, 2, 2);
        }
      } else if (sl.id === 'catalonia') {
        // Smiling Caga Tió log in red barretina cap!
        sCtx.fillStyle = '#92400e'; sCtx.fillRect(sl.x - 20, 76, 38, 16);
        sCtx.fillStyle = '#fde68a'; sCtx.fillRect(sl.x - 22, 76, 10, 16);
        sCtx.fillStyle = '#18181b'; sCtx.fillRect(sl.x - 20, 81, 2, 2); sCtx.fillRect(sl.x - 15, 81, 2, 2);
        sCtx.fillStyle = '#ef4444'; sCtx.fillRect(sl.x - 19, 86, 5, 2);
        // Red Catalan cap & plaid blanket
        sCtx.fillStyle = '#dc2626'; sCtx.fillRect(sl.x - 21, 70, 12, 6);
        sCtx.fillStyle = '#b91c1c'; sCtx.fillRect(sl.x - 6, 76, 22, 12);
        sCtx.fillStyle = '#fde047'; sCtx.fillRect(sl.x - 2, 78, 14, 2);
      } else if (sl.id === 'norway') {
        // Glowing Nordic straw star + cozy lantern
        sCtx.fillStyle = '#fbbf24';
        sCtx.fillRect(sl.x - 3, 58, 6, 24);
        sCtx.fillRect(sl.x - 12, 67, 24, 6);
        sCtx.fillStyle = '#fef08a';
        sCtx.fillRect(sl.x - 6, 64, 12, 12);
        sCtx.fillStyle = '#92400e';
        sCtx.fillRect(sl.x - 10, 84, 20, 10);
        sCtx.fillStyle = '#fde047';
        sCtx.fillRect(sl.x - 2, 87, 4, 4);
      } else if (sl.id === 'japan') {
        // Red-white KFC bucket + white strawberry cake!
        sCtx.fillStyle = '#f8fafc'; sCtx.fillRect(sl.x - 22, 74, 16, 20);
        sCtx.fillStyle = '#dc2626';
        sCtx.fillRect(sl.x - 22, 74, 4, 20);
        sCtx.fillRect(sl.x - 14, 74, 4, 20);
        sCtx.fillStyle = '#d97706'; sCtx.fillRect(sl.x - 20, 70, 12, 5);
        // Strawberry cake
        sCtx.fillStyle = '#fffbeb'; sCtx.fillRect(sl.x + 2, 78, 22, 16);
        sCtx.fillStyle = '#fb7185'; sCtx.fillRect(sl.x + 2, 85, 22, 3);
        sCtx.fillStyle = '#ef4444'; sCtx.fillRect(sl.x + 10, 71, 6, 7);
        sCtx.fillStyle = '#22c55e'; sCtx.fillRect(sl.x + 11, 69, 4, 2);
      }
    }
  }

  // ---- Draw Active Country Scene Canvas (260×150) ----
  function drawActiveScene(t) {
    cCtx.clearRect(0, 0, 260, 150);
    if (!activeId) return;

    if (activeId === 'iceland') {
      const st = state.iceland;
      // Cozy Reykjavik dark teal interior + Northern Lights through window!
      cCtx.fillStyle = '#0f1c2e';
      cCtx.fillRect(0, 0, 260, 150);
      // Aurora wave in top strip
      cCtx.fillStyle = 'rgba(52, 211, 153, 0.22)';
      cCtx.fillRect(0, 6 + Math.sin(t * 2) * 3, 260, 14);
      cCtx.fillStyle = 'rgba(56, 189, 248, 0.18)';
      cCtx.fillRect(0, 14 + Math.cos(t * 1.7) * 3, 260, 10);
      // Wooden table
      cCtx.fillStyle = '#78350f';
      cCtx.fillRect(0, 114, 260, 36);
      cCtx.fillStyle = '#b45309';
      cCtx.fillRect(0, 114, 260, 4);

      // 3 Illustrated books to pick from
      const books = [
        { x: 24, bg: '#2563eb', spine: '#fde047', label: 'СКАЗКИ' },
        { x: 72, bg: '#be123c', spine: '#fef08a', label: 'АРТБУК' },
        { x: 120, bg: '#15803d', spine: '#fde047', label: 'ЛЕВ' },
      ];
      books.forEach((b, i) => {
        const picked = st.pickedBook === i;
        const by = picked ? 38 : 48;
        cCtx.fillStyle = b.bg;
        cCtx.fillRect(b.x, by, 40, 68);
        cCtx.fillStyle = '#fef3c7';
        cCtx.fillRect(b.x + 36, by + 3, 4, 62);
        cCtx.fillStyle = b.spine;
        cCtx.fillRect(b.x + 6, by + 12, 24, 4);
        cCtx.fillRect(b.x + 10, by + 22, 16, 16);
        if (picked) {
          cCtx.strokeStyle = '#fde047';
          cCtx.lineWidth = 2;
          cCtx.strokeRect(b.x - 2, by - 2, 44, 72);
        }
      });

      // Hot cocoa mug on right
      cCtx.fillStyle = '#f8fafc';
      cCtx.fillRect(182, 68, 44, 48);
      cCtx.strokeStyle = '#f8fafc';
      cCtx.lineWidth = 5;
      cCtx.strokeRect(224, 78, 12, 24);
      cCtx.fillStyle = '#7c2d12';
      cCtx.fillRect(186, 72, 36, 10);
      if (st.cocoaDone) {
        // Marshmallows floating!
        cCtx.fillStyle = '#fffbeb';
        cCtx.fillRect(191, 71, 8, 6);
        cCtx.fillRect(202, 73, 8, 6);
        cCtx.fillRect(212, 70, 7, 6);
        // Steam
        cCtx.fillStyle = 'rgba(248,250,252,0.75)';
        cCtx.fillRect(196, 52 + Math.sin(t * 4) * 3, 3, 12);
        cCtx.fillRect(210, 48 - Math.sin(t * 4) * 3, 3, 12);
      } else {
        cCtx.fillStyle = '#fde047';
        cCtx.font = 'bold 9px monospace';
        cCtx.fillText('+ маршмеллоу', 176, 62);
      }
    } else if (activeId === 'germany') {
      const st = state.germany;
      cCtx.fillStyle = st.wrongFlash > 0 ? '#2b1620' : '#0f172a';
      cCtx.fillRect(0, 0, 260, 150);
      // Warm Christmas market lights in background
      for (let i = 0; i < 8; i++) {
        cCtx.fillStyle = i % 2 ? 'rgba(251,191,36,0.22)' : 'rgba(239,68,68,0.2)';
        cCtx.fillRect(18 + i * 32, 18 + (i % 3) * 14, 6, 6);
      }
      // Big layered Christmas tree
      cCtx.fillStyle = '#78350f';
      cCtx.fillRect(120, 126, 20, 20);
      cCtx.fillStyle = '#14532d';
      cCtx.fillRect(62, 102, 136, 26);
      cCtx.fillStyle = '#166534';
      cCtx.fillRect(76, 74, 108, 30);
      cCtx.fillStyle = '#15803d';
      cCtx.fillRect(92, 48, 76, 28);
      cCtx.fillRect(108, 26, 44, 24);
      // Star on top
      cCtx.fillStyle = '#fde047';
      cCtx.fillRect(124, 10, 12, 14);
      cCtx.fillRect(120, 14, 20, 6);

      // Colorful baubles
      const baubles = [
        [114, 40, '#ef4444'], [142, 46, '#fbbf24'], [102, 66, '#38bdf8'],
        [130, 64, '#f472b6'], [158, 68, '#ef4444'], [90, 92, '#fbbf24'],
        [118, 90, '#ef4444'], [142, 114, '#38bdf8'], [82, 116, '#f472b6'],
        [114, 116, '#fbbf24'], [172, 114, '#ef4444'],
      ];
      for (const [bx, by, col] of baubles) {
        cCtx.fillStyle = col;
        cCtx.fillRect(bx - 5, by - 5, 10, 10);
        cCtx.fillStyle = '#ffffff';
        cCtx.fillRect(bx - 3, by - 3, 2, 2);
      }

      // The hidden glass pickle at (154, 86)!
      const pulse = st.found ? 1 : 0.72 + 0.15 * Math.sin(t * 4);
      cCtx.save();
      cCtx.globalAlpha = pulse;
      cCtx.fillStyle = st.found ? '#4ade80' : '#22c55e';
      cCtx.fillRect(149, 78, 10, 18);
      cCtx.fillStyle = '#14532d';
      cCtx.fillRect(151, 82, 2, 2);
      cCtx.fillRect(155, 88, 2, 2);
      cCtx.fillStyle = '#fef08a';
      cCtx.fillRect(152, 75, 4, 3); // gold ornament cap
      if (st.found) {
        cCtx.strokeStyle = '#fde047';
        cCtx.lineWidth = 2;
        cCtx.strokeRect(144, 73, 20, 26);
      }
      cCtx.restore();
    } else if (activeId === 'catalonia') {
      const st = state.catalonia;
      cCtx.fillStyle = '#1f1629';
      cCtx.fillRect(0, 0, 260, 150);
      // Warm fireplace floor
      cCtx.fillStyle = '#451a03';
      cCtx.fillRect(0, 118, 260, 32);

      const by = -Math.sin(st.bounce * Math.PI) * 10;
      // Smiling Caga Tió log!
      // Wooden legs
      cCtx.fillStyle = '#78350f';
      cCtx.fillRect(72, 108 + by, 8, 16);
      cCtx.fillRect(102, 108 + by, 8, 16);
      // Log body
      cCtx.fillStyle = '#92400e';
      cCtx.fillRect(62, 68 + by, 134, 44);
      // Red tartan blanket over the back
      cCtx.fillStyle = '#dc2626';
      cCtx.fillRect(114, 66 + by, 84, 44);
      cCtx.fillStyle = '#fde047';
      cCtx.fillRect(114, 78 + by, 84, 4);
      cCtx.fillRect(114, 94 + by, 84, 4);
      cCtx.fillStyle = '#15803d';
      cCtx.fillRect(138, 66 + by, 6, 44);
      cCtx.fillRect(168, 66 + by, 6, 44);
      // Cream wood face on left end
      cCtx.fillStyle = '#fde68a';
      cCtx.fillRect(54, 68 + by, 34, 44);
      // Cute eyes, rosy cheeks & big smile!
      cCtx.fillStyle = '#18181b';
      cCtx.fillRect(61, 80 + by, 5, 5);
      cCtx.fillRect(75, 80 + by, 5, 5);
      cCtx.fillStyle = '#fb7185';
      cCtx.fillRect(56, 87 + by, 5, 4);
      cCtx.fillRect(80, 87 + by, 5, 4);
      cCtx.fillStyle = '#dc2626';
      cCtx.fillRect(64, 94 + by, 13, 4);
      // Red Catalan barretina cap!
      cCtx.fillStyle = '#dc2626';
      cCtx.fillRect(54, 52 + by, 34, 16);
      cCtx.fillRect(46, 56 + by, 12, 10);
      cCtx.fillStyle = '#18181b';
      cCtx.fillRect(54, 64 + by, 34, 4);

      // Tangerines offered in front
      cCtx.fillStyle = '#f97316';
      cCtx.fillRect(22, 108, 16, 14);
      cCtx.fillStyle = '#22c55e';
      cCtx.fillRect(28, 105, 4, 3);

      // Flying candies!
      for (const cd of st.candies) {
        cCtx.fillStyle = cd.color;
        cCtx.fillRect(cd.x, cd.y, 7, 7);
      }
    } else if (activeId === 'norway') {
      const st = state.norway;
      cCtx.fillStyle = '#162038';
      cCtx.fillRect(0, 0, 260, 150);
      // Window with tiny witch silhouette flying past!
      cCtx.fillStyle = '#090d16';
      cCtx.fillRect(92, 12, 76, 46);
      cCtx.fillStyle = '#fef08a';
      cCtx.fillRect(144, 18, 14, 14);
      // Witch silhouette flying across window
      const wx = 96 + ((t * 28) % 64);
      cCtx.fillStyle = '#94a3b8';
      cCtx.fillRect(wx, 34 + Math.sin(t * 5) * 3, 12, 4);
      cCtx.fillRect(wx + 4, 28 + Math.sin(t * 5) * 3, 4, 6);
      cCtx.strokeStyle = '#64748b';
      cCtx.lineWidth = 3;
      cCtx.strokeRect(92, 12, 76, 46);

      // Wooden floor
      cCtx.fillStyle = '#475569';
      cCtx.fillRect(0, 124, 260, 26);

      // 3 brooms to hide!
      const brooms = [[48, 96], [130, 102], [212, 94]];
      brooms.forEach(([bx, by], i) => {
        if (st.hiddenBrooms[i]) {
          cCtx.fillStyle = '#34d399';
          cCtx.font = 'bold 10px monospace';
          cCtx.fillText('✓ спрятана', bx - 28, by + 6);
        } else {
          // Broomstick
          cCtx.fillStyle = '#b45309';
          cCtx.fillRect(bx - 2, by - 30, 5, 42);
          // Straw bristles
          cCtx.fillStyle = '#fbbf24';
          cCtx.fillRect(bx - 12, by + 10, 25, 18);
          cCtx.fillStyle = '#d97706';
          cCtx.fillRect(bx - 10, by + 10, 21, 4);
          cCtx.fillStyle = '#fef08a';
          cCtx.fillRect(bx - 8, by + 16, 3, 10);
          cCtx.fillRect(bx + 4, by + 16, 3, 10);
        }
      });
    } else if (activeId === 'japan') {
      const st = state.japan;
      cCtx.fillStyle = '#1e162c';
      cCtx.fillRect(0, 0, 260, 150);
      // Tokyo snowy night neon accents
      cCtx.fillStyle = 'rgba(251,113,133,0.18)';
      cCtx.fillRect(14, 14, 96, 16);
      cCtx.fillStyle = '#fda4af';
      cCtx.font = 'bold 9px monospace';
      cCtx.fillText('TOKYO XMAS · 25 DEC', 20, 25);

      // Counter table
      cCtx.fillStyle = '#475569';
      cCtx.fillRect(0, 122, 260, 28);

      // Left: KFC red-and-white Christmas bucket!
      const ky = st.bucketTaken ? 54 : 64;
      cCtx.fillStyle = '#f8fafc';
      cCtx.fillRect(42, ky, 54, 58);
      cCtx.fillStyle = '#dc2626';
      cCtx.fillRect(42, ky, 12, 58);
      cCtx.fillRect(66, ky, 12, 58);
      cCtx.fillRect(88, ky, 8, 58);
      // Crispy chicken peeking out top
      cCtx.fillStyle = '#d97706';
      cCtx.fillRect(46, ky - 10, 18, 12);
      cCtx.fillRect(64, ky - 12, 20, 14);
      cCtx.fillRect(76, ky - 8, 16, 10);
      if (st.bucketTaken) {
        cCtx.strokeStyle = '#fde047';
        cCtx.lineWidth = 2;
        cCtx.strokeRect(38, ky - 14, 62, 76);
      }

      // Right: Japanese Strawberry Shortcake (Kurisumasu Kēki)
      cCtx.fillStyle = '#fffbeb';
      cCtx.fillRect(148, 76, 74, 46);
      // Pink strawberry cream layer
      cCtx.fillStyle = '#fb7185';
      cCtx.fillRect(148, 96, 74, 8);
      // Whipped cream puffs on top
      cCtx.fillStyle = '#ffffff';
      for (let i = 0; i < 4; i++) cCtx.fillRect(152 + i * 18, 70, 12, 8);
      if (st.berryPlaced) {
        // Bright red strawberry on top!
        cCtx.fillStyle = '#ef4444';
        cCtx.fillRect(178, 52, 14, 18);
        cCtx.fillStyle = '#22c55e';
        cCtx.fillRect(180, 48, 10, 5);
        cCtx.fillStyle = '#fef08a';
        cCtx.fillRect(181, 57, 2, 2);
        cCtx.fillRect(187, 62, 2, 2);
      } else {
        cCtx.fillStyle = '#fde047';
        cCtx.font = 'bold 9px monospace';
        cCtx.fillText('+ клубничка 🍓', 152, 62);
      }
    }
  }

  let last = performance.now();
  function loop(now) {
    if (destroyed) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const t = now / 1000;

    for (const fl of snow) {
      fl.y += fl.vy * dt;
      if (fl.y > 72) { fl.y = 0; fl.x = Math.random() * 140; }
    }
    if (state.germany.wrongFlash > 0) state.germany.wrongFlash = Math.max(0, state.germany.wrongFlash - dt);
    if (state.catalonia.bounce > 0) state.catalonia.bounce = Math.max(0, state.catalonia.bounce - dt * 3.5);
    for (const cd of state.catalonia.candies) {
      cd.x += cd.vx * dt;
      cd.y += cd.vy * dt;
      cd.vy += 170 * dt;
      if (cd.y > 114) { cd.y = 114; cd.vy *= -0.3; cd.vx *= 0.7; }
    }

    drawShelf(t);
    drawActiveScene(t);
    rafId = requestAnimationFrame(loop);
  }

  updateParcelButtons();
  rafId = requestAnimationFrame(loop);

  return function cleanup() {
    destroyed = true;
    cancelAnimationFrame(rafId);
  };
}

// Glowing 8-bit Christmas Postbox & Stack of World Parcels on the winter map (Station 25)
export function christmasPostMark(ctx, t, lit) {
  const x = 368;
  const y = 2314;
  ctx.save();
  ctx.fillStyle = 'rgba(15, 23, 42, 0.32)';
  ctx.fillRect(x - 4, y + 32, 36, 4);

  // Festive red European postbox
  ctx.fillStyle = '#b91c1c';
  ctx.fillRect(x + 2, y + 6, 16, 26);
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(x + 4, y + 2, 12, 6);
  ctx.fillStyle = '#f8fafc'; // snow cap
  ctx.fillRect(x + 3, y + 1, 14, 3);
  ctx.fillStyle = '#18181b'; // mail slot
  ctx.fillRect(x + 5, y + 11, 10, 2);
  ctx.fillStyle = lit ? '#fde047' : '#94a3b8';
  ctx.fillRect(x + 7, y + 17, 6, 6);

  // Stack of kraft parcels with colorful ribbons beside postbox
  ctx.fillStyle = '#b45309';
  ctx.fillRect(x + 19, y + 20, 12, 12);
  ctx.fillStyle = '#ef4444';
  ctx.fillRect(x + 24, y + 20, 2, 12);
  ctx.fillRect(x + 19, y + 25, 12, 2);

  ctx.fillStyle = '#d97706';
  ctx.fillRect(x + 20, y + 12, 10, 8);
  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(x + 24, y + 12, 2, 8);

  // Twinkling gold star above when unlocked
  if (lit && Math.sin(t * 4) > -0.2) {
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(x + 14, y - 4, 2, 2);
    ctx.fillRect(x + 26, y + 6, 2, 2);
  }
  ctx.restore();
}
