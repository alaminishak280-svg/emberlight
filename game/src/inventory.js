// EMBERLIGHT — the inventory strip: the two objects Mira carries, drawn as
// little painted icons in a strip along the bottom of the screen. Click an
// object to pick it up in the hand (it highlights gold); click it again, or
// right-click, to put it down. Using an object means clicking it, then the
// hotspot it belongs to — the game never asks you to combine everything.

import { ITEMS } from './config.js';

export const STRIP = { x: 440, y: 652, slot: 72, gap: 12 };

// The objects Mira carries right now, in strip order.
export function carriedItems(state) {
  const items = [];
  if (state.flags.keyFound) items.push(ITEMS.key);
  if (state.flags.oilFound) items.push(ITEMS.oil);
  return items;
}

// Which slot, if any, sits under point (x, y). Returns the item id or null.
export function itemAt(state, x, y) {
  const items = carriedItems(state);
  for (let i = 0; i < items.length; i += 1) {
    const sx = STRIP.x + i * (STRIP.slot + STRIP.gap);
    if (x >= sx && x <= sx + STRIP.slot && y >= STRIP.y && y <= STRIP.y + STRIP.slot) {
      return items[i].id;
    }
  }
  return null;
}

function drawKeyIcon(ctx, cx, cy) {
  ctx.strokeStyle = '#e8c25e';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(cx - 8, cy - 6, 9, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx + 1, cy - 6);
  ctx.lineTo(cx + 16, cy - 6);
  ctx.moveTo(cx + 10, cy - 6);
  ctx.lineTo(cx + 10, cy + 2);
  ctx.moveTo(cx + 16, cy - 6);
  ctx.lineTo(cx + 16, cy + 2);
  ctx.stroke();
}

function drawOilCanIcon(ctx, cx, cy) {
  ctx.fillStyle = '#c65a3c';
  ctx.beginPath();
  ctx.roundRect(cx - 14, cy - 8, 26, 24, 4);
  ctx.fill();
  ctx.fillStyle = '#8a3a24';
  ctx.fillRect(cx - 14, cy - 14, 12, 8);
  ctx.strokeStyle = '#8a3a24';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(cx + 12, cy - 2);
  ctx.lineTo(cx + 20, cy - 14);
  ctx.stroke();
  ctx.fillStyle = '#ffd76a';
  ctx.beginPath();
  ctx.arc(cx - 1, cy + 4, 4, 0, Math.PI * 2);
  ctx.fill();
}

// The strip itself: a dark bar with a gold edge, two slots, and a hint line.
export function drawInventory(ctx, state, selectedItem) {
  const items = carriedItems(state);
  ctx.save();
  ctx.fillStyle = 'rgba(20,16,32,0.9)';
  ctx.fillRect(0, 640, 1280, 80);
  ctx.fillStyle = '#f2c14e';
  ctx.fillRect(0, 640, 1280, 2);
  ctx.fillStyle = '#b8a98a';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('INVENTORY', 24, 668);
  ctx.font = '13px Georgia, serif';
  ctx.fillText(selectedItem ? 'Click a hotspot to use it — right-click to put it down' : 'Click an object, then click where to use it', 24, 692);
  items.forEach((item, i) => {
    const sx = STRIP.x + i * (STRIP.slot + STRIP.gap);
    const selected = selectedItem === item.id;
    ctx.fillStyle = selected ? 'rgba(242,193,78,0.35)' : 'rgba(247,236,210,0.08)';
    ctx.beginPath();
    ctx.roundRect(sx, STRIP.y, STRIP.slot, STRIP.slot, 10);
    ctx.fill();
    ctx.strokeStyle = selected ? '#f2c14e' : '#8a7a5e';
    ctx.lineWidth = selected ? 3 : 2;
    ctx.stroke();
    if (item.id === 'key') drawKeyIcon(ctx, sx + 36, cyOf(STRIP.y));
    else drawOilCanIcon(ctx, sx + 36, cyOf(STRIP.y));
    ctx.fillStyle = '#f7ecd2';
    ctx.font = '12px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(item.name, sx + 36, STRIP.y + STRIP.slot - 8);
  });
  // Empty-slot ghosts, so the strip reads as two places even before the key.
  for (let i = items.length; i < 2; i += 1) {
    const sx = STRIP.x + i * (STRIP.slot + STRIP.gap);
    ctx.strokeStyle = 'rgba(138,122,94,0.5)';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 5]);
    ctx.beginPath();
    ctx.roundRect(sx, STRIP.y, STRIP.slot, STRIP.slot, 10);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(184,169,138,0.6)';
    ctx.font = '12px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('empty', sx + 36, STRIP.y + 40);
  }
  ctx.restore();
}

function cyOf(stripY) {
  return stripY + 34;
}
