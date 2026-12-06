// EMBERLIGHT — every tuning number for the game lives here: the canvas size, the
// walk line, the three hotspots, the inventory objects, the puzzle chain and the
// words Tomas the ghost says. Nothing here draws or listens; it only describes.

export const VIEW = { width: 1280, height: 720 };
export const GROUND_Y = 612;
export const WALK_SPEED = 260; // pixels per second
export const ARRIVE_DISTANCE = 14;

// The three hotspots that look usable. Each one has a walk point on the ground:
// Mira walks there first, and only then does the action fire.
export const HOTSPOTS = {
  telescope: {
    id: 'telescope',
    label: 'Brass Telescope',
    x: 196,
    y: 428,
    radius: 58,
    walkX: 268,
    verb: 'Look',
    useVerb: 'Search',
  },
  chest: {
    id: 'chest',
    label: 'Locked Sea-Chest',
    x: 448,
    y: 556,
    radius: 62,
    walkX: 528,
    verb: 'Open',
    useVerb: 'Unlock',
  },
  lamp: {
    id: 'lamp',
    label: 'The Great Lamp',
    x: 952,
    y: 186,
    radius: 78,
    walkX: 872,
    verb: 'Light',
    useVerb: 'Fill',
  },
};

// The ghost of Old Tomas, the former keeper. He is a talk target, not one of the
// three hotspots: he floats by the cottage door and remembers what you did.
export const TOMAS = { x: 330, y: 470, radius: 46, walkX: 380 };

// The two inventory objects. The oil can is Mira's from the start; the brass key
// hides in the telescope drawer and is found by playing.
export const ITEMS = {
  key: { id: 'key', name: 'Brass Key', found: false },
  oil: { id: 'oil', name: 'Oil Can', found: true },
};

// Tomas's lines, chosen by how far the night has gone. He remembers: the same
// click says a different thing before the key is found, after the chest opens,
// and after the lamp is oiled.
export const LINES = {
  intro: 'Tomas: "Mira! The lamp is dark and a ship is coming in on the rocks. Light it before dawn, or the sea takes her."',
  telescopeFirst: 'Tomas: "The drawer under the telescope... I hid the brass key there in \'98, the winter the ice took my leg."',
  telescopeAgain: 'Tomas: "The telescope only shows the sea now. The key was the last thing it ever hid."',
  chestLockedNoKey: 'Tomas: "Locked tight. The key sleeps in the telescope drawer, where I left it. Go on, look."',
  chestLockedHasKey: 'Tomas: "You have the key now, Mira. Use it on the chest — the wick and my note are inside."',
  chestOpened: 'Tomas: "There it is — the last wick, and my note. I wrote it the night I died, so the next keeper would know."',
  chestAgain: 'Tomas: "The chest is empty now, love. Wick and note, both in your hands. The lamp waits."',
  lampDry: 'Tomas: "The lamp is dry as bone. Fill it with the oil can first — then light her."',
  lampOiled: 'Tomas: "Oil in, wick in... she is ready, Mira. One spark and the beam will find the ship."',
  lampLit: 'Tomas: "There she burns! Look at her sweep the sea — the ship turns! You did it, keeper. Dawn is yours."',
  tomasIdle: 'Tomas: "I have watched this lamp for forty years, dead and alive. Ask the night what it needs, Mira."',
  tomasAfterKey: 'Tomas: "You found my key. I knew you would — you always looked where others only glanced."',
  tomasAfterChest: 'Tomas: "My note says it plain: oil, then flame, then the beam. You are nearly there."',
  tomasAfterOil: 'Tomas: "The lamp is full and the wick is set. Light her, Mira. Light her now."',
  win: 'The beam sweeps the sea. The ship turns away from the rocks and sails safe into the dark — and dawn breaks over Emberlight.',
};

// The palette of the painted dusk scene.
export const PALETTE = {
  skyTop: '#1b1440',
  skyMid: '#4a2560',
  skyLow: '#c65a3c',
  horizon: '#f2a65e',
  seaDeep: '#16283f',
  seaLight: '#2c4a6b',
  cliff: '#3a2b3f',
  cliffEdge: '#57404a',
  cottageWall: '#e8d9b0',
  cottageRoof: '#7a3b2e',
  towerStone: '#8d8578',
  towerBand: '#5e5648',
  lampGlass: '#ffd76a',
  beam: '#ffe9a8',
  ground: '#241c2e',
  path: '#6b5638',
  miraCloak: '#2e3a5e',
  miraScarf: '#e8b93c',
  ghost: '#cfe8ff',
  gold: '#f2c14e',
  ink: '#f7ecd2',
  dim: '#b8a98a',
};
