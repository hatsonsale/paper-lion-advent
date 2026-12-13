// Walkable interior scene for Кинотеатр «Сноб» (Station 6 — 6 декабря)
// Room 1: Detailed Cinema Lobby (popcorn bar, posters, velvet ropes, doors to Hall 1)
// Room 2: Detailed Cinema Hall (big screen, projector beam, audience, sweaty guy, 3 seats for Anya, Nikita & Paper Lion!)

import {
  drawAnyaSprite,
  drawNikitaSprite,
  drawPaperLionSprite,
  drawFestiveTree,
  drawStringLights,
} from './sprites.js?v=50';

export const CINEMA_POPCORN = [
  { id: 'caramel', label: '🍿 Карамельный (золотая классика)', note: 'карамельным попкорном' },
  { id: 'cheese', label: '🧀 Сырный (чтобы хрустеть на весь зал)', note: 'сырным попкорном' },
  { id: 'salt', label: '🧂 Солёный (выбор пуриста)', note: 'солёным попкорном' },
  { id: 'none', label: '🧐 Без попкорна, я же сноб (но потом буду таскать у Никиты)', note: 'гордым ничего' },
];

export const CINEMA_DRINKS = [
  { id: 'coffee', label: '☕ Кофе (аллергии же нет!)', note: 'кофе' },
  { id: 'cola', label: '🥤 Кола со льдом', note: 'колой со льдом' },
  { id: 'water', label: '💧 Вода без газа за 450₽ (элитная)', note: 'элитной водой за 450₽' },
  { id: 'sparkling', label: '🥂 Тайное игристое в бумажном стаканчике', note: 'тайным игристым' },
];

export function createCinemaScene() {
  return {
    active: false,
    room: 'lobby', // 'lobby' | 'hall'
    anya: { x: 240, y: 232, dir: 1, walkFrame: 0, walkTimer: 0, targetX: null, targetY: null, pending: null },
    nikita: { x: 214, y: 238, dir: 1, walkFrame: 0 },
    lion: { x: 262, y: 240 },
    popcorn: null,
    drink: null,
    seated: false,
    lightsDim: 0,
    nearSpot: null,
  };
}

export function enterCinemaLobby(scene) {
  scene.active = true;
  scene.room = 'lobby';
  scene.seated = false;
  scene.lightsDim = 0;
  scene.anya.x = 240;
  scene.anya.y = 232;
  scene.anya.targetX = null;
  scene.anya.targetY = null;
  scene.anya.pending = null;
  scene.nikita.x = 212;
  scene.nikita.y = 236;
  scene.lion.x = 264;
  scene.lion.y = 238;
}

export function enterCinemaHall(scene) {
  scene.room = 'hall';
  scene.seated = false;
  scene.lightsDim = 0;
  scene.anya.x = 64;
  scene.anya.y = 236;
  scene.anya.targetX = null;
  scene.anya.targetY = null;
  scene.anya.pending = null;
  scene.nikita.x = 46;
  scene.nikita.y = 242;
  scene.lion.x = 80;
  scene.lion.y = 244;
}

export function getCinemaHotspots(scene) {
  if (scene.room === 'lobby') {
    return [
      { id: 'bar', x: 112, y: 144, r: 44, label: 'Подойти к стойке попкорн-бара 🍿' },
      { id: 'posters', x: 244, y: 120, r: 36, label: 'Рассмотреть афиши кинотеатра 🎬' },
      { id: 'hall_door', x: 382, y: 132, r: 38, label: 'Зайти в Кинозал №1 🚪' },
      { id: 'exit', x: 240, y: 256, r: 30, label: 'Выйти обратно на улицу ❄️' },
    ];
  }
  return [
    { id: 'seats', x: 274, y: 162, r: 42, label: 'Сесть втроём рядом с мужиком 💺' },
    { id: 'sweaty', x: 184, y: 158, r: 24, label: 'Принюхаться к соседу 🥵💨' },
    { id: 'back_lobby', x: 56, y: 254, r: 28, label: 'Вернуться в фойе' },
  ];
}

export function updateCinemaScene(scene, keys, canMove, tick, onTriggerHotspot) {
  if (scene.seated) {
    scene.lightsDim = Math.min(0.45, scene.lightsDim + 0.015);
    scene.nearSpot = null;
    return;
  }

  if (canMove) {
    let dx = 0;
    let dy = 0;
    if (keys['ArrowLeft'] || keys['KeyA']) dx -= 1;
    if (keys['ArrowRight'] || keys['KeyD']) dx += 1;
    if (keys['ArrowUp'] || keys['KeyW']) dy -= 1;
    if (keys['ArrowDown'] || keys['KeyS']) dy += 1;

    const a = scene.anya;
    const speed = 1.65;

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
      const minY = scene.room === 'lobby' ? 124 : 112;
      const maxY = 254;
      a.x = Math.max(24, Math.min(456, a.x + dx));
      a.y = Math.max(minY, Math.min(maxY, a.y + dy));
      a.walkTimer++;
      if (a.walkTimer % 7 === 0) a.walkFrame = (a.walkFrame + 1) % 4;
    } else {
      a.walkFrame = 0;
    }
  }

  // Nikita & Paper Lion follow Anya smoothly inside the cinema!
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

  // Check proximity to room hotspots
  scene.nearSpot = null;
  let best = 999;
  for (const h of getCinemaHotspots(scene)) {
    const dist = Math.hypot(scene.anya.x - h.x, scene.anya.y - h.y);
    if (dist < h.r && dist < best) {
      best = dist;
      scene.nearSpot = h;
    }
  }
}

export function handleCinemaClick(scene, gx, gy, onTriggerHotspot) {
  if (scene.seated) return;
  for (const h of getCinemaHotspots(scene)) {
    if (Math.hypot(gx - h.x, gy - h.y) < h.r) {
      if (Math.hypot(scene.anya.x - h.x, scene.anya.y - h.y) < h.r + 14) {
        onTriggerHotspot(h.id);
      } else {
        scene.anya.targetX = h.x;
        scene.anya.targetY = Math.max(scene.room === 'lobby' ? 128 : 118, Math.min(252, h.y + 10));
        scene.anya.pending = h.id;
      }
      return;
    }
  }
  scene.anya.targetX = Math.max(24, Math.min(456, gx));
  scene.anya.targetY = Math.max(scene.room === 'lobby' ? 124 : 112, Math.min(254, gy));
  scene.anya.pending = null;
}

// ---------- DETAILED PIXEL RENDERING ----------

function drawLobbyRoom(ctx, scene, tick) {
  // 1. Art-deco cinema walls (deep burgundy-plum paneling + golden molding)
  ctx.fillStyle = '#251526';
  ctx.fillRect(0, 0, 480, 118);
  ctx.fillStyle = '#381e36';
  ctx.fillRect(0, 18, 480, 94);
  // Gold crown & wainscot trim
  ctx.fillStyle = '#d4a657';
  ctx.fillRect(0, 16, 480, 2);
  ctx.fillRect(0, 112, 480, 3);

  // Plush crimson patterned cinema carpet floor
  ctx.fillStyle = '#5c1e2a';
  ctx.fillRect(0, 115, 480, 155);
  ctx.fillStyle = '#6e2432';
  for (let y = 122; y < 270; y += 18) {
    for (let x = (y % 36 === 0 ? 10 : 24); x < 480; x += 28) {
      ctx.fillRect(x, y, 8, 8);
      ctx.fillStyle = '#91523f';
      ctx.fillRect(x + 3, y + 3, 2, 2);
      ctx.fillStyle = '#6e2432';
    }
  }

  // Golden carpet runner leading from entrance to bar & hall door
  ctx.fillStyle = '#7d2837';
  ctx.fillRect(216, 150, 48, 120);
  ctx.fillStyle = '#cfa255';
  ctx.fillRect(216, 150, 2, 120);
  ctx.fillRect(262, 150, 2, 120);

  // Warm art-deco wall sconces
  for (const sx of [190, 314, 444]) {
    const glow = ctx.createRadialGradient(sx, 54, 2, sx, 54, 26);
    glow.addColorStop(0, 'rgba(255, 224, 148, 0.45)');
    glow.addColorStop(1, 'rgba(255, 224, 148, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(sx, 54, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffe599';
    ctx.fillRect(sx - 2, 48, 5, 10);
    ctx.fillStyle = '#b5843c';
    ctx.fillRect(sx - 3, 58, 7, 2);
  }

  // 2. LEFT: Detailed Popcorn & Drinks Snack Bar!
  // Back shelf & glowing "КИНОБАР" marquee
  ctx.fillStyle = '#1b111e';
  ctx.fillRect(24, 28, 146, 86);
  ctx.fillStyle = '#cfa255';
  ctx.fillRect(28, 32, 138, 14);
  ctx.fillStyle = '#241426';
  ctx.fillRect(30, 34, 134, 10);
  ctx.fillStyle = '#ffe79e';
  ctx.font = '6px "Press Start 2P", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('КИНОБАР', 97, 42);

  // Popcorn glass machine (with warm yellow popcorn pile!)
  ctx.fillStyle = '#b83939';
  ctx.fillRect(36, 56, 30, 34);
  ctx.fillStyle = '#fff0b3';
  ctx.fillRect(40, 62, 22, 22);
  ctx.fillStyle = '#f2c85b';
  ctx.fillRect(42, 74, 18, 10);
  // Animated popping kernel
  if (Math.floor(tick / 12) % 2 === 0) {
    ctx.fillStyle = '#fff9db';
    ctx.fillRect(48, 66, 2, 2);
    ctx.fillRect(54, 69, 2, 2);
  }

  // Friendly bartender behind counter
  ctx.fillStyle = '#2d3a54';
  ctx.fillRect(92, 76, 14, 14);
  ctx.fillStyle = '#f2cfb8';
  ctx.fillRect(94, 66, 10, 10);
  ctx.fillStyle = '#33241c';
  ctx.fillRect(94, 64, 10, 4);
  ctx.fillStyle = '#1b1620';
  ctx.fillRect(96, 70, 2, 2);
  ctx.fillRect(100, 70, 2, 2);

  // Drink dispenser on right of bar
  ctx.fillStyle = '#4a556e';
  ctx.fillRect(128, 60, 28, 30);
  ctx.fillStyle = '#d95b42';
  ctx.fillRect(132, 65, 6, 12);
  ctx.fillStyle = '#4c8bc4';
  ctx.fillRect(140, 65, 6, 12);
  ctx.fillStyle = '#87573a';
  ctx.fillRect(148, 65, 5, 12);

  // Front wooden counter + gold trim + striped cups
  ctx.fillStyle = '#4d2b24';
  ctx.fillRect(22, 92, 152, 34);
  ctx.fillStyle = '#6e3f35';
  ctx.fillRect(24, 94, 148, 28);
  ctx.fillStyle = '#e0b363';
  ctx.fillRect(22, 92, 152, 3);
  // Tiny popcorn buckets on counter
  ctx.fillStyle = '#f5f0e6';
  ctx.fillRect(72, 86, 8, 7);
  ctx.fillStyle = '#d14141';
  ctx.fillRect(74, 86, 2, 7);
  ctx.fillRect(78, 86, 2, 7);

  // Highlight badge above bar if snacks not picked yet
  if (!scene.popcorn || !scene.drink) {
    const bob = Math.round(Math.sin(tick * 0.1) * 2);
    ctx.fillStyle = 'rgba(12, 16, 36, 0.88)';
    ctx.fillRect(66, 13 + bob, 64, 10);
    ctx.fillStyle = '#ffe599';
    ctx.fillText('ПОПКОРН!', 98, 20 + bob);
  }

  // 3. CENTER: 3 Recognizable Iconic Pixel Movie Posters (Jaws, Grand Budapest Hotel, The Matrix)!
  // Poster 1: JAWS (x=196, y=38, 26x38)
  ctx.fillStyle = '#d4a657';
  ctx.fillRect(194, 36, 30, 42);
  ctx.fillStyle = '#d9e8f5'; // bright sky strip
  ctx.fillRect(196, 38, 26, 9);
  ctx.fillStyle = '#d9322c'; // iconic red JAWS title bar
  ctx.fillRect(199, 40, 20, 4);
  ctx.fillStyle = '#1b4978'; // deep ocean blue
  ctx.fillRect(196, 47, 26, 29);
  ctx.fillStyle = '#133457';
  ctx.fillRect(196, 58, 26, 18);
  // Tiny swimmer silhouette on surface
  ctx.fillStyle = '#f2c8b0';
  ctx.fillRect(206, 46, 6, 2);
  // Iconic huge shark nose & red jaws rising from below!
  ctx.fillStyle = '#6f849c';
  ctx.fillRect(201, 62, 16, 14);
  ctx.fillRect(203, 57, 12, 6);
  ctx.fillRect(206, 53, 6, 4);
  ctx.fillStyle = '#e8edf2'; // white belly
  ctx.fillRect(204, 64, 10, 12);
  ctx.fillStyle = '#c42b2b'; // open jaws
  ctx.fillRect(204, 59, 10, 4);
  ctx.fillStyle = '#ffffff'; // tiny teeth
  ctx.fillRect(205, 59, 1, 1);
  ctx.fillRect(208, 59, 1, 1);
  ctx.fillRect(211, 59, 1, 1);

  // Poster 2: THE GRAND BUDAPEST HOTEL (x=234, y=38, 26x38)
  ctx.fillStyle = '#d4a657';
  ctx.fillRect(232, 36, 30, 42);
  ctx.fillStyle = '#a8cce8'; // pastel sky
  ctx.fillRect(234, 38, 26, 14);
  ctx.fillStyle = '#f2f7fc'; // snowy mountains
  ctx.fillRect(234, 48, 26, 8);
  ctx.fillStyle = '#f7d972'; // yellow title bar at top
  ctx.fillRect(237, 40, 20, 3);
  // Iconic symmetrical pink hotel facade + purple domes!
  ctx.fillStyle = '#5c416e'; // purple mansard roof & spires
  ctx.fillRect(237, 53, 20, 4);
  ctx.fillRect(245, 49, 4, 4);
  ctx.fillStyle = '#e896a8'; // signature Wes Anderson pink facade
  ctx.fillRect(236, 57, 22, 19);
  ctx.fillStyle = '#c94c5c'; // red awning & center entrance
  ctx.fillRect(243, 68, 8, 8);
  // Symmetrical tiny hotel windows
  ctx.fillStyle = '#fff3cf';
  for (const wx of [238, 242, 246, 250, 254]) {
    ctx.fillRect(wx, 59, 2, 3);
    ctx.fillRect(wx, 64, 2, 3);
  }

  // Poster 3: THE MATRIX (x=272, y=38, 26x38)
  ctx.fillStyle = '#d4a657';
  ctx.fillRect(270, 36, 30, 42);
  ctx.fillStyle = '#070f0a'; // pitch black matrix backdrop
  ctx.fillRect(272, 38, 26, 38);
  // Glowing vertical green digital rain code streaks!
  const rainCols = [274, 277, 281, 285, 289, 293, 296];
  for (let i = 0; i < rainCols.length; i++) {
    const rx = rainCols[i];
    const drop = (Math.floor(tick / 10) + i * 5) % 24;
    ctx.fillStyle = '#1b6e35';
    ctx.fillRect(rx, 40, 1, 32);
    ctx.fillStyle = '#47e878';
    ctx.fillRect(rx, 40 + drop, 1, 5);
    ctx.fillStyle = '#c4ffd6';
    ctx.fillRect(rx, 45 + drop, 1, 2);
  }
  // Neo silhouette in dark trenchcoat + sunglasses
  ctx.fillStyle = '#0d1410';
  ctx.fillRect(281, 56, 8, 20);
  ctx.fillStyle = '#d4d9cf';
  ctx.fillRect(283, 50, 4, 5);
  ctx.fillStyle = '#050806';
  ctx.fillRect(283, 52, 4, 1); // sunglasses
  // Green MATRIX title bar
  ctx.fillStyle = '#5ef289';
  ctx.fillRect(276, 41, 18, 2);

  // 4. RIGHT: Grand Velvet Doors to "ЗАЛ №1"
  ctx.fillStyle = '#d4a657';
  ctx.fillRect(350, 42, 64, 72);
  ctx.fillStyle = '#4a1824';
  ctx.fillRect(354, 46, 27, 68);
  ctx.fillRect(383, 46, 27, 68);
  // Gold handles & porthole windows
  ctx.fillStyle = '#ffe599';
  ctx.fillRect(363, 56, 9, 12);
  ctx.fillRect(392, 56, 9, 12);
  ctx.fillRect(377, 82, 2, 8);
  ctx.fillRect(385, 82, 2, 8);

  // Glowing "ЗАЛ №1" neon sign above doors
  ctx.fillStyle = '#181020';
  ctx.fillRect(354, 24, 56, 13);
  ctx.fillStyle = scene.popcorn && scene.drink ? '#a5e8b8' : '#ffe599';
  ctx.fillText('ЗАЛ №1', 382, 33);

  // Velvet stanchion ropes beside door
  ctx.fillStyle = '#d4a657';
  ctx.fillRect(336, 108, 3, 18);
  ctx.fillRect(424, 108, 3, 18);

  // Festive New Year garlands & decorated Christmas tree in the Cinema Lobby!
  drawStringLights(ctx, 16, 18, 190, 20, tick);
  drawStringLights(ctx, 190, 20, 346, 20, tick + 10);
  drawStringLights(ctx, 346, 20, 464, 18, tick + 20);
  drawFestiveTree(ctx, 446, 126, tick);

  // Exit doormat at bottom center
  ctx.fillStyle = '#2d1a26';
  ctx.fillRect(218, 254, 44, 12);
  ctx.fillStyle = '#d4a657';
  ctx.font = '5px "Press Start 2P", monospace';
  ctx.fillText('ВЫХОД', 240, 262);
}

function drawAudienceHead(ctx, x, y, hairCol, skinCol, extra = null) {
  ctx.fillStyle = '#2b2436';
  ctx.fillRect(x - 6, y - 4, 12, 8); // shoulders
  ctx.fillStyle = skinCol;
  ctx.fillRect(x - 4, y - 11, 8, 7);
  ctx.fillStyle = hairCol;
  ctx.fillRect(x - 5, y - 13, 10, 4);
  if (extra === 'phone') {
    // Bright annoying phone screen glow!
    ctx.fillStyle = '#b8e8ff';
    ctx.fillRect(x + 4, y - 8, 4, 5);
  }
}

function drawHallRoom(ctx, scene, tick) {
  // 1. Dark atmospheric movie theater interior
  ctx.fillStyle = '#0e0b16';
  ctx.fillRect(0, 0, 480, 270);

  // Subtle dark carpet & side aisles with glowing golden floor step lights!
  ctx.fillStyle = '#241320';
  ctx.fillRect(28, 92, 424, 178);
  ctx.fillStyle = '#331a2a';
  ctx.fillRect(38, 96, 42, 174); // left aisle
  ctx.fillRect(400, 96, 42, 174); // right aisle

  // Glowing golden step lights along aisles
  for (let ly = 114; ly < 260; ly += 28) {
    ctx.fillStyle = '#f4cf7a';
    ctx.fillRect(78, ly, 3, 2);
    ctx.fillRect(399, ly, 3, 2);
  }

  // 2. BIG GLOWING CINEMA SCREEN at top!
  ctx.fillStyle = '#5c1824';
  ctx.fillRect(44, 8, 36, 78);   // Left velvet curtain
  ctx.fillRect(400, 8, 36, 78);  // Right velvet curtain
  ctx.fillStyle = '#782130';
  ctx.fillRect(52, 8, 8, 78);
  ctx.fillRect(420, 8, 8, 78);

  // Flickering silver screen
  const flick = 228 + Math.round(Math.sin(tick * 0.25) * 8);
  ctx.fillStyle = `rgb(${flick}, ${flick - 4}, ${flick - 18})`;
  ctx.fillRect(80, 12, 320, 70);
  // Cute animated cinema countdown / title preview on screen
  ctx.fillStyle = '#2a2d40';
  ctx.font = '8px "Press Start 2P", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('КИНОТЕАТР «СНОБ»', 240, 44);
  ctx.font = '6px "Press Start 2P", monospace';
  ctx.fillStyle = '#635d73';
  ctx.fillText(scene.seated ? 'СВЕТ ГАСНЕТ...' : 'ЗАЙМИТЕ СВОИ МЕСТА', 240, 60);

  // Subtle projector light cone shining from bottom back onto screen
  ctx.fillStyle = 'rgba(255, 244, 200, 0.045)';
  ctx.beginPath();
  ctx.moveTo(240, 270);
  ctx.lineTo(80, 12);
  ctx.lineTo(400, 12);
  ctx.closePath();
  ctx.fill();

  // 3. 3 ROWS OF PLUSH RED VELVET SEATS + PIXEL AUDIENCE!
  // 7 seats per row: x = 112, 148, 184, 220, 256, 292, 328
  const seatXs = [112, 148, 184, 220, 256, 292, 328];
  const rowYs = [120, 166, 212];

  // Audience map: Row 1 (middle, y=166):
  // x=184 -> SWEATY GUY!
  // x=220, 256, 292 -> 3 FREE SEATS for Anya, Nikita, and Paper Lion!
  for (let r = 0; r < rowYs.length; r++) {
    const ry = rowYs[r];
    for (let c = 0; c < seatXs.length; c++) {
      const sx = seatXs[c];
      const isFreeGroup = r === 1 && c >= 3 && c <= 5;
      const isSweaty = r === 1 && c === 2;

      // Seat backrest & cushion
      ctx.fillStyle = isFreeGroup && !scene.seated ? '#2d6e4e' : '#7a1f2d';
      ctx.fillRect(sx - 12, ry - 12, 24, 16);
      ctx.fillStyle = isFreeGroup && !scene.seated ? '#469e72' : '#9c2a3b';
      ctx.fillRect(sx - 10, ry - 10, 20, 12);
      // Armrests
      ctx.fillStyle = '#3d1018';
      ctx.fillRect(sx - 13, ry - 4, 3, 9);
      ctx.fillRect(sx + 10, ry - 4, 3, 9);

      if (isSweaty) {
        // THE LEGENDARY SWEATY GUY!
        drawAudienceHead(ctx, sx, ry, '#3b2b22', '#e8b89b');
        // Animated rising green stink waves!
        const wOff = Math.round(Math.sin(tick * 0.14) * 2);
        const wUp = Math.floor(tick / 10) % 6;
        ctx.fillStyle = 'rgba(164, 214, 86, 0.85)';
        ctx.fillRect(sx - 8 + wOff, ry - 18 - wUp, 2, 4);
        ctx.fillRect(sx + 6 - wOff, ry - 20 - ((wUp + 3) % 6), 2, 4);
        ctx.fillRect(sx - 1 + wOff, ry - 23 - ((wUp + 1) % 6), 2, 4);
      } else if (isFreeGroup) {
        if (scene.seated) {
          // Anya (c=3, right next to sweaty guy!), Nikita (c=4), Paper Lion (c=5)!
          if (c === 3) drawAnyaSprite(ctx, sx, ry + 3, 0, 1);
          if (c === 4) drawNikitaSprite(ctx, sx, ry + 3, 0, 1);
          if (c === 5) drawPaperLionSprite(ctx, sx, ry + 2, tick);
        } else {
          // Subtle pulsing glow on the 3 free seats
          const pulse = 0.2 + 0.15 * Math.sin(tick * 0.1);
          ctx.fillStyle = `rgba(140, 240, 180, ${pulse.toFixed(2)})`;
          ctx.fillRect(sx - 11, ry - 11, 22, 14);
        }
      } else {
        // Other seated audience members
        const hairs = ['#241c1a', '#704429', '#c9a66b', '#42384f', '#8f3a2e'];
        const extra = r === 0 && c === 4 ? 'phone' : null;
        drawAudienceHead(ctx, sx, ry, hairs[(r * 7 + c) % hairs.length], '#edc8b0', extra);
      }
    }
  }

  // Labels above Sweaty Guy & Free Seats before sitting down
  if (!scene.seated) {
    const bob = Math.round(Math.sin(tick * 0.1) * 2);
    ctx.fillStyle = 'rgba(12, 16, 36, 0.88)';
    ctx.fillRect(216, 134 + bob, 84, 10);
    ctx.fillStyle = '#9ef0ba';
    ctx.font = '5px "Press Start 2P", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('СВОБОДНО (3)', 258, 141 + bob);
  }

  // Back to lobby sign at bottom left
  ctx.fillStyle = '#381e2c';
  ctx.fillRect(34, 250, 48, 12);
  ctx.fillStyle = '#d4a657';
  ctx.font = '5px "Press Start 2P", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('← ФОЙЕ', 58, 258);
}

export function renderCinemaScene(ctx, scene, tick) {
  ctx.imageSmoothingEnabled = false;
  if (scene.room === 'lobby') {
    drawLobbyRoom(ctx, scene, tick);
  } else {
    drawHallRoom(ctx, scene, tick);
  }

  // Draw walking trio (unless seated in the cinema hall!)
  if (!scene.seated) {
    const actors = [
      { y: scene.nikita.y, draw: () => drawNikitaSprite(ctx, scene.nikita.x, scene.nikita.y, scene.nikita.walkFrame, scene.nikita.dir) },
      { y: scene.lion.y, draw: () => drawPaperLionSprite(ctx, scene.lion.x, scene.lion.y, tick) },
      { y: scene.anya.y, draw: () => drawAnyaSprite(ctx, scene.anya.x, scene.anya.y, scene.anya.walkFrame, scene.anya.dir) },
    ];
    actors.sort((a, b) => a.y - b.y);
    for (const act of actors) act.draw();

    // Destination ripple
    if (scene.anya.targetX !== null && scene.anya.targetY !== null) {
      ctx.strokeStyle = 'rgba(244, 207, 122, 0.65)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(scene.anya.targetX, scene.anya.targetY, 4 + Math.sin(tick * 0.2) * 1.5, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  // Lights dimming smoothly once seated!
  if (scene.lightsDim > 0) {
    ctx.fillStyle = `rgba(5, 6, 14, ${scene.lightsDim.toFixed(2)})`;
    ctx.fillRect(0, 0, 480, 270);
  }
}
