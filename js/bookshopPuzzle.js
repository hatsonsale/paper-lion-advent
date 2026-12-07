// Cozy 3x3 Swap Puzzle of the 8-bit Paper Lion storybook cover + stealth website theme picker!
// Used at Station 7 (7 декабря — Книжная лавка «Бумажный лев»)

import { sound } from './audio.js';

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
  const arr = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  // Fisher-Yates shuffle, ensuring it's not already solved
  do {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  } while (arr.every((v, i) => v === i));
  return arr;
}

export function mountBookshopPuzzle(container, imageSrc, onChooseTheme, onWin) {
  container.innerHTML = '';

  const shell = document.createElement('div');
  shell.className = 'puzzle-console';
  shell.innerHTML = `
    <div class="puzzle-top">
      <span>🦁 СТОЛ РЕСТАВРАТОРА · ОБЛОЖКА «БУМАЖНОГО ЛЬВА»</span>
      <span id="puzzle-status">Собрано: 0 / 9</span>
    </div>
    <div class="puzzle-grid" id="puzzle-grid"></div>
    <div class="puzzle-quip" id="puzzle-quip">Кликай по двум кусочкам, чтобы поменять их местами и собрать 8-битную обложку!</div>
    <div class="puzzle-theme-wrap hidden" id="puzzle-theme-wrap"></div>
  `;
  container.appendChild(shell);

  const gridEl = shell.querySelector('#puzzle-grid');
  const statusEl = shell.querySelector('#puzzle-status');
  const quipEl = shell.querySelector('#puzzle-quip');
  const themeWrap = shell.querySelector('#puzzle-theme-wrap');

  const order = createShuffledOrder();
  let selectedPos = null;
  let solved = false;

  function countCorrect() {
    return order.filter((val, idx) => val === idx).length;
  }

  function renderGrid() {
    gridEl.innerHTML = '';
    const correct = countCorrect();
    statusEl.textContent = solved ? '✨ Обложка собрана!' : `На своих местах: ${correct} / 9`;

    order.forEach((pieceIdx, pos) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const isRight = pieceIdx === pos;
      btn.className = `puzzle-piece${selectedPos === pos ? ' selected' : ''}${isRight && !solved ? ' placed' : ''}${solved ? ' done' : ''}`;

      const col = pieceIdx % 3;
      const row = Math.floor(pieceIdx / 3);
      btn.style.backgroundImage = `url("${imageSrc}")`;
      btn.style.backgroundSize = '300% 300%';
      btn.style.backgroundPosition = `${col * 50}% ${row * 50}%`;

      btn.addEventListener('click', () => {
        if (solved) return;
        if (selectedPos === null) {
          selectedPos = pos;
          sound.ensureContext();
          sound.playPianoNote(659.25, 0.1, 0.05);
          renderGrid();
        } else if (selectedPos === pos) {
          selectedPos = null;
          renderGrid();
        } else {
          // Swap two pieces
          [order[selectedPos], order[pos]] = [order[pos], order[selectedPos]];
          selectedPos = null;
          sound.playChime();

          if (order.every((v, i) => v === i)) {
            solved = true;
            sound.playStarUnlocked();
            quipEl.textContent = '✨ Красота! Бумажный лев снова на своей горе книг! А теперь выбери настроение витрины (спойлер: это пригодится для финала!):';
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

  renderGrid();
  return () => {};
}
