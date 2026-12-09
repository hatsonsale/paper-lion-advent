// Walkable Moscow Palace of Pioneers on Vorobyovy Gory (Station 9 — 9 декабря)
// Inspired directly by the iconic 1962 Soviet modernist glass facade, white geodesic domes,
// checkered stone-and-lawn plaza, and Anya & Nikita's very first walk together!

import { drawAnyaSprite, drawNikitaSprite, drawPaperLionSprite } from './sprites.js?v=28';

export function createPalaceScene() {
  return {
    active: false,
    anya: { x: 64, y: 220, dir: 1, walkFrame: 0, walkTimer: 0, targetX: null, targetY: null, pending: null },
    nikita: { x: 42, y: 226, dir: 1, walkFrame: 0, walkTimer: 0 },
    lion: { x: 84, y: 228 },
    visitedPlanetarium: false,
    visitedGallery: false,
    nearSpot: null,
  };
}

export function enterPalaceRealm(scene) {
  scene.active = true;
  scene.anya.x = 64;
  scene.anya.y = 220;
  scene.anya.targetX = null;
  scene.anya.targetY = null;
  scene.anya.pending = null;
  scene.nikita.x = 42;
  scene.nikita.y = 226;
  scene.lion.x = 84;
  scene.lion.y = 228;
}

export function getPalaceHotspots() {
  return [
    {
      id: 'planetarium',
      x: 96,
      y: 162,
      r: 34,
      label: 'Вход под куполом Планетария (вспомнить первую прогулку) 🔭',
    },
    {
      id: 'gallery',
      x: 238,
      y: 160,
      r: 36,
      label: 'Заглянуть в стеклянную галерею и Зимний сад 🌴',
    },
    {
      id: 'maze_entrance',
      x: 392,
      y: 158,
      r: 54,
      label: 'Зайти в Главный вход → Лабиринт Дворца пионеров 🧩',
    },
    {
      id: 'exit_road',
      x: 42,
      y: 248,
      r: 30,
      label: 'Вернуться на снежную дорогу декабря ❄️',
    },
  ];
}

export function updatePalaceScene(scene, keys, canMove, tick, onTriggerHotspot) {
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
      if (dist < 4) {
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
      a.x = Math.max(20, Math.min(460, a.x + dx));
      a.y = Math.max(154, Math.min(256, a.y + dy));
      a.walkTimer++;
      if (a.walkTimer % 7 === 0) a.walkFrame = (a.walkFrame + 1) % 4;
    } else {
      a.walkFrame = 0;
    }
  }

  // Nikita walks right next to Anya (just like on their first walk!)
  const ndx = scene.anya.x - scene.anya.dir * 20 - scene.nikita.x;
  const ndy = scene.anya.y + 4 - scene.nikita.y;
  if (Math.hypot(ndx, ndy) > 4) {
    scene.nikita.x += ndx * 0.085;
    scene.nikita.y += ndy * 0.085;
    scene.nikita.dir = ndx >= 0 ? 1 : -1;
    scene.nikita.walkTimer++;
    if (scene.nikita.walkTimer % 7 === 0) scene.nikita.walkFrame = (scene.nikita.walkFrame + 1) % 4;
  } else {
    scene.nikita.walkFrame = 0;
  }

  // Paper Lion hops happily alongside
  const ldx = scene.anya.x + scene.anya.dir * 18 - scene.lion.x;
  const ldy = scene.anya.y + 6 - scene.lion.y;
  if (Math.hypot(ldx, ldy) > 4) {
    scene.lion.x += ldx * 0.09;
    scene.lion.y += ldy * 0.09;
  }

  // Nearest interactive spot
  const spots = getPalaceHotspots();
  scene.nearSpot = null;
  let bestD = 999;
  for (const s of spots) {
    const d = Math.hypot(scene.anya.x - s.x, scene.anya.y - s.y);
    if (d < s.r && d < bestD) {
      bestD = d;
      scene.nearSpot = s;
    }
  }
}

export function handlePalaceClick(scene, gx, gy, onTriggerHotspot) {
  const spots = getPalaceHotspots();
  for (const s of spots) {
    if (Math.hypot(gx - s.x, gy - s.y) < s.r) {
      if (Math.hypot(scene.anya.x - s.x, scene.anya.y - s.y) < s.r + 12) {
        onTriggerHotspot(s.id);
      } else {
        scene.anya.targetX = s.x;
        scene.anya.targetY = Math.max(158, Math.min(252, s.y + 8));
        scene.anya.pending = s.id;
      }
      return;
    }
  }
  scene.anya.targetX = Math.max(20, Math.min(460, gx));
  scene.anya.targetY = Math.max(156, Math.min(254, gy));
  scene.anya.pending = null;
}

// ---------- MOSCOW PALACE OF PIONEERS PIXEL ARCHITECTURE ----------

function drawDome(ctx, cx, baseY, rx, ry, hasFlag = false, tick = 0) {
  ctx.save();
  ctx.fillStyle = '#dfe6ee';
  ctx.beginPath();
  ctx.ellipse(cx, baseY, rx, ry, 0, Math.PI, 0);
  ctx.closePath();
  ctx.fill();

  // Geodesic dome ribs (signature Palace of Pioneers look!)
  ctx.strokeStyle = '#9aa8b8';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.ellipse(cx, baseY, rx, ry, 0, Math.PI, 0);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx, baseY - ry);
  ctx.lineTo(cx, baseY);
  ctx.moveTo(cx - rx * 0.55, baseY - ry * 0.72);
  ctx.lineTo(cx - rx * 0.45, baseY);
  ctx.moveTo(cx + rx * 0.55, baseY - ry * 0.72);
  ctx.lineTo(cx + rx * 0.45, baseY);
  ctx.moveTo(cx - rx * 0.86, baseY - ry * 0.48);
  ctx.lineTo(cx + rx * 0.86, baseY - ry * 0.48);
  ctx.stroke();

  if (hasFlag) {
    const wave = Math.floor(tick / 16) % 2;
    ctx.fillStyle = '#5c6670';
    ctx.fillRect(cx, baseY - ry - 9, 1, 9);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(cx + 1, baseY - ry - 9, 6, 2);
    ctx.fillStyle = '#2b59c3';
    ctx.fillRect(cx + 1, baseY - ry - 7, 6, 2 + (wave ? 0 : 0));
    ctx.fillStyle = '#d9383a';
    ctx.fillRect(cx + 1, baseY - ry - 5, 6, 2);
  }
  ctx.restore();
}

export function renderPalaceScene(ctx, scene, tick, isDay9Done) {
  ctx.imageSmoothingEnabled = false;

  // 1. Calm bright overcast Moscow Vorobyovy Gory sky
  const sky = ctx.createLinearGradient(0, 0, 0, 88);
  sky.addColorStop(0, '#c6ced8');
  sky.addColorStop(0.6, '#d9dfe6');
  sky.addColorStop(1, '#e8ecf0');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 480, 92);

  // Distant Moscow Soviet modernist skyline silhouettes
  ctx.fillStyle = '#adb6c2';
  const buildings = [
    [10, 44, 34, 34], [54, 52, 26, 26], [108, 40, 42, 38],
    [164, 48, 36, 30], [218, 36, 48, 42], [282, 46, 38, 32],
    [336, 42, 46, 36], [402, 50, 34, 28], [446, 44, 30, 34],
  ];
  for (const [bx, by, bw, bh] of buildings) {
    ctx.fillRect(bx, by, bw, bh);
    ctx.fillStyle = '#9aa3b0';
    for (let wy = by + 4; wy < by + bh - 4; wy += 5) {
      ctx.fillRect(bx + 3, wy, bw - 6, 1);
    }
    ctx.fillStyle = '#adb6c2';
  }

  // Autumn-winter Vorobyovy Gory park treeline behind the Palace
  for (let tx = 0; tx < 480; tx += 14) {
    const h = 14 + ((tx * 13) % 12);
    ctx.fillStyle = (tx / 14) % 3 === 0 ? '#7d634d' : '#575d63';
    ctx.beginPath();
    ctx.arc(tx + 7, 82 - h * 0.3, 10, 0, Math.PI * 2);
    ctx.fill();
  }

  // Back brick building (Observatory wing from the photo!)
  ctx.fillStyle = '#9e9588';
  ctx.fillRect(142, 56, 128, 36);
  ctx.fillStyle = '#6f6960';
  ctx.fillRect(142, 54, 128, 3);
  ctx.fillStyle = '#3f4952';
  for (let wx = 148; wx < 262; wx += 14) {
    ctx.fillRect(wx, 64, 10, 10);
  }
  // Tiny back observatory cupola
  drawDome(ctx, 184, 54, 9, 7, false, tick);

  // 2. ICONIC CHECKERED STONE-AND-LAWN PLAZA (1-to-1 from the photo!)
  ctx.fillStyle = '#8b9094'; // asphalt / concrete walkways
  ctx.fillRect(0, 146, 480, 124);

  // Large gridded green-olive lawn squares separated by crisp light-stone paths!
  const gridLeft = 114;
  const gridTop = 166;
  const cellW = 36;
  const cellH = 22;
  const pathGap = 5;
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 10; col++) {
      const gx = gridLeft + col * (cellW + pathGap) - row * 12;
      const gy = gridTop + row * (cellH + pathGap);
      if (gx > 476 || gx + cellW < 84) continue;
      // Stone border highlight
      ctx.fillStyle = '#b9bec2';
      ctx.fillRect(gx - 1, gy - 1, cellW + 2, cellH + 2);
      // Muted autumn-winter grassy square
      ctx.fillStyle = (row + col) % 2 === 0 ? '#5b6c4a' : '#526342';
      ctx.fillRect(gx, gy, cellW, cellH);
      // Light dusting of December frost/snow specks
      ctx.fillStyle = 'rgba(235, 242, 250, 0.28)';
      ctx.fillRect(gx + 3, gy + 3, 10, 2);
      ctx.fillRect(gx + 18, gy + 14, 12, 2);
    }
  }

  // Diagonal paved promenade along the front facade & right entrance
  ctx.fillStyle = '#9aa0a6';
  ctx.fillRect(0, 146, 480, 22);
  ctx.fillStyle = '#c5cbd1';
  ctx.fillRect(0, 166, 480, 2);

  // 3. MAIN 1962 MODERNIST GLASS PAVILION (Palace of Pioneers!)
  // Flat dark modernist roof slab
  ctx.fillStyle = '#383d42';
  ctx.fillRect(42, 86, 396, 9);
  ctx.fillStyle = '#cfd5db'; // crisp white modernist roof fascia
  ctx.fillRect(40, 93, 400, 4);

  // Left solid white travertine corner block (under the Planetarium dome)
  ctx.fillStyle = '#d4d8dc';
  ctx.fillRect(46, 97, 88, 52);
  ctx.fillStyle = '#bfc5cc';
  for (let ly = 104; ly < 146; ly += 8) {
    ctx.fillRect(46, ly, 88, 1);
  }
  // Dark overhanging entrance canopy on the left!
  ctx.fillStyle = '#252a30';
  ctx.fillRect(58, 130, 62, 6);
  ctx.fillStyle = '#181c21';
  ctx.fillRect(66, 136, 46, 14);
  // Warm interior glow at left entrance
  ctx.fillStyle = '#ffe5a3';
  ctx.fillRect(74, 138, 30, 10);

  // Long panoramic glass gallery in the center (2 stories of floor-to-ceiling windows!)
  ctx.fillStyle = '#232c36';
  ctx.fillRect(134, 97, 212, 52);
  // Warm sunlit/lit interior glimpses + tropical Winter Garden palms visible inside!
  for (let gx = 138; gx < 342; gx += 12) {
    ctx.fillStyle = gx > 250 ? '#3a5648' : '#324454';
    ctx.fillRect(gx, 100, 10, 20);
    ctx.fillStyle = gx > 250 ? '#4d735c' : '#3d5366';
    ctx.fillRect(gx, 124, 10, 22);
    // Warm desk/gallery lamp reflections
    if ((gx / 12) % 2 === 0) {
      ctx.fillStyle = 'rgba(255, 232, 168, 0.35)';
      ctx.fillRect(gx + 2, 104, 6, 12);
    }
  }
  // Iconic white modernist diagonal exterior stair/beam accent!
  ctx.fillStyle = '#dfe4ea';
  ctx.fillRect(134, 120, 212, 3);
  ctx.fillRect(184, 120, 28, 6);
  ctx.fillRect(204, 124, 18, 5);

  // Right Main Entrance Wing with tall white modernist colonnade!
  ctx.fillStyle = '#2b323b';
  ctx.fillRect(346, 97, 88, 52);
  // Warm welcoming entrance doors
  ctx.fillStyle = '#ffd985';
  ctx.fillRect(360, 114, 58, 34);
  ctx.fillStyle = '#8c3b32'; // Soviet modernist red mosaic accent panel!
  ctx.fillRect(352, 100, 16, 12);
  ctx.fillStyle = '#d99a48';
  ctx.fillRect(370, 100, 16, 12);
  ctx.fillStyle = '#3b6e8c';
  ctx.fillRect(388, 100, 16, 12);
  // Slender white entrance columns (just like the right side of the photo!)
  ctx.fillStyle = '#eef2f6';
  for (let cx = 350; cx <= 428; cx += 15) {
    ctx.fillRect(cx, 97, 3, 52);
  }

  // ICONIC ROOF DOMES & SATELLITE DISH (1-to-1 from the photo!)
  // 1. Big white Planetarium Dome on left roof with flag
  drawDome(ctx, 90, 91, 22, 17, true, tick);
  // 2. White Radar / Observatory Dish near middle-left
  ctx.fillStyle = '#dce2e8';
  ctx.beginPath();
  ctx.arc(178, 82, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#8f9ba8';
  ctx.stroke();
  ctx.fillStyle = '#6c7682';
  ctx.fillRect(177, 88, 2, 4);
  // 3. Trio of White Geodesic Winter Garden Domes on the right roof!
  drawDome(ctx, 336, 91, 13, 10, false, tick);
  drawDome(ctx, 364, 91, 13, 10, false, tick);
  drawDome(ctx, 392, 91, 13, 10, false, tick);

  // Subtle labels above spots
  ctx.font = '5px "Press Start 2P", monospace';
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(14, 20, 34, 0.82)';
  ctx.fillRect(62, 150, 68, 9);
  ctx.fillStyle = '#e8f1ff';
  ctx.fillText('ПЛАНЕТАРИЙ', 96, 157);

  ctx.fillStyle = 'rgba(14, 20, 34, 0.82)';
  ctx.fillRect(202, 150, 72, 9);
  ctx.fillStyle = '#9ef0ba';
  ctx.fillText('ЗИМНИЙ САД', 238, 157);

  // Prominent pulsing BATTLE/MAZE BUTTON right above the Main Entrance!
  const bob = Math.round(Math.sin(tick * 0.14) * 2.5);
  const pulse = Math.floor(tick / 16) % 2 === 0;
  const btnW = 104;
  const btnH = 18;
  const bx = Math.round(392 - btnW / 2);
  const by = 52 + bob;

  ctx.fillStyle = isDay9Done ? 'rgba(92, 232, 168, 0.28)' : 'rgba(255, 209, 102, 0.35)';
  ctx.fillRect(bx - 3, by - 3, btnW + 6, btnH + 6);
  ctx.fillStyle = isDay9Done ? '#1b5e3c' : pulse ? '#b8322b' : '#96231e';
  ctx.fillRect(bx, by, btnW, btnH);
  ctx.strokeStyle = '#ffd166';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(bx + 0.5, by + 0.5, btnW - 1, btnH - 1);
  ctx.fillStyle = '#fff7d6';
  ctx.font = '6px "Press Start 2P", monospace';
  ctx.fillText(isDay9Done ? '★ ЛАБИРИНТ ЕЩЁ РАЗ' : '🧩 В ЛАБИРИНТ!', 392, by + 12);
  ctx.fillStyle = '#ffd166';
  ctx.beginPath();
  ctx.moveTo(388, by + btnH + 2);
  ctx.lineTo(396, by + btnH + 2);
  ctx.lineTo(392, by + btnH + 7);
  ctx.closePath();
  ctx.fill();

  // Exit signpost at bottom-left
  ctx.fillStyle = 'rgba(14, 22, 42, 0.88)';
  ctx.fillRect(10, 240, 68, 14);
  ctx.strokeStyle = '#9ec5fe';
  ctx.lineWidth = 1;
  ctx.strokeRect(10.5, 240.5, 67, 13);
  ctx.fillStyle = '#d8ebff';
  ctx.font = '5px "Press Start 2P", monospace';
  ctx.fillText('← НА ДОРОГУ', 44, 249);

  // 4. Depth-sorted walking trio: Anya, Nikita & Paper Lion!
  const actors = [
    { y: scene.nikita.y, draw: () => drawNikitaSprite(ctx, scene.nikita.x, scene.nikita.y, scene.nikita.walkFrame, scene.nikita.dir) },
    { y: scene.lion.y, draw: () => drawPaperLionSprite(ctx, scene.lion.x, scene.lion.y, tick) },
    { y: scene.anya.y, draw: () => drawAnyaSprite(ctx, scene.anya.x, scene.anya.y, scene.anya.walkFrame, scene.anya.dir) },
  ];
  actors.sort((a, b) => a.y - b.y);
  for (const act of actors) act.draw();

  // Click ripple
  if (scene.anya.targetX !== null && scene.anya.targetY !== null) {
    ctx.strokeStyle = 'rgba(244, 207, 122, 0.75)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(scene.anya.targetX, scene.anya.targetY, 4 + Math.sin(tick * 0.2) * 1.5, 0, Math.PI * 2);
    ctx.stroke();
  }
}
