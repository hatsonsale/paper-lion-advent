// Fullscreen 3-layer "Гардеробный Маджонг" (36 tiles = 18 pairs) for Day 4 (4 декабря)
// Guaranteed solvable 3-tier pyramid with kind, ironic fashion quips + Hint & Shuffle buttons!

import { sound } from './audio.js';

const FASHION_ITEMS = [
  { id: 'coat', icon: '🧥', name: 'Пальто', quip: 'Это вообще-то база! В такую пургу без идеального пальто нельзя — берём!' },
  { id: 'scarf', icon: '🧣', name: 'Шарф', quip: 'Узорчатый шарф — это не трата, это инвестиция в зимнее настроение!' },
  { id: 'sweater', icon: '🧶', name: 'Кашемир', quip: 'Мягкий, тёплый и идеально сидит. Самоограничения официально отменяются!' },
  { id: 'boots', icon: '👢', name: 'Сапоги', quip: 'По сегодняшним сугробам тоже нужно ходить красиво. Одобрено единогласно!' },
  { id: 'bag', icon: '👜', name: 'Сумка', quip: 'Винтажная сумка, куда влезет и книжка, и всё важное. Точно надо брать!' },
  { id: 'glasses', icon: '🕶️', name: 'Очки', quip: 'Даже зимой в метель почётный сноб должен быть при стиле. Забираем!' },
  { id: 'hat', icon: '👒', name: 'Берет', quip: 'Ну посмотри, как мило! Разве можно себе в таком отказать в декабре?' },
  { id: 'ring', icon: '💍', name: 'Кольцо', quip: 'Маленькая радость, которая делает весь день теплее. Берём без раздумий!' },
  { id: 'dress', icon: '👗', name: 'Платье', quip: '«Некуда надеть» — это миф. Повод всегда найдётся, особенно под Новый год!' },
  { id: 'gloves', icon: '🧤', name: 'Варежки', quip: 'Чтобы руки не мёрзли, пока держишь стаканчик кофе в декабре!' },
  { id: 'heels', icon: '👠', name: 'Туфли', quip: 'На случай внезапной премьеры или красивого вечера — обязательны!' },
  { id: 'perfume', icon: '🧴', name: 'Парфюм', quip: 'Нишевый аромат, который понимают только избранные снобы. Берём!' },
  { id: 'ribbon', icon: '🎀', name: 'Платок', quip: 'Шёлковый акцент решает весь образ — идеальная находка!' },
  { id: 'watch', icon: '⌚', name: 'Часы', quip: 'Винтажные часы, чтобы стильно не смотреть на дедлайны!' },
  { id: 'umbrella', icon: '☂️', name: 'Зонт', quip: 'Красивый зонт на случай, если завтра вместо пурги пойдёт дождь.' },
  { id: 'socks', icon: '🧦', name: 'Носки', quip: 'Шерстяные и уютные — главный секрет выживания в декабре!' },
  { id: 'gem', icon: '💎', name: 'Брошь', quip: 'Винтажная брошь на лацкан пальто — чистейший шик!' },
  { id: 'lipstick', icon: '💄', name: 'Помада', quip: 'Идеальный оттенок, который мгновенно поднимает настроение!' },
];

// 3-layer Mahjong Pyramid: 24 (z=0) + 8 (z=1) + 4 (z=2) = 36 tiles (18 pairs!)
const LAYOUT_SLOTS = [];
let slotId = 0;
// Layer 0: 6 cols (0..5) x 4 rows (0..3) = 24 tiles
for (let r = 0; r < 4; r++) {
  for (let c = 0; c < 6; c++) {
    LAYOUT_SLOTS.push({ id: slotId++, col: c, row: r, z: 0 });
  }
}
// Layer 1: 4 cols (1..4) x 2 rows (1..2) = 8 tiles
for (let r = 1; r <= 2; r++) {
  for (let c = 1; c <= 4; c++) {
    LAYOUT_SLOTS.push({ id: slotId++, col: c, row: r, z: 1 });
  }
}
// Layer 2: 2 cols (2..3) x 2 rows (1..2) = 4 tiles
for (let r = 1; r <= 2; r++) {
  for (let c = 2; c <= 3; c++) {
    LAYOUT_SLOTS.push({ id: slotId++, col: c, row: r, z: 2 });
  }
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function mountMahjongGame(container, onWin) {
  container.innerHTML = '';

  const shell = document.createElement('div');
  shell.className = 'mj-console mj-fullscreen-console';
  shell.innerHTML = `
    <div class="mj-top">
      <span>🧣 ГАРДЕРОБНЫЙ МАДЖОНГ · 3 СЛОЯ</span>
      <div class="mj-top-right">
        <span id="mj-counter">Пары: 0 / ${FASHION_ITEMS.length}</span>
        <button type="button" class="mj-shuffle-btn" id="mj-hint" title="Подсветить одну свободную пару">💡 Подсказка</button>
        <button type="button" class="mj-shuffle-btn" id="mj-shuffle" title="Перемешать оставшиеся плитки">🔀 Перемешать</button>
      </div>
    </div>
    <div class="mj-board-wrap">
      <div class="mj-board mj-board-large" id="mj-board"></div>
    </div>
    <div class="mj-quip" id="mj-quip">Находи пары свободных плиток (подсвечены ярко — те, что не прижаты сверху и с обоих боков).</div>
  `;
  container.appendChild(shell);

  const boardEl = shell.querySelector('#mj-board');
  const counterEl = shell.querySelector('#mj-counter');
  const quipEl = shell.querySelector('#mj-quip');
  const shuffleBtn = shell.querySelector('#mj-shuffle');
  const hintBtn = shell.querySelector('#mj-hint');

  let tiles = [];
  let selectedId = null;
  let hintIds = new Set();
  let matchedPairs = 0;

  function isFreeInSet(tile, activeTiles) {
    // 1. Blocked from above by any tile on a higher z layer at the exact same (col, row)?
    for (const other of activeTiles) {
      if (other.z > tile.z && other.col === tile.col && other.row === tile.row) {
        return false;
      }
    }
    // 2. Blocked on BOTH left and right on the same layer & row?
    let hasLeft = false;
    let hasRight = false;
    for (const other of activeTiles) {
      if (other.id === tile.id || other.z !== tile.z || other.row !== tile.row) continue;
      if (other.col === tile.col - 1) hasLeft = true;
      if (other.col === tile.col + 1) hasRight = true;
    }
    return !(hasLeft && hasRight);
  }

  function findAvailableMove() {
    const active = tiles.filter((t) => !t.removed);
    const free = active.filter((t) => isFreeInSet(t, active));
    for (let i = 0; i < free.length; i++) {
      for (let j = i + 1; j < free.length; j++) {
        if (free[i].pair.id === free[j].pair.id) {
          return [free[i].id, free[j].id];
        }
      }
    }
    return null;
  }

  function buildSolvableBoard() {
    const remainingSlots = LAYOUT_SLOTS.map((s) => ({ ...s }));
    const pairTypes = shuffle(FASHION_ITEMS);
    const assigned = new Map();

    for (const pair of pairTypes) {
      const freeSlots = remainingSlots.filter((s) => isFreeInSet(s, remainingSlots));
      const picked = shuffle(freeSlots).slice(0, 2);
      if (picked.length < 2) {
        return buildSolvableBoard();
      }
      for (const p of picked) {
        assigned.set(p.id, pair);
        const idx = remainingSlots.findIndex((s) => s.id === p.id);
        if (idx >= 0) remainingSlots.splice(idx, 1);
      }
    }

    tiles = LAYOUT_SLOTS.map((slot) => ({
      ...slot,
      pair: assigned.get(slot.id),
      removed: false,
    }));
  }

  function shuffleRemaining(auto = false) {
    const active = tiles.filter((t) => !t.removed);
    if (active.length < 2) return;
    const activePairs = [];
    const seen = new Set();
    for (const t of active) {
      if (!seen.has(t.pair.id)) {
        seen.add(t.pair.id);
        activePairs.push(t.pair);
      }
    }
    const sim = active.map((t) => ({ ...t }));
    const assignments = new Map();
    for (const p of shuffle(activePairs)) {
      const free = sim.filter((s) => isFreeInSet(s, sim));
      const picked = shuffle(free).slice(0, 2);
      if (picked.length < 2) break;
      for (const s of picked) {
        assignments.set(s.id, p);
        const idx = sim.findIndex((x) => x.id === s.id);
        if (idx >= 0) sim.splice(idx, 1);
      }
    }
    if (assignments.size === active.length) {
      for (const t of active) {
        t.pair = assignments.get(t.id);
      }
    }
    selectedId = null;
    hintIds.clear();
    sound.playChime();
    quipEl.textContent = auto
      ? 'Свободных пар не осталось — аккуратно перемешали полки!'
      : 'Перемешали полки! Ищем следующую красивую пару.';
    renderBoard();
  }

  function renderBoard() {
    boardEl.innerHTML = '';
    const active = tiles.filter((t) => !t.removed);
    const sorted = [...active].sort((a, b) => a.z - b.z || a.row - b.row || a.col - b.col);

    for (const t of sorted) {
      const free = isFreeInSet(t, active);
      const isHinted = hintIds.has(t.id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `mj-tile mj-tile-lg z-${t.z}${free ? ' free' : ' blocked'}${selectedId === t.id ? ' selected' : ''}${isHinted ? ' hinted' : ''}`;
      // 6 cols x 4 rows board (cell 86 x 76), stacked z layers offset up-left for crisp 3D depth
      const leftPx = 22 + t.col * 88 - t.z * 6;
      const topPx = 22 + t.row * 78 - t.z * 7;
      btn.style.left = `${leftPx}px`;
      btn.style.top = `${topPx}px`;
      btn.innerHTML = `
        <span class="mj-icon">${t.pair.icon}</span>
        <span class="mj-name">${t.pair.name}</span>
      `;
      btn.addEventListener('click', () => onTileClick(t, free));
      boardEl.appendChild(btn);
    }

    counterEl.textContent = `Пары: ${matchedPairs} / ${FASHION_ITEMS.length}`;
  }

  function onTileClick(tile, free) {
    if (!free) {
      sound.playWrong();
      quipEl.textContent = 'Эта вещь пока прижата другими плитками — сначала разбери верхние или крайние!';
      return;
    }

    hintIds.clear();

    if (selectedId === tile.id) {
      selectedId = null;
      renderBoard();
      return;
    }

    if (selectedId === null) {
      selectedId = tile.id;
      sound.ensureContext();
      sound.playPianoNote(659.25, 0.12, 0.05);
      renderBoard();
      return;
    }

    const first = tiles.find((t) => t.id === selectedId);
    if (first && first.pair.id === tile.pair.id) {
      first.removed = true;
      tile.removed = true;
      selectedId = null;
      matchedPairs++;
      sound.playChime();
      quipEl.textContent = `✨ ${tile.pair.quip}`;
      renderBoard();

      if (matchedPairs >= FASHION_ITEMS.length) {
        sound.playStarUnlocked();
        quipEl.textContent = '🎁 Все 18 пар собраны! Официальная индульгенция на шопинг выдана!';
        shuffleBtn.classList.add('hidden');
        hintBtn.classList.add('hidden');
        onWin();
        return;
      }

      // If player ran out of moves mid-game, auto-shuffle remaining tiles seamlessly
      if (!findAvailableMove()) {
        window.setTimeout(() => shuffleRemaining(true), 450);
      }
    } else {
      selectedId = tile.id;
      sound.playWrong();
      quipEl.textContent = 'Не пара — но обе вещи классные! Ищем одинаковые.';
      renderBoard();
    }
  }

  hintBtn.addEventListener('click', () => {
    const move = findAvailableMove();
    if (move) {
      hintIds = new Set(move);
      sound.playChime();
      quipEl.textContent = '💡 Подсветил свободную пару — забирай!';
      renderBoard();
    } else {
      shuffleRemaining(true);
    }
  });

  shuffleBtn.addEventListener('click', () => shuffleRemaining(false));

  buildSolvableBoard();
  renderBoard();

  return () => {};
}
