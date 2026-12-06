// EMBERLIGHT — input: mouse-first, keyboard second. The mouse moves the cursor
// and its word; a click walks Mira to a hotspot and fires the action when she
// arrives, or picks up and uses an inventory object. Esc pauses. Space, or a
// click while a line is showing, advances the dialogue. Enter restarts after
// the win. Nothing here decides what a click does — that is main.js's job.

import { cursorVerbFor, hotspotAt, tomasAt } from './hotspots.js';
import { itemAt } from './inventory.js';

export function createMouse() {
  return { x: 0, y: 0, inside: false, verb: null };
}

// Work out what the cursor should say at the mouse position right now.
export function refreshCursor(state) {
  const mouse = state.mouse;
  if (!mouse.inside || state.screen !== 'play') {
    mouse.verb = null;
    state.hoverSpot = null;
    return;
  }
  const spot = hotspotAt(mouse.x, mouse.y);
  state.hoverSpot = spot;
  if (itemAt(state, mouse.x, mouse.y)) {
    mouse.verb = 'Take';
    return;
  }
  if (spot) {
    mouse.verb = cursorVerbFor(state, spot, state.selectedItem);
    return;
  }
  if (tomasAt(mouse.x, mouse.y)) {
    mouse.verb = 'Talk';
    return;
  }
  mouse.verb = state.selectedItem ? 'Use' : 'Walk';
}

// Translate a canvas event's client position into game coordinates.
export function eventPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  return {
    x: (event.clientX - rect.left) * scaleX,
    y: (event.clientY - rect.top) * scaleY,
  };
}

// Wire the canvas and the window up to the game's handlers. Each handler is a
// small function on `game` (see main.js): onMouseMove, onClick, onRightClick,
// onKey. Input only routes; it never changes game state itself.
export function bindInput(canvas, game) {
  canvas.addEventListener('mousemove', (event) => {
    const point = eventPoint(canvas, event);
    game.onMouseMove(point.x, point.y);
  });
  canvas.addEventListener('mouseleave', () => game.onMouseLeave());
  canvas.addEventListener('click', (event) => {
    const point = eventPoint(canvas, event);
    game.onClick(point.x, point.y);
  });
  canvas.addEventListener('contextmenu', (event) => {
    event.preventDefault();
    game.onRightClick();
  });
  window.addEventListener('keydown', (event) => {
    if (event.key === ' ') event.preventDefault();
    game.onKey(event.key);
  });
}
