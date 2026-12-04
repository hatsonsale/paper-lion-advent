// Cozy 2-layer "Гардеробный Маджонг" mini-game for Day 4 (4 декабря)
// Guaranteed solvable 16-tile (8 pairs) layered Mahjong solitaire with kind, ironic fashion quips!

import { sound } from './audio.js';

const FASHION_PAIRS = [
  {
    id: 'coat',
    icon: '🧥',
    name: 'Пальто',
    quip: 'Это вообще-то база! В такую пургу без идеального пальто просто нельзя — берём!',
  },
  {
    id: 'scarf',
    icon: '🧣',
    name: 'Шарф',
    quip: 'Узорчатый шарф — это не трата, это инвестиция в зимнее настроение!',
  },
  {
    id: 'sweater',
    icon: '🧶',
    name: 'Свитер',
    quip: 'Мягкий, тёплый и красиво сидит. Самоограничения официально отменяются!',
  },
  {
    id: 'boots',
    icon: '👢',
    name: 'Сапоги',
    quip: 'По сегодняшним сугробам тоже нужно ходить красиво. Одобрено единогласно!',
  },
  {
    id: 'bag',
    icon: '👜',
    name: 'Сумка',
    quip: 'Винтажная сумка, куда влезет и книжка, и телефон. Однозначно надо брать!',
  },
  {
    id: 'glasses',
    icon: '🕶️',
    name: 'Очки',
    quip: 'Даже зимой в метель почётный сноб должен быть при стиле. Забираем!',
  },
  {
    id: 'hat',
    icon: '👒',
    name: 'Берет',
    quip: 'Ну посмотри, как мило! Разве можно себе в таком отказать в декабре?',
  },
  {
    id: 'ring',
    icon: '💍',
    name: 'Украшение',
    quip: 'Маленькая радость, которая делает весь день теплее. Берём без раздумий!',
  },
];

// 2-layer Mahjong pyramid (16 tiles = 8 pairs):
// Layer 0 (bottom): 4 cols x 3 rows = 12 tiles
// Layer 1 (top):    2 cols x 2 rows = 4 tiles centered over the middle 4 bottom tiles
const LAYOUT_SLOTS = [
  // Layer 0 (z=0): col 0..3, row 0..2
  { id: 0, col: 0, row: 0, z: 0 },
  { id: 1, col: 1, row: 0, z: 0 },
  { id: 2, col: 2, row: 0, z: 0 },
  { id: 3, col: 3, row: 0, z: 0 },
  { id: 4, col: 0, row: 1, z: 0 },
  { id: 5, col: 1, row: 1, z: 0 },
  { id: 6, col: 2, row: 1, z: 0 },
  { id: 7, col: 3, row: 1, z: 0 },
  { id: 8, col: 0, row: 2, z: 0 },
  { id: 9, col: 1, row: 2, z: 0 },
  { id: 10, col: 2, row: 2, z: 0 },
  { id: 11, col: 3, row: 2, z: 0 },
  // Layer 1 (z=1): centered at col 1..2, row 0.5..1.5 (covers bottom middle tiles)
  { id: 12, col: 1, row: 0.5, z: 1 },
  { id: 13, col: 2, row: 0.5, z: 1 },
  { id: 14, col: 1, row: 1.5, z: 1 },
  { id: 15, col: 2, row: 1.5, z: 1 },
];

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
  shell.className = 'mj-console';
  shell.innerHTML = `
    <div class="mj-top">
      <span>🧣 ГАРДЕРОБНЫЙ МАДЖОНГ</span>
      <div class="mj-top-right">
        <span id="mj-counter">Пары: 0 / ${FASHION_PAIRS.length}</span>
        <button type="button" class="mj-shuffle-btn" id="mj-shuffle" title="Перемешать оставшиеся плитки">🔀 Перемешать</button>
      </div>
    </div>
    <div class="mj-board" id="mj-board"></div>
    <div class="mj-quip" id="mj-quip">Находи пары свободных плиток (подсвечены ярко — те, что не прижаты сверху и с боков).</div>
  `;
  container.appendChild(shell);

  const boardEl = shell.querySelector('#mj-board');
  const counterEl = shell.querySelector('#mj-counter');
  const quipEl = shell.querySelector('#mj-quip');
  const shuffleBtn = shell.querySelector('#mj-shuffle');

  let tiles = [];
  let selectedId = null;
  let matchedPairs = 0;

  function isFreeInSet(tile, activeTiles) {
    // 1. Blocked from above? (z=0 tile covered by a z=1 tile whose col matches and |row diff| < 0.9)
    if (tile.z === 0) {
      for (const other of activeTiles) {
        if (
          other.z === 1 &&
          other.col === tile.col &&
          Math.abs(other.row - tile.row) < 0.9
        ) {
          return false;
        }
      }
    }
    // 2. Blocked on BOTH left and right on the same layer & row?
    let hasLeft = false;
    let hasRight = false;
    for (const other of activeTiles) {
      if (other.id === tile.id || other.z !== tile.z) continue;
      if (Math.abs(other.row - tile.row) < 0.6) {
        if (other.col === tile.col - 1) hasLeft = true;
        if (other.col === tile.col + 1) hasRight = true;
      }
    }
    return !(hasLeft && hasRight);
  }

  // Generate a 100% guaranteed solvable board by removing pairs in reverse!
  function buildSolvableBoard() {
    const remainingSlots = LAYOUT_SLOTS.map((s) => ({ ...s }));
    const pairTypes = shuffle(FASHION_PAIRS);
    const assigned = new Map();

    for (const pair of pairTypes) {
      const freeSlots = remainingSlots.filter((s) => isFreeInSet(s, remainingSlots));
      const picked = shuffle(freeSlots).slice(0, 2);
      if (picked.length < 2) {
        // Fallback: shouldn't happen on this symmetric layout, but stay safe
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

  function shuffleRemaining() {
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
    // Reassign remaining pairs in guaranteed-solvable reverse order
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
    sound.playChime();
    quipEl.textContent = 'Перемешали полки! Ищем следующую красивую пару.';
    renderBoard();
  }

  function renderBoard() {
    boardEl.innerHTML = '';
    const active = tiles.filter((t) => !t.removed);

    // Sort so z=0 renders underneath z=1
    const sorted = [...active].sort((a, b) => a.z - b.z || a.row - b.row || a.col - b.col);

    for (const t of sorted) {
      const free = isFreeInSet(t, active);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `mj-tile z-${t.z}${free ? ' free' : ' blocked'}${selectedId === t.id ? ' selected' : ''}`;
      // Position inside 4x3 grid (each cell 72x64px, top layer offset slightly up-left for 3D depth)
      const leftPx = 12 + t.col * 74 - t.z * 5;
      const topPx = 12 + t.row * 66 - t.z * 6;
      btn.style.left = `${leftPx}px`;
      btn.style.top = `${topPx}px`;
      btn.innerHTML = `
        <span class="mj-icon">${t.pair.icon}</span>
        <span class="mj-name">${t.pair.name}</span>
      `;
      btn.addEventListener('click', () => onTileClick(t, free));
      boardEl.appendChild(btn);
    }

    counterEl.textContent = `Пары: ${matchedPairs} / ${FASHION_PAIRS.length}`;
  }

  function onTileClick(tile, free) {
    if (!free) {
      sound.playWrong();
      quipEl.textContent = 'Эта вещь пока прижата другими плитками — сначала разбери верхние или крайние!';
      return;
    }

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

      if (matchedPairs >= FASHION_PAIRS.length) {
        sound.playStarUnlocked();
        quipEl.textContent = '🎁 Все пары собраны! Официальная индульгенция на шопинг выдана!';
        shuffleBtn.classList.add('hidden');
        onWin();
      }
    } else {
      selectedId = tile.id;
      sound.playWrong();
      quipEl.textContent = 'Не пара — но обе вещи классные! Ищем одинаковые.';
      renderBoard();
    }
  }

  shuffleBtn.addEventListener('click', shuffleRemaining);

  buildSolvableBoard();
  renderBoard();

  return () => {
    // nothing to clean up
  };
}
