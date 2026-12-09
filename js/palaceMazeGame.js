// Moscow Palace of Pioneers LARGE Corridor Maze Mini-Game (27x19, 5 Badges, 3 Flashlight Watchwomen!)
// Station 9 (9 декабря): Collect all 5 modernist Palace badges, dodge the patrolling watchwomen's
// flashlight cones, grab coffee speed-boosts, and lead Nikita to the Vorobyovy Gory Exit!

import { sound } from './audio.js';

const COLS = 27;
const ROWS = 19;
const TILE = 28;
const W = COLS * TILE; // 756
const H = ROWS * TILE; // 532

// 27x19 sprawling Soviet-modernist Palace floorplan (100% BFS-verified solvable with plenty of bypass loops!)
// '#' = wall, '.' = corridor, 'S' = Start, 'E' = Exit
// '1'..'5' = 5 Palace Badges, 'C' = Coffee Speed Boost
const MAP_TEMPLATE = [
  '###########################',
  '#S#...#.......#.....#..2..#',
  '#.#.#.#.#####.###.#.#####.#',
  '#...#...#...#.....#.#.....#',
  '###.#.#.###.#######.#.###.#',
  '#...#..C#...#.....#.#...#.#',
  '#.#####.#.#.#.#.#.#.###.###',
  '#.#.......#.#.#.#.#...#...#',
  '#.#.###.###.#.#.#.###.###.#',
  '#1#.#.#...#.#3#.....#.....#',
  '#.#.#.###.#.#.#######.###.#',
  '#...#...#.#...#.....#.....#',
  '#.###.#.#.#####.###.#.#####',
  '#.#..C#.#.......#...#.#C..#',
  '#.#.#.#.#########.###.#.###',
  '#...#.#...#.....#..5..#...#',
  '#####.###.#.#.#.#########.#',
  '#..4........#............E#',
  '###########################',
];

export function mountPalaceMazeGame(container, onWin) {
  container.innerHTML = '';

  const shell = document.createElement('div');
  shell.className = 'palace-maze-shell';
  shell.innerHTML = `
    <div class="palace-maze-top">
      <div class="palace-maze-title">🏛️ БОЛЬШОЙ ЛАБИРИНТ ДВОРЦА ПИОНЕРОВ · 1962</div>
      <div class="palace-maze-badges" id="maze-badges">
        <span class="maze-badge" id="mb-1">🌴 Зимний сад</span>
        <span class="maze-badge" id="mb-2">🔭 Планетарий</span>
        <span class="maze-badge" id="mb-3">🎨 Мозаика</span>
        <span class="maze-badge" id="mb-4">✈️ Авиамодели</span>
        <span class="maze-badge" id="mb-5">🎭 Зал</span>
      </div>
    </div>
    <canvas class="palace-maze-canvas" width="${W}" height="${H}"></canvas>
    <div class="palace-maze-bottom">
      <div class="palace-maze-log" id="maze-log">
        Собери все 5 значков, избегай лучей фонариков Вахтёрш и выберись к выходу справа внизу! (WASD / Стрелки или клик)
      </div>
      <button type="button" class="palace-maze-reset" id="maze-reset">↺ Заново</button>
    </div>
  `;
  container.appendChild(shell);

  const canvas = shell.querySelector('.palace-maze-canvas');
  const ctx = canvas.getContext('2d');
  const logEl = shell.querySelector('#maze-log');
  const resetBtn = shell.querySelector('#maze-reset');
  const badgeEls = {
    1: shell.querySelector('#mb-1'),
    2: shell.querySelector('#mb-2'),
    3: shell.querySelector('#mb-3'),
    4: shell.querySelector('#mb-4'),
    5: shell.querySelector('#mb-5'),
  };

  let grid = [];
  let startCell = { c: 1, r: 1 };
  let exitCell = { c: 25, r: 17 };
  let badges = [];
  let coffees = [];
  let visited = new Set();
  let revealed = new Set();
  let player = { c: 1, r: 1, x: 1.5 * TILE, y: 1.5 * TILE, dir: 1, boostTimer: 0, stunned: 0 };
  let nikitaTrail = { x: 1.5 * TILE, y: 1.5 * TILE };
  let clickPath = [];
  let guards = [];
  let keys = {};
  let moveCooldown = 0;
  let caughtCount = 0;
  let won = false;
  let tick = 0;
  let rafId = null;

  function setLog(text) {
    logEl.textContent = text;
  }

  function isWall(c, r) {
    if (c < 0 || c >= COLS || r < 0 || r >= ROWS) return true;
    return grid[r][c] === '#';
  }

  function revealAround(cc, cr) {
    for (let dr = -3; dr <= 3; dr++) {
      for (let dc = -3; dc <= 3; dc++) {
        if (dc * dc + dr * dr <= 11) {
          const nc = cc + dc;
          const nr = cr + dr;
          if (nc >= 0 && nc < COLS && nr >= 0 && nr < ROWS) {
            revealed.add(`${nc},${nr}`);
          }
        }
      }
    }
  }

  function initMaze() {
    grid = MAP_TEMPLATE.map((row) => row.split(''));
    badges = [];
    coffees = [];
    visited = new Set();
    revealed = new Set();
    clickPath = [];
    won = false;
    caughtCount = 0;
    moveCooldown = 0;

    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const ch = grid[r][c];
        if (ch === 'S') startCell = { c, r };
        if (ch === 'E') exitCell = { c, r };
        if (ch === '1') badges.push({ id: 1, c, r, icon: '🌴', name: 'Зимний сад', got: false });
        if (ch === '2') badges.push({ id: 2, c, r, icon: '🔭', name: 'Планетарий', got: false });
        if (ch === '3') badges.push({ id: 3, c, r, icon: '🎨', name: 'Мозаика 1962', got: false });
        if (ch === '4') badges.push({ id: 4, c, r, icon: '✈️', name: 'Авиамодельный кружок', got: false });
        if (ch === '5') badges.push({ id: 5, c, r, icon: '🎭', name: 'Концертный зал', got: false });
        if (ch === 'C') coffees.push({ c, r, got: false });
      }
    }

    player = {
      c: startCell.c,
      r: startCell.r,
      x: (startCell.c + 0.5) * TILE,
      y: (startCell.r + 0.5) * TILE,
      dir: 1,
      boostTimer: 0,
      stunned: 0,
    };
    nikitaTrail = { x: player.x, y: player.y };
    visited.add(`${player.c},${player.r}`);
    revealAround(player.c, player.r);

    // 3 patrolling Palace Watchwomen using BFS corridor routes (guaranteed zero wall-clipping!)
    const makeGuard = (sc, sr, tc, tr, speed) => {
      const fwd = [{ c: sc, r: sr }, ...findPath(sc, sr, tc, tr)];
      const back = [...fwd].reverse().slice(1);
      const wps = [...fwd, ...back];
      return {
        waypoints: wps,
        wpIdx: 1 % wps.length,
        x: (sc + 0.5) * TILE,
        y: (sr + 0.5) * TILE,
        vx: 1,
        vy: 0,
        speed,
      };
    };

    guards = [
      makeGuard(11, 1, 17, 3, 0.86),  // North-Center & Planetarium approach (plenty of room from Start!)
      makeGuard(7, 11, 13, 17, 0.84), // Center & South-West halls
      makeGuard(19, 5, 21, 15, 0.90), // East & Concert Hall wing
    ];

    updateBadgeUI();
    setLog('Собери все 5 значков Дворца (🌴 🔭 🎨 ✈️ 🎭), не попадайся в лучи фонариков Вахтёрш и найди выход 🚪!');
  }

  function updateBadgeUI() {
    for (const b of badges) {
      const el = badgeEls[b.id];
      if (!el) continue;
      if (b.got) el.classList.add('collected');
      else el.classList.remove('collected');
    }
  }

  function allBadgesCollected() {
    return badges.every((b) => b.got);
  }

  // BFS pathfinding for smooth mouse-click navigation!
  function findPath(sc, sr, tc, tr) {
    if (isWall(tc, tr)) return [];
    const q = [{ c: sc, r: sr }];
    const prev = new Map();
    const key = (c, r) => `${c},${r}`;
    prev.set(key(sc, sr), null);

    while (q.length > 0) {
      const cur = q.shift();
      if (cur.c === tc && cur.r === tr) break;
      for (const [dc, dr] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ]) {
        const nc = cur.c + dc;
        const nr = cur.r + dr;
        const k = key(nc, nr);
        if (!isWall(nc, nr) && !prev.has(k)) {
          prev.set(k, cur);
          q.push({ c: nc, r: nr });
        }
      }
    }

    if (!prev.has(key(tc, tr))) return [];
    const path = [];
    let cur = { c: tc, r: tr };
    while (cur && !(cur.c === sc && cur.r === sr)) {
      path.unshift(cur);
      cur = prev.get(key(cur.c, cur.r));
    }
    return path;
  }

  function hasLineOfSight(x1, y1, x2, y2) {
    const steps = 8;
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      const sx = x1 + (x2 - x1) * t;
      const sy = y1 + (y2 - y1) * t;
      if (isWall(Math.floor(sx / TILE), Math.floor(sy / TILE))) return false;
    }
    return true;
  }

  function stepToCell(nc, nr) {
    if (isWall(nc, nr)) return false;
    if (nc > player.c) player.dir = 1;
    else if (nc < player.c) player.dir = -1;
    player.c = nc;
    player.r = nr;
    visited.add(`${nc},${nr}`);
    revealAround(nc, nr);

    // Check badges
    for (const b of badges) {
      if (!b.got && b.c === nc && b.r === nr) {
        b.got = true;
        sound.playStarUnlocked();
        updateBadgeUI();
        const left = badges.filter((x) => !x.got).length;
        if (left === 0) {
          setLog('✨ Все 5 значков собраны! Дверь «ВЫХОД» (справа внизу) ОТКРЫТА — бегом на Воробьёвы горы!');
        } else {
          setLog(`${b.icon} Значок «${b.name}» найден! Осталось найти: ${left} шт.`);
        }
      }
    }

    // Check coffee boosts
    for (const cf of coffees) {
      if (!cf.got && cf.c === nc && cf.r === nr) {
        cf.got = true;
        player.boostTimer = 260;
        sound.playChime();
        setLog('☕ Кофе из автомата Дворца! Турбо-скорость включена!');
      }
    }

    // Check Exit
    if (nc === exitCell.c && nr === exitCell.r) {
      if (allBadgesCollected()) {
        won = true;
        sound.playStarUnlocked();
        setLog('🏆 ВЫБРАЛИСЬ ИЗ ОГРОМНОГО ЛАБИРИНТА! Свежий воздух Воробьёвых гор — прямо как в первую прогулку! ★');
        if (onWin) onWin();
      } else {
        const left = badges.filter((x) => !x.got).length;
        sound.playWrong();
        setLog(`🚪 Дверь закрыта! Нужно собрать ещё ${left} знач. Дворца пионеров.`);
      }
    }
    return true;
  }

  function update() {
    tick++;
    if (won) return;

    if (player.boostTimer > 0) player.boostTimer--;
    if (player.stunned > 0) player.stunned--;

    const tx = (player.c + 0.5) * TILE;
    const ty = (player.r + 0.5) * TILE;
    player.x += (tx - player.x) * 0.38;
    player.y += (ty - player.y) * 0.38;
    nikitaTrail.x += (player.x - player.dir * 10 - nikitaTrail.x) * 0.15;
    nikitaTrail.y += (player.y + 2 - nikitaTrail.y) * 0.15;

    if (moveCooldown > 0) moveCooldown--;

    if (moveCooldown === 0 && player.stunned === 0) {
      let dc = 0;
      let dr = 0;
      if (keys['ArrowLeft'] || keys['KeyA']) dc = -1;
      else if (keys['ArrowRight'] || keys['KeyD']) dc = 1;
      else if (keys['ArrowUp'] || keys['KeyW']) dr = -1;
      else if (keys['ArrowDown'] || keys['KeyS']) dr = 1;

      const delay = player.boostTimer > 0 ? 4 : 7;
      if (dc !== 0 || dr !== 0) {
        clickPath = [];
        if (stepToCell(player.c + dc, player.r + dr)) {
          moveCooldown = delay;
        }
      } else if (clickPath.length > 0) {
        const next = clickPath.shift();
        if (stepToCell(next.c, next.r)) {
          moveCooldown = delay;
        } else {
          clickPath = [];
        }
      }
    }

    // Update patrolling Palace watchwomen + real flashlight cone detection!
    for (const g of guards) {
      const target = g.waypoints[g.wpIdx];
      const gx = (target.c + 0.5) * TILE;
      const gy = (target.r + 0.5) * TILE;
      const dx = gx - g.x;
      const dy = gy - g.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 2) {
        g.wpIdx = (g.wpIdx + 1) % g.waypoints.length;
      } else {
        g.vx = dx / dist;
        g.vy = dy / dist;
        g.x += g.vx * g.speed;
        g.y += g.vy * g.speed;
      }

      if (player.stunned === 0) {
        const pdx = player.x - g.x;
        const pdy = player.y - g.y;
        const pDist = Math.hypot(pdx, pdy);

        // Caught either by bumping directly OR stepping right into the flashlight beam!
        let spotted = pDist < 14;
        if (!spotted && pDist < 38 && hasLineOfSight(g.x, g.y, player.x, player.y)) {
          const dot = (pdx * g.vx + pdy * g.vy) / pDist;
          if (dot > 0.88) spotted = true;
        }

        if (spotted) {
          caughtCount++;
          sound.playWrong();
          player.c = startCell.c;
          player.r = startCell.r;
          player.x = (startCell.c + 0.5) * TILE;
          player.y = (startCell.r + 0.5) * TILE;
          player.stunned = 30;
          clickPath = [];
          setLog(`🔦 Вахтёрша поймала в луч фонарика (раз №${caughtCount}): «Пропуск предъявите!» (Собранные значки остались при тебе!)`);
        }
      }
    }
  }

  function render() {
    ctx.clearRect(0, 0, W, H);

    // 1. Draw modernist Palace floor & walls (unexplored areas slightly dimmed for evening mystery!)
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const x = c * TILE;
        const y = r * TILE;
        const isRev = revealed.has(`${c},${r}`);

        if (grid[r][c] === '#') {
          ctx.fillStyle = isRev ? '#2d3948' : '#1b232e';
          ctx.fillRect(x, y, TILE, TILE);
          ctx.fillStyle = isRev ? '#3f5063' : '#242e3d';
          ctx.fillRect(x + 2, y + 2, TILE - 4, TILE - 5);
          if (isRev) {
            ctx.fillStyle = '#53677d';
            ctx.fillRect(x + 3, y + 3, TILE - 6, 3);
          }
        } else {
          ctx.fillStyle = isRev
            ? (c + r) % 2 === 0
              ? '#e3d5bc'
              : '#d9c9ac'
            : (c + r) % 2 === 0
              ? '#787266'
              : '#6f695e';
          ctx.fillRect(x, y, TILE, TILE);
          if (visited.has(`${c},${r}`)) {
            ctx.fillStyle = 'rgba(46, 125, 92, 0.28)';
            ctx.beginPath();
            ctx.arc(x + TILE / 2, y + TILE / 2, 2.5, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    }

    // 2. Exit door tile
    const ex = exitCell.c * TILE;
    const ey = exitCell.r * TILE;
    const unlocked = allBadgesCollected();
    ctx.fillStyle = unlocked ? '#2a9d6a' : '#7a3e3e';
    ctx.fillRect(ex + 2, ey + 2, TILE - 4, TILE - 4);
    ctx.strokeStyle = unlocked ? '#a5ffd6' : '#f2b880';
    ctx.lineWidth = 2;
    ctx.strokeRect(ex + 2.5, ey + 2.5, TILE - 5, TILE - 5);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 8px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(unlocked ? 'ВЫХОД' : '🔒', ex + TILE / 2, ey + TILE / 2 + 3);

    // 3. Collectible Badges & Coffees (always glowing gently so you can plan your route!)
    const bob = Math.sin(tick * 0.1) * 2;
    ctx.font = '15px sans-serif';
    ctx.textAlign = 'center';
    for (const b of badges) {
      if (b.got) continue;
      const bx = (b.c + 0.5) * TILE;
      const by = (b.r + 0.5) * TILE;
      ctx.fillStyle = 'rgba(255, 214, 102, 0.36)';
      ctx.beginPath();
      ctx.arc(bx, by, 10.5 + Math.sin(tick * 0.12) * 1.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillText(b.icon, bx, by + 5 + bob);
    }
    for (const cf of coffees) {
      if (cf.got) continue;
      ctx.fillText('☕', (cf.c + 0.5) * TILE, (cf.r + 0.5) * TILE + 5 + bob);
    }

    // 4. Patrolling Watchwomen with visible stealth flashlight cones!
    for (const g of guards) {
      ctx.save();
      ctx.translate(g.x, g.y);
      const ang = Math.atan2(g.vy, g.vx);
      ctx.fillStyle = 'rgba(255, 224, 102, 0.30)';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, 38, ang - 0.36, ang + 0.36);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#3b2e4d';
      ctx.beginPath();
      ctx.arc(0, 0, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f2cfb8';
      ctx.beginPath();
      ctx.arc(0, -2.5, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = '9px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🔦', 0, 12);
      ctx.restore();
    }

    // 5. Nikita following right behind Anya
    ctx.save();
    ctx.translate(nikitaTrail.x, nikitaTrail.y);
    ctx.fillStyle = '#6c7a89';
    ctx.beginPath();
    ctx.arc(0, 2, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f2cfb8';
    ctx.beginPath();
    ctx.arc(0, -3, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#c9a679';
    ctx.fillRect(-4, -8, 8, 3);
    ctx.restore();

    // 6. Anya (with her velvet elf hat!)
    ctx.save();
    ctx.translate(player.x, player.y);
    if (player.boostTimer > 0) {
      ctx.strokeStyle = '#ffd166';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 12, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.fillStyle = '#255c42';
    ctx.beginPath();
    ctx.arc(0, 2, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f2cfb8';
    ctx.beginPath();
    ctx.arc(0, -3, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#194a34';
    ctx.fillRect(-5, -10, 10, 3.5);
    ctx.fillStyle = '#c84238';
    ctx.fillRect(-5, -7.5, 10, 2);
    ctx.fillStyle = '#ffd166';
    ctx.fillRect(5, -8.5, 2, 2);
    ctx.restore();
  }

  function loop() {
    update();
    render();
    rafId = requestAnimationFrame(loop);
  }

  function onKeyDown(e) {
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'KeyW', 'KeyA', 'KeyS', 'KeyD'].includes(e.code)) {
      e.preventDefault();
      keys[e.code] = true;
    }
  }
  function onKeyUp(e) {
    keys[e.code] = false;
  }

  canvas.addEventListener('click', (ev) => {
    if (won) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((ev.clientX - rect.left) / rect.width) * W;
    const y = ((ev.clientY - rect.top) / rect.height) * H;
    const tc = Math.floor(x / TILE);
    const tr = Math.floor(y / TILE);
    const p = findPath(player.c, player.r, tc, tr);
    if (p.length > 0) {
      clickPath = p;
    }
  });

  resetBtn.addEventListener('click', () => {
    sound.playChime();
    initMaze();
  });

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);

  initMaze();
  loop();

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('keyup', onKeyUp);
  };
}
