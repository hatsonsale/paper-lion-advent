// Classic 1981 Donkey Kong-style retro arcade mini-game:
// Autumn Krylatskoye Hills ("Крылатское '81")!
// Climb 4 zig-zag autumn slopes via ladders, jump over crazy Krylatskoye cyclists & tempting taxis,
// and reach Nikita at the summit!

import { sound } from './audio.js';

const W = 360;
const H = 216;

// 4 zig-zag tiers (classic Donkey Kong slope layout)
// y(x) = yLeft + (yRight - yLeft) * (x / W)
const TIERS = [
  { id: 0, yLeft: 196, yRight: 186, xMin: 14, xMax: 346 }, // Bottom (slopes up to right)
  { id: 1, yLeft: 138, yRight: 148, xMin: 14, xMax: 346 }, // Tier 1 (slopes up to left)
  { id: 2, yLeft: 100, yRight: 90, xMin: 14, xMax: 346 },  // Tier 2 (slopes up to right)
  { id: 3, yLeft: 44, yRight: 52, xMin: 14, xMax: 346 },   // Summit (slopes up to left -> Nikita!)
];

const LADDERS = [
  { x: 306, fromTier: 0, toTier: 1 },
  { x: 54, fromTier: 1, toTier: 2 },
  { x: 306, fromTier: 2, toTier: 3 },
];

function tierY(tierIdx, x) {
  const t = TIERS[tierIdx];
  const ratio = Math.max(0, Math.min(1, x / W));
  return t.yLeft + (t.yRight - t.yLeft) * ratio;
}

const HIT_QUIPS = [
  'Осторожно! Бешеный велосипедист из Крылатского!',
  'Нет, на такси не едем — мы уже почти наверху!',
  'Подожди… дай перевести дух… просто вид красивый…',
];

export function mountKrylatskoyeGame(container, onWin) {
  container.innerHTML = '';

  const shell = document.createElement('div');
  shell.className = 'arcade-console';
  shell.innerHTML = `
    <div class="arcade-top">
      <span>🍁 КРЫЛАТСКОЕ ’81 · ОСЕННИЙ ПОДЪЁМ</span>
      <span id="dk-lives">Силы: ♥♥♥</span>
    </div>
    <canvas class="arcade-screen" width="${W}" height="${H}"></canvas>
    <div class="arcade-quip" id="dk-quip">Стрелки / WASD — идти и лезть по лестницам · Space — прыжок!</div>
    <div class="arcade-pad">
      <div class="arcade-dpad">
        <button type="button" class="arc-btn" data-k="left">◀</button>
        <button type="button" class="arc-btn" data-k="up">▲</button>
        <button type="button" class="arc-btn" data-k="down">▼</button>
        <button type="button" class="arc-btn" data-k="right">▶</button>
      </div>
      <button type="button" class="arc-btn arc-jump" data-k="jump">ПРЫЖОК (Space)</button>
    </div>
  `;
  container.appendChild(shell);

  const canvas = shell.querySelector('.arcade-screen');
  const ctx = canvas.getContext('2d');
  const livesEl = shell.querySelector('#dk-lives');
  const quipEl = shell.querySelector('#dk-quip');

  // Autumn leaves
  const leaves = Array.from({ length: 24 }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    vx: -0.25 + Math.random() * 0.5,
    vy: 0.25 + Math.random() * 0.35,
    col: ['#e8743b', '#f2b149', '#c94a38', '#f5cf6b'][Math.floor(Math.random() * 4)],
  }));

  const input = { left: false, right: false, up: false, down: false, jump: false };

  let rafId = null;
  let tick = 0;
  let finished = false;
  let failed = false;
  let lives = 3;
  let invuln = 0;

  const anya = {
    x: 36,
    y: tierY(0, 36),
    tier: 0,
    vy: 0,
    onGround: true,
    climbing: false,
    ladder: null,
    dir: 1,
    walk: 0,
  };

  let hazards = []; // { x, y, tier, dir, type: 'cyclist'|'taxi'|'leafball', speed }

  function updateLivesUI() {
    livesEl.textContent = `Силы: ${'♥'.repeat(Math.max(0, lives))}${'♡'.repeat(Math.max(0, 3 - lives))}`;
  }

  function spawnHazard() {
    const types = ['cyclist', 'taxi', 'cyclist', 'taxi'];
    const type = types[Math.floor(Math.random() * types.length)];
    hazards.push({
      x: 78,
      tier: 3,
      y: tierY(3, 78),
      dir: 1, // Tier 3 slopes down to the right -> drops onto Tier 2 -> rolls left -> etc.
      type,
      speed: type === 'cyclist' ? 1.55 : 1.25,
    });
  }

  function resetGame() {
    tick = 0;
    finished = false;
    failed = false;
    lives = 3;
    invuln = 0;
    anya.x = 36;
    anya.tier = 0;
    anya.y = tierY(0, 36);
    anya.vy = 0;
    anya.onGround = true;
    anya.climbing = false;
    anya.ladder = null;
    anya.dir = 1;
    hazards = [];
    // Spawn one starter hazard on Tier 2 so the screen feels alive immediately
    hazards.push({
      x: 240,
      tier: 2,
      y: tierY(2, 240),
      dir: -1,
      type: 'cyclist',
      speed: 1.4,
    });
    updateLivesUI();
    quipEl.textContent = 'Заберись на вершину Крылатского к Никите! Перепрыгивай велосипедистов и такси!';
  }

  function showRetry() {
    const old = shell.querySelector('.dk-retry-btn');
    if (old) old.remove();
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn-primary dk-retry-btn';
    btn.style.marginTop = '8px';
    btn.textContent = '🍁 Перевести дух и полезть снова';
    btn.addEventListener('click', () => {
      btn.remove();
      resetGame();
    });
    shell.appendChild(btn);
  }

  function findNearbyLadder(wantDir) {
    for (const lad of LADDERS) {
      if (Math.abs(anya.x - lad.x) < 13) {
        if (wantDir === 'up' && anya.tier === lad.fromTier) return lad;
        if (wantDir === 'down' && anya.tier === lad.toTier) return lad;
      }
    }
    return null;
  }

  function update() {
    tick++;

    // Falling autumn leaves
    for (const lf of leaves) {
      lf.y += lf.vy;
      lf.x += lf.vx + Math.sin(tick * 0.04 + lf.y * 0.05) * 0.2;
      if (lf.y > H) {
        lf.y = -4;
        lf.x = Math.random() * W;
      }
      if (lf.x < 0) lf.x = W;
      if (lf.x > W) lf.x = 0;
    }

    if (finished || failed) return;

    if (invuln > 0) invuln--;

    // Spawn hazards periodically (gentle, fun rhythm)
    if (tick % 118 === 40 && hazards.length < 4) {
      spawnHazard();
    }

    // Player movement
    if (anya.climbing && anya.ladder) {
      anya.x += (anya.ladder.x - anya.x) * 0.35;
      const topY = tierY(anya.ladder.toTier, anya.ladder.x);
      const botY = tierY(anya.ladder.fromTier, anya.ladder.x);

      if (input.up) {
        anya.y -= 1.45;
        anya.walk++;
      } else if (input.down) {
        anya.y += 1.45;
        anya.walk++;
      }

      if (anya.y <= topY) {
        anya.y = topY;
        anya.tier = anya.ladder.toTier;
        anya.climbing = false;
        anya.ladder = null;
        anya.onGround = true;
      } else if (anya.y >= botY) {
        anya.y = botY;
        anya.tier = anya.ladder.fromTier;
        anya.climbing = false;
        anya.ladder = null;
        anya.onGround = true;
      }
    } else {
      // Check ladder entry
      if (anya.onGround && input.up) {
        const lad = findNearbyLadder('up');
        if (lad) {
          anya.climbing = true;
          anya.ladder = lad;
          anya.vy = 0;
          return;
        }
      }
      if (anya.onGround && input.down) {
        const lad = findNearbyLadder('down');
        if (lad) {
          anya.climbing = true;
          anya.ladder = lad;
          anya.vy = 0;
          return;
        }
      }

      // Horizontal run
      if (input.left) {
        anya.x -= 1.75;
        anya.dir = -1;
        anya.walk++;
      } else if (input.right) {
        anya.x += 1.75;
        anya.dir = 1;
        anya.walk++;
      }
      anya.x = Math.max(18, Math.min(W - 18, anya.x));

      // Jump
      if (input.jump && anya.onGround) {
        anya.vy = -4.35;
        anya.onGround = false;
        sound.ensureContext();
        sound.playPianoNote(659.25, 0.08, 0.05);
      }

      // Vertical physics on current tier
      const groundY = tierY(anya.tier, anya.x);
      if (!anya.onGround) {
        anya.vy += 0.24;
        anya.y += anya.vy;
        if (anya.y >= groundY) {
          anya.y = groundY;
          anya.vy = 0;
          anya.onGround = true;
        }
      } else {
        anya.y = groundY;
      }
    }

    // Check summit victory! (Tier 3, near Nikita at x <= 74)
    if (anya.tier === 3 && anya.x <= 78 && !anya.climbing) {
      finished = true;
      sound.playStarUnlocked();
      quipEl.textContent = '🎉 ВЕРШИНА КРЫЛАТСКОГО ВЗЯТА! (И да, это было явно больше двух метров!)';
      onWin();
      return;
    }

    // Update rolling hazards (cyclists & taxis)
    const nextHazards = [];
    for (const h of hazards) {
      h.x += h.dir * h.speed;
      h.y = tierY(h.tier, h.x);

      // Edge drop to lower tier
      if (h.dir > 0 && h.x > W - 16) {
        if (h.tier > 0) {
          h.tier--;
          h.dir = -1;
          h.x = W - 20;
          h.y = tierY(h.tier, h.x);
          nextHazards.push(h);
        }
      } else if (h.dir < 0 && h.x < 16) {
        if (h.tier > 0) {
          h.tier--;
          h.dir = 1;
          h.x = 20;
          h.y = tierY(h.tier, h.x);
          nextHazards.push(h);
        }
      } else {
        nextHazards.push(h);
      }

      // Forgiving collision check with Anya
      if (
        invuln === 0 &&
        !anya.climbing &&
        Math.abs(h.x - anya.x) < 11 &&
        Math.abs(h.y - anya.y) < 11
      ) {
        lives--;
        invuln = 85;
        sound.playWrong();
        updateLivesUI();
        quipEl.textContent =
          h.type === 'taxi'
            ? HIT_QUIPS[1]
            : HIT_QUIPS[lives === 2 ? 0 : 2];
        if (lives <= 0) {
          failed = true;
          quipEl.textContent = 'Отдышка победила… Но мы же знаем, что ты всё равно дойдёшь!';
          showRetry();
          return;
        }
      }
    }
    hazards = nextHazards;
  }

  function drawAutumnTree(x, y, col) {
    ctx.fillStyle = '#4a2e22';
    ctx.fillRect(x - 1, y - 6, 3, 7);
    ctx.fillStyle = col;
    ctx.fillRect(x - 6, y - 16, 13, 10);
    ctx.fillRect(x - 4, y - 20, 9, 5);
  }

  function drawHazard(h) {
    const px = Math.round(h.x);
    const py = Math.round(h.y);
    ctx.save();
    ctx.translate(px, py);

    if (h.type === 'cyclist') {
      // Crazy Krylatskoye cyclist!
      ctx.fillStyle = '#1b1d2b';
      ctx.fillRect(-7, -4, 4, 4); // rear wheel
      ctx.fillRect(3, -4, 4, 4);  // front wheel
      ctx.fillStyle = '#e04f4f';
      ctx.fillRect(-5, -7, 10, 3); // bike frame
      // Cyclist leaning forward in helmet
      ctx.fillStyle = '#3b6ea8';
      ctx.fillRect(-3, -12, 6, 5);
      ctx.fillStyle = '#f5d4be';
      ctx.fillRect(h.dir > 0 ? 1 : -4, -15, 3, 3);
      ctx.fillStyle = '#f7d560';
      ctx.fillRect(h.dir > 0 ? 0 : -5, -16, 5, 2); // aero helmet!
    } else {
      // Tempting yellow Taxi!
      ctx.fillStyle = '#f2c138';
      ctx.fillRect(-8, -8, 16, 6);
      ctx.fillRect(-5, -12, 10, 4);
      ctx.fillStyle = '#242b3d';
      ctx.fillRect(-3, -11, 6, 3); // window
      ctx.fillStyle = '#181822';
      ctx.fillRect(-6, -3, 3, 3);  // wheels
      ctx.fillRect(3, -3, 3, 3);
      // Tiny checkered stripe
      ctx.fillStyle = '#181822';
      ctx.fillRect(-4, -5, 2, 1);
      ctx.fillRect(0, -5, 2, 1);
      ctx.fillRect(4, -5, 2, 1);
    }

    ctx.restore();
  }

  function drawAnyaSmall() {
    if (invuln > 0 && Math.floor(invuln / 5) % 2 === 0) return;
    const px = Math.round(anya.x);
    const py = Math.round(anya.y);
    const step = Math.floor(anya.walk / 6) % 2;

    ctx.save();
    ctx.translate(px, py);

    // Boots
    ctx.fillStyle = '#241d26';
    ctx.fillRect(-3, -2 + step, 2, 2);
    ctx.fillRect(1, -2 + (1 - step), 2, 2);
    // Cozy coat & terracotta scarf
    ctx.fillStyle = '#29304a';
    ctx.fillRect(-4, -9, 8, 7);
    ctx.fillStyle = '#c8643c';
    ctx.fillRect(-3, -10, 6, 2);
    // Golden-chestnut hair & face
    ctx.fillStyle = '#854f2d';
    ctx.fillRect(-5, -16, 10, 7);
    ctx.fillStyle = '#f5d4be';
    ctx.fillRect(-3, -15, 6, 5);
    ctx.fillStyle = '#3b2519';
    ctx.fillRect(anya.dir > 0 ? 0 : -2, -14, 1, 2);

    ctx.restore();
  }

  function drawNikitaSummit() {
    const px = 42;
    const py = Math.round(tierY(3, px));
    const wave = Math.floor(tick / 16) % 2;

    ctx.save();
    ctx.translate(px, py);

    // Summit flag pole
    ctx.fillStyle = '#4a3528';
    ctx.fillRect(-16, -24, 2, 24);
    ctx.fillStyle = '#e86842';
    ctx.fillRect(-14, -24, 10, 6);

    // Nikita in light grey hoodie waving
    ctx.fillStyle = '#2b2d38';
    ctx.fillRect(-3, -4, 2, 4);
    ctx.fillRect(1, -4, 2, 4);
    ctx.fillStyle = '#c8cdd6';
    ctx.fillRect(-4, -11, 8, 7);
    // Waving arm
    ctx.fillRect(4, -13 - wave * 2, 2, 4);
    // Sandy-blonde hair & face
    ctx.fillStyle = '#f2cfb8';
    ctx.fillRect(-3, -16, 6, 5);
    ctx.fillStyle = '#c9a679';
    ctx.fillRect(-3, -18, 6, 3);

    // Speech bubble "2 метра!"
    ctx.fillStyle = 'rgba(18, 16, 28, 0.82)';
    ctx.fillRect(6, -28, 44, 10);
    ctx.fillStyle = '#ffe599';
    ctx.font = '6px "Press Start 2P", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('2 МЕТРА!', 9, -21);

    ctx.restore();
  }

  function render() {
    ctx.imageSmoothingEnabled = false;

    // 1. Warm autumn sunset sky
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#2d1e3e');
    sky.addColorStop(0.45, '#7a3c42');
    sky.addColorStop(0.85, '#c97244');
    sky.addColorStop(1, '#e09d55');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    // Distant autumn hill silhouettes
    ctx.fillStyle = 'rgba(54, 28, 46, 0.45)';
    ctx.beginPath();
    ctx.moveTo(0, H);
    ctx.lineTo(0, 128);
    ctx.lineTo(90, 96);
    ctx.lineTo(190, 120);
    ctx.lineTo(290, 88);
    ctx.lineTo(W, 114);
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    // Decorative autumn trees along tiers
    drawAutumnTree(122, Math.round(tierY(3, 122)), '#d95b38');
    drawAutumnTree(240, Math.round(tierY(2, 240)), '#e89d3c');
    drawAutumnTree(156, Math.round(tierY(1, 156)), '#c44638');
    drawAutumnTree(218, Math.round(tierY(0, 218)), '#f0b84a');

    // 2. 4 Autumn Krylatskoye sloping tiers
    for (let i = 0; i < TIERS.length; i++) {
      const t = TIERS[i];
      // Golden autumn grass top + warm earth underside
      ctx.strokeStyle = '#6b4228';
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.moveTo(t.xMin, t.yLeft + 4);
      ctx.lineTo(t.xMax, t.yRight + 4);
      ctx.stroke();

      ctx.strokeStyle = '#c98838';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(t.xMin, t.yLeft);
      ctx.lineTo(t.xMax, t.yRight);
      ctx.stroke();
    }

    // 3. Wooden ladders connecting tiers
    for (const lad of LADDERS) {
      const yTop = Math.round(tierY(lad.toTier, lad.x));
      const yBot = Math.round(tierY(lad.fromTier, lad.x));
      ctx.fillStyle = '#4a2e1e';
      ctx.fillRect(lad.x - 6, yTop, 2, yBot - yTop);
      ctx.fillRect(lad.x + 4, yTop, 2, yBot - yTop);
      ctx.fillStyle = '#d9a45b';
      for (let ry = yTop + 4; ry < yBot - 2; ry += 6) {
        ctx.fillRect(lad.x - 5, ry, 10, 2);
      }
    }

    // 4. Nikita at the summit + Anya + rolling cyclists/taxis
    drawNikitaSummit();
    for (const h of hazards) drawHazard(h);
    drawAnyaSmall();

    // 5. Falling autumn leaves
    for (const lf of leaves) {
      ctx.fillStyle = lf.col;
      ctx.fillRect(Math.round(lf.x), Math.round(lf.y), 2, 2);
    }

    // Victory banner
    if (finished) {
      ctx.fillStyle = 'rgba(24, 16, 34, 0.88)';
      ctx.fillRect(36, 72, 288, 68);
      ctx.strokeStyle = '#f4cf7a';
      ctx.lineWidth = 2;
      ctx.strokeRect(36, 72, 288, 68);
      ctx.fillStyle = '#ffe8a8';
      ctx.textAlign = 'center';
      ctx.font = '10px "Press Start 2P", monospace';
      ctx.fillText('КРЫЛАТСКОЕ ПОКОРЕНО!', W / 2, 102);
      ctx.font = '7px "Press Start 2P", monospace';
      ctx.fillText('ПОЧТИ БЕЗ ОТДЫШКИ!', W / 2, 122);
    }
  }

  function loop() {
    update();
    render();
    rafId = requestAnimationFrame(loop);
  }

  // Keyboard controls (prevent scrolling/dialogue advance while playing!)
  function onKeyDown(e) {
    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Space'].includes(e.code)) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') input.left = true;
    if (e.code === 'ArrowRight' || e.code === 'KeyD') input.right = true;
    if (e.code === 'ArrowUp' || e.code === 'KeyW') input.up = true;
    if (e.code === 'ArrowDown' || e.code === 'KeyS') input.down = true;
    if (e.code === 'Space') input.jump = true;
  }

  function onKeyUp(e) {
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') input.left = false;
    if (e.code === 'ArrowRight' || e.code === 'KeyD') input.right = false;
    if (e.code === 'ArrowUp' || e.code === 'KeyW') input.up = false;
    if (e.code === 'ArrowDown' || e.code === 'KeyS') input.down = false;
    if (e.code === 'Space') input.jump = false;
  }

  window.addEventListener('keydown', onKeyDown, true);
  window.addEventListener('keyup', onKeyUp, true);

  // On-screen arcade buttons (touch & mouse friendly)
  const padBtns = shell.querySelectorAll('.arc-btn');
  padBtns.forEach((btn) => {
    const k = btn.dataset.k;
    const down = (e) => {
      e.preventDefault();
      input[k] = true;
      btn.classList.add('active');
    };
    const up = (e) => {
      e.preventDefault();
      input[k] = false;
      btn.classList.remove('active');
    };
    btn.addEventListener('pointerdown', down);
    btn.addEventListener('pointerup', up);
    btn.addEventListener('pointerleave', up);
    btn.addEventListener('pointercancel', up);
  });

  resetGame();
  loop();

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
    window.removeEventListener('keydown', onKeyDown, true);
    window.removeEventListener('keyup', onKeyUp, true);
  };
}
