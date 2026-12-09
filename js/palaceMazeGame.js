// Moscow Palace of Pioneers Corridor Maze Mini-Game (Station 9 — 9 декабря)
// Collect 3 modernist badges (Winter Garden 🌴, Planetarium 🔭, 1962 Mosaic 🎨),
// dodge the patrolling Palace Watchwoman's flashlight, grab coffee speed-boosts,
// and lead Nikita & Paper Lion to the Vorobyovy Gory Exit!

import { sound } from './audio.js';

const COLS = 19;
const ROWS = 13;
const TILE = 36;
const W = COLS * TILE; // 684
const H = ROWS * TILE; // 468

// 19x13 handcrafted modernist Palace floorplan (100% solvable, multiple fun loops!)
// '#' = modernist wall/glass partition, '.' = parquet corridor
// 'S' = Start, 'E' = Vorobyovy Gory Exit
// '1' = Winter Garden Badge, '2' = Planetarium Badge, '3' = Mosaic 1962 Badge
// 'C' = Coffee Speed Boost
const MAP_TEMPLATE = [
  '###################',
  '#S..#.....#...2...#',
  '#.#.#.###.#.#####.#',
  '#.#...#...#.....#.#',
  '#.#####.###.###.#.#',
  '#.....#.#C..#...#.#',
  '###.#.#.#####.###.#',
  '#...#.#.....#.....#',
  '#.###.#####.###.###',
  '#1..#...3...#...C.#',
  '#.#.#######.#.###.#',
  '#.#.........#....E#',
  '###################',
];

export function mountPalaceMazeGame(container, onWin) {
  container.innerHTML = '';

  const shell = document.createElement('div');
  shell.className = 'palace-maze-shell';
  shell.innerHTML = `
    <div class="palace-maze-top">
      <div class="palace-maze-title">🏛️ ЛАБИРИНТ ДВОРЦА ПИОНЕРОВ · 1962</div>
      <div class="palace-maze-badges" id="maze-badges">
        <span class="maze-badge" id="mb-1">🌴 Зимний сад</span>
        <span class="maze-badge" id="mb-2">🔭 Планетарий</span>
        <span class="maze-badge" id="mb-3">🎨 Мозаика 62</span>
      </div>
    </div>
    <canvas class="palace-maze-canvas" width="${W}" height="${H}"></canvas>
    <div class="palace-maze-bottom">
      <div class="palace-maze-log" id="maze-log">
        Собери все 3 значка Дворца и выведи Никиту к выходу на Воробьёвы горы! (WASD / Стрелки или клик по коридору)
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
  };

  let grid = [];
  let startCell = { c: 1, r: 1 };
  let exitCell = { c: 17, r: 11 };
  let badges = [];
  let coffees = [];
  let visited = new Set();
  let player = { c: 1, r: 1, x: 1.5 * TILE, y: 1.5 * TILE, dir: 1, boostTimer: 0, stunned: 0 };
  let nikitaTrail = { x: 1.5 * TILE, y: 1.5 * TILE };
  let clickPath = [];
  let guards = [];
  let keys = {};
  let moveCooldown = 0;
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

  function initMaze() {
    grid = MAP_TEMPLATE.map((row) => row.split(''));
    badges = [];
    coffees = [];
    visited = new Set();
    clickPath = [];
    won = false;
    moveCooldown = 0;

    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const ch = grid[r][c];
        if (ch === 'S') startCell = { c, r };
        if (ch === 'E') exitCell = { c, r };
        if (ch === '1') badges.push({ id: 1, c, r, icon: '🌴', name: 'Зимний сад', got: false });
        if (ch === '2') badges.push({ id: 2, c, r, icon: '🔭', name: 'Планетарий', got: false });
        if (ch === '3') badges.push({ id: 3, c, r, icon: '🎨', name: 'Мозаика 1962', got: false });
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

    // Two gentle patrolling Palace watchwomen along open hallways!
    guards = [
      {
        waypoints: [
          { c: 7, r: 7 },
          { c: 11, r: 7 },
          { c: 11, r: 5 },
          { c: 9, r: 5 },
          { c: 9, r: 3 },
          { c: 7, r: 3 },
          { c: 7, r: 7 },
        ],
        wpIdx: 0,
        x: 7.5 * TILE,
        y: 7.5 * TILE,
        vx: 1,
        vy: 0,
        speed: 1.05,
      },
      {
        waypoints: [
          { c: 13, r: 11 },
          { c: 13, r: 9 },
          { c: 16, r: 9 },
          { c: 13, r: 9 },
          { c: 13, r: 7 },
          { c: 17, r: 7 },
          { c: 17, r: 3 },
          { c: 13, r: 3 },
          { c: 13, r: 7 },
          { c: 13, r: 11 },
        ],
        wpIdx: 0,
        x: 13.5 * TILE,
        y: 11.5 * TILE,
        vx: 0,
        vy: -1,
        speed: 1.0,
      },
    ];

    updateBadgeUI();
    setLog('Собери 3 значка (🌴 🔭 🎨), обходи луч фонарика Вахтёрши и беги к выходу справа внизу!');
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

  function stepToCell(nc, nr) {
    if (isWall(nc, nr)) return false;
    if (nc > player.c) player.dir = 1;
    else if (nc < player.c) player.dir = -1;
    player.c = nc;
    player.r = nr;
    visited.add(`${nc},${nr}`);

    // Check badges
    for (const b of badges) {
      if (!b.got && b.c === nc && b.r === nr) {
        b.got = true;
        sound.playStarUnlocked();
        updateBadgeUI();
        const left = badges.filter((x) => !x.got).length;
        if (left === 0) {
          setLog(`✨ Все 3 значка собраны! Выход на Воробьёвы горы 🚪 (справа внизу) ОТКРЫТ!`);
        } else {
          setLog(`${b.icon} Найден значок «${b.name}»! Никита: «Ого, я тут уже был! — Нет, не был!» (Осталось: ${left})`);
        }
      }
    }

    // Check coffee boosts
    for (const cf of coffees) {
      if (!cf.got && cf.c === nc && cf.r === nr) {
        cf.got = true;
        player.boostTimer = 240;
        sound.playChime();
        setLog('☕ Кофе из автомата Дворца! Турбо-скорость на пару секунд!');
      }
    }

    // Check Exit
    if (nc === exitCell.c && nr === exitCell.r) {
      if (allBadgesCollected()) {
        won = true;
        sound.playStarUnlocked();
        setLog('🏆 ВЫБРАЛИСЬ! Свежий воздух Воробьёвых гор — прямо как на вашей первой прогулке! ★');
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

    // Smooth visual interpolation toward logical grid cell
    const tx = (player.c + 0.5) * TILE;
    const ty = (player.r + 0.5) * TILE;
    player.x += (tx - player.x) * 0.36;
    player.y += (ty - player.y) * 0.36;
    nikitaTrail.x += (player.x - player.dir * 12 - nikitaTrail.x) * 0.14;
    nikitaTrail.y += (player.y + 2 - nikitaTrail.y) * 0.14;

    if (moveCooldown > 0) moveCooldown--;

    // Keyboard or click-path movement
    if (moveCooldown === 0 && player.stunned === 0) {
      let dc = 0;
      let dr = 0;
      if (keys['ArrowLeft'] || keys['KeyA']) dc = -1;
      else if (keys['ArrowRight'] || keys['KeyD']) dc = 1;
      else if (keys['ArrowUp'] || keys['KeyW']) dr = -1;
      else if (keys['ArrowDown'] || keys['KeyS']) dr = 1;

      const delay = player.boostTimer > 0 ? 5 : 8;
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

    // Update patrolling Palace watchwomen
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

      // Catch check (gentle bounce back to start without losing badges!)
      if (player.stunned === 0 && Math.hypot(player.x - g.x, player.y - g.y) < 18) {
        sound.playWrong();
        player.c = startCell.c;
        player.r = startCell.r;
        player.x = (startCell.c + 0.5) * TILE;
        player.y = (startCell.r + 0.5) * TILE;
        player.stunned = 28;
        clickPath = [];
        setLog('🔦 Вахтёрша: «Молодые люди, пропуск предъявите! Бегом к входу!» (Значки остались при тебе!)');
      }
    }
  }

  function render() {
    ctx.clearRect(0, 0, W, H);

    // 1. Draw modernist Palace floor & walls
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const x = c * TILE;
        const y = r * TILE;
        if (grid[r][c] === '#') {
          // 1962 Soviet modernist travertine & glass-block wall
          ctx.fillStyle = '#2d3948';
          ctx.fillRect(x, y, TILE, TILE);
          ctx.fillStyle = '#3f5063';
          ctx.fillRect(x + 2, y + 2, TILE - 4, TILE - 6);
          ctx.fillStyle = '#53677d';
          ctx.fillRect(x + 3, y + 3, TILE - 6, 4);
        } else {
          // Warm herringbone-toned Soviet Palace parquet!
          ctx.fillStyle = (c + r) % 2 === 0 ? '#e3d5bc' : '#d9c9ac';
          ctx.fillRect(x, y, TILE, TILE);
          // Subtle visited breadcrumb dot
          if (visited.has(`${c},${r}`)) {
            ctx.fillStyle = 'rgba(46, 125, 92, 0.22)';
            ctx.beginPath();
            ctx.arc(x + TILE / 2, y + TILE / 2, 3, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    }

    // 2. Exit door tile (Vorobyovy Gory!)
    const ex = exitCell.c * TILE;
    const ey = exitCell.r * TILE;
    const unlocked = allBadgesCollected();
    ctx.fillStyle = unlocked ? '#2a9d6a' : '#7a3e3e';
    ctx.fillRect(ex + 2, ey + 2, TILE - 4, TILE - 4);
    ctx.strokeStyle = unlocked ? '#a5ffd6' : '#f2b880';
    ctx.lineWidth = 2;
    ctx.strokeRect(ex + 3, ey + 3, TILE - 6, TILE - 6);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 10px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(unlocked ? 'ВЫХОД' : '🔒', ex + TILE / 2, ey + TILE / 2 + 4);

    // 3. Collectible Badges & Coffees
    const bob = Math.sin(tick * 0.1) * 2.5;
    ctx.font = '18px sans-serif';
    ctx.textAlign = 'center';
    for (const b of badges) {
      if (b.got) continue;
      const bx = (b.c + 0.5) * TILE;
      const by = (b.r + 0.5) * TILE;
      ctx.fillStyle = 'rgba(255, 214, 102, 0.35)';
      ctx.beginPath();
      ctx.arc(bx, by, 13 + Math.sin(tick * 0.12) * 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillText(b.icon, bx, by + 6 + bob);
    }
    for (const cf of coffees) {
      if (cf.got) continue;
      ctx.fillText('☕', (cf.c + 0.5) * TILE, (cf.r + 0.5) * TILE + 6 + bob);
    }

    // 4. Patrolling Watchwomen with golden flashlight cone!
    for (const g of guards) {
      ctx.save();
      ctx.translate(g.x, g.y);
      const ang = Math.atan2(g.vy, g.vx);
      ctx.fillStyle = 'rgba(255, 232, 128, 0.28)';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, 44, ang - 0.45, ang + 0.45);
      ctx.closePath();
      ctx.fill();

      // Watchwoman sprite
      ctx.fillStyle = '#3b2e4d';
      ctx.beginPath();
      ctx.arc(0, 0, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f2cfb8';
      ctx.beginPath();
      ctx.arc(0, -3, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffe066';
      ctx.font = '11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🔦', 0, 14);
      ctx.restore();
    }

    // 5. Nikita following right behind Anya
    ctx.save();
    ctx.translate(nikitaTrail.x, nikitaTrail.y);
    ctx.fillStyle = '#6c7a89';
    ctx.beginPath();
    ctx.arc(0, 2, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f2cfb8';
    ctx.beginPath();
    ctx.arc(0, -4, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#c9a679';
    ctx.fillRect(-5, -10, 10, 4);
    ctx.restore();

    // 6. Anya (with her emerald-crimson elf hat!)
    ctx.save();
    ctx.translate(player.x, player.y);
    if (player.boostTimer > 0) {
      ctx.strokeStyle = '#ffd166';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 14, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.fillStyle = '#255c42';
    ctx.beginPath();
    ctx.arc(0, 2, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f2cfb8';
    ctx.beginPath();
    ctx.arc(0, -4, 6.5, 0, Math.PI * 2);
    ctx.fill();
    // Velvet elf hat
    ctx.fillStyle = '#194a34';
    ctx.fillRect(-6, -12, 12, 4);
    ctx.fillStyle = '#c84238';
    ctx.fillRect(-6, -9, 12, 2);
    ctx.fillStyle = '#ffd166';
    ctx.fillRect(6, -10, 2, 2);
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
