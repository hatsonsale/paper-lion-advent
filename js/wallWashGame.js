// "8-битный PowerWash: Спаси белую стену!" — tactile 3-wave sponge scrubbing mini-game for Day 5 (5 декабря)
// Scrub cocoa splashes, handprints, and marker scribbles off Anya's freshly painted white wall!

import { sound } from './audio.js';

const W = 420;
const H = 240;

const WAVES = [
  {
    title: 'Волна 1 / 3 · «Только закончили ремонт!»',
    quip: 'Зажми кнопку мыши и три пятна губкой! На стене след от какао Марты, ладошка и фломастер.',
    stains: [
      { kind: 'cocoa', x: 145, y: 112, r: 34, hp: 1.0 },
      { kind: 'hand', x: 278, y: 138, r: 24, hp: 0.85 },
      { kind: 'marker', x: 332, y: 86, r: 26, hp: 0.85 },
    ],
  },
  {
    title: 'Волна 2 / 3 · «Мам, мы просто мимо проходили!»',
    quip: 'Ой-ой! Пока ты отвернулась, на идеально белой стене появились свежие артефакты — три скорее!',
    stains: [
      { kind: 'cocoa', x: 96, y: 140, r: 32, hp: 1.0 },
      { kind: 'marker', x: 204, y: 88, r: 28, hp: 0.9 },
      { kind: 'jam', x: 248, y: 156, r: 26, hp: 0.9 },
      { kind: 'hand', x: 344, y: 120, r: 25, hp: 0.9 },
    ],
  },
  {
    title: 'Волна 3 / 3 · «Мам, я случайно!!»',
    quip: 'Финальная какао-атака! Отмой легендарное пятно какао и спаси свежий ремонт!',
    stains: [
      { kind: 'cocoa', x: 210, y: 118, r: 44, hp: 1.35 }, // Extra-stubborn legendary cocoa stain!
      { kind: 'cocoa', x: 102, y: 92, r: 26, hp: 0.95 },
      { kind: 'hand', x: 122, y: 162, r: 24, hp: 0.9 },
      { kind: 'marker', x: 318, y: 92, r: 26, hp: 0.9 },
      { kind: 'jam', x: 324, y: 158, r: 26, hp: 0.95 },
    ],
  },
];

export function mountWallWashGame(container, onWin) {
  container.innerHTML = '';

  const shell = document.createElement('div');
  shell.className = 'wash-console';
  shell.innerHTML = `
    <div class="wash-top">
      <span id="wash-wave-title">🫧 ${WAVES[0].title}</span>
      <span id="wash-clean-pct">Чистота: 0%</span>
    </div>
    <canvas class="wash-screen" width="${W}" height="${H}"></canvas>
    <div class="wash-quip" id="wash-quip">${WAVES[0].quip}</div>
  `;
  container.appendChild(shell);

  const canvas = shell.querySelector('.wash-screen');
  const ctx = canvas.getContext('2d');
  const waveTitleEl = shell.querySelector('#wash-wave-title');
  const cleanPctEl = shell.querySelector('#wash-clean-pct');
  const quipEl = shell.querySelector('#wash-quip');

  let waveIdx = 0;
  let particles = []; // Stain pixels: { x, y, size, col, alpha, maxAlpha }
  let bubbles = [];   // Soap bubbles: { x, y, vx, vy, r, life }
  let sparkles = [];  // Cleanliness sparkles on victory
  let totalWeight = 1;
  let pointer = { x: W / 2, y: H / 2, down: false, inside: false };
  let finished = false;
  let waveTransition = false;
  let rafId = null;
  let tick = 0;
  let lastScrubSound = 0;

  function addStainBlobs(stain) {
    const step = 6;
    const r = stain.r;

    if (stain.kind === 'cocoa') {
      // Rich cocoa splash + downward drip streaks!
      const colors = ['#6b3e26', '#7d4a2d', '#542f1c', '#8f5938'];
      for (let dy = -r; dy <= r; dy += step) {
        for (let dx = -r; dx <= r; dx += step) {
          const dist = Math.hypot(dx, dy);
          const wobble = Math.sin(dx * 0.18) * 5 + Math.cos(dy * 0.2) * 5;
          if (dist < r * 0.78 + wobble) {
            particles.push({
              x: stain.x + dx,
              y: stain.y + dy,
              size: step,
              col: colors[Math.floor(Math.random() * colors.length)],
              alpha: stain.hp,
              maxAlpha: stain.hp,
            });
          }
        }
      }
      // Classic cocoa drips running down the white wall
      for (let d = 0; d < 3; d++) {
        const dripX = stain.x - r * 0.4 + d * r * 0.4;
        const dripLen = 14 + Math.floor(Math.random() * 18);
        for (let dy = 0; dy < dripLen; dy += step) {
          particles.push({
            x: dripX,
            y: stain.y + r * 0.65 + dy,
            size: step - 1,
            col: '#6b3e26',
            alpha: stain.hp * 0.9,
            maxAlpha: stain.hp * 0.9,
          });
        }
      }
    } else if (stain.kind === 'hand') {
      // Cute tiny kid handprint (palm + 5 little fingers)
      const col = '#b85346';
      for (let dy = -10; dy <= 10; dy += 5) {
        for (let dx = -10; dx <= 10; dx += 5) {
          if (Math.hypot(dx, dy) < 11) {
            particles.push({
              x: stain.x + dx,
              y: stain.y + dy + 4,
              size: 5,
              col,
              alpha: stain.hp,
              maxAlpha: stain.hp,
            });
          }
        }
      }
      const fingers = [
        [-12, -4], [-7, -12], [-1, -15], [6, -13], [11, -7],
      ];
      for (const [fx, fy] of fingers) {
        particles.push({ x: stain.x + fx, y: stain.y + fy, size: 5, col, alpha: stain.hp, maxAlpha: stain.hp });
        particles.push({ x: stain.x + fx * 0.7, y: stain.y + fy * 0.5, size: 5, col, alpha: stain.hp, maxAlpha: stain.hp });
      }
    } else if (stain.kind === 'marker') {
      // Bright purple/blue marker zig-zag scribble
      const col = '#4a69bd';
      for (let t = -22; t <= 22; t += 4) {
        const sx = stain.x + t;
        const sy = stain.y + Math.sin(t * 0.28) * 14;
        particles.push({
          x: sx,
          y: sy,
          size: 5,
          col,
          alpha: stain.hp,
          maxAlpha: stain.hp,
        });
      }
    } else {
      // Berry jam smudge
      const colors = ['#a8385d', '#c44569', '#8c2a49'];
      for (let dy = -r; dy <= r; dy += step) {
        for (let dx = -r; dx <= r; dx += step) {
          if (Math.hypot(dx, dy) < r * 0.72) {
            particles.push({
              x: stain.x + dx,
              y: stain.y + dy,
              size: step,
              col: colors[Math.floor(Math.random() * colors.length)],
              alpha: stain.hp,
              maxAlpha: stain.hp,
            });
          }
        }
      }
    }
  }

  function loadWave(idx) {
    waveIdx = idx;
    waveTransition = false;
    particles = [];
    const wave = WAVES[idx];
    waveTitleEl.textContent = `🫧 ${wave.title}`;
    quipEl.textContent = wave.quip;
    for (const s of wave.stains) {
      addStainBlobs(s);
    }
    totalWeight = particles.reduce((acc, p) => acc + p.maxAlpha, 0) || 1;
    updateCleanUI();
  }

  function getCleanPercent() {
    const rem = particles.reduce((acc, p) => acc + Math.max(0, p.alpha), 0);
    return Math.min(100, Math.round((1 - rem / totalWeight) * 100));
  }

  function updateCleanUI() {
    cleanPctEl.textContent = `Чистота: ${getCleanPercent()}%`;
  }

  function scrubAt(gx, gy) {
    if (finished || waveTransition) return;
    let scrubbedAny = false;
    const spongeRadius = 24;

    for (const p of particles) {
      if (p.alpha <= 0) continue;
      const dist = Math.hypot(p.x - gx, p.y - gy);
      if (dist < spongeRadius) {
        const power = (1 - dist / spongeRadius) * 0.28;
        p.alpha = Math.max(0, p.alpha - power);
        scrubbedAny = true;
      }
    }

    // Spawn satisfying soap bubbles
    if (Math.random() < 0.65) {
      bubbles.push({
        x: gx + (Math.random() - 0.5) * 20,
        y: gy + (Math.random() - 0.5) * 14,
        vx: (Math.random() - 0.5) * 0.6,
        vy: -0.4 - Math.random() * 0.7,
        r: 2 + Math.random() * 3,
        life: 1.0,
      });
    }

    if (scrubbedAny) {
      if (tick - lastScrubSound > 10) {
        lastScrubSound = tick;
        sound.ensureContext();
        sound.playPianoNote(720 + Math.random() * 240, 0.05, 0.03);
      }
      updateCleanUI();

      if (getCleanPercent() >= 96) {
        // Clear remaining tiny specks cleanly
        for (const p of particles) p.alpha = 0;
        updateCleanUI();
        waveTransition = true;

        if (waveIdx + 1 < WAVES.length) {
          sound.playChime();
          quipEl.textContent =
            waveIdx === 0
              ? '✨ Идеально чисто! Стоп… кто-то топает по коридору с кружкой…'
              : '✨ Почти спасли ремонт! Подожди… «МАМ, Я СЛУЧАЙНО!!»';
          window.setTimeout(() => {
            sound.playWrong();
            loadWave(waveIdx + 1);
          }, 1150);
        } else {
          finished = true;
          sound.playStarUnlocked();
          quipEl.textContent = '✨ БЕЛАЯ СТЕНА СПАСЕНА! Свежий ремонт сияет (хотя бы до завтра)!';
          for (let i = 0; i < 18; i++) {
            sparkles.push({
              x: 30 + Math.random() * (W - 60),
              y: 25 + Math.random() * (H - 70),
              phase: Math.random() * Math.PI * 2,
            });
          }
          onWin();
        }
      }
    }
  }

  function drawSponge(x, y) {
    ctx.save();
    ctx.translate(Math.round(x), Math.round(y));
    const tilt = pointer.down ? Math.sin(tick * 0.5) * 0.14 : 0;
    ctx.rotate(tilt);

    // Shadow
    ctx.fillStyle = 'rgba(30, 35, 50, 0.22)';
    ctx.fillRect(-13, -6, 28, 17);

    // Blue scrubbing top layer
    ctx.fillStyle = '#3b82c4';
    ctx.fillRect(-14, -9, 28, 5);

    // Bright yellow kitchen sponge body
    ctx.fillStyle = '#f5cc4c';
    ctx.fillRect(-14, -4, 28, 12);
    ctx.fillStyle = '#e0ae34';
    ctx.fillRect(-10, 0, 3, 2);
    ctx.fillRect(4, -2, 3, 2);
    ctx.fillRect(-2, 4, 3, 2);
    ctx.fillRect(8, 3, 2, 2);

    ctx.restore();
  }

  function render() {
    ctx.imageSmoothingEnabled = false;

    // 1. Freshly painted warm snowy-white apartment wall
    const wallGrad = ctx.createLinearGradient(0, 0, 0, H);
    wallGrad.addColorStop(0, '#fbf9f3');
    wallGrad.addColorStop(0.85, '#f2eee4');
    wallGrad.addColorStop(1, '#e6e0d3');
    ctx.fillStyle = wallGrad;
    ctx.fillRect(0, 0, W, H);

    // Subtle cozy wall lamp glow from top left
    const lamp = ctx.createRadialGradient(48, 20, 8, 48, 20, 180);
    lamp.addColorStop(0, 'rgba(255, 240, 198, 0.35)');
    lamp.addColorStop(1, 'rgba(255, 240, 198, 0)');
    ctx.fillStyle = lamp;
    ctx.fillRect(0, 0, W, H);

    // Tiny framed botanical/lion illustration on upper-left wall for homey vibe
    ctx.fillStyle = '#7c5942';
    ctx.fillRect(22, 20, 34, 42);
    ctx.fillStyle = '#fffaf0';
    ctx.fillRect(25, 23, 28, 36);
    ctx.fillStyle = '#d98c45';
    ctx.fillRect(34, 34, 10, 10);
    ctx.fillStyle = '#3d7068';
    ctx.fillRect(32, 46, 14, 6);

    // Crisp white wooden baseboard & warm parquet floor strip
    ctx.fillStyle = '#dcd6c8';
    ctx.fillRect(0, H - 30, W, 3);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, H - 27, W, 13);
    ctx.fillStyle = '#9c7858';
    ctx.fillRect(0, H - 14, W, 14);
    ctx.fillStyle = '#826145';
    ctx.fillRect(0, H - 14, W, 2);

    // 2. Stain pixels
    for (const p of particles) {
      if (p.alpha <= 0.02) continue;
      ctx.globalAlpha = Math.min(1, p.alpha);
      ctx.fillStyle = p.col;
      ctx.fillRect(Math.round(p.x - p.size / 2), Math.round(p.y - p.size / 2), p.size, p.size);
    }
    ctx.globalAlpha = 1;

    // 3. Soap bubbles
    for (const b of bubbles) {
      ctx.strokeStyle = `rgba(110, 195, 235, ${(b.life * 0.9).toFixed(2)})`;
      ctx.fillStyle = `rgba(255, 255, 255, ${(b.life * 0.55).toFixed(2)})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // 4. Victory golden cleanliness sparkles
    if (finished) {
      for (const s of sparkles) {
        const a = 0.4 + 0.6 * Math.abs(Math.sin(tick * 0.08 + s.phase));
        ctx.fillStyle = `rgba(244, 194, 76, ${a.toFixed(2)})`;
        ctx.fillRect(Math.round(s.x - 4), Math.round(s.y), 9, 1);
        ctx.fillRect(Math.round(s.x), Math.round(s.y - 4), 1, 9);
      }
      ctx.fillStyle = 'rgba(20, 26, 46, 0.88)';
      ctx.fillRect(58, 86, 304, 62);
      ctx.strokeStyle = '#f4cf7a';
      ctx.lineWidth = 2;
      ctx.strokeRect(58, 86, 304, 62);
      ctx.fillStyle = '#ffe8a8';
      ctx.textAlign = 'center';
      ctx.font = '10px "Press Start 2P", monospace';
      ctx.fillText('СТЕНА СИЯЕТ БЕЛИЗНОЙ!', W / 2, 114);
      ctx.font = '7px "Press Start 2P", monospace';
      ctx.fillText('РЕМОНТ СПАСЁН (ПОКА ЧТО)', W / 2, 134);
    }

    // 5. Sponge cursor
    if (pointer.inside && !finished) {
      drawSponge(pointer.x, pointer.y);
    }
  }

  function loop() {
    tick++;
    // Update soap bubbles
    bubbles = bubbles.filter((b) => {
      b.x += b.vx;
      b.y += b.vy;
      b.life -= 0.028;
      return b.life > 0;
    });
    render();
    rafId = requestAnimationFrame(loop);
  }

  function toCanvasCoords(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * W,
      y: ((e.clientY - rect.top) / rect.height) * H,
    };
  }

  canvas.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    canvas.setPointerCapture(e.pointerId);
    const pt = toCanvasCoords(e);
    pointer.x = pt.x;
    pointer.y = pt.y;
    pointer.down = true;
    pointer.inside = true;
    scrubAt(pt.x, pt.y);
  });

  canvas.addEventListener('pointermove', (e) => {
    const pt = toCanvasCoords(e);
    pointer.x = pt.x;
    pointer.y = pt.y;
    pointer.inside = true;
    if (pointer.down) {
      scrubAt(pt.x, pt.y);
    }
  });

  canvas.addEventListener('pointerup', () => {
    pointer.down = false;
  });

  canvas.addEventListener('pointerleave', () => {
    pointer.inside = false;
    pointer.down = false;
  });

  loadWave(0);
  loop();

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
  };
}
