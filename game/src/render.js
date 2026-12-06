// EMBERLIGHT — the renderer: one draw call per frame, in layer order. The
// painted scene first, then the hotspot glows and labels, then Mira, then the
// ghost, then the inventory strip, the dialogue box, the HUD, and finally the
// custom cursor with the word that answers back. Title, pause and win screens
// are drawn over the scene so the game is always visible behind them.

import { PALETTE, VIEW } from './config.js';
import { drawMira } from './character.js';
import { drawDialogue } from './dialogue.js';
import { drawHotspotGlow, drawHotspotLabel, hotspotList } from './hotspots.js';
import { drawInventory } from './inventory.js';
import { drawScene } from './scene.js';

const TITLE = 'EMBERLIGHT';
const SUBTITLE = 'light the last lamp, save 1 ship, outwit 1 ghost';
const COUNTS = '3 hotspots · 2 relics · 1 night to dawn';

// The top bar: the objective on the left, the clock and clicks on the right.
function drawHud(ctx, state) {
  ctx.save();
  ctx.fillStyle = 'rgba(20,16,32,0.72)';
  ctx.fillRect(0, 0, VIEW.width, 40);
  ctx.fillStyle = '#f7ecd2';
  ctx.font = 'bold 16px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText(state.objective, 18, 26);
  ctx.textAlign = 'right';
  ctx.font = '15px Georgia, serif';
  const mins = Math.floor(state.elapsed / 60);
  const secs = Math.floor(state.elapsed % 60).toString().padStart(2, '0');
  ctx.fillText(`${mins}:${secs}  ·  ${state.clicks} clicks  ·  ${state.itemsUsed} items used`, VIEW.width - 18, 26);
  ctx.restore();
}

function drawTitle(ctx, state, t) {
  ctx.save();
  ctx.fillStyle = 'rgba(16,12,28,0.55)';
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.gold;
  ctx.font = 'bold 84px Georgia, serif';
  ctx.fillText(TITLE, VIEW.width / 2, 250);
  ctx.fillStyle = '#f7ecd2';
  ctx.font = 'italic 28px Georgia, serif';
  ctx.fillText(SUBTITLE, VIEW.width / 2, 296);
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillStyle = PALETTE.gold;
  ctx.fillText(COUNTS, VIEW.width / 2, 336);
  const pulse = 0.78 + 0.22 * Math.sin(t * 2);
  ctx.globalAlpha = pulse;
  ctx.fillStyle = '#f7ecd2';
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillText('Click to begin — then click the world, and Mira will walk to it', VIEW.width / 2, 420);
  ctx.globalAlpha = 1;
  ctx.font = '16px Georgia, serif';
  ctx.fillStyle = '#cbbd9c';
  ctx.fillText('Mouse to look and use · Esc pauses · Space or click advances a line', VIEW.width / 2, 452);
  ctx.restore();
}

function drawPause(ctx) {
  ctx.save();
  ctx.fillStyle = 'rgba(16,12,28,0.7)';
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f7ecd2';
  ctx.font = 'bold 56px Georgia, serif';
  ctx.fillText('PAUSED', VIEW.width / 2, 330);
  ctx.font = '20px Georgia, serif';
  ctx.fillText('Press Esc or click to carry on — the ship is still out there.', VIEW.width / 2, 380);
  ctx.restore();
}

function drawWin(ctx, state) {
  ctx.save();
  ctx.fillStyle = 'rgba(16,12,28,0.62)';
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.gold;
  ctx.font = 'bold 64px Georgia, serif';
  ctx.fillText('THE LAMP IS LIT', VIEW.width / 2, 260);
  ctx.fillStyle = '#f7ecd2';
  ctx.font = 'italic 24px Georgia, serif';
  ctx.fillText('The beam sweeps the sea. The ship turns from the rocks.', VIEW.width / 2, 306);
  ctx.fillText('Dawn breaks over Emberlight — and the keeper keeps her light.', VIEW.width / 2, 340);
  const mins = Math.floor(state.elapsed / 60);
  const secs = Math.floor(state.elapsed % 60).toString().padStart(2, '0');
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillStyle = PALETTE.gold;
  ctx.fillText(`Time ${mins}:${secs}   ·   Clicks ${state.clicks}   ·   Items used ${state.itemsUsed}`, VIEW.width / 2, 420);
  ctx.font = '20px Georgia, serif';
  ctx.fillStyle = '#f7ecd2';
  ctx.fillText('Press Enter to play again', VIEW.width / 2, 470);
  ctx.restore();
}

// The custom cursor: a small gold ring with the verb it answers — Look, Use,
// Open, Unlock, Fill, Light, Talk, Walk — drawn at the mouse, over everything.
function drawCursor(ctx, state) {
  const mouse = state.mouse;
  if (!mouse.inside || state.screen === 'title') return;
  ctx.save();
  ctx.strokeStyle = '#f2c14e';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(mouse.x, mouse.y, 9, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#f2c14e';
  ctx.beginPath();
  ctx.arc(mouse.x, mouse.y, 2.5, 0, Math.PI * 2);
  ctx.fill();
  if (mouse.verb) {
    ctx.font = 'bold 14px Georgia, serif';
    const w = ctx.measureText(mouse.verb).width + 16;
    ctx.fillStyle = 'rgba(20,16,32,0.85)';
    ctx.beginPath();
    ctx.roundRect(mouse.x + 14, mouse.y - 22, w, 22, 6);
    ctx.fill();
    ctx.fillStyle = '#f7ecd2';
    ctx.textAlign = 'left';
    ctx.fillText(mouse.verb, mouse.x + 22, mouse.y - 6);
  }
  ctx.restore();
}

// The full frame. `t` is the wall-clock seconds the animation runs on.
export function render(ctx, state, t) {
  ctx.clearRect(0, 0, VIEW.width, VIEW.height);
  drawScene(ctx, state, t);
  const hovered = state.hoverSpot;
  const forceGlow = state.shot === 'action';
  for (const spot of hotspotList()) {
    drawHotspotGlow(ctx, spot, t, hovered === spot, forceGlow);
  }
  for (const spot of hotspotList()) {
    drawHotspotLabel(ctx, spot, t, hovered === spot, forceGlow);
  }
  drawMira(ctx, state.mira);
  if (state.screen === 'play' || state.screen === 'paused' || state.screen === 'win') {
    drawHud(ctx, state);
  }
  if (state.screen === 'play' || state.screen === 'paused') {
    drawInventory(ctx, state, state.selectedItem);
    drawDialogue(ctx, state.dialogue);
  }
  if (state.screen === 'title') drawTitle(ctx, state, t);
  if (state.screen === 'paused') drawPause(ctx);
  if (state.screen === 'win') drawWin(ctx, state);
  drawCursor(ctx, state);
}
