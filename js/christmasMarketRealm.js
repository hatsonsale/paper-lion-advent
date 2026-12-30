// ============================================================================
// Walkable European Christmas Market & Post Office Square — Station 25 (25 декабря)
// Bustling half-timbered European fair (Strasbourg / Nürnberg vibe) with string
// lights, strolling winter crowd, grand central Christmas tree, and 5 richly
// illustrated country Post pavilions + main Christmas Post Office.
// ============================================================================

import { drawAnyaSprite, drawPaperLionSprite } from './sprites.js?v=50';

const MARKET_STORAGE_KEY = 'paper_lion_xmas25_stamps';

export function loadMarketStamps() {
  try {
    const raw = localStorage.getItem(MARKET_STORAGE_KEY);
    if (raw) {
      const arr = JSON.parse(raw);
      if (Array.isArray(arr)) return new Set(arr);
    }
  } catch (_) {}
  return new Set();
}

export function saveMarketStamps(set) {
  try {
    localStorage.setItem(MARKET_STORAGE_KEY, JSON.stringify([...set]));
  } catch (_) {}
}

export function createChristmasMarketScene() {
  const visitors = Array.from({ length: 34 }, (_, i) => {
    const rowY = 148 + ((i * 23) % 104);
    const startX = 48 + ((i * 67) % 384);
    return {
      x: startX,
      y: rowY,
      minX: 44 + (i % 5) * 18,
      maxX: 436 - (i % 4) * 18,
      vx: (i % 2 === 0 ? 1 : -1) * (0.22 + (i % 5) * 0.06),
      coat: ['#b91c1c', '#1d4ed8', '#15803d', '#7c3aed', '#9a3412', '#0f766e', '#be123c', '#a16207'][i % 8],
      hat: ['#fef3c7', '#ef4444', '#fde047', '#fbcfe8', '#38bdf8', '#fb7185', '#f8fafc'][i % 7],
      scarf: ['#fbbf24', '#f8fafc', '#ef4444', '#fde047', '#fef3c7', '#38bdf8'][i % 6],
      phase: i * 0.73,
    };
  });

  const snow = Array.from({ length: 42 }, () => ({
    x: Math.random() * 480,
    y: Math.random() * 270,
    vy: 0.22 + Math.random() * 0.35,
    vx: (Math.random() - 0.5) * 0.16,
  }));

  return {
    active: false,
    anya: { x: 240, y: 234, dir: 1, walkFrame: 0, walkTimer: 0, targetX: null, targetY: null, pending: null },
    lion: { x: 218, y: 238 },
    visitors,
    snow,
    stamps: loadMarketStamps(),
    nearSpot: null,
  };
}

export function enterChristmasMarket(scene) {
  scene.active = true;
  scene.stamps = loadMarketStamps();
  scene.anya.x = 240;
  scene.anya.y = 234;
  scene.anya.targetX = null;
  scene.anya.targetY = null;
  scene.anya.pending = null;
  scene.lion.x = 218;
  scene.lion.y = 238;
}

export function getMarketHotspots(scene) {
  const doneCount = scene.stamps.size;
  return [
    {
      id: 'iceland',
      x: 78,
      y: 136,
      r: 34,
      label: `${scene.stamps.has('iceland') ? '✓ ' : ''}🇮🇸 Павильон Исландии · Книжное наводнение`,
    },
    {
      id: 'germany',
      x: 176,
      y: 128,
      r: 34,
      label: `${scene.stamps.has('germany') ? '✓ ' : ''}🇩🇪 Нюрнбергская ёлка · Поиск огурца`,
    },
    {
      id: 'catalonia',
      x: 306,
      y: 128,
      r: 34,
      label: `${scene.stamps.has('catalonia') ? '✓ ' : ''}🇪🇸 Домик Каталонии · Полено Caga Tió`,
    },
    {
      id: 'norway',
      x: 406,
      y: 136,
      r: 34,
      label: `${scene.stamps.has('norway') ? '✓ ' : ''}🇳🇴 Избушка Норвегии · Ночь ведьм и Nisse`,
    },
    {
      id: 'japan',
      x: 412,
      y: 224,
      r: 34,
      label: `${scene.stamps.has('japan') ? '✓ ' : ''}🇯🇵 Павильон Токио · KFC и торт`,
    },
    {
      id: 'post_exit',
      x: 68,
      y: 228,
      r: 36,
      label: doneCount >= 5
        ? '★ Главная Почта · Забрать огонёк 25 декабря!'
        : `📮 Главная Почта (${doneCount}/5 марок) / Выйти на улицу`,
    },
  ];
}

export function updateChristmasMarket(scene, keys, canMove, tick, onInteract) {
  // Animate falling snow
  for (const s of scene.snow) {
    s.x += s.vx + Math.sin(tick * 0.02 + s.y * 0.05) * 0.1;
    s.y += s.vy;
    if (s.y > 270) { s.y = -2; s.x = Math.random() * 480; }
    if (s.x < 0) s.x = 480;
    if (s.x > 480) s.x = 0;
  }

  // Animate strolling European Christmas market crowd!
  for (const v of scene.visitors) {
    v.x += v.vx;
    if (v.x < v.minX) { v.x = v.minX; v.vx = Math.abs(v.vx); }
    if (v.x > v.maxX) { v.x = v.maxX; v.vx = -Math.abs(v.vx); }
  }

  if (!canMove) return;

  const anya = scene.anya;
  let dx = 0;
  let dy = 0;
  if (keys.ArrowLeft || keys.KeyA) dx -= 1;
  if (keys.ArrowRight || keys.KeyD) dx += 1;
  if (keys.ArrowUp || keys.KeyW) dy -= 1;
  if (keys.ArrowDown || keys.KeyS) dy += 1;

  const speed = 1.6;
  if (dx !== 0 || dy !== 0) {
    anya.targetX = null;
    anya.targetY = null;
    anya.pending = null;
    const len = Math.hypot(dx, dy);
    anya.x += (dx / len) * speed;
    anya.y += (dy / len) * speed;
    if (dx !== 0) anya.dir = dx > 0 ? 1 : -1;
    anya.walkTimer++;
    if (anya.walkTimer % 10 === 0) anya.walkFrame = (anya.walkFrame + 1) % 4;
  } else if (anya.targetX !== null && anya.targetY !== null) {
    const tx = anya.targetX - anya.x;
    const ty = anya.targetY - anya.y;
    const dist = Math.hypot(tx, ty);
    if (dist <= 3) {
      anya.x = anya.targetX;
      anya.y = anya.targetY;
      anya.targetX = null;
      anya.targetY = null;
      if (anya.pending) {
        const id = anya.pending;
        anya.pending = null;
        onInteract(id);
      }
    } else {
      anya.x += (tx / dist) * speed;
      anya.y += (ty / dist) * speed;
      if (Math.abs(tx) > 0.5) anya.dir = tx > 0 ? 1 : -1;
      anya.walkTimer++;
      if (anya.walkTimer % 10 === 0) anya.walkFrame = (anya.walkFrame + 1) % 4;
    }
  } else {
    anya.walkFrame = 0;
  }

  // Keep Anya inside the cobblestone market square
  anya.x = Math.max(24, Math.min(456, anya.x));
  anya.y = Math.max(134, Math.min(252, anya.y));

  // Paper Lion smoothly follows Anya
  const ltx = anya.x - anya.dir * 20;
  const lty = anya.y + 3;
  scene.lion.x += (ltx - scene.lion.x) * 0.1;
  scene.lion.y += (lty - scene.lion.y) * 0.1;

  // Detect nearest hotspot
  const spots = getMarketHotspots(scene);
  let best = null;
  let bestD = 999;
  for (const sp of spots) {
    const d = Math.hypot(anya.x - sp.x, anya.y - sp.y);
    if (d <= sp.r && d < bestD) {
      bestD = d;
      best = sp;
    }
  }
  scene.nearSpot = best;
}

export function handleChristmasMarketClick(scene, gx, gy, onInteract) {
  const spots = getMarketHotspots(scene);
  for (const sp of spots) {
    if (Math.hypot(gx - sp.x, gy - sp.y) <= sp.r + 8) {
      if (Math.hypot(scene.anya.x - sp.x, scene.anya.y - sp.y) <= sp.r + 12) {
        onInteract(sp.id);
      } else {
        scene.anya.targetX = Math.max(28, Math.min(452, sp.x));
        scene.anya.targetY = Math.max(138, Math.min(248, sp.y + 10));
        scene.anya.pending = sp.id;
      }
      return;
    }
  }
  scene.anya.targetX = Math.max(26, Math.min(454, gx));
  scene.anya.targetY = Math.max(136, Math.min(250, gy));
  scene.anya.pending = null;
}

// ---- Helper: Draw Half-Timbered European Background House ----
function drawTimberHouse(ctx, x, y, w, h, wallColor, roofColor, tick) {
  // Wall
  ctx.fillStyle = wallColor;
  ctx.fillRect(x, y, w, h);
  // Half-timber (Fachwerk) dark wood beams
  ctx.fillStyle = '#3b2416';
  ctx.fillRect(x, y, 2, h);
  ctx.fillRect(x + w - 2, y, 2, h);
  ctx.fillRect(x, y + Math.floor(h / 2), w, 2);
  ctx.fillRect(x + Math.floor(w / 2), y, 2, h);
  // Steep snow-dusted European gable roof
  ctx.fillStyle = roofColor;
  for (let r = 0; r < 14; r++) {
    ctx.fillRect(x - 3 + r, y - r, w + 6 - r * 2, 2);
  }
  ctx.fillStyle = '#f1f5f9'; // snow trim
  ctx.fillRect(x - 3, y - 1, w + 6, 2);
  // Warm glowing windows
  const glow = 0.85 + 0.15 * Math.sin(tick * 0.05 + x);
  ctx.fillStyle = `rgba(253, 224, 71, ${glow})`;
  ctx.fillRect(x + 7, y + 7, 8, 9);
  ctx.fillRect(x + w - 15, y + 7, 8, 9);
  ctx.fillStyle = '#451a03';
  ctx.fillRect(x + 10, y + 7, 1, 9);
  ctx.fillRect(x + w - 12, y + 7, 1, 9);
}

// ---- Helper: Draw Market Stall / Country Pavilion ----
function drawStall(ctx, x, y, awningA, awningB, flagColors, done, tick, customDetail) {
  // Shadow on cobblestones
  ctx.fillStyle = 'rgba(9, 13, 24, 0.36)';
  ctx.fillRect(x - 32, y + 10, 64, 7);

  // Wooden booth body & counter
  ctx.fillStyle = '#5c3317';
  ctx.fillRect(x - 28, y - 24, 56, 36);
  ctx.fillStyle = '#1e1629'; // cozy lit interior
  ctx.fillRect(x - 24, y - 18, 48, 18);
  // Warm counter glow
  ctx.fillStyle = 'rgba(251, 191, 36, 0.2)';
  ctx.fillRect(x - 24, y - 18, 48, 18);

  // Wooden counter front
  ctx.fillStyle = '#78350f';
  ctx.fillRect(x - 28, y - 2, 56, 14);
  ctx.fillStyle = '#b45309';
  ctx.fillRect(x - 29, y - 3, 58, 3);

  // Custom country interior art!
  if (customDetail) customDetail(ctx, x, y, tick);

  // Festive striped awning roof
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = i % 2 === 0 ? awningA : awningB;
    ctx.fillRect(x - 32 + i * 8, y - 32, 8, 11);
  }
  // Snow on awning
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(x - 32, y - 34, 64, 3);

  // Tiny twinkling bulbs under awning
  for (let i = 0; i < 6; i++) {
    const lit = Math.sin(tick * 0.08 + i + x) > -0.2;
    ctx.fillStyle = lit ? '#fef08a' : '#78350f';
    ctx.fillRect(x - 26 + i * 10, y - 21, 2, 2);
  }

  // Country flag pennant on roof
  ctx.fillStyle = '#cbd5e1';
  ctx.fillRect(x + 22, y - 46, 1, 13);
  flagColors.forEach((col, i) => {
    ctx.fillStyle = col;
    ctx.fillRect(x + 23, y - 46 + i * 3, 10, 3);
  });

  // Completed golden star badge!
  if (done) {
    const bob = Math.sin(tick * 0.08) * 1.5;
    ctx.fillStyle = '#fde047';
    ctx.fillRect(x - 4, y - 46 + bob, 8, 8);
    ctx.fillStyle = '#15803d';
    ctx.fillRect(x - 2, y - 44 + bob, 4, 4);
  }
}

// ---- Helper: Draw Strolling Market Visitor ----
function drawVisitor(ctx, v, tick) {
  const x = Math.round(v.x);
  const y = Math.round(v.y);
  const bob = Math.abs(Math.sin(tick * 0.1 + v.phase)) * 1.5;
  // Shadow
  ctx.fillStyle = 'rgba(0,0,0,0.28)';
  ctx.fillRect(x - 4, y + 1, 8, 3);
  // Boots
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(x - 3, y - 2, 2, 3);
  ctx.fillRect(x + 1, y - 2, 2, 3);
  // Winter coat
  ctx.fillStyle = v.coat;
  ctx.fillRect(x - 4, y - 10 - bob, 8, 8);
  // Scarf
  ctx.fillStyle = v.scarf;
  ctx.fillRect(x - 4, y - 10 - bob, 8, 2);
  // Head
  ctx.fillStyle = '#fde68a';
  ctx.fillRect(x - 3, y - 15 - bob, 6, 5);
  // Winter hat + pom-pom
  ctx.fillStyle = v.hat;
  ctx.fillRect(x - 3, y - 18 - bob, 6, 3);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(x - 1, y - 20 - bob, 2, 2);
  // Tiny steaming mug of mulled wine!
  const mx = v.vx > 0 ? x + 4 : x - 6;
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(mx, y - 8 - bob, 3, 3);
}

export function renderChristmasMarket(ctx, scene, tick, isDay25Done) {
  // 1. Rich European winter night sky
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 110);
  skyGrad.addColorStop(0, '#0d1633');
  skyGrad.addColorStop(1, '#1e2952');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, 480, 110);

  // Stars & crescent moon
  ctx.fillStyle = '#fef9c3';
  for (let i = 0; i < 24; i++) {
    const sx = (i * 53 + 17) % 470;
    const sy = (i * 29 + 7) % 48;
    if (Math.sin(tick * 0.05 + i) > -0.3) ctx.fillRect(sx, sy, 1, 1);
  }
  ctx.fillStyle = '#fde68a';
  ctx.fillRect(422, 14, 12, 12);
  ctx.fillStyle = '#131d3f';
  ctx.fillRect(426, 12, 10, 10);

  // 2. European Half-Timbered Town Skyline along top edge!
  drawTimberHouse(ctx, 8, 42, 64, 52, '#d6c2a5', '#7f1d1d', tick);
  drawTimberHouse(ctx, 78, 36, 72, 58, '#e2d4be', '#1e3a8a', tick);
  drawTimberHouse(ctx, 156, 44, 62, 50, '#d8b4a0', '#7c2d12', tick);
  drawTimberHouse(ctx, 266, 40, 68, 54, '#e5d5bc', '#7f1d1d', tick);
  drawTimberHouse(ctx, 340, 34, 72, 60, '#cbd5e1', '#14532d', tick);
  drawTimberHouse(ctx, 418, 44, 58, 50, '#d6c2a5', '#7c2d12', tick);

  // 3. Cobblestone European Market Square (y=92..270)
  ctx.fillStyle = '#334155';
  ctx.fillRect(0, 92, 480, 178);
  // Subtle cobblestone brick pattern
  ctx.fillStyle = '#283548';
  for (let row = 0; row < 22; row++) {
    const offset = (row % 2) * 8;
    for (let col = 0; col < 32; col++) {
      ctx.fillRect(col * 16 + offset, 94 + row * 8, 13, 6);
    }
  }
  // Soft snow patches along edges
  ctx.fillStyle = 'rgba(241, 245, 249, 0.25)';
  ctx.fillRect(0, 92, 480, 6);
  ctx.fillRect(0, 260, 480, 10);

  // 4. Overhead Crisscrossing Festive String Lights with Warm Golden Halos!
  const drawStringLights = (x1, y1, x2, y2, count) => {
    ctx.strokeStyle = 'rgba(203, 213, 225, 0.42)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + 16, x2, y2);
    ctx.stroke();
    const bulbCols = ['#fde047', '#fb7185', '#34d399', '#38bdf8', '#fbbf24'];
    for (let i = 1; i < count; i++) {
      const f = i / count;
      const bx = Math.round(x1 + (x2 - x1) * f);
      const by = Math.round(y1 + (y2 - y1) * f + Math.sin(f * Math.PI) * 11);
      const lit = Math.sin(tick * 0.08 + i * 1.4) > -0.35;
      if (lit) {
        ctx.fillStyle = 'rgba(253, 224, 71, 0.22)';
        ctx.fillRect(bx - 2, by - 2, 6, 6);
        ctx.fillStyle = bulbCols[i % bulbCols.length];
        ctx.fillRect(bx, by, 2, 2);
      } else {
        ctx.fillStyle = '#475569';
        ctx.fillRect(bx, by, 2, 2);
      }
    }
  };
  drawStringLights(8, 78, 240, 68, 16);
  drawStringLights(240, 68, 472, 78, 16);
  drawStringLights(14, 152, 240, 128, 12);
  drawStringLights(240, 128, 466, 152, 12);

  // Cozy crackling European street fire-braziers on the square!
  for (const [fx, fy] of [[156, 198], [326, 198]]) {
    ctx.fillStyle = 'rgba(251, 146, 60, 0.22)';
    ctx.beginPath(); ctx.arc(fx, fy - 4, 18, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#334155'; ctx.fillRect(fx - 5, fy - 4, 10, 7);
    ctx.fillStyle = '#1e293b'; ctx.fillRect(fx - 3, fy + 3, 6, 3);
    const fl = Math.sin(tick * 0.2 + fx) * 2;
    ctx.fillStyle = '#f97316'; ctx.fillRect(fx - 4, fy - 9 + fl * 0.5, 8, 6);
    ctx.fillStyle = '#fde047'; ctx.fillRect(fx - 2, fy - 8 + fl * 0.3, 4, 4);
  }

  // 5. Four Top Row Country Pavilions!
  // 🇮🇸 Iceland (left)
  drawStall(ctx, 78, 128, '#0284c7', '#f8fafc', ['#0284c7', '#f8fafc', '#ef4444'], scene.stamps.has('iceland'), tick, (c, x, y) => {
    // Books & steaming cocoa pot
    c.fillStyle = '#2563eb'; c.fillRect(x - 18, y - 12, 8, 9);
    c.fillStyle = '#d97706'; c.fillRect(x - 9, y - 14, 8, 11);
    c.fillStyle = '#15803d'; c.fillRect(x, y - 12, 8, 9);
    c.fillStyle = '#f8fafc'; c.fillRect(x + 11, y - 10, 9, 7);
    c.fillStyle = '#34d399'; c.fillRect(x - 20, y - 17, 40, 2); // aurora banner
  });

  // 🇩🇪 Germany (center-left)
  drawStall(ctx, 176, 120, '#b91c1c', '#fbbf24', ['#18181b', '#dc2626', '#fbbf24'], scene.stamps.has('germany'), tick, (c, x, y) => {
    // Mini Nürnberg tree + gingerbread hearts
    c.fillStyle = '#15803d';
    c.fillRect(x - 8, y - 15, 16, 12);
    c.fillRect(x - 5, y - 18, 10, 5);
    c.fillStyle = '#4ade80'; c.fillRect(x + 2, y - 11, 3, 5); // pickle!
    c.fillStyle = '#92400e'; c.fillRect(x - 18, y - 13, 6, 6); c.fillRect(x + 12, y - 13, 6, 6);
  });

  // 🇪🇸 Catalonia (center-right)
  drawStall(ctx, 306, 120, '#dc2626', '#facc15', ['#facc15', '#dc2626', '#facc15'], scene.stamps.has('catalonia'), tick, (c, x, y) => {
    // Smiling Caga Tió log on counter!
    c.fillStyle = '#92400e'; c.fillRect(x - 16, y - 11, 32, 8);
    c.fillStyle = '#fde68a'; c.fillRect(x - 18, y - 11, 8, 8);
    c.fillStyle = '#dc2626'; c.fillRect(x - 18, y - 15, 8, 4); // red cap
    c.fillStyle = '#dc2626'; c.fillRect(x - 2, y - 11, 16, 7); // blanket
  });

  // 🇳🇴 Norway (right)
  drawStall(ctx, 406, 128, '#1d4ed8', '#f8fafc', ['#dc2626', '#f8fafc', '#1d4ed8'], scene.stamps.has('norway'), tick, (c, x, y) => {
    // Nisse red cap + broom + straw star
    c.fillStyle = '#fbbf24'; c.fillRect(x - 16, y - 16, 6, 6);
    c.fillStyle = '#dc2626'; c.fillRect(x - 2, y - 15, 8, 6); // Nisse cap
    c.fillStyle = '#f8fafc'; c.fillRect(x - 2, y - 9, 8, 6);  // Nisse beard
    c.fillStyle = '#b45309'; c.fillRect(x + 13, y - 16, 2, 13);
    c.fillStyle = '#fbbf24'; c.fillRect(x + 11, y - 7, 6, 4);
  });

  // 6. Grand Central European Christmas Tree! (x=240, y=172)
  const tx = 240;
  const ty = 176;
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.fillRect(tx - 24, ty + 2, 48, 8);
  ctx.fillStyle = '#78350f';
  ctx.fillRect(tx - 5, ty - 6, 10, 12);
  // Lush layered spruce
  ctx.fillStyle = '#14532d'; ctx.fillRect(tx - 24, ty - 22, 48, 18);
  ctx.fillStyle = '#166534'; ctx.fillRect(tx - 19, ty - 38, 38, 18);
  ctx.fillStyle = '#15803d'; ctx.fillRect(tx - 13, ty - 52, 26, 16);
  ctx.fillStyle = '#16a34a'; ctx.fillRect(tx - 7, ty - 64, 14, 14);
  // Shining star on top!
  const starPulse = 0.8 + 0.2 * Math.sin(tick * 0.12);
  ctx.fillStyle = `rgba(253, 224, 71, ${starPulse})`;
  ctx.fillRect(tx - 3, ty - 73, 6, 8);
  ctx.fillRect(tx - 5, ty - 70, 10, 3);
  // Twinkling ornaments on central tree
  const treeLights = [
    [-14, -14, '#ef4444'], [0, -16, '#fde047'], [14, -13, '#38bdf8'],
    [-10, -28, '#fbbf24'], [6, -30, '#fb7185'], [12, -26, '#34d399'],
    [-6, -44, '#38bdf8'], [5, -42, '#fde047'], [0, -56, '#ef4444'],
  ];
  treeLights.forEach(([ox, oy, col], i) => {
    ctx.fillStyle = Math.sin(tick * 0.1 + i) > -0.4 ? col : '#1e293b';
    ctx.fillRect(tx + ox, ty + oy, 3, 3);
  });
  // Presents around base
  ctx.fillStyle = '#ef4444'; ctx.fillRect(tx - 20, ty - 2, 9, 7);
  ctx.fillStyle = '#fde047'; ctx.fillRect(tx - 16, ty - 2, 2, 7);
  ctx.fillStyle = '#38bdf8'; ctx.fillRect(tx + 12, ty - 1, 9, 6);
  ctx.fillStyle = '#f8fafc'; ctx.fillRect(tx + 16, ty - 1, 2, 6);

  // 7. Bottom-Right Pavilion: 🇯🇵 Tokyo Christmas Pavilion (KFC & Cake!)
  drawStall(ctx, 412, 214, '#dc2626', '#f8fafc', ['#f8fafc', '#dc2626', '#f8fafc'], scene.stamps.has('japan'), tick, (c, x, y) => {
    // Red-white KFC bucket + strawberry cake
    c.fillStyle = '#f8fafc'; c.fillRect(x - 16, y - 13, 10, 10);
    c.fillStyle = '#dc2626'; c.fillRect(x - 16, y - 13, 3, 10); c.fillRect(x - 10, y - 13, 3, 10);
    c.fillStyle = '#fffbeb'; c.fillRect(x + 2, y - 11, 14, 8);
    c.fillStyle = '#ef4444'; c.fillRect(x + 7, y - 15, 4, 4);
  });

  // 8. Bottom-Left Landmark: 📮 Главная Почта Рождества (Post Office & Exit)
  const px = 68;
  const py = 218;
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.fillRect(px - 30, py + 8, 60, 7);
  // Cozy red-and-gold European Post Pavilion
  ctx.fillStyle = '#7f1d1d'; ctx.fillRect(px - 26, py - 24, 52, 34);
  ctx.fillStyle = '#fbbf24'; ctx.fillRect(px - 28, py - 26, 56, 4);
  ctx.fillStyle = '#f8fafc'; ctx.fillRect(px - 28, py - 29, 56, 3);
  // Warm arched window + post horn emblem
  ctx.fillStyle = '#fef08a'; ctx.fillRect(px - 18, py - 16, 16, 14);
  ctx.fillStyle = '#451a03'; ctx.fillRect(px + 4, py - 14, 16, 24);
  // Red postbox beside door
  ctx.fillStyle = '#ef4444'; ctx.fillRect(px + 26, py - 12, 10, 20);
  ctx.fillStyle = '#fde047'; ctx.fillRect(px + 29, py - 6, 4, 4);

  // Pulsing banner when all 5 stamps collected!
  const allDone = scene.stamps.size >= 5;
  if (allDone && !isDay25Done) {
    const pulse = 0.7 + 0.3 * Math.sin(tick * 0.12);
    ctx.fillStyle = `rgba(253, 224, 71, ${pulse})`;
    ctx.fillRect(px - 26, py - 42, 52, 11);
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 7px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('★ ФИНАЛ!', px, py - 34);
    ctx.textAlign = 'left';
  }

  // 9. Depth-sorted characters (Visitors + Paper Lion + Anya!)
  const actors = [
    ...scene.visitors.map((v) => ({ y: v.y, draw: () => drawVisitor(ctx, v, tick) })),
    { y: scene.lion.y, draw: () => drawPaperLionSprite(ctx, Math.round(scene.lion.x), Math.round(scene.lion.y), tick) },
    { y: scene.anya.y, draw: () => drawAnyaSprite(ctx, Math.round(scene.anya.x), Math.round(scene.anya.y), scene.anya.dir, scene.anya.walkFrame, false, false) },
  ];
  actors.sort((a, b) => a.y - b.y);
  for (const a of actors) a.draw();

  // 10. Floating HUD pill on market top-left: stamps counter
  ctx.fillStyle = 'rgba(15, 23, 42, 0.82)';
  ctx.fillRect(8, 8, 178, 18);
  ctx.strokeStyle = 'rgba(251, 191, 36, 0.6)';
  ctx.lineWidth = 1;
  ctx.strokeRect(8.5, 8.5, 177, 17);
  ctx.fillStyle = '#fde047';
  ctx.font = 'bold 8px monospace';
  ctx.fillText(`🎄 ЯРМАРКА МИРА · МАРКИ: ${scene.stamps.size} / 5`, 14, 20);

  // 11. Gently falling snowflakes across the market
  ctx.fillStyle = 'rgba(255, 255, 255, 0.82)';
  for (const s of scene.snow) {
    ctx.fillRect(Math.round(s.x), Math.round(s.y), 1, 1);
  }
}

// ============================================================================
// European Christmas Market atmosphere along the main winter road between stations!
// Overhead twinkling festoon arches, wooden mulled-wine & gingerbread kiosks,
// glowing mini Christmas trees, and animated strolling festive visitors.
// ============================================================================
function drawRoadKiosk(ctx, x, y, awA, awB, kind, tick) {
  // Warm golden spill on snow around the wooden chalet!
  ctx.fillStyle = 'rgba(251, 191, 36, 0.18)';
  ctx.beginPath(); ctx.ellipse(x, y + 6, 36, 14, 0, 0, Math.PI * 2); ctx.fill();
  // Shadow
  ctx.fillStyle = 'rgba(9, 13, 24, 0.36)';
  ctx.fillRect(x - 24, y + 9, 48, 5);
  // Wooden chalet body
  ctx.fillStyle = '#5c3317';
  ctx.fillRect(x - 22, y - 20, 44, 30);
  // Timber beams
  ctx.fillStyle = '#3b1f0d';
  ctx.fillRect(x - 22, y - 20, 3, 30);
  ctx.fillRect(x + 19, y - 20, 3, 30);
  // Bright cozy lit counter window
  ctx.fillStyle = '#fef08a';
  ctx.fillRect(x - 17, y - 14, 34, 13);
  ctx.fillStyle = '#fde68a';
  ctx.fillRect(x - 15, y - 12, 30, 9);
  // Inside goods
  if (kind === 'mulled') {
    ctx.fillStyle = '#991b1b';
    ctx.fillRect(x - 12, y - 7, 8, 7);
    ctx.fillRect(x + 3, y - 7, 8, 7);
    const sy = Math.sin(tick * 0.09 + x) * 2;
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.fillRect(x - 9, y - 18 + sy, 2, 5);
    ctx.fillRect(x + 6, y - 19 - sy, 2, 5);
  } else if (kind === 'ginger') {
    ctx.fillStyle = '#92400e';
    ctx.fillRect(x - 13, y - 10, 6, 6);
    ctx.fillRect(x - 3, y - 10, 6, 6);
    ctx.fillRect(x + 7, y - 10, 6, 6);
    ctx.fillStyle = '#fef3c7';
    ctx.fillRect(x - 11, y - 8, 2, 2);
    ctx.fillRect(x - 1, y - 8, 2, 2);
    ctx.fillRect(x + 9, y - 8, 2, 2);
  } else {
    ctx.fillStyle = '#ef4444'; ctx.fillRect(x - 12, y - 9, 6, 6);
    ctx.fillStyle = '#38bdf8'; ctx.fillRect(x - 3, y - 9, 6, 6);
    ctx.fillStyle = '#22c55e'; ctx.fillRect(x + 6, y - 9, 6, 6);
  }
  // Wooden counter + wrapped gifts beside stall
  ctx.fillStyle = '#78350f'; ctx.fillRect(x - 23, y - 1, 46, 11);
  ctx.fillStyle = '#b45309'; ctx.fillRect(x - 24, y - 2, 48, 3);
  ctx.fillStyle = '#ef4444'; ctx.fillRect(x + 23, y + 3, 7, 7);
  ctx.fillStyle = '#fde047'; ctx.fillRect(x + 26, y + 3, 2, 7);
  // Striped European awning + thick snow cap
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = i % 2 === 0 ? awA : awB;
    ctx.fillRect(x - 26 + i * 6.5, y - 27, 7, 8);
  }
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(x - 26, y - 29, 52, 3);
  // Green Christmas wreath with red bow on roof gable!
  ctx.fillStyle = '#15803d'; ctx.fillRect(x - 4, y - 34, 8, 7);
  ctx.fillStyle = '#dc2626'; ctx.fillRect(x - 2, y - 32, 4, 3);
  // Glowing fairy bulbs under awning
  for (let i = 0; i < 7; i++) {
    const lit = Math.sin(tick * 0.09 + i + y) > -0.3;
    if (lit) {
      ctx.fillStyle = 'rgba(253, 224, 71, 0.35)';
      ctx.fillRect(x - 21 + i * 7 - 1, y - 18, 4, 4);
      ctx.fillStyle = i % 2 === 0 ? '#fde047' : '#fb7185';
      ctx.fillRect(x - 21 + i * 7, y - 17, 2, 2);
    }
  }
}

function drawRoadFestoon(ctx, y, tick) {
  // Festive red-and-white striped poles with pine garlands & glowing golden streetlamps!
  for (const px of [34, 444]) {
    ctx.fillStyle = '#dc2626'; ctx.fillRect(px, y - 24, 3, 30);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(px, y - 20, 3, 4);
    ctx.fillRect(px, y - 10, 3, 4);
    // Pine wreath on pole
    ctx.fillStyle = '#15803d'; ctx.fillRect(px - 2, y - 17, 7, 5);
    // Warm glowing lantern globe + halo
    ctx.fillStyle = 'rgba(253, 224, 71, 0.25)';
    ctx.beginPath(); ctx.arc(px + 1.5, y - 26, 12, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fef08a'; ctx.fillRect(px - 2, y - 29, 7, 6);
  }
  // Curved pine-and-lights festoon arch across the whole street!
  ctx.strokeStyle = '#166534';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(36, y - 22);
  ctx.quadraticCurveTo(240, y - 2, 445, y - 22);
  ctx.stroke();

  const cols = ['#fde047', '#fb7185', '#34d399', '#38bdf8', '#fbbf24'];
  for (let i = 1; i < 20; i++) {
    const f = i / 20;
    const bx = Math.round(36 + 409 * f);
    const by = Math.round(y - 22 + Math.sin(f * Math.PI) * 10);
    const lit = Math.sin(tick * 0.09 + i * 1.1 + y) > -0.4;
    if (lit) {
      ctx.fillStyle = 'rgba(253, 224, 71, 0.26)';
      ctx.fillRect(bx - 2, by - 2, 6, 6);
      ctx.fillStyle = cols[i % cols.length];
      ctx.fillRect(bx, by, 2, 2);
    } else {
      ctx.fillStyle = '#475569';
      ctx.fillRect(bx, by, 2, 2);
    }
  }
  // Hanging golden star right in the center of the arch!
  const sy = Math.round(y - 11);
  ctx.fillStyle = 'rgba(253, 224, 71, 0.28)';
  ctx.beginPath(); ctx.arc(240, sy + 2, 9, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fde047';
  ctx.fillRect(239, sy - 2, 3, 9);
  ctx.fillRect(236, sy + 1, 9, 3);
}

function drawRoadMiniTree(ctx, x, y, tick) {
  ctx.fillStyle = 'rgba(253, 224, 71, 0.14)';
  ctx.beginPath(); ctx.arc(x, y - 12, 18, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,0.28)';
  ctx.fillRect(x - 11, y + 2, 22, 4);
  ctx.fillStyle = '#78350f';
  ctx.fillRect(x - 2, y - 2, 4, 6);
  ctx.fillStyle = '#14532d'; ctx.fillRect(x - 12, y - 10, 24, 9);
  ctx.fillStyle = '#166534'; ctx.fillRect(x - 9, y - 18, 18, 9);
  ctx.fillStyle = '#15803d'; ctx.fillRect(x - 5, y - 25, 10, 8);
  ctx.fillStyle = '#fde047'; ctx.fillRect(x - 2, y - 29, 4, 4);
  const bulbs = [[-6, -7, '#ef4444'], [5, -7, '#38bdf8'], [-3, -15, '#fde047'], [4, -14, '#fb7185'], [0, -21, '#34d399']];
  bulbs.forEach(([ox, oy, col], i) => {
    ctx.fillStyle = Math.sin(tick * 0.11 + i + x) > -0.35 ? col : '#1e293b';
    ctx.fillRect(x + ox, y + oy, 2, 2);
  });
  // Tiny gifts under tree
  ctx.fillStyle = '#ef4444'; ctx.fillRect(x - 10, y - 2, 5, 4);
  ctx.fillStyle = '#38bdf8'; ctx.fillRect(x + 5, y - 2, 5, 4);
}

function drawRoadBrazier(ctx, x, y, tick) {
  ctx.fillStyle = 'rgba(251, 146, 60, 0.22)';
  ctx.beginPath(); ctx.arc(x, y - 4, 16, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#334155'; ctx.fillRect(x - 4, y - 3, 8, 6);
  const fl = Math.sin(tick * 0.2 + x) * 1.5;
  ctx.fillStyle = '#f97316'; ctx.fillRect(x - 3, y - 8 + fl, 6, 6);
  ctx.fillStyle = '#fde047'; ctx.fillRect(x - 1, y - 7 + fl * 0.5, 3, 4);
}

function drawFestiveSnowman(ctx, x, y, tick) {
  ctx.fillStyle = 'rgba(0,0,0,0.22)'; ctx.fillRect(x - 8, y + 2, 16, 3);
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(x - 7, y - 8, 14, 10);
  ctx.fillRect(x - 5, y - 16, 10, 9);
  ctx.fillRect(x - 4, y - 22, 8, 7);
  // Red scarf + fluttering tail
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(x - 5, y - 16, 10, 2);
  ctx.fillRect(x + 4, y - 15 + Math.sin(tick * 0.1 + x) * 1, 3, 5);
  // Carrot nose & eyes
  ctx.fillStyle = '#18181b'; ctx.fillRect(x - 2, y - 20, 1, 1); ctx.fillRect(x + 1, y - 20, 1, 1);
  ctx.fillStyle = '#f97316'; ctx.fillRect(x, y - 19, 4, 1);
  // Top hat with gold band
  ctx.fillStyle = '#1e293b'; ctx.fillRect(x - 5, y - 24, 10, 2); ctx.fillRect(x - 3, y - 29, 6, 5);
  ctx.fillStyle = '#fde047'; ctx.fillRect(x - 3, y - 25, 6, 1);
}

function drawGiftPile(ctx, x, y) {
  ctx.fillStyle = '#dc2626'; ctx.fillRect(x - 8, y - 7, 10, 8);
  ctx.fillStyle = '#fde047'; ctx.fillRect(x - 4, y - 7, 2, 8); ctx.fillRect(x - 8, y - 4, 10, 2);
  ctx.fillStyle = '#2563eb'; ctx.fillRect(x + 3, y - 6, 8, 7);
  ctx.fillStyle = '#f8fafc'; ctx.fillRect(x + 6, y - 6, 2, 7);
  ctx.fillStyle = '#16a34a'; ctx.fillRect(x - 3, y - 13, 8, 6);
  ctx.fillStyle = '#fb7185'; ctx.fillRect(x, y - 13, 2, 6);
}

function drawCandyCanePost(ctx, x, y, tick) {
  ctx.fillStyle = 'rgba(253, 224, 71, 0.2)';
  ctx.beginPath(); ctx.arc(x, y - 16, 11, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f8fafc'; ctx.fillRect(x - 1, y - 16, 3, 18);
  ctx.fillStyle = '#ef4444';
  ctx.fillRect(x - 1, y - 14, 3, 3);
  ctx.fillRect(x - 1, y - 8, 3, 3);
  ctx.fillRect(x - 1, y - 2, 3, 3);
  ctx.fillRect(x + 1, y - 18, 4, 3);
  ctx.fillStyle = Math.sin(tick * 0.1 + x + y) > -0.3 ? '#fde047' : '#f59e0b';
  ctx.fillRect(x + 3, y - 15, 2, 2);
}

function drawGlowingReindeer(ctx, x, y, tick) {
  // Warm golden illuminated wireframe-style European Christmas reindeer!
  ctx.fillStyle = 'rgba(253, 224, 71, 0.16)';
  ctx.beginPath(); ctx.arc(x, y - 10, 18, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fde047';
  ctx.fillRect(x - 8, y - 12, 16, 6);  // body
  ctx.fillRect(x - 7, y - 6, 2, 7);    // back leg
  ctx.fillRect(x + 5, y - 6, 2, 7);    // front leg
  ctx.fillRect(x + 6, y - 19, 3, 9);   // neck
  ctx.fillRect(x + 6, y - 21, 7, 4);   // head
  // Antlers
  ctx.fillStyle = '#fef08a';
  ctx.fillRect(x + 6, y - 26, 2, 5);
  ctx.fillRect(x + 4, y - 25, 2, 2);
  ctx.fillRect(x + 9, y - 25, 2, 2);
  // Glowing red Rudolph nose!
  ctx.fillStyle = Math.sin(tick * 0.15 + y) > -0.4 ? '#ef4444' : '#fb7185';
  ctx.fillRect(x + 13, y - 20, 2, 2);
}

// ---- Interactive Bustling Christmas Crowd Along the Entire Street! ----
const CROWD_COATS = ['#b91c1c', '#1d4ed8', '#15803d', '#7c3aed', '#9a3412', '#0f766e', '#be123c', '#334155', '#a16207'];
const CROWD_HATS = ['#fef3c7', '#ef4444', '#fde047', '#fbcfe8', '#38bdf8', '#fb7185', '#f8fafc', '#34d399'];
const CROWD_SCARVES = ['#fbbf24', '#f8fafc', '#ef4444', '#fde047', '#fef3c7', '#38bdf8', '#fb7185'];
const CROWD_LINES = [
  'Вас тут не стояло!',
  'Я просто спросить!',
  'Ой, мой глинтвейн!',
  'Кто крайний?!',
  'Не толкайтесь!',
  'Куда без очереди?!',
  'Толпище!!',
  'С Рождеством!',
  'Двигаемся!',
  'Merry Xmas!',
  'Осторожно, пряник!',
  'Не протолкнуться!',
];

const ANYA_CALM_LINES = [
  'Я спокойна… 😇',
  'Никому не хамим…',
  'Глубокий вдох…',
  'Я не токсичная!',
  'С Рождеством… 🙂',
  'Терпим, терпим…',
];
let anyaCalmText = '';
let anyaCalmTimer = 0;

// MASSIVE 640-person wall-to-wall Christmas crowd!
// 320 across the whole street + 320 packed WALL-TO-WALL across the 730px gauntlet (y = 2255..2975)!
const ROAD_CROWD = [
  ...Array.from({ length: 320 }, (_, i) => {
    const rowY = 175 + Math.floor(i * 10.2) + ((i * 17) % 12) - 6;
    const center = 44 + ((i * 113) % 392);
    return {
      x: center,
      y: rowY,
      homeX: center,
      homeY: rowY,
      span: 24 + (i % 5) * 16,
      vx: (i % 2 === 0 ? 1 : -1) * (0.22 + (i % 6) * 0.05),
      pushX: 0,
      pushY: 0,
      coat: CROWD_COATS[i % CROWD_COATS.length],
      hat: CROWD_HATS[(i * 3) % CROWD_HATS.length],
      scarf: CROWD_SCARVES[(i * 5) % CROWD_SCARVES.length],
      bag: i % 2 === 0 ? ['#ef4444', '#22c55e', '#fde047', '#38bdf8'][i % 4] : null,
      phase: i * 0.91,
      bubble: '',
      bubbleTimer: 0,
      isQueue: false,
    };
  }),
  // 320-person WALL-TO-WALL packed Christmas crowd & snaking queue from Day 24 (y=2255) to Day 25 (y=2970)!
  ...Array.from({ length: 320 }, (_, i) => {
    const frac = i / 319;
    const qY = 2255 + frac * 715;
    // Half packed densely across the ENTIRE street width, half forming a tight snaking queue on the path!
    const onQueue = i % 2 === 0;
    const baseX = onQueue
      ? 164 + (342 - 164) * frac + Math.sin(frac * Math.PI * 8) * 42 + ((i % 3) - 1) * 14
      : 44 + ((i * 97) % 392);
    return {
      x: Math.max(36, Math.min(444, baseX)),
      y: qY,
      homeX: Math.max(36, Math.min(444, baseX)),
      homeY: qY,
      span: onQueue ? 8 : 26,
      vx: (i % 2 === 0 ? 1 : -1) * (onQueue ? 0.09 : 0.24),
      pushX: 0,
      pushY: 0,
      coat: CROWD_COATS[(i + 2) % CROWD_COATS.length],
      hat: CROWD_HATS[(i * 5) % CROWD_HATS.length],
      scarf: CROWD_SCARVES[(i * 3) % CROWD_SCARVES.length],
      bag: i % 2 === 1 ? ['#ef4444', '#fde047', '#22c55e', '#38bdf8'][i % 4] : null,
      phase: i * 0.57,
      bubble: '',
      bubbleTimer: 0,
      isQueue: onQueue,
    };
  }),
];

// Returns a gentle speed multiplier (0.55..1.0) so Anya feels herself squeezing through the dense crowd!
export function getRoadCrowdSpeedFactor(px, py) {
  let nearby = 0;
  for (const p of ROAD_CROWD) {
    if(p.homeY>=3050)continue; // Custom shop and party routes take over near the shore.
    if (Math.abs(p.y - py) > 22) continue;
    if (Math.hypot((p.x + p.pushX) - px, (p.y + p.pushY) - py) < 20) nearby++;
  }
  if (nearby >= 4) return 0.55;
  if (nearby >= 2) return 0.72;
  if (nearby >= 1) return 0.86;
  return 1.0;
}

function drawCrowdPerson(ctx, p, tick) {
  const x = Math.round(p.x + p.pushX);
  const y = Math.round(p.y + p.pushY);
  const bob = Math.abs(Math.sin(tick * 0.11 + p.phase)) * 1.5;

  const dir=p.vx>=0?1:-1,step=Math.sin(tick*.11+p.phase);
  const u=x+(p.bag||p.isQueue?0:Math.round(1.3*Math.sin(p.phase+tick*.053))),v=y-Math.round(bob);
  ctx.fillStyle='#19254444';ctx.fillRect(x-5,y,10,3);
  ctx.fillStyle='#212036';
  for(const d of [-1,1])ctx.fillRect(x+d*2-1,y-3+Math.round(d*step),3,4);
  ctx.fillStyle=p.coat;ctx.fillRect(x-5,v-12,10,10);
  ctx.fillStyle='#ffffff68';ctx.fillRect(x-3,v-10,1,7);
  ctx.fillStyle='#542f37';ctx.fillRect(u-4,v-17,8,7);
  ctx.fillStyle='#ffcb9d';ctx.fillRect(u-3,v-16,6,6);
  ctx.fillStyle='#271f31';ctx.fillRect(u-1,v-15,1,2);ctx.fillRect(u+2*dir,v-15,1,2);
  ctx.fillStyle='#dc7357';ctx.fillRect(u-3*dir,v-13,2,2);
  ctx.fillStyle=p.hat;ctx.fillRect(u-4,v-20,8,4);
  ctx.fillStyle='#fff7e2';ctx.fillRect(u-5,v-18,10,2);ctx.fillRect(u-1,v-22,3,2);
  ctx.fillStyle=p.scarf;ctx.fillRect(u-5,v-11,10,2);ctx.fillRect(u-5*dir,v-10,2,5);
  const side=x+dir*7;
  if(p.bag){
   ctx.fillStyle='#442a38';ctx.fillRect(side-2,v-8,5,4);
   ctx.fillStyle=p.bag;ctx.fillRect(side-3,v-6,7,7);
   ctx.fillStyle='#fff0c9';ctx.fillRect(side-3,v-4,7,1);ctx.fillRect(side,v-6,1,7);
  }else{
   const lift=Math.round(Math.sin(p.phase+tick*.07)*2);
   ctx.fillStyle='#b93139';ctx.fillRect(side-2,v-10+lift,5,6);
   ctx.fillStyle='#fff7e0';ctx.fillRect(side-2,v-10+lift,5,2);
   if(!p.isQueue)ctx.fillRect(side,v-14+lift,1,2);
  }

  // Tiny festive reaction bubble when Anya squeezes past!
  if (p.bubbleTimer > 0 && p.bubble) {
    ctx.save();
    ctx.font = 'bold 7px monospace';
    const tw = ctx.measureText(p.bubble).width;
    const bw = Math.ceil(tw) + 8;
    const bx = Math.max(4, Math.min(476 - bw, x - bw / 2));
    const by = y - 32 - bob;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
    ctx.fillRect(bx, by, bw, 11);
    ctx.strokeStyle = 'rgba(253, 224, 71, 0.7)';
    ctx.lineWidth = 1;
    ctx.strokeRect(bx + 0.5, by + 0.5, bw - 1, 10);
    ctx.fillStyle = '#fef08a';
    ctx.fillText(p.bubble, bx + 4, by + 8);
    ctx.restore();
  }
}

export function drawRoadMarketAtmosphere(ctx, tick, camY = 0, player = null, fields = [], height = 340) {
  // 1. Dense twinkling European pine-and-star festoon arches EVERY ~120px from top to bottom!
  for (let fy = 185; fy <= 3100; fy += 120) {
    if (fy < camY - 60 || fy > camY + height + 60) continue;
    drawRoadFestoon(ctx, fy, tick);
  }

  // 2. Candy-cane glow posts lining the center-left and center-right along the path!
  for (let cy = 200; cy <= 3100; cy += 140) {
    if (cy < camY - 100 || cy > camY + height + 60) continue;
    drawCandyCanePost(ctx, 132 + Math.sin(cy * 0.01) * 18, cy, tick);
    drawCandyCanePost(ctx, 348 + Math.cos(cy * 0.01) * 18, cy + 70, tick);
  }

  // Queue banner sign at the start of the long Day 24 -> Day 25 gauntlet!
  if (2260 >= camY - 60 && 2260 <= camY + height + 60) {
    ctx.fillStyle = '#5c3317'; ctx.fillRect(198, 2248, 4, 24); ctx.fillRect(342, 2248, 4, 24);
    ctx.fillStyle = '#b91c1c'; ctx.fillRect(192, 2236, 160, 16);
    ctx.strokeStyle = '#fde047'; ctx.lineWidth = 1; ctx.strokeRect(192.5, 2236.5, 159, 15);
    ctx.fillStyle = '#fef08a'; ctx.font = 'bold 7px monospace';
    ctx.fillText('ОЧЕРЕДЬ НА ЯРМАРКУ · НЕ ХАМИТЬ!', 199, 2247);
  }

  // 3. Cozy wooden European market chalets & mulled-wine kiosks along the ENTIRE walk!
  const kiosks = [
    { x: 420, y: 270, a: '#b91c1c', b: '#fef3c7', kind: 'mulled' },
    { x: 64,  y: 430, a: '#15803d', b: '#fde047', kind: 'ginger' },
    { x: 422, y: 625, a: '#dc2626', b: '#f8fafc', kind: 'toys' },
    { x: 62,  y: 810, a: '#1d4ed8', b: '#fef08a', kind: 'mulled' },
    { x: 422, y: 1015, a: '#b91c1c', b: '#fbbf24', kind: 'ginger' },
    { x: 66,  y: 1200, a: '#15803d', b: '#f8fafc', kind: 'toys' },
    { x: 420, y: 1410, a: '#dc2626', b: '#fde047', kind: 'mulled' },
    { x: 64,  y: 1680, a: '#b91c1c', b: '#fef3c7', kind: 'ginger' },
    { x: 64,  y: 1852, a: '#b91c1c', b: '#fef3c7', kind: 'mulled' },
    { x: 422, y: 1945, a: '#15803d', b: '#fde047', kind: 'ginger' },
    { x: 66,  y: 2036, a: '#dc2626', b: '#f8fafc', kind: 'toys' },
    { x: 424, y: 2124, a: '#1d4ed8', b: '#fef08a', kind: 'mulled' },
    { x: 420, y: 2216, a: '#b91c1c', b: '#fbbf24', kind: 'ginger' },
    { x: 68,  y: 2306, a: '#15803d', b: '#f8fafc', kind: 'mulled' },
    { x: 416, y: 2402, a: '#dc2626', b: '#fde047', kind: 'toys' },
    { x: 68,  y: 2510, a: '#b91c1c', b: '#fef3c7', kind: 'mulled' },
  ];
  for (const k of kiosks) {
    if (k.y < camY - 60 || k.y > camY + height + 60) continue;
    drawRoadKiosk(ctx, k.x, k.y, k.a, k.b, k.kind, tick);
  }

  // 4. Festive Snowmen, Gift Piles & Illuminated Golden Reindeer RIGHT BETWEEN STATIONS!
  for (let sy = 250; sy <= 2580; sy += 210) {
    if (sy < camY - 160 || sy > camY + height + 60) continue;
    const leftSide = Math.floor(sy / 210) % 2 === 0;
    drawFestiveSnowman(ctx, leftSide ? 114 : 366, sy, tick);
    drawGiftPile(ctx, leftSide ? 360 : 122, sy + 64);
    drawGlowingReindeer(ctx, leftSide ? 352 : 126, sy + 128, tick);
  }

  // 5. Glowing decorated Christmas trees & warm street fire-braziers!
  const roadTrees = [
    [382, 290], [104, 452], [382, 646], [106, 830], [382, 1038], [108, 1222],
    [382, 1430], [106, 1700], [102, 1872], [382, 1962], [104, 2054], [382, 2142],
    [382, 2236], [106, 2324], [380, 2418], [104, 2530],
  ];
  for (const [tx, ty] of roadTrees) {
    if (ty < camY - 50 || ty > camY + height + 60) continue;
    drawRoadMiniTree(ctx, tx, ty, tick);
  }
  const braziers = [
    [390, 280], [92, 444], [392, 636], [92, 822], [390, 1422],
    [94, 1864], [390, 1956], [96, 2048], [390, 2226], [98, 2318], [388, 2410],
  ];
  for (const [bx, by] of braziers) {
    if (by < camY - 40 || by > camY + height + 60) continue;
    drawRoadBrazier(ctx, bx, by, tick);
  }

  // 6. Bustling interactive Christmas Market crowd that Anya squeezes through!
  for (const p of ROAD_CROWD) {
    if(p.homeY>=3050)continue; // Custom shop and party routes take over near the shore.
    if (p.y < camY - 50 || p.y > camY + height + 60) continue;
    // Patrol along the street
    p.x += p.vx;
    if (p.x < Math.max(42, p.homeX - p.span)) { p.x = Math.max(42, p.homeX - p.span); p.vx = Math.abs(p.vx); }
    if (p.x > Math.min(438, p.homeX + p.span)) { p.x = Math.min(438, p.homeX + p.span); p.vx = -Math.abs(p.vx); }

    // Smoothly step aside & pop a festive greeting when Anya squeezes past!
    if (player) {
      const dx = (p.x + p.pushX) - player.x;
      const dy = (p.y + p.pushY) - player.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 22 && dist > 0.1) {
        const force = (22 - dist) * 0.45;
        p.pushX += (dx / dist) * force;
        p.pushY += (dy / dist) * force * 0.5;
        if (p.bubbleTimer <= 0) {
          p.bubble = CROWD_LINES[Math.floor(Math.random() * CROWD_LINES.length)];
          p.bubbleTimer = 95;
        }
        // Anya tries very hard not to snap at anyone in the queue!
        if (anyaCalmTimer <= 0) {
          anyaCalmText = ANYA_CALM_LINES[Math.floor(Math.random() * ANYA_CALM_LINES.length)];
          anyaCalmTimer = 110;
        }
      }
    }
    p.pushX *= 0.92;
    p.pushY *= 0.92;
    if (p.bubbleTimer > 0) p.bubbleTimer--;

    const lifted=fields.some(a=>Math.abs(p.y-a.y)<58&&Math.hypot(p.x+p.pushX-a.x,p.y+p.pushY-a.y)<65);
    if(lifted){ctx.save();ctx.translate(0,-29+Math.sin(tick*.047+p.phase)*6);}
    drawCrowdPerson(ctx, p, tick);
    if(lifted)ctx.restore();
  }

  // Draw Anya's calm "don't snap!" self-control bubble above her while squeezing through!
  if (player && anyaCalmTimer > 0) {
    anyaCalmTimer--;
    ctx.save();
    ctx.font = 'bold 7.5px monospace';
    const tw = ctx.measureText(anyaCalmText).width;
    const bw = Math.ceil(tw) + 10;
    const bx = Math.max(6, Math.min(474 - bw, Math.round(player.x - bw / 2)));
    const by = Math.round(player.y - 34);
    ctx.fillStyle = 'rgba(254, 243, 199, 0.95)';
    ctx.fillRect(bx, by, bw, 12);
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 1;
    ctx.strokeRect(bx + 0.5, by + 0.5, bw - 1, 11);
    ctx.fillStyle = '#78350f';
    ctx.fillText(anyaCalmText, bx + 5, by + 9);
    ctx.restore();
  }
}

