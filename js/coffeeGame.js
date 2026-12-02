// Retro Soviet "Электроника ИМ-02" style mini-game: Anya catches falling coffee mugs!
// Miss a mug -> she starts itching ("Почесуха!") until 3 misses; catch 10 -> Allergy Test NEGATIVE!

import { sound } from './audio.js';

const TARGET_CATCHES = 10;
const MAX_ITCHES = 3;

const ITCH_QUIPS = [
  'Ой, рука зачесалась… неужели всё-таки от кофе?!',
  'Так, ухо чешется! Спокойно, держим себя в руках!',
  'Всё, чешусь целиком! Срочно пересдаём тест на аллергию!',
];

export function mountCoffeeGame(container, onWin) {
  container.innerHTML = '';

  const shell = document.createElement('div');
  shell.className = 'lcd-console';

  shell.innerHTML = `
    <div class="lcd-brand-bar">
      <span>ЭЛЕКТРОНИКА · КОФЕ-ТЕСТ</span>
      <span id="lcd-status">☕ 0 / ${TARGET_CATCHES} · Почесуха: 0 / ${MAX_ITCHES}</span>
    </div>
    <canvas class="lcd-screen" width="320" height="164"></canvas>
    <div class="lcd-quip" id="lcd-quip">Лови кружки кофе! Кнопки ниже или клавиши Q / A / E / D</div>
    <div class="lcd-controls">
      <div class="lcd-col">
        <button type="button" class="lcd-btn" data-pos="0">↖ Верх-лево <small>(Q)</small></button>
        <button type="button" class="lcd-btn" data-pos="1">↙ Низ-лево <small>(A)</small></button>
      </div>
      <div class="lcd-col">
        <button type="button" class="lcd-btn" data-pos="2">↗ Верх-право <small>(E)</small></button>
        <button type="button" class="lcd-btn" data-pos="3">↘ Низ-право <small>(D)</small></button>
      </div>
    </div>
  `;

  container.appendChild(shell);

  const canvas = shell.querySelector('.lcd-screen');
  const ctx = canvas.getContext('2d');
  const statusEl = shell.querySelector('#lcd-status');
  const quipEl = shell.querySelector('#lcd-quip');
  const buttons = Array.from(shell.querySelectorAll('.lcd-btn'));

  // 4 chutes: 0=top-left, 1=bottom-left, 2=top-right, 3=bottom-right
  let pos = 0;
  let score = 0;
  let itches = 0;
  let scratchFrames = 0;
  let mugs = []; // { chute: 0..3, step: 0..4 }
  let finished = false;
  let failed = false;
  let stepCount = 0;
  let tickTimer = null;

  // Coordinates of the 4 steps along each chute
  const CHUTES = [
    // 0: top-left
    [{ x: 24, y: 34 }, { x: 48, y: 42 }, { x: 72, y: 50 }, { x: 96, y: 58 }],
    // 1: bottom-left
    [{ x: 24, y: 86 }, { x: 48, y: 94 }, { x: 72, y: 102 }, { x: 96, y: 110 }],
    // 2: top-right
    [{ x: 296, y: 34 }, { x: 272, y: 42 }, { x: 248, y: 50 }, { x: 224, y: 58 }],
    // 3: bottom-right
    [{ x: 296, y: 86 }, { x: 272, y: 94 }, { x: 248, y: 102 }, { x: 224, y: 110 }],
  ];

  function playLcdBeep(freq = 880, dur = 0.06) {
    sound.ensureContext();
    sound.playPianoNote(freq, dur, 0.06);
  }

  function setPosition(newPos) {
    if (finished || failed) return;
    pos = newPos;
    buttons.forEach((b) => b.classList.toggle('active', Number(b.dataset.pos) === pos));
    render();
  }

  function updateStatus() {
    statusEl.textContent = `☕ ${score} / ${TARGET_CATCHES} · Почесуха: ${itches} / ${MAX_ITCHES}`;
  }

  function drawMug(x, y) {
    ctx.save();
    ctx.translate(x, y);
    // Retro LCD mug silhouette
    ctx.fillStyle = '#1b261d';
    ctx.fillRect(-7, -6, 12, 11);
    ctx.fillStyle = '#c5d1b2';
    ctx.fillRect(-5, -4, 8, 7);
    ctx.fillStyle = '#1b261d';
    ctx.fillRect(-4, -2, 6, 4); // coffee inside
    // Handle
    ctx.fillRect(5, -4, 3, 2);
    ctx.fillRect(7, -4, 2, 7);
    ctx.fillRect(5, 1, 3, 2);
    // Tiny steam waves
    ctx.fillRect(-4, -10, 2, 3);
    ctx.fillRect(0, -11, 2, 3);
    ctx.restore();
  }

  function drawAnyaLcd() {
    const facingRight = pos >= 2;
    const reachingUp = pos === 0 || pos === 2;
    const cx = 160;
    const cy = 104;

    ctx.save();
    ctx.translate(cx, cy);

    // Hair & head
    ctx.fillStyle = '#1b261d';
    ctx.fillRect(-10, -44, 20, 22);
    ctx.fillStyle = '#c5d1b2';
    ctx.fillRect(-6, -40, 12, 14);
    ctx.fillStyle = '#1b261d';
    // Eyes
    ctx.fillRect(-4, -36, 2, 3);
    ctx.fillRect(2, -36, 2, 3);
    // Smile (or grimace if itching!)
    if (scratchFrames > 0) {
      ctx.fillRect(-3, -30, 6, 2);
      // Scratching zig-zag lines!
      ctx.fillRect(-16, -34, 4, 2);
      ctx.fillRect(12, -34, 4, 2);
      ctx.fillRect(-18, -28, 3, 2);
      ctx.fillRect(15, -28, 3, 2);
    } else {
      ctx.fillRect(-3, -30, 6, 2);
    }

    // Body / cozy sweater
    ctx.fillRect(-11, -22, 22, 28);
    // Legs
    ctx.fillRect(-9, 6, 6, 16);
    ctx.fillRect(3, 6, 6, 16);

    // Reaching arm + tray/basket toward active chute
    const dir = facingRight ? 1 : -1;
    const armY = reachingUp ? -26 : 0;
    ctx.fillRect(dir > 0 ? 11 : -30, armY, 19, 5);
    // Tray catching cup
    ctx.fillRect(dir > 0 ? 28 : -44, armY - 4, 16, 4);
    ctx.fillRect(dir > 0 ? 28 : -44, armY - 8, 3, 5);
    ctx.fillRect(dir > 0 ? 41 : -31, armY - 8, 3, 5);

    ctx.restore();
  }

  function render() {
    // Classic Soviet LCD olive-green backdrop
    ctx.fillStyle = '#c5d1b2';
    ctx.fillRect(0, 0, 320, 164);

    // Faint ghost LCD rails
    ctx.strokeStyle = 'rgba(27, 38, 29, 0.22)';
    ctx.lineWidth = 3;
    for (const c of CHUTES) {
      ctx.beginPath();
      ctx.moveTo(c[0].x, c[0].y + 10);
      ctx.lineTo(c[3].x, c[3].y + 10);
      ctx.stroke();
    }

    // Active coffee mugs
    for (const m of mugs) {
      const pt = CHUTES[m.chute][Math.min(3, m.step)];
      drawMug(pt.x, pt.y);
    }

    // Anya in center
    drawAnyaLcd();

    // Subtle ground line
    ctx.fillStyle = '#1b261d';
    ctx.fillRect(16, 134, 288, 2);

    // Bottom status bar inside LCD
    ctx.font = '9px "Press Start 2P", monospace';
    ctx.fillStyle = '#1b261d';
    ctx.textAlign = 'left';
    ctx.fillText(`КОФЕ: ${score}/${TARGET_CATCHES}`, 18, 152);
    ctx.textAlign = 'right';
    ctx.fillText(`ЗУД: ${'●'.repeat(itches)}${'○'.repeat(MAX_ITCHES - itches)}`, 302, 152);

    if (finished) {
      ctx.fillStyle = 'rgba(27, 38, 29, 0.9)';
      ctx.fillRect(18, 34, 284, 82);
      ctx.fillStyle = '#c5d1b2';
      ctx.textAlign = 'center';
      ctx.font = '10px "Press Start 2P", monospace';
      ctx.fillText('АНАЛИЗ: ОТРИЦАТЕЛЬНО!', 160, 68);
      ctx.font = '8px "Press Start 2P", monospace';
      ctx.fillText('АЛЛЕРГИИ НА КОФЕ НЕТ!', 160, 92);
    }
  }

  function gameTick() {
    if (finished || failed) return;
    stepCount++;
    if (scratchFrames > 0) scratchFrames--;

    // Advance mugs
    const nextMugs = [];
    for (const m of mugs) {
      m.step++;
      if (m.step >= 4) {
        if (pos === m.chute) {
          score++;
          playLcdBeep(987.77, 0.08);
          if (score >= TARGET_CATCHES) {
            finished = true;
            stopLoop();
            updateStatus();
            quipEl.textContent = '✅ Справка из лаборатории: аллергии на кофе НЕТ! Можно пить спокойно!';
            render();
            onWin();
            return;
          }
        } else {
          itches++;
          scratchFrames = 2;
          sound.playWrong();
          quipEl.textContent = ITCH_QUIPS[Math.min(itches - 1, ITCH_QUIPS.length - 1)];
          if (itches >= MAX_ITCHES) {
            failed = true;
            stopLoop();
            updateStatus();
            render();
            showRetry();
            return;
          }
        }
        updateStatus();
      } else {
        nextMugs.push(m);
      }
    }
    mugs = nextMugs;

    // Spawn a new coffee mug every 2 ticks (keeps pace brisk & fun)
    if (stepCount % 2 === 1 && mugs.length < 3) {
      const chute = Math.floor(Math.random() * 4);
      mugs.push({ chute, step: 0 });
      playLcdBeep(523.25, 0.04);
    }

    render();
  }

  function showRetry() {
    const retryBtn = document.createElement('button');
    retryBtn.type = 'button';
    retryBtn.className = 'btn-primary';
    retryBtn.style.marginTop = '8px';
    retryBtn.textContent = '☕ Пересдать тест (ещё раз)';
    retryBtn.addEventListener('click', () => {
      retryBtn.remove();
      resetGame();
    });
    shell.appendChild(retryBtn);
  }

  function stopLoop() {
    if (tickTimer) {
      clearInterval(tickTimer);
      tickTimer = null;
    }
  }

  function resetGame() {
    stopLoop();
    score = 0;
    itches = 0;
    scratchFrames = 0;
    mugs = [];
    finished = false;
    failed = false;
    stepCount = 0;
    updateStatus();
    quipEl.textContent = 'Лови кружки кофе! Кнопки ниже или клавиши Q / A / E / D';
    render();
    tickTimer = window.setInterval(gameTick, 620);
  }

  // Button & keyboard handlers
  buttons.forEach((btn) => {
    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      setPosition(Number(btn.dataset.pos));
    });
  });

  function onKey(e) {
    if (finished || failed) return;
    if (e.code === 'KeyQ' || e.code === 'Digit1') setPosition(0);
    else if (e.code === 'KeyA' || e.code === 'Digit2') setPosition(1);
    else if (e.code === 'KeyE' || e.code === 'Digit3') setPosition(2);
    else if (e.code === 'KeyD' || e.code === 'Digit4') setPosition(3);
    else if (e.code === 'ArrowLeft') setPosition(pos === 2 ? 0 : pos === 3 ? 1 : pos);
    else if (e.code === 'ArrowRight') setPosition(pos === 0 ? 2 : pos === 1 ? 3 : pos);
    else if (e.code === 'ArrowUp') setPosition(pos === 1 ? 0 : pos === 3 ? 2 : pos);
    else if (e.code === 'ArrowDown') setPosition(pos === 0 ? 1 : pos === 2 ? 3 : pos);
  }
  window.addEventListener('keydown', onKey);

  // Start immediately
  setPosition(0);
  resetGame();

  // Return cleanup function
  return () => {
    stopLoop();
    window.removeEventListener('keydown', onKey);
  };
}
