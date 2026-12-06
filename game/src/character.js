// EMBERLIGHT — Mira, the lighthouse keeper. She reads by silhouette: a hooded
// cloak, a mustard scarf, a small lantern in her hand. She walks to whatever you
// click, and only when she arrives does the action fire — walking and using
// answer at once. Her head stays level; her cloak sways and her feet step.

import { ARRIVE_DISTANCE, GROUND_Y, PALETTE, WALK_SPEED } from './config.js';

// Where Mira stands. She starts on the path outside the cottage door.
export function createMira() {
  return {
    x: 300,
    y: GROUND_Y,
    targetX: null,
    walking: false,
    facing: 1,
    stepPhase: 0,
    onArrive: null,
  };
}

// Send Mira walking to `x`; `onArrive` runs the moment she gets there.
export function walkTo(mira, x, onArrive) {
  mira.targetX = x;
  mira.onArrive = onArrive ?? null;
  mira.walking = true;
  mira.facing = x >= mira.x ? 1 : -1;
}

export function updateMira(mira, dt) {
  if (!mira.walking || mira.targetX === null) return;
  const dx = mira.targetX - mira.x;
  const step = WALK_SPEED * dt;
  if (Math.abs(dx) <= Math.max(step, ARRIVE_DISTANCE)) {
    mira.x = mira.targetX;
    mira.targetX = null;
    mira.walking = false;
    mira.stepPhase = 0;
    const arrive = mira.onArrive;
    mira.onArrive = null;
    if (arrive) arrive();
    return;
  }
  mira.x += Math.sign(dx) * step;
  mira.stepPhase += dt * 11;
}

// Draw Mira at her current spot, mid-step when she walks.
export function drawMira(ctx, mira) {
  const bob = mira.walking ? Math.abs(Math.sin(mira.stepPhase)) * 3 : Math.sin(Date.now() / 900) * 1;
  const x = mira.x;
  const y = mira.y - bob;
  ctx.save();
  ctx.translate(x, y);
  // Lantern glow on the ground around her.
  const glow = ctx.createRadialGradient(0, -30, 4, 0, -30, 70);
  glow.addColorStop(0, 'rgba(255,200,110,0.35)');
  glow.addColorStop(1, 'rgba(255,200,110,0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, -30, 70, 0, Math.PI * 2);
  ctx.fill();
  // Shadow.
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath();
  ctx.ellipse(0, 2, 22, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  // Feet, stepping in turn while she walks.
  const swing = mira.walking ? Math.sin(mira.stepPhase) * 7 : 0;
  ctx.fillStyle = '#1c2233';
  ctx.beginPath();
  ctx.ellipse(-6 + swing, -2, 6, 4, 0, 0, Math.PI * 2);
  ctx.ellipse(6 - swing, -2, 6, 4, 0, 0, Math.PI * 2);
  ctx.fill();
  // The cloak: one clear silhouette, dark blue against the dusk.
  ctx.fillStyle = PALETTE.miraCloak;
  ctx.beginPath();
  ctx.moveTo(-16, 0);
  ctx.quadraticCurveTo(-20, -44, -10, -62);
  ctx.lineTo(10, -62);
  ctx.quadraticCurveTo(20, -44, 16, 0);
  ctx.quadraticCurveTo(0, 6, -16, 0);
  ctx.closePath();
  ctx.fill();
  // The mustard scarf, the bright mark that finds her in the dark.
  ctx.fillStyle = PALETTE.miraScarf;
  ctx.beginPath();
  ctx.moveTo(-10, -58);
  ctx.quadraticCurveTo(0, -52, 10, -58);
  ctx.lineTo(12, -48);
  ctx.quadraticCurveTo(0, -42, -12, -48);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(8 * mira.facing - 2, -50, 4, 16);
  // Hooded head, face turned the way she walks.
  ctx.fillStyle = PALETTE.miraCloak;
  ctx.beginPath();
  ctx.arc(0, -70, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8c9a0';
  ctx.beginPath();
  ctx.arc(4 * mira.facing, -70, 9, 0, Math.PI * 2);
  ctx.fill();
  // The lantern in her hand, swinging gently as she walks.
  const lanternSwing = mira.walking ? Math.sin(mira.stepPhase) * 4 : Math.sin(Date.now() / 700) * 1.5;
  const lx = 20 * mira.facing + lanternSwing;
  ctx.strokeStyle = '#3d2a1e';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(12 * mira.facing, -34);
  ctx.lineTo(lx, -22);
  ctx.stroke();
  ctx.fillStyle = '#ffd76a';
  ctx.beginPath();
  ctx.arc(lx, -16, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,215,106,0.4)';
  ctx.beginPath();
  ctx.arc(lx, -16, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
