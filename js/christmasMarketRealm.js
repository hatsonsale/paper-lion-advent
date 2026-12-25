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
  const visitors = [
    { x: 112, y: 176, minX: 78, maxX: 205, vx: 0.28, coat: '#b91c1c', hat: '#fef3c7', scarf: '#fbbf24', phase: 0.4 },
    { x: 356, y: 184, minX: 265, maxX: 410, vx: -0.24, coat: '#1d4ed8', hat: '#ef4444', scarf: '#f8fafc', phase: 1.7 },
    { x: 200, y: 222, minX: 95, maxX: 385, vx: 0.22, coat: '#15803d', hat: '#fde047', scarf: '#ef4444', phase: 2.9 },
    { x: 300, y: 158, minX: 255, maxX: 392, vx: -0.2, coat: '#7c3aed', hat: '#fbcfe8', scarf: '#fde047', phase: 4.1 },
    { x: 158, y: 204, minX: 84, maxX: 230, vx: -0.25, coat: '#9a3412', hat: '#38bdf8', scarf: '#fef3c7', phase: 5.2 },
    { x: 404, y: 214, minX: 290, maxX: 432, vx: 0.21, coat: '#0f766e', hat: '#fb7185', scarf: '#fef08a', phase: 0.9 },
  ];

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

  // 4. Overhead Crisscrossing Festive String Lights!
  const drawStringLights = (x1, y1, x2, y2, count) => {
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + 14, x2, y2);
    ctx.stroke();
    const bulbCols = ['#fde047', '#fb7185', '#34d399', '#38bdf8', '#fbbf24'];
    for (let i = 1; i < count; i++) {
      const f = i / count;
      const bx = x1 + (x2 - x1) * f;
      const by = y1 + (y2 - y1) * f + Math.sin(f * Math.PI) * 10;
      const lit = Math.sin(tick * 0.08 + i * 1.4) > -0.35;
      ctx.fillStyle = lit ? bulbCols[i % bulbCols.length] : '#475569';
      ctx.fillRect(Math.round(bx), Math.round(by), 2, 2);
    }
  };
  drawStringLights(10, 82, 240, 74, 14);
  drawStringLights(240, 74, 470, 82, 14);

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
  // Shadow
  ctx.fillStyle = 'rgba(9, 13, 24, 0.34)';
  ctx.fillRect(x - 20, y + 8, 40, 5);
  // Warm golden spill on snow
  ctx.fillStyle = 'rgba(251, 191, 36, 0.14)';
  ctx.fillRect(x - 24, y - 4, 48, 16);
  // Wooden stall body
  ctx.fillStyle = '#5c3317';
  ctx.fillRect(x - 18, y - 16, 36, 25);
  // Glowing lit window
  ctx.fillStyle = '#fef08a';
  ctx.fillRect(x - 14, y - 11, 28, 11);
  // Inside goods
  if (kind === 'mulled') {
    ctx.fillStyle = '#991b1b';
    ctx.fillRect(x - 10, y - 6, 7, 6);
    ctx.fillRect(x + 2, y - 6, 7, 6);
    // Rising steam
    const sy = Math.sin(tick * 0.08 + x) * 2;
    ctx.fillStyle = 'rgba(255,255,255,0.65)';
    ctx.fillRect(x - 7, y - 15 + sy, 2, 4);
    ctx.fillRect(x + 5, y - 16 - sy, 2, 4);
  } else if (kind === 'ginger') {
    ctx.fillStyle = '#92400e';
    ctx.fillRect(x - 11, y - 9, 5, 5);
    ctx.fillRect(x - 3, y - 9, 5, 5);
    ctx.fillRect(x + 5, y - 9, 5, 5);
  } else {
    // Toys & ornaments
    ctx.fillStyle = '#ef4444'; ctx.fillRect(x - 10, y - 8, 5, 5);
    ctx.fillStyle = '#38bdf8'; ctx.fillRect(x - 2, y - 8, 5, 5);
    ctx.fillStyle = '#22c55e'; ctx.fillRect(x + 6, y - 8, 5, 5);
  }
  // Wooden counter
  ctx.fillStyle = '#78350f';
  ctx.fillRect(x - 19, y, 38, 9);
  ctx.fillStyle = '#b45309';
  ctx.fillRect(x - 19, y - 1, 38, 2);
  // Striped European awning + snow cap
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = i % 2 === 0 ? awA : awB;
    ctx.fillRect(x - 21 + i * 7, y - 22, 7, 7);
  }
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(x - 21, y - 24, 42, 2);
  // Fairy bulbs under roof
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = Math.sin(tick * 0.09 + i + y) > -0.25 ? '#fde047' : '#78350f';
    ctx.fillRect(x - 16 + i * 8, y - 14, 2, 2);
  }
}

function drawRoadFestoon(ctx, y, tick) {
  // Wooden lantern poles on left & right of path
  ctx.fillStyle = '#451a03';
  ctx.fillRect(46, y - 18, 3, 24);
  ctx.fillRect(431, y - 18, 3, 24);
  ctx.fillStyle = '#fde047';
  ctx.fillRect(45, y - 20, 5, 4);
  ctx.fillRect(430, y - 20, 5, 4);
  // Curved string across road
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.32)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(48, y - 16);
  ctx.quadraticCurveTo(240, y + 2, 432, y - 16);
  ctx.stroke();
  const cols = ['#fde047', '#fb7185', '#34d399', '#38bdf8', '#fbbf24'];
  for (let i = 1; i < 16; i++) {
    const f = i / 16;
    const bx = 48 + 384 * f;
    const by = y - 16 + Math.sin(f * Math.PI) * 10;
    const lit = Math.sin(tick * 0.08 + i * 1.3 + y) > -0.35;
    ctx.fillStyle = lit ? cols[i % cols.length] : '#475569';
    ctx.fillRect(Math.round(bx), Math.round(by), 2, 2);
  }
}

function drawRoadMiniTree(ctx, x, y, tick) {
  ctx.fillStyle = 'rgba(0,0,0,0.28)';
  ctx.fillRect(x - 9, y + 2, 18, 4);
  ctx.fillStyle = '#78350f';
  ctx.fillRect(x - 2, y - 2, 4, 5);
  ctx.fillStyle = '#14532d'; ctx.fillRect(x - 10, y - 9, 20, 8);
  ctx.fillStyle = '#166534'; ctx.fillRect(x - 7, y - 16, 14, 8);
  ctx.fillStyle = '#15803d'; ctx.fillRect(x - 4, y - 22, 8, 7);
  ctx.fillStyle = '#fde047'; ctx.fillRect(x - 1, y - 25, 3, 3);
  const bulbs = [[-5, -6, '#ef4444'], [4, -6, '#38bdf8'], [-2, -13, '#fde047'], [3, -12, '#fb7185']];
  bulbs.forEach(([ox, oy, col], i) => {
    ctx.fillStyle = Math.sin(tick * 0.1 + i + x) > -0.3 ? col : '#1e293b';
    ctx.fillRect(x + ox, y + oy, 2, 2);
  });
}

export function drawRoadMarketAtmosphere(ctx, tick) {
  // 1. Twinkling European festoon arches stretched between stations
  const festoonYs = [1380, 1605, 1840, 1938, 2028, 2118, 2208, 2298, 2388];
  for (const fy of festoonYs) {
    drawRoadFestoon(ctx, fy, tick);
  }

  // 2. Cozy wooden European market kiosks tucked off the path between stations
  const kiosks = [
    { x: 64, y: 1852, a: '#b91c1c', b: '#fef3c7', kind: 'mulled' },
    { x: 422, y: 1945, a: '#15803d', b: '#fde047', kind: 'ginger' },
    { x: 66, y: 2036, a: '#dc2626', b: '#f8fafc', kind: 'toys' },
    { x: 424, y: 2124, a: '#1d4ed8', b: '#fef08a', kind: 'mulled' },
    { x: 420, y: 2216, a: '#b91c1c', b: '#fbbf24', kind: 'ginger' },
    { x: 68, y: 2306, a: '#15803d', b: '#f8fafc', kind: 'mulled' },
    { x: 416, y: 2402, a: '#dc2626', b: '#fde047', kind: 'toys' },
  ];
  for (const k of kiosks) {
    drawRoadKiosk(ctx, k.x, k.y, k.a, k.b, k.kind, tick);
  }

  // 3. Extra glowing decorated Christmas trees along the lower festive road
  const roadTrees = [
    [98, 1872], [386, 1962], [104, 2054], [382, 2142],
    [384, 2236], [106, 2324], [380, 2418], [104, 2468],
  ];
  for (const [tx, ty] of roadTrees) {
    drawRoadMiniTree(ctx, tx, ty, tick);
  }

  // 4. Strolling European market-goers walking between stations with warm mugs!
  const walkers = [
    { baseX: 118, span: 48, y: 1864, spd: 0.008, coat: '#b91c1c', hat: '#fef3c7', scarf: '#fbbf24', ph: 0.2 },
    { baseX: 356, span: 44, y: 1956, spd: 0.007, coat: '#1d4ed8', hat: '#ef4444', scarf: '#f8fafc', ph: 1.8 },
    { baseX: 116, span: 46, y: 2048, spd: 0.009, coat: '#15803d', hat: '#fde047', scarf: '#ef4444', ph: 3.1 },
    { baseX: 352, span: 42, y: 2138, spd: 0.008, coat: '#7c3aed', hat: '#fbcfe8', scarf: '#fde047', ph: 4.5 },
    { baseX: 358, span: 46, y: 2230, spd: 0.007, coat: '#9a3412', hat: '#38bdf8', scarf: '#fef3c7', ph: 2.4 },
    { baseX: 114, span: 50, y: 2320, spd: 0.008, coat: '#0f766e', hat: '#fb7185', scarf: '#fef08a', ph: 0.9 },
    { baseX: 350, span: 44, y: 2412, spd: 0.007, coat: '#b91c1c', hat: '#fde047', scarf: '#f8fafc', ph: 5.3 },
  ];
  for (const w of walkers) {
    const wave = Math.sin(tick * w.spd + w.ph);
    const dir = Math.cos(tick * w.spd + w.ph) >= 0 ? 1 : -1;
    drawVisitor(ctx, { x: w.baseX + wave * w.span, y: w.y, vx: dir, coat: w.coat, hat: w.hat, scarf: w.scarf, phase: w.ph }, tick);
  }
}

