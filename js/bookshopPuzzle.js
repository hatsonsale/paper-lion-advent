// Challenging 5x5 (25 pieces) Swap Puzzle of the 8-bit Paper Lion storybook cover + stealth website theme picker!
// Used at Station 7 (7 декабря — Книжная лавка «Бумажный лев»)

import { sound } from './audio.js';

const GRID_SIZE = 5; // 5x5 = 25 pieces!
const TOTAL_PIECES = GRID_SIZE * GRID_SIZE;

const THEME_OPTIONS = [
  {
    value: 'parchment',
    label: '📜 Тёплый пергамент — бумага, терракота и книжная классика',
    reply: 'Безупречно! Тёплая бумага и журнальная типографика — очень в духе «Бумажного льва».',
  },
  {
    value: 'ink',
    label: '🌌 Ночная тушь — глубокий индиго, золото и звёзды',
    reply: 'Атмосферно и камерно, как ночная выставка иллюстраций при свете фонарей.',
  },
  {
    value: 'anderson',
    label: '🎬 Палитра Уэса Андерсона — пастель, симметрия и немного иронии',
    reply: 'О да, чуть-чуть снобской киношной пастели — выглядит как коллекционное издание!',
  },
];

function createShuffledOrder() {
  const arr = Array.from({ length: TOTAL_PIECES }, (_, i) => i);
  do {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  } while (arr.filter((v, i) => v === i).length > 3);
  return arr;
}

export function mountBookshopPuzzle(container, imageSrc, onChooseTheme, onWin) {
  container.innerHTML = '';

  const shell = document.createElement('div');
  shell.className = 'puzzle-console';
  shell.innerHTML = `
    <div class="puzzle-top">
      <span>🦁 СТОЛ РЕСТАВРАТОРА · ПАЗЛ 5×5</span>
      <div class="mj-top-right">
        <span id="puzzle-status">На месте: 0 / ${TOTAL_PIECES}</span>
        <button type="button" class="mj-shuffle-btn" id="puzzle-peek">👁️ Подсмотреть</button>
      </div>
    </div>
    <div class="puzzle-stage">
      <div class="puzzle-grid puzzle-grid-5" id="puzzle-grid"></div>
      <img class="puzzle-peek-img hidden" id="puzzle-peek-img" src="${imageSrc}" alt="Оригинал обложки" />
    </div>
    <div class="puzzle-quip" id="puzzle-quip">Кликай по двум кусочкам, чтобы поменять их местами и собрать 8-битную обложку (зелёная рамка = кусочек на своём месте).</div>
    <div class="puzzle-theme-wrap hidden" id="puzzle-theme-wrap"></div>
  `;
  container.appendChild(shell);

  const gridEl = shell.querySelector('#puzzle-grid');
  const statusEl = shell.querySelector('#puzzle-status');
  const quipEl = shell.querySelector('#puzzle-quip');
  const themeWrap = shell.querySelector('#puzzle-theme-wrap');
  const peekBtn = shell.querySelector('#puzzle-peek');
  const peekImg = shell.querySelector('#puzzle-peek-img');

  const order = createShuffledOrder();
  let selectedPos = null;
  let solved = false;
  let peeking = false;

  function countCorrect() {
    return order.filter((val, idx) => val === idx).length;
  }

  function renderGrid() {
    gridEl.innerHTML = '';
    const correct = countCorrect();
    statusEl.textContent = solved ? '✨ Обложка собрана!' : `На месте: ${correct} / ${TOTAL_PIECES}`;

    const pctStep = 100 / (GRID_SIZE - 1);

    order.forEach((pieceIdx, pos) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const isRight = pieceIdx === pos;
      btn.className = `puzzle-piece${selectedPos === pos ? ' selected' : ''}${isRight && !solved ? ' placed' : ''}${solved ? ' done' : ''}`;

      const col = pieceIdx % GRID_SIZE;
      const row = Math.floor(pieceIdx / GRID_SIZE);
      btn.style.backgroundImage = `url("${imageSrc}")`;
      btn.style.backgroundSize = `${GRID_SIZE * 100}% ${GRID_SIZE * 100}%`;
      btn.style.backgroundPosition = `${col * pctStep}% ${row * pctStep}%`;

      btn.addEventListener('click', () => {
        if (solved) return;
        if (selectedPos === null) {
          selectedPos = pos;
          sound.ensureContext();
          sound.playPianoNote(659.25, 0.08, 0.045);
          renderGrid();
        } else if (selectedPos === pos) {
          selectedPos = null;
          renderGrid();
        } else {
          [order[selectedPos], order[pos]] = [order[pos], order[selectedPos]];
          selectedPos = null;
          sound.playChime();

          if (order.every((v, i) => v === i)) {
            solved = true;
            peeking = false;
            peekImg.classList.add('hidden');
            peekBtn.classList.add('hidden');
            sound.playStarUnlocked();
            quipEl.textContent = '✨ Красота! Все 25 кусочков на месте! А теперь выбери настроение витрины (спойлер: это пригодится для финала!):';
            renderGrid();
            showThemePicker();
          } else {
            renderGrid();
          }
        }
      });

      gridEl.appendChild(btn);
    });
  }

  function showThemePicker() {
    themeWrap.classList.remove('hidden');
    themeWrap.innerHTML = '';
    const feedback = document.createElement('div');
    feedback.className = 'feedback-line hidden';

    THEME_OPTIONS.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      btn.textContent = opt.label;
      btn.addEventListener('click', () => {
        themeWrap.querySelectorAll('.choice-btn').forEach((b) => b.classList.remove('correct'));
        btn.classList.add('correct');
        sound.playChime();
        feedback.textContent = opt.reply;
        feedback.classList.remove('hidden');
        if (onChooseTheme) onChooseTheme(opt.value);
        onWin();
      });
      themeWrap.appendChild(btn);
    });
    themeWrap.appendChild(feedback);
  }

  peekBtn.addEventListener('click', () => {
    peeking = !peeking;
    peekImg.classList.toggle('hidden', !peeking);
    peekBtn.textContent = peeking ? '🙈 Скрыть' : '👁️ Подсмотреть';
  });

  renderGrid();
  return () => {};
}
