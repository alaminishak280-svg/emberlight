// EMBERLIGHT — the painted scene: a lighthouse-keeper's cottage and cliff at dusk.
// Everything is drawn in code, layer by layer, with soft gradients and rough brush
// strokes so it reads as a painting: the sky, the sea, the cliff, the cottage, the
// tower, and the great lamp as the clear focal point. No image files are loaded.

import { GROUND_Y, PALETTE, VIEW } from './config.js';

function sky(ctx, t) {
  const g = ctx.createLinearGradient(0, 0, 0, 470);
  g.addColorStop(0, PALETTE.skyTop);
  g.addColorStop(0.55, PALETTE.skyMid);
  g.addColorStop(0.85, PALETTE.skyLow);
  g.addColorStop(1, PALETTE.horizon);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, VIEW.width, 470);
  // Stars fading out toward the bright horizon.
  ctx.fillStyle = '#ffffff';
  const stars = [
    [60, 60, 2], [180, 40, 1.5], [320, 90, 2], [470, 50, 1.5], [620, 70, 2],
    [760, 38, 1.5], [900, 80, 2], [1050, 45, 1.5], [1180, 90, 2], [250, 150, 1.5],
    [540, 130, 2], [830, 140, 1.5], [1100, 160, 2], [120, 200, 1.5], [700, 190, 1.5],
  ];
  for (const [x, y, r] of stars) {
    ctx.globalAlpha = 0.35 + 0.45 * Math.abs(Math.sin(t * 0.7 + x));
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  // The low moon, half hidden in dusk cloud.
  ctx.fillStyle = '#f7e8c8';
  ctx.beginPath();
  ctx.arc(1080, 120, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(247,232,200,0.25)';
  ctx.beginPath();
  ctx.arc(1080, 120, 52, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.skyMid;
  ctx.beginPath();
  ctx.arc(1062, 108, 30, 0, Math.PI * 2);
  ctx.fill();
}

function sea(ctx, t) {
  const g = ctx.createLinearGradient(0, 470, 0, 640);
  g.addColorStop(0, PALETTE.seaLight);
  g.addColorStop(1, PALETTE.seaDeep);
  ctx.fillStyle = g;
  ctx.fillRect(0, 470, VIEW.width, 170);
  // Painted wave strokes catching the sunset.
  ctx.lineWidth = 3;
  for (let row = 0; row < 4; row += 1) {
    const y = 492 + row * 26;
    ctx.strokeStyle = row % 2 === 0 ? 'rgba(242,166,94,0.5)' : 'rgba(207,232,255,0.28)';
    ctx.beginPath();
    for (let x = 0; x <= VIEW.width; x += 16) {
      const yy = y + Math.sin(x * 0.02 + t * 1.4 + row * 2.1) * 4;
      if (x === 0) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
  // The ship out on the water, small against the sea, waiting for the beam.
  drawShip(ctx, 1150, 505, t);
}

function drawShip(ctx, x, y, t) {
  const bob = Math.sin(t * 1.1) * 2;
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.fillStyle = '#101826';
  ctx.beginPath();
  ctx.moveTo(-34, 0);
  ctx.lineTo(34, 0);
  ctx.lineTo(24, 12);
  ctx.lineTo(-24, 12);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#2b3a52';
  ctx.fillRect(-4, -34, 3, 34);
  ctx.fillStyle = '#f7ecd2';
  ctx.beginPath();
  ctx.moveTo(-4, -34);
  ctx.lineTo(16, -12);
  ctx.lineTo(-4, -12);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function cliffAndGround(ctx) {
  // The cliff the cottage stands on, dropping to the sea at the left.
  ctx.fillStyle = PALETTE.cliff;
  ctx.beginPath();
  ctx.moveTo(0, 470);
  ctx.lineTo(0, 640);
  ctx.lineTo(560, 640);
  ctx.lineTo(520, 560);
  ctx.lineTo(430, 520);
  ctx.lineTo(300, 500);
  ctx.lineTo(140, 486);
  ctx.lineTo(0, 470);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.cliffEdge;
  ctx.beginPath();
  ctx.moveTo(0, 470);
  ctx.lineTo(140, 486);
  ctx.lineTo(300, 500);
  ctx.lineTo(430, 520);
  ctx.lineTo(520, 560);
  ctx.lineTo(560, 640);
  ctx.lineTo(560, 620);
  ctx.lineTo(500, 548);
  ctx.lineTo(380, 512);
  ctx.lineTo(220, 494);
  ctx.lineTo(0, 482);
  ctx.closePath();
  ctx.fill();
  // The ground Mira walks on, with a worn path from cottage to tower.
  ctx.fillStyle = PALETTE.ground;
  ctx.fillRect(0, 600, VIEW.width, 120);
  ctx.fillStyle = PALETTE.path;
  ctx.beginPath();
  ctx.moveTo(180, 720);
  ctx.lineTo(320, 612);
  ctx.lineTo(940, 612);
  ctx.lineTo(1060, 720);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.beginPath();
  ctx.moveTo(180, 720);
  ctx.lineTo(320, 612);
  ctx.lineTo(360, 612);
  ctx.lineTo(240, 720);
  ctx.closePath();
  ctx.fill();
}

function cottage(ctx, t) {
  const x = 210;
  const y = 470;
  // Warm window light spilling onto the cliff.
  ctx.fillStyle = 'rgba(255,190,90,0.18)';
  ctx.beginPath();
  ctx.ellipse(x + 40, y + 78, 90, 46, 0, 0, Math.PI * 2);
  ctx.fill();
  // Walls and roof.
  ctx.fillStyle = PALETTE.cottageWall;
  ctx.fillRect(x, y + 30, 150, 100);
  ctx.fillStyle = PALETTE.cottageRoof;
  ctx.beginPath();
  ctx.moveTo(x - 14, y + 34);
  ctx.lineTo(x + 75, y - 18);
  ctx.lineTo(x + 164, y + 34);
  ctx.closePath();
  ctx.fill();
  // Chimney with a thin thread of smoke.
  ctx.fillStyle = '#6b4a3a';
  ctx.fillRect(x + 108, y - 8, 20, 34);
  ctx.fillStyle = 'rgba(230,225,215,0.5)';
  ctx.beginPath();
  ctx.ellipse(x + 118 + Math.sin(t * 0.8) * 8, y - 34, 7, 14, 0.2, 0, Math.PI * 2);
  ctx.fill();
  // Two lit windows and the door.
  ctx.fillStyle = '#ffcf6e';
  ctx.fillRect(x + 18, y + 58, 26, 30);
  ctx.fillRect(x + 106, y + 58, 26, 30);
  ctx.strokeStyle = '#5e4630';
  ctx.lineWidth = 3;
  ctx.strokeRect(x + 18, y + 58, 26, 30);
  ctx.strokeRect(x + 106, y + 58, 26, 30);
  ctx.beginPath();
  ctx.moveTo(x + 31, y + 58);
  ctx.lineTo(x + 31, y + 88);
  ctx.moveTo(x + 119, y + 58);
  ctx.lineTo(x + 119, y + 88);
  ctx.stroke();
  ctx.fillStyle = '#4a2f24';
  ctx.fillRect(x + 62, y + 78, 28, 52);
  ctx.fillStyle = PALETTE.gold;
  ctx.beginPath();
  ctx.arc(x + 86, y + 104, 3, 0, Math.PI * 2);
  ctx.fill();
}

function tower(ctx, state, t) {
  const x = 952;
  // The tower: the tall stone shape that carries the eye to the lamp.
  ctx.fillStyle = PALETTE.towerStone;
  ctx.beginPath();
  ctx.moveTo(x - 52, 612);
  ctx.lineTo(x - 34, 240);
  ctx.lineTo(x + 34, 240);
  ctx.lineTo(x + 52, 612);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.towerBand;
  ctx.fillRect(x - 44, 400, 88, 16);
  ctx.fillRect(x - 38, 320, 76, 14);
  // Stone shading strokes.
  ctx.strokeStyle = 'rgba(0,0,0,0.22)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 5; i += 1) {
    const y = 280 + i * 62;
    ctx.beginPath();
    ctx.moveTo(x - 40, y);
    ctx.lineTo(x + 40, y);
    ctx.stroke();
  }
  // The lamp room: dark glass until the lamp is oiled, then a warm half-glow,
  // then the full blaze that saves the ship.
  const lit = state.flags.lampLit;
  const half = state.flags.lampOiled && !lit;
  ctx.fillStyle = '#2a2118';
  ctx.fillRect(x - 46, 186, 92, 58);
  ctx.fillStyle = lit ? '#ffe9a8' : half ? '#c98f3a' : '#3d3222';
  ctx.fillRect(x - 38, 194, 76, 42);
  ctx.strokeStyle = '#1c150e';
  ctx.lineWidth = 4;
  ctx.strokeRect(x - 46, 186, 92, 58);
  ctx.beginPath();
  ctx.moveTo(x - 38, 194);
  ctx.lineTo(x - 38, 236);
  ctx.moveTo(x, 194);
  ctx.lineTo(x, 236);
  ctx.moveTo(x + 38, 194);
  ctx.lineTo(x + 38, 236);
  ctx.stroke();
  // Roof cap.
  ctx.fillStyle = '#4a2f24';
  ctx.beginPath();
  ctx.moveTo(x - 54, 188);
  ctx.lineTo(x, 158);
  ctx.lineTo(x + 54, 188);
  ctx.closePath();
  ctx.fill();
  if (lit || half) {
    const glow = lit ? 0.55 : 0.22;
    const g = ctx.createRadialGradient(x, 215, 10, x, 215, 180);
    g.addColorStop(0, `rgba(255,215,106,${glow})`);
    g.addColorStop(1, 'rgba(255,215,106,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, 215, 180, 0, Math.PI * 2);
    ctx.fill();
  }
  if (lit) drawBeam(ctx, x, 215, t);
}

function drawBeam(ctx, x, y, t) {
  // The beam sweeps slowly across the sea, the moment the game is won.
  const angle = 0.35 + Math.sin(t * 0.35) * 0.5;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  const g = ctx.createLinearGradient(0, 0, 1280, 0);
  g.addColorStop(0, 'rgba(255,233,168,0.75)');
  g.addColorStop(1, 'rgba(255,233,168,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(0, -10);
  ctx.lineTo(1280, -70);
  ctx.lineTo(1280, 70);
  ctx.lineTo(0, 10);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function telescope(ctx, state, t) {
  const x = 196;
  const y = 428;
  // Tripod legs.
  ctx.strokeStyle = '#5e4630';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(x, y + 10);
  ctx.lineTo(x - 26, y + 86);
  ctx.moveTo(x, y + 10);
  ctx.lineTo(x + 26, y + 86);
  ctx.moveTo(x, y + 10);
  ctx.lineTo(x, y + 86);
  ctx.stroke();
  // The brass tube, aimed out to sea.
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.5);
  ctx.fillStyle = '#b98a2e';
  ctx.fillRect(-14, -12, 92, 24);
  ctx.fillStyle = '#8a6420';
  ctx.fillRect(66, -16, 14, 32);
  ctx.fillStyle = '#e8c25e';
  ctx.beginPath();
  ctx.arc(82, 0, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2c4a6b';
  ctx.beginPath();
  ctx.arc(82, 0, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  // The drawer under the tripod where the key hides. Once the key is found the
  // drawer stands pulled open, a dark gap behind it.
  if (state.flags.keyFound) {
    ctx.fillStyle = '#241a12';
    ctx.fillRect(x - 24, y + 86, 48, 22);
  }
  ctx.fillStyle = '#6b4a3a';
  ctx.fillRect(x - 24, y + (state.flags.keyFound ? 96 : 86), 48, 22);
  ctx.strokeStyle = '#3d2a1e';
  ctx.lineWidth = 2;
  ctx.strokeRect(x - 24, y + (state.flags.keyFound ? 96 : 86), 48, 22);
  ctx.fillStyle = PALETTE.gold;
  ctx.beginPath();
  ctx.arc(x, y + (state.flags.keyFound ? 107 : 97), 4, 0, Math.PI * 2);
  ctx.fill();
}

function seaChest(ctx, state) {
  const x = 448;
  const y = 556;
  const open = state.flags.chestOpen;
  ctx.fillStyle = '#5e3d24';
  ctx.beginPath();
  ctx.roundRect(x - 52, y - 18, 104, 56, 6);
  ctx.fill();
  if (open) {
    ctx.fillStyle = '#7a5230';
    ctx.beginPath();
    ctx.moveTo(x - 52, y - 18);
    ctx.lineTo(x - 52, y - 52);
    ctx.lineTo(x + 52, y - 52);
    ctx.lineTo(x + 52, y - 18);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffd76a';
    ctx.beginPath();
    ctx.arc(x, y - 30, 12, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = '#7a5230';
    ctx.beginPath();
    ctx.moveTo(x - 52, y - 18);
    ctx.quadraticCurveTo(x, y - 62, x + 52, y - 18);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = PALETTE.gold;
    ctx.fillRect(x - 9, y - 22, 18, 22);
    ctx.fillStyle = '#3d2a1e';
    ctx.beginPath();
    ctx.arc(x, y - 8, 4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = '#3d2a1e';
  ctx.lineWidth = 3;
  ctx.strokeRect(x - 52, y - 18, 104, 56);
  ctx.beginPath();
  ctx.moveTo(x - 20, y - 18);
  ctx.lineTo(x - 20, y + 38);
  ctx.moveTo(x + 20, y - 18);
  ctx.lineTo(x + 20, y + 38);
  ctx.stroke();
}

// Tomas, the ghost: a soft blue-white figure who drifts by the cottage door.
export function drawTomas(ctx, state, t) {
  const { x, y } = state.tomasPos;
  const drift = Math.sin(t * 0.9) * 6;
  ctx.save();
  ctx.translate(x, y + drift);
  ctx.globalAlpha = 0.85;
  const g = ctx.createRadialGradient(0, 0, 4, 0, 0, 60);
  g.addColorStop(0, 'rgba(207,232,255,0.5)');
  g.addColorStop(1, 'rgba(207,232,255,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, 60, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.ghost;
  ctx.beginPath();
  ctx.moveTo(-22, 26);
  ctx.quadraticCurveTo(-26, -22, 0, -26);
  ctx.quadraticCurveTo(26, -22, 22, 26);
  ctx.quadraticCurveTo(11, 18, 0, 26);
  ctx.quadraticCurveTo(-11, 18, -22, 26);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#1b2a44';
  ctx.beginPath();
  ctx.arc(-8, -8, 3.5, 0, Math.PI * 2);
  ctx.arc(8, -8, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#1b2a44';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 2, 6, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  ctx.restore();
}

// The whole painted scene, in layer order. `state` carries the flags that
// change what the scene shows: the open drawer, the open chest, the lamp.
export function drawScene(ctx, state, t) {
  sky(ctx, t);
  sea(ctx, t);
  cliffAndGround(ctx);
  cottage(ctx, t);
  telescope(ctx, state, t);
  seaChest(ctx, state);
  tower(ctx, state, t);
  drawTomas(ctx, state, t);
}
