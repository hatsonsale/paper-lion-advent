// Anya's $1,000,000 Personal 8-bit Monopoly Board Game (Station 10 — 10 декабря)
// 16 bespoke tiles around a 5x5 vintage board + rival "Mr. Deadline" bot + Chance cards!

import { sound } from './audio.js';

const TARGET_PROPERTIES = 5;

const BOARD_TILES = [
  // Top row (0..4)
  {
    id: 0,
    row: 1,
    col: 1,
    type: 'start',
    icon: '🏁',
    name: 'СТАРТ',
    sub: '+$200k круг',
    desc: 'Стартовая клетка! За каждый полный круг — гонорар шеф-редактора +$200 000.',
  },
  {
    id: 1,
    row: 1,
    col: 2,
    type: 'prop',
    color: '#c97a40',
    icon: '☕',
    name: 'Кофейня',
    price: 120000,
    desc: 'Идеальный кофе навсегда — с официальной справкой, что аллергии нет!',
    buyQuip: 'Никита: «Отличное вложение, теперь можно пить кофе в промышленных масштабах!»',
  },
  {
    id: 2,
    row: 1,
    col: 3,
    type: 'chance',
    icon: '❓',
    name: 'Шанс Никиты',
    sub: 'Сюрприз!',
    desc: 'Вытягиваем карточку «Шанс от Никиты»!',
  },
  {
    id: 3,
    row: 1,
    col: 4,
    type: 'prop',
    color: '#d9534f',
    icon: '📚',
    name: 'Книжная лавка',
    price: 220000,
    desc: 'Свой книжный «Бумажный лев» с лестницами до потолка и мягким диваном.',
    buyQuip: 'Бумажный лев: «УРА! Наконец-то у нас есть официальная штаб-квартира!»',
  },
  {
    id: 4,
    row: 1,
    col: 5,
    type: 'prop',
    color: '#e5b24c',
    icon: '🚧',
    name: 'Золотой Забор',
    price: 90000,
    desc: 'Тот самый легендарный 30-сантиметровый забор, отлитый из чистого золота.',
    buyQuip: 'Аня: «Зато теперь через него можно перелезать в люксе хаха!»',
  },

  // Right column (5..7)
  {
    id: 5,
    row: 2,
    col: 5,
    type: 'prop',
    color: '#3b82c4',
    icon: '🏛️',
    name: 'Дворец ’62',
    price: 240000,
    desc: 'Московский Дворец пионеров с белыми куполами и Зимним садом!',
    buyQuip: 'Никита: «Место нашей первой прогулки — теперь официально в твоей империи!»',
  },
  {
    id: 6,
    row: 3,
    col: 5,
    type: 'tax',
    icon: '📝',
    name: 'Налог на штампы',
    sub: '-$80k',
    amount: 80000,
    desc: 'Налог на плохие тексты и «доброго времени суток» в рабочих чатах (-$80 000).',
  },
  {
    id: 7,
    row: 4,
    col: 5,
    type: 'prop',
    color: '#8e44ad',
    icon: '🎬',
    name: 'Кино A24',
    price: 280000,
    desc: 'Камерный кинотеатр «Сноб» без жующих и потных соседей — только шедевры!',
    buyQuip: 'Аня: «Наконец-то зал, где никто не хрустит на тихой сцене!»',
  },

  // Bottom row (8..12, right to left)
  {
    id: 8,
    row: 5,
    col: 5,
    type: 'rest',
    icon: '🌴',
    name: 'Кофе-пауза',
    sub: '+$60k',
    desc: 'Заслуженная передышка! Кэшбэк за безупречный вкус: +$60 000.',
  },
  {
    id: 9,
    row: 5,
    col: 4,
    type: 'prop',
    color: '#2e9e6b',
    icon: '⛰️',
    name: 'Крылатское',
    price: 160000,
    desc: 'Осенние холмы Крылатского — теперь с личным фуникулёром на «оставшиеся 2 метра»!',
    buyQuip: 'Никита: «Окей, с фуникулёром я официально реабилитирован!»',
  },
  {
    id: 10,
    row: 5,
    col: 3,
    type: 'chance',
    icon: '🦁',
    name: 'Шанс Льва',
    sub: 'Карточка!',
    desc: 'Вытягиваем карточку «Шанс от Бумажного льва»!',
  },
  {
    id: 11,
    row: 5,
    col: 2,
    type: 'prop',
    color: '#d94862',
    icon: '🐞',
    name: 'Концерт Хаски',
    price: 150000,
    desc: 'Частный концерт с «Божьей коровкой» на бис под карибский ритм!',
    buyQuip: 'Божья коровка: «♪ Расскажи мне, кто ж я! — Миллионерша!»',
  },
  {
    id: 12,
    row: 5,
    col: 1,
    type: 'prop',
    color: '#1f7a54',
    icon: '🧝‍♀️',
    name: 'Оплот HoMM3',
    price: 260000,
    desc: 'Эльфийский замок для Марты и Льва (с белыми стенами, которые сами моются!).',
    buyQuip: 'Марта и Лев: «Мам, мы там построим крепость из подушек!!»',
  },

  // Left column (13..15, bottom to top)
  {
    id: 13,
    row: 4,
    col: 1,
    type: 'prop',
    color: '#5a7896',
    icon: '🕊️',
    name: 'Сквер Голубя',
    price: 110000,
    desc: 'Уютный сквер с бронзовым памятником голубю в луже («О, это голубь»).',
    buyQuip: 'Аня: «Идеальный арт-объект, чистая пост-ирония!»',
  },
  {
    id: 14,
    row: 3,
    col: 1,
    type: 'prop',
    color: '#b83b5e',
    icon: '🎭',
    name: 'Студия Дефо',
    price: 290000,
    desc: 'Личная артхаус-киностудия с Уиллемом Дефо в главной роли!',
    buyQuip: 'Аня: «О, вот ради этого вообще стоило затевать Монополию!»',
  },
  {
    id: 15,
    row: 2,
    col: 1,
    type: 'tax',
    icon: '⏰',
    name: 'Правки в пт',
    sub: '-$70k',
    amount: 70000,
    desc: 'Штраф за внезапные правки в пятницу вечером (-$70 000).',
  },
];

const CHANCE_CARDS = [
  {
    title: '🗣️ «Ты уже рассказывал!»',
    text: 'Никита снова начал пересказывать историю про фильм A24. Компенсация за терпение: +$140 000!',
    money: 140000,
  },
  {
    title: '☁️ Облако в форме Льва',
    text: 'Ты первой заметила в небе облако-льва! Премия за наблюдательность: +$120 000!',
    money: 120000,
  },
  {
    title: '📈 Пост в @paper_lion залетел!',
    text: 'Разбор редкого французского иллюстратора набрал кучу репостов! Гонорар: +$180 000!',
    money: 180000,
  },
  {
    title: '🍫 Какао на белой стене',
    text: 'Марта и Лев устроили арт-перформанс на стене — срочная покупка волшебной губки: -$50 000.',
    money: -50000,
  },
  {
    title: '✨ Телепорт на СТАРТ!',
    text: 'Эльфийский портал переносит тебя прямо на СТАРТ с премией +$200 000!',
    money: 200000,
    jumpToStart: true,
  },
  {
    title: '☕ Кофейный кэшбэк',
    text: 'Бариста узнал шеф-редактора и вернул сдачу золотыми слитками: +$110 000!',
    money: 110000,
  },
];

function fmtMoney(n) {
  return '$' + Math.round(n).toLocaleString('ru-RU');
}

export function mountMonopolyGame(container, onWin) {
  container.innerHTML = '';

  const shell = document.createElement('div');
  shell.className = 'mono-shell';
  shell.innerHTML = `
    <div class="mono-hud">
      <div class="mono-player-stat anya">
        <span>🧝‍♀️ Аня</span>
        <strong id="mono-anya-money">$1 000 000</strong>
        <span class="mono-count-pill" id="mono-anya-props">Империя: 0 / ${TARGET_PROPERTIES}</span>
      </div>
      <div class="mono-goal-chip">🎯 Цель: купить ${TARGET_PROPERTIES} главных мест мечты!</div>
      <div class="mono-player-stat rival">
        <span>🎩 М-р Дедлайн</span>
        <strong id="mono-rival-money">$850 000</strong>
        <span class="mono-count-pill" id="mono-rival-props">Мест: 0</span>
      </div>
    </div>
    <div class="mono-board" id="mono-board">
      <div class="mono-center">
        <div class="mono-logo-banner">МОНОПОЛИЯ АНИ · $1 000 000</div>
        <div class="mono-dice-row">
          <div class="mono-die" id="mono-die">🎲</div>
          <div class="mono-turn-status" id="mono-status">Твой ход! Бросай кубик и начинай тратить миллион!</div>
        </div>
        <div class="mono-card-box" id="mono-card-box">
          <div class="mono-card-title" id="mono-card-title">🏁 СТАРТ</div>
          <div class="mono-card-desc" id="mono-card-desc">У тебя ровно $1 000 000! Бросай кубик, скупай любимые места и вытягивай карточки «Шанс».</div>
        </div>
        <div class="mono-controls" id="mono-controls">
          <button type="button" class="mono-btn mono-btn-roll" id="mono-btn-roll">🎲 Бросить кубик (Пробел)</button>
          <button type="button" class="mono-btn mono-btn-buy hidden" id="mono-btn-buy">💰 Купить</button>
          <button type="button" class="mono-btn mono-btn-skip hidden" id="mono-btn-skip">Пропустить</button>
        </div>
      </div>
    </div>
  `;
  container.appendChild(shell);

  const boardEl = shell.querySelector('#mono-board');
  const anyaMoneyEl = shell.querySelector('#mono-anya-money');
  const anyaPropsEl = shell.querySelector('#mono-anya-props');
  const rivalMoneyEl = shell.querySelector('#mono-rival-money');
  const rivalPropsEl = shell.querySelector('#mono-rival-props');
  const dieEl = shell.querySelector('#mono-die');
  const statusEl = shell.querySelector('#mono-status');
  const cardTitleEl = shell.querySelector('#mono-card-title');
  const cardDescEl = shell.querySelector('#mono-card-desc');
  const btnRoll = shell.querySelector('#mono-btn-roll');
  const btnBuy = shell.querySelector('#mono-btn-buy');
  const btnSkip = shell.querySelector('#mono-btn-skip');

  const tileEls = new Map();
  const owners = new Map(); // tileId -> 'anya' | 'rival'

  const anya = { pos: 0, money: 1000000 };
  const rival = { pos: 0, money: 850000 };

  let busy = false;
  let waitingDecision = false;
  let finished = false;
  let chanceIdx = 0;
  let timers = [];

  function schedule(fn, ms) {
    const id = setTimeout(fn, ms);
    timers.push(id);
    return id;
  }

  // Render the 16 perimeter tiles into the 5x5 grid
  for (const t of BOARD_TILES) {
    const el = document.createElement('div');
    el.className = `mono-tile mono-type-${t.type}`;
    el.style.gridRow = String(t.row);
    el.style.gridColumn = String(t.col);
    el.innerHTML = `
      ${t.color ? `<div class="mono-tile-bar" style="background:${t.color}"></div>` : ''}
      <div class="mono-tile-icon">${t.icon}</div>
      <div class="mono-tile-name">${t.name}</div>
      <div class="mono-tile-price">${t.price ? '$' + Math.round(t.price / 1000) + 'k' : t.sub || ''}</div>
      <div class="mono-tile-owner" id="mono-own-${t.id}"></div>
      <div class="mono-tile-tokens" id="mono-tok-${t.id}"></div>
    `;
    boardEl.appendChild(el);
    tileEls.set(t.id, el);
  }

  function countOwned(who) {
    let c = 0;
    for (const v of owners.values()) if (v === who) c++;
    return c;
  }

  function renderBoardState() {
    anyaMoneyEl.textContent = fmtMoney(anya.money);
    rivalMoneyEl.textContent = fmtMoney(rival.money);
    const anyaCount = countOwned('anya');
    const rivalCount = countOwned('rival');
    anyaPropsEl.textContent = `Империя: ${anyaCount} / ${TARGET_PROPERTIES}`;
    rivalPropsEl.textContent = `Мест: ${rivalCount}`;

    for (const t of BOARD_TILES) {
      const el = tileEls.get(t.id);
      const ownEl = el.querySelector(`#mono-own-${t.id}`);
      const tokEl = el.querySelector(`#mono-tok-${t.id}`);
      const owner = owners.get(t.id);

      el.classList.toggle('owned-anya', owner === 'anya');
      el.classList.toggle('owned-rival', owner === 'rival');
      el.classList.toggle('active-anya', anya.pos === t.id);

      ownEl.textContent = owner === 'anya' ? '★ АНЯ' : owner === 'rival' ? '🎩 ЛОРД' : '';

      tokEl.innerHTML = '';
      if (anya.pos === t.id) {
        const sp = document.createElement('span');
        sp.className = 'mono-token token-anya';
        sp.textContent = '🧝‍♀️';
        tokEl.appendChild(sp);
      }
      if (rival.pos === t.id) {
        const sp = document.createElement('span');
        sp.className = 'mono-token token-rival';
        sp.textContent = '🎩';
        tokEl.appendChild(sp);
      }
    }
  }

  function setCard(title, desc) {
    cardTitleEl.textContent = title;
    cardDescEl.textContent = desc;
  }

  function showRollButton() {
    waitingDecision = false;
    btnRoll.classList.remove('hidden');
    btnRoll.disabled = false;
    btnBuy.classList.add('hidden');
    btnSkip.classList.add('hidden');
  }

  function checkAnyaWin() {
    if (countOwned('anya') >= TARGET_PROPERTIES) {
      finished = true;
      busy = true;
      btnRoll.classList.add('hidden');
      btnBuy.classList.add('hidden');
      btnSkip.classList.add('hidden');
      sound.playStarUnlocked();

      const ownedNames = BOARD_TILES.filter((t) => owners.get(t.id) === 'anya')
        .map((t) => `${t.icon} ${t.name}`)
        .join(' · ');

      statusEl.textContent = '🏆 ПОБЕДА! Империя Мечты Ани собрана!';
      setCard(
        '👑 ЧЕК МИЛЛИОНЕРШИ · ИМПЕРИЯ СОБРАНА!',
        `Твои активы: ${ownedNames}. Остаток на счёте: ${fmtMoney(anya.money)} (на кофе и редкие книжки!). Мистер Дедлайн в шоке!`
      );
      if (onWin) onWin();
      return true;
    }
    return false;
  }

  function animateSteps(actor, steps, onDone) {
    let left = steps;
    function stepOnce() {
      if (left <= 0) {
        onDone();
        return;
      }
      left--;
      actor.pos = (actor.pos + 1) % BOARD_TILES.length;
      if (actor.pos === 0) {
        actor.money += 200000;
        if (actor === anya) {
          sound.playStarUnlocked();
          statusEl.textContent = '🏁 Прошла СТАРТ! Гонорар шеф-редактора +$200 000!';
        }
      } else {
        sound.playChime();
      }
      renderBoardState();
      schedule(stepOnce, 165);
    }
    stepOnce();
  }

  function rollDiceAnim(onLanded) {
    const faces = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];
    let ticks = 0;
    const iv = setInterval(() => {
      ticks++;
      dieEl.textContent = faces[Math.floor(Math.random() * 6)];
      if (ticks >= 8) {
        clearInterval(iv);
        const val = 1 + Math.floor(Math.random() * 6);
        dieEl.textContent = `${faces[val - 1]} ${val}`;
        onLanded(val);
      }
    }, 55);
    timers.push(iv);
  }

  function startRivalTurn() {
    if (finished) return;
    busy = true;
    btnRoll.disabled = true;
    btnBuy.classList.add('hidden');
    btnSkip.classList.add('hidden');
    statusEl.textContent = '🎩 Ходит Мистер Дедлайн…';

    schedule(() => {
      rollDiceAnim((val) => {
        statusEl.textContent = `🎩 Мистер Дедлайн выбросил ${val}!`;
        animateSteps(rival, val, () => {
          const tile = BOARD_TILES[rival.pos];
          const owner = owners.get(tile.id);

          if (tile.type === 'prop') {
            if (!owner && rival.money >= tile.price) {
              rival.money -= tile.price;
              owners.set(tile.id, 'rival');
              setCard(
                `🎩 Мистер Дедлайн занял «${tile.name}»!`,
                `Он пытается превратить это место в скучный офис! Встань на эту клетку, чтобы выкупить её у него.`
              );
            } else if (owner === 'anya') {
              const rent = Math.round(tile.price * 0.35);
              rival.money = Math.max(0, rival.money - rent);
              anya.money += rent;
              sound.playStarUnlocked();
              setCard(
                `💸 Аренда с Мистера Дедлайна!`,
                `Он попал на твой объект «${tile.name}» и заплатил тебе +${fmtMoney(rent)}!`
              );
            }
          } else if (tile.type === 'tax') {
            rival.money = Math.max(0, rival.money - tile.amount);
            setCard(`🎩 Дедлайн попал на штраф!`, `Мистер Дедлайн сам заплатил ${fmtMoney(tile.amount)}!`);
          }

          renderBoardState();
          schedule(() => {
            busy = false;
            statusEl.textContent = '🧝‍♀️ Твой ход! Бросай кубик!';
            showRollButton();
          }, 550);
        });
      });
    }, 360);
  }

  function handleAnyaLanding() {
    const tile = BOARD_TILES[anya.pos];
    const owner = owners.get(tile.id);

    if (tile.type === 'start') {
      setCard('🏁 СТАРТ · +$200 000', tile.desc);
      schedule(startRivalTurn, 750);
      return;
    }

    if (tile.type === 'rest') {
      anya.money += 60000;
      sound.playStarUnlocked();
      renderBoardState();
      setCard('🌴 Кофе-пауза · +$60 000!', tile.desc);
      schedule(startRivalTurn, 850);
      return;
    }

    if (tile.type === 'tax') {
      anya.money = Math.max(0, anya.money - tile.amount);
      sound.playWrong();
      renderBoardState();
      setCard(`${tile.icon} ${tile.name}`, tile.desc);
      schedule(startRivalTurn, 950);
      return;
    }

    if (tile.type === 'chance') {
      const card = CHANCE_CARDS[chanceIdx % CHANCE_CARDS.length];
      chanceIdx++;
      anya.money = Math.max(0, anya.money + card.money);
      if (card.money >= 0) sound.playStarUnlocked();
      else sound.playWrong();
      if (card.jumpToStart) anya.pos = 0;
      renderBoardState();
      setCard(card.title, card.text);
      schedule(startRivalTurn, 1200);
      return;
    }

    // Property tile!
    if (owner === 'anya') {
      anya.money += 40000;
      sound.playChime();
      renderBoardState();
      setCard(
        `★ Твой объект: ${tile.icon} ${tile.name}`,
        `Здесь всё процветает! Прибыль за визит хозяйки: +$40 000.`
      );
      schedule(startRivalTurn, 850);
      return;
    }

    const buyoutPrice = owner === 'rival' ? Math.round(tile.price * 1.15) : tile.price;
    const canAfford = anya.money >= buyoutPrice;

    setCard(
      `${tile.icon} ${tile.name} · ${fmtMoney(buyoutPrice)}`,
      owner === 'rival'
        ? `Эту клетку занял Мистер Дедлайн! Можешь выкупить её и прогнать его за ${fmtMoney(buyoutPrice)}. ${tile.desc}`
        : tile.desc
    );

    waitingDecision = true;
    busy = false;
    btnRoll.classList.add('hidden');
    btnBuy.classList.remove('hidden');
    btnSkip.classList.remove('hidden');
    btnBuy.disabled = !canAfford;
    btnBuy.textContent = canAfford
      ? owner === 'rival'
        ? `💰 Выкупить у Лорда (${fmtMoney(buyoutPrice)})`
        : `💰 Купить (${fmtMoney(buyoutPrice)})`
      : `Не хватает (${fmtMoney(buyoutPrice)})`;
    statusEl.textContent = canAfford
      ? 'Решай: забираем это место в Империю Мечты?'
      : 'Денег чуть не хватает — жми «Пропустить», круг через СТАРТ даст +$200 000!';
  }

  function triggerAnyaRoll() {
    if (busy || waitingDecision || finished) return;
    busy = true;
    btnRoll.disabled = true;
    statusEl.textContent = '🎲 Кубик крутится…';
    sound.playChime();

    rollDiceAnim((val) => {
      statusEl.textContent = `🧝‍♀️ Выпало ${val}! Идём вперёд…`;
      animateSteps(anya, val, () => handleAnyaLanding());
    });
  }

  btnRoll.addEventListener('click', triggerAnyaRoll);

  btnBuy.addEventListener('click', () => {
    if (!waitingDecision || finished) return;
    const tile = BOARD_TILES[anya.pos];
    const owner = owners.get(tile.id);
    const price = owner === 'rival' ? Math.round(tile.price * 1.15) : tile.price;
    if (anya.money < price) return;

    anya.money -= price;
    if (owner === 'rival') rival.money += Math.round(price * 0.5);
    owners.set(tile.id, 'anya');
    waitingDecision = false;
    sound.playStarUnlocked();
    renderBoardState();
    setCard(`★ КУПЛЕНО: ${tile.icon} ${tile.name}!`, tile.buyQuip);

    if (checkAnyaWin()) return;
    schedule(startRivalTurn, 950);
  });

  btnSkip.addEventListener('click', () => {
    if (!waitingDecision || finished) return;
    waitingDecision = false;
    sound.playChime();
    startRivalTurn();
  });

  function onKeyDown(e) {
    if (e.code === 'Space' && !busy && !waitingDecision && !finished) {
      e.preventDefault();
      triggerAnyaRoll();
    }
  }
  window.addEventListener('keydown', onKeyDown);

  renderBoardState();

  return () => {
    for (const id of timers) {
      clearTimeout(id);
      clearInterval(id);
    }
    window.removeEventListener('keydown', onKeyDown);
  };
}
