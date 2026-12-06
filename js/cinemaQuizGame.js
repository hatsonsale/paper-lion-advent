// "Кинотеатр «Сноб»":
// 1. Snack bar (popcorn + drink) -> 2. Pick a seat in the hall (forced next to the sweaty guy!) -> 3. 7-round 8-bit film quiz!

import { sound } from './audio.js';

const POPCORN_CHOICES = [
  { id: 'caramel', label: '🍿 Карамельный (золотая классика)', note: 'Карамельный попкорн' },
  { id: 'cheese', label: '🧀 Сырный (чтобы хрустеть на весь зал)', note: 'Сырный попкорн' },
  { id: 'salt', label: '🧂 Солёный (выбор пуриста)', note: 'Солёный попкорн' },
  { id: 'none', label: '🧐 Без попкорна, я же сноб (но потом буду таскать у соседа)', note: 'гордое ничего' },
];

const DRINK_CHOICES = [
  { id: 'coffee', label: '☕ Кофе (аллергии же нет!)', note: 'кофе' },
  { id: 'cola', label: '🥤 Кола со льдом', note: 'кола со льдом' },
  { id: 'water', label: '💧 Вода без газа за 450₽ (элитная)', note: 'элитная вода за 450₽' },
  { id: 'sparkling', label: '🥂 Тайное игристое в бумажном стаканчике', note: 'тайное игристое' },
];

// 3 rows x 5 seats hall. Only seats adjacent to the sweaty guy (row 1, col 2) are free!
const HALL_SEATS = [
  [
    { type: 'taken', icon: '👤', msg: 'Тут уже сидит кинокритик с блокнотом и недовольным лицом.' },
    { type: 'taken', icon: '💑', msg: 'Тут парочка начала целоваться ещё на рекламе банка.' },
    { type: 'taken', icon: '📱', msg: 'Тут парень с максимальной яркостью экрана сидит в Telegram.' },
    { type: 'taken', icon: '👤', msg: 'Занято! На кресле лежит гигантский пуховик.' },
    { type: 'taken', icon: '🍿', msg: 'Тут уже кто-то доел ведро попкорна до начала фильма.' },
  ],
  [
    { type: 'taken', icon: '👤', msg: 'Занято!' },
    { type: 'free', icon: '💺', msg: 'Свободное кресло… прямо слева от подозрительно пахнущего мужика!' },
    { type: 'sweaty', icon: '🥵💨', msg: 'Это кресло занято мужиком, от которого мощно пахнет потом. Зато рядом свободно!' },
    { type: 'free', icon: '💺', msg: 'Свободное кресло… прямо справа от подозрительно пахнущего мужика!' },
    { type: 'taken', icon: '👤', msg: 'Занято!' },
  ],
  [
    { type: 'taken', icon: '👤', msg: 'Занято — и вообще, тут плохо видно экран.' },
    { type: 'taken', icon: '👤', msg: 'Тут сидит человек, который комментирует каждую сцену.' },
    { type: 'taken', icon: '👤', msg: 'Занято!' },
    { type: 'taken', icon: '👤', msg: 'Занято!' },
    { type: 'taken', icon: '👤', msg: 'Занято!' },
  ],
];

const ROUNDS = [
  {
    id: 'maniac',
    image: 'assets/cinema-maniac-8bit.png',
    fullImage: 'assets/cinema-maniac-full.jpg',
    criticHint: '«Ретро-футуризм, таблетки A-B-C, Эмма Стоун и травмы прошлого в одном флаконе.»',
    options: [
      { label: '«Маньяк» (Maniac)', correct: true, reply: 'В точку! Тот самый сериал, с которого когда-то начались наши киношные разговоры и твой легендарный шарж!' },
      { label: '«Разделение» (Severance)', correct: false, reply: 'Очень снобский вариант, но тут вместо офисных цифр — таблетки A-B-C!' },
      { label: '«Чёрное зеркало»', correct: false, reply: 'Близко по безумию, но в этом кадре слишком тёплая эстетика 80-х.' },
      { label: '«Больница Никербокер»', correct: false, reply: 'Там не было Эммы Стоун и ретро-компьютеров! Пробуй ещё.' },
    ],
  },
  {
    id: 'batman',
    image: 'assets/cinema-batman-8bit.png',
    fullImage: 'assets/cinema-batman-full.jpg',
    criticHint: '«Дождь, готический нуар, абсолютный мрак и человек, который отказывается ходить к психотерапевту.»',
    options: [
      { label: '«Ворон» (The Crow)', correct: false, reply: 'Готики хватает, но прожектор в небе явно зовёт другого парня в плаще!' },
      { label: '«Бэтмен» (The Batman)', correct: true, reply: 'Бинго! Something in the way… Идеальный нуарный мрак Готэма.' },
      { label: '«Город грехов»', correct: false, reply: 'Стильно, но тут главный герой носит ушки!' },
      { label: '«Хранители»', correct: false, reply: 'Почти, но летучая мышь в небе выдаёт всё с потрохами.' },
    ],
  },
  {
    id: 'twilight',
    image: 'assets/cinema-twilight-8bit.png',
    fullImage: 'assets/cinema-twilight-full.jpg',
    criticHint: '«Максимальный сине-зелёный цветокор, туманный лес Форкса и величайший guilty pleasure всех снобов.»',
    options: [
      { label: '«Твин Пикс»', correct: false, reply: 'Ёлки и туман на месте, но тут вместо агента Купера — бледный юноша, который светится на солнце!' },
      { label: '«Выживший»', correct: false, reply: 'Слишком сурово и маловато подростковой драмы под синим фильтром.' },
      { label: '«Сумерки» (Twilight)', correct: true, reply: 'ХА-ХА, ДА! Hoa-hoa-hoa season! Признайся, пересматривать это с серьёзным лицом — отдельный вид искусства.' },
      { label: '«Ведьма из Блэр»', correct: false, reply: 'Здесь лес куда романтичнее (и сильно более синий).' },
    ],
  },
  {
    id: 'backrooms',
    image: 'assets/cinema-backrooms-8bit.png',
    fullImage: 'assets/cinema-backrooms-full.jpg',
    criticHint: '«Бесконечные влажные жёлтые коридоры, гудящие офисные лампы и ощущение, что ты выпал из реальности.»',
    options: [
      { label: '«Сияние» Кубрика', correct: false, reply: 'Почти такой же неуютный отель, но здесь даже ковра с шестиугольниками нет — сплошной лиминальный жёлтый!' },
      { label: '«Backrooms» (Закулисье)', correct: true, reply: 'Точно! Классика лиминальных пространств — выглядит примерно как офис в 22:00 в пятницу.' },
      { label: '«Офис» (спецвыпуск)', correct: false, reply: 'Если бы Майкл Скотт провалился сквозь текстуры пола — возможно!' },
      { label: '«Куб»', correct: false, reply: 'Там комнаты менялись, а тут бесконечный жёлтый опенспейс.' },
    ],
  },
  {
    id: 'dropout',
    image: 'assets/cinema-dropout-8bit.png',
    fullImage: 'assets/cinema-dropout-full.jpg',
    criticHint: '«Документалка A24 на 2 часа 54 минуты от Нэйтана Филдера: немигающий взгляд голубых глаз, стекло и история Элизабет Холмс.»',
    options: [
      { label: '«Выбывшая» (The Dropout)', correct: false, reply: 'Героиня та же, но тут не сериал с Амандой Сайфред — а 3-часовой док A24 2026 года от Нэйтана Филдера!' },
      { label: '«Репетиция» (The Rehearsal)', correct: false, reply: 'Режиссёр тот же (Нэйтан Филдер!), но здесь главный объект исследования — Элизабет Холмс!' },
      { label: '«Увидеть всё» (You Can See Everything)', correct: true, reply: 'В ЯБЛОЧКО! A24 + Нэйтан Филдер + почти три часа немигающего взгляда Элизабет Холмс — абсолютный триумф киноснобизма!' },
      { label: '«Изобретая Анну»', correct: false, reply: 'Похожая энергия аферы, но здесь масштаб A24 и другая легендарная героиня.' },
    ],
  },
  {
    id: 'odyssey',
    image: 'assets/cinema-odyssey-8bit.png',
    fullImage: 'assets/cinema-odyssey-full.jpg',
    criticHint: '«Античный корабль, штормовое море, практические эффекты без графики и оглушительный звук IMAX.»',
    options: [
      { label: '«Пираты Карибского моря»', correct: false, reply: 'Тут слишком серьёзный эпик и ноль Джека Воробья — это же сам Нолан!' },
      { label: '«Одиссея» Кристофера Нолана', correct: true, reply: 'ДА! Античность, волны, пафос и 100% уверенность, что Нолан реально построил настоящий греческий корабль ради одного кадра.' },
      { label: '«Троя»', correct: false, reply: 'Это скорее приквел! Тут герой уже плывёт домой.' },
      { label: '«Интерстеллар 2: Море»', correct: false, reply: 'Волна-гора похожа, но вместо космолёта — деревянная трирема!' },
    ],
  },
  {
    id: 'lighthouse',
    image: 'assets/cinema-lighthouse-8bit.png',
    fullImage: 'assets/cinema-lighthouse-full.jpg',
    criticHint: '«Бонусный кадр со спецгостем с нашей карты: чёрно-белый шторм, маяк, чайка и легендарное лицо, которое ты хочешь себе.»',
    options: [
      { label: '«Остров проклятых»', correct: false, reply: 'Маяк есть, безумие есть, но где же Уиллем Дефо и проклятая чайка?!' },
      { label: '«Носферату»', correct: false, reply: 'Режиссёр тот же (Роберт Эггерс!), и Дефо там тоже был — но тут именно штормовой маяк!' },
      { label: '«Маяк» (The Lighthouse)', correct: true, reply: '10 ИЗ 10! Привет нашему монументу Уиллему Дефо на карте! Ты официально главный киносноб декабря.' },
      { label: '«Старик и море»', correct: false, reply: 'Хемингуэй бы слегка удивился тому, что творилось на этом острове.' },
    ],
  },
];

const HALL_AMBIENT_CHATTER = [
  '🍿 *хрум-хрум-хрум* — кто-то в ряду сзади яростно чавкает попкорном…',
  '📱 *шёпот из зала:* «Эй, убавь яркость на телефоне, слепит же!»',
  '🥵💨 *сосед слева тяжело вздыхает и поправляет пуховик…*',
  '🗣️ *сзади:* «О, я знаю этого актёра! Ну, он ещё в том фильме играл…»',
  '🥤 *ПШШШ!* — кто-то открыл банку газировки ровно в самый тихий момент.',
  '🦁 *Бумажный лев (шёпотом):* «Ань, ты видела этот свет в кадре? Чистый сноб-восторг!»',
  '💬 *Никита (шёпотом):* «Дай пару штучек попкорна… обещаю не хрустеть!»',
  '👟 *тук-тук* — кто-то сзади случайно задел твоё кресло ногой и замер.',
];

export function mountCinemaQuizGame(container, onWin, onOpenLightbox, opts = {}) {
  container.innerHTML = '';

  const shell = document.createElement('div');
  shell.className = 'cinema-console';
  container.appendChild(shell);

  let chosenPopcorn = null;
  let chosenDrink = null;
  let idx = 0;

  // Stage 1: Popcorn bar
  function renderPopcornStage() {
    shell.innerHTML = `
      <div class="cinema-top">
        <span>🍿 КИНОБАР · ШАГ 1 / 3</span>
        <span>Заходим в кинотеатр</span>
      </div>
      <div class="cinema-stage-title">Сначала в кинобар! Какой попкорн берём на сеанс?</div>
      <div class="cinema-options" id="snack-opts"></div>
    `;
    const opts = shell.querySelector('#snack-opts');
    POPCORN_CHOICES.forEach((p) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      btn.textContent = p.label;
      btn.addEventListener('click', () => {
        chosenPopcorn = p;
        sound.playChime();
        renderDrinkStage();
      });
      opts.appendChild(btn);
    });
  }

  // Stage 2: Drink bar
  function renderDrinkStage() {
    shell.innerHTML = `
      <div class="cinema-top">
        <span>🥤 КИНОБАР · ШАГ 2 / 3</span>
        <span>В руках: ${chosenPopcorn.note}</span>
      </div>
      <div class="cinema-stage-title">Отлично! А что возьмём попить?</div>
      <div class="cinema-options" id="drink-opts"></div>
    `;
    const opts = shell.querySelector('#drink-opts');
    DRINK_CHOICES.forEach((d) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      btn.textContent = d.label;
      btn.addEventListener('click', () => {
        chosenDrink = d;
        sound.playChime();
        renderSeatStage();
      });
      opts.appendChild(btn);
    });
  }

  // Stage 3: Pick a seat in the cinema hall (only seats next to the sweaty guy are free!)
  function renderSeatStage() {
    shell.innerHTML = `
      <div class="cinema-top">
        <span>💺 ЗАЛ КИНОТЕАТРА · ШАГ 3 / 3</span>
        <span>${chosenPopcorn.note} + ${chosenDrink.note}</span>
      </div>
      <div class="cinema-stage-title">Выбери свободное место в зале (зелёные кресла — свободны):</div>
      <div class="cinema-screen-bar">Э К Р А Н</div>
      <div class="cinema-hall" id="cinema-hall"></div>
      <div class="cinema-feedback" id="seat-feedback">Почти аншлаг! Посмотрим, где остались места…</div>
      <div class="cinema-footer">
        <button type="button" class="btn-primary hidden" id="btn-start-screening">🎬 Свет гаснет — смотреть кадры!</button>
      </div>
    `;

    const hallEl = shell.querySelector('#cinema-hall');
    const fbEl = shell.querySelector('#seat-feedback');
    const startBtn = shell.querySelector('#btn-start-screening');
    let seated = false;

    HALL_SEATS.forEach((row) => {
      const rowEl = document.createElement('div');
      rowEl.className = 'cinema-row';
      row.forEach((seat) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `cinema-seat seat-${seat.type}`;
        btn.textContent = seat.icon;
        btn.title = seat.type === 'sweaty' ? 'Мужик, от которого пахнет потом' : seat.type === 'free' ? 'Свободное кресло' : 'Занято';
        btn.addEventListener('click', () => {
          if (seated) return;
          if (seat.type === 'free') {
            seated = true;
            btn.classList.add('seat-anya');
            btn.textContent = '🎅';
            sound.playChime();
            fbEl.textContent = `Ты садишься с ${chosenPopcorn.note} и ${chosenDrink.note}… и в ту же секунду ощущаешь мощнейший аромат пота от соседа. Классический поход в кино! Зато свет уже гаснет — пора угадывать фильмы!`;
            startBtn.classList.remove('hidden');
          } else if (seat.type === 'sweaty') {
            sound.playWrong();
            fbEl.textContent = '🥵💨 Прямо на колени к мужику, от которого пахнет потом, садиться не надо — вон кресло сбоку от него свободно!';
          } else {
            sound.playWrong();
            fbEl.textContent = seat.msg;
          }
        });
        rowEl.appendChild(btn);
      });
      hallEl.appendChild(rowEl);
    });

    startBtn.addEventListener('click', () => {
      sound.playChime();
      renderQuizShell();
    });
  }

  // Stage 4: 7-round 8-bit cinema frame quiz — FIRST-PERSON POV from Anya's seat!
  let chatterTimer = null;

  function renderQuizShell() {
    shell.innerHTML = `
      <div class="cinema-top">
        <span>🎬 ВИД ИЗ КРЕСЛА АНИ · ЗАЛ №1</span>
        <span id="cinema-progress">Кадр 1 / ${ROUNDS.length}</span>
      </div>
      <div class="cinema-pov-stage">
        <div class="cinema-curtain-l"></div>
        <div class="cinema-frame-wrap">
          <img id="cinema-img" class="cinema-img" src="" alt="8-битный кадр" title="Нажми, чтобы рассмотреть крупнее" />
          <span class="cinema-zoom-hint">🔍 Увеличить</span>
        </div>
        <div class="cinema-curtain-r"></div>
        <div class="cinema-pov-chatter" id="cinema-chatter">🍿 *хрум-хрум* — свет погас, в зале кто-то уже чавкает…</div>
        <div class="cinema-foreground-row" aria-hidden="true">
          <span class="fg-seat fg-sweaty" title="Тот самый сосед слева">🥵💨</span>
          <span class="fg-seat">👤</span>
          <span class="fg-seat fg-phone">👤<i class="fg-phone-glow"></i></span>
          <span class="fg-seat">👤</span>
          <span class="fg-seat">👤</span>
        </div>
      </div>
      <div class="cinema-hint" id="cinema-hint"></div>
      <div class="cinema-options" id="cinema-options"></div>
      <div class="cinema-feedback hidden" id="cinema-feedback"></div>
      <div class="cinema-footer">
        <button type="button" class="btn-pixel hidden" id="cinema-next">Следующий кадр ▸</button>
      </div>
    `;

    const progressEl = shell.querySelector('#cinema-progress');
    const imgEl = shell.querySelector('#cinema-img');
    const hintEl = shell.querySelector('#cinema-hint');
    const chatterEl = shell.querySelector('#cinema-chatter');
    const optionsEl = shell.querySelector('#cinema-options');
    const feedbackEl = shell.querySelector('#cinema-feedback');
    const nextBtn = shell.querySelector('#cinema-next');

    let chatterIdx = 0;
    function cycleChatter() {
      chatterEl.textContent = HALL_AMBIENT_CHATTER[chatterIdx % HALL_AMBIENT_CHATTER.length];
      chatterIdx++;
    }
    cycleChatter();
    if (chatterTimer) clearInterval(chatterTimer);
    chatterTimer = window.setInterval(cycleChatter, 4200);

    function renderRound() {
      const r = ROUNDS[idx];
      progressEl.textContent = `Кадр ${idx + 1} / ${ROUNDS.length}`;
      imgEl.src = r.image;
      hintEl.textContent = r.criticHint;
      cycleChatter();
      feedbackEl.classList.add('hidden');
      feedbackEl.textContent = '';
      nextBtn.classList.add('hidden');
      optionsEl.innerHTML = '';

      r.options.forEach((opt) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-btn';
        btn.textContent = opt.label;
        btn.addEventListener('click', () => {
          feedbackEl.textContent = opt.reply;
          feedbackEl.classList.remove('hidden');
          if (opt.correct) {
            btn.classList.add('correct');
            sound.playChime();
            optionsEl.querySelectorAll('.choice-btn').forEach((b) => (b.disabled = true));
            if (idx + 1 < ROUNDS.length) {
              nextBtn.textContent = 'Следующий кадр ▸';
              nextBtn.classList.remove('hidden');
            } else {
              sound.playStarUnlocked();
              onWin();
            }
          } else {
            btn.classList.add('wrong');
            sound.playWrong();
          }
        });
        optionsEl.appendChild(btn);
      });
    }

    imgEl.addEventListener('click', () => {
      const r = ROUNDS[idx];
      if (onOpenLightbox) {
        onOpenLightbox(r.fullImage, `Кинотеатр «Сноб» · Кадр ${idx + 1}`, r.criticHint);
      }
    });

    nextBtn.addEventListener('click', () => {
      idx++;
      renderRound();
    });

    renderRound();
  }

  if (opts.skipPreShow) {
    renderQuizShell();
  } else {
    renderPopcornStage();
  }
  return () => {
    if (chatterTimer) {
      clearInterval(chatterTimer);
      chatterTimer = null;
    }
  };
}
