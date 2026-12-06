// EMBERLIGHT — the game itself: the state, the puzzle chain, and the loop.
// The chain is solved from the story, never by combining everything: the
// telescope drawer hides the brass key, the key opens the sea-chest, the chest
// holds the wick and Tomas's note, the oil can fills the lamp, and lighting the
// lamp saves the ship. Every click sends Mira walking first; the action fires
// only when she arrives — walking and using answer at once.

import { HOTSPOTS, LINES, TOMAS, VIEW } from './config.js';
import { createMira, updateMira, walkTo } from './character.js';
import { advanceDialogue, createDialogue, hideDialogue, say } from './dialogue.js';
import { hotspotAt, tomasAt } from './hotspots.js';
import { bindInput, createMouse, refreshCursor } from './input.js';
import { itemAt } from './inventory.js';
import { render } from './render.js';
import { stageShot } from './shots.js';

export function createState() {
  return {
    screen: 'title',
    shot: null,
    mira: createMira(),
    dialogue: createDialogue(),
    mouse: createMouse(),
    hoverSpot: null,
    selectedItem: null,
    flags: {
      keyFound: false,
      oilFound: true, // Mira carries the oil can from the start; the key is the find.
      chestOpen: false,
      lampOiled: false,
      lampLit: false,
      introShown: false,
      tomasMet: false,
    },
    tomasPos: { x: TOMAS.x, y: TOMAS.y },
    objective: 'Light the great lamp before dawn — the ship is coming in.',
    elapsed: 0,
    clicks: 0,
    itemsUsed: 0,
    startedAt: null,
    winAt: null,
    started: false,
  };
}

function updateObjective(state) {
  if (state.flags.lampLit) state.objective = 'The lamp burns — the ship is safe.';
  else if (state.flags.lampOiled) state.objective = 'Light the lamp — one spark, and the beam finds the ship.';
  else if (state.flags.chestOpen) state.objective = 'Fill the lamp with the oil can.';
  else if (state.flags.keyFound) state.objective = 'Unlock the sea-chest with the brass key.';
  else state.objective = 'Light the great lamp before dawn — the ship is coming in.';
}

// --- The puzzle actions: each one runs when Mira arrives at the hotspot. ---

function useTelescope(state) {
  if (!state.flags.keyFound) {
    state.flags.keyFound = true;
    say(state.dialogue, [LINES.telescopeFirst, 'Mira takes the Brass Key. It is in her inventory now.']);
  } else {
    say(state.dialogue, LINES.telescopeAgain);
  }
  updateObjective(state);
}

function useChest(state) {
  if (state.flags.chestOpen) {
    say(state.dialogue, LINES.chestAgain);
    return;
  }
  if (state.selectedItem === 'key') {
    state.flags.chestOpen = true;
    state.itemsUsed += 1;
    state.selectedItem = null;
    say(state.dialogue, [LINES.chestOpened, 'Mira takes the last wick and fits it into the lamp.']);
    updateObjective(state);
    return;
  }
  if (state.flags.keyFound) say(state.dialogue, LINES.chestLockedHasKey);
  else say(state.dialogue, LINES.chestLockedNoKey);
}

function useLamp(state) {
  if (state.flags.lampLit) {
    say(state.dialogue, LINES.lampLit);
    return;
  }
  if (state.selectedItem === 'oil') {
    if (!state.flags.chestOpen) {
      say(state.dialogue, 'Mira: "The lamp has no wick yet — the sea-chest holds the last one."');
      return;
    }
    state.flags.lampOiled = true;
    state.itemsUsed += 1;
    state.selectedItem = null;
    say(state.dialogue, LINES.lampOiled);
    updateObjective(state);
    return;
  }
  if (!state.flags.chestOpen) {
    say(state.dialogue, LINES.lampDry);
    return;
  }
  if (!state.flags.lampOiled) {
    say(state.dialogue, LINES.lampDry);
    return;
  }
  // The lamp is oiled and wicked: light it, and win.
  state.flags.lampLit = true;
  state.itemsUsed += 1;
  state.winAt = state.elapsed;
  hideDialogue(state.dialogue);
  say(state.dialogue, LINES.lampLit);
  updateObjective(state);
  window.setTimeout(() => {
    state.screen = 'win';
  }, 2600);
}

function talkToTomas(state) {
  if (!state.flags.keyFound) say(state.dialogue, LINES.tomasIdle);
  else if (!state.flags.chestOpen) say(state.dialogue, LINES.tomasAfterKey);
  else if (!state.flags.lampOiled) say(state.dialogue, LINES.tomasAfterChest);
  else if (!state.flags.lampLit) say(state.dialogue, LINES.tomasAfterOil);
  else say(state.dialogue, LINES.lampLit);
}

// --- The click router: what a click at (x, y) means right now. ---

function handlePlayClick(game, state, x, y) {
  const item = itemAt(state, x, y);
  if (item) {
    state.selectedItem = state.selectedItem === item ? null : item;
    return;
  }
  const spot = hotspotAt(x, y);
  if (spot) {
    const action = spot.id === 'telescope' ? useTelescope : spot.id === 'chest' ? useChest : useLamp;
    walkTo(state.mira, spot.walkX, () => action(state));
    return;
  }
  if (tomasAt(x, y)) {
    walkTo(state.mira, TOMAS.walkX, () => talkToTomas(state));
    return;
  }
  // Anywhere else: Mira walks there. The world answers by walking.
  walkTo(state.mira, Math.max(40, Math.min(VIEW.width - 40, x)), null);
}

function startGame(state) {
  state.screen = 'play';
  state.started = true;
  state.startedAt = performance.now();
  if (!state.flags.introShown) {
    state.flags.introShown = true;
    say(state.dialogue, LINES.intro);
  }
}

// The game object the input layer calls into, and the test hooks read.
export function createGame(canvas) {
  const ctx = canvas.getContext('2d');
  const state = createState();
  let last = performance.now();

  const game = {
    state,
    onMouseMove(x, y) {
      state.mouse.x = x;
      state.mouse.y = y;
      state.mouse.inside = true;
      refreshCursor(state);
    },
    onMouseLeave() {
      state.mouse.inside = false;
      refreshCursor(state);
    },
    onClick(x, y) {
      if (state.screen === 'title') {
        startGame(state);
        return;
      }
      if (state.screen === 'paused') {
        state.screen = 'play';
        return;
      }
      if (state.screen === 'win') return;
      if (state.screen !== 'play') return;
      state.clicks += 1;
      // A showing line eats the click first: it advances, it never walks.
      if (state.dialogue.visible) {
        advanceDialogue(state.dialogue);
        return;
      }
      handlePlayClick(game, state, x, y);
    },
    onRightClick() {
      state.selectedItem = null;
    },
    onKey(key) {
      if (key === 'Escape') {
        if (state.screen === 'play') state.screen = 'paused';
        else if (state.screen === 'paused') state.screen = 'play';
        return;
      }
      if (key === ' ' || key === 'Enter') {
        if (state.screen === 'title') {
          startGame(state);
          return;
        }
        if (state.screen === 'win' && key === 'Enter') {
          const fresh = createState();
          Object.assign(state, fresh);
          state.screen = 'title';
          return;
        }
        if (state.dialogue.visible) {
          advanceDialogue(state.dialogue);
        }
      }
    },
  };

  bindInput(canvas, game);

  // The shot hook: ?shot=start|action|play|end stages a scene for screenshots.
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  if (shot) {
    state.shot = shot;
    stageShot(shot, state);
  }

  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (state.screen === 'play' && !state.dialogue.visible) {
      state.elapsed += dt;
    }
    if (state.screen === 'play' || state.screen === 'win') {
      updateMira(state.mira, dt);
    }
    render(ctx, state, now / 1000);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  // Test hooks: the playtest drives the real game through these.
  window.__emberlight = {
    state,
    game,
    hotspots: HOTSPOTS,
    click(x, y) {
      game.onClick(x, y);
    },
    key(k) {
      game.onKey(k);
    },
    move(x, y) {
      game.onMouseMove(x, y);
    },
  };
  return game;
}
