// Walkable Heroes of Might and Magic III (Rampart / Оплот) inspired Elven Realm (Station 8 — 8 декабря)
// Everyone becomes an Elf: Anya, Nikita (Elf Ranger), Paper Lion, and little Elf kids Marta & Lev!
// Classic HoMM3 map objects: Treasure Chest, Obelisk of Wisdom, Marta & Lev Elves, Dark Lord Boss at Castle Gate!

import { drawAnyaSprite, drawPaperLionSprite } from './sprites.js?v=49';

export function createElvenScene() {
  return {
    active: false,
    anya: { x: 76, y: 218, dir: 1, walkFrame: 0, walkTimer: 0, targetX: null, targetY: null, pending: null },
    nikita: { x: 52, y: 224, dir: 1, walkFrame: 0 },
    lion: { x: 96, y: 226 },
    chestOpened: false,
    obeliskVisited: false,
    nearSpot: null,
  };
}

export function enterElvenRealm(scene) {
  scene.active = true;
  scene.anya.x = 76;
  scene.anya.y = 218;
  scene.anya.targetX = null;
  scene.anya.targetY = null;
  scene.anya.pending = null;
  scene.nikita.x = 52;
  scene.nikita.y = 224;
  scene.lion.x = 96;
  scene.lion.y = 226;
}

export function getElvenHotspots(scene) {
  return [
    { id: 'kids', x: 186, y: 174, r: 38, label: 'Поговорить с эльфами Мартой и Львом 🧝‍♀️🧝‍♂️' },
    {
      id: 'chest',
      x: 138,
      y: 118,
      r: 30,
      label: scene.chestOpened ? 'Пустой сундук (сокровища уже твои!)' : 'Открыть сундук с сокровищами (HoMM3) 💰',
    },
    { id: 'obelisk', x: 298, y: 114, r: 30, label: 'Осмотреть Обелиск Мудрости 💎' },
    { id: 'boss', x: 398, y: 146, r: 64, label: 'Начать битву HoMM3 у замка Оплота ⚔️' },
    { id: 'portal', x: 56, y: 244, r: 30, label: 'Вернуться в портал на зимнюю дорогу 🌀' },
  ];
}

export function updateElvenScene(scene, keys, canMove, tick, onTriggerHotspot) {
  if (canMove) {
    let dx = 0;
    let dy = 0;
    if (keys['ArrowLeft'] || keys['KeyA']) dx -= 1;
    if (keys['ArrowRight'] || keys['KeyD']) dx += 1;
    if (keys['ArrowUp'] || keys['KeyW']) dy -= 1;
    if (keys['ArrowDown'] || keys['KeyS']) dy += 1;

    const a = scene.anya;
    const speed = 1.7;

    if (dx !== 0 || dy !== 0) {
      a.targetX = null;
      a.targetY = null;
      a.pending = null;
      const len = Math.hypot(dx, dy);
      dx = (dx / len) * speed;
      dy = (dy / len) * speed;
    } else if (a.targetX !== null && a.targetY !== null) {
      const distX = a.targetX - a.x;
      const distY = a.targetY - a.y;
      const dist = Math.hypot(distX, distY);
      if (dist <= 5) {
        a.targetX = null;
        a.targetY = null;
        if (a.pending) {
          const p = a.pending;
          a.pending = null;
          onTriggerHotspot(p);
        }
      } else {
        dx = (distX / dist) * speed;
        dy = (distY / dist) * speed;
      }
    }

    if (dx !== 0 || dy !== 0) {
      if (Math.abs(dx) > 0.1) a.dir = dx > 0 ? 1 : -1;
      a.x = Math.max(22, Math.min(458, a.x + dx));
      a.y = Math.max(96, Math.min(254, a.y + dy));
      a.walkTimer++;
      if (a.walkTimer % 7 === 0) a.walkFrame = (a.walkFrame + 1) % 4;
    } else {
      a.walkFrame = 0;
    }
  }

  // Elf Nikita & Paper Lion follow Anya smoothly
  const ndx = scene.anya.x - scene.anya.dir * 22 - scene.nikita.x;
  const ndy = scene.anya.y + 4 - scene.nikita.y;
  if (Math.hypot(ndx, ndy) > 5) {
    scene.nikita.x += ndx * 0.085;
    scene.nikita.y += ndy * 0.085;
    scene.nikita.dir = ndx >= 0 ? 1 : -1;
    scene.nikita.walkFrame = Math.floor(tick / 7) % 4;
  } else {
    scene.nikita.walkFrame = 0;
  }

  const ldx = scene.anya.x + scene.anya.dir * 18 - scene.lion.x;
  const ldy = scene.anya.y + 6 - scene.lion.y;
  if (Math.hypot(ldx, ldy) > 5) {
    scene.lion.x += ldx * 0.09;
    scene.lion.y += ldy * 0.09;
  }

  scene.nearSpot = null;
  let best = 999;
  for (const h of getElvenHotspots(scene)) {
    const dist = Math.hypot(scene.anya.x - h.x, scene.anya.y - h.y);
    if (dist < h.r && dist < best) {
      best = dist;
      scene.nearSpot = h;
    }
  }
}

export function handleElvenClick(scene, gx, gy, onTriggerHotspot) {
  for (const h of getElvenHotspots(scene)) {
    if (Math.hypot(gx - h.x, gy - h.y) < h.r) {
      if (Math.hypot(scene.anya.x - h.x, scene.anya.y - h.y) < h.r + 14) {
        onTriggerHotspot(h.id);
      } else {
        scene.anya.targetX = h.x;
        scene.anya.targetY = Math.max(100, Math.min(252, h.y + 12));
        scene.anya.pending = h.id;
      }
      return;
    }
  }
  scene.anya.targetX = Math.max(22, Math.min(458, gx));
  scene.anya.targetY = Math.max(96, Math.min(254, gy));
  scene.anya.pending = null;
}

// ---------- HEROES III RAMPART PIXEL SPRITES ----------

function drawElfNikita(ctx, x, y, walkFrame, dir) {
  const px = Math.round(x);
  const py = Math.round(y);
  const bob = walkFrame % 2 === 1 ? -1 : 0;
  ctx.save();
  ctx.translate(px, py);

  ctx.fillStyle = 'rgba(10, 24, 20, 0.4)';
  ctx.fillRect(-5, 2, 10, 3);
  // Elf boots
  ctx.fillStyle = '#473020';
  ctx.fillRect(-3, 0, 2, 3);
  ctx.fillRect(1, 0, 2, 3);
  // Emerald Elven Ranger cloak & gold belt
  ctx.fillStyle = '#1e4d38';
  ctx.fillRect(-5, -9 + bob, 10, 10);
  ctx.fillStyle = '#2d6e50';
  ctx.fillRect(-4, -8 + bob, 8, 8);
  ctx.fillStyle = '#d9b15f';
  ctx.fillRect(-4, -3 + bob, 8, 1);
  // Face + pointed elf ear + sandy-blonde hair + green elf hood!
  ctx.fillStyle = '#f2cfb8';
  ctx.fillRect(-4, -17 + bob, 8, 7);
  ctx.fillRect(-6, -15 + bob, 2, 1); // elf ear
  ctx.fillStyle = '#2d2420';
  ctx.fillRect(-3 + (dir > 0 ? 1 : 0), -15 + bob, 1, 2);
  ctx.fillRect(1 + (dir > 0 ? 1 : 0), -15 + bob, 1, 2);
  ctx.fillStyle = '#c9a679';
  ctx.fillRect(-4, -19 + bob, 8, 3);
  // Elf cap
  ctx.fillStyle = '#245940';
  ctx.fillRect(-4, -22 + bob, 8, 3);
  ctx.fillRect(-2, -24 + bob, 4, 2);
  ctx.fillStyle = '#f2c85b';
  ctx.fillRect(3, -22 + bob, 2, 2);

  ctx.restore();
}

function drawElfKidsMartaAndLev(ctx, x, y, tick) {
  const hop1 = Math.floor(tick / 18) % 2;
  const hop2 = Math.floor((tick + 9) / 18) % 2;

  // Marta (little elf girl in crimson-and-emerald cloak!)
  ctx.save();
  ctx.translate(Math.round(x - 12), Math.round(y));
  ctx.fillStyle = 'rgba(10, 24, 20, 0.35)';
  ctx.fillRect(-4, 1, 8, 2);
  ctx.fillStyle = '#a8323c'; // crimson elf dress
  ctx.fillRect(-4, -7 + hop1, 8, 8);
  ctx.fillStyle = '#245940'; // emerald scarf
  ctx.fillRect(-4, -8 + hop1, 8, 2);
  ctx.fillStyle = '#854f2d'; // hair
  ctx.fillRect(-4, -13 + hop1, 8, 6);
  ctx.fillStyle = '#f5d4be'; // face + tiny elf ear
  ctx.fillRect(-3, -12 + hop1, 6, 5);
  ctx.fillRect(-5, -11 + hop1, 2, 1);
  ctx.fillStyle = '#2b2018';
  ctx.fillRect(-2, -11 + hop1, 1, 1);
  ctx.fillRect(1, -11 + hop1, 1, 1);
  // Tiny green elf hat with gold bell
  ctx.fillStyle = '#245940';
  ctx.fillRect(-3, -15 + hop1, 6, 2);
  ctx.fillRect(-1, -17 + hop1, 3, 2);
  ctx.fillStyle = '#f5cf6b';
  ctx.fillRect(2, -16 + hop1, 2, 2);
  ctx.restore();

  // Lev (little elf boy in emerald tunic with tiny wooden sword!)
  ctx.save();
  ctx.translate(Math.round(x + 12), Math.round(y + 2));
  ctx.fillStyle = 'rgba(10, 24, 20, 0.35)';
  ctx.fillRect(-4, 1, 8, 2);
  ctx.fillStyle = '#276348'; // emerald elf tunic
  ctx.fillRect(-4, -7 + hop2, 8, 8);
  ctx.fillStyle = '#c85b42'; // red collar
  ctx.fillRect(-4, -8 + hop2, 8, 2);
  // Tiny wooden elf sword in hand!
  ctx.fillStyle = '#b08250';
  ctx.fillRect(4, -12 + hop2, 2, 8);
  ctx.fillStyle = '#f2c85b';
  ctx.fillRect(3, -6 + hop2, 4, 1);
  ctx.fillStyle = '#f5d4be'; // face + elf ear
  ctx.fillRect(-3, -12 + hop2, 6, 5);
  ctx.fillRect(3, -11 + hop2, 2, 1);
  ctx.fillStyle = '#2b2018';
  ctx.fillRect(-2, -11 + hop2, 1, 1);
  ctx.fillRect(1, -11 + hop2, 1, 1);
  // Tiny elf hat
  ctx.fillStyle = '#1f4f39';
  ctx.fillRect(-3, -15 + hop2, 6, 2);
  ctx.fillRect(-2, -17 + hop2, 3, 2);
  ctx.fillStyle = '#f5cf6b';
  ctx.fillRect(-3, -16 + hop2, 2, 2);
  ctx.restore();

  // Cute floating nameplate
  const bob = Math.round(Math.sin(tick * 0.1) * 2);
  ctx.fillStyle = 'rgba(10, 18, 30, 0.85)';
  ctx.fillRect(Math.round(x - 30), Math.round(y - 31 + bob), 60, 9);
  ctx.fillStyle = '#9ef0ba';
  ctx.font = '5px "Press Start 2P", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('МАРТА И ЛЕВ', Math.round(x), Math.round(y - 24 + bob));
}

function drawElvenCastle(ctx, x, y, tick, isDay8Done) {
  ctx.save();
  ctx.translate(x, y);
  // Classic Heroes III Rampart white-and-emerald fantasy citadel!
  ctx.fillStyle = 'rgba(10, 24, 24, 0.4)';
  ctx.fillRect(-42, 46, 84, 8);

  // Main marble walls
  ctx.fillStyle = '#cfd8e3';
  ctx.fillRect(-36, 12, 72, 36);
  ctx.fillStyle = '#e8eff7';
  ctx.fillRect(-32, 14, 64, 34);

  // Tall slender elven spires with emerald-gold roofs
  for (const tx of [-34, -10, 14, 30]) {
    ctx.fillStyle = '#dce6f2';
    ctx.fillRect(tx, -12, 10, 26);
    ctx.fillStyle = '#1f6e52'; // emerald spire roof
    ctx.beginPath();
    ctx.moveTo(tx - 2, -12);
    ctx.lineTo(tx + 5, -28);
    ctx.lineTo(tx + 12, -12);
    ctx.closePath();
    ctx.fill();
    // Golden spire tip
    ctx.fillStyle = '#f7d572';
    ctx.fillRect(tx + 4, -31, 2, 4);
  }

  // Grand arched castle gate
  ctx.fillStyle = '#2e2438';
  ctx.fillRect(-10, 24, 20, 24);
  ctx.fillStyle = '#f7d572';
  ctx.fillRect(-11, 23, 22, 2);

  // Fluttering emerald banner
  const wave = Math.floor(tick / 14) % 2;
  ctx.fillStyle = '#e04f4f';
  ctx.fillRect(-4, -26, 8, 4 + wave);

  // Prominent pulsing BATTLE BUTTON right above the castle!
  const bob = Math.round(Math.sin(tick * 0.14) * 2.5);
  const pulse = Math.floor(tick / 16) % 2 === 0;
  const btnW = 92;
  const btnH = 18;
  const bx = Math.round(-btnW / 2);
  const by = -54 + bob;

  // Glow behind button
  ctx.fillStyle = isDay8Done ? 'rgba(92, 232, 168, 0.28)' : 'rgba(255, 209, 102, 0.35)';
  ctx.fillRect(bx - 3, by - 3, btnW + 6, btnH + 6);

  // Button body & gold border
  ctx.fillStyle = isDay8Done ? '#1b5e3c' : (pulse ? '#b8252b' : '#961c22');
  ctx.fillRect(bx, by, btnW, btnH);
  ctx.strokeStyle = '#ffd166';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(bx + 0.5, by + 0.5, btnW - 1, btnH - 1);

  // Crisp button text
  ctx.fillStyle = '#fff7d6';
  ctx.font = '6px "Press Start 2P", monospace';
  ctx.textAlign = 'center';
  ctx.fillText(isDay8Done ? '★ БОЙ ЕЩЁ РАЗ' : '⚔ НАЧАТЬ БОЙ!', 0, by + 12);

  // Little bouncing downward pointer triangle toward the castle gate
  ctx.fillStyle = '#ffd166';
  ctx.beginPath();
  ctx.moveTo(-4, by + btnH + 2);
  ctx.lineTo(4, by + btnH + 2);
  ctx.lineTo(0, by + btnH + 7);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

function drawTreasureChest(ctx, x, y, opened, tick) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = 'rgba(10, 24, 20, 0.35)';
  ctx.fillRect(-10, 4, 20, 4);
  // Wooden chest body + golden HoMM3 bands
  ctx.fillStyle = '#6b4226';
  ctx.fillRect(-9, -6, 18, 11);
  ctx.fillStyle = '#f2c85b';
  ctx.fillRect(-9, -6, 18, 2);
  ctx.fillRect(-9, -1, 18, 2);
  ctx.fillRect(-2, -3, 4, 4);
  if (!opened && Math.floor(tick / 14) % 2 === 0) {
    ctx.fillStyle = '#fff5b8';
    ctx.fillRect(6, -10, 3, 3);
  }
  ctx.restore();
}

function drawCrystalObelisk(ctx, x, y, tick) {
  ctx.save();
  ctx.translate(x, y);
  const pulse = 0.25 + 0.15 * Math.sin(tick * 0.08);
  const glow = ctx.createRadialGradient(0, -14, 2, 0, -14, 20);
  glow.addColorStop(0, `rgba(110, 235, 255, ${pulse.toFixed(2)})`);
  glow.addColorStop(1, 'rgba(110, 235, 255, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, -14, 20, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#4e5d75';
  ctx.fillRect(-7, 2, 14, 5);
  ctx.fillStyle = '#7994b8';
  ctx.fillRect(-5, -20, 10, 22);
  ctx.fillStyle = '#a8e8ff';
  ctx.fillRect(-2, -16, 4, 12);
  ctx.restore();
}

function drawMapBoss(ctx, x, y, defeated, tick) {
  if (defeated) return;
  const hover = Math.round(Math.sin(tick * 0.08) * 3);
  ctx.save();
  ctx.translate(x, y + hover);

  // Shadow
  ctx.fillStyle = 'rgba(10, 14, 28, 0.45)';
  ctx.fillRect(-12, 8 - hover, 24, 5);

  // Dark Lord Boss guarding the Elven Castle!
  ctx.fillStyle = '#2d1c45';
  ctx.fillRect(-11, -14, 22, 22);
  ctx.fillStyle = '#4d2f75';
  ctx.fillRect(-9, -12, 18, 18);
  ctx.fillStyle = '#6c499c';
  ctx.fillRect(-9, -19, 18, 7);
  ctx.fillStyle = '#ffe066';
  ctx.fillRect(-5, -10, 3, 2);
  ctx.fillRect(2, -10, 3, 2);

  // Big clear RPG battle badge above boss!
  const bob = Math.round(Math.sin(tick * 0.12) * 2);
  ctx.fillStyle = 'rgba(12, 14, 30, 0.92)';
  ctx.fillRect(-26, -34 + bob, 52, 10);
  ctx.fillStyle = '#ff9d76';
  ctx.font = '5px "Press Start 2P", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('БОСС! ⚔️', 0, -27 + bob);

  ctx.restore();
}

export function renderElvenScene(ctx, scene, tick, isDay8Done) {
  ctx.imageSmoothingEnabled = false;

  // 1. Enchanted HoMM3 Rampart twilight sky + snowy-emerald fantasy meadows!
  const sky = ctx.createLinearGradient(0, 0, 0, 90);
  sky.addColorStop(0, '#0c1b33');
  sky.addColorStop(0.6, '#183d4a');
  sky.addColorStop(1, '#28605a');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 480, 90);

  // Glowing fantasy stars
  ctx.fillStyle = '#fff5c2';
  for (let i = 0; i < 18; i++) {
    ctx.fillRect((i * 37) % 470, (i * 19) % 62, 1, 1);
  }

  // Lush HoMM3 emerald-and-frost meadow terrain (classic hex-adventure vibe!)
  const ground = ctx.createLinearGradient(0, 88, 0, 270);
  ground.addColorStop(0, '#2e6b54');
  ground.addColorStop(0.5, '#3b8264');
  ground.addColorStop(1, '#2b5e4b');
  ctx.fillStyle = ground;
  ctx.fillRect(0, 88, 480, 182);

  // Magical snow-frosted grass patches
  ctx.fillStyle = 'rgba(218, 240, 255, 0.25)';
  ctx.fillRect(20, 110, 90, 22);
  ctx.fillRect(230, 140, 110, 24);
  ctx.fillRect(120, 220, 120, 22);

  // Winding golden-stone HoMM3 adventure road!
  ctx.strokeStyle = '#c4a878';
  ctx.lineWidth = 18;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(56, 244);
  ctx.lineTo(138, 194);
  ctx.lineTo(186, 178);
  ctx.lineTo(298, 154);
  ctx.lineTo(378, 174);
  ctx.stroke();

  ctx.strokeStyle = '#dec495';
  ctx.lineWidth = 10;
  ctx.setLineDash([4, 6]);
  ctx.stroke();
  ctx.setLineDash([]);

  // 2. Rampart Elven Castle on the right hill!
  drawElvenCastle(ctx, 412, 86, tick, isDay8Done);

  // Enchanted pine trees framing the HoMM3 map
  const elvenTrees = [
    [28, 112], [68, 108], [216, 102], [254, 106], [336, 108],
    [32, 176], [446, 218], [326, 244], [244, 248],
  ];
  for (const [tx, ty] of elvenTrees) {
    ctx.fillStyle = '#14382d';
    ctx.fillRect(tx - 8, ty - 6, 16, 7);
    ctx.fillRect(tx - 6, ty - 13, 12, 8);
    ctx.fillRect(tx - 3, ty - 19, 6, 7);
    ctx.fillStyle = '#dff2ff';
    ctx.fillRect(tx - 6, ty - 14, 12, 2);
    ctx.fillRect(tx - 3, ty - 20, 6, 2);
  }

  // 3. Classic HoMM3 Adventure Objects!
  drawTreasureChest(ctx, 138, 118, scene.chestOpened, tick);
  drawCrystalObelisk(ctx, 298, 114, tick);
  drawElfKidsMartaAndLev(ctx, 186, 174, tick);
  drawMapBoss(ctx, 378, 174, isDay8Done, tick);

  // Swirling blue magic return portal at bottom-left
  const pR = 11 + Math.sin(tick * 0.12) * 2;
  ctx.fillStyle = 'rgba(92, 198, 255, 0.35)';
  ctx.beginPath();
  ctx.arc(56, 244, pR + 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#6ed4ff';
  ctx.beginPath();
  ctx.arc(56, 244, pR * 0.65, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8f9ff';
  ctx.font = '5px "Press Start 2P", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('ПОРТАЛ', 56, 263);

  // 4. Depth-sorted Elven Party: Elf Anya, Elf Nikita & Paper Lion!
  const actors = [
    { y: scene.nikita.y, draw: () => drawElfNikita(ctx, scene.nikita.x, scene.nikita.y, scene.nikita.walkFrame, scene.nikita.dir) },
    { y: scene.lion.y, draw: () => drawPaperLionSprite(ctx, scene.lion.x, scene.lion.y, tick) },
    { y: scene.anya.y, draw: () => drawAnyaSprite(ctx, scene.anya.x, scene.anya.y, scene.anya.walkFrame, scene.anya.dir) },
  ];
  actors.sort((a, b) => a.y - b.y);
  for (const act of actors) act.draw();

  // Magical floating fireflies
  for (let i = 0; i < 16; i++) {
    const fx = (i * 53 + tick * 0.25) % 480;
    const fy = 95 + ((i * 31) % 155) + Math.sin(tick * 0.05 + i) * 5;
    ctx.fillStyle = 'rgba(204, 255, 196, 0.75)';
    ctx.fillRect(Math.round(fx), Math.round(fy), 2, 2);
  }

  // Destination ripple
  if (scene.anya.targetX !== null && scene.anya.targetY !== null) {
    ctx.strokeStyle = 'rgba(244, 207, 122, 0.65)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(scene.anya.targetX, scene.anya.targetY, 4 + Math.sin(tick * 0.2) * 1.5, 0, Math.PI * 2);
    ctx.stroke();
  }
}
