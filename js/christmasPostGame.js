// ============================================================================
// Day 25 Standalone Country Mini-Games (Overhauled High-Craft 16-bit Pixel Art)
// 480×270 crisp pixel-art scenes, zero emojis on canvas, real layered artwork,
// animations, particles, and genuinely fun interactive mechanics for all 5!
// ============================================================================

export const COUNTRIES = {
  iceland: {
    id: 'iceland',
    flag: '🇮🇸',
    country: 'Исландия',
    stamp: 'REYKJAVÍK · 25 DEC',
    title: 'Книжное наводнение и Йольские парни',
    letterFrom: 'Письмо из Рейкьявика',
    letter: '«В ноябре в каждый исландский дом приносят каталог всех новых книг — Bókatíðindi, а в сочельник вся страна дарит книги и всю ночь читает их под пледом с горячим какао. Расставь 5 книг на нужные полки и отбивай снежками озорных Йольских парней, которые крадутся к нашей свече!»',
    atlasFact: 'Традиция Jólabókaflóð («Рождественский книжный потоп») родилась во время Второй мировой войны: бумага была единственным товаром без ограничений, и книги стали главным подарком. А 13 Йольских парней (Jólasveinar) приходят по одному за 13 ночей до Рождества — от Ложколизца до Свечного воришки Kertasníkir!',
    color: '#38bdf8',
  },
  germany: {
    id: 'germany',
    flag: '🇩🇪',
    country: 'Германия',
    stamp: 'NÜRNBERG · 25 DEC',
    title: 'Фонарь Нюрнберга и горячий Глинтвейн',
    letterFrom: 'Письмо с ярмарки Christkindlesmarkt',
    letter: '«Привет с самой старой рождественской ярмарки Европы! Сначала возьми латунный фонарь и найди в темноте на огромной ёлке 5 старинных игрушек (включая замаскированный стеклянный огурец Weihnachtsgurke), а потом налей три идеальные кружки горячего глинтвейна!»',
    atlasFact: 'Стеклянные игрушки в форме овощей начали выдувать стеклодувы Тюрингии в XIX веке. Кто утром 25 декабря первым найдёт зелёный огурец среди хвои — получает лишний подарок и удачу на год! А нюрнбергский Christkindlesmarkt работает ещё с 1628 года.',
    color: '#22c55e',
  },
  catalonia: {
    id: 'catalonia',
    flag: '🇪🇸',
    country: 'Каталония',
    stamp: 'BARCELONA · 25 DEC',
    title: 'Полено Caga Tió · Угощение и Ритм',
    letterFrom: 'Письмо из Барселоны',
    letter: '«Знакомься, это Tió de Nadal — наше улыбающееся полено в красной шапочке-барретине! Сначала успей накормить его 4 вкусными угощениями (не давай чеснок!), а затем отстучи 8 тактов каталонской песенки в ритм, чтобы из-под клетчатого пледа посыпались подарки!»',
    atlasFact: 'Полено Tió de Nadal появляется в домах Каталонии 8 декабря: дети укрывают его пледом и кормят мандаринами. На Рождество ему поют «Caga tió, avellanes i torrons!» и стучат палочками. Когда подарки кончаются, из-под пледа выпадает луковица или солёная селёдка — сигнал до следующего года!',
    color: '#ef4444',
  },
  norway: {
    id: 'norway',
    flag: '🇳🇴',
    country: 'Норвегия',
    stamp: 'OSLO · 25 DEC',
    title: 'Ночь ведьм Julaften и домовой Nisse',
    letterFrom: 'Письмо из избушки у фьорда',
    letter: '«В рождественскую ночь Julaften пролетающие ведьмы пытаются вытянуть магией все мётлы из дома! Хватай взлетающие мётлы и прячь их в сундук (все 5 штук), а затем помешай в котелке рисовую кашу Risgrøt и выставь её для домового Nisse — он прогонит ведьм!»',
    atlasFact: 'В Норвегии в рождественскую кашу Risgrøt прячут один очищенный миндаль: кому он попадётся, тот получает марципановую свинку (Julegris) на счастье. А сытый домовой Nisse в красном колпаке охраняет дом весь следующий год.',
    color: '#a78bfa',
  },
  japan: {
    id: 'japan',
    flag: '🇯🇵',
    country: 'Япония',
    stamp: 'TOKYO · 25 DEC',
    title: 'Токио 1974 · KFC и торт Kurisumasu Kēki',
    letterFrom: 'Письмо с неоновых улиц Токио',
    letter: '«Добро пожаловать в заснеженный Токио 1974 года! Поймай ведёрком 10 хрустящих кусочков KFC (золотые крылышки дают ×2!), уворачиваясь от снежков и брокколи, а затем укрась своими руками знаменитый белый клубничный торт Kurisumasu Kēki!»',
    atlasFact: 'В 1974 году кампания «Kurisumasu ni wa Kentakkī!» («К Рождеству — Кентукки!») сделала KFC главным рождественским ужином Японии — сегодня за 24–25 декабря продаётся до 3,6 млн ведёрок, а полковника Сандерса наряжают в костюм Санты!',
    color: '#fb7185',
  },
};

// ---- Retro Synth Audio ----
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
function sfxClick() { playNote(520, 0.045, 'triangle', 0.05, 680); }
function sfxGood() { playNote(620, 0.08, 'triangle', 0.06, 940); }
function sfxPerfect() {
  playNote(784, 0.07, 'triangle', 0.065);
  setTimeout(() => playNote(1046, 0.09, 'triangle', 0.065), 55);
}
function sfxBad() { playNote(210, 0.11, 'sawtooth', 0.045, 120); }
function sfxBonk() { playNote(270, 0.065, 'square', 0.05, 420); }
function sfxPour() { playNote(320 + Math.random() * 140, 0.04, 'sine', 0.025); }
function sfxStamp() {
  [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => playNote(f, 0.13, 'triangle', 0.07), i * 75));
}

// ---- Reusable Crisp Pixel-Art Primitives ----
function drawFramedWindow(ctx, x, y, w, h, t, style = 'aurora') {
  // Deep night sky
  ctx.fillStyle = '#091124';
  ctx.fillRect(x, y, w, h);
  // Twinkling stars
  ctx.fillStyle = '#fef9c3';
  for (let i = 0; i < 14; i++) {
    const sx = x + ((i * 29 + 7) % (w - 6)) + 3;
    const sy = y + ((i * 17 + 5) % Math.floor(h * 0.55)) + 3;
    if (Math.sin(t * 3 + i) > -0.3) ctx.fillRect(sx, sy, 2, 2);
  }
  if (style === 'aurora') {
    // Rippling Northern Lights ribbons!
    for (let i = 0; i < w; i += 4) {
      const wave = Math.sin(t * 2.2 + i * 0.06) * 8;
      ctx.fillStyle = 'rgba(52, 211, 153, 0.32)';
      ctx.fillRect(x + i, y + 14 + wave, 4, 18);
      ctx.fillStyle = 'rgba(56, 189, 248, 0.22)';
      ctx.fillRect(x + i, y + 26 + wave * 0.7, 4, 14);
      ctx.fillStyle = 'rgba(167, 139, 250, 0.18)';
      ctx.fillRect(x + i, y + 8 + wave * 1.1, 4, 10);
    }
    // Snowy volcanic silhouette
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(x, y + h - 18, w, 18);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(x + 12, y + h - 22, 24, 6);
    ctx.fillRect(x + w - 42, y + h - 24, 30, 8);
  } else if (style === 'fjord') {
    // Full moon + snowy fjords
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(x + w - 26, y + 10, 16, 16);
    ctx.fillStyle = '#fde68a';
    ctx.fillRect(x + w - 24, y + 12, 12, 12);
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(x, y + h - 20, w, 20);
    ctx.fillStyle = '#334155';
    ctx.fillRect(x + 8, y + h - 28, 38, 12);
    ctx.fillRect(x + w - 48, y + h - 26, 40, 10);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(x + 14, y + h - 28, 26, 3);
    ctx.fillRect(x + w - 42, y + h - 26, 28, 3);
  }
  // Wooden mullions & frosted sills
  ctx.strokeStyle = '#5c3317';
  ctx.lineWidth = 4;
  ctx.strokeRect(x, y, w, h);
  ctx.fillStyle = '#5c3317';
  ctx.fillRect(x + Math.floor(w / 2) - 2, y, 4, h);
  ctx.fillRect(x, y + Math.floor(h / 2) - 2, w, 4);
  ctx.fillStyle = '#e2e8f0';
  ctx.fillRect(x - 2, y + h - 2, w + 4, 4);
}

function drawFireplace(ctx, x, y, w, h, t) {
  // Stone hearth surround
  ctx.fillStyle = '#475569';
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = '#64748b';
  for (let r = 0; r < h; r += 10) {
    ctx.fillRect(x + 2, y + r + 2, 14, 6);
    ctx.fillRect(x + w - 16, y + r + 2, 14, 6);
  }
  // Wooden mantle shelf
  ctx.fillStyle = '#78350f';
  ctx.fillRect(x - 6, y - 6, w + 12, 8);
  ctx.fillStyle = '#b45309';
  ctx.fillRect(x - 6, y - 6, w + 12, 3);
  // Dark firebox
  const fx = x + 16, fy = y + 18, fw = w - 32, fh = h - 22;
  ctx.fillStyle = '#18100d';
  ctx.fillRect(fx, fy, fw, fh);
  // Logs
  ctx.fillStyle = '#5c3317';
  ctx.fillRect(fx + 6, fy + fh - 10, fw - 12, 8);
  // Animated layered flames!
  const f1 = Math.sin(t * 12) * 3;
  const f2 = Math.cos(t * 15) * 3;
  ctx.fillStyle = '#ea580c';
  ctx.fillRect(fx + 10, fy + fh - 26 + f1, fw - 20, 18 - f1);
  ctx.fillStyle = '#f59e0b';
  ctx.fillRect(fx + 14, fy + fh - 22 + f2, fw - 28, 14 - f2);
  ctx.fillStyle = '#fef08a';
  ctx.fillRect(fx + 18, fy + fh - 16 + f1 * 0.5, fw - 36, 8);
  // Warm glow spill on floor
  ctx.fillStyle = 'rgba(251, 146, 60, 0.16)';
  ctx.fillRect(x - 10, y + h, w + 20, 14);
}

function drawYuleLad(ctx, x, y, t, dizzy = false) {
  const bob = dizzy ? 0 : Math.abs(Math.sin(t * 10)) * 3;
  // Boots
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(x + 6, y + 36, 6, 6);
  ctx.fillRect(x + 18, y + 36, 6, 6);
  // Wool sweater (Nordic red/grey)
  ctx.fillStyle = '#475569';
  ctx.fillRect(x + 4, y + 20 - bob, 22, 18);
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(x + 4, y + 25 - bob, 22, 4);
  ctx.fillStyle = '#fef3c7';
  ctx.fillRect(x + 8, y + 26 - bob, 3, 2);
  ctx.fillRect(x + 18, y + 26 - bob, 3, 2);
  // Face & fluffy white beard
  ctx.fillStyle = '#fed7aa';
  ctx.fillRect(x + 6, y + 10 - bob, 18, 12);
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(x + 5, y + 18 - bob, 20, 8);
  ctx.fillRect(x + 8, y + 25 - bob, 14, 4);
  // Sneaky eyes & rosy nose
  ctx.fillStyle = '#18181b';
  ctx.fillRect(x + 9, y + 13 - bob, 3, 3);
  ctx.fillRect(x + 18, y + 13 - bob, 3, 3);
  ctx.fillStyle = '#fb7185';
  ctx.fillRect(x + 13, y + 16 - bob, 4, 3);
  // Tall pointed red knit cap with white pom-pom!
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(x + 5, y + 4 - bob, 20, 7);
  ctx.fillRect(x + 8, y - 2 - bob, 14, 6);
  ctx.fillRect(x + 12, y - 6 - bob, 8, 5);
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(x + 4, y + 9 - bob, 22, 3);
  ctx.fillRect(x + 18, y - 8 - bob, 5, 5);
  if (dizzy) {
    ctx.fillStyle = '#fde047';
    const sx = Math.cos(t * 14) * 10;
    ctx.fillRect(x + 14 + sx, y - 14, 4, 4);
    ctx.fillRect(x + 14 - sx, y - 10, 4, 4);
  }
}

export function mountCountryMiniGame(container, countryId, onCountryDone) {
  const info = COUNTRIES[countryId];
  container.innerHTML = '';

  const root = document.createElement('div');
  root.className = 'xmas25-single-wrap';
  root.innerHTML = `
    <!-- Phase 1: Atmospheric Letter -->
    <div class="xmas25-letter" id="x25-letter">
      <div class="xmas25-stamp-badge" style="border-color:${info.color}">${info.flag} ${info.stamp}</div>
      <h3>${info.title}</h3>
      <div class="xmas25-letter-from">${info.letterFrom}</div>
      <p class="xmas25-letter-body">${info.letter}</p>
      <button type="button" class="btn-primary" id="x25-start-btn">▶ Играть в павильоне</button>
    </div>

    <!-- Phase 2: Full 480×270 Interactive Game -->
    <div class="xmas25-bigplay hidden" id="x25-play">
      <div class="xmas25-bigplay-top">
        <span class="xmas25-stamp-badge" style="border-color:${info.color}">${info.flag} ${info.country}</span>
        <div class="xmas25-big-status" id="x25-status"></div>
      </div>
      <canvas id="x25-cv" width="480" height="270"></canvas>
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
  const pointer = { x: 240, y: 135 };
  const keys = { left: false, right: false, space: false };
  const particles = [];
  const floatTexts = [];
  let shake = 0;

  function sparks(x, y, color = '#fde047', n = 12) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 35 + Math.random() * 90;
      particles.push({ x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd - 35, color, life: 0.7, max: 0.7, size: 2 + (i % 3) });
    }
  }
  function popup(text, x, y, color = '#fde047') {
    floatTexts.push({ text, x, y, color, life: 1.0 });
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

  // ==========================================================================
  // INIT EACH COUNTRY'S FULL INTERACTIVE GAME
  // ==========================================================================
  function initGame() {
    particles.length = 0;
    floatTexts.length = 0;
    shake = 0;

    if (countryId === 'iceland') {
      // 5 colorful books to sort onto matching colored shelf slots while fending off sneaky Yule Lads!
      const colors = [
        { id: 'blue', name: 'Синяя (Сказки)', hex: '#2563eb', light: '#60a5fa', x: 184 },
        { id: 'red', name: 'Алая (Вулканы)', hex: '#dc2626', light: '#f87171', x: 248 },
        { id: 'gold', name: 'Золотая (Лев)', hex: '#d97706', light: '#fbbf24', x: 312 },
        { id: 'green', name: 'Изумруд (Фьорд)', hex: '#15803d', light: '#4ade80', x: 376 },
      ];
      const deck = [colors[2], colors[0], colors[1], colors[3], colors[2]];
      st = {
        colors,
        deck,
        placed: 0,
        candleHp: 100,
        lads: [], // active creeping Yule Lads
        ladSpawn: 2.2,
        shooed: 0,
        snowballs: [],
        note: 'Кликай по полке того же цвета, что и книга в корзине! И сбивай снежками Йольских парней!',
      };
    } else if (countryId === 'germany') {
      // Part 1: Flashlight hunt (5 ornaments) -> Part 2: Pour 3 perfect mugs of Glühwein!
      st = {
        stage: 'hunt', // 'hunt' -> 'pour'
        targets: [
          { id: 'heart', name: 'Пряничное сердце', x: 184, y: 188, r: 20, found: false },
          { id: 'star', name: 'Соломенная звезда', x: 242, y: 88, r: 19, found: false },
          { id: 'nutcracker', name: 'Щелкунчик', x: 298, y: 196, r: 20, found: false },
          { id: 'bell', name: 'Золотой колокольчик', x: 202, y: 132, r: 19, found: false },
          { id: 'pickle', name: 'Стеклянный огурец', x: 278, y: 146, r: 19, found: false },
        ],
        // Part 2: Glühwein pouring timing
        mugsDone: 0,
        pouring: false,
        fill: 0, // 0..100, sweet spot 68..88
        pourFlash: 0,
        note: 'Води латунным фонарём по тёмной ёлке и найди 5 старинных немецких игрушек!',
      };
    } else if (countryId === 'catalonia') {
      // Part 1: Click-catch 4 bouncing good treats (avoid garlic/herring) -> Part 2: 8-beat rhythm with swinging stick!
      st = {
        stage: 'feed', // 'feed' -> 'rhythm'
        fedCount: 0,
        needFeed: 4,
        treats: [],
        treatSpawn: 0.4,
        garlicFace: 0,
        // Rhythm state
        hits: 0,
        needHits: 8,
        combo: 0,
        notes: [],
        noteSpawn: 0.5,
        stickSwing: 0,
        bounce: 0,
        candies: [],
        onionOut: false,
        note: 'Кликай по вкусным угощениям (мандарины, туррон, орехи), не трогай чеснок!',
      };
    } else if (countryId === 'norway') {
      // Active witch defense: witches swoop & lift 5 brooms toward ceiling; catch & stash all 5 + stir Risgrøt 3x!
      st = {
        timeLeft: 30.0,
        failed: false,
        brooms: [
          { x: 74, y: 196, baseY: 196, lift: 0, hidden: false },
          { x: 156, y: 204, baseY: 204, lift: 0, hidden: false },
          { x: 244, y: 198, baseY: 198, lift: 0, hidden: false },
          { x: 330, y: 202, baseY: 202, lift: 0, hidden: false },
          { x: 406, y: 194, baseY: 194, lift: 0, hidden: false },
        ],
        activeBeamIdx: 0,
        beamTimer: 2.4,
        stirs: 0, // 0..3 -> 3 = porridge ready for Nisse!
        nisseHappy: false,
        note: 'Хватай взлетающие мётлы (кликом!) и помешай кашу Risgrøt 3 раза для домового Nisse!',
      };
    } else if (countryId === 'japan') {
      // Part 1: Catch 10 KFC pieces (golden wing = +2!) -> Part 2: Click directly on cake to place 5 strawberries + candle!
      st = {
        stage: 'catch', // 'catch' -> 'decorate'
        bucketX: 240,
        caught: 0,
        needCatch: 10,
        combo: 0,
        items: [],
        spawnTimer: 0.45,
        // Part 2: Interactive cake decorating!
        berries: [], // user-placed {x, y} on top of cake
        candleLit: false,
        plaqueOn: false,
        note: 'Лови ведёрком 10 кусочков KFC (золотое крылышко = +2!), уворачивайся от брокколи!',
      };
    }
    renderControls();
    setPhase('play');
  }

  function renderControls() {
    controlsEl.innerHTML = '';
    if (phase !== 'play' || !st) return;

    if (countryId === 'iceland') {
      const cur = st.deck[st.placed];
      statusEl.innerHTML = `<strong>Книги: ${st.placed}/5</strong> · Прогнано парней: ${st.shooed} · ${cur ? `Положи книгу: <span style="color:${cur.light}">${cur.name}</span>` : 'Готово!'}`;
      const tip = document.createElement('span');
      tip.className = 'x25-mini-tip';
      tip.textContent = 'Кликай на полку нужного цвета (сверху) и сбивай кликом Йольских парней, крадущихся к свече!';
      controlsEl.appendChild(tip);
    } else if (countryId === 'germany') {
      if (st.stage === 'hunt') {
        const done = st.targets.filter((t) => t.found).length;
        statusEl.innerHTML = `<strong>Шаг 1/2 · Поиск на ёлке (${done}/5):</strong> ${st.note}`;
        for (const t of st.targets) {
          const chip = document.createElement('span');
          chip.className = 'x25-chip' + (t.found ? ' found' : '');
          chip.textContent = `${t.found ? '✓' : '○'} ${t.name}`;
          controlsEl.appendChild(chip);
        }
      } else {
        statusEl.innerHTML = `<strong>Шаг 2/2 · Налей глинтвейн (${st.mugsDone}/3):</strong> Зажми кнопку и отпусти в золотой зоне!`;
        const pourBtn = document.createElement('button');
        pourBtn.type = 'button';
        pourBtn.className = 'btn-primary';
        pourBtn.textContent = '🍷 Зажать — налить глинтвейн (или Space)';
        pourBtn.onpointerdown = (e) => { e.preventDefault(); st.pouring = true; };
        const stopPour = () => { if (st && st.pouring) finishPourMug(); };
        pourBtn.onpointerup = stopPour;
        pourBtn.onpointerleave = stopPour;
        controlsEl.appendChild(pourBtn);
      }
    } else if (countryId === 'catalonia') {
      if (st.stage === 'feed') {
        statusEl.innerHTML = `<strong>Шаг 1/2 · Угощения (${st.fedCount}/${st.needFeed}):</strong> ${st.note}`;
        const tip = document.createElement('span');
        tip.className = 'x25-mini-tip';
        tip.textContent = 'Кликай прямо по летящим мандаринам и турронам! Чеснок не трогай!';
        controlsEl.appendChild(tip);
      } else {
        statusEl.innerHTML = `<strong>Шаг 2/2 · Ритм (${st.hits}/${st.needHits}):</strong> ${st.note}`;
        const hitBtn = document.createElement('button');
        hitBtn.type = 'button';
        hitBtn.className = 'btn-primary';
        hitBtn.textContent = '🥢 Стукнуть палочкой в ритм! (Space / Клик)';
        hitBtn.onpointerdown = (e) => { e.preventDefault(); hitCataloniaNote(); };
        controlsEl.appendChild(hitBtn);
      }
    } else if (countryId === 'norway') {
      const hidden = st.brooms.filter((b) => b.hidden).length;
      if (st.failed) {
        statusEl.innerHTML = `<strong>Ведьмы угнали метлу!</strong> Давай попробуем ещё раз!`;
        const retry = document.createElement('button');
        retry.type = 'button';
        retry.className = 'btn-primary';
        retry.textContent = '↻ Попробовать снова';
        retry.onclick = () => initGame();
        controlsEl.appendChild(retry);
      } else {
        statusEl.innerHTML = `<strong>⏱ <span id="x25-nor-t">${Math.ceil(st.timeLeft)}</span>с</strong> · Мётлы: ${hidden}/5 · Каша: ${st.stirs}/3`;
        const stirBtn = document.createElement('button');
        stirBtn.type = 'button';
        stirBtn.className = 't24-btn' + (st.stirs >= 3 ? ' done' : ' t24-btn-accent');
        stirBtn.disabled = st.stirs >= 3;
        stirBtn.textContent = st.stirs >= 3 ? '✓ Каша Risgrøt готова для Nisse!' : `🥣 Помешать кашу Risgrøt (${st.stirs}/3)`;
        stirBtn.onclick = () => {
          st.stirs++;
          sfxGood();
          sparks(240, 215, '#fef08a', 10);
          popup(st.stirs >= 3 ? 'Миндаль найден!' : 'Мешаем!', 240, 195, '#fde047');
          checkNorwayWin();
          renderControls();
        };
        controlsEl.appendChild(stirBtn);
      }
    } else if (countryId === 'japan') {
      if (st.stage === 'catch') {
        statusEl.innerHTML = `<strong>Шаг 1/2 · Заказ KFC (${st.caught}/${st.needCatch}):</strong> ${st.note}`;
      } else {
        statusEl.innerHTML = `<strong>Шаг 2/2 · Укрась торт!</strong> Клубнички: ${st.berries.length}/5 · Свеча: ${st.candleLit ? '✓' : '○'}`;
        const tip = document.createElement('span');
        tip.className = 'x25-mini-tip';
        tip.textContent = st.berries.length < 5
          ? 'Кликай прямо по верхушке торта, чтобы расставить 5 свежих клубничек!'
          : 'Отлично! Теперь нажми кнопку ниже, чтобы зажечь свечу и поставить табличку!';
        controlsEl.appendChild(tip);
        if (st.berries.length >= 5 && !st.candleLit) {
          const finBtn = document.createElement('button');
          finBtn.type = 'button';
          finBtn.className = 'btn-primary';
          finBtn.textContent = '🕯️ Зажечь свечу и поставить Merry Christmas!';
          finBtn.onclick = () => {
            st.candleLit = true;
            st.plaqueOn = true;
            sfxPerfect();
            sparks(240, 96, '#fde047', 18);
            renderControls();
            setTimeout(() => { if (!destroyed) winCountry(); }, 850);
          };
          controlsEl.appendChild(finBtn);
        }
      }
    }
  }

  function finishPourMug() {
    if (!st || st.stage !== 'pour') return;
    st.pouring = false;
    if (st.fill >= 64 && st.fill <= 90) {
      st.mugsDone++;
      sfxPerfect();
      sparks(240, 145, '#fde047', 16);
      popup('ИДЕАЛЬНО!', 240, 115, '#34d399');
      st.fill = 0;
      if (st.mugsDone >= 3) {
        setTimeout(() => { if (!destroyed && phase === 'play') winCountry(); }, 650);
      }
    } else {
      sfxBad();
      shake = 0.14;
      popup(st.fill < 64 ? 'МАЛОВАТО!' : 'ПЕРЕЛИЛ!', 240, 115, '#fb7185');
      st.fill = 0;
    }
    renderControls();
  }

  function hitCataloniaNote() {
    if (countryId !== 'catalonia' || !st || st.stage !== 'rhythm' || st.onionOut) return;
    st.stickSwing = 1.0;
    let bestI = -1, bestD = 999;
    st.notes.forEach((n, i) => {
      const d = Math.abs(n.x - 104);
      if (d < bestD) { bestD = d; bestI = i; }
    });
    if (bestI >= 0 && bestD <= 36) {
      st.notes.splice(bestI, 1);
      st.hits++;
      st.combo++;
      st.bounce = 1.0;
      shake = 0.08;
      const perfect = bestD <= 16;
      if (perfect) sfxPerfect(); else sfxBonk();
      sparks(104, 232, perfect ? '#34d399' : '#fde047', 12);
      popup(perfect ? 'PERFECT!' : 'GOOD!', 104, 206, perfect ? '#34d399' : '#fde047');
      for (let i = 0; i < 8; i++) {
        st.candies.push({
          x: 292 + Math.random() * 24,
          y: 146,
          vx: 35 + Math.random() * 75,
          vy: -70 - Math.random() * 55,
          color: ['#fde047', '#fb7185', '#38bdf8', '#34d399', '#f97316'][i % 5],
        });
      }
      const lyrics = [
        '«Caga tió!» — посыпались орешки!',
        '«Avellanes i torrons!» — туррон!',
        '«No caguis arengades!» — конфеты!',
        '«Que són massa salades!» — подарки!',
        '«Caga torrons!» — полный мешок!',
        '«Que són més bons!» — ещё ритм!',
        '«Caga tió!» — последний удар!',
        'Выпала смешная луковица — ура!',
      ];
      st.note = lyrics[Math.min(st.hits - 1, lyrics.length - 1)];
      if (st.hits >= st.needHits) {
        st.onionOut = true;
        renderControls();
        setTimeout(() => { if (!destroyed && phase === 'play') winCountry(); }, 950);
      } else {
        renderControls();
      }
    } else {
      st.combo = 0;
      sfxBad();
      popup('МИМО', 104, 206, '#fb7185');
    }
  }

  function checkNorwayWin() {
    if (!st || st.failed || st.nisseHappy) return;
    if (st.brooms.every((b) => b.hidden) && st.stirs >= 3) {
      st.nisseHappy = true;
      sfxPerfect();
      sparks(240, 165, '#fde047', 22);
      popup('NISSE ЗАЩИТИЛ ДОМ!', 240, 120, '#34d399');
      renderControls();
      setTimeout(() => { if (!destroyed && phase === 'play') winCountry(); }, 1050);
    }
  }

  // ---- Input Handlers ----
  function updatePtr(e) {
    const r = cv.getBoundingClientRect();
    pointer.x = ((e.clientX - r.left) / r.width) * cv.width;
    pointer.y = ((e.clientY - r.top) / r.height) * cv.height;
    if (countryId === 'japan' && phase === 'play' && st?.stage === 'catch') {
      st.bucketX = Math.max(40, Math.min(440, pointer.x));
    }
  }
  cv.addEventListener('pointermove', updatePtr);
  cv.addEventListener('pointerdown', (e) => {
    updatePtr(e);
    if (phase !== 'play' || !st) return;
    const { x, y } = pointer;

    if (countryId === 'iceland') {
      // 1. Check clicking any creeping Yule Lad!
      for (const lad of st.lads) {
        if (!lad.dizzy && Math.hypot(x - (lad.x + 15), y - (lad.y + 18)) <= 32) {
          lad.dizzy = true;
          lad.dizzyTimer = 0.65;
          st.shooed++;
          sfxBonk();
          sparks(lad.x + 15, lad.y + 15, '#e2e8f0', 12);
          popup('ШЛЁП! ❄️', lad.x + 15, lad.y - 6, '#bae6fd');
          renderControls();
          return;
        }
      }
      // 2. Check clicking one of the 4 colored bookshelf slots! (y: 44..136, x: 184..432)
      const cur = st.deck[st.placed];
      if (cur && y >= 40 && y <= 144) {
        for (const col of st.colors) {
          if (x >= col.x && x <= col.x + 56) {
            if (col.id === cur.id) {
              st.placed++;
              sfxGood();
              sparks(col.x + 28, 92, col.light, 14);
              popup(`+КНИГА (${st.placed}/5)`, col.x + 28, 62, '#fde047');
              renderControls();
              if (st.placed >= st.deck.length) {
                setTimeout(() => { if (!destroyed && phase === 'play') winCountry(); }, 650);
              }
            } else {
              sfxBad();
              shake = 0.1;
              popup('ДРУГОЙ ЦВЕТ!', col.x + 28, 62, '#fb7185');
            }
            return;
          }
        }
      }
    } else if (countryId === 'germany') {
      if (st.stage === 'hunt') {
        let hit = false;
        for (const trg of st.targets) {
          if (!trg.found && Math.hypot(x - trg.x, y - trg.y) <= trg.r + 8) {
            trg.found = true;
            hit = true;
            sfxGood();
            sparks(trg.x, trg.y, '#fde047', 16);
            popup(trg.name, trg.x, trg.y - 16, '#fde047');
            st.note = `Найдено: ${trg.name}!`;
            renderControls();
            if (st.targets.every((z) => z.found)) {
              setTimeout(() => {
                if (!destroyed && phase === 'play') {
                  st.stage = 'pour';
                  renderControls();
                }
              }, 700);
            }
            break;
          }
        }
        if (!hit) { sfxBad(); }
      } else if (st.stage === 'pour') {
        st.pouring = true;
      }
    } else if (countryId === 'catalonia') {
      if (st.stage === 'feed') {
        for (let i = st.treats.length - 1; i >= 0; i--) {
          const tr = st.treats[i];
          if (Math.hypot(x - tr.x, y - tr.y) <= 26) {
            st.treats.splice(i, 1);
            if (tr.good) {
              st.fedCount++;
              st.bounce = 1.0;
              sfxGood();
              sparks(tr.x, tr.y, '#fde047', 12);
              popup('НЯМ!', tr.x, tr.y - 12, '#34d399');
              if (st.fedCount >= st.needFeed) {
                st.stage = 'rhythm';
                st.note = 'Отлично! Теперь отстучи 8 нот в золотом круге (Space или клик)!';
              }
            } else {
              st.garlicFace = 1.1;
              sfxBad();
              shake = 0.12;
              popup('ФУ, ЧЕСНОК!', tr.x, tr.y - 12, '#fb7185');
            }
            renderControls();
            return;
          }
        }
      } else {
        hitCataloniaNote();
      }
    } else if (countryId === 'norway') {
      if (st.failed || st.nisseHappy) return;
      for (const b of st.brooms) {
        if (!b.hidden && Math.hypot(x - b.x, y - (b.y - b.lift)) <= 34) {
          b.hidden = true;
          sfxGood();
          sparks(b.x, b.y - b.lift, '#34d399', 12);
          popup('В СУНДУК!', b.x, b.y - b.lift - 18, '#34d399');
          checkNorwayWin();
          renderControls();
          return;
        }
      }
    } else if (countryId === 'japan' && st.stage === 'decorate') {
      // Place strawberries anywhere on top surface of the white cake (x: 152..328, y: 112..156)
      if (st.berries.length < 5 && x >= 146 && x <= 334 && y >= 98 && y <= 168) {
        st.berries.push({ x: Math.max(158, Math.min(322, x)), y: Math.max(114, Math.min(148, y)) });
        sfxGood();
        sparks(x, y, '#fb7185', 10);
        popup(`🍓 ${st.berries.length}/5`, x, y - 16, '#fda4af');
        renderControls();
      }
    }
  });
  window.addEventListener('pointerup', () => {
    if (countryId === 'germany' && phase === 'play' && st?.stage === 'pour' && st.pouring) finishPourMug();
  });

  function onKeyDown(e) {
    if (destroyed || phase !== 'play') return;
    if (countryId === 'catalonia' && st?.stage === 'rhythm' && e.code === 'Space') {
      e.preventDefault(); e.stopPropagation();
      if (!e.repeat) hitCataloniaNote();
    }
    if (countryId === 'germany' && st?.stage === 'pour' && e.code === 'Space') {
      e.preventDefault(); e.stopPropagation();
      st.pouring = true;
    }
    if (countryId === 'japan' && st?.stage === 'catch') {
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') { e.preventDefault(); keys.left = true; }
      if (e.code === 'ArrowRight' || e.code === 'KeyD') { e.preventDefault(); keys.right = true; }
    }
  }
  function onKeyUp(e) {
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') keys.left = false;
    if (e.code === 'ArrowRight' || e.code === 'KeyD') keys.right = false;
    if (countryId === 'germany' && st?.stage === 'pour' && e.code === 'Space' && st.pouring) {
      finishPourMug();
    }
  }
  window.addEventListener('keydown', onKeyDown, true);
  window.addEventListener('keyup', onKeyUp, true);

  root.querySelector('#x25-start-btn').onclick = () => { sfxClick(); initGame(); };
  root.querySelector('#x25-replay-btn').onclick = () => { sfxClick(); initGame(); };
  root.querySelector('#x25-claim-btn').onclick = () => {
    sfxStamp();
    if (typeof onCountryDone === 'function') onCountryDone(countryId);
  };

  // ==========================================================================
  // RICH 16-BIT PIXEL ART RENDERING (480×270)
  // ==========================================================================
  function draw(t) {
    ctx.save();
    if (shake > 0) {
      const m = 4 * (shake / 0.14);
      ctx.translate((Math.random() - 0.5) * m, (Math.random() - 0.5) * m);
    }
    ctx.clearRect(0, 0, 480, 270);
    if (phase !== 'play' || !st) { ctx.restore(); return; }

    if (countryId === 'iceland') {
      // Warm Nordic pine cabin wall
      ctx.fillStyle = '#251a2e'; ctx.fillRect(0, 0, 480, 270);
      ctx.fillStyle = 'rgba(255,255,255,0.025)';
      for (let y = 0; y < 190; y += 16) ctx.fillRect(0, y, 480, 2);

      // Left panoramic Northern Lights window + cozy fireplace below
      drawFramedWindow(ctx, 18, 16, 136, 98, t, 'aurora');

      // Wooden desk & Icelandic lopapeysa woven runner
      ctx.fillStyle = '#5c3317'; ctx.fillRect(0, 186, 480, 84);
      ctx.fillStyle = '#854d0e'; ctx.fillRect(0, 186, 480, 5);
      // Woven Nordic runner pattern
      ctx.fillStyle = '#f8fafc'; ctx.fillRect(0, 224, 480, 22);
      ctx.fillStyle = '#1e3a8a';
      for (let rx = 8; rx < 480; rx += 16) {
        ctx.fillRect(rx, 228, 6, 6);
        ctx.fillRect(rx + 6, 234, 6, 6);
      }

      // Tall wooden bookcase on right with 4 color-coded shelves!
      ctx.fillStyle = '#451a03'; ctx.fillRect(174, 34, 270, 118);
      ctx.fillStyle = '#261206'; ctx.fillRect(180, 42, 258, 102);
      st.colors.forEach((col) => {
        // Shelf slot background tint
        ctx.fillStyle = col.hex;
        ctx.globalAlpha = 0.28;
        ctx.fillRect(col.x, 46, 56, 94);
        ctx.globalAlpha = 1;
        ctx.strokeStyle = col.light;
        ctx.lineWidth = 2;
        ctx.strokeRect(col.x, 46, 56, 94);
        // Existing decorative books inside slot
        ctx.fillStyle = col.hex;
        ctx.fillRect(col.x + 6, 66, 16, 72);
        ctx.fillStyle = col.light;
        ctx.fillRect(col.x + 9, 76, 10, 3);
        ctx.fillRect(col.x + 9, 124, 10, 3);
        // Count placed books in this color
        let placedHere = 0;
        for (let k = 0; k < st.placed; k++) if (st.deck[k].id === col.id) placedHere++;
        for (let p = 0; p < placedHere; p++) {
          ctx.fillStyle = col.hex;
          ctx.fillRect(col.x + 24 + p * 14, 58, 12, 80);
          ctx.fillStyle = '#fef3c7';
          ctx.fillRect(col.x + 26 + p * 14, 66, 8, 4);
        }
      });

      // Glowing brass candlestick + hot cocoa mug on left desk
      ctx.fillStyle = '#fbbf24'; ctx.fillRect(62, 174, 28, 12);
      ctx.fillStyle = '#fef3c7'; ctx.fillRect(70, 144, 12, 32);
      const flk = Math.sin(t * 14) * 2;
      ctx.fillStyle = '#f97316'; ctx.fillRect(72, 128 + flk, 8, 14);
      ctx.fillStyle = '#fef08a'; ctx.fillRect(74, 132 + flk, 4, 8);
      ctx.fillStyle = 'rgba(253,224,71,0.18)'; ctx.beginPath(); ctx.arc(76, 136, 36, 0, Math.PI * 2); ctx.fill();

      // Current book in Bókatíðindi woven basket (bottom center)
      const cur = st.deck[st.placed];
      if (cur) {
        ctx.fillStyle = '#78350f'; ctx.fillRect(216, 196, 118, 48);
        ctx.fillStyle = '#b45309'; ctx.fillRect(220, 200, 110, 40);
        // Highlighted book waiting to be shelved!
        const bob = Math.sin(t * 5) * 2;
        ctx.fillStyle = cur.hex; ctx.fillRect(242, 166 + bob, 66, 48);
        ctx.fillStyle = '#fef3c7'; ctx.fillRect(302, 170 + bob, 6, 40);
        ctx.fillStyle = cur.light; ctx.fillRect(250, 178 + bob, 44, 6);
        ctx.fillRect(256, 192 + bob, 32, 4);
        ctx.strokeStyle = '#fde047'; ctx.lineWidth = 2; ctx.strokeRect(242, 166 + bob, 66, 48);
      }

      // Creeping Yule Lads!
      for (const lad of st.lads) {
        drawYuleLad(ctx, Math.round(lad.x), Math.round(lad.y), t, lad.dizzy);
      }
    } else if (countryId === 'germany') {
      if (st.stage === 'hunt') {
        // Rich dark Nürnberg Christmas Square + Giant Pine Tree!
        ctx.fillStyle = '#080e1c'; ctx.fillRect(0, 0, 480, 270);
        // Half-timbered market stalls on left & right
        ctx.fillStyle = '#1e293b'; ctx.fillRect(10, 150, 76, 120); ctx.fillRect(394, 150, 76, 120);
        ctx.fillStyle = '#7f1d1d'; ctx.fillRect(6, 138, 84, 14); ctx.fillRect(390, 138, 84, 14);
        ctx.fillStyle = '#fde047'; ctx.fillRect(26, 168, 22, 18); ctx.fillRect(426, 168, 22, 18);

        // Towering multi-tiered Nürnberg Christmas Tree
        ctx.fillStyle = '#5c3317'; ctx.fillRect(224, 228, 32, 38);
        const tiers = [
          { y: 180, w: 268, h: 52, col: '#0f3f24' },
          { y: 132, w: 214, h: 52, col: '#14532d' },
          { y: 86, w: 156, h: 50, col: '#166534' },
          { y: 42, w: 96, h: 48, col: '#15803d' },
        ];
        for (const tr of tiers) {
          ctx.fillStyle = tr.col;
          ctx.fillRect(240 - tr.w / 2, tr.y, tr.w, tr.h);
          // Needle highlight clusters
          ctx.fillStyle = '#22c55e';
          for (let nx = 240 - tr.w / 2 + 12; nx < 240 + tr.w / 2 - 12; nx += 24) {
            ctx.fillRect(nx, tr.y + tr.h - 10, 12, 4);
          }
          // Draped golden tinsel garland
          ctx.fillStyle = 'rgba(253, 224, 71, 0.45)';
          ctx.fillRect(240 - tr.w / 2 + 16, tr.y + 18, tr.w - 32, 3);
        }
        // Star at apex
        ctx.fillStyle = '#fde047'; ctx.fillRect(232, 12, 16, 26); ctx.fillRect(222, 20, 36, 10);

        // Decorative glowing red/gold baubles
        const baubles = [
          [212, 68, '#ef4444'], [268, 72, '#fbbf24'], [182, 114, '#38bdf8'], [238, 118, '#f472b6'],
          [296, 112, '#ef4444'], [154, 162, '#fbbf24'], [236, 166, '#ef4444'], [324, 164, '#38bdf8'],
          [138, 212, '#f472b6'], [228, 214, '#fbbf24'], [264, 212, '#ef4444'], [342, 210, '#fbbf24'],
        ];
        for (const [bx, by, col] of baubles) {
          ctx.fillStyle = col; ctx.fillRect(bx - 6, by - 6, 12, 12);
          ctx.fillStyle = '#ffffff'; ctx.fillRect(bx - 4, by - 4, 3, 3);
        }

        // 5 Handcrafted Historic Ornaments!
        for (const trg of st.targets) {
          if (trg.id === 'heart') {
            ctx.fillStyle = '#92400e';
            ctx.fillRect(trg.x - 11, trg.y - 8, 10, 10); ctx.fillRect(trg.x + 1, trg.y - 8, 10, 10);
            ctx.fillRect(trg.x - 9, trg.y + 1, 18, 8); ctx.fillRect(trg.x - 4, trg.y + 8, 8, 5);
            ctx.fillStyle = '#fef3c7'; ctx.fillRect(trg.x - 6, trg.y - 2, 12, 3);
          } else if (trg.id === 'star') {
            ctx.fillStyle = '#fde047';
            ctx.fillRect(trg.x - 3, trg.y - 12, 6, 24); ctx.fillRect(trg.x - 12, trg.y - 3, 24, 6);
            ctx.fillStyle = '#f59e0b'; ctx.fillRect(trg.x - 6, trg.y - 6, 12, 12);
          } else if (trg.id === 'nutcracker') {
            ctx.fillStyle = '#18181b'; ctx.fillRect(trg.x - 7, trg.y - 14, 14, 8);
            ctx.fillStyle = '#fde68a'; ctx.fillRect(trg.x - 6, trg.y - 6, 12, 8);
            ctx.fillStyle = '#dc2626'; ctx.fillRect(trg.x - 7, trg.y + 2, 14, 12);
            ctx.fillStyle = '#fde047'; ctx.fillRect(trg.x - 5, trg.y + 6, 10, 2);
          } else if (trg.id === 'bell') {
            ctx.fillStyle = '#fbbf24';
            ctx.fillRect(trg.x - 6, trg.y - 10, 12, 10); ctx.fillRect(trg.x - 9, trg.y, 18, 8);
            ctx.fillStyle = '#fef08a'; ctx.fillRect(trg.x - 2, trg.y + 8, 4, 4);
          } else if (trg.id === 'pickle') {
            ctx.fillStyle = '#22c55e'; ctx.fillRect(trg.x - 6, trg.y - 12, 12, 24);
            ctx.fillStyle = '#14532d'; ctx.fillRect(trg.x - 3, trg.y - 6, 2, 2); ctx.fillRect(trg.x + 2, trg.y + 4, 2, 2);
            ctx.fillStyle = '#fef08a'; ctx.fillRect(trg.x - 2, trg.y - 15, 4, 3);
          }
        }

        // Warm Lantern Darkness Mask
        ctx.save();
        const fl = 4 * Math.sin(t * 9);
        const grad = ctx.createRadialGradient(pointer.x, pointer.y, 24, pointer.x, pointer.y, 92 + fl);
        grad.addColorStop(0, 'rgba(254, 240, 138, 0.08)');
        grad.addColorStop(0.55, 'rgba(9, 13, 24, 0.5)');
        grad.addColorStop(1, 'rgba(5, 8, 16, 0.96)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 480, 270);
        ctx.restore();

        // Subtle brass lantern cursor ring
        ctx.strokeStyle = 'rgba(253, 224, 71, 0.5)';
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(pointer.x, pointer.y, 14, 0, Math.PI * 2); ctx.stroke();

        for (const trg of st.targets) {
          if (trg.found) {
            ctx.strokeStyle = '#fde047'; ctx.lineWidth = 2;
            ctx.strokeRect(trg.x - 15, trg.y - 15, 30, 30);
          }
        }
      } else {
        // Part 2: Pouring steaming Glühwein at the Nürnberg wooden counter!
        ctx.fillStyle = '#1f121b'; ctx.fillRect(0, 0, 480, 270);
        // Festive awning & fairy bulbs at top
        for (let i = 0; i < 12; i++) {
          ctx.fillStyle = i % 2 === 0 ? '#b91c1c' : '#fef3c7';
          ctx.fillRect(i * 40, 0, 40, 24);
        }
        // Copper Glühwein cauldron pouring spout
        ctx.fillStyle = '#b45309'; ctx.fillRect(190, 36, 100, 42);
        ctx.fillStyle = '#f59e0b'; ctx.fillRect(202, 42, 76, 12);
        ctx.fillStyle = '#78350f'; ctx.fillRect(232, 76, 16, 16);
        // Pouring ruby stream!
        if (st.pouring) {
          ctx.fillStyle = '#9f1239'; ctx.fillRect(236, 92, 8, 120);
          ctx.fillStyle = '#fb7185'; ctx.fillRect(238, 92, 2, 120);
        }
        // Wooden counter
        ctx.fillStyle = '#5c3317'; ctx.fillRect(0, 218, 480, 52);
        ctx.fillStyle = '#854d0e'; ctx.fillRect(0, 218, 480, 5);
        // Giant ceramic market mug in center
        ctx.fillStyle = '#f8fafc'; ctx.fillRect(192, 120, 96, 100);
        ctx.strokeStyle = '#f8fafc'; ctx.lineWidth = 8; ctx.strokeRect(286, 138, 22, 54);
        // Inner cutaway meter
        ctx.fillStyle = '#1e293b'; ctx.fillRect(202, 128, 76, 84);
        // Ruby mulled wine fill!
        const fh = Math.round((st.fill / 100) * 84);
        ctx.fillStyle = '#9f1239'; ctx.fillRect(202, 212 - fh, 76, fh);
        ctx.fillStyle = '#e11d48'; ctx.fillRect(202, 212 - fh, 76, 4);
        // Golden sweet-spot zone (64..90%)
        const zTop = 212 - Math.round(0.90 * 84);
        const zBot = 212 - Math.round(0.64 * 84);
        ctx.fillStyle = 'rgba(52, 211, 153, 0.28)';
        ctx.fillRect(202, zTop, 76, zBot - zTop);
        ctx.strokeStyle = '#fde047'; ctx.lineWidth = 2;
        ctx.strokeRect(202, zTop, 76, zBot - zTop);
        ctx.fillStyle = '#fde047'; ctx.font = 'bold 9px monospace';
        ctx.fillText('ЗОНА', 298, zTop + 14);
        // Completed mini mugs on left counter
        for (let m = 0; m < st.mugsDone; m++) {
          ctx.fillStyle = '#dc2626'; ctx.fillRect(36 + m * 38, 186, 26, 32);
          ctx.fillStyle = '#fde047'; ctx.fillRect(42 + m * 38, 198, 14, 6);
        }
      }
    } else if (countryId === 'catalonia') {
      // Rich Barcelona living room with stone hearth & animated Caga Tió!
      ctx.fillStyle = '#24162b'; ctx.fillRect(0, 0, 480, 270);
      // Catalan pennant banner across top
      for (let i = 0; i < 12; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#dc2626' : '#facc15';
        ctx.fillRect(i * 40 + 8, 8, 24, 14);
      }
      drawFireplace(ctx, 18, 62, 86, 122, t);
      // Terracotta tiled floor
      ctx.fillStyle = '#7c2d12'; ctx.fillRect(0, 184, 480, 86);
      ctx.fillStyle = '#9a3412';
      for (let tx = 0; tx < 480; tx += 32) ctx.fillRect(tx, 184, 28, 4);

      const by = -Math.sin(st.bounce * Math.PI) * 16;
      // Expressive Caga Tió!
      ctx.fillStyle = '#5c3317'; ctx.fillRect(160, 166 + by, 12, 22); ctx.fillRect(212, 166 + by, 12, 22);
      ctx.fillStyle = '#92400e'; ctx.fillRect(142, 98 + by, 206, 70);
      // Wood bark grain lines
      ctx.fillStyle = '#78350f';
      ctx.fillRect(184, 114 + by, 40, 4); ctx.fillRect(202, 144 + by, 48, 4);
      // Woven tartan blanket
      ctx.fillStyle = '#dc2626'; ctx.fillRect(216, 96 + by, 134, 70);
      ctx.fillStyle = '#fde047'; ctx.fillRect(216, 114 + by, 134, 5); ctx.fillRect(216, 140 + by, 134, 5);
      ctx.fillStyle = '#15803d'; ctx.fillRect(250, 96 + by, 9, 70); ctx.fillRect(302, 96 + by, 9, 70);
      // Cream wood face with blinking eyes & smile
      ctx.fillStyle = '#fde68a'; ctx.fillRect(130, 98 + by, 54, 70);
      const blink = Math.sin(t * 2.5) > 0.96;
      ctx.fillStyle = '#18181b';
      if (blink) {
        ctx.fillRect(140, 120 + by, 8, 2); ctx.fillRect(162, 120 + by, 8, 2);
      } else {
        ctx.fillRect(141, 116 + by, 7, 7); ctx.fillRect(163, 116 + by, 7, 7);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(143, 118 + by, 2, 2); ctx.fillRect(165, 118 + by, 2, 2);
      }
      ctx.fillStyle = '#fb7185'; ctx.fillRect(135, 128 + by, 7, 5); ctx.fillRect(172, 128 + by, 7, 5);
      ctx.fillStyle = st.garlicFace > 0 ? '#18181b' : '#dc2626';
      ctx.fillRect(146, 140 + by, 20, 7);
      // Red Catalan Barretina cap
      ctx.fillStyle = '#dc2626'; ctx.fillRect(130, 74 + by, 54, 24); ctx.fillRect(114, 80 + by, 20, 16);
      ctx.fillStyle = '#18181b'; ctx.fillRect(130, 94 + by, 54, 5);

      // Swinging wooden stick during rhythm!
      if (st.stage === 'rhythm') {
        ctx.save();
        ctx.translate(316, 66);
        ctx.rotate(-0.45 + st.stickSwing * 0.95);
        ctx.fillStyle = '#d97706'; ctx.fillRect(-52, -4, 56, 8);
        ctx.fillStyle = '#fde047'; ctx.fillRect(-54, -5, 8, 10);
        ctx.restore();
      }

      if (st.stage === 'feed') {
        // Bouncing treats to click!
        for (const tr of st.treats) {
          if (tr.kind === 'orange') {
            ctx.fillStyle = '#f97316'; ctx.fillRect(tr.x - 12, tr.y - 12, 24, 22);
            ctx.fillStyle = '#fdba74'; ctx.fillRect(tr.x - 8, tr.y - 8, 6, 6);
            ctx.fillStyle = '#22c55e'; ctx.fillRect(tr.x - 2, tr.y - 16, 6, 5);
          } else if (tr.kind === 'turron') {
            ctx.fillStyle = '#fef3c7'; ctx.fillRect(tr.x - 14, tr.y - 9, 28, 18);
            ctx.fillStyle = '#92400e'; ctx.fillRect(tr.x - 10, tr.y - 5, 5, 5); ctx.fillRect(tr.x + 3, tr.y, 5, 5);
          } else {
            // Garlic trap!
            ctx.fillStyle = '#e2e8f0'; ctx.fillRect(tr.x - 11, tr.y - 8, 22, 18);
            ctx.fillStyle = '#94a3b8'; ctx.fillRect(tr.x - 3, tr.y - 16, 6, 9);
            ctx.fillStyle = '#ef4444'; ctx.font = 'bold 9px monospace'; ctx.fillText('✕', tr.x - 3, tr.y + 4);
          }
        }
      } else {
        // Scrolling Rhythm Track
        ctx.fillStyle = 'rgba(15, 23, 42, 0.92)'; ctx.fillRect(24, 210, 432, 44);
        ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2; ctx.strokeRect(24, 210, 432, 44);
        ctx.fillStyle = 'rgba(34, 197, 94, 0.34)';
        ctx.beginPath(); ctx.arc(104, 232, 18, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#fde047'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(104, 232, 18, 0, Math.PI * 2); ctx.stroke();
        for (const n of st.notes) {
          ctx.fillStyle = n.color;
          ctx.beginPath(); ctx.arc(n.x, 232, 12, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#0f172a'; ctx.fillRect(n.x - 3, 228, 6, 8);
        }
      }

      if (st.onionOut) {
        ctx.fillStyle = '#fef3c7'; ctx.fillRect(374, 158, 28, 24);
        ctx.fillStyle = '#22c55e'; ctx.fillRect(384, 142, 8, 16);
      }
      for (const cd of st.candies) {
        ctx.fillStyle = cd.color; ctx.fillRect(cd.x, cd.y, 9, 9);
      }
    } else if (countryId === 'norway') {
      // Rich Norwegian pine-log cabin with two moonlit fjord windows & swooping witches!
      ctx.fillStyle = '#1d2742'; ctx.fillRect(0, 0, 480, 270);
      ctx.fillStyle = 'rgba(255,255,255,0.03)';
      for (let y = 0; y < 220; y += 18) ctx.fillRect(0, y, 480, 2);
      drawFramedWindow(ctx, 56, 16, 140, 82, t, 'fjord');
      drawFramedWindow(ctx, 284, 16, 140, 82, t, 'fjord');

      // Swooping witches outside the windows!
      if (!st.nisseHappy) {
        for (const w0 of [56, 284]) {
          const wx = w0 + 10 + ((t * 62 + w0) % 108);
          const wy = 48 + Math.sin(t * 6 + w0) * 6;
          ctx.fillStyle = '#c084fc';
          ctx.fillRect(wx, wy, 20, 4); // broomstick
          ctx.fillRect(wx + 6, wy - 10, 8, 10); // witch silhouette
          ctx.fillRect(wx + 8, wy - 16, 5, 6); // pointed hat
        }
      }

      // Floor & iron-bound storage chest on left
      ctx.fillStyle = '#475569'; ctx.fillRect(0, 224, 480, 46);
      ctx.fillStyle = '#78350f'; ctx.fillRect(14, 198, 44, 30);
      ctx.fillStyle = '#fbbf24'; ctx.fillRect(32, 208, 8, 8);

      // 5 Brooms (being lifted by purple magic beams!)
      st.brooms.forEach((b, i) => {
        if (b.hidden) {
          ctx.fillStyle = '#34d399'; ctx.font = 'bold 12px monospace'; ctx.fillText('✓', b.x - 5, b.baseY + 8);
        } else {
          const isTarget = i === st.activeBeamIdx && !st.nisseHappy;
          const by = b.y - b.lift;
          if (isTarget) {
            // Crackling violet tractor beam from window!
            ctx.fillStyle = 'rgba(192, 132, 252, 0.24)';
            ctx.fillRect(b.x - 16, 98, 32, by - 98 + 20);
          }
          ctx.fillStyle = '#b45309'; ctx.fillRect(b.x - 3, by - 38, 6, 50);
          ctx.fillStyle = '#fbbf24'; ctx.fillRect(b.x - 14, by + 10, 28, 22);
          ctx.fillStyle = '#d97706'; ctx.fillRect(b.x - 12, by + 10, 24, 5);
        }
      });

      // Steaming Risgrøt cauldron & Nisse elf in center!
      ctx.fillStyle = '#f8fafc'; ctx.fillRect(216, 218, 48, 20);
      ctx.fillStyle = '#fef3c7'; ctx.fillRect(220, 212, 40, 8);
      if (st.stirs >= 1) { ctx.fillStyle = '#fbbf24'; ctx.fillRect(236, 210, 8, 4); }
      if (st.nisseHappy) {
        drawYuleLad(ctx, 225, 162, t, false);
      }
    } else if (countryId === 'japan') {
      // Sparkling 1974 snowy Tokyo Christmas street!
      ctx.fillStyle = '#151026'; ctx.fillRect(0, 0, 480, 270);
      // Warm neon lanterns & Ginza bokeh lights
      const bokeh = [[42, 44, '#fb7185'], [96, 32, '#fde047'], [386, 38, '#38bdf8'], [438, 52, '#fb7185']];
      for (const [bx, by, col] of bokeh) {
        ctx.fillStyle = col; ctx.globalAlpha = 0.25 + 0.15 * Math.sin(t * 4 + bx);
        ctx.beginPath(); ctx.arc(bx, by, 14, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
      // Red-white striped KFC storefront awning at top!
      for (let i = 0; i < 12; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#dc2626' : '#f8fafc';
        ctx.fillRect(i * 40, 0, 40, 20);
      }

      if (st.stage === 'catch') {
        ctx.fillStyle = '#334155'; ctx.fillRect(0, 240, 480, 30);
        // Falling chicken, golden wings, broccoli & snowballs
        for (const it of st.items) {
          if (it.kind === 'chicken') {
            ctx.fillStyle = '#b45309'; ctx.fillRect(it.x - 13, it.y - 10, 26, 18);
            ctx.fillStyle = '#f59e0b'; ctx.fillRect(it.x - 9, it.y - 7, 16, 11);
            ctx.fillStyle = '#fef3c7'; ctx.fillRect(it.x + 11, it.y - 4, 8, 6);
          } else if (it.kind === 'gold') {
            ctx.fillStyle = '#fde047'; ctx.fillRect(it.x - 14, it.y - 10, 28, 18);
            ctx.fillStyle = '#ffffff'; ctx.fillRect(it.x - 8, it.y - 6, 10, 6);
          } else {
            ctx.fillStyle = '#15803d'; ctx.fillRect(it.x - 11, it.y - 10, 22, 14);
            ctx.fillStyle = '#4ade80'; ctx.fillRect(it.x - 4, it.y + 4, 8, 8);
          }
        }
        // Striped KFC bucket
        const bx = st.bucketX - 32;
        ctx.fillStyle = '#f8fafc'; ctx.fillRect(bx, 194, 64, 50);
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(bx, 194, 14, 50); ctx.fillRect(bx + 25, 194, 14, 50); ctx.fillRect(bx + 50, 194, 14, 50);
        ctx.fillStyle = '#fde047'; ctx.fillRect(bx + 18, 212, 28, 16);
        ctx.fillStyle = '#18181b'; ctx.font = 'bold 10px monospace';
        ctx.fillText(`${st.caught}/${st.needCatch}`, bx + 20, 224);
      } else {
        // Close-up Interactive Kurisumasu Kēki Decorating!
        ctx.fillStyle = '#475569'; ctx.fillRect(0, 212, 480, 58);
        // Golden cake pedestal
        ctx.fillStyle = '#fbbf24'; ctx.fillRect(198, 212, 84, 18);
        ctx.fillStyle = '#fde047'; ctx.fillRect(132, 202, 216, 12);
        // Fluffy white whipped-cream sponge cake!
        ctx.fillStyle = '#fffbeb'; ctx.fillRect(150, 124, 180, 78);
        ctx.fillStyle = '#fb7185'; ctx.fillRect(150, 162, 180, 10); // strawberry jam middle
        // Piped cream swirls along top edge
        ctx.fillStyle = '#ffffff';
        for (let i = 0; i < 9; i++) ctx.fillRect(152 + i * 20, 114, 14, 14);
        // User-placed juicy strawberries!
        for (const b of st.berries) {
          ctx.fillStyle = '#ef4444'; ctx.fillRect(b.x - 9, b.y - 12, 18, 22);
          ctx.fillStyle = '#22c55e'; ctx.fillRect(b.x - 6, b.y - 17, 12, 6);
          ctx.fillStyle = '#fef08a'; ctx.fillRect(b.x - 4, b.y - 6, 2, 2); ctx.fillRect(b.x + 3, b.y, 2, 2);
        }
        if (st.plaqueOn) {
          ctx.fillStyle = '#78350f'; ctx.fillRect(184, 72, 112, 26);
          ctx.fillStyle = '#fde047'; ctx.font = 'bold 10px monospace'; ctx.fillText('MERRY XMAS!', 198, 89);
        }
        if (st.candleLit) {
          ctx.fillStyle = '#fb7185'; ctx.fillRect(236, 48, 8, 24);
          ctx.fillStyle = '#fde047'; ctx.fillRect(236, 32 + Math.sin(t * 14) * 2, 8, 14);
        }
      }
    }

    // Shared particles & floating text
    for (const pt of particles) {
      ctx.globalAlpha = Math.max(0, pt.life / pt.max);
      ctx.fillStyle = pt.color;
      ctx.fillRect(pt.x, pt.y, pt.size, pt.size);
    }
    ctx.globalAlpha = 1;
    for (const ft of floatTexts) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, ft.life * 1.4);
      ctx.font = 'bold 11px "Press Start 2P", monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#090d16'; ctx.fillText(ft.text, ft.x + 1.5, ft.y + 1.5);
      ctx.fillStyle = ft.color; ctx.fillText(ft.text, ft.x, ft.y);
      ctx.restore();
    }
    ctx.restore();
  }

  // ---- Main Game Loop ----
  let last = performance.now();
  function loop(now) {
    if (destroyed) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const t = now / 1000;

    if (shake > 0) shake = Math.max(0, shake - dt);
    for (let i = particles.length - 1; i >= 0; i--) {
      const pt = particles[i];
      pt.x += pt.vx * dt; pt.y += pt.vy * dt; pt.vy += 170 * dt; pt.life -= dt;
      if (pt.life <= 0) particles.splice(i, 1);
    }
    for (let i = floatTexts.length - 1; i >= 0; i--) {
      const ft = floatTexts[i];
      ft.y -= 30 * dt; ft.life -= dt;
      if (ft.life <= 0) floatTexts.splice(i, 1);
    }

    if (phase === 'play' && st) {
      if (countryId === 'iceland') {
        st.ladSpawn -= dt;
        if (st.ladSpawn <= 0 && st.lads.length < 2) {
          st.ladSpawn = 3.2;
          st.lads.push({ x: -24, y: 156, vx: 26 + Math.random() * 14, dizzy: false, dizzyTimer: 0 });
        }
        for (let i = st.lads.length - 1; i >= 0; i--) {
          const l = st.lads[i];
          if (l.dizzy) {
            l.dizzyTimer -= dt;
            l.x -= 40 * dt;
            if (l.dizzyTimer <= 0) st.lads.splice(i, 1);
          } else {
            l.x += l.vx * dt;
            if (l.x > 64) {
              // Reached candle — playfully bounces back after cheeky laugh!
              l.dizzy = true; l.dizzyTimer = 0.5;
              sfxBad(); shake = 0.08;
              popup('ХИ-ХИ!', 74, 130, '#fb7185');
            }
          }
        }
      } else if (countryId === 'germany' && st.stage === 'pour' && st.pouring) {
        st.fill = Math.min(100, st.fill + 62 * dt);
        if (Math.random() < 0.35) sfxPour();
        if (st.fill >= 100) finishPourMug();
      } else if (countryId === 'catalonia') {
        if (st.garlicFace > 0) st.garlicFace = Math.max(0, st.garlicFace - dt);
        if (st.bounce > 0) st.bounce = Math.max(0, st.bounce - dt * 3.5);
        if (st.stickSwing > 0) st.stickSwing = Math.max(0, st.stickSwing - dt * 5);
        for (const cd of st.candies) {
          cd.x += cd.vx * dt; cd.y += cd.vy * dt; cd.vy += 190 * dt;
          if (cd.y > 180) { cd.y = 180; cd.vy *= -0.25; cd.vx *= 0.7; }
        }
        if (st.stage === 'feed') {
          st.treatSpawn -= dt;
          if (st.treatSpawn <= 0 && st.treats.length < 4) {
            st.treatSpawn = 0.9;
            const kinds = ['orange', 'turron', 'orange', 'garlic'];
            st.treats.push({
              x: 130 + Math.random() * 310,
              y: 256,
              vx: (Math.random() - 0.5) * 45,
              vy: -175 - Math.random() * 45,
              kind: kinds[Math.floor(Math.random() * kinds.length)],
              get good() { return this.kind !== 'garlic'; },
            });
          }
          for (let i = st.treats.length - 1; i >= 0; i--) {
            const tr = st.treats[i];
            tr.x += tr.vx * dt; tr.y += tr.vy * dt; tr.vy += 180 * dt;
            if (tr.y > 276) st.treats.splice(i, 1);
          }
        } else if (st.stage === 'rhythm' && !st.onionOut) {
          st.noteSpawn -= dt;
          if (st.noteSpawn <= 0) {
            st.noteSpawn = 0.95;
            st.notes.push({ x: 452, color: ['#fde047', '#fb7185', '#38bdf8', '#34d399'][Math.floor(Math.random() * 4)] });
          }
          for (let i = st.notes.length - 1; i >= 0; i--) {
            st.notes[i].x -= 148 * dt;
            if (st.notes[i].x < 40) st.notes.splice(i, 1);
          }
        }
      } else if (countryId === 'norway' && !st.failed && !st.nisseHappy) {
        st.timeLeft -= dt;
        const te = root.querySelector('#x25-nor-t');
        if (te) te.textContent = String(Math.max(0, Math.ceil(st.timeLeft)));
        st.beamTimer -= dt;
        if (st.beamTimer <= 0) {
          st.beamTimer = 2.0;
          const alive = st.brooms.map((b, i) => (!b.hidden ? i : -1)).filter((i) => i >= 0);
          if (alive.length) st.activeBeamIdx = alive[Math.floor(Math.random() * alive.length)];
        }
        st.brooms.forEach((b, i) => {
          if (!b.hidden) {
            if (i === st.activeBeamIdx) b.lift = Math.min(72, b.lift + 28 * dt);
            else b.lift = Math.max(0, b.lift - 22 * dt);
          }
        });
        if (st.timeLeft <= 0) {
          st.failed = true;
          sfxBad();
          renderControls();
        }
      } else if (countryId === 'japan' && st.stage === 'catch') {
        if (keys.left) st.bucketX = Math.max(40, st.bucketX - 270 * dt);
        if (keys.right) st.bucketX = Math.min(440, st.bucketX + 270 * dt);
        st.spawnTimer -= dt;
        if (st.spawnTimer <= 0) {
          st.spawnTimer = 0.48;
          const r = Math.random();
          const kind = r < 0.16 ? 'gold' : r < 0.74 ? 'chicken' : 'bad';
          st.items.push({ x: 36 + Math.random() * 408, y: -12, vy: 108 + Math.random() * 62, kind });
        }
        for (let i = st.items.length - 1; i >= 0; i--) {
          const it = st.items[i];
          it.y += it.vy * dt;
          if (it.y >= 186 && it.y <= 220 && Math.abs(it.x - st.bucketX) <= 38) {
            st.items.splice(i, 1);
            if (it.kind !== 'bad') {
              const pts = it.kind === 'gold' ? 2 : 1;
              st.caught = Math.min(st.needCatch, st.caught + pts);
              if (it.kind === 'gold') sfxPerfect(); else sfxGood();
              sparks(st.bucketX, 192, it.kind === 'gold' ? '#fde047' : '#fbbf24', 10);
              popup(it.kind === 'gold' ? '+2 ЗОЛОТОЕ!' : '+1', st.bucketX, 174, '#fde047');
              if (st.caught >= st.needCatch) {
                st.stage = 'decorate';
                st.items = [];
              }
              renderControls();
            } else {
              sfxBad(); shake = 0.12;
              popup('БРОККОЛИ!', st.bucketX, 174, '#fb7185');
            }
          } else if (it.y > 276) {
            st.items.splice(i, 1);
          }
        }
      }
    }

    draw(t);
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
  const y = 2954;
  ctx.save();
  ctx.fillStyle = 'rgba(15, 23, 42, 0.32)';
  ctx.fillRect(x - 6, y + 32, 42, 4);
  ctx.fillStyle = '#78350f';
  ctx.fillRect(x, y + 6, 4, 26); ctx.fillRect(x + 26, y + 6, 4, 26);
  ctx.fillStyle = '#15803d'; ctx.fillRect(x - 2, y + 2, 34, 6);
  const cols = ['#fde047', '#ef4444', '#38bdf8', '#fde047'];
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = lit && Math.sin(t * 5 + i) > -0.3 ? cols[i] : '#64748b';
    ctx.fillRect(x + 2 + i * 8, y + 4, 3, 3);
  }
  ctx.fillStyle = '#dc2626'; ctx.fillRect(x + 8, y + 14, 10, 18);
  ctx.fillStyle = '#fde047'; ctx.fillRect(x + 11, y + 20, 4, 4);
  ctx.fillStyle = '#d97706'; ctx.fillRect(x + 19, y + 23, 7, 9);
  ctx.restore();
}

// ============================================================================
// Pre-entrance Mini-game for Station 25: «Отстой очередь и никому не нахами!»
// Survive 5 hilarious European Christmas Market queue provocations without
// letting Anya's patience drop to 0% — then the velvet rope opens!
// ============================================================================
const QUEUE_SCENARIOS = [
  {
    who: 'Наглый дядька сбоку',
    line: '«Девушка, пустите, мне буквально только спросить, я на секундочку!»',
    choices: [
      { text: '«Я тоже только спросить, так что стоим вместе 😏»', delta: +5, ok: true, reply: 'Дядька растерялся и встал в конец. Идеальный снобский отпор!' },
      { text: '«Конечно, проходите… (глубокий вдох 😇)»', delta: -10, ok: true, reply: 'Выдержка чуть дрогнула, но зато максимально интеллигентно!' },
      { text: '«Сейчас спросишь у травматолога! 😤»', delta: -40, ok: false, reply: 'Ой! Толпа ахнула! Выдержка -40% — держим себя в руках!' },
    ],
  },
  {
    who: 'Прохожий с глинтвейном',
    line: '«Ой, извините, чуть плеснул рядом с вашим пальто — но он почти не горячий!»',
    choices: [
      { text: '«Ничего, это 100% шерсть, мой защитный слой от зла 🧥»', delta: +10, ok: true, reply: 'Бойс бы гордился! Прохожий восхищённо извинился и отошёл.' },
      { text: '«Всё в порядке, с Рождеством!»', delta: 0, ok: true, reply: 'Спокойствие 10 из 10 — очередь продвинулась ещё ближе к арке!' },
      { text: '«А я сейчас почти не сильно на вас наору! 🤬»', delta: -40, ok: false, reply: 'Выдержка -40%! Помни: никому не хамим!' },
    ],
  },
  {
    who: 'Парень с колонкой JBL',
    line: 'Включает на полной громкости «Last Christmas» прямо тебе в левое ухо!',
    choices: [
      { text: '«А можно хотя бы 8-битную Feliz Navidad? 🎵»', delta: +10, ok: true, reply: 'Парень засмеялся и сделал потише! Очередь аплодирует!' },
      { text: 'Надеть мысленные наушники и улыбаться 😌', delta: -5, ok: true, reply: 'Дзен-режим активирован. Осталось совсем чуть-чуть!' },
      { text: 'Выкинуть колонку в ближайший сугроб! 💥', delta: -40, ok: false, reply: 'Эпично, но это считается хамством! Выдержка -40%!' },
    ],
  },
  {
    who: 'Бабушка с 4 пакетами',
    line: 'Наступила на ботинок и бодро спрашивает: «А вы за пряниками или на почту?»',
    choices: [
      { text: '«И туда, и туда — с наступающим вас! 🎄»', delta: +10, ok: true, reply: 'Бабушка расцвела и даже пропустила тебя на шаг вперёд!' },
      { text: 'Вежливо выдернуть ботинок и кивнуть 🙂', delta: 0, ok: true, reply: 'Ноль конфликтов, +100 к карме!' },
      { text: '«Я в очереди к неврологу после этой ярмарки! 😤»', delta: -35, ok: false, reply: 'Смешно, но грубовато! Выдержка -35%!' },
    ],
  },
  {
    who: 'Охранник у золотой арки',
    line: '«Стоп! Вход только для тех, кто не сорвался в очереди. Как настроение?»',
    choices: [
      { text: '«Я абсолютно не токсичная, открывайте ярмарку! ✨»', delta: +10, ok: true, reply: 'Бархатный канат открыт! Добро пожаловать на Рождественскую ярмарку!' },
      { text: '«Спокойнее меня только сопящий корги 🐾»', delta: +10, ok: true, reply: 'Охранник растрогался и выдал VIP-пропуск на ярмарку!' },
      { text: '«Пусти меня немедленно, я замёрзла!! 🥶»', delta: -35, ok: false, reply: 'Чуть не сорвалась на самом финише! Выдержка -35%!' },
    ],
  },
];

export function mountQueueMiniGame(container, onPassed) {
  container.innerHTML = '';
  const root = document.createElement('div');
  root.className = 'xmas25-single-wrap';
  root.innerHTML = `
    <div class="xmas25-queue-card">
      <div class="x25-q-top">
        <span class="xmas25-stamp-badge">🚧 ВХОД НА ЯРМАРКУ · ОЧЕРЕДЬ</span>
        <div class="x25-q-meters">
          <span>Место: <strong id="x25-q-pos">5 / 5</strong></span>
          <span>Выдержка: <strong id="x25-q-calm">100%</strong></span>
        </div>
      </div>
      <div class="x25-q-bar"><div class="x25-q-bar-fill" id="x25-q-bar-fill" style="width:100%"></div></div>
      <canvas id="x25-q-cv" width="460" height="146"></canvas>
      <div class="x25-q-dialog">
        <div class="x25-q-who" id="x25-q-who"></div>
        <div class="x25-q-line" id="x25-q-line"></div>
        <div class="x25-q-feedback hidden" id="x25-q-fb"></div>
        <div class="x25-q-choices" id="x25-q-choices"></div>
      </div>
    </div>
  `;
  container.appendChild(root);

  const cv = root.querySelector('#x25-q-cv');
  const ctx = cv.getContext('2d');
  const posEl = root.querySelector('#x25-q-pos');
  const calmEl = root.querySelector('#x25-q-calm');
  const barFill = root.querySelector('#x25-q-bar-fill');
  const whoEl = root.querySelector('#x25-q-who');
  const lineEl = root.querySelector('#x25-q-line');
  const fbEl = root.querySelector('#x25-q-fb');
  const choicesEl = root.querySelector('#x25-q-choices');

  let step = 0;
  let calm = 100;
  let destroyed = false;
  let rafId = 0;
  let locked = false;

  function renderStep() {
    posEl.textContent = `${Math.max(1, 5 - step)} впереди`;
    calmEl.textContent = `${calm}%`;
    barFill.style.width = `${calm}%`;
    barFill.style.background = calm > 50 ? 'linear-gradient(90deg,#22c55e,#fde047)' : 'linear-gradient(90deg,#ef4444,#f97316)';

    if (calm <= 0) {
      whoEl.textContent = '💥 Выдержка лопнула!';
      lineEl.textContent = 'Ты всё-таки нахамила в рождественской очереди, и тебя отправили в самый хвост! Попробуем ещё раз с глубоким вдохом?';
      fbEl.classList.add('hidden');
      choicesEl.innerHTML = '';
      const retry = document.createElement('button');
      retry.type = 'button';
      retry.className = 'btn-primary';
      retry.textContent = '↻ Встать в очередь снова (вдох-выдох)';
      retry.onclick = () => { step = 0; calm = 100; locked = false; sfxClick(); renderStep(); };
      choicesEl.appendChild(retry);
      return;
    }

    if (step >= QUEUE_SCENARIOS.length) {
      whoEl.textContent = '★ Очередь пройдена!';
      lineEl.textContent = 'Никому не нахамила! Бархатный канат открыт — добро пожаловать на Европейскую рождественскую ярмарку!';
      fbEl.classList.add('hidden');
      choicesEl.innerHTML = '';
      const enterBtn = document.createElement('button');
      enterBtn.type = 'button';
      enterBtn.className = 'btn-primary';
      enterBtn.textContent = '🎄 Войти на Европейскую ярмарку!';
      enterBtn.onclick = () => { sfxStamp(); if (typeof onPassed === 'function') onPassed(); };
      choicesEl.appendChild(enterBtn);
      return;
    }

    const sc = QUEUE_SCENARIOS[step];
    whoEl.textContent = `Ситуация ${step + 1}/5 · ${sc.who}`;
    lineEl.textContent = sc.line;
    fbEl.classList.add('hidden');
    choicesEl.innerHTML = '';
    locked = false;

    sc.choices.forEach((ch) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'x25-q-choice-btn';
      btn.textContent = ch.text;
      btn.onclick = () => {
        if (locked) return;
        locked = true;
        calm = Math.max(0, Math.min(100, calm + ch.delta));
        if (ch.ok) sfxGood(); else sfxBad();
        fbEl.textContent = ch.reply;
        fbEl.className = 'x25-q-feedback ' + (ch.ok ? 'good' : 'bad');
        fbEl.classList.remove('hidden');
        calmEl.textContent = `${calm}%`;
        barFill.style.width = `${calm}%`;
        setTimeout(() => {
          if (destroyed) return;
          if (calm > 0) step++;
          renderStep();
        }, 1150);
      };
      choicesEl.appendChild(btn);
    });
  }

  function drawQueue(now) {
    if (destroyed) return;
    const t = now / 1000;
    ctx.fillStyle = '#0e172c'; ctx.fillRect(0, 0, 460, 146);
    ctx.fillStyle = '#334155'; ctx.fillRect(0, 96, 460, 50);
    const cols = ['#fde047', '#fb7185', '#34d399', '#38bdf8'];
    for (let i = 0; i < 16; i++) {
      ctx.fillStyle = Math.sin(t * 4 + i) > -0.3 ? cols[i % 4] : '#475569';
      ctx.fillRect(14 + i * 28, 12 + Math.sin(i * 0.6) * 4, 4, 4);
    }
    ctx.fillStyle = '#78350f'; ctx.fillRect(382, 34, 10, 74); ctx.fillRect(438, 34, 10, 74);
    ctx.fillStyle = '#15803d'; ctx.fillRect(374, 24, 82, 14);
    ctx.fillStyle = '#fde047'; ctx.font = 'bold 8px monospace'; ctx.fillText('ЯРМАРКА', 392, 34);
    if (step < 5) {
      ctx.fillStyle = '#dc2626'; ctx.fillRect(392, 82, 46, 4);
    }

    const remaining = Math.max(0, 5 - step);
    const anyaX = 110 + step * 52;
    for (let i = 0; i < 4; i++) {
      const px = anyaX - 30 - i * 24;
      if (px < 10) continue;
      const bob = Math.abs(Math.sin(t * 3 + i)) * 2;
      ctx.fillStyle = ['#1d4ed8', '#7c3aed', '#15803d', '#9a3412'][i % 4];
      ctx.fillRect(px - 6, 76 - bob, 12, 24);
      ctx.fillStyle = '#fde68a'; ctx.fillRect(px - 5, 64 - bob, 10, 12);
      ctx.fillStyle = '#ef4444'; ctx.fillRect(px - 6, 58 - bob, 12, 6);
    }
    ctx.fillStyle = 'rgba(253, 224, 71, 0.22)';
    ctx.beginPath(); ctx.arc(anyaX, 82, 20, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#7f1d1d'; ctx.fillRect(anyaX - 7, 74, 14, 26);
    ctx.fillStyle = '#fde68a'; ctx.fillRect(anyaX - 5, 62, 10, 12);
    ctx.fillStyle = '#78350f'; ctx.fillRect(anyaX - 6, 58, 12, 7);
    ctx.fillStyle = '#fde047'; ctx.font = 'bold 8px monospace'; ctx.fillText('АНЯ', anyaX - 10, 50);

    for (let i = 0; i < remaining; i++) {
      const px = anyaX + 34 + i * 32;
      if (px > 372) continue;
      const bob = Math.abs(Math.sin(t * 3.5 + i * 1.4)) * 2;
      ctx.fillStyle = ['#b91c1c', '#0f766e', '#a16207', '#334155', '#be123c'][i % 5];
      ctx.fillRect(px - 6, 76 - bob, 12, 24);
      ctx.fillStyle = '#fde68a'; ctx.fillRect(px - 5, 64 - bob, 10, 12);
      ctx.fillStyle = '#fde047'; ctx.fillRect(px - 6, 58 - bob, 12, 6);
    }
    rafId = requestAnimationFrame(drawQueue);
  }

  renderStep();
  rafId = requestAnimationFrame(drawQueue);
  return function cleanup() {
    destroyed = true;
    cancelAnimationFrame(rafId);
  };
}
