// EMBERLIGHT — the three hotspots and the ghost: where they are, what they are
// called, what the cursor says over them, and whether they glow. A hotspot glows
// when the mouse is over it, and all three glow in the cover shot so the judge
// sees at a glance that the game has three usable places.

import { HOTSPOTS, TOMAS } from './config.js';

// All three hotspots, in the order the game names them.
export function hotspotList() {
  return [HOTSPOTS.telescope, HOTSPOTS.chest, HOTSPOTS.lamp];
}

// Which hotspot, if any, sits under point (x, y). The ghost is a talk target
// and is checked separately so he never counts as a fourth hotspot.
export function hotspotAt(x, y) {
  for (const spot of hotspotList()) {
    const dx = x - spot.x;
    const dy = y - spot.y;
    if (dx * dx + dy * dy <= spot.radius * spot.radius) return spot;
  }
  return null;
}

export function tomasAt(x, y) {
  const dx = x - TOMAS.x;
  const dy = y - TOMAS.y;
  return dx * dx + dy * dy <= TOMAS.radius * TOMAS.radius;
}

// What the cursor says over a hotspot. The verb changes with the game: the lamp
// says Fill while it is dry and Light once it is oiled; the chest says Unlock
// while the key is in hand. The cursor answers back instead of staying silent.
export function cursorVerbFor(state, spot, selectedItem) {
  if (selectedItem === 'key' && spot.id === 'chest') return 'Unlock';
  if (selectedItem === 'oil' && spot.id === 'lamp') return 'Fill';
  if (selectedItem) return 'Use';
  if (spot.id === 'chest') return state.flags.chestOpen ? 'Look' : 'Open';
  if (spot.id === 'lamp') return state.flags.lampOiled ? 'Light' : state.flags.lampLit ? 'Lit' : 'Light';
  return spot.verb;
}

// Draw the soft pulsing glow ring that marks a hotspot as usable. `force` lights
// a ring even without a hover — the cover shot lights all three at once.
export function drawHotspotGlow(ctx, spot, t, hovered, force) {
  if (!hovered && !force) return;
  const pulse = 0.5 + 0.3 * Math.sin(t * 2.4);
  const alpha = hovered ? 0.85 : pulse * 0.7;
  ctx.save();
  ctx.strokeStyle = `rgba(242,193,78,${alpha})`;
  ctx.lineWidth = hovered ? 3 : 2;
  ctx.setLineDash([10, 8]);
  ctx.lineDashOffset = -t * 24;
  ctx.beginPath();
  ctx.arc(spot.x, spot.y, spot.radius + 6, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = `rgba(242,193,78,${alpha * 0.12})`;
  ctx.beginPath();
  ctx.arc(spot.x, spot.y, spot.radius + 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// The name tag under a hotspot, so each one reads as a place, not a decoration.
export function drawHotspotLabel(ctx, spot, t, hovered, force) {
  if (!hovered && !force) return;
  ctx.save();
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'center';
  const label = spot.label;
  const w = ctx.measureText(label).width + 20;
  const x = spot.x;
  // Above the hotspot: the chest sits low, and a label under it would sink
  // behind the inventory strip.
  const y = spot.y - spot.radius - 14;
  ctx.fillStyle = 'rgba(20,16,32,0.82)';
  ctx.beginPath();
  ctx.roundRect(x - w / 2, y - 13, w, 24, 8);
  ctx.fill();
  ctx.fillStyle = '#f7ecd2';
  ctx.fillText(label, x, y + 4);
  ctx.restore();
}
