import {isNight,eveningWear,nightPortrait} from './night.js?v=54';
// Richer To the Moon / RPG Maker XP inspired pixel-art sprites, buildings & portraits

export function drawAnyaSprite(ctx, x, y, walkFrame, dir = 1) {
  const px = Math.round(x);
  const py = Math.round(y);
  const bob = walkFrame % 2 === 1 ? -1 : 0;

  ctx.save();
  ctx.translate(px, py);

  // Soft elliptical shadow on snow
  ctx.fillStyle = 'rgba(18, 28, 56, 0.38)';
  ctx.fillRect(-5, 2, 10, 3);
  ctx.fillRect(-4, 1, 8, 1);

  if(isNight()){ctx.translate(0,bob);eveningWear(ctx,walkFrame,dir);ctx.restore();return;}

  // Boots
  ctx.fillStyle = '#231d26';
  const leftStep = walkFrame === 1 ? -1 : 0;
  const rightStep = walkFrame === 3 ? -1 : 0;
  ctx.fillRect(-3, 0 + leftStep, 2, 3);
  ctx.fillRect(1, 0 + rightStep, 2, 3);

  // Cozy dark winter coat with subtle highlight & hemline
  ctx.fillStyle = '#1f2336';
  ctx.fillRect(-5, -9 + bob, 10, 10);
  ctx.fillStyle = '#2f3550';
  ctx.fillRect(-4, -8 + bob, 8, 8);
  ctx.fillStyle = '#3d4566';
  ctx.fillRect(-3, -8 + bob, 2, 7);

  // Warm patterned scarf (subtle nod to photo 1's terracotta/ochre pattern)
  ctx.fillStyle = '#c8643c';
  ctx.fillRect(-4, -10 + bob, 8, 3);
  ctx.fillStyle = '#ebba66';
  ctx.fillRect(-2, -10 + bob, 2, 2);
  ctx.fillRect(2, -9 + bob, 2, 3);

  // Flowing golden-chestnut / auburn hair (back layer)
  ctx.fillStyle = '#6b3e24';
  ctx.fillRect(-6, -18 + bob, 12, 11);
  ctx.fillStyle = '#8f5934';
  ctx.fillRect(-6, -16 + bob, 2, 9);
  ctx.fillRect(4, -16 + bob, 2, 9);

  // Face
  ctx.fillStyle = '#f5d4be';
  ctx.fillRect(-4, -17 + bob, 8, 7);

  // Rosy cheeks in winter
  ctx.fillStyle = 'rgba(226, 128, 118, 0.48)';
  ctx.fillRect(-4, -13 + bob, 2, 1);
  ctx.fillRect(2, -13 + bob, 2, 1);

  // Hazel eyes
  ctx.fillStyle = '#3b2519';
  const eyeShift = dir > 0 ? 1 : 0;
  ctx.fillRect(-3 + eyeShift, -15 + bob, 1, 2);
  ctx.fillRect(1 + eyeShift, -15 + bob, 1, 2);

  // Top & side hair bangs (warm chestnut with golden sheen)
  ctx.fillStyle = '#854f2d';
  ctx.fillRect(-5, -19 + bob, 10, 3);
  ctx.fillStyle = '#b5784a';
  ctx.fillRect(-3, -19 + bob, 5, 1);
  ctx.fillRect(-5, -17 + bob, 2, 4);
  ctx.fillRect(3, -17 + bob, 2, 3);

  // Iconic Emerald & Crimson Elf Hat with golden jingle bell (matching her new winter avatar!)
  ctx.fillStyle = '#a82c2c'; // red crown trim
  ctx.fillRect(-5, -21 + bob, 10, 2);
  ctx.fillStyle = '#f2c85b'; // tiny gold bells on trim
  ctx.fillRect(-4, -21 + bob, 1, 1);
  ctx.fillRect(0, -22 + bob, 1, 1);
  ctx.fillRect(3, -21 + bob, 1, 1);
  ctx.fillStyle = '#244d38'; // deep emerald velvet hat
  ctx.fillRect(-4, -24 + bob, 8, 3);
  ctx.fillRect(-2, -26 + bob, 5, 2);
  ctx.fillStyle = '#336b4d';
  ctx.fillRect(-3, -24 + bob, 4, 2);
  ctx.fillStyle = '#244d38';
  ctx.fillRect(3, -25 + bob, 2, 2); // drooping elf tip
  ctx.fillStyle = '#f2c85b';
  ctx.fillRect(4, -24 + bob, 2, 2); // golden jingle bell!

  ctx.restore();
}

export function drawPaperLionSprite(ctx, x, y, tick) {
  const px = Math.round(x);
  const py = Math.round(y);
  const hop = Math.abs(Math.sin(tick * 0.12)) > 0.72 ? -1 : 0;

  ctx.save();
  ctx.translate(px, py);

  // Shadow
  ctx.fillStyle = 'rgba(18, 28, 56, 0.32)';
  ctx.fillRect(-4, 1, 8, 2);

  // Paper body (origami warm ivory/ochre)
  ctx.fillStyle = '#f5e7cc';
  ctx.fillRect(-4, -5 + hop, 8, 5);
  ctx.fillStyle = '#e5cfa5';
  ctx.fillRect(-3, -4 + hop, 6, 3);

  // Origami mane (terracotta gold)
  ctx.fillStyle = '#d98c45';
  ctx.fillRect(-5, -9 + hop, 10, 6);
  ctx.fillStyle = '#f2bc64';
  ctx.fillRect(-4, -8 + hop, 8, 4);

  // Face
  ctx.fillStyle = '#fcf4e3';
  ctx.fillRect(-3, -8 + hop, 6, 4);

  // Tiny eyes & nose
  ctx.fillStyle = '#2d221c';
  ctx.fillRect(-2, -7 + hop, 1, 1);
  ctx.fillRect(1, -7 + hop, 1, 1);
  ctx.fillStyle = '#c45b3e';
  ctx.fillRect(0, -6 + hop, 1, 1);

  // Tiny origami tail
  ctx.fillStyle = '#d98c45';
  ctx.fillRect(4, -5 + hop, 2, 2);

  // Midnight hilarious sleek leather rockstar look for Paper Lion!
  if (isNight()) {
    // Black leather harness / vest with golden studs on body
    ctx.fillStyle = '#14111c';
    ctx.fillRect(-4, -5 + hop, 8, 4);
    ctx.fillStyle = '#4a3f5c'; // leather gloss
    ctx.fillRect(-3, -4 + hop, 1, 2);
    ctx.fillStyle = '#ffd166'; // tiny gold studs & belt buckle!
    ctx.fillRect(-2, -4 + hop, 1, 1);
    ctx.fillRect(1, -4 + hop, 1, 1);
    ctx.fillRect(0, -3 + hop, 1, 1);

    // Black leather spiked choker collar with crimson ring
    ctx.fillStyle = '#14111c';
    ctx.fillRect(-4, -5 + hop, 8, 1);
    ctx.fillStyle = '#ff2e4c';
    ctx.fillRect(0, -5 + hop, 1, 1);

    // Cool narrow black sunglasses with white glint!
    ctx.fillStyle = '#0e0c14';
    ctx.fillRect(-3, -7 + hop, 6, 1);
    ctx.fillRect(-3, -7 + hop, 2, 2);
    ctx.fillRect(1, -7 + hop, 2, 2);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(-2, -7 + hop, 1, 1);
    ctx.fillRect(2, -7 + hop, 1, 1);

    // Little black leather biker cap with gold badge on top of his mane!
    ctx.fillStyle = '#14111c';
    ctx.fillRect(-4, -12 + hop, 8, 3);
    ctx.fillRect(-5, -10 + hop, 10, 1); // glossy visor brim
    ctx.fillStyle = '#4a3f5c';
    ctx.fillRect(-3, -11 + hop, 2, 1);
    ctx.fillStyle = '#ffd166';
    ctx.fillRect(0, -11 + hop, 1, 1); // gold cap badge!
  }

  ctx.restore();
}

export function drawNikitaSprite(ctx, x, y, walkFrame, dir = 1) {
  const px = Math.round(x);
  const py = Math.round(y);
  const bob = walkFrame % 2 === 1 ? -1 : 0;

  ctx.save();
  ctx.translate(px, py);

  // Soft shadow
  ctx.fillStyle = 'rgba(18, 28, 56, 0.36)';
  ctx.fillRect(-5, 2, 10, 3);

  // Sneakers/boots
  ctx.fillStyle = '#252630';
  const leftStep = walkFrame === 1 ? -1 : 0;
  const rightStep = walkFrame === 3 ? -1 : 0;
  ctx.fillRect(-3, 0 + leftStep, 2, 3);
  ctx.fillRect(1, 0 + rightStep, 2, 3);

  // Cozy light-grey hoodie (matching Nikita's photo!)
  ctx.fillStyle = '#9aa1ad';
  ctx.fillRect(-5, -9 + bob, 10, 10);
  ctx.fillStyle = '#c8cdd6';
  ctx.fillRect(-4, -8 + bob, 8, 8);
  // Hood collar & tiny drawstrings
  ctx.fillStyle = '#d8dde6';
  ctx.fillRect(-4, -10 + bob, 8, 2);
  ctx.fillStyle = '#8b929e';
  ctx.fillRect(-2, -8 + bob, 1, 4);
  ctx.fillRect(1, -8 + bob, 1, 4);

  // Face
  ctx.fillStyle = '#f2cfb8';
  ctx.fillRect(-4, -17 + bob, 8, 7);

  // Eyes & subtle mustache
  ctx.fillStyle = '#2d2420';
  const eyeShift = dir > 0 ? 1 : 0;
  ctx.fillRect(-3 + eyeShift, -15 + bob, 1, 2);
  ctx.fillRect(1 + eyeShift, -15 + bob, 1, 2);
  ctx.fillStyle = '#8c6b4e';
  ctx.fillRect(-2, -12 + bob, 4, 1);

  // Short sandy-blonde hair
  ctx.fillStyle = '#b89468';
  ctx.fillRect(-4, -20 + bob, 8, 3);
  ctx.fillStyle = '#d4b285';
  ctx.fillRect(-3, -20 + bob, 5, 2);

  ctx.restore();
}

export function drawLadybugSprite(ctx, x, y, tick, singing = true) {
  const px = Math.round(x);
  const py = Math.round(y);
  const wingFlap = Math.floor(tick / 4) % 2 === 0;

  ctx.save();
  ctx.translate(px, py);

  // Tiny shadow far below on snow
  ctx.fillStyle = 'rgba(18, 28, 56, 0.25)';
  ctx.fillRect(-3, 8, 6, 2);

  // Fluttering translucent wings
  ctx.fillStyle = 'rgba(235, 245, 255, 0.85)';
  if (wingFlap) {
    ctx.fillRect(-7, -5, 4, 2);
    ctx.fillRect(3, -5, 4, 2);
  } else {
    ctx.fillRect(-6, -2, 3, 2);
    ctx.fillRect(3, -2, 3, 2);
  }

  // Red shell
  ctx.fillStyle = '#d93b3b';
  ctx.fillRect(-3, -4, 6, 5);
  ctx.fillStyle = '#ff5e57';
  ctx.fillRect(-2, -4, 4, 2);

  // Black head & classic ladybug dots
  ctx.fillStyle = '#181824';
  ctx.fillRect(-2, -6, 4, 2);
  ctx.fillRect(0, -4, 1, 5); // center wing seam
  ctx.fillRect(-2, -3, 1, 1);
  ctx.fillRect(2, -3, 1, 1);
  ctx.fillRect(-2, -1, 1, 1);
  ctx.fillRect(2, -1, 1, 1);

  // Tiny antennae
  ctx.fillRect(-2, -7, 1, 1);
  ctx.fillRect(1, -7, 1, 1);

  // Floating musical note when singing
  if (singing) {
    const notePhase = (tick % 48) / 48;
    const ny = Math.round(-10 - notePhase * 9);
    const nx = Math.round(5 + Math.sin(tick * 0.14) * 2);
    const alpha = Math.sin(notePhase * Math.PI);
    ctx.fillStyle = `rgba(255, 232, 148, ${alpha.toFixed(2)})`;
    ctx.fillRect(nx, ny, 2, 2);
    ctx.fillRect(nx + 1, ny - 3, 1, 3);
    ctx.fillRect(nx + 1, ny - 3, 3, 1);
  }

  ctx.restore();
}

export function drawWoodenFence(ctx, x, y, count = 4) {
  ctx.save();
  ctx.translate(x, y);
  for (let i = 0; i < count; i++) {
    const px = i * 12;
    // Shadow
    ctx.fillStyle = 'rgba(26, 38, 68, 0.28)';
    ctx.fillRect(px, 6, 12, 2);
    // Horizontal rails
    if (i < count - 1) {
      ctx.fillStyle = '#5c4333';
      ctx.fillRect(px + 2, 1, 10, 2);
      ctx.fillRect(px + 2, 4, 10, 2);
    }
    // Post
    ctx.fillStyle = '#4a3528';
    ctx.fillRect(px, -2, 3, 9);
    ctx.fillStyle = '#6e513e';
    ctx.fillRect(px, -2, 1, 8);
    // Snow cap on post
    ctx.fillStyle = '#eef5ff';
    ctx.fillRect(px - 1, -3, 5, 2);
  }
  ctx.restore();
}

export function drawSnowBench(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = 'rgba(26, 38, 68, 0.3)';
  ctx.fillRect(-10, 5, 20, 3);
  // Legs
  ctx.fillStyle = '#2d3348';
  ctx.fillRect(-8, 1, 2, 5);
  ctx.fillRect(6, 1, 2, 5);
  // Wooden slats
  ctx.fillStyle = '#6b4b38';
  ctx.fillRect(-10, -4, 20, 3);
  ctx.fillStyle = '#855f47';
  ctx.fillRect(-10, 0, 20, 3);
  // Snow dusting
  ctx.fillStyle = '#eef5ff';
  ctx.fillRect(-9, -5, 18, 2);
  ctx.fillRect(-8, -1, 12, 1);
  ctx.restore();
}

export function drawSignpost(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = 'rgba(26, 38, 68, 0.3)';
  ctx.fillRect(-3, 2, 6, 2);
  ctx.fillStyle = '#573d2d';
  ctx.fillRect(-1, -11, 2, 14);
  ctx.fillStyle = '#7c5942';
  ctx.fillRect(-7, -10, 14, 5);
  ctx.fillStyle = '#4a3325';
  ctx.fillRect(-5, -8, 10, 1);
  ctx.fillStyle = '#eef5ff';
  ctx.fillRect(-7, -11, 14, 1);
  ctx.restore();
}

export function drawPigeonPuddle(ctx, x, y, tick) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));

  // Deep navy-indigo puddle (matching the drawing!)
  ctx.fillStyle = '#1d164a';
  ctx.fillRect(-14, -4, 28, 9);
  ctx.fillRect(-11, -7, 22, 15);
  ctx.fillRect(-7, -9, 14, 18);

  // Subtle animated water ripples
  const rippleShift = Math.floor(tick / 20) % 2;
  ctx.fillStyle = '#3c347a';
  ctx.fillRect(-8 + rippleShift, 3, 6, 1);
  ctx.fillRect(2 - rippleShift, 4, 5, 1);
  ctx.fillRect(-10, -3, 2, 1);

  // Pink pigeon feet standing in the puddle
  ctx.fillStyle = '#e88b76';
  ctx.fillRect(-3, 0, 1, 3);
  ctx.fillRect(-4, 2, 3, 1);
  ctx.fillRect(0, 0, 1, 3);
  ctx.fillRect(-1, 2, 3, 1);

  // White-grey pigeon body (gentle head bob)
  const bob = Math.floor(tick / 24) % 2;
  ctx.fillStyle = '#d9dce6';
  ctx.fillRect(-5, -4, 10, 5);
  ctx.fillRect(4, -3, 5, 3); // tail
  ctx.fillStyle = '#aeb4c4';
  ctx.fillRect(1, -3, 4, 2); // wing stripe
  ctx.fillRect(6, -2, 3, 2);

  // Iridescent green/lavender neck sheen
  ctx.fillStyle = '#8abf9e';
  ctx.fillRect(-6, -6 + bob, 3, 2);

  // Head, yellow eye & tiny beak
  ctx.fillStyle = '#e6e9f2';
  ctx.fillRect(-8, -8 + bob, 5, 4);
  ctx.fillStyle = '#f2b84b';
  ctx.fillRect(-7, -7 + bob, 2, 2);
  ctx.fillStyle = '#181824';
  ctx.fillRect(-7, -7 + bob, 1, 1);
  ctx.fillStyle = '#4a4a5e';
  ctx.fillRect(-9, -6 + bob, 1, 1);

  ctx.restore();
}

export function drawPanelka(ctx, x, y, tick) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));

  // Snow shadow under concrete block
  ctx.fillStyle = 'rgba(18, 28, 56, 0.36)';
  ctx.fillRect(-4, 72, 76, 6);

  // Post-Soviet concrete panel block (панелька в духе треков Хаски!)
  ctx.fillStyle = '#535b6e';
  ctx.fillRect(0, 4, 68, 70);
  ctx.fillStyle = '#646d82';
  ctx.fillRect(2, 6, 64, 66);

  // Concrete panel grid seams
  ctx.fillStyle = '#474f61';
  for (let py = 18; py < 72; py += 14) {
    ctx.fillRect(2, py, 64, 1);
  }
  for (let px = 18; px < 66; px += 16) {
    ctx.fillRect(px, 6, 1, 66);
  }

  // Thick snow roof + antenna on top
  ctx.fillStyle = '#3c4354';
  ctx.fillRect(14, -6, 1, 10);
  ctx.fillRect(10, -4, 9, 1);
  ctx.fillStyle = '#eef5ff';
  ctx.fillRect(-2, 1, 72, 5);
  ctx.fillStyle = '#b4c8e8';
  ctx.fillRect(-2, 5, 72, 2);

  // Apartment windows (some dark, some warm amber, one moody TV-blue)
  const windows = [
    [6, 10, '#ffe094'], [22, 10, '#2a3245'], [38, 10, '#2a3245'], [54, 10, '#ffd478'],
    [6, 24, '#2a3245'], [22, 24, '#7aa4e8'], [38, 24, '#ffe094'], [54, 24, '#2a3245'],
    [6, 38, '#ffe094'], [22, 38, '#2a3245'],
    [6, 52, '#2a3245'], [22, 52, '#ffd478'],
  ];
  for (const [wx, wy, col] of windows) {
    ctx.fillStyle = '#202636';
    ctx.fillRect(wx - 1, wy - 1, 10, 9);
    ctx.fillStyle = col;
    ctx.fillRect(wx, wy, 8, 7);
    ctx.fillStyle = '#202636';
    ctx.fillRect(wx + 3, wy, 1, 7);
  }

  // Bright red-and-yellow pixel poster "Топ-6% Хаски" pasted on the concrete wall!
  const pulse = Math.sin(tick * 0.08) * 0.15 + 0.85;
  ctx.fillStyle = '#18141c';
  ctx.fillRect(36, 36, 26, 32);
  ctx.fillStyle = `rgba(232, 34, 28, ${pulse.toFixed(2)})`;
  ctx.fillRect(37, 37, 24, 30);
  // Yellow "6%" / "ХАСКИ" header stripes on poster
  ctx.fillStyle = '#ffe93b';
  ctx.fillRect(39, 39, 20, 3);
  ctx.fillRect(41, 44, 16, 4);
  // Silhouette in white/black balaclava at bottom of poster
  ctx.fillStyle = '#f2ede6';
  ctx.fillRect(44, 50, 10, 10);
  ctx.fillStyle = '#261e1c';
  ctx.fillRect(46, 52, 6, 6);
  ctx.fillRect(40, 60, 18, 7);

  ctx.restore();
}

export function drawTinyRoadFence(ctx, x, y, climbed, tick) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));

  // Dramatic heavy shadow on snow
  ctx.fillStyle = 'rgba(14, 22, 46, 0.45)';
  ctx.fillRect(-30, 4, 60, 5);

  // Hilariously GIANT, towering "impenetrable" fortress-fence across the path!
  // Thick stone/wood base wall
  ctx.fillStyle = '#3a2a24';
  ctx.fillRect(-28, -24, 56, 29);
  ctx.fillStyle = '#523b31';
  ctx.fillRect(-26, -22, 52, 25);

  // Heavy horizontal iron/wood beams
  ctx.fillStyle = '#261c19';
  ctx.fillRect(-28, -18, 56, 3);
  ctx.fillRect(-28, -8, 56, 3);

  // Tall vertical spiked posts
  const postXs = [-26, -16, -6, 4, 14, 24];
  for (const px of postXs) {
    ctx.fillStyle = '#2e201b';
    ctx.fillRect(px, -31, 4, 36);
    ctx.fillStyle = '#6b4e3f';
    ctx.fillRect(px + 1, -30, 1, 34);
    // Pointy top + snow cap
    ctx.fillStyle = '#eef5ff';
    ctx.fillRect(px, -33, 4, 2);
  }

  // Dramatic warning badge before Anya vaults over it
  if (!climbed) {
    const bob = Math.round(Math.sin(tick * 0.1) * 2);
    ctx.fillStyle = 'rgba(10, 16, 36, 0.9)';
    ctx.fillRect(-30, -47 + bob, 60, 10);
    ctx.fillStyle = '#ff9d76';
    ctx.font = '6px "Press Start 2P", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('ЗАБОРИЩЕ!', 0, -40 + bob);
  }

  ctx.restore();
}

export function drawDafoeMonument(ctx, x, y, tick) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));

  // Shadow on snow
  ctx.fillStyle = 'rgba(18, 28, 56, 0.36)';
  ctx.fillRect(-16, 14, 32, 5);

  // Solemn stone pedestal (2 tiers)
  ctx.fillStyle = '#5a6378';
  ctx.fillRect(-14, 8, 28, 7);
  ctx.fillStyle = '#747f96';
  ctx.fillRect(-12, -4, 24, 13);
  ctx.fillStyle = '#8b97b0';
  ctx.fillRect(-11, -3, 18, 10);

  // Golden plaque on pedestal
  ctx.fillStyle = '#d9b15f';
  ctx.fillRect(-6, 1, 12, 4);
  ctx.fillStyle = '#5c4620';
  ctx.fillRect(-4, 2, 8, 1);

  // Sculpted stone bust of Willem Dafoe (expressive cheekbones & iconic grin!)
  // Shoulders
  ctx.fillStyle = '#9aa5bc';
  ctx.fillRect(-9, -11, 18, 7);
  ctx.fillStyle = '#b4bfd4';
  ctx.fillRect(-8, -10, 14, 5);

  // Head
  ctx.fillStyle = '#a8b3c9';
  ctx.fillRect(-6, -24, 12, 13);
  ctx.fillStyle = '#c5cfe3';
  ctx.fillRect(-5, -23, 10, 11);

  // Swept-back stone hair + snow dusting
  ctx.fillStyle = '#7e89a1';
  ctx.fillRect(-7, -26, 14, 4);
  ctx.fillStyle = '#eef5ff';
  ctx.fillRect(-5, -27, 10, 2);

  // Iconic expressive brow, deep-set eyes, sculpted cheekbones & knowing grin
  ctx.fillStyle = '#4f586e';
  ctx.fillRect(-4, -20, 3, 1);
  ctx.fillRect(1, -20, 3, 1);
  ctx.fillRect(-3, -18, 2, 2);
  ctx.fillRect(2, -18, 2, 2);
  // Cheekbone shadows
  ctx.fillStyle = '#8d98b0';
  ctx.fillRect(-5, -16, 2, 2);
  ctx.fillRect(3, -16, 2, 2);
  // Iconic wide grin
  ctx.fillStyle = '#4f586e';
  ctx.fillRect(-3, -14, 6, 1);
  ctx.fillRect(-4, -15, 1, 1);
  ctx.fillRect(3, -15, 1, 1);

  // Subtle museum sparkle
  if (Math.floor(tick / 28) % 2 === 0) {
    ctx.fillStyle = '#fff3b8';
    ctx.fillRect(8, -25, 2, 2);
  }

  ctx.restore();
}

export function drawSnowmanSpot(ctx, x, y, built, tick) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));

  if (!built) {
    // Sparkling snow pile inviting Anya to build a snowman
    ctx.fillStyle = '#b6cae8';
    ctx.fillRect(-10, -2, 20, 6);
    ctx.fillStyle = '#f2f7ff';
    ctx.fillRect(-8, -5, 16, 6);
    ctx.fillRect(-5, -7, 10, 3);

    const bob = Math.round(Math.sin(tick * 0.1) * 2);
    ctx.fillStyle = 'rgba(10, 16, 36, 0.82)';
    ctx.fillRect(-26, -21 + bob, 52, 9);
    ctx.fillStyle = '#ffe8a8';
    ctx.font = '5px "Press Start 2P", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('СНЕГОВИК?', 0, -14 + bob);
  } else {
    // Built cozy pixel snowman!
    ctx.fillStyle = 'rgba(20, 32, 62, 0.34)';
    ctx.fillRect(-9, 2, 18, 4);

    // Bottom snowball
    ctx.fillStyle = '#d4e2f7';
    ctx.fillRect(-7, -7, 14, 10);
    ctx.fillStyle = '#f5f9ff';
    ctx.fillRect(-6, -8, 12, 9);

    // Stick arms
    ctx.fillStyle = '#5c402d';
    ctx.fillRect(-11, -13, 5, 1);
    ctx.fillRect(-12, -14, 2, 1);
    ctx.fillRect(6, -13, 5, 1);
    ctx.fillRect(10, -14, 2, 1);

    // Middle snowball + buttons
    ctx.fillStyle = '#d4e2f7';
    ctx.fillRect(-5, -15, 10, 8);
    ctx.fillStyle = '#f5f9ff';
    ctx.fillRect(-4, -15, 8, 7);
    ctx.fillStyle = '#25283a';
    ctx.fillRect(-1, -13, 2, 1);
    ctx.fillRect(-1, -10, 2, 1);

    // Cozy terracotta scarf
    ctx.fillStyle = '#c85b42';
    ctx.fillRect(-5, -16, 10, 2);
    ctx.fillRect(2, -15, 2, 4);

    // Head + eyes + carrot nose
    ctx.fillStyle = '#f5f9ff';
    ctx.fillRect(-4, -22, 8, 6);
    ctx.fillStyle = '#1b1d2b';
    ctx.fillRect(-2, -20, 1, 1);
    ctx.fillRect(1, -20, 1, 1);
    ctx.fillStyle = '#e87a38';
    ctx.fillRect(0, -19, 3, 1);

    // Cute tiny red bucket/hat
    ctx.fillStyle = '#36466b';
    ctx.fillRect(-4, -24, 8, 2);
    ctx.fillRect(-3, -27, 6, 3);
  }

  ctx.restore();
}

export function drawSnowAngelSpot(ctx, x, y, made, tick) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));

  if (!made) {
    // Pristine sparkling snow patch inviting Anya to make a snow angel
    ctx.fillStyle = '#eef5ff';
    ctx.fillRect(-13, -7, 26, 14);
    ctx.fillStyle = '#d5e4fa';
    ctx.fillRect(-11, -5, 22, 10);

    if (Math.floor(tick / 16) % 2 === 0) {
      ctx.fillStyle = '#fff5b8';
      ctx.fillRect(-7, -3, 2, 2);
      ctx.fillRect(6, 2, 2, 2);
    }

    const bob = Math.round(Math.sin(tick * 0.1 + 1.2) * 2);
    ctx.fillStyle = 'rgba(10, 16, 36, 0.82)';
    ctx.fillRect(-22, -20 + bob, 44, 9);
    ctx.fillStyle = '#ffe8a8';
    ctx.font = '5px "Press Start 2P", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('АНГЕЛ?', 0, -13 + bob);
  } else {
    // Pressed-in snow angel silhouette with shaded snow wings & halo!
    // Outer raised snow rim
    ctx.fillStyle = '#f2f7ff';
    ctx.fillRect(-15, -9, 30, 19);

    // Shaded indented wings (soft icy blue)
    ctx.fillStyle = '#9bb4db';
    // Left wing
    ctx.fillRect(-13, -4, 9, 8);
    ctx.fillRect(-11, -6, 6, 3);
    ctx.fillRect(-10, 3, 5, 3);
    // Right wing
    ctx.fillRect(4, -4, 9, 8);
    ctx.fillRect(5, -6, 6, 3);
    ctx.fillRect(5, 3, 5, 3);
    // Head + body/dress imprint
    ctx.fillRect(-3, -8, 6, 5);
    ctx.fillRect(-3, -2, 6, 6);
    ctx.fillRect(-5, 4, 10, 5);

    // Deeper inner snow shadow
    ctx.fillStyle = '#849ec9';
    ctx.fillRect(-11, -2, 6, 4);
    ctx.fillRect(5, -2, 6, 4);
    ctx.fillRect(-2, -6, 4, 2);
    ctx.fillRect(-2, 0, 4, 6);

    // Cute tiny golden pixel halo floating slightly above!
    if (Math.floor(tick / 20) % 2 === 0) {
      ctx.fillStyle = '#ffe599';
      ctx.fillRect(-3, -11, 6, 1);
    }
  }

  ctx.restore();
}

export function drawGrandpaStove(ctx, x, y, tick) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));

  // Warm flickering fire glow on snow around the potbelly stove
  const pulse = 0.25 + 0.08 * Math.sin(tick * 0.16);
  const glow = ctx.createRadialGradient(-8, -4, 2, -8, -4, 22);
  glow.addColorStop(0, `rgba(255, 168, 72, ${pulse.toFixed(2)})`);
  glow.addColorStop(1, 'rgba(255, 168, 72, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(-8, -4, 22, 0, Math.PI * 2);
  ctx.fill();

  // Scattered envelopes/letters in the snow
  const letters = [[-2, 7], [6, 9], [13, 6], [17, 10], [2, 11]];
  for (const [lx, ly] of letters) {
    ctx.fillStyle = '#e8e2d5';
    ctx.fillRect(lx, ly, 5, 4);
    ctx.fillStyle = '#a89f8f';
    ctx.fillRect(lx + 1, ly + 1, 3, 1);
  }

  // Cast-iron potbelly stove (буржуйка) + tall chimney pipe on left
  ctx.fillStyle = '#242733';
  ctx.fillRect(-17, -24, 3, 18); // tall pipe
  ctx.fillRect(-15, -8, 4, 2);   // elbow into stove
  ctx.fillStyle = '#313645';
  ctx.fillRect(-13, -12, 10, 14);
  ctx.fillStyle = '#1f222e';
  ctx.fillRect(-14, 2, 2, 3);    // legs
  ctx.fillRect(-4, 2, 2, 3);
  // Warm flickering orange fire slit in stove
  ctx.fillStyle = Math.floor(tick / 8) % 2 === 0 ? '#ff9d3b' : '#ffd266';
  ctx.fillRect(-10, -4, 4, 3);

  // Wooden bench on right
  ctx.fillStyle = '#5c4232';
  ctx.fillRect(4, 1, 14, 3);
  ctx.fillRect(5, 4, 2, 4);
  ctx.fillRect(15, 4, 2, 4);

  // Sitting bearded grandpa warming himself by the stove!
  ctx.fillStyle = '#333640';
  ctx.fillRect(6, -8, 8, 9);   // dark coat torso
  ctx.fillRect(2, -1, 7, 4);   // seated legs
  ctx.fillRect(1, 3, 4, 2);    // boots
  // White shirt front
  ctx.fillStyle = '#ece6da';
  ctx.fillRect(6, -7, 2, 5);
  // Head + iconic white beard + side hair
  ctx.fillStyle = '#f0ccb4';
  ctx.fillRect(5, -15, 7, 6);
  ctx.fillStyle = '#e6e8f0';
  ctx.fillRect(4, -10, 6, 4);  // beard!
  ctx.fillRect(10, -14, 3, 3); // grey hair tuft
  // Tiny eye looking at the stove
  ctx.fillStyle = '#22222b';
  ctx.fillRect(6, -13, 1, 1);

  ctx.restore();
}

// ---------- FESTIVE NEW YEAR DECORATIONS & LIVING WINTER ANIMATIONS ----------

export function drawFestiveTree(ctx, x, y, tick) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));

  // Warm holiday glow around tree
  const glow = ctx.createRadialGradient(0, -14, 2, 0, -14, 22);
  glow.addColorStop(0, 'rgba(255, 224, 130, 0.28)');
  glow.addColorStop(1, 'rgba(255, 224, 130, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, -14, 22, 0, Math.PI * 2);
  ctx.fill();

  // Base pine tree
  drawPineTree(ctx, 0, 0);

  // Twinkling colorful fairy lights on the boughs!
  const lights = [
    [-5, -5, '#ff595e'], [3, -4, '#ffca3a'], [-2, -10, '#8ac926'],
    [4, -10, '#4cc9f0'], [-3, -16, '#ffca3a'], [2, -15, '#ff595e'],
  ];
  for (let i = 0; i < lights.length; i++) {
    const [lx, ly, col] = lights[i];
    const on = (Math.floor(tick / 14) + i) % 3 !== 0;
    ctx.fillStyle = on ? col : '#2a3d38';
    ctx.fillRect(lx, ly, 2, 2);
  }

  // Glowing golden star on top!
  const starPulse = Math.floor(tick / 16) % 2 === 0;
  ctx.fillStyle = starPulse ? '#fff6bd' : '#f4cf7a';
  ctx.fillRect(-1, -28, 3, 3);
  ctx.fillRect(0, -29, 1, 5);
  ctx.fillRect(-2, -27, 5, 1);

  ctx.restore();
}

export function drawStringLights(ctx, x1, y1, x2, y2, tick) {
  ctx.save();
  // Dark sagging wire
  ctx.strokeStyle = 'rgba(24, 30, 48, 0.72)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2 + 10;
  ctx.quadraticCurveTo(mx, my, x2, y2);
  ctx.stroke();

  // Twinkling warm & festive bulbs along the curve
  const colors = ['#ffe082', '#ff7b7b', '#8ce99a', '#80d8ff'];
  const count = 9;
  for (let i = 1; i < count; i++) {
    const t = i / count;
    const bx = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * mx + t * t * x2;
    const by = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * my + t * t * y2;
    const bright = (Math.floor(tick / 16) + i) % 2 === 0;
    const col = colors[i % colors.length];
    if (bright) {
      ctx.fillStyle = 'rgba(255, 232, 160, 0.35)';
      ctx.fillRect(Math.round(bx - 2), Math.round(by - 1), 5, 5);
    }
    ctx.fillStyle = bright ? col : '#786e5c';
    ctx.fillRect(Math.round(bx), Math.round(by), 2, 2);
  }
  ctx.restore();
}

export function drawSnowballKids(ctx, x, y, tick) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));

  // Cycle: 0..49 kid A throws right; 50..99 kid B throws left
  const phase = tick % 100;
  const aThrow = phase < 12 ? -1 : 0;
  const bThrow = phase >= 50 && phase < 62 ? -1 : 0;

  // Kid 1 (left, red jacket & beanie)
  ctx.fillStyle = 'rgba(18, 28, 56, 0.3)';
  ctx.fillRect(-26, 2, 8, 2);
  ctx.fillStyle = '#c84646';
  ctx.fillRect(-25, -6, 6, 7);
  ctx.fillStyle = '#f2cfb8';
  ctx.fillRect(-24, -10, 4, 4);
  ctx.fillStyle = '#4c8bc4'; // blue beanie
  ctx.fillRect(-25, -12, 6, 2);
  ctx.fillStyle = '#c84646';
  ctx.fillRect(-19, -5 + aThrow, 3, 2); // arm

  // Kid 2 (right, teal jacket & yellow beanie)
  ctx.fillStyle = 'rgba(18, 28, 56, 0.3)';
  ctx.fillRect(18, 2, 8, 2);
  ctx.fillStyle = '#387a6b';
  ctx.fillRect(19, -6, 6, 7);
  ctx.fillStyle = '#f2cfb8';
  ctx.fillRect(20, -10, 4, 4);
  ctx.fillStyle = '#f2c14e'; // yellow beanie
  ctx.fillRect(19, -12, 6, 2);
  ctx.fillStyle = '#387a6b';
  ctx.fillRect(16, -5 + bThrow, 3, 2); // arm

  // Arcing snowball flying back and forth!
  if (phase < 46) {
    const t = phase / 45;
    const sx = -18 + t * 36;
    const sy = -7 - Math.sin(t * Math.PI) * 14;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(Math.round(sx), Math.round(sy), 3, 3);
  } else if (phase >= 50 && phase < 96) {
    const t = (phase - 50) / 45;
    const sx = 18 - t * 36;
    const sy = -7 - Math.sin(t * Math.PI) * 14;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(Math.round(sx), Math.round(sy), 3, 3);
  } else {
    // Tiny snow impact puff!
    const puffX = phase < 50 ? 18 : -18;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.fillRect(puffX - 2, -9, 2, 2);
    ctx.fillRect(puffX + 2, -11, 2, 2);
    ctx.fillRect(puffX, -6, 2, 2);
  }

  ctx.restore();
}

export function drawSledder(ctx, baseX, baseY, tick) {
  // Smooth looping sled ride from right to left across a snowy meadow!
  const cycle = (tick % 260) / 260;
  const x = Math.round(baseX + 74 - cycle * 148);
  const y = Math.round(baseY + Math.sin(cycle * Math.PI) * 8);
  const scarfWave = Math.floor(tick / 8) % 2;

  ctx.save();
  ctx.translate(x, y);

  // Snow spray behind sled runners
  ctx.fillStyle = 'rgba(240, 248, 255, 0.85)';
  ctx.fillRect(9, 1, 2, 2);
  ctx.fillRect(13, -1 + scarfWave, 2, 2);
  ctx.fillRect(16, 2, 1, 1);

  // Wooden sled with curved runners
  ctx.fillStyle = '#5c3c28';
  ctx.fillRect(-9, 1, 18, 2);
  ctx.fillStyle = '#8c5e3c';
  ctx.fillRect(-7, -1, 14, 2);
  ctx.fillRect(-10, -1, 2, 2); // curved front tip

  // Bundled-up rider leaning forward with trailing red scarf!
  ctx.fillStyle = '#48609c';
  ctx.fillRect(-4, -7, 8, 6);
  ctx.fillStyle = '#f2cfb8';
  ctx.fillRect(-4, -11, 5, 4);
  ctx.fillStyle = '#e04f4f'; // red hat + trailing scarf
  ctx.fillRect(-5, -13, 6, 2);
  ctx.fillRect(3, -8 + scarfWave, 6, 2);
  ctx.fillRect(8, -9 + (1 - scarfWave), 3, 2);

  ctx.restore();
}

export function drawBuilding(ctx, type, x, y, lit, tick) {
  ctx.save();
  ctx.translate(x, y);

  if (type === 'cinema') {
    // Ground snow shadow
    ctx.fillStyle = 'rgba(24, 36, 66, 0.32)';
    ctx.fillRect(-4, 54, 82, 6);

    // Кинотеатр «Сноб»
    ctx.fillStyle = '#262038';
    ctx.fillRect(0, 12, 74, 44);
    ctx.fillStyle = '#362e4d';
    ctx.fillRect(2, 14, 70, 40);
    // Subtle brick/panel texture
    ctx.fillStyle = '#2d2642';
    for (let ry = 18; ry < 52; ry += 6) {
      ctx.fillRect(3, ry, 68, 1);
    }

    // Thick snow roof with shadow underside
    ctx.fillStyle = '#eef5ff';
    ctx.fillRect(-3, 6, 80, 7);
    ctx.fillStyle = '#b4c8e8';
    ctx.fillRect(-3, 12, 80, 3);

    // Marquee sign
    ctx.fillStyle = '#181426';
    ctx.fillRect(10, 18, 54, 13);
    for (let i = 0; i < 9; i++) {
      const blink = lit && (Math.floor(tick / 18) + i) % 2 === 0;
      ctx.fillStyle = blink ? '#fff5c2' : (lit ? '#e0a24b' : '#554c40');
      ctx.fillRect(12 + i * 6, 19, 2, 2);
      ctx.fillRect(12 + i * 6, 28, 2, 2);
    }

    // Poster boxes & warm entrance
    ctx.fillStyle = lit ? '#f2b863' : '#4a435a';
    ctx.fillRect(12, 35, 14, 15);
    ctx.fillStyle = '#1a1626';
    ctx.fillRect(32, 36, 14, 20);
    ctx.fillStyle = lit ? '#ffe2a3' : '#3a354a';
    ctx.fillRect(35, 39, 8, 9);
    ctx.fillStyle = lit ? '#de785c' : '#4a435a';
    ctx.fillRect(52, 35, 12, 15);
  } else if (type === 'editorial') {
    ctx.fillStyle = 'rgba(24, 36, 66, 0.32)';
    ctx.fillRect(-4, 50, 76, 6);

    // Ночная редакция
    ctx.fillStyle = '#1f2b45';
    ctx.fillRect(0, 10, 68, 42);
    ctx.fillStyle = '#2c3c5e';
    ctx.fillRect(2, 12, 64, 38);

    // Chimney
    ctx.fillStyle = '#404d73';
    ctx.fillRect(50, -2, 8, 12);
    ctx.fillStyle = '#eef5ff';
    ctx.fillRect(49, -3, 10, 2);

    // Snow roof
    ctx.fillStyle = '#eef5ff';
    ctx.fillRect(-3, 5, 74, 6);
    ctx.fillStyle = '#b4c8e8';
    ctx.fillRect(-3, 10, 74, 2);

    // Warm desk-lamp windows
    const winCol = lit ? '#ffe094' : '#3b4a6b';
    ctx.fillStyle = winCol;
    ctx.fillRect(10, 19, 14, 12);
    ctx.fillRect(44, 19, 14, 12);
    if (lit) {
      // Soft amber sill glow
      ctx.fillStyle = 'rgba(255, 224, 148, 0.25)';
      ctx.fillRect(8, 31, 18, 4);
      ctx.fillRect(42, 31, 18, 4);
    }
    ctx.fillStyle = '#1f2b45';
    ctx.fillRect(16, 19, 2, 12);
    ctx.fillRect(10, 24, 14, 2);
    ctx.fillRect(50, 19, 2, 12);
    ctx.fillRect(44, 24, 14, 2);

    // Door
    ctx.fillStyle = '#182036';
    ctx.fillRect(29, 34, 11, 18);
    ctx.fillStyle = '#e5aa52';
    ctx.fillRect(37, 42, 2, 2);
  } else if (type === 'bookshop') {
    ctx.fillStyle = 'rgba(24, 36, 66, 0.32)';
    ctx.fillRect(-4, 54, 82, 6);

    // Книжная лавка «Бумажный лев»
    ctx.fillStyle = '#452a28';
    ctx.fillRect(0, 12, 74, 44);
    ctx.fillStyle = '#5e3a36';
    ctx.fillRect(2, 14, 70, 40);

    // Snow-capped roof
    ctx.fillStyle = '#eef5ff';
    ctx.fillRect(-3, 6, 80, 6);
    ctx.fillStyle = '#b8cce8';
    ctx.fillRect(-3, 11, 80, 3);

    // Warm bookstore display window with colorful tiny books
    ctx.fillStyle = lit ? '#ffe4a6' : '#4a3d3b';
    ctx.fillRect(8, 22, 34, 22);
    if (lit) {
      const bookColors = ['#c95b45', '#3d7068', '#d99a48', '#566494', '#b84a62'];
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = bookColors[i % bookColors.length];
        ctx.fillRect(11 + i * 5, 34, 3, 8);
        ctx.fillStyle = bookColors[(i + 2) % bookColors.length];
        ctx.fillRect(11 + i * 5, 25, 3, 7);
      }
      ctx.fillStyle = 'rgba(255, 228, 166, 0.24)';
      ctx.fillRect(6, 44, 38, 4);
    }

    // Golden Paper Lion sign above door
    ctx.fillStyle = '#f2be63';
    ctx.fillRect(52, 20, 10, 8);
    ctx.fillStyle = '#5e3a36';
    ctx.fillRect(54, 22, 6, 4);

    // Door
    ctx.fillStyle = '#2d1c1b';
    ctx.fillRect(50, 32, 14, 24);
    ctx.fillStyle = lit ? '#ffe094' : '#4a3d3b';
    ctx.fillRect(53, 35, 8, 9);
  } else if (type === 'coffee') {
    ctx.fillStyle = 'rgba(24, 36, 66, 0.3)';
    ctx.fillRect(-3, 46, 64, 5);

    // Кофейня на углу
    ctx.fillStyle = '#293836';
    ctx.fillRect(0, 12, 58, 36);
    ctx.fillStyle = '#384c49';
    ctx.fillRect(2, 14, 54, 32);

    // Striped awning
    for (let i = 0; i < 7; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#c85b49' : '#f5ebd8';
      ctx.fillRect(2 + i * 8, 20, 8, 5);
    }

    // Snow roof
    ctx.fillStyle = '#eef5ff';
    ctx.fillRect(-2, 7, 62, 5);
    ctx.fillStyle = '#b4c8e8';
    ctx.fillRect(-2, 11, 62, 2);

    // Window & door
    ctx.fillStyle = lit ? '#ffe3a3' : '#33403e';
    ctx.fillRect(8, 28, 22, 13);
    ctx.fillStyle = '#1d2625';
    ctx.fillRect(36, 28, 12, 20);
  } else if (type === 'lighthouse') {
    // Маяк Бумажного льва (To the Moon tribute!)
    ctx.fillStyle = '#222f4f';
    ctx.fillRect(-20, 48, 64, 20);
    ctx.fillStyle = '#dce8fa';
    ctx.fillRect(-22, 43, 68, 7);
    ctx.fillStyle = '#b0c5e6';
    ctx.fillRect(-22, 48, 68, 2);

    // Lighthouse tower with shading
    ctx.fillStyle = '#ebe3d5';
    ctx.fillRect(2, 12, 20, 34);
    ctx.fillStyle = '#cfc5b4';
    ctx.fillRect(16, 12, 6, 34);
    ctx.fillStyle = '#c85b49';
    ctx.fillRect(2, 18, 20, 6);
    ctx.fillRect(2, 30, 20, 6);

    // Lantern room
    ctx.fillStyle = '#182038';
    ctx.fillRect(0, 6, 24, 7);
    ctx.fillStyle = lit ? '#fff4b8' : '#535e78';
    ctx.fillRect(4, 7, 16, 5);

    // Dome roof
    ctx.fillStyle = '#c85b49';
    ctx.fillRect(3, 2, 18, 4);
    ctx.fillRect(8, 0, 8, 2);

    // Soft rotating lighthouse beam when lit
    if (lit) {
      const pulse = 0.24 + 0.1 * Math.sin(tick * 0.06);
      ctx.fillStyle = `rgba(255, 240, 174, ${pulse})`;
      ctx.beginPath();
      ctx.moveTo(12, 9);
      ctx.lineTo(-110, -22);
      ctx.lineTo(-110, 42);
      ctx.closePath();
      ctx.fill();
    }
  }

  ctx.restore();
}

export function drawPineTree(ctx, x, y, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  if (scale !== 1) ctx.scale(scale, scale);

  // Soft snow shadow under tree
  ctx.fillStyle = 'rgba(24, 38, 68, 0.34)';
  ctx.fillRect(-9, 3, 18, 4);

  // Trunk
  ctx.fillStyle = '#473024';
  ctx.fillRect(-2, -1, 4, 6);

  // Deep shadow evergreen tiers (RPG Maker XP layered pine feel)
  ctx.fillStyle = '#15312e';
  ctx.fillRect(-10, -7, 20, 7);
  ctx.fillRect(-8, -13, 16, 7);
  ctx.fillRect(-6, -19, 12, 7);
  ctx.fillRect(-3, -24, 6, 6);

  // Lit teal-green left foliage
  ctx.fillStyle = '#214d46';
  ctx.fillRect(-9, -7, 14, 5);
  ctx.fillRect(-7, -13, 11, 5);
  ctx.fillRect(-5, -19, 8, 5);
  ctx.fillRect(-2, -23, 3, 4);

  // Plump snow-draped boughs
  ctx.fillStyle = '#b4c9e8';
  ctx.fillRect(-9, -7, 18, 2);
  ctx.fillRect(-7, -13, 14, 2);
  ctx.fillRect(-5, -19, 10, 2);

  ctx.fillStyle = '#eef5ff';
  ctx.fillRect(-8, -8, 15, 2);
  ctx.fillRect(-6, -14, 11, 2);
  ctx.fillRect(-4, -20, 7, 2);
  ctx.fillRect(-2, -25, 4, 2);

  ctx.restore();
}

export function drawPortrait(canvas, speaker) {
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, 64, 64);

  // Starry midnight backdrop (echoing photo 3!)
  ctx.fillStyle = '#121933';
  ctx.fillRect(0, 0, 64, 64);
  ctx.fillStyle = '#f4cf7a';
  ctx.fillRect(8, 10, 2, 2);
  ctx.fillRect(52, 12, 2, 2);
  ctx.fillRect(14, 24, 1, 1);
  ctx.fillRect(50, 28, 2, 2);
  ctx.fillStyle = '#dbe8ff';
  ctx.fillRect(46, 8, 1, 1);
  ctx.fillRect(12, 16, 1, 1);

  if (speaker === 'anya') {
    // Shoulders / cozy dark sweater + warm scarf
    ctx.fillStyle = '#23273a';
    ctx.fillRect(14, 48, 36, 16);
    ctx.fillStyle = '#c8643c';
    ctx.fillRect(20, 46, 24, 6);
    ctx.fillStyle = '#ebba66';
    ctx.fillRect(24, 47, 4, 4);
    ctx.fillRect(36, 47, 4, 4);

    // Long golden-chestnut hair (back)
    ctx.fillStyle = '#6b3e24';
    ctx.fillRect(14, 14, 36, 38);
    ctx.fillStyle = '#8f5934';
    ctx.fillRect(16, 16, 32, 34);

    // Neck & face
    ctx.fillStyle = '#e8c0a8';
    ctx.fillRect(28, 40, 8, 8);
    ctx.fillStyle = '#f5d5c0';
    ctx.fillRect(20, 18, 24, 24);
    ctx.fillRect(22, 42, 20, 2);

    // Side-parted hair bangs & warm highlights
    ctx.fillStyle = '#7c4c2c';
    ctx.fillRect(18, 12, 28, 8);
    ctx.fillStyle = '#b07446';
    ctx.fillRect(22, 13, 16, 3);
    ctx.fillStyle = '#7c4c2c';
    ctx.fillRect(18, 18, 5, 16);
    ctx.fillRect(41, 18, 5, 14);

    if(!isNight()){
    // Emerald & Crimson Elf Hat with golden jingle bells + pointed elf ear!
    ctx.fillStyle = '#f5d5c0';
    ctx.fillRect(15, 25, 5, 3); // cute pointed elf ear on left!
    ctx.fillRect(13, 24, 3, 2);
    ctx.fillStyle = '#a82c2c'; // red jagged elf crown trim
    ctx.fillRect(17, 11, 30, 5);
    ctx.fillRect(20, 9, 4, 3);
    ctx.fillRect(30, 8, 4, 4);
    ctx.fillRect(40, 9, 4, 3);
    // Golden jingle bells along the crown points
    ctx.fillStyle = '#f5cf6b';
    ctx.fillRect(21, 9, 2, 2);
    ctx.fillRect(31, 8, 2, 2);
    ctx.fillRect(41, 9, 2, 2);
    // Deep emerald velvet hat + drooping tip with golden bell
    ctx.fillStyle = '#1f4532';
    ctx.fillRect(19, 4, 26, 6);
    ctx.fillRect(24, 1, 16, 4);
    ctx.fillStyle = '#2f6349';
    ctx.fillRect(21, 5, 16, 4);
    ctx.fillStyle = '#1f4532';
    ctx.fillRect(44, 5, 6, 6);
    ctx.fillStyle = '#f5cf6b';
    ctx.fillRect(47, 10, 5, 5); // golden bell!

    }
    // Eyebrows
    ctx.fillStyle = '#704429';
    ctx.fillRect(23, 25, 6, 2);
    ctx.fillRect(35, 25, 6, 2);

    // Warm hazel eyes
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(24, 28, 5, 4);
    ctx.fillRect(35, 28, 5, 4);
    ctx.fillStyle = '#4a2f1e';
    ctx.fillRect(26, 28, 3, 4);
    ctx.fillRect(37, 28, 3, 4);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(26, 28, 1, 1);
    ctx.fillRect(37, 28, 1, 1);

    // Subtle blush & gentle ironic smile
    ctx.fillStyle = 'rgba(224, 126, 114, 0.42)';
    ctx.fillRect(22, 34, 4, 2);
    ctx.fillRect(38, 34, 4, 2);
    ctx.fillStyle = '#c47b6c';
    ctx.fillRect(28, 37, 8, 2);
    ctx.fillRect(36, 36, 2, 1);
    if(isNight())nightPortrait(ctx);
  } else if (speaker === 'lion') {
    // Origami Paper Lion portrait
    ctx.fillStyle = '#d98c45';
    ctx.fillRect(12, 14, 40, 38);
    ctx.fillStyle = '#f2bc64';
    ctx.fillRect(16, 18, 32, 30);
    // Paper fold ears
    ctx.fillStyle = '#e5cfa5';
    ctx.fillRect(16, 12, 8, 8);
    ctx.fillRect(40, 12, 8, 8);
    // Face
    ctx.fillStyle = '#fcf4e3';
    ctx.fillRect(20, 22, 24, 22);
    // Eyes & nose
    ctx.fillStyle = '#2d221c';
    ctx.fillRect(24, 28, 4, 4);
    ctx.fillRect(36, 28, 4, 4);
    ctx.fillStyle = '#c45b3e';
    ctx.fillRect(30, 34, 4, 3);
    ctx.fillStyle = '#2d221c';
    ctx.fillRect(28, 38, 8, 2);
  } else if (speaker === 'ladybug') {
    // Cute pixel Ladybug ("Беспилотник Бога") portrait with floating musical notes
    // Translucent wings
    ctx.fillStyle = 'rgba(220, 238, 255, 0.72)';
    ctx.fillRect(8, 22, 12, 12);
    ctx.fillRect(44, 22, 12, 12);
    // Red domed shell
    ctx.fillStyle = '#c93232';
    ctx.fillRect(18, 24, 28, 24);
    ctx.fillRect(22, 20, 20, 30);
    ctx.fillStyle = '#f0544f';
    ctx.fillRect(22, 22, 18, 12);
    // Center seam & spots
    ctx.fillStyle = '#181826';
    ctx.fillRect(31, 24, 2, 24);
    ctx.fillRect(23, 28, 4, 4);
    ctx.fillRect(37, 28, 4, 4);
    ctx.fillRect(24, 38, 4, 4);
    ctx.fillRect(36, 38, 4, 4);
    // Head & cute glowing eyes
    ctx.fillRect(24, 14, 16, 10);
    ctx.fillRect(24, 10, 2, 4);
    ctx.fillRect(38, 10, 2, 4);
    ctx.fillStyle = '#fff5d6';
    ctx.fillRect(27, 17, 3, 3);
    ctx.fillRect(34, 17, 3, 3);
    ctx.fillStyle = '#181826';
    ctx.fillRect(28, 18, 2, 2);
    ctx.fillRect(35, 18, 2, 2);
    // Golden musical notes
    ctx.fillStyle = '#f7d584';
    ctx.fillRect(12, 12, 3, 3);
    ctx.fillRect(14, 7, 1, 5);
    ctx.fillRect(14, 7, 4, 1);
    ctx.fillRect(49, 14, 3, 3);
    ctx.fillRect(51, 9, 1, 5);
  } else if (speaker === 'boss') {
    // Cute pixel Procrastination Boss
    ctx.fillStyle = '#5a4378';
    ctx.fillRect(14, 20, 36, 28);
    ctx.fillRect(18, 14, 28, 38);
    ctx.fillStyle = '#755a99';
    ctx.fillRect(18, 20, 28, 24);
    ctx.fillStyle = '#ffdf7a';
    ctx.fillRect(22, 28, 6, 4);
    ctx.fillRect(36, 28, 6, 4);
    ctx.fillStyle = '#20152e';
    ctx.fillRect(24, 29, 2, 2);
    ctx.fillRect(38, 29, 2, 2);
    ctx.fillStyle = '#20152e';
    ctx.fillRect(27, 38, 10, 3);
  } else {
    // Nikita portrait (sandy-blonde hair, subtle mustache/stubble, light-grey hoodie, no glasses)
    // Light grey hoodie shoulders & hood collar
    ctx.fillStyle = '#a8aeb8';
    ctx.fillRect(10, 48, 44, 16);
    ctx.fillStyle = '#c8cdd6';
    ctx.fillRect(12, 49, 40, 15);
    // Cozy hood rim around neck
    ctx.fillStyle = '#8e95a1';
    ctx.fillRect(18, 44, 28, 7);
    ctx.fillStyle = '#d4d9e2';
    ctx.fillRect(20, 45, 24, 5);
    // Hoodie drawstrings
    ctx.fillStyle = '#9aa1ad';
    ctx.fillRect(26, 51, 2, 11);
    ctx.fillRect(36, 51, 2, 11);

    // Neck
    ctx.fillStyle = '#dfbaa2';
    ctx.fillRect(27, 41, 10, 7);

    // Ears
    ctx.fillStyle = '#e5bfa7';
    ctx.fillRect(18, 27, 3, 7);
    ctx.fillRect(43, 27, 3, 7);

    // Face shape
    ctx.fillStyle = '#f2cfb8';
    ctx.fillRect(21, 18, 22, 23);
    ctx.fillRect(23, 41, 18, 2);

    // Short sandy-blonde hair (textured, slightly swept)
    ctx.fillStyle = '#a88760';
    ctx.fillRect(20, 12, 24, 7);
    ctx.fillRect(19, 16, 3, 11);
    ctx.fillRect(42, 16, 3, 11);
    ctx.fillStyle = '#c9a679';
    ctx.fillRect(22, 11, 18, 4);
    ctx.fillRect(25, 10, 10, 2);
    ctx.fillStyle = '#dfc095';
    ctx.fillRect(26, 12, 8, 2);
    // Natural hairline
    ctx.fillStyle = '#f2cfb8';
    ctx.fillRect(23, 17, 18, 4);

    // Eyebrows
    ctx.fillStyle = '#7d6247';
    ctx.fillRect(24, 25, 5, 2);
    ctx.fillRect(35, 25, 5, 2);

    // Eyes (no glasses!)
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(24, 28, 5, 3);
    ctx.fillRect(35, 28, 5, 3);
    ctx.fillStyle = '#2d2420';
    ctx.fillRect(26, 28, 3, 3);
    ctx.fillRect(36, 28, 3, 3);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(26, 28, 1, 1);
    ctx.fillRect(36, 28, 1, 1);

    // Nose shadow
    ctx.fillStyle = '#d9b197';
    ctx.fillRect(31, 30, 2, 4);

    // Subtle mustache & light chin stubble
    ctx.fillStyle = 'rgba(130, 98, 70, 0.45)';
    ctx.fillRect(23, 39, 18, 4);
    ctx.fillStyle = '#8c6b4e';
    ctx.fillRect(27, 36, 10, 2);

    // Calm friendly smile
    ctx.fillStyle = '#b87668';
    ctx.fillRect(29, 38, 6, 1);
  }
}

// Magical Elven Portal Gate at Station 8 (leads to the HoMM3 Elven Realm!)
export function drawElvenPortal(ctx, x, y, unlocked, tick) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));

  const pulse = 0.65 + 0.35 * Math.sin(tick * 0.08);

  // Soft magical glow pool on the snow
  if (unlocked) {
    const glow = ctx.createRadialGradient(0, -10, 4, 0, -10, 32);
    glow.addColorStop(0, `rgba(92, 232, 168, ${0.42 * pulse})`);
    glow.addColorStop(0.55, `rgba(247, 213, 132, ${0.18 * pulse})`);
    glow.addColorStop(1, 'rgba(92, 232, 168, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, -10, 32, 0, Math.PI * 2);
    ctx.fill();
  }

  // Stone base & ground shadow
  ctx.fillStyle = 'rgba(24, 36, 66, 0.32)';
  ctx.fillRect(-19, 3, 38, 5);
  ctx.fillStyle = '#62708c';
  ctx.fillRect(-17, -1, 34, 5);
  ctx.fillStyle = '#8b99b8';
  ctx.fillRect(-16, -2, 32, 2);

  // Inner swirling emerald-gold portal vortex
  if (unlocked) {
    ctx.fillStyle = '#0e453b';
    ctx.fillRect(-11, -30, 22, 29);

    // Concentric animated vortex rings
    const rShift = (tick * 0.14) % 6;
    ctx.fillStyle = '#1d8a6d';
    ctx.beginPath();
    ctx.ellipse(0, -16, 10, 13, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#4ad4a2';
    ctx.beginPath();
    ctx.ellipse(0, -16, 7 + Math.sin(tick * 0.1) * 1.2, 9.5 + Math.cos(tick * 0.1) * 1.2, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#bfffe2';
    ctx.beginPath();
    ctx.ellipse(0, -16, 3.5 + (rShift / 6) * 2.5, 5 + (rShift / 6) * 2.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Swirling golden & mint runes / sparkles inside & floating out
    for (let i = 0; i < 6; i++) {
      const a = tick * 0.09 + (i * Math.PI * 2) / 6;
      const sx = Math.round(Math.cos(a) * (4 + (i % 3) * 2.5));
      const sy = Math.round(-16 + Math.sin(a) * (6 + (i % 2) * 4));
      ctx.fillStyle = i % 2 === 0 ? '#fff5be' : '#85ffcf';
      ctx.fillRect(sx, sy, 2, 2);
    }
    // Rising magical embers
    for (let i = 0; i < 4; i++) {
      const p = (tick * 0.35 + i * 11) % 34;
      const ex = Math.round(Math.sin(tick * 0.06 + i * 2) * 12);
      const ey = Math.round(-2 - p);
      ctx.fillStyle = i % 2 === 0 ? '#ffe484' : '#7ef5c4';
      ctx.fillRect(ex, ey, 1, 1);
    }
  } else {
    // Dormant dark-blue portal archway
    ctx.fillStyle = '#25314d';
    ctx.fillRect(-11, -30, 22, 29);
  }

  // Carved elven stone arch pillars
  ctx.fillStyle = '#4f5e7a';
  ctx.fillRect(-16, -32, 6, 32);
  ctx.fillRect(10, -32, 6, 32);
  ctx.fillRect(-14, -36, 28, 7);
  ctx.fillRect(-10, -39, 20, 4);

  // Light stone bevels & snow caps
  ctx.fillStyle = '#8b9cb8';
  ctx.fillRect(-15, -31, 2, 29);
  ctx.fillRect(11, -31, 2, 29);
  ctx.fillStyle = '#eef5ff';
  ctx.fillRect(-15, -37, 8, 2);
  ctx.fillRect(7, -37, 8, 2);
  ctx.fillRect(-9, -40, 18, 2);

  // Glowing runes on pillars
  const runeCol = unlocked ? (Math.floor(tick / 14) % 2 === 0 ? '#85ffcf' : '#ffe38f') : '#6f7e9c';
  ctx.fillStyle = runeCol;
  ctx.fillRect(-14, -24, 2, 2);
  ctx.fillRect(-14, -17, 2, 2);
  ctx.fillRect(-14, -10, 2, 2);
  ctx.fillRect(12, -24, 2, 2);
  ctx.fillRect(12, -17, 2, 2);
  ctx.fillRect(12, -10, 2, 2);

  // Festive pine garland & golden star crown atop the portal!
  ctx.fillStyle = '#1f573d';
  ctx.fillRect(-12, -35, 24, 3);
  ctx.fillStyle = '#e04f4f';
  ctx.fillRect(-8, -34, 2, 2);
  ctx.fillRect(6, -34, 2, 2);
  ctx.fillStyle = '#ffe38f';
  ctx.fillRect(-1, -44, 3, 5);
  ctx.fillRect(-2, -43, 5, 3);

  ctx.restore();
}

// Cozy Christmas Market Stall ("ГЛИНТВЕЙН & ИМБИРЬ")
export function drawChristmasMarket(ctx, x, y, tick) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));

  // Ground shadow
  ctx.fillStyle = 'rgba(24, 36, 66, 0.28)';
  ctx.fillRect(-26, 20, 56, 6);

  // Warm wood cabin body
  ctx.fillStyle = '#5c3624';
  ctx.fillRect(-24, -10, 48, 32);
  ctx.fillStyle = '#7a4932';
  ctx.fillRect(-22, -8, 44, 28);
  // Horizontal log seams
  ctx.fillStyle = '#4d2c1d';
  ctx.fillRect(-22, 10, 44, 1);
  ctx.fillRect(-22, 15, 44, 1);

  // Glowing golden counter window
  ctx.fillStyle = '#ffd985';
  ctx.fillRect(-17, -3, 34, 12);
  ctx.fillStyle = '#fff1bf';
  ctx.fillRect(-15, -1, 30, 8);
  // Friendly vendor silhouette + steaming mulled wine mugs on counter
  ctx.fillStyle = '#9c3a3a';
  ctx.fillRect(-3, 0, 6, 7);
  ctx.fillStyle = '#f2cfb8';
  ctx.fillRect(-2, -3, 4, 3);
  ctx.fillStyle = '#c83e3e'; // Santa hat
  ctx.fillRect(-2, -5, 4, 2);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(-2, -3, 4, 1);

  // Wooden counter ledge
  ctx.fillStyle = '#4d2c1d';
  ctx.fillRect(-20, 8, 40, 3);
  // Two red mugs of mulled wine with rising steam
  ctx.fillStyle = '#d94848';
  ctx.fillRect(-13, 5, 3, 3);
  ctx.fillRect(10, 5, 3, 3);
  const steamY = Math.floor(tick / 14) % 2;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
  ctx.fillRect(-12, 2 - steamY, 1, 2);
  ctx.fillRect(11, 2 - (1 - steamY), 1, 2);

  // Festive red-and-white striped awning
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#d94848' : '#fff7eb';
    ctx.fillRect(-24 + i * 6, -12, 6, 6);
  }

  // Snowy pitched roof
  ctx.fillStyle = '#3d2219';
  ctx.fillRect(-27, -18, 54, 6);
  ctx.fillStyle = '#eef5ff';
  ctx.fillRect(-28, -21, 56, 5);
  ctx.fillStyle = '#c2d4ed';
  ctx.fillRect(-28, -16, 56, 2);

  // Twinkling fairy lights along the eaves
  const bulbCols = ['#ff595e', '#ffca3a', '#8ac926', '#4cc9f0'];
  for (let i = 0; i < 9; i++) {
    const lit = (Math.floor(tick / 15) + i) % 2 === 0;
    ctx.fillStyle = lit ? bulbCols[i % bulbCols.length] : '#fff2cc';
    ctx.fillRect(-22 + i * 5, -13, 2, 2);
  }

  // Little festive sign banner on top
  ctx.fillStyle = '#1b2640';
  ctx.fillRect(-18, -28, 36, 7);
  ctx.fillStyle = '#ffd985';
  ctx.fillRect(-16, -26, 32, 3);
  ctx.fillStyle = '#8c2d2d';
  ctx.fillRect(-14, -25, 28, 1);

  ctx.restore();
}

// Grand Square Christmas Tree with glowing star, ornaments & presents!
export function drawGrandChristmasTree(ctx, x, y, tick) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));

  // Warm ambient glow around the tree
  const glow = ctx.createRadialGradient(0, -18, 4, 0, -18, 32);
  glow.addColorStop(0, 'rgba(255, 224, 130, 0.34)');
  glow.addColorStop(1, 'rgba(255, 224, 130, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, -18, 32, 0, Math.PI * 2);
  ctx.fill();

  // Snow shadow
  ctx.fillStyle = 'rgba(24, 36, 66, 0.28)';
  ctx.fillRect(-18, 4, 36, 5);

  // Trunk
  ctx.fillStyle = '#5c3b28';
  ctx.fillRect(-3, -4, 6, 9);

  // 4 lush pine tiers
  const tiers = [
    { y: -11, w: 32, h: 9 },
    { y: -19, w: 26, h: 9 },
    { y: -27, w: 20, h: 9 },
    { y: -34, w: 12, h: 8 },
  ];
  for (const t of tiers) {
    ctx.fillStyle = '#163f34';
    ctx.fillRect(-t.w / 2, t.y, t.w, t.h);
    ctx.fillStyle = '#235e4c';
    ctx.fillRect(-t.w / 2 + 2, t.y + 1, t.w - 4, t.h - 3);
    ctx.fillStyle = '#dfeeff';
    ctx.fillRect(-t.w / 2 + 2, t.y, t.w - 4, 2);
  }

  // Twinkling multicolored Christmas lights & baubles
  const ornaments = [
    [-11, -7], [-4, -6], [5, -7], [11, -6],
    [-8, -14], [0, -13], [8, -14],
    [-5, -22], [4, -21],
    [-2, -29], [2, -28],
  ];
  const cols = ['#ff595e', '#ffca3a', '#4cc9f0', '#ff9f1c', '#a5f3c4'];
  for (let i = 0; i < ornaments.length; i++) {
    const [ox, oy] = ornaments[i];
    const bright = (Math.floor(tick / 14) + i) % 3 !== 0;
    ctx.fillStyle = bright ? cols[i % cols.length] : '#fff4c4';
    ctx.fillRect(ox, oy, 2, 2);
  }

  // Glowing golden star topper
  const starPulse = Math.floor(tick / 18) % 2 === 0;
  ctx.fillStyle = starPulse ? '#fff7c2' : '#ffd166';
  ctx.fillRect(-1, -41, 3, 7);
  ctx.fillRect(-3, -39, 7, 3);

  // Colorful wrapped presents under the tree!
  const gifts = [
    { x: -15, y: 0, w: 7, h: 6, box: '#d94848', rib: '#ffd166' },
    { x: -7, y: 1, w: 6, h: 5, box: '#3b82f6', rib: '#ffffff' },
    { x: 5, y: 0, w: 8, h: 6, box: '#2a9d6a', rib: '#ff595e' },
    { x: 13, y: 2, w: 5, h: 4, box: '#f4a261', rib: '#ffffff' },
  ];
  for (const g of gifts) {
    ctx.fillStyle = g.box;
    ctx.fillRect(g.x, g.y, g.w, g.h);
    ctx.fillStyle = g.rib;
    ctx.fillRect(g.x + Math.floor(g.w / 2), g.y, 1, g.h);
    ctx.fillRect(g.x, g.y + Math.floor(g.h / 2), g.w, 1);
  }

  ctx.restore();
}

// Outdoor Christmas Ice Skating Rink with 2 animated skaters!
export function drawIceRink(ctx, x, y, tick) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));

  // Wooden rink border
  ctx.fillStyle = '#5c3c28';
  ctx.beginPath();
  ctx.ellipse(0, 0, 38, 17, 0, 0, Math.PI * 2);
  ctx.fill();

  // Snow rim
  ctx.fillStyle = '#eef5ff';
  ctx.beginPath();
  ctx.ellipse(0, -1, 36, 15, 0, 0, Math.PI * 2);
  ctx.fill();

  // Shimmering icy-blue rink surface
  ctx.fillStyle = '#a4d8f5';
  ctx.beginPath();
  ctx.ellipse(0, 0, 34, 13, 0, 0, Math.PI * 2);
  ctx.fill();

  // Ice highlights / skate marks
  ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
  ctx.fillRect(-20, -4, 14, 1);
  ctx.fillRect(6, 4, 16, 1);
  ctx.fillRect(-8, 6, 10, 1);

  // Two tiny skaters gliding smoothly in a figure-8 / oval!
  const skaters = [
    { a: tick * 0.032, rx: 22, ry: 7, coat: '#d94848', scarf: '#ffd166' },
    { a: tick * 0.032 + Math.PI, rx: 16, ry: 5, coat: '#3b6ea8', scarf: '#ff8fab' },
  ];
  for (const s of skaters) {
    const sx = Math.round(Math.cos(s.a) * s.rx);
    const sy = Math.round(Math.sin(s.a) * s.ry);
    ctx.fillStyle = 'rgba(30, 60, 100, 0.25)';
    ctx.fillRect(sx - 2, sy + 2, 5, 2);
    ctx.fillStyle = s.coat;
    ctx.fillRect(sx - 2, sy - 4, 4, 5);
    ctx.fillStyle = '#f2cfb8';
    ctx.fillRect(sx - 1, sy - 7, 3, 3);
    ctx.fillStyle = s.scarf;
    ctx.fillRect(sx - 2, sy - 4, 5, 1);
  }

  ctx.restore();
}

// Parked Santa Sleigh & Rudolph the Red-Nosed Reindeer!
export function drawSantaSleigh(ctx, x, y, tick) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));

  // Snow shadow
  ctx.fillStyle = 'rgba(24, 36, 66, 0.25)';
  ctx.fillRect(-24, 5, 52, 4);

  // Golden sleigh runners
  ctx.fillStyle = '#e5b24c';
  ctx.fillRect(-22, 4, 24, 2);
  ctx.fillRect(2, 1, 2, 4);
  ctx.fillRect(-18, 1, 2, 3);
  ctx.fillRect(-6, 1, 2, 3);

  // Crimson sleigh body with gold trim
  ctx.fillStyle = '#b8252b';
  ctx.fillRect(-22, -6, 22, 8);
  ctx.fillRect(-24, -10, 6, 6);
  ctx.fillStyle = '#ffd166';
  ctx.fillRect(-22, -6, 22, 1);

  // Bulging gift sack & tiny colorful presents inside!
  ctx.fillStyle = '#d4a373';
  ctx.fillRect(-20, -12, 11, 7);
  ctx.fillStyle = '#3b82f6';
  ctx.fillRect(-9, -10, 5, 4);
  ctx.fillStyle = '#2a9d6a';
  ctx.fillRect(-15, -14, 4, 4);

  // Harness rope
  ctx.fillStyle = '#8c5e3c';
  ctx.fillRect(0, -2, 10, 1);

  // Cute Reindeer (Rudolph!) gently bobbing head
  const bob = Math.floor(tick / 26) % 2;
  ctx.fillStyle = '#7c4d32';
  ctx.fillRect(10, -4, 11, 5); // body
  ctx.fillRect(11, 1, 2, 4);   // back leg
  ctx.fillRect(18, 1, 2, 4);   // front leg
  ctx.fillRect(18, -9 + bob, 4, 6); // neck & head
  ctx.fillRect(21, -8 + bob, 4, 3); // snout
  // Antlers
  ctx.fillStyle = '#d4a373';
  ctx.fillRect(18, -13 + bob, 1, 4);
  ctx.fillRect(20, -13 + bob, 1, 4);
  ctx.fillRect(17, -12 + bob, 4, 1);
  // Glowing red Rudolph nose!
  ctx.fillStyle = Math.floor(tick / 12) % 2 === 0 ? '#ff3b3b' : '#ff7b7b';
  ctx.fillRect(24, -8 + bob, 2, 2);

  ctx.restore();
}

// Festive Red & White Candy Cane marker
export function drawCandyCane(ctx, x, y) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, -10, 2, 10);
  ctx.fillRect(1, -12, 4, 2);
  ctx.fillRect(4, -10, 2, 3);
  ctx.fillStyle = '#e03e3e';
  ctx.fillRect(0, -9, 2, 2);
  ctx.fillRect(0, -5, 2, 2);
  ctx.fillRect(2, -12, 2, 2);
  ctx.fillRect(4, -9, 2, 1);
  ctx.restore();
}

// Fluffy recognizable shaped clouds drifting across the clearing sky (Day 8 -> Day 9 road!)
export function drawShapedCloud(ctx, x, y, shape, alpha = 0.88) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.globalAlpha = alpha;

  const drawShape = (fill, ox, oy) => {
    ctx.fillStyle = fill;
    ctx.save();
    ctx.translate(ox, oy);

    if (shape === 'whale') {
      // Friendly Whale cloud with tail fluke & little water spout!
      ctx.beginPath();
      ctx.ellipse(0, 0, 20, 10, 0, 0, Math.PI * 2);
      ctx.ellipse(-10, 2, 11, 8, 0, 0, Math.PI * 2);
      ctx.ellipse(15, 2, 9, 6, 0, 0, Math.PI * 2);
      // Tail flukes
      ctx.ellipse(24, -4, 6, 3, -0.5, 0, Math.PI * 2);
      ctx.ellipse(25, 4, 6, 3, 0.5, 0, Math.PI * 2);
      // Spout droplets on top!
      ctx.arc(-8, -14, 3, 0, Math.PI * 2);
      ctx.arc(-13, -17, 2.5, 0, Math.PI * 2);
      ctx.arc(-3, -17, 2.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (shape === 'lion') {
      // Fluffy Lion cloud with big round mane & curled tail!
      ctx.beginPath();
      // Big fluffy mane
      ctx.arc(-11, -3, 11, 0, Math.PI * 2);
      ctx.arc(-17, -9, 5, 0, Math.PI * 2);
      ctx.arc(-5, -10, 5, 0, Math.PI * 2);
      ctx.arc(-19, 1, 5, 0, Math.PI * 2);
      // Body & paws
      ctx.ellipse(5, 2, 14, 8, 0, 0, Math.PI * 2);
      ctx.arc(-4, 9, 4, 0, Math.PI * 2);
      ctx.arc(13, 9, 4, 0, Math.PI * 2);
      // Curled tail with tuft
      ctx.arc(21, -2, 3.5, 0, Math.PI * 2);
      ctx.arc(24, -8, 4, 0, Math.PI * 2);
      ctx.fill();
    } else if (shape === 'coffee') {
      // Coffee Mug cloud with handle & curling steam!
      ctx.beginPath();
      ctx.roundRect(-14, -6, 24, 18, 5);
      ctx.fill();
      // Handle
      ctx.beginPath();
      ctx.arc(12, 3, 6, -Math.PI * 0.5, Math.PI * 0.5);
      ctx.lineWidth = 4;
      ctx.strokeStyle = fill;
      ctx.stroke();
      // Steam puffs
      ctx.beginPath();
      ctx.arc(-7, -12, 3.5, 0, Math.PI * 2);
      ctx.arc(-4, -18, 3, 0, Math.PI * 2);
      ctx.arc(3, -13, 3.5, 0, Math.PI * 2);
      ctx.arc(6, -19, 2.8, 0, Math.PI * 2);
      ctx.fill();
    } else if (shape === 'cat') {
      // Curled-up Cat cloud with pointy ears & upright tail!
      ctx.beginPath();
      ctx.ellipse(2, 4, 16, 9, 0, 0, Math.PI * 2);
      ctx.arc(-11, -1, 8, 0, Math.PI * 2);
      // Pointy cat ears!
      ctx.moveTo(-18, -5);
      ctx.lineTo(-16, -14);
      ctx.lineTo(-11, -7);
      ctx.moveTo(-10, -7);
      ctx.lineTo(-5, -14);
      ctx.lineTo(-4, -5);
      // Curled upright tail
      ctx.arc(17, -4, 4, 0, Math.PI * 2);
      ctx.arc(19, -10, 3.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (shape === 'dino') {
      // Friendly long-neck Diplodocus Dinosaur cloud!
      ctx.beginPath();
      ctx.ellipse(2, 4, 14, 8, 0, 0, Math.PI * 2);
      // Legs
      ctx.arc(-5, 11, 4, 0, Math.PI * 2);
      ctx.arc(9, 11, 4, 0, Math.PI * 2);
      // Long neck & head
      ctx.ellipse(-12, -5, 4.5, 11, -0.25, 0, Math.PI * 2);
      ctx.ellipse(-18, -14, 6, 4, 0, 0, Math.PI * 2);
      // Long tail
      ctx.ellipse(18, 6, 9, 3.5, 0.15, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Elf Hat cloud with jingle bell tip!
      ctx.beginPath();
      ctx.ellipse(0, 7, 18, 6, 0, 0, Math.PI * 2);
      ctx.moveTo(-14, 6);
      ctx.quadraticCurveTo(-2, -16, 16, -10);
      ctx.quadraticCurveTo(4, -2, 13, 6);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.arc(19, -9, 4, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  };

  // Soft sky-blue cloud shadow underneath (makes white clouds pop cleanly over snow!)
  drawShape('rgba(116, 148, 196, 0.38)', 2, 4);
  // Warm sunlit ivory-white cloud puff
  drawShape('rgba(255, 253, 246, 0.94)', 0, 0);

  ctx.restore();
}

// Mini Moscow Palace of Pioneers modernist pavilion on the main outdoor map at Station 9!
export function drawPalaceExterior(ctx, x, y, unlocked, tick) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));

  // Tiny checkered lawn plaza in front
  ctx.fillStyle = '#8b9094';
  ctx.fillRect(-34, 10, 68, 14);
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#5b6c4a' : '#4e5e40';
    ctx.fillRect(-30 + i * 10, 12, 8, 5);
    ctx.fillRect(-26 + i * 10, 18, 8, 4);
  }

  // Long modernist glass pavilion
  ctx.fillStyle = '#383d42';
  ctx.fillRect(-36, -12, 72, 4);
  ctx.fillStyle = '#d8dee6';
  ctx.fillRect(-36, -9, 72, 2);
  ctx.fillStyle = '#d4d8dc';
  ctx.fillRect(-34, -7, 16, 18); // left travertine block
  ctx.fillStyle = unlocked ? '#49687a' : '#2c3540';
  ctx.fillRect(-18, -7, 36, 18); // center panoramic glass
  if (unlocked) {
    ctx.fillStyle = Math.floor(tick / 20) % 2 === 0 ? 'rgba(255, 232, 168, 0.45)' : 'rgba(255, 232, 168, 0.32)';
    for (let wx = -15; wx < 16; wx += 7) {
      ctx.fillRect(wx, -4, 5, 12);
    }
  }
  ctx.fillStyle = '#2b323b';
  ctx.fillRect(18, -7, 16, 18); // right colonnade
  ctx.fillStyle = unlocked ? '#ffd985' : '#434a54';
  ctx.fillRect(21, -2, 10, 13);
  ctx.fillStyle = '#eef2f6';
  for (let cx = 19; cx <= 32; cx += 4) {
    ctx.fillRect(cx, -7, 1, 18);
  }

  // Iconic white domes on the roof (Planetarium left + 3 Winter Garden domes right!)
  ctx.fillStyle = '#eef3f8';
  ctx.beginPath();
  ctx.arc(-26, -12, 6, Math.PI, 0);
  ctx.arc(14, -12, 4, Math.PI, 0);
  ctx.arc(22, -12, 4, Math.PI, 0);
  ctx.arc(30, -12, 4, Math.PI, 0);
  ctx.fill();

  ctx.restore();
}

// Sparkling gold coin pile on the snowy Wealth Trail (Day 9 -> Day 10!)
export function drawGoldCoinTrail(ctx, x, y, tick) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  const shimmer = Math.floor(tick / 12) % 2 === 0;
  ctx.fillStyle = 'rgba(255, 214, 102, 0.28)';
  ctx.beginPath();
  ctx.arc(0, 0, 8, 0, Math.PI * 2);
  ctx.fill();
  const coins = [[-4, 1], [0, -2], [4, 2], [-1, 3], [2, -1]];
  for (let i = 0; i < coins.length; i++) {
    const [cx, cy] = coins[i];
    ctx.fillStyle = (i + (shimmer ? 1 : 0)) % 2 === 0 ? '#ffd166' : '#e09f3e';
    ctx.fillRect(cx, cy, 3, 2);
  }
  if (shimmer) {
    ctx.fillStyle = '#fff9db';
    ctx.fillRect(0, -4, 1, 3);
    ctx.fillRect(-1, -3, 3, 1);
  }
  ctx.restore();
}

// Comical Golden Snowman in a Top Hat along the Wealth Trail!
export function drawGoldenSnowman(ctx, x, y, tick) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.fillStyle = 'rgba(24, 36, 66, 0.26)';
  ctx.fillRect(-8, 4, 16, 4);
  // Golden snowballs
  ctx.fillStyle = '#e5b24c';
  ctx.fillRect(-6, -4, 12, 9);
  ctx.fillStyle = '#ffd166';
  ctx.fillRect(-5, -11, 10, 8);
  ctx.fillRect(-4, -17, 8, 6);
  // Sparkle
  if (Math.floor(tick / 14) % 2 === 0) {
    ctx.fillStyle = '#fff9db';
    ctx.fillRect(-3, -15, 2, 2);
  }
  // Red bow tie & fancy black Top Hat!
  ctx.fillStyle = '#d94848';
  ctx.fillRect(-3, -11, 6, 2);
  ctx.fillStyle = '#1e2230';
  ctx.fillRect(-6, -18, 12, 2);
  ctx.fillRect(-4, -24, 8, 6);
  ctx.fillStyle = '#d94848';
  ctx.fillRect(-4, -20, 8, 1);
  ctx.restore();
}

// Parked Black Limousine in the Snowdrift along the Wealth Trail!
export function drawSnowLimousine(ctx, x, y, tick) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  // Snow shadow
  ctx.fillStyle = 'rgba(24, 36, 66, 0.28)';
  ctx.fillRect(-26, 6, 52, 4);
  // Sleek long black body
  ctx.fillStyle = '#1a1e2b';
  ctx.fillRect(-24, -4, 48, 10);
  ctx.fillRect(-16, -10, 30, 6);
  // Tinted gold-lit limo windows
  ctx.fillStyle = '#3b4a66';
  ctx.fillRect(-14, -9, 8, 4);
  ctx.fillRect(-4, -9, 10, 4);
  ctx.fillRect(8, -9, 5, 4);
  // Snow on roof
  ctx.fillStyle = '#eef5ff';
  ctx.fillRect(-15, -11, 28, 2);
  // Golden trim & shiny wheels
  ctx.fillStyle = '#e5b24c';
  ctx.fillRect(-24, 1, 48, 1);
  ctx.fillStyle = '#11141c';
  ctx.fillRect(-18, 4, 6, 5);
  ctx.fillRect(12, 4, 6, 5);
  ctx.fillStyle = '#ffd166';
  ctx.fillRect(-16, 6, 2, 2);
  ctx.fillRect(14, 6, 2, 2);
  // Glowing headlights
  if (Math.floor(tick / 20) % 2 === 0 || true) {
    ctx.fillStyle = '#fff3b0';
    ctx.fillRect(23, -1, 2, 3);
    ctx.fillStyle = 'rgba(255, 243, 176, 0.24)';
    ctx.fillRect(25, -2, 8, 5);
  }
  ctx.restore();
}

// Dream Bank / Monopoly Mansion at Station 10 (10 декабря)!
export function drawDreamBank(ctx, x, y, unlocked, tick) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));

  // Snow shadow
  ctx.fillStyle = 'rgba(24, 36, 66, 0.3)';
  ctx.fillRect(-34, 18, 68, 6);

  // Marble steps
  ctx.fillStyle = '#c8d4e3';
  ctx.fillRect(-30, 14, 60, 5);
  ctx.fillStyle = '#e6eef8';
  ctx.fillRect(-27, 11, 54, 4);

  // Main emerald-and-marble Bank facade
  ctx.fillStyle = '#1d4d3e';
  ctx.fillRect(-28, -14, 56, 26);

  // 4 Classical White & Gold Columns
  ctx.fillStyle = '#eef3f8';
  for (const cx of [-24, -10, 6, 20]) {
    ctx.fillRect(cx, -12, 4, 23);
    ctx.fillStyle = '#e5b24c';
    ctx.fillRect(cx - 1, -13, 6, 2);
    ctx.fillRect(cx - 1, 9, 6, 2);
    ctx.fillStyle = '#eef3f8';
  }

  // Grand golden vault doors
  ctx.fillStyle = unlocked ? '#ffd985' : '#4a5568';
  ctx.fillRect(-5, -4, 10, 15);
  ctx.fillStyle = '#2a1c12';
  ctx.fillRect(-1, -4, 2, 15);

  // Triangular neoclassical pediment roof + snow cap
  ctx.fillStyle = '#d4dde8';
  ctx.beginPath();
  ctx.moveTo(-32, -14);
  ctx.lineTo(0, -30);
  ctx.lineTo(32, -14);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#e5b24c';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Glowing "$1M" gold badge in the pediment!
  const pulse = Math.floor(tick / 16) % 2 === 0;
  ctx.fillStyle = unlocked ? (pulse ? '#fff3b0' : '#ffd166') : '#8d99b8';
  ctx.font = 'bold 7px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('$1M', 0, -17);

  ctx.restore();
}

// Mini GES-2 House of Culture white building with iconic 4 BLUE pipes at Station 11!
export function drawGes2Exterior(ctx, x, y, unlocked, tick) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));

  // Snow shadow
  ctx.fillStyle = 'rgba(24, 36, 66, 0.28)';
  ctx.fillRect(-34, 16, 68, 5);

  // Iconic 4 tall BLUE ventilation chimneys behind roof!
  ctx.fillStyle = '#2d6cdf';
  for (const px of [-24, -14, -4, 6]) {
    ctx.fillRect(px, -30, 5, 18);
    ctx.fillStyle = '#6da2ff';
    ctx.fillRect(px + 1, -30, 1, 16);
    ctx.fillStyle = '#2d6cdf';
  }

  // Crisp bright white GES-2 modernist power-station facade
  ctx.fillStyle = '#eef3f9';
  ctx.fillRect(-32, -14, 64, 30);
  ctx.strokeStyle = '#b9c6d8';
  ctx.lineWidth = 1;
  ctx.strokeRect(-32.5, -14.5, 65, 31);

  // Tall arched gallery windows glowing warmly inside!
  const winCol = unlocked
    ? Math.floor(tick / 22) % 2 === 0
      ? '#fff0c2'
      : '#ffe49e'
    : '#53627a';
  for (const wx of [-26, -12, 2, 16]) {
    ctx.fillStyle = winCol;
    ctx.fillRect(wx, -6, 9, 18);
    ctx.beginPath();
    ctx.arc(wx + 4.5, -6, 4.5, Math.PI, 0);
    ctx.fill();
  }

  // Tiny "ГЭС-2" roof sign
  ctx.fillStyle = '#1b2434';
  ctx.fillRect(-16, -20, 32, 7);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 5.5px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('ГЭС-2', 0, -14.5);

  ctx.restore();
}

// Festive Carnival Shooting Gallery Booth ("ТИР") at Station 12!
export function drawShootingGallery(ctx, x, y, unlocked, tick) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));

  // Shadow
  ctx.fillStyle = 'rgba(24, 36, 66, 0.28)';
  ctx.fillRect(-30, 16, 60, 5);

  // Wooden booth walls
  ctx.fillStyle = '#5c3624';
  ctx.fillRect(-26, -12, 52, 29);
  ctx.fillStyle = '#7a4932';
  ctx.fillRect(-24, -10, 48, 25);

  // Open shooting gallery window with tiny moving bullseye target!
  ctx.fillStyle = unlocked ? '#1e2c42' : '#2a2a38';
  ctx.fillRect(-19, -4, 38, 13);
  if (unlocked) {
    const tx = Math.round(Math.sin(tick * 0.08) * 11);
    ctx.fillStyle = '#d9383a';
    ctx.fillRect(tx - 3, 0, 6, 6);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(tx - 1, 2, 2, 2);
  }

  // Striped carnival awning
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#d9383a' : '#fff7eb';
    ctx.fillRect(-28 + i * 7, -14, 7, 6);
  }

  // Snowy roof + "ТИР" glowing sign
  ctx.fillStyle = '#eef5ff';
  ctx.fillRect(-29, -18, 58, 4);
  ctx.fillStyle = '#1b2434';
  ctx.fillRect(-16, -26, 32, 8);
  ctx.fillStyle = unlocked && Math.floor(tick / 14) % 2 === 0 ? '#ffe066' : '#f2b84b';
  ctx.font = 'bold 6px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('🎯 ТИР', 0, -20);

  ctx.restore();
}

// Scenic ambient artifact 1: Mini "Big Clay #4" snow sculpture near GES-2 (between Day 10 & 11)
export function drawOutdoorClayArtifact(ctx, x, y) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.fillStyle = 'rgba(24, 36, 66, 0.25)';
  ctx.fillRect(-11, 5, 22, 4);
  ctx.fillStyle = '#adb7c4';
  ctx.fillRect(-9, -6, 18, 12);
  ctx.fillRect(-7, -14, 13, 9);
  ctx.fillRect(-4, -20, 8, 7);
  ctx.fillStyle = '#e6eef8';
  ctx.fillRect(-7, -15, 7, 3);
  ctx.fillRect(-3, -21, 5, 2);
  ctx.restore();
}

// Scenic ambient artifact 2: Vintage Red New Year Postbox for letters to Santa (between Day 11 & 12)
export function drawNewYearPostbox(ctx, x, y, tick) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.fillStyle = 'rgba(24, 36, 66, 0.26)';
  ctx.fillRect(-7, 4, 14, 3);
  ctx.fillStyle = '#2b3445';
  ctx.fillRect(-2, -6, 4, 11);
  ctx.fillStyle = '#c83232';
  ctx.fillRect(-6, -18, 12, 13);
  ctx.fillStyle = '#eef5ff'; // snow cap on postbox
  ctx.fillRect(-7, -20, 14, 3);
  ctx.fillStyle = '#181e2c'; // mail slot
  ctx.fillRect(-4, -14, 8, 2);
  ctx.fillStyle = Math.floor(tick / 18) % 2 === 0 ? '#ffe066' : '#f2b84b';
  ctx.fillRect(-2, -10, 4, 3); // golden emblem
  ctx.restore();
}

// Scenic ambient artifact 3: Snowy Bench with a steaming coffee cup & open book (between Day 12 & 13)
export function drawCoffeeBookBench(ctx, x, y, tick) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.fillStyle = 'rgba(24, 36, 66, 0.24)';
  ctx.fillRect(-14, 4, 28, 3);
  ctx.fillStyle = '#5c3c28';
  ctx.fillRect(-13, -6, 26, 3); // backrest
  ctx.fillRect(-13, -1, 26, 3); // seat
  ctx.fillRect(-11, 2, 2, 4);
  ctx.fillRect(9, 2, 2, 4);
  // Open little storybook on left side of bench
  ctx.fillStyle = '#fff7e6';
  ctx.fillRect(-9, -4, 8, 3);
  ctx.fillStyle = '#c84b31';
  ctx.fillRect(-5, -4, 1, 3);
  // Steaming coffee cup on right side
  ctx.fillStyle = '#d94848';
  ctx.fillRect(4, -5, 4, 4);
  const sy = Math.floor(tick / 16) % 2;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
  ctx.fillRect(5, -8 - sy, 1, 2);
  ctx.restore();
}

// Scenic ambient artifact 4: Glowing Festive Pine Arch with Golden Bell (between Day 13 & 14)
export function drawFestiveArch(ctx, x, y, tick) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.fillStyle = '#1b543b';
  ctx.fillRect(-16, -24, 4, 26);
  ctx.fillRect(12, -24, 4, 26);
  ctx.fillRect(-16, -26, 32, 5);
  // Twinkling fairy bulbs
  const cols = ['#ff595e', '#ffca3a', '#8ac926', '#4cc9f0'];
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = cols[(i + Math.floor(tick / 16)) % cols.length];
    ctx.fillRect(-12 + i * 5, -24, 2, 2);
  }
  // Golden jingle bell hanging in center
  ctx.fillStyle = '#ffd166';
  ctx.fillRect(-2, -21, 5, 5);
  ctx.fillStyle = '#fff5c2';
  ctx.fillRect(-1, -20, 2, 2);
  ctx.restore();
}

// Scenic ambient artifact 5: Snowy Brass Telescope on Tripod pointing toward the Lighthouse (between Day 14 & 15)
export function drawSnowTelescope(ctx, x, y) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.fillStyle = 'rgba(24, 36, 66, 0.24)';
  ctx.fillRect(-8, 4, 16, 3);
  // Wooden tripod
  ctx.strokeStyle = '#5c3c28';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, -10);
  ctx.lineTo(-6, 5);
  ctx.moveTo(0, -10);
  ctx.lineTo(6, 5);
  ctx.moveTo(0, -10);
  ctx.lineTo(0, 5);
  ctx.stroke();
  // Brass telescope tube
  ctx.strokeStyle = '#e5b24c';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(-7, -9);
  ctx.lineTo(9, -17);
  ctx.stroke();
  ctx.fillStyle = '#a5d8ff';
  ctx.fillRect(8, -19, 3, 3);
  ctx.restore();
}
