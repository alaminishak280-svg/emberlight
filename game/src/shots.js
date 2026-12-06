// EMBERLIGHT — the staged scenes behind ?shot=start|action|play|end. Each one
// sets the real game state to a moment a player can really reach, then lets the
// renderer draw it — so every screenshot is a render of the game's own code,
// never a mock-up. The same seed always gives the same frame.

import { LINES } from './config.js';
import { say } from './dialogue.js';

// Put Mira mid-walk: walking toward `x`, already part of the way there.
function midWalk(state, fromX, toX, fraction) {
  state.mira.x = fromX + (toX - fromX) * fraction;
  state.mira.targetX = toX;
  state.mira.walking = true;
  state.mira.facing = toX >= fromX ? 1 : -1;
  state.mira.stepPhase = 1.4;
}

// Stage the named scene and return the screen to show. Any other name is start.
export function stageShot(name, state) {
  if (name === 'action') {
    // The cover: mid-puzzle, lamp half-lit, key and oil can in the strip,
    // Tomas speaking, all three hotspots glowing, Mira mid-walk to the lamp.
    state.screen = 'play';
    state.started = true;
    state.flags.keyFound = true;
    state.flags.chestOpen = true;
    state.flags.lampOiled = true;
    state.elapsed = 187;
    state.clicks = 14;
    state.itemsUsed = 2;
    state.objective = 'Light the lamp — one spark, and the beam finds the ship.';
    midWalk(state, 560, 872, 0.55);
    say(state.dialogue, LINES.lampOiled);
    state.mouse.x = 952;
    state.mouse.y = 186;
    state.mouse.inside = true;
    state.mouse.verb = 'Light';
    state.hoverSpot = null;
    return;
  }
  if (name === 'play') {
    // Using the brass key on the sea-chest: the chest stands open, the wick
    // glows inside, Tomas reacts, Mira stands at the chest.
    state.screen = 'play';
    state.started = true;
    state.flags.keyFound = true;
    state.flags.chestOpen = true;
    state.elapsed = 96;
    state.clicks = 7;
    state.itemsUsed = 1;
    state.objective = 'Fill the lamp with the oil can.';
    state.mira.x = 528;
    state.mira.facing = -1;
    say(state.dialogue, LINES.chestOpened);
    state.mouse.x = 448;
    state.mouse.y = 556;
    state.mouse.inside = true;
    state.mouse.verb = 'Unlock';
    return;
  }
  if (name === 'end') {
    // The win: the lamp lit, the beam sweeping the sea, the win screen with
    // real stats from the staged run.
    state.screen = 'win';
    state.started = true;
    state.flags.keyFound = true;
    state.flags.chestOpen = true;
    state.flags.lampOiled = true;
    state.flags.lampLit = true;
    state.elapsed = 243;
    state.clicks = 21;
    state.itemsUsed = 3;
    state.winAt = 243;
    state.objective = 'The lamp burns — the ship is safe.';
    state.mira.x = 872;
    state.mira.facing = 1;
    return;
  }
  // Start: the title screen over the scene, hotspots visible behind it.
  state.screen = 'title';
  state.mira.x = 300;
  return;
}
